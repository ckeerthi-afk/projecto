import { useEffect, useState } from 'react'
import { Close, Experiment, Hands, Useful } from './scenes/Evidence'
import { Directions, Reframe } from './scenes/Direction'
import { Meet, Try } from './scenes/Product'
import { Patterns, Questions } from './scenes/Research'
import { People, RulesExisted } from './scenes/Opening'
import { Boundary, Build, FieldGuide } from './scenes/System'
import { Connect } from './scenes/Connect'
import { Reflect } from './scenes/Reflect'
import { Who } from './scenes/Who'
import { Options } from './scenes/Options'
import { ACTS, ActOpener, C, SCENES, StoryCtx } from './kit'

const VIEWS: Record<string, () => React.ReactElement> = {
  rules: RulesExisted, people: People, questions: Questions, patterns: Patterns, reframe: Reframe, who: Who, direction: Directions, options: Options,
  meet: Meet, try: Try, build: Build, connect: Connect, boundary: Boundary, guide: FieldGuide, hands: Hands, useful: Useful, experiment: Experiment, reflect: Reflect, close: Close,
}
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** Portfolio mode: every scene in order. */
export function Scenes() {
  return <>{SCENES.map((s, i) => { const V = VIEWS[s.id]; const opens = i > 0 && s.act !== SCENES[i - 1].act; return <div key={s.id} className="contents">{opens && <ActOpener act={s.act} />}<V /></div> })}</>
}

/** The floating interview-mode button, shown once the reader starts scrolling. */
export function StoryNav({ onPresent }: { onPresent: () => void }) {
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      setP(h.scrollTop / (h.scrollHeight - h.clientHeight || 1))
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const show = p > 0.02
  return (
    <>
      <button onClick={onPresent} className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#171A22] px-4 py-2.5 text-[14px] text-white shadow-lg transition hover:-translate-y-0.5" style={{ opacity: show ? 1 : 0, pointerEvents: show ? 'auto' : 'none' }}><span aria-hidden>▶</span>Interview mode</button>
    </>
  )
}

/* ---------------------------------------------------------------- interview mode */

/** Interview mode: one scene at a time, keyboard driven. Esc returns to the case study. */
export function Present({ start = 0, onExit }: { start?: number; onExit: () => void }) {
  const [at, setAt] = useState(start)
  const [t0] = useState(() => Date.now())
  const [s0, setS0] = useState(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  const go = (n: number) => { const k = Math.max(0, Math.min(SCENES.length - 1, n)); if (k !== at) { const t = Date.now(); setAt(k); setS0(t); setNow(t) } }

  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest?.('input, textarea, select, [contenteditable]')) return
      const onControl = !!t?.closest?.('button, a, [role="button"], [role="tab"], [role="radio"]')
      if (e.key === 'Escape') onExit()
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !onControl)) { e.preventDefault(); go(at + 1) }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(at - 1) }
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(SCENES.length - 1)
    }
    window.addEventListener('keydown', on)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', on); document.body.style.overflow = '' }
  })

  const S = SCENES[at], V = VIEWS[S.id], elapsed = Math.max(0, (now - t0) / 1000), onScene = Math.max(0, (now - s0) / 1000)
  const over = onScene > S.seconds * 1.25
  return (
    <div role="dialog" aria-modal="true" aria-label="Carbon IQ interview presentation" className="ciq-present ciq-story fixed inset-0 z-[90] flex flex-col bg-[#f4f4f4]">
      <div className="flex h-12 shrink-0 items-center gap-4 border-b border-[#171A22]/10 bg-white/95 px-4 text-[12px] backdrop-blur md:px-6">
        <span className="hidden shrink-0 md:inline">Carbon IQ</span>
        <span className="hidden shrink-0 text-[#6f6f6f] lg:inline">{ACTS[S.act]}</span>
        <nav aria-label="Scenes" className="flex h-full flex-1 items-center gap-[3px]">
          {SCENES.map((s, i) => <button key={s.id} onClick={() => go(i)} title={`${i + 1}. ${s.nav}`} aria-label={`Scene ${i + 1}: ${s.nav}`} aria-current={at === i ? 'step' : undefined} className="group flex h-full items-center" style={{ flexGrow: s.seconds, flexBasis: 0 }}><span className="h-1.5 w-full rounded-full transition-colors" style={{ background: i < at ? '#171A22' : i === at ? C.blue : '#dfe1e6' }} /></button>)}
        </nav>
        <span className={`shrink-0 font-mono text-[11.5px] tabular-nums ${over ? 'text-[#b4570a]' : 'text-[#6f6f6f]'}`} title="Time on this scene / total">{mmss(onScene)} · {mmss(elapsed)}</span>
      </div>

      <div key={at} className="relative flex-1 overflow-y-auto" style={{ animation: 'ciq-in 450ms cubic-bezier(.22,1,.36,1) both' }}>
        <StoryCtx.Provider value={{ present: true }}><V /></StoryCtx.Provider>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-5 z-10 flex gap-2">
        <button onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous scene" className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-white text-[#171A22] shadow-lg ring-1 ring-black/5 disabled:opacity-30">←</button>
        <button onClick={() => go(at + 1)} disabled={at === SCENES.length - 1} aria-label="Next scene" className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-[#171A22] text-white shadow-lg disabled:opacity-30">→</button>
      </div>
    </div>
  )
}
