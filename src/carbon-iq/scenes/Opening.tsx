import { useEffect, useRef, useState } from 'react'
import { C, DISPLAY, Display, Kicker, Lead, PLEX, Scene, rand, useReducedMotion, useSeen } from '../kit'

/* ================================================================ 01 · the rules existed */

type Piece = { span: string; note: string; body: React.ReactNode }
const P = (span: string, note: string, body: React.ReactNode): Piece => ({ span, note, body })
const PIECES: Piece[] = [
  P('col-span-6 sm:col-span-3', 'Button · primary · $button-primary', <span className="flex items-center justify-between bg-[#0f62fe] px-3.5 py-3 text-[14px] text-white">Create project<span aria-hidden>+</span></span>),
  P('col-span-6 sm:col-span-3', 'Text input · label above the field', <><p className="text-[11px] text-[#525252]">Project name</p><div className="mt-1 h-8 border-b border-[#8d8d8d] bg-[#f4f4f4] px-2.5 pt-1.5 text-[12px]">Atlas migration</div><p className="mt-1 text-[10.5px] text-[#6f6f6f]">Use 3 to 40 characters</p></>),
  P('col-span-3 sm:col-span-2', 'Blue 60 · #0f62fe', <><div className="h-12 bg-[#0f62fe]" /><p className="mt-2 font-mono text-[10px]">Blue 60</p></>),
  P('col-span-3 sm:col-span-2', 'Toggle vs checkbox', <><div className="flex items-center gap-2 text-[11.5px]"><span className="relative h-4 w-8 shrink-0 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" /></span>Dark mode</div><div className="mt-2.5 flex items-center gap-2 text-[11.5px]"><span className="grid h-3.5 w-3.5 shrink-0 place-items-center bg-[#161616] text-[9px] text-white">✓</span>Email me</div></>),
  P('col-span-3 sm:col-span-2', 'Contrast · small text needs 4.5:1', <><p className="text-[20px] font-light leading-none">4.5:1</p><p className="mt-2 font-mono text-[10px] text-[#525252]">small text</p></>),
  P('col-span-3 sm:col-span-2', 'Type · $heading-04 · 28/36', <><p className="text-[30px] leading-none">Aa</p><p className="mt-2 font-mono text-[10px] text-[#525252]">$heading-04</p></>),
  P('col-span-6 sm:col-span-4', 'Inline notification · info', <div className="flex items-start gap-2 border-l-[3px] border-[#0043ce] bg-[#edf5ff] px-3 py-2.5 text-[11.5px]"><span aria-hidden className="mt-px grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#0043ce] text-[8px] text-white">i</span><span><b className="font-semibold">Draft saved.</b> Changes are kept for 30 days.</span></div>),
  P('col-span-6 sm:col-span-4', 'Usage guidance · toggle', <><p className="text-[11.5px] font-semibold">When to use</p><p className="mt-1 text-[11px] leading-snug text-[#525252]">Use a toggle when a change takes effect immediately. Use a checkbox when it is submitted with a form.</p></>),
  P('col-span-6 sm:col-span-2', '$spacing-01 to $spacing-07 · 2 to 32px', <><div className="flex h-8 items-end gap-[3px]">{[2, 4, 8, 12, 16, 24, 32].map((v) => <span key={v} className="w-2 bg-[#ee5396]/60" style={{ height: v }} />)}</div><p className="mt-2 font-mono text-[10px] text-[#525252]">$spacing</p></>),
  P('col-span-6 sm:col-span-3', 'Tabs · contained', <div className="flex text-[11px]">{['Usage', 'Style', 'Code', 'A11y'].map((t, i) => <span key={t} className={`flex-1 px-2 py-2 ${i === 0 ? 'border-t-2 border-[#0f62fe] bg-white' : 'bg-[#e0e0e0] text-[#525252]'}`}>{t}</span>)}</div>),
  P('col-span-6 sm:col-span-3', '2x Grid · 16 columns on large screens', <><div className="grid h-8 grid-cols-8 gap-[3px]">{Array.from({ length: 8 }, (_, i) => <span key={i} className="bg-[#ee5396]/15" />)}</div><p className="mt-2 font-mono text-[10px] text-[#525252]">2x Grid</p></>),
]

/** Questions a designer might have about this screen, each tied to the rule it depends on. Positions are percentages of the screen. */
const PINS: { x: number; y: number; q: string; rule: string }[] = [
  { x: 61, y: 15, q: 'Is this the right type token?', rule: 'Type · $heading-04' },
  { x: 47, y: 45, q: 'Is this grey readable enough?', rule: 'Contrast · small text needs 4.5:1' },
  { x: 90, y: 53, q: 'Which spacing step goes here?', rule: '$spacing scale · 2 to 32px' },
  { x: 54, y: 62, q: 'Toggle or checkbox, in a form?', rule: 'Usage guidance · toggle' },
  { x: 95, y: 87, q: 'Which colour for the primary action?', rule: 'Button · $button-primary' },
]
/** The same pieces, assembled into one ordinary form, with the questions it raises. */
function RealScreen() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<number | null>(null)
  const anim = (d: number) => (reduce ? undefined : `ciq-in 600ms ${d}ms cubic-bezier(.22,1,.36,1) both`)
  return (
    <div className="absolute inset-2.5 flex items-center justify-center">
      <div className="relative w-full max-w-[460px] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(23,26,34,.45)] ring-1 ring-[#171A22]/[0.06]" style={{ fontFamily: PLEX, animation: anim(80) }}>
        <p className="text-[11px] text-[#525252]">Projects / New</p>
        <p className="mt-2 text-[28px] leading-[36px] text-[#161616]">Create a project</p>
        <p className="mt-6 text-[11px] text-[#525252]">Project name</p>
        <div className="mt-1 h-10 border-b border-[#8d8d8d] bg-[#f4f4f4] px-3 pt-2.5 text-[14px]">Atlas migration</div>
        <p className="mt-1 text-[11px] text-[#a8a8a8]">Use 3 to 40 characters</p>
        <div className="mt-[22px] flex items-center gap-2.5 text-[14px]"><span className="relative h-5 w-10 rounded-full bg-[#24a148]"><span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" /></span>Email me updates</div>
        <div className="mt-5 flex items-start gap-2 border-l-[3px] border-[#0043ce] bg-[#edf5ff] px-3 py-2.5 text-[12px]"><span aria-hidden className="mt-px grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#0043ce] text-[8px] text-white">i</span><span><b className="font-semibold">Draft saved.</b> Changes are kept for 30 days.</span></div>
        <div className="mt-6 flex justify-end gap-px text-[14px]"><span className="bg-[#393939] px-4 py-3 text-white">Cancel</span><span className="w-[46%] bg-[#3d70e0] px-4 py-3 text-white">Create project</span></div>
        {PINS.map((p, i) => { const on = open === i; return (
          <button key={i} onPointerEnter={() => setOpen(i)} onPointerLeave={() => setOpen(null)} onFocus={() => setOpen(i)} onBlur={() => setOpen(null)} aria-label={`${p.q} ${p.rule}`} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%`, animation: reduce ? undefined : `ciq-pop 420ms ${520 + i * 260}ms cubic-bezier(.34,1.56,.64,1) both` }}>
            <span className="grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold text-white ring-2 ring-white transition-transform" style={{ background: C.iris, transform: on ? 'scale(1.15)' : 'none' }}>?</span>
            {on && <span className="absolute right-0 top-8 z-20 w-[220px] bg-[#171A22] px-3.5 py-2.5 text-left text-[12px] leading-snug text-white shadow-xl" style={{ animation: 'ciq-in 200ms ease-out both' }}>{p.q}<span className="mt-1.5 block text-[11px] text-[#b9a8ff]">{p.rule}</span></span>}
          </button>) })}
      </div>
      <p className="absolute bottom-1 left-2 text-[12px] text-[#6f6f6f]" style={{ animation: anim(520 + PINS.length * 260) }}><span className="font-medium text-[#171A22]">{PINS.length} questions</span> on one small form. Hover each one.</p>
    </div>
  )
}

/** A specimen board of Carbon pieces. It tilts toward the pointer; hovering a piece names it. */
function Board() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  const [real, setReal] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el || reduce) return
    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
        el.style.setProperty('--rx', String(x - 0.5)); el.style.setProperty('--ry', String(y - 0.5))
        el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`); el.style.setProperty('--spot', '1')
      })
    }
    const leave = () => { cancelAnimationFrame(raf); el.style.setProperty('--rx', '0'); el.style.setProperty('--ry', '0'); el.style.setProperty('--spot', '0') }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [reduce])
  return (
    <div style={{ perspective: 1400 }}>
      <div ref={ref} className="relative rounded-[4px] bg-[#f0f2f6] p-2.5 transition-transform duration-500 ease-out will-change-transform" style={{ ['--rx' as string]: 0, ['--ry' as string]: 0, ['--mx' as string]: '50%', ['--my' as string]: '50%', ['--spot' as string]: 0, transform: 'rotateX(calc(var(--ry) * -6deg)) rotateY(calc(var(--rx) * 8deg))', transformStyle: 'preserve-3d' }}>
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[4px] transition-opacity duration-500" style={{ opacity: 'var(--spot)' as unknown as number, background: 'radial-gradient(280px circle at var(--mx) var(--my), rgba(15,98,254,.16), transparent 70%)' }} />
        <ul className="relative grid grid-cols-6 gap-2 transition-[opacity,filter] duration-500" aria-label="Pieces of the Carbon Design System" aria-hidden={real} style={{ opacity: real ? 0 : 1, filter: real ? 'blur(6px)' : 'none', pointerEvents: real ? 'none' : 'auto' }}>
          {PIECES.map((p, i) => { const on = hover === i; return (
            <li key={i} tabIndex={0} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} aria-label={p.note}
              className={`${p.span} flex min-h-[92px] flex-col justify-center rounded-[4px] bg-white p-3.5 outline-none transition duration-300 focus-visible:ring-2 focus-visible:ring-[#0F62FE]`}
              style={{ fontFamily: PLEX, opacity: hover === null || on ? 1 : 0.6, transform: real ? `translateY(${(i % 3) * 14 + 10}px) scale(.94)` : on ? 'translateZ(24px) scale(1.02)' : 'none', transitionDelay: real ? `${i * 25}ms` : '0ms', boxShadow: on ? '0 18px 40px -22px rgba(15,98,254,.55), 0 0 0 1px rgba(15,98,254,.35)' : '0 1px 0 rgba(23,26,34,.04)', animation: reduce ? undefined : `ciq-in 800ms ${150 + i * 60}ms cubic-bezier(.22,1,.36,1) both` }}>
              {p.body}
            </li>) })}
        </ul>
        {real && <RealScreen />}
      </div>
      <div className="mt-4 flex justify-end">
        <button onClick={() => { setReal(!real); setHover(null) }} aria-pressed={real} className="shrink-0 rounded-full px-4 py-2 text-[14px] transition" style={real ? { background: C.ink, color: '#fff' } : { boxShadow: 'inset 0 0 0 1px rgba(23,26,34,.18)' }}>{real ? 'Back to the system' : 'Put them on a real screen'}</button>
      </div>
    </div>
  )
}

export function RulesExisted() {
  return (
    <Scene id="rules">
      <Kicker id="rules" />
      <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-balance text-[clamp(2.8rem,5.6vw,5.6rem)] leading-[0.94]" style={{ fontFamily: DISPLAY, fontWeight: 500 }}>The rules existed.<span className="block" style={{ color: '#8d8d8d' }}>But knowing them was another story.</span></h2>
          <Lead className="mt-6">Carbon is IBM’s open-source design system: the components, tokens, patterns and accessibility guidance behind IBM’s products.</Lead>
        </div>
        <Board />
      </div>
    </Scene>
  )
}

/* ================================================================ 02 · the people behind the system */

type Arr = 'team' | 'range' | 'flow'
const N = 120, VW = 1000, VH = 460, NE = 5, REACH = 120
const FAM = Array.from({ length: N }, (_, i) => Math.pow(rand(i * 3 + 1), 1.35))
const EXPERTS = FAM.map((f, i) => [f, i] as const).sort((a, b) => b[0] - a[0]).slice(0, NE).map(([, i]) => i)
/** Experienced people sit evenly down the fluent edge, so their circles never overlap. */
const EXPERT_Y = (k: number) => 70 + k * ((VH - 140) / (NE - 1))
function target(i: number, a: Arr): [number, number] {
  if (a === 'team') { const cols = 15, c = i % cols, r = Math.floor(i / cols); return [70 + c * 61 + (rand(i + 5) - 0.5) * 18, 50 + r * 50 + (rand(i + 9) - 0.5) * 14] }
  const e = EXPERTS.indexOf(i)
  if (e >= 0) return [915, EXPERT_Y(e)]
  return [60 + FAM[i] * 760, 40 + rand(i + 17) * (VH - 90)]
}
/** Each person's questions go to the experienced person nearest their row. */
const ASKS = Array.from({ length: N }, (_, i) => { const y = target(i, 'range')[1]; let best = 0; for (let k = 1; k < NE; k++) if (Math.abs(EXPERT_Y(k) - y) < Math.abs(EXPERT_Y(best) - y)) best = k; return best })
const hex = (h: string) => [1, 3, 5].map((o) => parseInt(h.slice(o, o + 2), 16))
/** Colours on the dark scene: newcomers IBM blue, fluent people white, the few experts IBM yellow. */
const tintRGB = (i: number, a: Arr) => hex(a === 'team' ? '#78a9ff' : EXPERTS.includes(i) ? '#f1c21b' : FAM[i] > 0.8 ? '#ffffff' : FAM[i] > 0.45 ? '#a6c8ff' : '#4589ff')

function PeopleField({ a }: { a: Arr }) {
  const wrap = useRef<HTMLDivElement>(null)
  const cvs = useRef<HTMLCanvasElement>(null)
  const arr = useRef(a)
  const reduce = useReducedMotion()
  arr.current = a
  useEffect(() => {
    const el = wrap.current, c = cvs.current; if (!el || !c) return
    const ctx = c.getContext('2d')!
    const pts = Array.from({ length: N }, (_, i) => { const [x, y] = target(i, arr.current); return { x, y, ox: 0, oy: 0, col: tintRGB(i, arr.current), ph: rand(i + 7) * 6.28, sp: 0.00025 + rand(i + 29) * 0.0003, glow: 0 } })
    let w = 0, h = 0, k = 1, raf = 0, visible = false, flow = arr.current === 'flow' ? 1 : 0, last = 0, hovE = -1
    let ptr: { x: number; y: number } | null = null
    const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); w = el.clientWidth; h = w * (VH / VW); k = w / VW; c.width = w * d; c.height = h * d; c.style.height = `${h}px`; ctx.setTransform(d, 0, 0, d, 0, 0) }
    const frame = (t: number) => {
      raf = 0
      const A = arr.current, dt = last ? Math.min(50, t - last) : 16; last = t
      const ease = reduce ? 1 : 1 - Math.pow(0.9, dt / 16)
      flow += ((A === 'flow' ? 1 : 0) - flow) * (reduce ? 1 : ease * 0.6)
      hovE = -1
      if (ptr && A === 'flow') EXPERTS.forEach((e, n) => { const p = pts[e]; if (Math.hypot(p.x - ptr!.x, p.y - ptr!.y) < 30) hovE = n })
      pts.forEach((p, i) => {
        const [tx, ty] = target(i, A)
        const dx = reduce ? 0 : Math.sin(t * p.sp + p.ph) * 5, dy = reduce ? 0 : Math.cos(t * p.sp * 0.8 + p.ph) * 4
        let px = 0, py = 0, g = 0
        if (ptr && !EXPERTS.includes(i)) { const ex = p.x - ptr.x, ey = p.y - ptr.y, d = Math.hypot(ex, ey); if (d < REACH && d > 0.01) { const f = (1 - d / REACH) ** 2; px = (ex / d) * f * 22; py = (ey / d) * f * 22; g = 1 - d / REACH } }
        p.x += (tx + dx - p.x) * ease * 0.9; p.y += (ty + dy - p.y) * ease * 0.9
        p.ox += (px - p.ox) * 0.1; p.oy += (py - p.oy) * 0.1; p.glow += (g - p.glow) * 0.1
        const tc = tintRGB(i, A); p.col = p.col.map((v, j) => v + (tc[j] - v) * ease * 0.5)
      })
      ctx.clearRect(0, 0, w, h)
      if (flow > 0.01) {
        ctx.lineWidth = 0.8
        pts.forEach((p, i) => {
          if (EXPERTS.includes(i)) return
          const e = pts[EXPERTS[ASKS[i]]], on = hovE < 0 || hovE === ASKS[i]
          const x1 = (p.x + p.ox) * k, y1 = (p.y + p.oy) * k, x2 = e.x * k, y2 = e.y * k
          ctx.strokeStyle = `rgba(166,200,255,${flow * (on ? (hovE >= 0 ? 0.6 : 0.22) : 0.05)})`
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
          if (!reduce && on) {
            const q = ((t * 0.00012 + rand(i + 91)) % 1)
            ctx.fillStyle = `rgba(241,194,27,${flow * 0.95 * Math.sin(q * Math.PI)})`
            ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, 2.2 * Math.max(k, 0.6), 0, 6.283); ctx.fill()
          }
        })
      }
      pts.forEach((p, i) => {
        const ex = EXPERTS.indexOf(i), big = ex >= 0 ? flow : 0, x = (p.x + p.ox) * k, y = (p.y + p.oy) * k
        ctx.fillStyle = `rgb(${p.col.map(Math.round).join(',')})`
        ctx.beginPath(); ctx.arc(x, y, (6.5 + big * 4.5 + p.glow * 2.5) * k, 0, 6.283); ctx.fill()
        if (big > 0.05) { ctx.strokeStyle = `rgba(241,194,27,${big * (hovE === ex ? 0.95 : 0.55)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, (20 + (hovE === ex ? 6 : 0)) * k, 0, 6.283); ctx.stroke() }
      })
      if (visible && !reduce) raf = requestAnimationFrame(frame)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() }, { threshold: 0.05 })
    const ro = new ResizeObserver(() => { size(); kick() })
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); ptr = { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k }; kick() }
    const leave = () => { ptr = null; kick() }
    size(); kick(); io.observe(el); ro.observe(el)
    c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave) }
  }, [reduce])
  useEffect(() => { if (reduce) cvs.current?.dispatchEvent(new PointerEvent('pointerleave')) }, [a, reduce])
  return (
    <div ref={wrap} className="relative">
      <canvas ref={cvs} role="img" aria-label={`Conceptual illustration: ${ARR[a].line}`} className="block w-full" />
    </div>
  )
}

const ARR: Record<Arr, { label: string; line: string }> = {
  team: { label: 'A team', line: 'Everyone working with Carbon.' },
  range: { label: 'Different starting points', line: 'Some are fluent in Carbon. Many are new to it, or come from software, content or product.' },
  flow: { label: 'Where questions go', line: 'When people are unsure, questions flow to a few experienced people.' },
}

const ORDER: Arr[] = ['team', 'range', 'flow']
const HOLD = 3000
export function People() {
  const [a, setA] = useState<Arr>('team')
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  // cycle through the three arrangements while the scene is on screen; hovering the dots holds the current one
  useEffect(() => {
    if (!seen || reduce || paused) return
    const t = setTimeout(() => setA((x) => ORDER[(ORDER.indexOf(x) + 1) % ORDER.length]), HOLD)
    return () => clearTimeout(t)
  }, [seen, reduce, paused, a, tick])
  const pick = (x: Arr) => { setA(x); setTick((n) => n + 1) }
  return (
    <Scene id="people" bg={C.night} dark>
      <Kicker id="people" dark />
      <div className="mt-8 grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <Display dark size="m" quiet="One dot is one person.">The people behind the system.</Display>
          <ol className="mt-12" role="group" aria-label="Arrangement">
            {ORDER.map((k, j) => { const on = a === k; return (
              <li key={k} className="relative border-t border-white/10 last:border-b">
                <button onClick={() => pick(k)} aria-pressed={on} className="group flex w-full items-baseline gap-4 py-4 text-left">
                  <span className={`font-mono text-[11.5px] ${on ? 'text-[#78a9ff]' : 'text-white/60'}`}>0{j + 1}</span>
                  <span className="flex-1">
                    <span className={`block text-[16px] transition-colors ${on ? 'text-white' : 'text-white/60 group-hover:text-white'}`}>{ARR[k].label}</span>
                    {on && <span key={`${k}-line`} className="mt-1.5 block max-w-[40ch] text-[14px] leading-relaxed text-white" style={{ animation: 'ciq-in 400ms ease-out both' }}>{ARR[k].line}</span>}
                  </span>
                </button>
                {on && !reduce && <span key={`${a}-${tick}`} aria-hidden className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[#4589ff]" style={{ animation: `ciq-fill ${HOLD}ms linear both`, animationPlayState: paused || !seen ? 'paused' : 'running' }} />}
              </li>) })}
          </ol>
        </div>
        <div>
          <div ref={ref} className="relative" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <PeopleField a={a} />
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-white/60 transition-opacity duration-500" style={{ opacity: a === 'team' ? 0 : 1 }} aria-hidden={a === 'team'}>
            <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#4589ff]" />New to Carbon</li>
            <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-white" />Fluent</li>
            <li className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#f1c21b]" />Experienced, often asked</li>
          </ul>
        </div>
      </div>
    </Scene>
  )
}
