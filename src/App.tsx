import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import CarbonIQ from './carbon-iq/CarbonIQ'
import Garden, { type Bloom } from './home/Garden'
import IbmLogo from './home/IbmLogo'
import { TabShoulder, TAB_BACK } from './home/Folder'
import { GridTrail } from './home/GridTrail'

/* The homepage is the hero and the Carbon IQ project card. The card opens the case study at #/carbon-iq. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
}

function BudLogo({ size = 'h-7 w-7' }: { size?: string }) {
  const p = (r: number, n: number, rot = 0, ri?: number) => Array.from({ length: n }, (_, i) => { const rr = ri !== undefined && i % 2 ? ri : r; const t = ((rot + (i * 360) / n - 90) * Math.PI) / 180; return `${Math.cos(t) * rr},${Math.sin(t) * rr}` }).join(' ')
  const ease = 'transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] origin-center [transform-box:fill-box]'
  return (
    <svg viewBox="-16 -16 32 32" className={`hydrangea ${size} shrink-0 overflow-visible`}>
      <g className={`${ease} group-hover:scale-[0.3] group-hover:opacity-0`}>
        <polygon points={p(10, 5)} style={{ fill: 'var(--h-petal)', stroke: 'var(--h-petal)' }} strokeWidth={2} strokeLinejoin="round" />
        <circle r={1.8} style={{ fill: 'var(--h-ring)' }} />
      </g>
      <g className={`${ease} scale-[0.3] -rotate-[72deg] opacity-0 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100`}>
        <polygon points={p(13, 10, 0, 7.5)} style={{ fill: 'var(--h-openPetal)', stroke: 'var(--h-openPetal)' }} strokeWidth={2.5} strokeLinejoin="round" />
        <circle r={8.5} style={{ fill: 'var(--h-openHalo)' }} />
        <polygon points={p(8.5, 10, 18, 5)} style={{ fill: 'var(--h-openInner)' }} />
        <circle r={3.5} style={{ fill: 'var(--h-ring)' }} />
        <circle r={1.2} fill="#eef1cc" />
      </g>
    </svg>
  )
}

function Nav({ links = true }: { links?: boolean }) {
  return (
    <>
    <a href="#" onClick={(e) => { e.preventDefault(); if (window.location.hash) window.location.hash = ''; window.scrollTo({ top: 0, behavior: 'smooth' }) }} aria-label="Back to the main page" className="group fixed left-5 top-5 z-50 grid h-12 w-12 place-items-center rounded-[14px] bg-paper shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)] transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 md:left-8"><BudLogo size="h-8 w-8" /></a>
    {links && <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
      <nav className="pointer-events-auto relative flex items-center gap-1 rounded-[18px] bg-paper p-1.5 text-sm shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)]">
        <a href="#work" className="rounded-[12px] px-4 py-2 text-muted transition hover:bg-[#e4e4df] hover:text-ink">Work</a>
        <a href="mailto:c.keerthi0421@gmail.com?subject=Hi%20Chandana" target="_blank" rel="noopener noreferrer" className="rounded-[12px] bg-ink px-4 py-2 text-paper transition hover:opacity-80">Say hi</a>
      </nav>
    </header>}
    </>
  )
}


function Portrait() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="View full photo of Chandana" className="shrink-0 cursor-zoom-in rounded-full transition duration-300 hover:scale-105">
        <img src="/chandana-2.jpg" alt="Chandana Keerthi Pediredla" className="h-16 w-16 rounded-full object-cover object-[50%_45%] ring-4 ring-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]" />
      </button>
      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Photo of Chandana" onClick={() => setOpen(false)} className="fixed inset-0 z-[100] grid cursor-zoom-out place-items-center bg-black/80 p-6 backdrop-blur-sm" style={{ animation: 'fade-in 250ms ease both' }}>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm text-ink transition hover:bg-white/85">Close ✕</button>
          <figure onClick={(e) => e.stopPropagation()} className="cursor-default" style={{ animation: 'card-in 400ms cubic-bezier(.22,1,.36,1) both' }}>
            <img src="/chandana-2.jpg" alt="Chandana Keerthi Pediredla" className="max-h-[80vh] w-auto rounded-3xl shadow-2xl" />
            <figcaption className="mt-4 text-center text-sm text-white/80">Chandana Keerthi Pediredla · UX Designer at IBM</figcaption>
          </figure>
        </div>,
        document.body,
      )}
    </>
  )
}

function Hero() {
  const [, setBloom] = useState<Bloom | null>(null)
  return (
    <section id="top" className="relative mx-auto grid min-h-screen max-w-[1440px] items-center gap-12 px-6 pt-28 pb-16 md:px-16 lg:grid-cols-[1fr_1fr]">
      <div className="relative z-20 max-w-xl">
        <div className="flex items-center gap-4">
          <Portrait />
          <div>
            <p className="text-lg font-semibold tracking-tight">Chandana</p>
            <p className="mt-0.5 text-sm text-muted">UX Designer at IBM</p>
          </div>
        </div>
        <h1 className="mt-14 text-[clamp(2.5rem,4.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          I design the moment complex products start <span className="hydrangea hl" style={{ color: 'var(--h-openHalo)' }}>making sense</span>.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
          UX Designer at IBM who turns complex enterprise software into products teams adopt from day one. I bring the strategy, not just the screens.
        </p>
        <div className="mt-10 flex items-center gap-6 text-sm">
          <a href="#work" className="group rounded-full bg-ink px-5 py-3 text-paper transition hover:opacity-80">View my work <span className="inline-block transition group-hover:translate-x-0.5">→</span></a>
        </div>
      </div>
      <div id="garden" className="relative">
        <Garden onBloom={setBloom} />
      </div>
    </section>
  )
}


function Section({ id, n, label, title, children }: { id?: string; n: string; label: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className={`mx-auto max-w-[1280px] px-6 md:px-16 ${id === 'work' ? 'pb-32 pt-8' : 'py-32'}`}>
      <div className="reveal group mb-16 grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-6">
        {label && <p className="col-start-2 mb-3 text-sm text-muted">{n} — {label}</p>}
        <BudLogo size="col-start-1 mt-[0.15em] h-[clamp(2rem,3.6vw,3.25rem)] w-[clamp(2rem,3.6vw,3.25rem)]" />
        <h2 className="max-w-3xl text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function CheckPreview() {
  const rows: [string, string, string][] = [['#ff8389', 'Accessibility', 'Button text is hard to read'], ['#3ddbd9', 'Content', 'Say what happens next'], ['#42be65', 'Spacing', 'Three gaps are off the scale']]
  return (
    <div className="w-full max-w-[460px] bg-[#161616] p-5 text-white shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)] transition duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2">
      <div className="flex items-end justify-between gap-4"><div><p className="text-[11px] text-white/50">Carbon IQ · Figma plugin</p><p className="mt-1 text-2xl font-light leading-tight"><span className="tabular-nums">6</span> suggestions</p></div><span className="shrink-0 bg-[#0f62fe] px-2 py-1 text-[10px]">Fix it</span></div>
      <ul className="mt-4 divide-y divide-[#393939] border-t border-[#393939]">
        {rows.map(([c, k, t]) => (<li key={t} className="flex items-center gap-3 py-2.5 text-xs"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: c }} /><span className="w-24 shrink-0 text-white/50">{k}</span>{t}</li>))}
      </ul>
    </div>
  )
}

function Project({ i, n, title, result, bg, ink = '#ffffff', badge, preview, href, compact, trail }: { i: string; trail?: boolean; compact?: boolean; href?: string; n: string; title: string; result: string; timeline?: string; bg: string; ink?: string; badge: React.ReactNode; preview: React.ReactNode }) {
  return (
    <a href={href} className={`reveal group flex cursor-pointer flex-col ${compact ? '' : 'mx-auto mb-20 max-w-[1040px]'}`}>
      {/* tabs: front tab carries index + category, back tab holds the client mark and lifts on hover */}
      <div className="relative flex items-end pt-2">
        <div className="relative z-20 -mb-px flex" style={{ color: ink }}>
          <span className="flex h-10 items-center gap-2 whitespace-nowrap rounded-tl-[16px] pl-5 pr-1 text-[13px] font-medium tracking-[-0.01em]" style={{ background: bg }}>
            <span className="tabular-nums">{i}.</span><span className="opacity-75">{n}</span>
          </span>
          <TabShoulder color={bg} h={40} />
        </div>
        <div className="relative z-0 -mb-3 -ml-8 flex transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2">
          <span className="flex h-12 items-start rounded-tl-[14px] pl-10 pr-1 pt-2.5" style={{ background: TAB_BACK }}><span className="flex h-5 items-center">{badge}</span></span>
          <TabShoulder color={TAB_BACK} h={36} total={48} />
        </div>
      </div>
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-[22px] rounded-tl-none" style={{ background: bg, color: ink }}>
        {trail && <><div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} /><GridTrail /></>}
        <div className={`relative z-10 flex flex-1 flex-col ${compact ? 'p-5 md:p-6' : 'p-6 md:p-8'}`}>
          <div className={`flex ${compact ? 'h-[clamp(260px,26vw,340px)]' : 'h-[clamp(300px,34vw,440px)]'} items-center justify-center`}>
            <div className="flex w-full justify-center">{preview}</div>
          </div>
          <div className={`mt-auto grid gap-x-12 ${compact ? 'gap-y-3' : 'gap-y-4 md:grid-cols-[1.25fr_1fr] md:items-end'}`}>
            <h3 className={`${compact ? 'text-[clamp(1.5rem,2vw,1.85rem)]' : 'text-[clamp(2rem,3.4vw,3rem)]'} max-w-[20ch] text-balance font-semibold leading-[1.02] tracking-[-0.04em]`}>
              {title}
            </h3>
            <p className={`${compact ? 'text-[15px]' : 'text-[16px] md:pb-1'} max-w-[40ch] text-pretty leading-[1.5] opacity-75`}>{result}</p>
          </div>
        </div>
      </div>
    </a>
  )
}

function Work() {
  return (
    <Section id="work" n="02" label="" title="Featured projects">
      <Project trail i="01" href="#/carbon-iq" n="AI tool · IBM" title="Carbon IQ: design expertise, without the dependency" result="Grammarly for IBM design: a Figma plugin that checks work against Carbon, explains why and fixes it in one click"
        bg="#161616" badge={<IbmLogo className="h-4" />} preview={<CheckPreview />} />
    </Section>
  )
}

function useRoute() {
  const [route, setRoute] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}


function Home() {
  useReveal()
  useEffect(() => {
    // arriving from the case study with an anchor: scroll once the home page is mounted
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])
  return (<><Hero /><Work /></>)
}

export default function App() {
  const route = useRoute()
  const isCase = route === '#/carbon-iq'
  useEffect(() => { if (isCase) window.scrollTo(0, 0) }, [route, isCase])
  return (<><Nav links={!isCase} />{isCase ? <CarbonIQ key="carbon" /> : <Home key="home" />}</>)
}
