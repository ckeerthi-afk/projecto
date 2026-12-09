import { useEffect, useState } from 'react'
import { PAGE_BG, useReducedMotion } from '../kit'

/* ================================================================ landing: the case study's front page */

const TIGHT = '"IBM Plex Sans", system-ui, sans-serif'
const HOLD = 3200

/** The five checks Carbon IQ runs, each with the finding it raises in the demo. */
const CHECKS = [
  { k: 'Accessibility', kind: 'Measured', find: 'Helper text is hard to read' },
  { k: 'Colour', kind: 'Measured', find: 'Button colour isn’t a Carbon token' },
  { k: 'Spacing', kind: 'Measured', find: 'Field spacing is off the scale' },
  { k: 'Components', kind: 'Suggestion', find: 'A toggle inside a form that saves later' },
  { k: 'Content', kind: 'Suggestion', find: 'The button label doesn’t say what happens' },
]
const R = 232, CX = 300, CY = 300, GAP = 15
// the lower-left quarter is left open for the finding card
const ANG = [-90, -30, 30, 90, 210]
const pt = (deg: number, r = R) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)]
const arc = (a1: number, a2: number, r = R) => { const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r); return `M${x1} ${y1} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}` }

// the dotted ring breaks where each label sits
const SEGS = [...ANG].sort((p, q) => p - q).map((v, n, all) => [v + 19, (n < all.length - 1 ? all[n + 1] : all[0] + 360) - 19])

/** One year, five milestones, and who was involved at each. */
type Who = 'me' | 'designer'
const MILESTONES: { k: string; line: string; who: Who[]; group?: [string, string, string] }[] = [
  { k: 'Discovery', line: 'Just me, finding the gap', who: ['me'] },
  { k: 'Proposal', line: 'Taken forward as an ALM expansion project', who: ['me'], group: ['ALM project', '#d0e2ff', '#0043ce'] },
  { k: 'Build', line: 'Three designers, built with IBM Bob', who: ['me', 'designer', 'designer'] },
  { k: 'Pilot', line: 'Out for designers to test', who: ['me', 'designer', 'designer'], group: ['25 testers', '#a6c8ff', '#001d6c'] },
  { k: 'Handoff', line: 'Taken forward by dedicated developers', who: ['me', 'designer', 'designer'], group: ['Dev team', '#161616', '#ffffff'] },
]
const STATS: [string, string][] = [['12', 'months, from first questions to handoff'], ['3', 'designers on the core team'], ['25', 'designers in the first pilot week'], ['1', 'dev team taking it forward']]
const Person = () => (
  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><circle cx="8" cy="5.5" r="3" /><path d="M2.5 15c0-3.2 2.5-5.2 5.5-5.2s5.5 2 5.5 5.2z" /></svg>
)

export function Landing() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (paused || reduce) return
    const t = setTimeout(() => setI((x) => (x + 1) % CHECKS.length), HOLD)
    return () => clearTimeout(t)
  }, [i, paused, reduce])
  const c = CHECKS[i], measured = c.kind === 'Measured'
  const [turn, setTurn] = useState(ANG[0])
  useEffect(() => { setTurn((t) => { const d = ((((ANG[i] - t) % 360) + 540) % 360) - 180; return t + d }) }, [i])
  const go = (id: string) => document.getElementById(`sc-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })

  return (
    <section aria-label="Carbon IQ case study" style={{ fontFamily: TIGHT, background: PAGE_BG }}>
      <div className="relative overflow-hidden px-6 pb-14 pt-28 md:px-16 md:pb-20 md:pt-36">
        <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <h1 className="text-[clamp(3.4rem,7.2vw,7rem)] font-medium leading-[0.95] text-[#161616]">Design expertise, <span className="block text-[#8d8d8d]">without the dependency.</span></h1>
            <p className="mt-7 max-w-[42ch] text-[18px] leading-relaxed text-[#6f6f6f]">Carbon IQ is a mentor inside Figma. It reviews a design against IBM’s Carbon design system the way a spellchecker reviews writing, explains each issue, and leaves the decision with the designer.</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button onClick={() => window.dispatchEvent(new Event('ciq-present'))} className="rounded-full bg-[#161616] px-7 py-4 text-[16px] text-white transition hover:-translate-y-0.5 hover:bg-black">Present this case study</button>
            </div>
          </div>

          {/* the checks, around Carbon IQ */}
          <div className="relative mx-auto aspect-square w-full max-w-[580px]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden>
              {SEGS.map(([a1, a2]) => <path key={a1} d={arc(a1, a2)} fill="none" stroke="#d6d6d3" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />)}
              <circle cx={CX} cy={CY} r={150} fill="none" stroke="#ececea" strokeWidth="1.5" />
              <g style={{ transform: `rotate(${turn}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: reduce ? 'none' : 'transform 900ms cubic-bezier(.22,1,.36,1)' }}>
                <path d={arc(-34, -GAP - 4)} fill="none" stroke="#161616" strokeWidth="2" strokeLinecap="round" />
                <path d={arc(GAP + 4, 34)} fill="none" stroke="#161616" strokeWidth="2" strokeLinecap="round" />
              </g>
            </svg>
            {/* Carbon IQ: a flat circle with colour flowing inside like water */}
            <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full" style={{ background: '#3561f0', boxShadow: '0 40px 90px -40px rgba(40,90,240,.45)', isolation: 'isolate' }}>
              <span className="ciq-flow" style={{ inset: '-45%', background: 'conic-gradient(from 0deg, #1638c9, #4f7dff, #cbd8ff, #7a6cff, #2b58ee, #1638c9)', filter: 'blur(24px)', animation: 'ciq-spin 11s linear infinite' }} />
              <span className="ciq-pool" style={{ width: '70%', height: '62%', left: '-10%', top: '-8%', background: '#dfe6ff', animation: 'ciq-pool-a 7s ease-in-out infinite' }} />
              <span className="ciq-pool" style={{ width: '64%', height: '70%', right: '-14%', bottom: '-12%', background: '#1a3cd4', animation: 'ciq-pool-b 8.5s ease-in-out infinite' }} />
              <span className="ciq-pool" style={{ width: '52%', height: '48%', left: '28%', top: '30%', background: '#7f9bff', animation: 'ciq-pool-c 6s ease-in-out infinite' }} />
              <span className="ciq-pool" style={{ width: '44%', height: '40%', left: '0%', bottom: '-4%', background: '#8a6cff', opacity: 0.7, animation: 'ciq-pool-b 9.5s ease-in-out infinite reverse' }} />
            </div>
            {CHECKS.map((x, j) => { const [px, py] = pt(ANG[j]), on = i === j; return (
              <button key={x.k} onClick={() => setI(j)} aria-pressed={on} className="absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1 text-center" style={{ left: `${(px / 600) * 100}%`, top: `${(py / 600) * 100}%` }}>
                <span className={`block text-[14px] transition-colors ${on ? 'text-[#161616]' : 'text-[#6f6f6f]'}`}>0{j + 1}</span>
                <span className={`mt-0.5 block whitespace-nowrap text-[16px] transition-colors ${on ? 'text-[#161616]' : 'text-[#6f6f6f] hover:text-[#555]'}`}>{x.k}</span>
              </button>) })}
            {/* the finding it raises */}
            <div key={i} className="absolute bottom-[2%] left-[-4%] w-[min(300px,42%)] rounded-[4px] bg-white p-5 shadow-[0_24px_60px_-20px_rgba(17,17,17,.28)] ring-1 ring-black/[0.04] md:p-6" style={{ animation: 'ciq-in 450ms ease-out both' }}>
              <p className="text-[14px]" style={{ color: measured ? '#da1e28' : '#0f62fe' }}>{c.k} · {c.kind}</p>
              <p className="mt-2 text-[16px] leading-snug text-[#161616]">{c.find}</p>
              <button onClick={() => go('try')} className="mt-4 rounded-full bg-[#161616] px-4 py-2 text-[14px] text-white transition hover:bg-black">Let me try</button>
            </div>
          </div>
        </div>

        {/* the project at a glance: a few numbers, then the year as one line with the team growing along it */}
        <div className="mx-auto mt-20 max-w-[1240px]">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {STATS.map(([n, v]) => (
              <div key={v}>
                <p className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-[#0f62fe]">{n}</p>
                <p className="mt-3 max-w-[220px] text-[15px] leading-snug text-[#525252]">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-[#edf5ff] px-6 py-10 md:px-10">
            <div className="flex justify-between text-[13px] text-[#6f6f6f]"><span>Month 1</span><span>Month 12</span></div>
            <div className="relative mt-4">
              <div className="h-[2px] bg-[#c6d4f0]" />
              <div className="absolute left-0 top-0 h-[2px] w-full origin-left bg-[#0f62fe]" style={{ animation: 'ciq-fill 2400ms 300ms cubic-bezier(.22,1,.36,1) both' }} />
              <div className="absolute inset-x-0 top-[1px] grid grid-cols-5">
                {MILESTONES.map((m, i) => (
                  <span key={m.k} className="relative h-0"><span className="absolute left-0 top-0 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#0f62fe] ring-4 ring-[#edf5ff]" style={{ animation: `ciq-pop 400ms ${500 + i * 420}ms both` }} /></span>
                ))}
              </div>
            </div>
            <ol className="mt-8 grid gap-8 sm:grid-cols-5 sm:gap-6">
              {MILESTONES.map((m, i) => (
                <li key={m.k} className="flex flex-col" style={{ animation: `ciq-in 500ms ${600 + i * 420}ms ease-out both` }}>
                  <p className="text-[17px] font-semibold text-[#161616]">{m.k}</p>
                  <p className="mt-1 text-[14px] leading-snug text-[#6f6f6f]">{m.line}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    <span className="flex" aria-label={m.who.length === 1 ? 'Me' : `Me and ${m.who.length - 1} designers`}>
                      {m.who.map((w, j) => (
                        <span key={j} className="grid h-7 w-7 place-items-center rounded-full text-[10px] font-semibold text-white ring-2 ring-[#edf5ff]" style={{ background: w === 'me' ? '#0f62fe' : '#393939', marginLeft: j ? -6 : 0, zIndex: 5 - j, position: 'relative' }}>
                          {w === 'me' ? 'Me' : <Person />}
                        </span>
                      ))}
                    </span>
                    {m.group && <span className="rounded-full px-2.5 py-1 text-[12px] font-medium" style={{ background: m.group[1], color: m.group[2] }}>{m.group[0]}</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
