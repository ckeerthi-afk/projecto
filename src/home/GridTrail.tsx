import { useEffect, useRef } from 'react'

/* Cursor trail that snaps to the 32px Carbon grid: cells light up and decay */
export function GridTrail() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current, ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const S = 32, cells = new Map<string, { x: number; y: number; a: number; c: string }>()
    const COLORS = ['#0f62fe', '#0f62fe', '#4589ff', '#78a9ff', '#ffffff']
    let raf = 0, last: [number, number] | null = null, dpr = 1
    const fit = () => { dpr = window.devicePixelRatio || 1; const r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr }
    const light = (gx: number, gy: number, a = 1) => {
      const k = gx + ',' + gy, cur = cells.get(k)
      if (cur) cur.a = Math.max(cur.a, a)
      else cells.set(k, { x: gx, y: gy, a, c: COLORS[Math.floor(Math.random() * COLORS.length)] })
    }
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      if (x < 0 || y < 0 || x > r.width || y > r.height) { last = null; return }
      const gx = Math.floor(x / S), gy = Math.floor(y / S)
      // fill the cells between samples so fast moves draw a continuous path
      if (last) { const [lx, ly] = last, n = Math.max(Math.abs(gx - lx), Math.abs(gy - ly)); for (let i = 1; i <= n; i++) light(Math.round(lx + ((gx - lx) * i) / n), Math.round(ly + ((gy - ly) * i) / n)) }
      light(gx, gy)
      if (Math.random() < 0.35) light(gx + (Math.random() < 0.5 ? -1 : 1), gy + (Math.random() < 0.5 ? -1 : 1), 0.5)
      last = [gx, gy]
    }
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, cv.width, cv.height)
      cells.forEach((c, k) => {
        const inset = 1 + (1 - c.a) * 10
        ctx.globalAlpha = c.a * (c.c === '#ffffff' ? 0.5 : 0.85)
        ctx.fillStyle = c.c
        ctx.fillRect(c.x * S + inset, c.y * S + inset, S - inset * 2, S - inset * 2)
        c.a -= 0.018
        if (c.a <= 0) cells.delete(k)
      })
      raf = requestAnimationFrame(draw)
    }
    fit(); draw()
    window.addEventListener('resize', fit); window.addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', fit); window.removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden" />
}
