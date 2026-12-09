import { useEffect, useRef, useState } from 'react'
import { ratio } from '../data/contrast'
import { PLEX, useReducedMotion } from '../kit'

/* ================================================================ scenario data */

type El = 'frame' | 'heading' | 'fields' | 'name' | 'helper' | 'description' | 'region' | 'notify' | 'actions' | 'cancel' | 'primary'
const LAYERS: { id: El; name: string; kind: string; depth: number; parent?: El }[] = [
  { id: 'frame', name: 'Create project', kind: 'Frame', depth: 0 },
  { id: 'heading', name: 'Heading', kind: 'Text', depth: 1, parent: 'frame' },
  { id: 'fields', name: 'Form fields', kind: 'Group', depth: 1, parent: 'frame' },
  { id: 'name', name: 'Project name', kind: 'Text input', depth: 2, parent: 'fields' },
  { id: 'helper', name: 'Helper text', kind: 'Text', depth: 3, parent: 'name' },
  { id: 'description', name: 'Description', kind: 'Text area', depth: 2, parent: 'fields' },
  { id: 'region', name: 'Region', kind: 'Dropdown', depth: 2, parent: 'fields' },
  { id: 'notify', name: 'Notify team', kind: 'Toggle', depth: 2, parent: 'fields' },
  { id: 'actions', name: 'Actions', kind: 'Group', depth: 1, parent: 'frame' },
  { id: 'cancel', name: 'Cancel', kind: 'Button', depth: 2, parent: 'actions' },
  { id: 'primary', name: 'Primary action', kind: 'Button', depth: 2, parent: 'actions' },
]
const layer = (id: El) => LAYERS.find((l) => l.id === id)!
const within = (el: El, scope: El): boolean => el === scope || (!!layer(el).parent && within(layer(el).parent!, scope))

type Id = 'contrast' | 'token' | 'spacing' | 'toggle' | 'label' | 'picto'
type Sev = 'High' | 'Medium' | 'Low'
type Issue = { id: Id; el: El; short: string; sev: Sev; kind: 'Measured' | 'Suggestion'; cat: string; title: string; why: string; guide: string; sources: [string, string][]; from: string; to: string; done: string }
/** IBM pictograms Carbon IQ can suggest for this screen; the first is its pick. */
const PICTOS: { file: string; name: string }[] = [{ file: '/assets/b28b8.svg', name: 'Add document' }, { file: '/assets/22e4b.svg', name: 'Software development' }, { file: '/assets/2d442.svg', name: 'Puzzle' }]
const HELPER_BAD = '#a8a8a8', HELPER_OK = '#6f6f6f', FILL_BAD = '#3d70e0', FILL_OK = '#0f62fe'
const GAPS_BAD = [14, 22, 27], GAPS_OK = [24, 24, 24]

const ISSUES: Issue[] = [
  { id: 'contrast', el: 'helper', sev: 'High', kind: 'Measured', cat: 'Accessibility', title: 'Helper text is hard to read',
    short: `Too pale: ${ratio(HELPER_BAD, '#ffffff')}. Needs 4.5:1.`,
    why: 'Pale small text is hard to read for people with low vision, in bright light or on a poor screen. Helper text often carries the instruction people need.',
    guide: 'Small text needs a contrast ratio of at least 4.5:1 with its background. Carbon’s $text-helper token (Gray 60 in the White theme) is designed for helper text.',
    sources: [['WCAG 2.1 · 1.4.3 Contrast (minimum)', 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html'], ['Carbon · Colour tokens', 'https://carbondesignsystem.com/elements/color/tokens/']],
    from: `${HELPER_BAD} · ${ratio(HELPER_BAD, '#ffffff')}`, to: `$text-helper · ${ratio(HELPER_OK, '#ffffff')}`, done: `Rechecked: ${ratio(HELPER_OK, '#ffffff')}, passes 4.5:1` },
  { id: 'token', el: 'primary', sev: 'Medium', kind: 'Measured', cat: 'Colour', title: 'Button colour isn’t a Carbon token',
    short: 'Close to Carbon blue, but hard-coded.',
    why: 'A hard-coded colour that only looks close to the system breaks consistency, and won’t change with themes or future updates.',
    guide: 'Primary buttons use the $button-primary token: Blue 60 (#0f62fe) in the White theme. Apply the token, not a similar hex value.',
    sources: [['Carbon · Colour tokens', 'https://carbondesignsystem.com/elements/color/tokens/'], ['Carbon · Button style', 'https://carbondesignsystem.com/components/button/style/']],
    from: `${FILL_BAD} · not in the palette`, to: '$button-primary · #0f62fe', done: 'Rechecked: uses $button-primary' },
  { id: 'spacing', el: 'fields', sev: 'Medium', kind: 'Measured', cat: 'Spacing', title: 'Field spacing is off the scale',
    short: 'Gaps of 14, 22, 27px. Carbon uses 24.',
    why: 'Uneven gaps make a form harder to scan and make related fields look unrelated. One-off values also multiply across a product.',
    guide: 'Carbon spacing comes from one scale: 2, 4, 8, 12, 16, 24, 32, 40, 48px and up ($spacing-01 onwards). 14, 22 and 27px are not on it. Using $spacing-06 (24px) between fields keeps one rhythm.',
    sources: [['Carbon · Spacing', 'https://carbondesignsystem.com/elements/spacing/overview/']],
    from: GAPS_BAD.map((g) => `${g}px`).join(' · '), to: '$spacing-06 · 24px', done: 'Rechecked: all gaps on the scale' },
  { id: 'toggle', el: 'notify', sev: 'Medium', kind: 'Suggestion', cat: 'Components', title: 'A toggle inside a form that saves later',
    short: 'Toggles act instantly. This form saves on Create.',
    why: 'A toggle suggests the change happens straight away. In this form nothing is saved until “Create project”, so the control sets the wrong expectation.',
    guide: 'Carbon uses a toggle for settings that take effect immediately, and a checkbox for choices submitted with a form. This depends on how the screen behaves, so it is a suggestion, not a rule.',
    sources: [['Carbon · Toggle usage', 'https://carbondesignsystem.com/components/toggle/usage/'], ['Carbon · Checkbox usage', 'https://carbondesignsystem.com/components/checkbox/usage/']],
    from: 'Toggle', to: 'Checkbox', done: 'Applied. Your decision is noted with the review' },
  { id: 'label', el: 'primary', sev: 'Low', kind: 'Suggestion', cat: 'Content', title: 'The button label doesn’t say what happens',
    short: 'Name the action, not the click.',
    why: '“Click here” describes the gesture, not the outcome. People scanning the page, and screen-reader users moving between buttons, can’t tell what it does.',
    guide: 'Carbon button labels name the action, usually a verb and a noun, such as “Create project”. The best wording depends on the product, so this is a suggestion.',
    sources: [['Carbon · Button usage', 'https://carbondesignsystem.com/components/button/usage/']],
    from: '“Click here”', to: '“Create project”', done: 'Applied. Your decision is noted with the review' },
  { id: 'picto', el: 'heading', sev: 'Low', kind: 'Suggestion', cat: 'Visual assets', title: 'The header has no visual cue',
    short: 'A pictogram shows what this screen is for, at a glance.',
    why: 'A familiar visual helps people recognise the task before they read, and makes a set of IBM screens feel like one product.',
    guide: 'IBM pictograms communicate an idea at a glance, in places like headers, empty states and onboarding. Use one from the IBM Pictogram Library at a consistent size, rather than a one-off illustration.',
    sources: [['Carbon · Pictograms', 'https://carbondesignsystem.com/elements/pictograms/usage/']],
    from: 'No visual', to: 'IBM pictogram · 48px', done: 'Applied. Pictogram added above the heading' },
]
const SEV_C: Record<Sev, string> = { High: '#ff8389', Medium: '#f1c21b', Low: '#78a9ff' }
const SEV_ORDER: Sev[] = ['High', 'Medium', 'Low']
const CHECKS = ['Contrast', 'Colour tokens', 'Spacing', 'Components', 'Content', 'Visual assets']
type Status = 'open' | 'applied' | 'rejected'
type Phase = 'idle' | 'scanning' | 'results'

/* ================================================================ the design canvas */

type Look = { helper: string; fill: string; label: string; gaps: number[]; checkbox: boolean; picto: string | null }
const lookOf = (st: Record<Id, Status>, pick = 0): Look => ({
  picto: st.picto === 'applied' ? PICTOS[pick].file : null,
  helper: st.contrast === 'applied' ? HELPER_OK : HELPER_BAD, fill: st.token === 'applied' ? FILL_OK : FILL_BAD,
  label: st.label === 'applied' ? 'Create project' : 'Click here', gaps: st.spacing === 'applied' ? GAPS_OK : GAPS_BAD, checkbox: st.toggle === 'applied',
})

function Hit({ id, sel, onSel, marks, children, className = '' }: { id: El; sel: El; onSel: (e: El) => void; marks: React.ReactNode; children: React.ReactNode; className?: string }) {
  const on = sel === id
  return (
    <div className={`group/hit relative ${className}`} onClick={(e) => { e.stopPropagation(); onSel(id) }}>
      {children}
      <span aria-hidden className={`pointer-events-none absolute -inset-1 border transition ${on ? 'border-2 border-[#0a6fd1]' : 'border-transparent group-hover/hit:border-[#0a6fd1]/60'}`} />
      {on && <span aria-hidden className="pointer-events-none absolute -top-[22px] left-[-4px] z-10 whitespace-nowrap bg-[#0a6fd1] px-1.5 py-0.5 text-[10px] text-white" style={{ fontFamily: 'Inter Tight, sans-serif' }}>{layer(id).kind} · {layer(id).name}</span>}
      {marks}
    </div>
  )
}

function Canvas({ look, sel, onSel, marks }: { look: Look; sel: El; onSel: (e: El) => void; marks: (el: El) => React.ReactNode }) {
  const p = { sel, onSel }
  return (
    <div className="relative w-full max-w-[420px]" onClick={() => onSel('frame')}>
      <button onClick={(e) => { e.stopPropagation(); onSel('frame') }} className={`mb-1.5 text-[11px] ${sel === 'frame' ? 'text-[#78a9ff]' : 'text-white/60 hover:text-white/80'}`}>Create project</button>
      <div className={`relative bg-white p-7 text-[#161616] ${sel === 'frame' ? 'outline outline-2 outline-[#0a6fd1]' : ''}`} style={{ fontFamily: PLEX }}>
        <Hit id="heading" {...p} marks={marks('heading')}>{look.picto && <img src={look.picto} alt="" width={48} height={48} className="mb-4" style={{ animation: 'ciq-in 400ms both' }} />}<p className="text-[12px] text-[#525252]">Projects</p><p className="mt-1 text-[24px] leading-tight">Create project</p></Hit>
        <Hit id="fields" {...p} marks={marks('fields')} className="mt-6">
          <Hit id="name" {...p} marks={marks('name')}>
            <p className="text-[12px] text-[#525252]">Project name</p>
            <div className="mt-1.5 h-10 border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 pt-2.5 text-[14px]">Atlas migration</div>
            <Hit id="helper" {...p} marks={marks('helper')} className="mt-1.5"><p className="text-[12px] transition-colors duration-700" style={{ color: look.helper }}>Use 3 to 40 characters.</p></Hit>
          </Hit>
          <div className="transition-[height] duration-700" style={{ height: look.gaps[0] }} />
          <Hit id="description" {...p} marks={marks('description')}><p className="text-[12px] text-[#525252]">Description</p><div className="mt-1.5 h-16 border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 pt-2.5 text-[14px] text-[#6f6f6f]">Optional</div></Hit>
          <div className="transition-[height] duration-700" style={{ height: look.gaps[1] }} />
          <Hit id="region" {...p} marks={marks('region')}><p className="text-[12px] text-[#525252]">Region</p><div className="mt-1.5 flex h-10 items-center justify-between border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 text-[14px]">Europe (Frankfurt)<span aria-hidden className="text-[11px]">⌄</span></div></Hit>
          <div className="transition-[height] duration-700" style={{ height: look.gaps[2] }} />
          <Hit id="notify" {...p} marks={marks('notify')}>
            {look.checkbox
              ? <div className="flex items-center gap-2.5 text-[14px]" style={{ animation: 'ciq-in 400ms both' }}><span className="grid h-4 w-4 place-items-center bg-[#161616] text-[10px] text-white">✓</span>Notify my team when it’s created</div>
              : <div className="flex items-center gap-3 text-[14px]"><span className="relative h-5 w-10 rounded-full bg-[#24a148]"><span className="absolute right-[3px] top-[3px] h-3.5 w-3.5 rounded-full bg-white" /></span>Notify my team when it’s created</div>}
          </Hit>
        </Hit>
        <Hit id="actions" {...p} marks={marks('actions')} className="mt-8">
          <div className="grid grid-cols-2 gap-px">
            <Hit id="cancel" {...p} marks={marks('cancel')}><span className="block bg-[#393939] px-3.5 py-3.5 text-[14px] text-white">Cancel</span></Hit>
            <Hit id="primary" {...p} marks={marks('primary')}><span className="flex items-center justify-between px-3.5 py-3.5 text-[14px] text-white transition-colors duration-700" style={{ background: look.fill }}><span key={look.label} style={{ animation: 'ciq-in 400ms both' }}>{look.label}</span><span aria-hidden>+</span></span></Hit>
          </div>
        </Hit>
      </div>
    </div>
  )
}

/* ================================================================ before / after previews */

function Preview({ id, after, pick = 0 }: { id: Id; after: boolean; pick?: number }) {
  const box = 'grid h-[84px] place-items-center bg-white p-3 text-[#161616]'
  if (id === 'contrast') { const c = after ? HELPER_OK : HELPER_BAD; return <div className={box}><p className="text-[12px]" style={{ color: c }}>Use 3 to 40 characters.</p></div> }
  if (id === 'token') { const c = after ? FILL_OK : FILL_BAD; return <div className={box}><span className="inline-block px-3 py-2 text-[12px] text-white" style={{ background: c }}>Create project</span></div> }
  if (id === 'spacing') { const g = after ? GAPS_OK : GAPS_BAD; return <div className={box}><div className="w-full max-w-[70px] -translate-x-3">{[0, 1, 2, 3].map((k) => <div key={k}><div className="h-3 bg-[#e0e0e0]" />{k < 3 && <div className="relative" style={{ height: g[k] / 2.2 }}><span className="absolute -right-9 top-1/2 -translate-y-1/2 font-mono text-[9.5px] text-[#525252]">{g[k]}px</span></div>}</div>)}</div></div> }
  if (id === 'picto') return <div className={box}><div className="w-full">{after && <img src={PICTOS[pick].file} alt="" width={28} height={28} className="mb-1.5" />}<p className="text-[9px] text-[#525252]">Projects</p><p className="text-[13px]">Create project</p></div></div>
  if (id === 'toggle') return <div className={box}>{after ? <div className="flex items-center gap-2 text-[12px]"><span className="grid h-3.5 w-3.5 place-items-center bg-[#161616] text-[9px] text-white">✓</span>Notify my team</div> : <div className="flex items-center gap-2 text-[12px]"><span className="relative h-4 w-8 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>Notify my team</div>}</div>
  return <div className={box}><span className="inline-flex items-center gap-3 bg-[#0f62fe] px-3 py-2 text-[12px] text-white">{after ? 'Create project' : 'Click here'}<span aria-hidden>+</span></span></div>
}

/* ================================================================ the Carbon IQ panel */

function CatIcon({ cat }: { cat: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-white/70">
      {cat === 'Accessibility' && <><path {...p} d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" /><circle {...p} cx="8" cy="8" r="2" /></>}
      {cat === 'Colour' && <path {...p} d="M8 2s4.5 4.6 4.5 7.6a4.5 4.5 0 0 1-9 0C3.5 6.6 8 2 8 2Z" />}
      {cat === 'Spacing' && <><path {...p} d="M2.5 2.5h11M2.5 13.5h11" /><path {...p} d="M8 5v6M6 6.8 8 5l2 1.8M6 9.2 8 11l2-1.8" /></>}
      {cat === 'Components' && <><rect {...p} x="1.5" y="4.5" width="13" height="7" rx="3.5" /><circle cx="11" cy="8" r="2" fill="currentColor" /></>}
      {cat === 'Content' && <path {...p} d="M2.5 12.5 5.5 3.5l3 9M3.5 9.5h4M10.5 7.5h3M10.5 10.5h3" />}
      {cat === 'Visual assets' && <><rect {...p} x="2" y="3" width="12" height="10" rx="1" /><circle {...p} cx="6" cy="6.5" r="1.2" /><path {...p} d="m2.5 12 4-4 3 3 1.5-1.5 2.5 2.5" /></>}
    </svg>
  )
}

const Mark = () => <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-[6px] bg-[#0F62FE] text-[9.5px] font-semibold tracking-tight text-white">IQ</span>
const Btn = ({ children, onClick, kind = 'primary', className = '' }: { children: React.ReactNode; onClick: () => void; kind?: 'primary' | 'secondary' | 'ghost'; className?: string }) => (
  <button onClick={onClick} className={`px-3.5 py-2.5 text-left text-[13px] transition ${kind === 'primary' ? 'bg-[#0F62FE] text-white hover:bg-[#0050e6]' : kind === 'secondary' ? 'bg-[#393939] text-white hover:bg-[#4c4c4c]' : 'text-[#78a9ff] hover:bg-white/5'} ${className}`}>{children}</button>
)

export function Workspace({ preview = false }: { preview?: boolean }) {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState<El>('frame')
  const [phase, setPhase] = useState<Phase>(preview ? 'results' : 'idle')
  const [scope, setScope] = useState<El>('frame')
  const [scan, setScan] = useState(0)
  const [st, setSt] = useState<Record<Id, Status>>({ contrast: 'open', token: 'open', spacing: 'open', toggle: 'open', label: 'open', picto: 'open' })
  const [open, setOpen] = useState<Id | null>(null)
  const [why, setWhy] = useState(false)
  const [pick, setPick] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const look = lookOf(st, pick)
  const found = ISSUES.filter((x) => within(x.el, scope)).sort((a, b) => SEV_ORDER.indexOf(a.sev) - SEV_ORDER.indexOf(b.sev))
  const decided = found.filter((x) => st[x.id] !== 'open').length
  const complete = phase === 'results' && found.length > 0 && decided === found.length

  useEffect(() => {
    if (phase !== 'scanning') return
    if (reduce) { setScan(CHECKS.length); setPhase('results'); return }
    if (scan >= CHECKS.length) { const t = setTimeout(() => setPhase('results'), 350); return () => clearTimeout(t) }
    const t = setTimeout(() => setScan((x) => x + 1), 420)
    return () => clearTimeout(t)
  }, [phase, scan, reduce])

  const start = () => { setScope(sel); setScan(0); setOpen(null); setPhase('scanning') }
  const reset = () => { setPick(0); setSel('frame'); setScope('frame'); setPhase('idle'); setScan(0); setOpen(null); setWhy(false); setSt({ contrast: 'open', token: 'open', spacing: 'open', toggle: 'open', label: 'open', picto: 'open' }) }
  const show = (id: Id) => { setOpen(id); setWhy(false); setSel(ISSUES.find((x) => x.id === id)!.el); panel.current?.scrollTo({ top: 0 }) }
  const decide = (id: Id, s: Status) => setSt((p) => ({ ...p, [id]: s }))
  const next = () => { const rest = found.filter((x) => st[x.id] === 'open' && x.id !== open); if (rest[0]) show(rest[0].id); else setOpen(null) }

  const marks = (el: El) => {
    if (phase !== 'results') return null
    const here = found.filter((x) => x.el === el)
    if (!here.length) return null
    return <span className="absolute -right-3 -top-3 z-20 flex gap-1">{here.map((x) => { const s = st[x.id], n = ISSUES.indexOf(x) + 1; return (
      <button key={x.id} tabIndex={preview ? -1 : 0} onClick={(e) => { e.stopPropagation(); show(x.id) }} aria-label={`Finding ${n}: ${x.title}${s !== 'open' ? `, ${s}` : ''}`} className="grid h-6 w-6 place-items-center rounded-full text-[10.5px] font-semibold ring-2 ring-white transition hover:scale-110" style={{ background: s === 'applied' ? '#24a148' : s === 'rejected' ? '#8d8d8d' : SEV_C[x.sev], color: s === 'open' ? '#161616' : '#fff' }}>{s === 'applied' ? '✓' : s === 'rejected' ? '–' : n}</button>) })}</span>
  }
  const I = open ? ISSUES.find((x) => x.id === open)! : null

  return (
    <div className="overflow-hidden rounded-[4px] bg-[#1e2029] text-white shadow-[0_60px_120px_-50px_rgba(15,98,254,.45)] ring-1 ring-white/10" {...(preview ? { inert: true, 'aria-hidden': true } : {})}>
      {/* top bar */}
      <div className="flex h-11 items-center justify-between gap-4 border-b border-white/[0.07] px-4 text-[12px]">
        <p className="flex min-w-0 items-center gap-2 truncate"><span aria-hidden className="grid h-5 w-5 place-items-center rounded-[5px] bg-white/10 text-[10px]">#</span><span className="text-white/50">Sample files /</span> Create project</p>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden font-mono text-[10.5px] text-white/60 sm:inline">Interactive portfolio simulation</span>
          {!preview && <button onClick={reset} className="rounded-[6px] px-2.5 py-1 text-white/70 ring-1 ring-white/15 hover:text-white hover:ring-white/40">Reset</button>}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] xl:grid-cols-[200px_1fr_340px]">
        {/* layers */}
        <nav aria-label="Layers" className="hidden border-r border-white/[0.07] bg-[#22252f] py-3 xl:block">
          <p className="px-4 pb-2 text-[11px] text-white/60">Layers</p>
          <ul>{LAYERS.map((l) => { const on = sel === l.id, flag = phase === 'results' && found.some((x) => x.el === l.id && st[x.id] === 'open'); return (
            <li key={l.id}><button onClick={() => setSel(l.id)} aria-current={on ? 'true' : undefined} className={`flex w-full items-center gap-2 py-1.5 pr-3 text-left text-[12px] transition ${on ? 'bg-[#0a6fd1]/25 text-white' : 'text-white/70 hover:bg-white/[0.04]'}`} style={{ paddingLeft: 16 + l.depth * 12 }}>
              <span aria-hidden className="w-3 text-[9px] text-white/60">{l.kind === 'Frame' ? '#' : l.kind === 'Group' ? '▢' : l.kind === 'Text' ? 'T' : '◇'}</span><span className="truncate">{l.name}</span>{flag && <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff8389]" aria-label="has a finding" />}
            </button></li>) })}
          </ul>
        </nav>

        {/* canvas */}
        <div className="relative grid min-h-[600px] place-items-center px-6 py-12 sm:px-12" style={{ background: '#2a2d38', backgroundImage: 'radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
          <Canvas look={look} sel={sel} onSel={(e) => !preview && setSel(e)} marks={marks} />
          {phase === 'scanning' && !reduce && <span aria-hidden className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#0F62FE]/15 to-transparent" style={{ animation: 'ciq-scan 1.1s linear infinite', top: 0 }} />}
        </div>

        {/* panel */}
        <div ref={panel} className="flex max-h-[720px] min-h-[600px] flex-col overflow-y-auto border-t border-white/[0.07] bg-[#161616] lg:border-l lg:border-t-0" style={{ fontFamily: PLEX }} aria-live="polite">
          <div className="sticky top-0 z-10 flex items-center gap-2.5 border-b border-white/[0.07] bg-[#161616] px-4 py-3"><Mark /><span className="text-[14px]">Carbon IQ</span><span className="ml-auto text-[11px] text-white/60">Design review</span></div>

          {phase === 'idle' && (
            <div className="flex flex-1 flex-col p-4">
              <div className="bg-[#262626] p-4">
                <p className="text-[11px] text-white/60">Selection</p>
                <p className="mt-1 text-[15px]">{layer(sel).name}</p>
                <p className="text-[12px] text-white/50">{layer(sel).kind}</p>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-white/70">I’ll review {sel === 'frame' ? 'this frame' : 'this layer and anything inside it'} against Carbon guidance: contrast, colour tokens, spacing, components, content and visual assets.</p>
              <Btn onClick={start} className="mt-5">Start review</Btn>
              <p className="mt-auto pt-6 text-[12px] leading-relaxed text-white/60">Select a layer, or click on the canvas, to review a single element instead.</p>
            </div>
          )}

          {phase === 'scanning' && (
            <div className="p-4">
              <p className="text-[13px] text-white/70">Reviewing {layer(scope).name}</p>
              <ol className="mt-4 space-y-2.5 text-[13px]">{CHECKS.map((c, i) => <li key={c} className={`flex items-center gap-2.5 transition-opacity ${i <= scan ? '' : 'opacity-35'}`}><span className={`grid h-4 w-4 place-items-center rounded-full text-[9px] ${i < scan ? 'bg-[#24a148]' : i === scan ? 'animate-pulse ring-1 ring-[#78a9ff]' : 'ring-1 ring-white/30'}`}>{i < scan ? '✓' : ''}</span>Checking {c.toLowerCase()}</li>)}</ol>
            </div>
          )}

          {phase === 'results' && !I && (
            <div className="flex flex-1 flex-col p-4">
              {found.length === 0 ? (
                <div className="bg-[#262626] p-4"><p className="text-[14px]">No findings on {layer(scope).name}.</p><p className="mt-1 text-[12.5px] text-white/55">The issues on this screen sit elsewhere.</p><Btn onClick={() => { setSel('frame'); setScope('frame'); setScan(0); setPhase('scanning') }} className="mt-4">Review the whole frame</Btn></div>
              ) : (
                <>
                  {complete ? (
                    <div className="border-l-[3px] border-[#42be65] bg-[#262626] p-4" style={{ animation: 'ciq-in 400ms both' }}>
                      <p className="text-[14px]">Review complete</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white/60">{found.filter((x) => st[x.id] === 'applied').length} applied · {found.filter((x) => st[x.id] === 'rejected').length} kept as is. Measured fixes were rechecked against the same rules.</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[24px] font-light leading-none tabular-nums">{found.length}<span className="ml-2 text-[13px] text-white/55">finding{found.length > 1 ? 's' : ''} in {layer(scope).name}</span></p>
                      <div className="mt-4 flex gap-3 text-[11.5px] text-white/60">{SEV_ORDER.map((s) => { const n = found.filter((x) => x.sev === s).length; return n ? <span key={s} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: SEV_C[s] }} />{n} {s.toLowerCase()}</span> : null })}</div>
                    </div>
                  )}
                  <ul className="mt-5 border-t border-white/[0.08]">
                    {found.map((x) => { const s = st[x.id]; return (
                      <li key={x.id} className="border-b border-white/[0.08]">
                        <button onClick={() => show(x.id)} className="grid w-full grid-cols-[10px_1fr] gap-3 py-3 text-left hover:bg-white/[0.03]">
                          <span className="mt-1.5 h-2 w-2 rounded-full" style={{ background: s === 'applied' ? '#42be65' : s === 'rejected' ? '#8d8d8d' : SEV_C[x.sev] }} />
                          <span>
                            <span className={`block text-[13.5px] leading-snug ${s !== 'open' ? 'text-white/55' : ''}`}>{x.title}</span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] text-white/60"><span>{layer(x.el).name}</span><span>·</span><span style={{ color: x.kind === 'Measured' ? '#6fdc8c' : '#be95ff' }}>{x.kind}</span>{s !== 'open' && <><span>·</span><span>{s === 'applied' ? 'Applied' : 'Kept as is'}</span></>}</span>
                          </span>
                        </button>
                      </li>) })}
                  </ul>
                  <div className="mt-4 space-y-1.5 text-[11.5px] leading-relaxed text-white/60">
                    <p><span style={{ color: '#6fdc8c' }}>Measured</span>: calculated against a rule, with one right answer.</p>
                    <p><span style={{ color: '#be95ff' }}>Suggestion</span>: depends on context. You decide.</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {!preview && sel !== scope && <Btn kind="secondary" onClick={start}>Review {layer(sel).name} instead</Btn>}
                    {!preview && <Btn kind="ghost" onClick={reset}>Reset demo</Btn>}
                  </div>
                </>
              )}
            </div>
          )}

          {phase === 'results' && I && (
            <div key={I.id} className="flex flex-1 flex-col p-4" style={{ animation: 'ciq-in 300ms ease-out both' }}>
              <button onClick={() => setOpen(null)} className="self-start text-[12px] text-[#78a9ff] hover:underline">← All findings</button>
              <p className="mt-5 flex items-center gap-2 text-[11.5px] text-white/55"><CatIcon cat={I.cat} /><span>{I.cat}</span><span className="ml-auto flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ background: SEV_C[I.sev] }} />{I.sev}</span></p>
              <p className="mt-2 text-[17px] leading-snug">{I.title}</p>
              <p className="mt-1 text-[13px] text-white/65">{I.short}</p>

              <div className="mt-4 grid grid-cols-2 gap-2" style={{ fontFamily: PLEX }}>
                {[false, true].map((a) => (
                  <div key={String(a)}>
                    <div className="relative"><Preview id={I.id} after={a} pick={pick} /><span aria-label={a ? 'After' : 'Before'} className="absolute left-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full text-[9px] font-semibold text-white" style={{ background: a ? '#24a148' : '#da1e28' }}>{a ? '✓' : '✕'}</span></div>
                    <p className={`mt-1.5 font-mono text-[10px] leading-snug ${a ? 'text-white/85' : 'text-white/60 line-through decoration-white/25'}`}>{a ? I.to : I.from}</p>
                  </div>
                ))}
              </div>

              {I.id === 'picto' && (
                <div className="mt-4">
                  <p className="text-[11.5px] text-white/60">From the IBM Pictogram Library</p>
                  <div role="radiogroup" aria-label="Choose a pictogram" className="mt-2 grid grid-cols-3 gap-2">
                    {PICTOS.map((x, j) => (
                      <button key={x.file} role="radio" aria-checked={pick === j} onClick={() => setPick(j)} disabled={st.picto !== 'open'} className={`flex flex-col items-center gap-1.5 bg-white px-2 pb-2 pt-3 text-[10px] text-[#525252] transition ${pick === j ? 'outline outline-2 outline-[#0F62FE]' : 'opacity-80 hover:opacity-100'}`}>
                        <img src={x.file} alt="" width={32} height={32} />
                        <span className="leading-tight">{x.name}</span>
                        {j === 0 && <span className="text-[9.5px] text-[#0F62FE]">Suggested</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button onClick={() => setWhy((w) => !w)} aria-expanded={why} className="mt-4 self-start text-[12px] text-[#78a9ff] hover:underline">{why ? 'Hide the rule' : 'Why? See the Carbon rule'}</button>
              {why && (
                <div className="mt-2 border-l-2 border-[#0F62FE] bg-[#262626] p-3 text-[12.5px] leading-relaxed" style={{ animation: 'ciq-in 250ms ease-out both' }}>
                  <p className="text-white/75">{I.why}</p>
                  <p className="mt-2">{I.guide}</p>
                  <ul className="mt-2 space-y-1">{I.sources.map(([l, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="text-[11.5px] text-[#78a9ff] hover:underline">{l} ↗</a></li>)}</ul>
                </div>
              )}

              <div className="mt-5 border-t border-white/[0.08] pt-4">
                {st[I.id] === 'open' ? (
                  <div className="grid grid-cols-2 gap-px"><Btn onClick={() => decide(I.id, 'applied')}>Apply</Btn><Btn kind="secondary" onClick={() => decide(I.id, 'rejected')}>Keep as is</Btn></div>
                ) : (
                  <div style={{ animation: 'ciq-in 300ms both' }}>
                    <p className="flex items-start gap-2 text-[13px]"><span style={{ color: st[I.id] === 'applied' ? '#42be65' : '#a8a8a8' }}>{st[I.id] === 'applied' ? '✓' : '–'}</span>{st[I.id] === 'applied' ? I.done : 'Kept as is. Nothing on the canvas changed.'}</p>
                    <div className="mt-3 flex gap-2"><Btn kind="ghost" onClick={() => setSt((p) => ({ ...p, [I.id]: 'open' }))}>Undo</Btn><Btn kind="ghost" onClick={next}>{found.some((x) => st[x.id] === 'open' && x.id !== I.id) ? 'Next finding' : 'Back to summary'}</Btn></div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* layer picker for smaller screens */}
      {!preview && <div className="flex gap-1.5 overflow-x-auto border-t border-white/[0.07] px-4 py-3 xl:hidden" aria-label="Select a layer">{LAYERS.map((l) => <button key={l.id} onClick={() => setSel(l.id)} aria-pressed={sel === l.id} className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] ${sel === l.id ? 'bg-[#0a6fd1] text-white' : 'bg-white/[0.06] text-white/70'}`}>{l.name}</button>)}</div>}
    </div>
  )
}
