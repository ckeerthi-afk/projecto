import { useEffect, useState } from 'react'
import { Kicker, Scene, useReducedMotion, useSeen } from '../kit'

/* ================================================================ who it's for: three kinds of people, as circles */

const TIGHT = '"IBM Plex Sans", system-ui, sans-serif'
const PURPLE = '#0f62fe'
const N = 12
/** 0 today · 1 a Carbon IQ finding arrives · 2 after */
const PHASE_MS = [2600, 1500, 4200]

const GROUPS = [
  { k: 'Curious learners', c: '#161616', today: true, after: true, line: 'Learn anyway.' },
  { k: 'Willing, but put off', c: PURPLE, today: false, after: true, line: 'Learn, when it’s this easy.', focus: true },
  { k: 'Just shipping', c: '#6f6f6f', today: false, after: false, line: 'Ship it right, without the lesson.' },
]

export function Who() {
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const [phase, setPhase] = useState(reduce ? 2 : 0)
  useEffect(() => {
    if (reduce) { setPhase(2); return }
    if (!seen) return
    const t = setTimeout(() => setPhase((p) => (p + 1) % 3), PHASE_MS[phase])
    return () => clearTimeout(t)
  }, [phase, seen, reduce])

  return (
    <Scene id="who" bg="#ffffff">
      <Kicker id="who" />
      <div ref={ref} style={{ fontFamily: TIGHT }}>
        <h2 className="mt-10 max-w-[18ch] text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-[0.95] text-[#161616]">Who it’s for. <span className="text-[#8d8d8d]">Built for the middle.</span></h2>


        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {GROUPS.map((g, gi) => {
            const learned = phase === 2 ? g.after : g.today
            return (
              <div key={g.k} className="rounded-[4px] p-6 md:p-8" style={{ background: g.focus ? '#f4f4f4' : '#f4f4f4' }}>
                {/* the prompt */}
                <div className="flex h-10 justify-center">
                  <span aria-hidden className="grid h-8 w-8 place-items-center rounded-[4px] bg-[#0F62FE] text-[10px] font-semibold text-white" style={{ opacity: phase === 1 ? 1 : 0, transform: phase === 1 ? 'translateY(18px)' : 'translateY(-6px)', transition: reduce ? 'none' : 'transform 900ms cubic-bezier(.22,1,.36,1), opacity 400ms' }}>IQ</span>
                </div>
                {/* the people */}
                <div role="img" aria-label={`${g.k}: ${g.line}`} className="mx-auto mt-4 grid w-fit grid-cols-4 gap-3.5">
                  {Array.from({ length: N }, (_, i) => {
                    const delay = reduce ? 0 : (phase === 2 ? i * 70 : 0)
                    return (
                      <span key={i} className="relative block h-9 w-9 rounded-full" style={{ background: learned ? g.c : 'transparent', boxShadow: `inset 0 0 0 2px ${g.c}`, transition: reduce ? 'none' : `background-color 500ms ${delay}ms` }}>
                        <span aria-hidden className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#198038] text-[9px] text-white ring-2 ring-white" style={{ transform: `scale(${phase === 2 ? 1 : 0})`, transition: reduce ? 'none' : `transform 350ms ${delay + 150}ms` }}>✓</span>
                      </span>
                    )
                  })}
                </div>
                <p className="mt-8 text-[20px] font-medium" style={{ color: g.focus ? PURPLE : '#161616' }}>{g.k}</p>
                <p className="mt-1 text-[16px] text-[#6f6f6f]">{g.line}</p>
                {g.focus && <p className="mt-3 text-[14px]" style={{ color: PURPLE }}>Who I designed for</p>}
              </div>
            )
          })}
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-[#6f6f6f]">
          <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full bg-[#161616]" />Learned something</li>
          <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-full" style={{ boxShadow: 'inset 0 0 0 2px #161616' }} />Didn’t</li>
          <li className="flex items-center gap-2"><span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#198038] text-[8px] text-white">✓</span>Work meets Carbon</li>
        </ul>

        {/* what it adds up to */}
        <div className="mt-20 rounded-[4px] bg-[#161616] p-7 text-white md:p-10">
          <p className="max-w-[40ch] text-[clamp(1.5rem,2.4vw,1.875rem)] font-medium leading-[1.1]">You can’t make anyone learn. <span className="text-white/60">You can only make it easier, at the right moment.</span></p>
          <div className="mt-10 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1.15fr]">
            <div className="rounded-[4px] bg-white/[0.06] p-5">
              <p className="flex items-center gap-2 text-[14px]" style={{ color: '#b9a3ff' }}><span className="h-2.5 w-2.5 rounded-full" style={{ background: PURPLE }} />Willing, but put off</p>
              <p className="mt-3 text-[16px] leading-snug">Nudged to learn while they work.</p>
            </div>
            <span aria-hidden className="hidden self-center text-[20px] text-white/60 md:block">+</span>
            <div className="rounded-[4px] bg-white/[0.06] p-5">
              <p className="flex items-center gap-2 text-[14px] text-white/60"><span className="h-2.5 w-2.5 rounded-full bg-[#b9b9b6]" />Just shipping</p>
              <p className="mt-3 text-[16px] leading-snug">Still ship work that meets Carbon.</p>
            </div>
            <span aria-hidden className="hidden self-center text-[20px] text-white/60 md:block">=</span>
            <div className="rounded-[4px] bg-[#0F62FE] p-5">
              <p className="text-[14px] text-white">In the end</p>
              <p className="mt-3 text-[16px] leading-snug">Fewer questions and reviews land on senior designers, and the work moves a bit faster.</p>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-[72ch] text-[14px] leading-relaxed text-[#6f6f6f]">The groups are what I kept seeing at IBM; each circle is a person, not a count. Why the middle group gets stuck comes from BJ Fogg’s Behavior Model (Stanford, 2009): behaviour happens when motivation, ability and a prompt meet. They have the motivation. Carbon IQ adds the ease and the prompt.</p>
      </div>
    </Scene>
  )
}
