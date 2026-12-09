import { useEffect, useState } from 'react'
import { Kicker, PLEX, Scene, useReducedMotion, useSeen } from '../kit'

/* ================================================================ two ways to build it: a separate tool, or inside Figma */

const TIGHT = '"IBM Plex Sans", system-ui, sans-serif'
const PURPLE = '#0f62fe'

const OPTIONS = [
  { k: 'A separate tool', tag: 'My first idea', steps: ['Export a screenshot', 'Upload it to another tab', 'Read a report, go back to Figma'], verdict: 'It sees pixels, not layers, and she still leaves her work.' },
  { k: 'Inside Figma', tag: 'Where I landed', steps: ['Select the frame', 'Run Carbon IQ', 'Fix it on the layer, in place'], verdict: 'It reads the real design, and the finding lands where she’s working.', pick: true },
]

/** Option A: a web tool that only gets a picture of the design. */
function WebTool({ on }: { on: boolean }) {
  return (
    <div className="overflow-hidden rounded-[4px] bg-white ring-1 ring-black/[0.06]" style={{ fontFamily: PLEX }}>
      <div className="flex items-center gap-2 border-b border-black/[0.06] px-4 py-2.5 text-[11.5px] text-[#6f6f6f]"><span className="flex gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-2 w-2 rounded-full bg-black/10" />)}</span><span className="ml-2 rounded-full bg-[#f4f4f4] px-3 py-0.5">carbon-iq · review</span></div>
      <div className="grid h-[230px] grid-cols-[1fr_1fr] gap-4 p-5">
        <div className="grid place-items-center rounded-[4px] border-2 border-dashed border-black/15 text-center text-[12px] text-[#6f6f6f]">
          <div><div className="mx-auto mb-2 h-16 w-12 rounded-[4px] bg-[#e9e9e7] transition-transform duration-700" style={{ transform: on ? 'translateY(0) rotate(-4deg)' : 'translateY(-14px) rotate(-4deg)' }} />screenshot.png</div>
        </div>
        <div className="space-y-2.5 text-[11.5px]">
          <p className="text-[12px] text-[#161616]">Report</p>
          {['Text may be low contrast', 'Possible spacing issue', 'Component unclear from image'].map((x, i) => <p key={x} className="rounded-[6px] bg-[#f4f4f4] px-2.5 py-2 text-[#525252] transition-opacity duration-500" style={{ opacity: on ? 1 : 0.25, transitionDelay: `${i * 150}ms` }}>{x}</p>)}
        </div>
      </div>
    </div>
  )
}

/** Option B: a plugin that reads the frame and marks the layer. */
function InFigma({ on }: { on: boolean }) {
  return (
    <div className="overflow-hidden rounded-[4px] bg-[#2c2c2c] ring-1 ring-black/[0.06]" style={{ fontFamily: PLEX }}>
      <div className="flex items-center gap-2 border-b border-black/30 bg-[#1e1e1e] px-4 py-2.5 text-[11.5px] text-white/60"><span className="grid h-4 w-4 place-items-center rounded-[4px] bg-white/10 text-[8px] text-white">F</span>Create a project</div>
      <div className="relative grid h-[230px] grid-cols-[1fr_170px]">
        <div className="grid place-items-center p-4">
          <div className="relative w-[170px] bg-white p-3 text-[#161616]">
            <p className="text-[12px]">Create a project</p>
            <div className="mt-2 h-5 bg-[#f4f4f4]" /><p className="relative mt-1 inline-block text-[8.5px]" style={{ color: '#a8a8a8' }}>Use 3 to 40 characters.<span className="absolute -right-5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#0F62FE] text-[8px] font-semibold text-white ring-2 ring-white transition-transform duration-500" style={{ transform: `scale(${on ? 1 : 0})` }}>1</span></p>
            <div className="mt-2 h-5 bg-[#f4f4f4]" />
            <div className="relative mt-2.5 flex items-center gap-1.5 text-[9px]"><span className="relative h-2.5 w-5 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white" /></span>Notify my team<span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[#6a4fe0] text-[8px] font-semibold text-white ring-2 ring-white transition-transform duration-500 delay-150" style={{ transform: `scale(${on ? 1 : 0})` }}>?</span></div>
          </div>
        </div>
        <div className="border-l border-black/30 bg-[#1e1e1e] p-3 text-white">
          <p className="flex items-center gap-1.5 text-[10.5px] text-white/60"><span aria-hidden className="grid h-3.5 w-3.5 place-items-center rounded-[3px] bg-[#0F62FE] text-[6px] font-semibold text-white">IQ</span>Carbon IQ</p>
          {['Helper text is hard to read', 'A toggle in a form that saves later'].map((x, i) => <p key={x} className="mt-3 border-t border-white/10 pt-2 text-[10.5px] leading-snug transition-opacity duration-500" style={{ opacity: on ? 1 : 0.25, transitionDelay: `${200 + i * 150}ms` }}>{x}</p>)}
        </div>
      </div>
    </div>
  )
}

export function Options() {
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const [on, setOn] = useState(reduce)
  useEffect(() => { if (reduce) { setOn(true); return } if (!seen) return; const t = setInterval(() => setOn((x) => !x), 2600); setOn(true); return () => clearInterval(t) }, [seen, reduce])

  return (
    <Scene id="options" bg="#ffffff">
      <Kicker id="options" />
      <div ref={ref} style={{ fontFamily: TIGHT }}>
        <h2 className="mt-10 max-w-[20ch] text-[clamp(2.4rem,4.4vw,4.2rem)] font-medium leading-[1] text-[#161616]">A separate tool, or inside Figma? <span className="text-[#8d8d8d]">I tried both.</span></h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {OPTIONS.map((o) => (
            <div key={o.k} className="rounded-[4px] p-5 md:p-7" style={{ background: o.pick ? '#f4f4f4' : '#f4f4f4' }}>
              <p className="flex items-baseline justify-between gap-4"><span className="text-[20px] font-medium text-[#161616]">{o.k}</span><span className="text-[14px]" style={{ color: o.pick ? PURPLE : '#6f6f6f' }}>{o.tag}</span></p>
              <div className="mt-5">{o.pick ? <InFigma on={on} /> : <WebTool on={on} />}</div>
              <ol className="mt-6 text-[16px]">
                {o.steps.map((s, i) => <li key={s} className="flex items-baseline gap-4 border-t border-black/[0.07] py-2.5"><span className="w-4 shrink-0 text-[13px] tabular-nums text-[#6f6f6f]">{i + 1}</span><span className={o.pick ? 'text-[#161616]' : 'text-[#525252]'}>{s}</span></li>)}
              </ol>
              <p className="border-t border-black/[0.07] pt-4 text-[16px] leading-snug" style={{ color: o.pick ? '#161616' : '#6f6f6f' }}>{o.verdict}</p>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  )
}
