import { useEffect, useRef, useState } from 'react'
import { C, Display, Kicker, Lead, Note, PLEX, Pill, Scene, useReducedMotion, useSeen } from '../kit'

/** Pain points from research conversations, before Carbon IQ existed. One per kind of question. */
const PAINS: { cat: Cat; q: string; who: string }[] = [
  { cat: 'find', q: 'I know the answer is somewhere on the Carbon site. I just can’t find it.', who: 'Designer, new to Carbon' },
  { cat: 'interpret', q: 'The docs explain the component. They don’t tell me what to do on my screen.', who: 'Designer, from software' },
  { cat: 'choose', q: 'Modal or side panel? Every time, I end up asking in Slack.', who: 'Product designer' },
  { cat: 'validate', q: 'I don’t share my work until someone senior has checked it.', who: 'Early-career designer' },
]

/* ================================================================ illustrative messages, shared by 03 and 04 */

type Cat = 'find' | 'interpret' | 'choose' | 'validate'
type Msg = { role: string; init: string; t: string; cat: Cat; reply?: string }
const ROLE: Record<string, [string, string]> = {
  Designer: [C.ice, C.blue], Developer: ['#eaf6f2', C.mintText], 'Content designer': ['#f0ecff', C.irisText], 'Product manager': ['#e6e8ee', C.ink],
}
const MSGS: Msg[] = [
  { role: 'Designer', init: 'D', t: 'Does anyone know where I can find guidance on this component?', cat: 'find', reply: 'I think it’s on the usage page? Not sure it’s the latest.' },
  { role: 'Developer', init: 'Dv', t: 'Is there a Carbon pattern for this interaction?', cat: 'choose' },
  { role: 'Content designer', init: 'C', t: 'Where can I check the accessibility guidance for this?', cat: 'find' },
  { role: 'Product manager', init: 'PM', t: 'Does anyone have the latest component documentation?', cat: 'find' },
  { role: 'Designer', init: 'D', t: 'Which token should I use for helper text? The grey in my file looks lighter than the kit.', cat: 'interpret' },
  { role: 'Designer', init: 'D', t: 'Toggle or checkbox here? It sits inside a form.', cat: 'choose', reply: 'Depends when it saves, I think.' },
  { role: 'Developer', init: 'Dv', t: 'Could someone sanity-check this screen before I share it?', cat: 'validate' },
]
const Avatar = ({ role, init, small }: { role: string; init: string; small?: boolean }) => {
  const [bg, fg] = ROLE[role] ?? ['#e6e8ee', C.muted]
  return <span aria-hidden className={`grid shrink-0 place-items-center rounded-full font-medium ${small ? 'h-5 w-5 text-[8.5px]' : 'h-8 w-8 text-[10.5px]'}`} style={{ background: small ? '#f0f2f6' : bg, color: small ? C.muted : fg }}>{init}</span>
}

/* ================================================================ 03 · the questions were already being asked */

export function Questions() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  const [typing, setTyping] = useState(false)
  const [run, setRun] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (reduce) { setN(MSGS.length); return }
    setN(0)
    const ts: ReturnType<typeof setTimeout>[] = []
    MSGS.forEach((_, i) => {
      ts.push(setTimeout(() => setTyping(true), 300 + i * 1150))
      ts.push(setTimeout(() => { setTyping(false); setN(i + 1) }, 850 + i * 1150))
    })
    // hold the full thread for a moment, then play it again
    ts.push(setTimeout(() => setRun((r) => r + 1), 850 + (MSGS.length - 1) * 1150 + 4000))
    return () => ts.forEach(clearTimeout)
  }, [seen, reduce, run])
  return (
    <Scene id="questions" bg={C.ice}>
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <Kicker id="questions" />
          <Display className="mt-6">The questions were already being asked.</Display>
          <Lead className="mt-6">Each one is small. Together they show where the documentation stops and colleagues start.</Lead>
          <div className="mt-12 border-t border-[#171A22]/10 pt-6">
            <div className="flex items-baseline justify-between">
              <Note className="text-[#6f6f6f]">Questions in this thread</Note>
              <span className="text-[28px] font-light leading-none tabular-nums">{n}</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3" aria-hidden>{MSGS.map((m, i) => <span key={i} className="h-11 w-11 rounded-full transition-[background-color,box-shadow,transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ background: i < n ? C.blue : 'transparent', boxShadow: i < n ? 'none' : 'inset 0 0 0 2px rgba(15,98,254,.22)', transform: i < n ? 'scale(1)' : 'scale(.85)' }} />)}</div>
          </div>
        </div>

        <div ref={ref}>
          <div className="overflow-hidden rounded-[4px] bg-white shadow-[0_50px_100px_-60px_rgba(23,26,34,.45)] ring-1 ring-[#171A22]/[0.06]" style={{ fontFamily: PLEX }}>
            <div className="flex items-center gap-3 border-b border-[#171A22]/[0.07] px-6 py-4">
              <span aria-hidden className="grid h-7 w-7 place-items-center rounded-[4px] text-[14px]" style={{ background: C.ice, color: C.blue }}>#</span>
              <div><p className="text-[14px] font-medium leading-tight">Team channel</p><p className="text-[11.5px] text-[#6f6f6f]">Design, engineering and product</p></div>
            </div>
            <ol className="space-y-5 px-6 py-6" aria-live="polite">
              {MSGS.map((m, i) => { const on = i < n; return (
                <li key={`${run}-${i}`} aria-hidden={!on} className="flex gap-3.5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translateY(10px)' }}>
                  <Avatar role={m.role} init={m.init} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] text-[#6f6f6f]">{m.role}</p>
                    <p className="mt-0.5 text-[16px] leading-snug text-[#171A22]">{m.t}</p>
                    {m.reply && <p className="mt-2.5 flex items-center gap-2 border-l-2 border-[#171A22]/10 pl-3 text-[14px] text-[#6f6f6f]"><span aria-hidden className="text-[#6f6f6f]">↳</span>{m.reply}</p>}
                  </div>
                </li>) })}
            </ol>
            <div className="flex items-center justify-between border-t border-[#171A22]/[0.07] px-6 py-3.5 text-[14px] text-[#6f6f6f]">
              <span className="flex items-center gap-2">{typing && n < MSGS.length ? <><span className="flex gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6f6f6f]" style={{ animationDelay: `${k * 150}ms` }} />)}</span>Someone is typing</> : 'Message team channel'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* what designers told me in research: the pain points behind the questions */}
      <div className="mt-20">
        <p className="text-[14px] text-[#6f6f6f]">What designers told me in research</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAINS.map((v, k) => (
            <figure key={v.q} className="flex flex-col bg-white p-6" style={{ animation: `ciq-in 500ms ${k * 120}ms ease-out both` }}>
              <span className="flex items-center gap-2 text-[13px] font-medium" style={{ color: CATS[v.cat].text }}><span aria-hidden className="h-2 w-2 rounded-full" style={{ background: CATS[v.cat].c }} />{CATS[v.cat].k}</span>
              <blockquote className="mt-5 text-[19px] leading-[1.35] text-[#161616]">“{v.q}”</blockquote>
              <figcaption className="mt-auto pt-8 text-[14px] text-[#6f6f6f]">{v.who}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-[#6f6f6f]">Paraphrased from research conversations.</p>
      </div>
    </Scene>
  )
}

/* ================================================================ 04 · from questions to opportunities */

const CATS: Record<Cat, { k: string; need: string; docs: string; iq: string; c: string; text: string; tint: string }> = {
  find: { k: 'Finding resources', need: 'Know where the answer lives.', docs: 'Yes. Better search and navigation can solve this.', iq: 'Not its focus. Carbon IQ links its sources, but finding pages is the website’s job.', c: '#6b7080', text: '#525252', tint: '#f4f5f8' },
  interpret: { k: 'Interpreting guidance', need: 'Know what the guidance means for this screen.', docs: 'Partly. The page exists; applying it to this screen is the hard part.', iq: 'Explains the guidance against the selected layer, with the source.', c: C.blue, text: '#0043ce', tint: '#f1f6ff' },
  choose: { k: 'Choosing components', need: 'Know which option fits this context.', docs: 'Rarely. The answer depends on how this screen behaves.', iq: 'Suggests an option for this context, and leaves the decision with her.', c: C.iris, text: C.irisText, tint: '#f0ecff' },
  validate: { k: 'Validating decisions', need: 'Confidence before sharing work.', docs: 'No. It needs a person, or something that can explain.', iq: 'Checks the screen and explains each issue before she shares it.', c: C.mint, text: C.mintText, tint: '#eaf6f2' },
}
const KEYS = Object.keys(CATS) as Cat[]
const CARD = 116, GAP = 12, HEAD = 80
const ROW_IN_CAT = MSGS.map((m, i) => MSGS.slice(0, i).filter((x) => x.cat === m.cat).length)
const MAX_ROWS = Math.max(...KEYS.map((k) => MSGS.filter((m) => m.cat === k).length))
/** Left edge and width of column `i` of `n`, with a fixed gutter. */
const col = (i: number, n: number, inset = 0) => ({ left: `calc((100% - ${(n - 1) * GAP}px) * ${i / n} + ${i * GAP + inset}px)`, width: `calc((100% - ${(n - 1) * GAP}px) / ${n} - ${inset * 2}px)` })

/** The same seven questions, either as they arrived or sorted into the kind of help each needs. */
function Board({ sorted, sel, setSel }: { sorted: boolean; sel: Cat; setSel: (c: Cat) => void }) {
  const height = sorted ? HEAD + MAX_ROWS * (CARD + GAP) + 6 : Math.ceil(MSGS.length / 2) * (CARD + GAP)
  return (
    <div className="relative transition-[height] duration-700 ease-[cubic-bezier(.65,0,.35,1)]" style={{ height }}>
      {KEYS.map((k, ci) => { const on = sel === k, n = MSGS.filter((m) => m.cat === k).length; return (
        <button key={k} onClick={() => setSel(k)} aria-pressed={on} tabIndex={sorted ? 0 : -1} className="absolute top-0 flex flex-col items-start pt-4 text-left transition-opacity duration-500" style={{ ...col(ci, 4), height: HEAD, opacity: sorted ? 1 : 0, pointerEvents: sorted ? 'auto' : 'none' }}>
          <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] transition-colors duration-300" style={{ background: on ? C.blue : '#e0e0e0' }} />
          <span className="text-[17px] font-medium transition-colors duration-300" style={{ color: on ? '#0043ce' : C.ink }}>{CATS[k].k}</span>
          <span className="mt-1 text-[14px] text-[#525252]">{n} {n > 1 ? 'questions' : 'question'}</span>
        </button>) })}
      {MSGS.map((m, i) => {
        const ci = KEYS.indexOf(m.cat), dim = sorted && sel !== m.cat
        const pos = sorted ? { ...col(ci, 4), top: HEAD + ROW_IN_CAT[i] * (CARD + GAP) } : { ...col(i % 2, 2), top: Math.floor(i / 2) * (CARD + GAP) }
        return (
          <div key={i} onClick={() => sorted && setSel(m.cat)} role={sorted ? 'button' : undefined} tabIndex={sorted ? 0 : undefined} onKeyDown={(e) => { if (sorted && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setSel(m.cat) } }} className="absolute flex flex-col justify-between rounded-[8px] p-4 transition-[left,top,width,background-color] duration-700 ease-[cubic-bezier(.65,0,.35,1)]" style={{ ...pos, height: CARD, background: dim ? '#fafafa' : '#f4f4f4', transitionDelay: `${i * 45}ms`, cursor: sorted ? 'pointer' : 'default' }}>
            <p className="line-clamp-3 text-[15px] leading-snug transition-colors duration-500" style={{ color: dim ? '#6f6f6f' : '#161616' }}>{m.t}</p>
            <p className="text-[13px] transition-colors duration-500" style={{ color: dim ? '#6f6f6f' : '#525252' }}>{m.role}</p>
          </div>)
      })}
    </div>
  )
}

export function Patterns() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const reduce = useReducedMotion()
  const [sorted, setSorted] = useState(false)
  const [sel, setSel] = useState<Cat>('interpret')
  const auto = useRef(false)
  useEffect(() => { if (!seen || auto.current) return; auto.current = true; if (reduce) { setSorted(true); return } const t = setTimeout(() => setSorted(true), 1400); return () => clearTimeout(t) }, [seen, reduce])
  const c = CATS[sel]
  return (
    <Scene id="patterns" bg={C.paper2}>
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Kicker id="patterns" />
          <Display className="mt-6 max-w-[22ch]" quiet="Finding a page is only the first kind.">Not every question is the same question.</Display>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Arrange the questions">
          <Pill on={!sorted} onClick={() => setSorted(false)}>As they arrived</Pill>
          <Pill on={sorted} onClick={() => setSorted(true)}>Sorted by need</Pill>
        </div>
      </div>

      <div ref={ref} className="-mx-6 mt-12 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0">
        <div className="min-w-[940px]">
          <div className="mb-3 grid grid-cols-4 gap-3 transition-opacity duration-500" style={{ opacity: sorted ? 1 : 0 }} aria-hidden={!sorted}>
            <p className="text-[14px] text-[#525252]">Search can fix this</p>
            <p className="col-span-3 text-[14px] text-[#0043ce]">Documentation alone stops helping here</p>
          </div>
          <Board sorted={sorted} sel={sel} setSel={setSel} />
        </div>
      </div>

      <div key={sel + String(sorted)} className="mt-8 grid gap-px overflow-hidden rounded-[4px] transition-opacity duration-500 md:grid-cols-[0.8fr_1fr_1fr_1fr]" style={{ background: C.line, opacity: sorted ? 1 : 0.35, animation: sorted ? 'ciq-in 350ms ease-out both' : undefined }}>
        <div className="bg-white p-6">
          <p className="text-[17px] font-medium text-[#0043ce]">{c.k}</p>
        </div>
        {[['What they need', c.need], ['Can the documentation solve it?', c.docs], ['What Carbon IQ does', c.iq]].map(([k, v]) => (
          <div key={k} className="bg-white p-6"><Note className="text-[#6f6f6f]">{k}</Note><p className="mt-3 text-[16px] leading-snug">{v}</p></div>
        ))}
      </div>

      {/* why asking elsewhere doesn't work: the question travels, the design doesn't */}
      <p className="mt-12 max-w-[60ch] border-t border-black/[0.07] pt-8 text-[18px] leading-snug">When she asks in the Carbon docs, in Slack or an AI assistant, her question travels. <span className="text-[#6f6f6f]">Her design doesn’t, so the answer comes back generic.</span></p>
    </Scene>
  )
}
