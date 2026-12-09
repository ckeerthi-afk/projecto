import { useCallback, useEffect, useRef, useState } from 'react'
import { C, Display, Kicker, Note, PLEX, Scene, useReducedMotion, useSeen } from '../kit'

/* ================================================================ connecting to Figma: a designer runs Carbon IQ, start to finish */

const W = 1160, H = 600, LOOP = 17
const UI = 'Inter, "Inter Tight", system-ui, sans-serif'
const clamp = (v: number) => Math.max(0, Math.min(1, v))
const ease = (v: number) => { const x = clamp(v); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }

/** What happens, and when, in one run of the plugin. */
const STEPS: { t: number; k: string; sub: string }[] = [
  { t: 0, k: 'Select a frame', sub: 'The screen she wants checked.' },
  { t: 2.2, k: 'Open Actions, type “Carbon IQ”', sub: '⌘ / in Figma, or right-click → Plugins.' },
  { t: 5.0, k: 'It opens beside the design', sub: 'No new tab, no screenshots.' },
  { t: 6.8, k: 'Review', sub: 'It reads the frame’s layers through Figma’s Plugin API.' },
  { t: 9.3, k: 'Findings land on the layers', sub: 'Numbered pins, the way a spellchecker marks a word.' },
  { t: 11.8, k: 'She picks one and decides', sub: 'The why in one line. Apply, or keep as is.' },
]
/** Cursor path: time, x, y. */
const PATH: [number, number, number][] = [
  [0, 940, 520], [1.2, 470, 136], [2.6, 470, 136], [4.5, 560, 156], [5.4, 640, 240], [6.6, 900, 274],
  [7.4, 900, 274], [9.6, 1010, 440], [11.6, 900, 206], [12.4, 900, 206], [13.6, 842, 344], [LOOP, 842, 344],
]
const CLICKS = [1.4, 4.85, 7.0, 12.1]
const QUERY = 'Carbon IQ'
const CHECKS = ['Contrast', 'Colour tokens', 'Spacing', 'Components', 'Content']
const FINDINGS = [
  { n: '1', k: 'Measured', t: 'Helper text is hard to read', pin: [606, 247] },
  { n: '2', k: 'Measured', t: 'Field spacing is off the scale', pin: [300, 262] },
  { n: '3', k: 'Measured', t: 'Button colour isn’t a token', pin: [606, 497] },
  { n: '?', k: 'Suggestion', t: 'A toggle in a form that saves later', pin: [478, 352] },
]

function cursorAt(t: number): [number, number] {
  for (let i = 0; i < PATH.length - 1; i++) {
    const [t0, x0, y0] = PATH[i], [t1, x1, y1] = PATH[i + 1]
    if (t <= t1) { const p = ease((t - t0) / (t1 - t0 || 1)); return [x0 + (x1 - x0) * p, y0 + (y1 - y0) * p] }
  }
  return [PATH[PATH.length - 1][1], PATH[PATH.length - 1][2]]
}

function useClock(run: boolean, reduce: boolean) {
  const [t, setT] = useState(reduce ? 13 : 0)
  const acc = useRef(reduce ? 13 : 0)
  useEffect(() => {
    if (reduce || !run) return
    let raf = 0, last = performance.now()
    const step = (now: number) => { acc.current = (acc.current + (now - last) / 1000) % LOOP; last = now; setT(acc.current); raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, reduce])
  const seek = useCallback((v: number) => { acc.current = v; setT(v) }, [])
  return [t, seek] as const
}

function Walkthrough() {
  const reduce = useReducedMotion()
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const [hover, setHover] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(1)
  useEffect(() => { const el = box.current; if (!el) return; const ro = new ResizeObserver(() => setS(el.clientWidth / W)); ro.observe(el); return () => ro.disconnect() }, [])
  const [t, seek] = useClock(seen && !hover, reduce)

  const step = STEPS.reduce((a, x, i) => (t >= x.t ? i : a), 0)
  const [cx, cy] = cursorAt(t)
  const framed = t >= 1.4 && t < 12.1
  const actions = t >= 2.4 && t < 5.0
  const typed = QUERY.slice(0, Math.round(clamp((t - 3.0) / 1.2) * QUERY.length))
  const plugin = ease((t - 5.0) / 0.5)
  const scanning = t >= 7.0 && t < 9.3
  const listed = t >= 9.3 && t < 12.1
  const detail = t >= 12.1
  const fade = Math.min(clamp(t / 0.3), 1 - clamp((t - (LOOP - 0.5)) / 0.5))

  return (
    <div ref={ref}>
      <div ref={box} className="w-full" style={{ height: H * s }} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
        <div className="relative origin-top-left overflow-hidden rounded-[4px] bg-[#2c2c2c] ring-1 ring-white/10" style={{ width: W, height: H, transform: `scale(${s})`, fontFamily: UI }} role="img" aria-label={`Figma walkthrough, step ${step + 1} of ${STEPS.length}: ${STEPS[step].k}`}>
          <div style={{ opacity: fade }} className="absolute inset-0">
            {/* Figma chrome */}
            <div className="absolute inset-x-0 top-0 flex h-10 items-center gap-3 border-b border-black/30 bg-[#1e1e1e] px-4 text-[12px] text-white/60">
              <span className="grid h-6 w-6 place-items-center rounded-[6px] bg-white/10 text-[11px] text-white">F</span>
              <span>Atlas</span><span className="text-white/60">/</span><span className="text-white">Create a project</span>
              <span className="ml-auto rounded-[6px] bg-[#0a6fd1] px-3 py-1 text-[11.5px] text-white">Share</span>
            </div>
            <div className="absolute bottom-0 left-0 top-10 w-[200px] border-r border-black/30 bg-[#1e1e1e] px-3 py-3 text-[12px] text-white/60">
              <p className="pb-2 text-[11px] text-white/60">Layers</p>
              {['Create a project', 'Heading', 'Fields', 'Project name', 'Helper text', 'Description', 'Notify my team', 'Actions'].map((l, k) => { const on = (k === 0 && framed) || (k === 4 && detail); return <p key={l} className="truncate rounded-[4px] py-[4px]" style={{ paddingLeft: k === 0 ? 6 : k === 1 || k === 2 || k === 7 ? 16 : 28, color: on ? '#fff' : undefined, background: on ? 'rgba(13,153,255,.3)' : undefined }}>{l}</p> })}
            </div>

            {/* the frame on the canvas */}
            <div className="absolute bg-white text-[#161616]" style={{ left: 300, top: 110, width: 320, height: 410, fontFamily: PLEX }}>
              <p className="px-6 pt-6 text-[16px]">Create a project</p>
              <div className="px-6"><p className="mt-5 text-[11.5px] text-[#525252]">Project name</p><div className="mt-1.5 h-8 border-b border-[#8d8d8d] bg-[#f4f4f4]" /><p className="relative mt-1.5 inline-block text-[11px]" style={{ color: '#a8a8a8' }}>Use 3 to 40 characters.{detail && <span className="absolute -inset-1 border-2 border-[#0d99ff]" />}</p></div>
              <div className="px-6" style={{ marginTop: 18 }}><p className="text-[11.5px] text-[#525252]">Description</p><div className="mt-1.5 h-8 border-b border-[#8d8d8d] bg-[#f4f4f4]" /></div>
              <div className="mt-6 flex items-center gap-2 px-6 text-[12px]"><span className="relative h-4 w-8 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>Notify my team</div>
              <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 text-[12px]"><span className="bg-[#393939] px-3 py-3.5 text-white">Cancel</span><span className="px-3 py-3.5 text-white" style={{ background: '#3d70e0' }}>Create project</span></div>
            </div>
            {framed && <div aria-hidden className="absolute border-2 border-[#0d99ff]" style={{ left: 299, top: 109, width: 322, height: 412 }}>
              {[[-4, -4], [316, -4], [-4, 406], [316, 406]].map(([x, y], k) => <span key={k} className="absolute h-[7px] w-[7px] border border-[#0d99ff] bg-white" style={{ left: x, top: y }} />)}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 text-[10px] text-white">320 × 410</span>
            </div>}
            {/* pins on the layers */}
            {FINDINGS.map((f, k) => { const p = ease((t - 9.5 - k * 0.22) / 0.35); return t > 9.5 ? <span key={k} className="absolute grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white" style={{ left: f.pin[0] - 12, top: f.pin[1] - 12, background: f.k === 'Measured' ? C.blue : '#8a6cff', transform: `scale(${p})` }}>{f.n}</span> : null })}

            {/* Figma's Actions menu */}
            {actions && <div className="absolute left-[360px] top-[64px] w-[440px] overflow-hidden rounded-[4px] bg-[#1e1e1e] text-[14px] text-white shadow-[0_20px_50px_rgba(0,0,0,.5)] ring-1 ring-white/10" style={{ animation: 'ciq-in 200ms ease-out both' }}>
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3"><span className="text-white/60">⌕</span><span className="text-white">{typed}<span className="ml-px inline-block h-4 w-px translate-y-0.5 bg-white" style={{ opacity: Math.floor(t * 3) % 2 ? 1 : 0.2 }} /></span>{!typed && <span className="text-white/60">Search actions and plugins</span>}<span className="ml-auto rounded-[4px] bg-white/10 px-1.5 py-0.5 text-[11px] text-white/60">⌘ /</span></div>
              <p className="px-4 pt-3 text-[11px] text-white/60">Plugins</p>
              <div className="m-1.5 flex items-center gap-3 rounded-[4px] px-3 py-2.5" style={{ background: typed.length > 3 ? '#0d99ff' : 'transparent', opacity: typed.length > 3 ? 1 : 0.35 }}>
                <span className="grid h-6 w-6 place-items-center rounded-[6px] bg-[#0F62FE] text-[9px] font-semibold">IQ</span><span>Carbon IQ</span><span className="ml-auto text-[11.5px] text-white">Run</span>
              </div>
            </div>}

            {/* the Carbon IQ plugin window */}
            {t >= 5.0 && <div className="absolute left-[760px] top-[64px] h-[500px] w-[350px] overflow-hidden rounded-[4px] bg-[#1e1e1e] text-white shadow-[0_20px_50px_rgba(0,0,0,.5)] ring-1 ring-white/10" style={{ opacity: plugin, transform: `translateY(${(1 - plugin) * 14}px)` }}>
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 text-[12px]"><span className="grid h-5 w-5 place-items-center rounded-[5px] bg-[#0F62FE] text-[8px] font-semibold">IQ</span>Carbon IQ<span className="ml-auto text-white/60">×</span></div>
              <div className="p-4">
                {t < 7.0 && <>
                  <p className="text-[11px] text-white/60">Selected</p>
                  <p className="mt-1 text-[14px]">Create a project</p>
                  <p className="mt-3 text-[12px] leading-relaxed text-white/60">Review this frame against Carbon: contrast, colour tokens, spacing, components and content.</p>
                  <span className="mt-5 block bg-[#0F62FE] px-4 py-3 text-[14px]">Review frame</span>
                </>}
                {scanning && <>
                  <p className="text-[14px]">Reviewing “Create a project”</p>
                  <p className="mt-1 text-[11.5px] text-white/60">Reading its layers through the Plugin API</p>
                  <div className="mt-4 h-[2px] bg-white/10"><div className="h-full bg-[#0F62FE]" style={{ width: `${clamp((t - 7.0) / 2.1) * 100}%` }} /></div>
                  <ul className="mt-4 space-y-2.5 text-[14px]">{CHECKS.map((c, k) => { const done = t > 7.3 + k * 0.38; return <li key={c} className="flex items-center gap-2.5" style={{ color: done ? '#fff' : 'rgba(255,255,255,.35)' }}><span className="grid h-4 w-4 place-items-center rounded-full text-[9px]" style={{ background: done ? '#24a148' : 'rgba(255,255,255,.08)' }}>{done ? '✓' : ''}</span>{c}</li> })}</ul>
                </>}
                {listed && <>
                  <p className="text-[14px]">4 findings</p>
                  <p className="mt-1 text-[11.5px] text-white/60">On “Create a project”</p>
                  <ul className="mt-3">{FINDINGS.map((f, k) => { const p = ease((t - 9.5 - k * 0.22) / 0.35); return <li key={k} className="flex items-start gap-3 border-t border-white/[0.07] py-3" style={{ opacity: p, background: k === 0 && t > 11.6 ? 'rgba(255,255,255,.05)' : undefined }}>
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold" style={{ background: f.k === 'Measured' ? C.blue : '#8a6cff' }}>{f.n}</span>
                    <span><span className="block text-[14px]">{f.t}</span><span className="text-[11px]" style={{ color: f.k === 'Measured' ? '#78a9ff' : '#be95ff' }}>{f.k}</span></span></li> })}</ul>
                </>}
                {detail && <div style={{ animation: 'ciq-in 250ms ease-out both' }}>
                  <p className="text-[11.5px] text-[#78a9ff]">1 · Measured · Accessibility</p>
                  <p className="mt-1.5 text-[16px] leading-snug">Helper text is hard to read</p>
                  <p className="mt-1 text-[12px] text-white/60">Too pale: 2.37:1. Needs 4.5:1.</p>
                  <div className="mt-4 grid grid-cols-2 gap-2" style={{ fontFamily: PLEX }}>
                    {[['#a8a8a8', '✕'], ['#6f6f6f', '✓']].map(([c, m]) => <div key={c} className="relative grid h-16 place-items-center bg-white text-[11px]" style={{ color: c }}>Use 3 to 40 characters.<span className="absolute left-1 top-1 grid h-3.5 w-3.5 place-items-center rounded-full text-[8px] text-white" style={{ background: m === '✓' ? '#24a148' : '#da1e28' }}>{m}</span></div>)}
                  </div>
                  <p className="mt-3 text-[11.5px] text-[#78a9ff]">Why? See the Carbon rule</p>
                  <div className="mt-5 grid grid-cols-2 gap-px text-[14px]"><span className="bg-[#0F62FE] px-3 py-3" style={{ outline: t > 13.4 ? '2px solid rgba(255,255,255,.7)' : 'none', outlineOffset: -2 }}>Apply</span><span className="bg-[#393939] px-3 py-3">Keep as is</span></div>
                </div>}
              </div>
            </div>}

            {/* cursor */}
            <svg aria-hidden viewBox="0 0 16 20" className="absolute h-5 w-4" style={{ left: cx, top: cy }}><path d="M1 1v15l4-4 3 7 2.5-1-3-7h6z" fill="#fff" stroke="#161616" strokeWidth="1.2" strokeLinejoin="round" /></svg>
            {CLICKS.map((c) => { const p = clamp((t - c) / 0.45); return p > 0 && p < 1 ? <span key={c} aria-hidden className="absolute rounded-full border-2 border-white/80" style={{ left: cx - 14 * p, top: cy - 14 * p, width: 28 * p, height: 28 * p, opacity: 1 - p }} /> : null })}
            {t >= 2.3 && t < 3.1 && <span aria-hidden className="absolute rounded-[6px] bg-white px-2 py-1 text-[12px] font-medium text-[#161616] shadow-lg" style={{ left: cx + 18, top: cy + 16 }}>⌘ /</span>}
          </div>
        </div>
      </div>

      {/* the steps, in time with the walkthrough */}
      <ol className="mt-8 grid gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
        {STEPS.map((x, i) => { const on = step === i, end = i < STEPS.length - 1 ? STEPS[i + 1].t : LOOP - 0.5; return (
          <li key={x.k}>
            <button onClick={() => seek(x.t + 0.01)} aria-current={on ? 'step' : undefined} className="block w-full text-left">
              <span className="block h-[2px] w-full overflow-hidden rounded-full bg-white/10"><span className="block h-full bg-[#4589ff]" style={{ width: `${(i < step ? 1 : on ? clamp((t - x.t) / (end - x.t)) : 0) * 100}%` }} /></span>
              <span className={`mt-3 block text-[12px] ${on ? 'text-[#78a9ff]' : 'text-white/60'}`}>0{i + 1}</span>
              <span className={`mt-1 block text-[16px] leading-snug transition-colors ${on ? 'text-white' : 'text-white/60'}`}>{x.k}</span>
              <span className={`mt-1 block text-[14px] leading-snug transition-colors ${on ? 'text-white/60' : 'text-white/60'}`}>{x.sub}</span>
            </button>
          </li>) })}
      </ol>
    </div>
  )
}

const CAN = ['Layers, names and nesting', 'Components and their variants', 'Colours and text styles', 'Spacing and layout']
const CANT = ['How the screen behaves', 'The business rules behind it', 'What the team already decided']

export function Connect() {
  return (
    <Scene id="connect" bg={C.night} dark>
      <Kicker id="connect" dark />
      <Display dark className="mt-6 max-w-[20ch]" quiet="It runs inside Figma, on the design itself.">No screenshots. No retelling.</Display>

      <div className="mt-14"><Walkthrough /></div>

      <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1fr_1fr_1.1fr]">
        <div><Note className="text-[#78a9ff]">What a design file can show</Note>
          <ul className="mt-4 space-y-2.5 text-[16px]">{CAN.map((x) => <li key={x} className="flex gap-3"><span className="text-[#78a9ff]">✓</span>{x}</li>)}</ul></div>
        <div><Note className="text-[#be95ff]">What it can’t</Note>
          <ul className="mt-4 space-y-2.5 text-[16px] text-white">{CANT.map((x) => <li key={x} className="flex gap-3"><span className="text-[#be95ff]">?</span>{x}</li>)}</ul></div>
        <p className="self-end ciq-display text-[clamp(1.5rem,2.4vw,1.875rem)] leading-snug">Access to the file isn’t understanding the decisions in it. <span className="text-white/60">Where the file is silent, Carbon IQ asks instead of ruling.</span></p>
      </div>
    </Scene>
  )
}
