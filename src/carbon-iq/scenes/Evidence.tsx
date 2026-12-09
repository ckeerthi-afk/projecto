import { useState } from 'react'
import { VOICES } from '../data/voices'
import { C, Display, Kicker, Note, Scene, rand, useSeen } from '../kit'

/* ================================================================ 13 · putting it in people's hands */

/** Approximate sizes for the dot drawings. The room is drawn as it felt, not counted. */
const ROOM = { cols: 16, rows: 5 }
/** Interns per discipline. Unknown for now; fill in when confirmed. */
const EXPLORATION: Record<'Software' | 'Design' | 'OMS', number | null> = { Software: null, Design: null, OMS: null }
const INTERN_COUNTS = Object.values(EXPLORATION)
const INTERNS_KNOWN = INTERN_COUNTS.every((v) => typeof v === 'number')
const INTERNS = INTERNS_KNOWN ? INTERN_COUNTS.reduce<number>((a, v) => a + (v ?? 0), 0) : 12
const SEAT = ['#ffffff', '#DCE8FF', '#a6c8ff', '#78a9ff', '#4589ff']

function Room({ seen }: { seen: boolean }) {
  const [hover, setHover] = useState(-1)
  const total = ROOM.cols * ROOM.rows
  return (
    <div className="relative" onPointerLeave={() => setHover(-1)}>
      <div role="img" aria-label="A full room at the IBM design playback, drawn as one dot per person, approximately" className="grid gap-[clamp(5px,0.7vw,10px)]" style={{ gridTemplateColumns: `repeat(${ROOM.cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: total }, (_, i) => {
          const r = Math.floor(i / ROOM.cols), c = i % ROOM.cols
          const near = hover >= 0 && Math.hypot(r - Math.floor(hover / ROOM.cols), c - (hover % ROOM.cols)) < 2.2
          const delay = (r * 0.12 + Math.abs(c - ROOM.cols / 2) * 0.025 + rand(i) * 0.25) * 1000
          return <span key={i} onPointerEnter={() => setHover(i)} className="aspect-square rounded-full transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ background: SEAT[Math.floor(rand(i + 7) * SEAT.length)], opacity: seen ? 1 : 0, transform: seen ? `scale(${near ? 1.25 : 1})` : 'scale(.2)', transitionDelay: seen && hover < 0 ? `${delay}ms` : '0ms' }} />
        })}
      </div>
    </div>
  )
}

const HEARD = VOICES.filter((v) => v.q.trim() && !v.onlyStrip)

export function Hands() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.25)
  return (
    <Scene id="hands" bg={C.paper2}>
      <Kicker id="hands" />
      <Display className="mt-6 max-w-[20ch]" quiet="A full room, then a hands-on group.">Putting it in people’s hands.</Display>

      <div ref={ref} className="mt-14 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <figure className="rounded-[4px] p-6 text-white md:p-9" style={{ background: C.night }}>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[16px]">IBM design playback</p>
            <Note className="text-white/60">Designers, product managers and engineers</Note>
          </div>
          <Room seen={seen} />
          <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <span className="text-[14px] text-white">A packed room. Each dot is one person.</span>
          </figcaption>
        </figure>

        <figure className="flex flex-col rounded-[4px] p-6 md:p-9" style={{ background: '#f4f4f4' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[16px]">Then, hands-on</p>
            <Note className="text-[#6f6f6f]">Interns</Note>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">{['Software', 'Design', 'OMS'].map((x) => <span key={x} className="rounded-full bg-white px-3 py-1 text-[12px]">{x}</span>)}</div>
          <div role="img" aria-label={`Interns who explored the tool, one dot per person${INTERNS_KNOWN ? '' : ', approximately'}`} className="mt-8 grid grid-cols-6 gap-3 md:gap-4">
            {Array.from({ length: INTERNS }, (_, i) => <span key={i} className="aspect-square rounded-full transition-[transform,opacity] duration-500" style={{ background: C.blue, opacity: seen ? 1 : 0, transform: seen ? 'none' : 'scale(.2)', transitionDelay: `${900 + i * 70}ms` }} />)}
          </div>
          <p className="mt-8 ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-[1.15]">It felt useful, and less effort than setting up IBM Bob for similar tasks.</p>
          <figcaption className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#171A22]/10 pt-5 text-[14px] text-[#6f6f6f]">
            <span>Each dot is one person{INTERNS_KNOWN ? '.' : ', approximately.'}</span>
          </figcaption>
        </figure>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {HEARD.map((h) => (
          <div key={h.q} className="flex min-h-[230px] flex-col rounded-[4px] p-6 md:p-7" style={{ background: h.quote ? '#edf5ff' : '#f4f4f4' }}>
            <Note className="text-[#6f6f6f]">At the playback</Note>
            <p className={`mt-5 ${h.quote ? 'ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-[1.08]' : 'text-[16px] leading-snug'}`}>{h.quote ? <>“{h.q}”</> : h.q}</p>
            {h.who && <p className="mt-auto pt-6 text-[14px] text-[#6f6f6f]">{h.who}</p>}
          </div>))}
        <div className="flex min-h-[230px] flex-col rounded-[4px] p-6 text-white md:p-7" style={{ background: C.blue }}>
          <Note className="text-white">People who tried it estimated</Note>
          <p className="mt-4 ciq-display text-[clamp(3.4rem,5.5vw,4.75rem)] leading-none">~40%</p>
          <p className="mt-2 text-[16px] leading-snug">faster to reach Carbon standard.</p>
        </div>
      </div>

    </Scene>
  )
}

/* ================================================================ 14 · useful isn't the same as effective */

export function Useful() {
  return (
    <Scene id="useful" bg={C.ink} dark>
      <Kicker id="useful" dark />
      <Display dark size="xl" className="mt-8" quiet="But did they learn anything?">People found it useful.</Display>
      {/* two words: one shown in the pilot, one still to test */}
      <div className="mt-20 grid gap-14 md:grid-cols-2 md:gap-10">
        {([['Useful', 'Shown in the pilot', 'The easy part. Convenience gets people to try a tool.', true], ['Effective', 'Still to test', 'The real test. Do designers need it less as they learn?', false]] as [string, string, string, boolean][]).map(([k, state, v, done]) => (
          <div key={k}>
            <p className={`text-[15px] ${done ? 'text-[#a6c8ff]' : 'text-white/60'}`}>{state}</p>
            <p className={`mt-3 ciq-display text-[clamp(3rem,7vw,6rem)] leading-none ${done ? 'text-white' : 'text-white/40'}`}>{k}</p>
            <p className="mt-6 max-w-[34ch] text-[18px] leading-snug text-white/60">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-16 max-w-[30ch] text-balance ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-[1.15]">Does Carbon IQ help designers become more independent?</p>
    </Scene>
  )
}

/* ================================================================ 15 · the next experiment */

type Ph = 0 | 1 | 2 | 3 | 4
const RESULTS = [
  { k: 'Group A', who: 'mostly junior designers', yes: 9, n: 15 },
  { k: 'Group B', who: 'mid to senior designers', yes: 2, n: 10 },
]
const PHASES = ['Baseline', 'Task 1', 'Task 2', 'Transfer', 'Follow-up']
const PH_SUB = ['How they work today', 'With a tool', 'With the other tool', 'New problem, no AI', 'A week later, no AI']
const GROUPS: { k: string; cells: string[] }[] = [
  { k: 'Group A', cells: ['Carbon familiarity, current tools', 'Carbon IQ · principle 1', 'IBM Bob · principle 2', 'Both principles', 'Both principles'] },
  { k: 'Group B', cells: ['Carbon familiarity, current tools', 'IBM Bob · principle 1', 'Carbon IQ · principle 2', 'Both principles', 'Both principles'] },
]
const MEASURES: { k: string; what: string; at: Ph[] }[] = [
  { k: 'Efficiency', what: 'Time to the right guidance', at: [1, 2] },
  { k: 'Accuracy', what: 'Fixed right, nothing new broken', at: [1, 2] },
  { k: 'Understanding', what: 'Can explain it in their own words', at: [1, 2] },
  { k: 'Trust', what: 'Challenges a wrong suggestion', at: [1, 2, 3] },
  { k: 'Learning transfer', what: 'Gets it right later, with no AI', at: [3, 4] },
]
const LEAD = 4

export function Experiment() {
  const [m, setM] = useState(LEAD)
  const M = MEASURES[m]
  const cols = 'grid grid-cols-[72px_repeat(5,minmax(0,1fr))] md:grid-cols-[110px_repeat(5,minmax(0,1fr))]'
  return (
    <Scene id="experiment">
      <Kicker id="experiment" />
      <Display className="mt-6 max-w-[18ch]" quiet="Juniors wanted it. Seniors mostly didn’t.">First results.</Display>
      <p className="mt-8 max-w-[54ch] text-[18px] leading-relaxed text-[#6f6f6f]">25 designers in two groups. Each learned one principle with Carbon IQ and one with IBM Bob, then swapped. After week one, I asked who wanted to put Carbon IQ in their workflow.</p>

      {/* week one: one dot per person */}
      <div className="mt-16 grid gap-12 md:grid-cols-2">
        {RESULTS.map((r) => (
          <div key={r.k}>
            <p className="text-[14px] font-medium">{r.k} <span className="font-normal text-[#6f6f6f]">· {r.who}</span></p>
            <p className="mt-4 ciq-display leading-none"><span className="text-[clamp(3.6rem,7vw,6rem)]" style={{ color: r.yes / r.n > 0.5 ? C.blue : C.ink }}>{r.yes}</span><span className="ml-2 text-[clamp(1.5rem,2.4vw,1.875rem)] text-[#6f6f6f]">of {r.n}</span></p>
            <p className="mt-3 text-[16px] text-[#6f6f6f]">want it in their workflow</p>
            <div role="img" aria-label={`${r.yes} of ${r.n} people`} className="mt-6 flex flex-wrap gap-2">
              {Array.from({ length: r.n }, (_, i) => <span key={i} className="h-4 w-4 rounded-full" style={i < r.yes ? { background: C.blue } : { boxShadow: 'inset 0 0 0 1.5px rgba(23,26,34,.22)' }} />)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 grid gap-6 border-t border-[#171A22]/10 pt-8 md:grid-cols-[auto_1fr] md:gap-12">
        <Note className="text-[#6f6f6f]">My first reading</Note>
        <p className="max-w-[60ch] text-[16px] leading-relaxed">It fits the people still learning Carbon, the willing but put off. More experienced designers already know most answers, so a reviewer in the panel adds less. <span className="text-[#6f6f6f]">Wanting a tool isn’t the same as learning from it. The follow-up, a week later without AI, tests that.</span></p>
      </div>

      {/* the design, as two timelines */}
      <Note className="mt-24 block text-[#6f6f6f]">How the study runs</Note>
      <div className="-mx-6 mt-2 overflow-x-auto px-6 md:mx-0 md:px-0">
        <div className="relative min-w-[720px]">
          <div aria-hidden className={`pointer-events-none absolute inset-0 ${cols}`}>
            <span />{PHASES.map((p, j) => <span key={p} className="mx-1 rounded-[4px] transition-colors duration-300" style={{ background: M.at.includes(j as Ph) ? 'rgba(15,98,254,.06)' : 'transparent' }} />)}
          </div>

          <div className={`relative ${cols} pb-8 pt-5`}>
            <span />
            {PHASES.map((p, j) => { const hot = M.at.includes(j as Ph); return (
              <div key={p} className="px-4">
                <p className="text-[16px] font-medium transition-colors" style={{ color: hot ? C.blue : C.ink }}>{p}</p>
                <p className="mt-1 text-[12px] text-[#6f6f6f]">{PH_SUB[j]}</p>
              </div>) })}
          </div>

          {GROUPS.map((row, r) => (
            <div key={row.k}>
              <div className={`relative ${cols} items-center py-5`}>
                <p className="text-[14px] font-medium leading-tight">{row.k}<span className="mt-0.5 block text-[11.5px] font-normal text-[#6f6f6f]">{row.k === 'Group A' ? 'Mostly junior' : 'Mid to senior'}</span></p>
                <span aria-hidden className="absolute right-[10%] top-1/2 h-px bg-[#171A22]/15" style={{ left: 'calc(72px + 8%)' }} />
                {row.cells.map((c, j) => { const tool = c.startsWith('Carbon IQ') ? 'iq' : c.startsWith('IBM Bob') ? 'bob' : null; return (
                  <div key={j} className="relative flex justify-center px-2">
                    {tool ? (
                      <span className="flex h-11 w-full items-center justify-between rounded-full px-4 text-[14px] text-white" style={{ background: tool === 'iq' ? C.blue : C.ink }}>
                        <span>{tool === 'iq' ? 'Carbon IQ' : 'IBM Bob'}</span><span className="text-white">{c.split(' · ')[1].replace('principle', 'Principle')}</span>
                      </span>
                    ) : j === 0 ? (
                      <span className="rounded-full border border-[#171A22]/15 bg-[#F7F8FA] px-3 py-1 text-[12px] text-[#6f6f6f]">Current tools</span>
                    ) : (
                      <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0F62FE] bg-[#F7F8FA] text-[10.5px] text-[#0F62FE]" title="No AI, both principles">No AI</span>
                    )}
                  </div>) })}
              </div>
              {r === 0 && (
                <div className={`${cols} -my-1`}>
                  <span /><span />
                  <p className="col-span-2 text-center text-[12px] text-[#6f6f6f]"><span aria-hidden className="mr-1.5 text-[#0F62FE]">⇅</span>Groups swap tools</p>
                </div>
              )}
            </div>
          ))}

          <div className={`${cols} pt-4`}>
            <span /><span /><span /><span />
            <div className="col-span-2 px-4">
              <span aria-hidden className="block h-2.5 rounded-b-[6px] border-x border-b border-[#0F62FE]/50" />
              <p className="mt-2 text-center text-[12px] text-[#0F62FE]">Where learning shows, or doesn’t</p>
            </div>
          </div>
        </div>
      </div>

      {/* what it measures: five, with learning transfer as the one that matters. Hover one to see when it's measured above. */}
      <div className="mt-20">
        <Note className="text-[#6f6f6f]">What I measure</Note>
        <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5" onMouseLeave={() => setM(LEAD)}>
          {MEASURES.map((x, j) => { const lead = j === LEAD, on = m === j; return (
            <li key={x.k}>
              <button onMouseEnter={() => setM(j)} onFocus={() => setM(j)} onBlur={() => setM(LEAD)} className="block w-full text-left">
                <span className="block h-[3px] transition-colors duration-300" style={{ background: on ? C.blue : '#c6c6c6' }} />
                <span className="mt-4 block text-[17px] font-semibold leading-tight transition-colors duration-300" style={{ color: lead ? C.blue : C.ink }}>{x.k}</span>
                <span className="mt-1.5 block text-[14px] leading-snug text-[#525252]">{x.what}</span>
                {lead && <span className="mt-3 block text-[13px] text-[#0043ce]">The one that matters most</span>}
              </button>
            </li>) })}
        </ul>
      </div>

      <div className="mt-24 border-t border-[#171A22]/10 pt-12">
        <Note className="text-[#6f6f6f]">What would change my mind</Note>
        <p className="mt-4 max-w-[24ch] ciq-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.04]">If people are faster but can’t explain the rule, <span style={{ color: C.blue }}>it’s convenience, not learning.</span></p>
        <p className="mt-6 text-[13px] text-[#6f6f6f]">25 people, reported as counts. No claims of statistical significance.</p>
      </div>
    </Scene>
  )
}

/* ================================================================ 19 · better designers */

/** The hope, week by week: she fixes more herself, and needs Carbon IQ to explain less. Illustrative, not measured. */
const WEEKS = Array.from({ length: 12 }, (_, w) => 0.12 + w * 0.07)

export function Close() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  return (
    <Scene id="close" bg="#002d9c" dark>
      <div>
        <Kicker id="close" dark />
        <p className="mt-8 max-w-[22ch] text-balance ciq-display text-[clamp(2.2rem,4.8vw,4.5rem)] leading-[0.98]">The next milestone isn’t getting Carbon IQ to fix more mistakes. <span className="text-[#a6c8ff]">It’s finding out whether designers need it less as they learn more.</span></p>

        {/* the hope: the solid part (she fixes it herself) grows, the outlined part (Carbon IQ explains) shrinks */}
        <div ref={ref} className="mt-16">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-[#d0e2ff]">
            <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 bg-[#a6c8ff]" />She fixes it herself</li>
            <li className="flex items-center gap-2"><span aria-hidden className="box-border h-3 w-3" style={{ border: '1.5px solid rgba(166,200,255,.55)' }} />Carbon IQ explains</li>
          </ul>
          <div className="mt-6 grid h-[180px] grid-cols-12 items-end gap-3 sm:gap-5" role="img" aria-label="Over twelve weeks, the share she fixes herself grows, and the share Carbon IQ has to explain shrinks.">
            {WEEKS.map((v, w) => (
              <div key={w} className="flex h-full flex-col justify-end transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(16px)', transitionDelay: `${w * 70}ms` }}>
                <div className="box-border" style={{ height: `${(1 - v) * 100}%`, border: '1px solid rgba(166,200,255,.45)', borderBottom: 0 }} />
                <div className="bg-[#a6c8ff]" style={{ height: `${v * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[13px] text-[#d0e2ff]"><span>Week 1</span><span>Week 12</span></div>
          <p className="mt-2 text-[13px] text-[#d0e2ff]">The hope, not a result yet. This is what the next study sets out to measure.</p>
        </div>

        <p className="mt-16 max-w-[52ch] text-[18px] leading-relaxed text-white">The hardest design work wasn’t the features. It was deciding what the tool shouldn’t do: when to explain, when to act, and when to step back for a person.</p>
      </div>
    </Scene>
  )
}
