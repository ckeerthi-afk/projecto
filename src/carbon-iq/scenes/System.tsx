import { Fragment, useEffect, useState } from 'react'
import { ratio } from '../data/contrast'
import guide from '../data/fieldguide.json'
import { C, Display, Kicker, Lead, Note, PLEX, Scene, useReducedMotion, useSeen } from '../kit'

/* ================================================================ 10 · from design concept to working tool */

type Node = 'figma' | 'code' | 'rules' | 'ui'
const FILES: { name: string; dir?: string; does: string; nodes: Node[]; link: number; code: string }[] = [
  { name: 'manifest.json', does: 'Registers Carbon IQ as a Figma plugin: its logic and its panel.', nodes: ['figma', 'code', 'ui'], link: -1, code:
`{
  "name": "Carbon IQ",
  "api": "1.0.0",
  "editorType": ["figma"],
  "main": "code.js",
  "ui": "ui.html"
}` },
  { name: 'code.ts', does: 'Runs inside Figma. Reads the selected frame and every layer in it.', nodes: ['figma', 'code'], link: 0, code:
`figma.showUI(__html__, { width: 360, height: 560 })

figma.ui.onmessage = (msg) => {
  if (msg.type === 'review') review()
}

function review() {
  const frame = figma.currentPage.selection[0]
  if (!frame) return figma.notify('Select a frame to review')

  // every layer inside the frame, with its real properties
  const layers = 'findAll' in frame ? frame.findAll() : []
  const findings = layers.flatMap((node) => checkAll(node))

  figma.ui.postMessage({ type: 'findings', findings })
}` },
  { name: 'rules.json', dir: 'rules', does: 'Carbon guidance rewritten as rules, each with a type of check and a source.', nodes: ['rules'], link: 1, code:
`[
  { "id": "contrast-min", "category": "Accessibility",
    "check": "measured", "min": 4.5, "source": "WCAG 1.4.3" },

  { "id": "spacing-scale", "category": "Spacing",
    "check": "measured", "scale": [2, 4, 8, 12, 16, 24, 32, 40, 48] },

  { "id": "toggle-in-form", "category": "Components",
    "check": "suggestion",
    "asks": "Does this form save on submit?" }
]` },
  { name: 'contrast.ts', dir: 'rules', does: 'A measured check: calculated from the layer, never guessed.', nodes: ['code', 'rules'], link: 1, code:
`export function contrast(node: SceneNode): Finding | null {
  if (node.type !== 'TEXT') return null

  const fg = solidColour(node.fills)
  const bg = backgroundBehind(node)
  const found = ratio(fg, bg)           // e.g. 2.37

  if (found >= 4.5) return null
  return {
    rule: 'contrast-min', kind: 'measured',
    nodeId: node.id, found, needs: 4.5,
  }
}` },
  { name: 'ui.html', does: 'The Carbon IQ panel. Shows each finding with its reason and source.', nodes: ['ui', 'code'], link: 2, code:
`<button id="review">Review frame</button>
<ol id="findings"></ol>

<script>
  review.onclick = () =>
    parent.postMessage({ pluginMessage: { type: 'review' } }, '*')

  onmessage = (e) => {
    const { type, findings } = e.data.pluginMessage
    if (type === 'findings') render(findings)
    // each one: what, why, source, and Apply / Keep as is
  }
</script>` },
]
const B_HOLD = 5200

/** Tiny highlighter: just enough colour to read the code. */
function Code({ src }: { src: string }) {
  const rx = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|function|return|if|export|null|type|in)\b|\b(\d+(?:\.\d+)?)\b|\b(figma|parent)\b|(\w+)(?=\()/g
  return (
    <>{src.split('\n').map((raw, n) => {
      const indent = raw.length - raw.trimStart().length, line = raw.trimStart()
      const out: React.ReactNode[] = []; let last = 0, m: RegExpExecArray | null
      rx.lastIndex = 0
      while ((m = rx.exec(line))) {
        if (m.index > last) out.push(line.slice(last, m.index))
        const c = m[1] ? 'rgba(255,255,255,.55)' : m[2] ? '#6fdcc2' : m[3] ? '#be95ff' : m[4] ? '#f1c21b' : m[5] ? '#78a9ff' : '#a6c8ff'
        out.push(<span key={m.index} style={{ color: c }}>{m[0]}</span>)
        last = m.index + m[0].length
      }
      out.push(line.slice(last))
      return <div key={n} className="flex"><span className="w-9 shrink-0 select-none pr-4 text-right text-white/60">{n + 1}</span><span className="whitespace-pre" style={{ paddingLeft: `${indent}ch` }}>{out}</span></div>
    })}</>
  )
}

const MAP: { id: Node; k: string; sub: string }[] = [
  { id: 'figma', k: 'Figma file', sub: 'The frame she selected' },
  { id: 'code', k: 'code.ts', sub: 'Plugin sandbox, inside Figma' },
  { id: 'rules', k: 'Rules', sub: 'Carbon guidance, as checks' },
  { id: 'ui', k: 'Carbon IQ panel', sub: 'ui.html, next to her design' },
]
const LINKS = ['currentPage.selection', 'checkAll(node)', 'postMessage(findings)']

export function Build() {
  const [i, setI] = useState(1)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>()
  useEffect(() => {
    if (paused || !seen || reduce) return
    const t = setTimeout(() => setI((x) => (x + 1) % FILES.length), B_HOLD)
    return () => clearTimeout(t)
  }, [i, paused, seen, reduce, tick])
  const go = (j: number) => { setI(j); setTick((t) => t + 1) }
  const f = FILES[i]
  return (
    <Scene id="build" bg={C.warm}>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <Kicker id="build" />
          <Display className="mt-6" quiet="to working tool.">From design concept</Display>
        </div>
        <Lead>I built it as a Figma plugin with IBM Bob. I wrote the plans and prompts, Bob wrote much of the code, and I reviewed and iterated on it.</Lead>
      </div>

      <div ref={ref} className="mt-14 overflow-hidden rounded-[4px] bg-[#161616] text-white shadow-[0_30px_60px_-30px_rgba(23,26,34,.45)]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => { setPaused(false); setTick((t) => t + 1) }}>
        {/* window bar */}
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3 text-[12px] text-white/60">
          <span className="flex gap-1.5">{[0, 1, 2].map((k) => <span key={k} className="h-2.5 w-2.5 rounded-full bg-white/15" />)}</span>
          <span className="ml-2">IBM Bob</span><span className="text-white/60">/</span><span className="text-white">carbon-iq-plugin</span>
          <span className="ml-auto hidden font-mono text-[11px] text-white/60 sm:inline">{f.dir ? `${f.dir}/` : ''}{f.name}</span>
        </div>

        <div className="grid lg:grid-cols-[190px_minmax(0,1fr)_300px]">
          {/* files */}
          <nav aria-label="Plugin files" className="flex gap-1 overflow-x-auto border-b border-white/[0.08] p-3 font-mono text-[12px] lg:block lg:border-b-0 lg:border-r">
            <p className="hidden px-2 pb-2 text-[10.5px] uppercase tracking-[0.14em] text-white/60 lg:block">Files</p>
            {FILES.map((x, j) => { const on = i === j; return (
              <Fragment key={x.name}>
              {x.dir && j === FILES.findIndex((y) => y.dir === x.dir) && <p className="hidden px-2 pt-1.5 text-white/60 lg:block">{x.dir}/</p>}
              <button onClick={() => go(j)} aria-pressed={on} className={`relative block shrink-0 rounded-[4px] px-2 py-1.5 text-left transition-colors lg:w-full ${on ? 'bg-white/[0.08] text-white' : 'text-white/60 hover:text-white'}`} style={{ paddingLeft: x.dir ? 22 : undefined }}>
                {x.name}
                {on && !reduce && <span key={`${i}-${tick}`} aria-hidden className="absolute inset-x-2 bottom-0 h-px origin-left bg-[#4589ff]" style={{ animation: `ciq-fill ${B_HOLD}ms linear both`, animationPlayState: paused || !seen ? 'paused' : 'running' }} />}
              </button>
              </Fragment>) })}
          </nav>

          {/* editor */}
          <div className="flex min-h-[420px] flex-col border-b border-white/[0.08] lg:border-b-0">
            <pre key={i} className="flex-1 overflow-x-auto px-3 py-5 font-mono text-[12px] leading-[1.75] text-white" style={{ animation: 'ciq-in 350ms ease-out both' }}><Code src={f.code} /></pre>
            <p className="border-t border-white/[0.08] px-5 py-3 text-[14px] text-white"><span className="mr-2 font-mono text-[11px] text-[#78a9ff]">{f.name}</span>{f.does}</p>
          </div>

          {/* how it connects */}
          <div className="border-white/[0.08] p-5 lg:border-l">
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-white/60">How it connects</p>
            <ol className="mt-4">
              {MAP.map((n, j) => { const on = f.nodes.includes(n.id); return (
                <li key={n.id}>
                  <div className={`rounded-[6px] px-3.5 py-3 transition-colors duration-300 ${on ? 'bg-[#0F62FE] text-white' : 'bg-white/[0.04] text-white/60'}`}>
                    <p className="text-[14px]">{n.k}</p>
                    <p className={`mt-0.5 text-[11.5px] ${on ? 'text-white' : 'text-white/60'}`}>{n.sub}</p>
                  </div>
                  {j < MAP.length - 1 && (
                    <div className="flex items-center gap-2 py-1.5 pl-4">
                      <span aria-hidden className={`h-5 w-px transition-colors ${f.link === j ? 'bg-[#78a9ff]' : 'bg-white/15'}`} />
                      <span className={`font-mono text-[10.5px] transition-colors ${f.link === j ? 'text-[#78a9ff]' : 'text-white/60'}`}>{LINKS[j]}</span>
                    </div>
                  )}
                </li>) })}
            </ol>
            <p className="mt-4 text-[11.5px] leading-snug text-white/60">Her decision goes back the same way: Apply or Keep as is, from the panel.</p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-[14px] text-[#6f6f6f]">Code simplified to show the plugin’s structure. The demo on this page is a separate React simulation.</p>
    </Scene>
  )
}

/* ================================================================ 11 · where should AI stop? */

type Side = 'rule' | 'judge'
/** The issue as it appears on the screen, drawn small. */
const Sample = ({ k }: { k: string }) => {
  const box = 'grid h-[76px] w-full place-items-center rounded-[4px] bg-[#f4f4f4]'
  if (k === 'contrast') return <div className={box}><span className="px-3 py-1.5 text-[12px]" style={{ background: '#78a9ff', color: '#fff', fontFamily: PLEX }}>Submit</span></div>
  if (k === 'spacing') return <div className={box}><div className="flex items-center"><span className="h-7 w-7 bg-[#c6c6c6]" /><span className="relative w-[22px]"><span className="absolute inset-x-0 top-1/2 h-px bg-[#ee5396]" /><span className="absolute -top-4 left-1/2 -translate-x-1/2 font-mono text-[9px] text-[#d02670]">22</span></span><span className="h-7 w-7 bg-[#c6c6c6]" /></div></div>
  if (k === 'token') return <div className={box}><div className="flex items-center gap-2"><span className="h-7 w-7" style={{ background: '#3d70e0' }} /><span className="font-mono text-[10px] text-[#6f6f6f]">#3d70e0</span></div></div>
  if (k === 'toggle') return <div className={box}><div className="flex items-center gap-1.5 text-[10.5px]" style={{ fontFamily: PLEX }}><span className="relative h-3.5 w-7 rounded-full bg-[#24a148]"><span className="absolute right-[2px] top-[2px] h-2.5 w-2.5 rounded-full bg-white" /></span>Updates<span className="ml-1 bg-[#0f62fe] px-1.5 py-0.5 text-[9.5px] text-white">Save</span></div></div>
  if (k === 'wording') return <div className={box}><span className="bg-[#0f62fe] px-3 py-1.5 text-[12px] text-white" style={{ fontFamily: PLEX }}>Click here</span></div>
  return <div className={box}><div className="w-[70%] rounded-[4px] bg-white p-2 shadow-sm"><span className="block h-1.5 w-2/3 rounded bg-[#c6c6c6]" /><span className="mt-1 block h-1.5 w-1/2 rounded bg-[#e0e0e0]" /></div></div>
}
const EX: { k: string; v: string; side: Side; says: string; why: string; ask?: boolean }[] = [
  { k: 'Text contrast', v: 'contrast', side: 'rule', says: '2.35:1. Small text needs 4.5:1.', why: 'A ratio has one right answer, worked out with the WCAG formula.' },
  { k: 'Spacing value', v: 'spacing', side: 'rule', says: '22px isn’t on the Carbon spacing scale. The nearest step is 24px.', why: 'The scale is a fixed list. A gap is on it or it isn’t.' },
  { k: 'Colour token', v: 'token', side: 'rule', says: 'Not a Carbon token. Use $button-primary.', why: 'A value matches a defined token or it doesn’t.' },
  { k: 'Toggle or checkbox', v: 'toggle', side: 'judge', says: 'This form saves later, so a checkbox may fit better.', why: 'The right control depends on when the change takes effect.' },
  { k: 'Button wording', v: 'wording', side: 'judge', says: 'A verb and a noun, like “Create project”, says what happens.', why: 'Good wording depends on the product and its users.' },
  { k: 'Custom component', v: 'custom', side: 'judge', says: 'I can’t check this against Carbon. Is it intentional?', why: 'It may be a deliberate product decision. The tool can’t know.', ask: true },
]
const SIDE: Record<Side, { k: string; lead: string; c: string; dot: string; tint: string; then: string }> = {
  rule: { k: 'Calculated', lead: 'One right answer. Carbon IQ measures it, and can prepare a fix for you to approve.', c: C.mintText, dot: C.mint, tint: '#eaf6f2', then: 'Fix ready · you approve it' },
  judge: { k: 'Suggested', lead: 'Depends on the screen. Carbon IQ explains its thinking, and you make the call.', c: C.irisText, dot: C.iris, tint: '#f6f3ff', then: 'A suggestion · you decide' },
}

export function Boundary() {
  return (
    <Scene id="boundary" bg={C.paper2}>
      <Kicker id="boundary" />
      <Display className="mt-6" quiet="Where the answer stops being certain.">Where should AI stop?</Display>
      <div className="relative mt-14 grid gap-4 lg:grid-cols-2 lg:gap-10">
        <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[#171A22]/15 lg:block" />
        {(['rule', 'judge'] as Side[]).map((sd) => { const S = SIDE[sd]; return (
          <div key={sd} className="rounded-[4px] p-5 md:p-7" style={{ background: S.tint }}>
            <p className="flex items-center gap-2.5 ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-none"><span className="h-3 w-3 rounded-full" style={{ background: S.dot }} />{S.k}</p>
            <p className="mt-3 max-w-[40ch] text-[16px] leading-snug text-[#6f6f6f]">{S.lead}</p>
            <ul className="mt-6 space-y-3">
              {EX.filter((x) => x.side === sd).map((x) => (
                <li key={x.k} className="group grid grid-cols-[110px_1fr] gap-4 rounded-[4px] bg-white p-3.5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(23,26,34,.5)] sm:grid-cols-[130px_1fr]">
                  <Sample k={x.v} />
                  <div className="min-w-0 py-0.5">
                    <p className="text-[12px] text-[#6f6f6f]">{x.k}</p>
                    <p className="mt-1 text-[16px] leading-snug" style={{ fontFamily: PLEX }}>“{x.says}”</p>
                    <p className="mt-2 text-[12px] font-medium" style={{ color: S.c }}>{x.ask ? 'A question · you answer it' : S.then}</p>
                  </div>
                  <p className="col-span-2 hidden border-t border-[#171A22]/[0.07] pt-2.5 text-[14px] text-[#6f6f6f] group-hover:block">Why: {x.why}</p>
                </li>))}
            </ul>
          </div>) })}
      </div>
      <p className="mt-8 max-w-[62ch] text-[16px] leading-relaxed text-[#6f6f6f]">Carbon IQ never changes the design on its own. On the left it can prepare a fix; on the right it only advises. In the portfolio simulation, both kinds of finding are scripted.</p>
    </Scene>
  )
}

/* ================================================================ 12 · the guidance behind the checks */

type Sheet = (typeof guide.sheets)[number]
const Callout = ({ x, y, n }: { x: number; y: number; n: number }) => <g><circle cx={x} cy={y} r="11" fill={C.blue} /><text x={x} y={y + 4} textAnchor="middle" className="fill-white font-mono text-[11px]">{n}</text></g>

function Diagram({ id }: { id: string }) {
  const t = 'font-mono text-[11px] fill-[#6f6f6f]'
  if (id === 'anatomy') return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="Button anatomy: label, icon and container, 48px high">
      <rect x="70" y="96" width="260" height="48" fill={C.blue} />
      <text x="86" y="125" className="fill-white text-[16px]" style={{ fontFamily: PLEX }}>Create project</text>
      <path d="M302 112v16M294 120h16" stroke="#fff" strokeWidth="1.6" />
      <line x1="350" x2="350" y1="96" y2="144" stroke="#ee5396" /><text x="358" y="124" className={t}>48px</text>
      <line x1="86" x2="140" y1="88" y2="60" stroke="#171A22" strokeOpacity=".3" /><Callout x={146} y={56} n={1} /><text x="164" y="60" className={t}>Label, left-aligned</text>
      <line x1="302" x2="302" y1="96" y2="60" stroke="#171A22" strokeOpacity=".3" /><Callout x={302} y={50} n={2} /><text x="250" y="30" className={t}>Icon, 16px</text>
      <line x1="200" x2="200" y1="144" y2="190" stroke="#171A22" strokeOpacity=".3" /><Callout x={200} y={200} n={3} /><text x="218" y="204" className={t}>Container, square corners</text>
    </svg>)
  if (id === 'spacing') { const s = [2, 4, 8, 12, 16, 24, 32, 40, 48, 64]; return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="The Carbon spacing scale from 2 to 64 pixels">
      {s.map((v, k) => <g key={v}><rect x={30 + k * 37} y={200 - v * 2.6} width="22" height={v * 2.6} fill="#ee5396" fillOpacity={0.25 + k * 0.06} /><text x={41 + k * 37} y="222" textAnchor="middle" className={t}>{v}</text><text x={41 + k * 37} y="240" textAnchor="middle" className="fill-[#6f6f6f] font-mono text-[9px]">{String(k + 1).padStart(2, '0')}</text></g>)}
      <text x="30" y="30" className={t}>$spacing-01 → $spacing-10 (px)</text>
    </svg>) }
  if (id === 'color') { const sw: [string, string, string][] = [['#0f62fe', '$button-primary', 'Blue 60'], ['#161616', '$text-primary', 'Gray 100'], ['#525252', '$text-secondary', 'Gray 70'], ['#6f6f6f', '$text-helper', 'Gray 60']]; return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="Carbon colour tokens and two contrast examples">
      {sw.map(([c, k, n], j) => <g key={k}><rect x={24 + j * 96} y="24" width="84" height="64" fill={c} /><text x={24 + j * 96} y="106" className="fill-[#171A22] font-mono text-[10px]">{k}</text><text x={24 + j * 96} y="120" className={t}>{n} · {c}</text></g>)}
      {[['#6f6f6f', true], ['#a8a8a8', false]].map(([c, ok], j) => <g key={c as string}><rect x={24 + j * 192} y="150" width="180" height="80" fill="#fff" stroke="#e0e0e0" /><text x={38 + j * 192} y="184" fill={c as string} className="text-[14px]" style={{ fontFamily: PLEX }}>Helper text</text><text x={38 + j * 192} y="212" className={t}>{ratio(c as string, '#ffffff')} {ok ? '✓ passes' : '✕ fails'} 4.5:1</text></g>)}
    </svg>) }
  if (id === 'access') return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="Accessibility: contrast, not colour alone, visible focus, visible labels">
      <g><rect x="20" y="20" width="180" height="100" fill="#fff" stroke="#e0e0e0" /><text x="36" y="62" className="fill-[#161616] text-[20px]" style={{ fontFamily: PLEX }}>4.5:1</text><text x="36" y="96" className={t}>small text · 3:1 large</text></g>
      <g><rect x="220" y="20" width="180" height="100" fill="#fff" stroke="#e0e0e0" /><rect x="236" y="44" width="148" height="28" fill="#f4f4f4" /><rect x="236" y="70" width="148" height="2" fill="#da1e28" /><circle cx="244" cy="90" r="6" fill="#da1e28" /><text x="244" y="93" textAnchor="middle" className="fill-white text-[9px]">!</text><text x="256" y="94" className="fill-[#da1e28] text-[11px]" style={{ fontFamily: PLEX }}>Enter a team name</text></g>
      <g><rect x="20" y="140" width="180" height="100" fill="#fff" stroke="#e0e0e0" /><rect x="44" y="172" width="132" height="36" fill={C.blue} /><rect x="40" y="168" width="140" height="44" fill="none" stroke={C.blue} strokeWidth="2" /><rect x="43" y="171" width="134" height="38" fill="none" stroke="#fff" strokeWidth="1" /><text x="36" y="232" className={t}>visible focus · $focus</text></g>
      <g><rect x="220" y="140" width="180" height="100" fill="#fff" stroke="#e0e0e0" /><text x="236" y="172" className="fill-[#525252] text-[11px]" style={{ fontFamily: PLEX }}>Email address</text><rect x="236" y="180" width="148" height="30" fill="#f4f4f4" /><rect x="236" y="208" width="148" height="1" fill="#8d8d8d" /><text x="236" y="232" className={t}>label above the field</text></g>
    </svg>)
  if (id === 'choice') return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="Decision: toggle if the change takes effect immediately, otherwise checkbox">
      <rect x="90" y="20" width="240" height="54" rx="0" fill="#fff" stroke="#e0e0e0" /><text x="210" y="44" textAnchor="middle" className="fill-[#161616] text-[14px]" style={{ fontFamily: PLEX }}>Does the change take effect</text><text x="210" y="62" textAnchor="middle" className="fill-[#161616] text-[14px]" style={{ fontFamily: PLEX }}>immediately?</text>
      <path d="M160 74 L100 130 M260 74 L320 130" stroke="#171A22" strokeOpacity=".3" /><text x="112" y="104" className={t}>yes</text><text x="292" y="104" className={t}>no</text>
      <rect x="30" y="134" width="150" height="96" fill="#eaf6f2" /><rect x="52" y="160" width="40" height="20" rx="10" fill="#24a148" /><circle cx="82" cy="170" r="7" fill="#fff" /><text x="52" y="210" className="fill-[#161616] text-[14px]" style={{ fontFamily: PLEX }}>Toggle</text>
      <rect x="240" y="134" width="150" height="96" fill="#f0ecff" /><rect x="262" y="160" width="20" height="20" fill="#161616" /><path d="M266 170 l4 4 l8 -8" stroke="#fff" strokeWidth="2" fill="none" /><text x="262" y="210" className="fill-[#161616] text-[14px]" style={{ fontFamily: PLEX }}>Checkbox</text>
    </svg>)
  return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="One-off values compared with tokens">
      <text x="20" y="28" className={t}>One-off values</text>
      {[[20, 44, 14, '#3d70e0'], [48, 60, 22, '#4a7cf0'], [20, 98, 27, '#0f62fe'], [62, 130, 18, '#2d6be6']].map(([x, y, w, c], k) => <rect key={k} x={x as number} y={y as number} width={(w as number) * 4} height="16" fill={c as string} />)}
      <text x="230" y="28" className={t}>Tokens</text>
      {[0, 1, 2, 3].map((k) => <rect key={k} x="230" y={44 + k * 40} width="160" height="16" fill={C.blue} />)}
      {[0, 1, 2].map((k) => <text key={k} x="396" y={78 + k * 40} className="fill-[#ee5396] font-mono text-[9px]">24</text>)}
      <text x="20" y="230" className={t}>similar is not the same</text><text x="230" y="230" className={t}>one source, one rhythm</text>
    </svg>)
}

export function FieldGuide() {
  const [i, setI] = useState(0)
  const s: Sheet = guide.sheets[i]
  return (
    <Scene id="guide" bg={C.ice}>
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Kicker id="guide" />
          <Display className="mt-6" quiet="My summaries of public Carbon guidance.">The guidance behind the checks.</Display>
        </div>
        <a href="/carbon-iq/carbon-field-guide.pdf" target="_blank" rel="noopener" className="self-start rounded-full bg-[#171A22] px-5 py-2.5 text-[14px] text-white transition hover:bg-black lg:self-end">Download the field guide · PDF</a>
      </div>
      <div role="tablist" aria-label="Field guide sheets" className="mt-10 flex gap-1 overflow-x-auto">
        {guide.sheets.map((x, j) => <button key={x.id} role="tab" aria-selected={i === j} onClick={() => setI(j)} className={`shrink-0 rounded-t-[3px] px-4 py-3 text-left text-[14px] transition ${i === j ? 'bg-white text-[#171A22]' : 'text-[#6f6f6f] hover:bg-white/50'}`}><Note className="mr-2 text-[#6f6f6f]">{x.n}</Note>{x.title}</button>)}
      </div>
      <article key={s.id} className="grid gap-10 rounded-[4px] rounded-tl-none bg-white p-6 md:p-10 lg:grid-cols-[1fr_1fr]" style={{ animation: 'ciq-in 350ms ease-out both' }}>
        <div>
          <Note style={{ color: C.blue }}>{s.kicker}</Note>
          <h3 className="mt-3 ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] font-normal leading-[1.05]">{s.title}</h3>
          <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-[#6f6f6f]">{s.lede}</p>
          <dl className="mt-8 border-t border-[#171A22]/10">{s.facts.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-[#171A22]/10 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-6"><dt className="text-[14px]">{k}</dt><dd className="text-[14px] leading-relaxed text-[#6f6f6f]">{v}</dd></div>)}</dl>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            {s.sources.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="text-[14px] text-[#0F62FE] hover:underline">{l} ↗</a>)}
            <a href={`/carbon-iq/carbon-field-guide-${s.id}.pdf`} target="_blank" rel="noopener" className="text-[14px] underline underline-offset-4">This sheet · PDF</a>
          </div>
        </div>
        <div className="grid place-items-center rounded-[4px] bg-[#F7F8FA] p-6">{<Diagram id={s.id} />}</div>
      </article>
    </Scene>
  )
}
