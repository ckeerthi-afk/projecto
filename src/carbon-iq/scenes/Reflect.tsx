import { Display, Kicker, Note, Scene, usePresent, useReducedMotion, useSeen } from '../kit'

/* ================================================================ looking back */

/** Everything here happened; each step links back to the screen that shows it. */
const PATH: [string, string][] = [
  ['Noticed a pattern', 'rules'], ['Explored directions', 'direction'], ['Defined the experience', 'meet'], ['Built it with IBM Bob', 'build'],
  ['Connected it to Figma', 'connect'], ['Presented it at IBM', 'hands'], ['Released a pilot', 'experiment'], ['Handed it to IBM developers', 'build'],
]

/** What it led to. All of it real. */
const OUTCOMES: [string, string][] = [
  ['Taken forward', 'From a solo discovery to part of IBM’s ALM expansion project'],
  ['A pilot', 'Released for designers to test in their own work'],
  ['9 of 15', 'mostly junior designers wanted it in their workflow after week one'],
  ['Handed off', 'Now with dedicated IBM developers'],
]

export function Reflect() {
  const present = usePresent()
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const [pathRef, pathSeen] = useSeen<HTMLDivElement>(0.3)
  const go = (id: string) => document.getElementById(`sc-${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  const struck = seen || reduce, drawn = pathSeen || reduce
  return (
    <Scene id="reflect" bg="#ffffff">
      <Kicker id="reflect" />
      <Display className="mt-6 max-w-[20ch]" quiet="It changed how I design with AI.">Looking back.</Display>

      {/* the path: one observation, taken all the way. Each step jumps to the screen that shows it. */}
      <div ref={pathRef} className="mt-20">
        <Note>One observation, taken all the way</Note>
        <div className="relative mt-8">
          <div className="absolute left-0 right-0 top-[5px] h-px bg-[#e0e0e0]" />
          <div className="absolute left-0 top-[5px] h-px w-full origin-left bg-[#161616] transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: drawn ? 'none' : 'scaleX(0)' }} />
          <ol className="relative grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-4">
            {PATH.map(([k, id], j) => {
              const last = j === PATH.length - 1
              const label = <><span className="block text-[13px] tabular-nums text-[#6f6f6f]">{String(j + 1).padStart(2, '0')}</span><span className="mt-1 block text-[16px] leading-snug text-[#161616]">{k}</span></>
              return (
                <li key={k} className="transition-opacity duration-500" style={{ opacity: drawn ? 1 : 0, transitionDelay: `${200 + j * 120}ms` }}>
                  <span aria-hidden className={`block h-[11px] w-[11px] rounded-full ${last ? 'bg-[#0f62fe]' : 'bg-[#161616]'}`} />
                  <div className="mt-4 pr-2">
                    {present ? label : <button onClick={() => go(id)} className="text-left underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[#161616]">{label}</button>}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* what it led to */}
      <dl className="mt-24 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {OUTCOMES.map(([k, v]) => (
          <div key={k} className="border-t border-[#161616] pt-5">
            <dt className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.03em] text-[#161616]">{k}</dt>
            <dd className="mt-3 max-w-[28ch] text-[15px] leading-snug text-[#525252]">{v}</dd>
          </div>
        ))}
      </dl>

      {/* the shift */}
      <div ref={ref} className="mt-32 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
        <div>
          <Note className="block">At the start</Note>
          <p className="mt-3 text-[clamp(1.5rem,2.4vw,1.875rem)] leading-snug text-[#6f6f6f]" style={{ textDecorationLine: 'line-through', textDecorationThickness: 2, textDecorationColor: struck ? '#6f6f6f' : 'transparent', transition: 'text-decoration-color 700ms 400ms' }}>A tool to help people make fewer mistakes.</p>
        </div>
        <div>
          <Note className="block">By the end</Note>
          <p className="mt-3 ciq-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.02] text-[#161616]">Help people build <span className="text-[#0f62fe]">confidence and judgment.</span></p>
        </div>
      </div>

      {/* the question */}
      <div className="mt-32 border-t border-[#e0e0e0] pt-14">
        <p className="text-[18px] text-[#6f6f6f]">We often ask what AI can do for people.</p>
        <p className="mt-4 max-w-[26ch] ciq-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.04] text-[#161616]">I think we should also ask what it can help people do themselves.</p>
        <p className="mt-8 max-w-[52ch] text-[17px] leading-relaxed text-[#525252]">The most successful AI product isn’t always the one people use most. Sometimes success means they need it less.</p>
      </div>
    </Scene>
  )
}
