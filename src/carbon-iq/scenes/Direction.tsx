import { useEffect, useState } from 'react'
import { C, Kicker, Note, PLEX, Scene, useReducedMotion, useSeen } from '../kit'

/* ================================================================ 06 · a different question */

export function Reframe() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.5)
  const reduce = useReducedMotion()
  const [shift, setShift] = useState(false)
  useEffect(() => { if (!seen) return; if (reduce) { setShift(true); return } const t = setTimeout(() => setShift(true), 900); return () => clearTimeout(t) }, [seen, reduce])
  return (
    <Scene id="reframe" bg={C.ink} dark>
      <div ref={ref}>
        <Kicker id="reframe" dark />
        <div className="mt-10 transition-opacity duration-1000" style={{ opacity: shift ? 0.6 : 1 }}>
          <Note className="text-white/60">Where I started</Note>
          <p className="mt-3 max-w-[36ch] ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-[1.15] text-white">
            <span className="transition-[background-size] duration-700 ease-out [box-decoration-break:clone]" style={{ backgroundImage: 'linear-gradient(#fff, #fff)', backgroundRepeat: 'no-repeat', backgroundPosition: '0 58%', backgroundSize: shift ? '100% 2px' : '0% 2px' }}>How can we help designers fix issues faster?</span>
          </p>
        </div>

        <div aria-hidden className="my-6 ml-1 flex h-10 w-px flex-col items-center bg-white/25 transition-opacity duration-700 md:my-7" style={{ opacity: shift ? 1 : 0 }}>
          <span className="mt-auto -mb-2 text-[14px] leading-none text-white/60">↓</span>
        </div>

        <div className="transition-[opacity,transform] duration-1000 ease-[cubic-bezier(.22,1,.36,1)]" style={{ opacity: shift ? 1 : 0, transform: shift ? 'none' : 'translateY(24px)' }}>
          <Note style={{ color: '#b9a8ff' }}>Where I landed</Note>
          <p className="mt-4 max-w-[24ch] text-balance ciq-display text-[clamp(2.4rem,5vw,4.9rem)] leading-[1] text-white">How can we help designers <span className="text-[#a6c8ff]">understand</span> and <span className="text-[#a6c8ff]">apply</span> Carbon <span className="text-[#b9a8ff]">independently</span>?</p>
        </div>

      </div>
    </Scene>
  )
}

/* ================================================================ 07 · choosing the right kind of intelligence */

const DIRS: { k: string; good: string; gives: string; s: number[]; out: React.ReactNode }[] = [
  { k: 'Documentation assistant', good: 'Accurate answers on demand.', gives: 'Only helps with what she knows to ask.', s: [0, 2, 1, 2, 2],
    out: <><p className="ml-auto w-fit rounded-[4px] rounded-br-none bg-white/10 px-3 py-1.5">Where is the toggle guidance?</p><p className="mt-2 w-fit rounded-[4px] rounded-bl-none border border-white/15 px-3 py-1.5 text-white">Here’s the toggle usage page.</p><p className="mt-3 text-white/60">She never asks whether a toggle is right here.</p></> },
  { k: 'Rule-based checker', good: 'Fast, consistent and cheap to run.', gives: 'Flags problems without building understanding, and has no sense of context.', s: [2, 0, 0, 2, 2],
    out: <><p className="flex items-center gap-2"><span className="text-[#ff8389]">✕</span>CMP-07 · Toggle used in a form</p><p className="mt-3 text-white/60">She swaps it without knowing why.</p></> },
  { k: 'Context-aware mentor', good: 'Explains in context and leaves the decision with her.', gives: 'The hardest to build, and it must not lecture.', s: [2, 2, 2, 2, 0],
    out: <><p className="text-[11px]" style={{ color: '#be95ff' }}>Components · Suggestion</p><p className="mt-1">This toggle looks like it saves immediately, but your form saves on Create. A checkbox sets the right expectation.</p><div className="mt-4 flex gap-2"><span className="bg-[#0F62FE] px-3 py-1.5 text-[12.5px]">Apply</span><span className="px-3 py-1.5 text-[12.5px] text-[#78a9ff]">Keep as is</span></div></> },
  { k: 'Autonomous fixer', good: 'The fastest route to a passing screen.', gives: 'Teaches nothing, and changes work without her intent.', s: [2, 0, 0, 0, 1],
    out: <><p className="flex items-center gap-2"><span className="text-[#42be65]">✓</span>Replaced toggle with checkbox</p><p className="mt-1 text-white/60">1 change applied</p><p className="mt-3 text-white/60">The screen passes. She never knew.</p></> },
]

/** The four directions, ordered by how much the tool does on its own. Curve heights are my judgment, 0–1. */
const SCALE = [
  { verb: 'Answers when asked', learns: 0.38, done: 0.14 },
  { verb: 'Flags what breaks a rule', learns: 0.22, done: 0.46 },
  { verb: 'Explains, and she decides', learns: 0.9, done: 0.72 },
  { verb: 'Fixes it for her', learns: 0.04, done: 0.95 },
]
const TIGHT = '"IBM Plex Sans", system-ui, sans-serif'
const PURPLE = '#0f62fe'
const D_HOLD = 4600
const WORD = (v: number, w: [string, string, string]) => (v > 0.6 ? w[2] : v > 0.3 ? w[1] : w[0])

export function Directions() {
  const [i, setI] = useState(2)
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  useEffect(() => {
    if (paused || !seen || reduce) return
    const t = setTimeout(() => setI((x) => (x + 1) % DIRS.length), D_HOLD)
    return () => clearTimeout(t)
  }, [i, paused, seen, reduce, tick])
  const go = (j: number) => { setI(j); setTick((t) => t + 1) }
  const d = DIRS[i], iq = i === 2, drawn = seen || reduce

  return (
    <Scene id="direction" bg="#ffffff">
      <Kicker id="direction" />
      <div ref={ref} style={{ fontFamily: TIGHT }} onPointerEnter={() => setPaused(true)} onPointerLeave={() => { setPaused(false); setTick((t) => t + 1) }}>
        <h2 className="mt-10 max-w-[18ch] text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-[0.95] text-[#161616]">Choosing the right kind of intelligence. <span className="text-[#8d8d8d]">How much should it do for her?</span></h2>

        {/* one track: how much the tool does for her. Pick a stop and see what it costs. */}
        <div className="mt-16">
          <div className="flex justify-between text-[13px] text-[#6f6f6f]"><span>Does less</span><span>Does more</span></div>
          <div className="relative mt-4 h-5">
            <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#e0e0e0]" />
            {DIRS.map((x, j) => (
              <button key={x.k} onClick={() => go(j)} aria-label={x.k} aria-pressed={i === j} className="absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: `${12.5 + j * 25}%` }}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: j === 2 ? '#0f62fe' : '#a8a8a8' }} />
              </button>
            ))}
            <span aria-hidden className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white transition-[left,background-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ left: `${12.5 + i * 25}%`, background: iq ? '#0f62fe' : '#161616' }} />
          </div>
          <div className="mt-5 grid grid-cols-4 gap-4 text-center">
            {DIRS.map((x, j) => { const on = i === j; return (
              <button key={x.k} onClick={() => go(j)} aria-pressed={on} className="group">
                <span className={`block text-[17px] leading-tight transition-colors ${j === 2 ? 'text-[#0f62fe]' : on ? 'text-[#161616]' : 'text-[#6f6f6f] group-hover:text-[#161616]'}`}>{j === 2 ? 'Carbon IQ' : x.k}</span>
                <span className="mt-1 block text-[14px] text-[#6f6f6f]">{SCALE[j].verb}</span>
              </button>) })}
          </div>

          {/* what that stop gives her */}
          <dl className="mx-auto mt-14 max-w-[760px] space-y-5">
            {([['She learns', SCALE[i].learns, '#0f62fe', ['Little', 'Some', 'A lot']], ['Work gets done', SCALE[i].done, '#161616', ['Slowly', 'Faster', 'Fast']]] as [string, number, string, [string, string, string]][]).map(([k, v, c, w]) => (
              <div key={k} className="grid grid-cols-[130px_1fr_64px] items-center gap-4">
                <dt className="text-[15px] text-[#161616]">{k}</dt>
                <dd className="h-3 bg-[#e0e0e0]"><span className="block h-full transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: drawn ? `${Math.max(v, 0.03) * 100}%` : 0, background: c }} /></dd>
                <dd className="text-right text-[14px] text-[#525252]">{WORD(v, w)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* the same moment, for the selected direction */}
        <div key={i} className="mt-14 grid gap-8 border-t border-black/[0.07] pt-10 md:grid-cols-[1fr_1fr] md:items-center" style={{ animation: 'ciq-in 400ms ease-out both' }}>
          {/* her screen, with the tool's response floating over it */}
          <div className="relative min-h-[340px] bg-[#f4f4f4] p-6 sm:p-8" style={{ fontFamily: PLEX }}>
            <div className="w-[210px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.08)]">
              <p className="text-[10px] text-[#525252]">Projects</p>
              <p className="text-[14px] text-[#161616]">Create project</p>
              <div className="mt-3 h-7 border-b border-[#8d8d8d] bg-[#f4f4f4]" />
              <div className="relative mt-3 flex items-center gap-2 text-[11px] text-[#161616]">
                <span className="relative h-3.5 w-7 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-white" /></span>Notify my team
                <span aria-hidden className="absolute -inset-1.5 border border-dashed border-[#0f62fe]" />
              </div>
              <div className="mt-4 flex justify-end"><span className="bg-[#0f62fe] px-3 py-1.5 text-[11px] text-white">Create</span></div>
            </div>
            <div className="mt-5 ml-auto w-full max-w-[290px] bg-[#161616] text-[13.5px] leading-snug text-white shadow-[0_24px_48px_-20px_rgba(0,0,0,.45)] sm:absolute sm:bottom-8 sm:right-8 sm:mt-0">
              <p className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-[12px] text-white/70"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#0f62fe]" />{d.k}</p>
              <div className="p-4">{d.out}</div>
            </div>
          </div>
          <div>
            <p className="text-[clamp(1.5rem,2.4vw,1.875rem)] font-medium leading-tight text-[#161616]">{d.good} {iq && <span style={{ color: PURPLE }}>That’s Carbon IQ.</span>}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-[#6f6f6f]">But {d.gives.charAt(0).toLowerCase() + d.gives.slice(1)}</p>
          </div>
        </div>
      </div>
    </Scene>
  )
}
