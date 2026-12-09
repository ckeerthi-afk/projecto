import { Workspace } from './Simulator'
import { C, Display, Kicker, Lead, Scene, useSeen } from '../kit'

/* ================================================================ 08 · meet Carbon IQ */

const PRINCIPLES = [['Finds issues where they are', 'On the element itself, the way a spellchecker marks a word.'], ['Explains the guidance', 'The Carbon rule that applies, why it matters, and its source.'], ['Leaves the decision with you', 'Apply, compare or keep as is. Nothing changes without you.']]
export function Meet() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.2)
  return (
    <Scene id="meet" bg={C.night} dark>
      <Kicker id="meet" dark />
      <Display dark size="xl" className="mt-8 max-w-[26ch]" quiet="Design expertise, without the dependency.">Meet Carbon IQ.</Display>
      <ul className="mt-14 grid gap-x-10 gap-y-6 border-t border-white/15 pt-8 md:grid-cols-3">
        {PRINCIPLES.map(([k, v]) => <li key={k} className="max-w-[34ch] text-[18px] leading-snug"><span className="text-white">{k}.</span> <span className="text-white/60">{v}</span></li>)}
      </ul>
      <div ref={ref} className="mt-16 transition-[opacity,transform] duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)]" style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateY(60px) scale(.97)' }}>
        <Workspace preview />
      </div>
    </Scene>
  )
}

/* ================================================================ 09 · try Carbon IQ */

export function Try() {
  return (
    <Scene id="try" bg={C.night} dark className="!pt-8 md:!pt-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <div>
          <Kicker id="try" dark />
          <Display dark className="mt-6">Try Carbon IQ.</Display>
        </div>
        <div>
          <Lead dark>Select the frame or a single layer, then start a review. Open a finding to see why it matters, compare before and after, and apply it or keep it.</Lead>
        </div>
      </div>
      <div className="mt-12"><Workspace /></div>
    </Scene>
  )
}
