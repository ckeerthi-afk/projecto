import { createContext, useContext, useEffect, useRef, useState } from 'react'
import story from './data/narration.json'

/** Palette for the Carbon IQ story. Text-safe variants are used wherever colour carries small text. */
export const C = {
  canvas: '#F7F8FA', ink: '#171A22', blue: '#0F62FE', iris: '#8A6CFF', irisText: '#6a4fe0', ice: '#DCE8FF',
  mint: '#22A58B', mintText: '#137a64', warm: '#EEF0F4', grey: '#6f6f6f', muted: '#6f6f6f', line: 'rgba(23,26,34,.1)',
  night: '#12141b', panel: '#1c1f29', paper2: '#ffffff',
}
export const PLEX = '"IBM Plex Sans", system-ui, sans-serif'
/** Story face: Inter Tight, set tight. PLEX stays for the Carbon and Figma product mock-ups. */
export const DISPLAY = '"Inter Tight", system-ui, sans-serif'
/** The colour of quiet headline phrases. */
const QUIET = '#8d8d8d'
const WHITE_CARD = new Set<string>(['#F7F8FA', '#EEF0F4', '#ffffff', '#fff', '#f4f4f4'])
/** One continuous page: white, a few light-grey scenes for rhythm, charcoal for dark scenes. IBM blue is the only accent. */
const CHARCOAL = '#161616'
const DARK_BG = new Set<string>(['#12141b', '#171A22', '#171a22'])
const SOFT = '#f4f4f4'
const SOFT_IDS = new Set(['questions', 'who', 'options', 'guide', 'experiment'])
export const PAGE_BG = '#ffffff'

export type SceneMeta = (typeof story.scenes)[number]
export const SCENES: SceneMeta[] = story.scenes
export const ACTS: string[] = story.acts
export const sceneIndex = (id: string) => SCENES.findIndex((s) => s.id === id)

/** present: one scene fills the viewport inside the interview overlay. */
export const StoryCtx = createContext<{ present: boolean }>({ present: false })
export const usePresent = () => useContext(StoryCtx).present

export function useReducedMotion() {
  const [r, setR] = useState(false)
  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!m) return
    setR(m.matches)
    const on = () => setR(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return r
}

/** True once the element has been substantially on screen (always true in presentation mode). */
export function useSeen<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null)
  const present = usePresent()
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (present) { setSeen(true); return }
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [present, threshold])
  return [ref, seen] as const
}

/** One scene: a full-width band of the page. No gaps, no card. */
export function Scene({ id, bg = C.canvas, dark, children, className = '', tight }: { id: string; bg?: string; dark?: boolean; children: React.ReactNode; className?: string; tight?: boolean }) {
  const present = usePresent()
  const card = DARK_BG.has(bg) ? CHARCOAL : SOFT_IDS.has(id) && !dark ? SOFT : WHITE_CARD.has(bg) || bg === '#DCE8FF' ? '#ffffff' : bg
  const tone = dark ? 'ciq-deep' : card === SOFT ? 'ciq-tint' : ''
  return (
    <section id={present ? undefined : `sc-${id}`} data-scene={id} className={`relative scroll-mt-0 ${tone} ${present ? 'flex min-h-full' : ''}`} style={{ background: card }}>
      <div className={`relative w-full overflow-hidden ${dark ? 'text-white' : 'text-[#161616]'} ${present ? 'flex items-center py-14' : tight ? 'py-20 md:py-28' : 'py-20 md:py-32'} px-6 md:px-16 ${className}`}>
        <div className="relative mx-auto w-full max-w-[1240px]">{children}</div>
      </div>
    </section>
  )
}

/** Small quiet label. */
export const Note = ({ children, className = '', style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => (
  <span className={`text-[14px] leading-relaxed ${className}`} style={style}>{children}</span>
)

/** Scene label: number, short name and the act it belongs to. */
export function Kicker({ id, dark }: { id: string; dark?: boolean }) {
  const i = sceneIndex(id)
  // The closing scene sits on deep IBM blue; white keeps the label crisp there.
  const onBlue = id === 'close'
  return (
    <span className="flex w-full items-baseline gap-3 text-[16px]">
      <span className={`font-medium tabular-nums ${onBlue ? 'text-white' : dark ? 'text-[#a6c8ff]' : 'text-[#0f62fe]'}`}>{String(i + 1).padStart(2, '0')}</span>
      <span className={dark ? 'text-white' : 'text-[#161616]'}>{SCENES[i].nav}</span>
      <span className={`ml-auto hidden sm:inline ${onBlue ? 'text-white' : dark ? 'text-white/60' : 'text-[#6f6f6f]'}`}>{ACTS[SCENES[i].act]}</span>
    </span>
  )
}

/** Full-bleed opener that starts each act in portfolio mode. */
export function ActOpener({ act }: { act: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3)
  const list = SCENES.map((s, i) => ({ ...s, i })).filter((s) => s.act === act)
  return (
    <section data-opener className="relative" style={{ background: C.blue }}>
      <div className="overflow-hidden px-6 py-20 text-white md:px-16 md:py-28">
      <div ref={ref} className="mx-auto max-w-[1240px]">
        <div className="flex items-baseline justify-between border-b border-white/25 pb-4">
          <Note className="text-white">Act {act + 1} of {ACTS.length}</Note>
          <Note className="text-white">{list.length} {list.length > 1 ? 'scenes' : 'scene'}</Note>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="overflow-hidden pb-[0.1em] text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.92]" style={{ fontFamily: DISPLAY, fontWeight: 500 }}>
            <span className="block transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: seen ? 'none' : 'translateY(105%)' }}>{ACTS[act]}.</span>
          </p>
          <ol className="space-y-2.5 pb-3 text-[16px]">
            {list.map((s, k) => (
              <li key={s.id} className="flex items-baseline gap-3 transition-[opacity,transform] duration-700" style={{ opacity: seen ? 1 : 0, transform: seen ? 'none' : 'translateX(-12px)', transitionDelay: `${300 + k * 90}ms` }}>
                <span className="font-mono text-[11px] text-white">{String(s.i + 1).padStart(2, '0')}</span>
                <button onClick={() => document.getElementById('sc-' + s.id)?.scrollIntoView({ behavior: 'smooth' })} className="text-left underline-offset-4 hover:underline">{s.nav}</button>
              </li>))}
          </ol>
        </div>
      </div>
      </div>
    </section>
  )
}

/** Large editorial headline. `quiet` is the second, softer phrase. */
export function Display({ children, quiet, dark, size = 'l', className = '' }: { children: React.ReactNode; quiet?: React.ReactNode; dark?: boolean; size?: 'xl' | 'l' | 'm'; className?: string }) {
  const sz = size === 'xl' ? 'text-[clamp(3rem,7vw,7rem)] leading-[0.96]' : size === 'l' ? 'text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[1]' : 'text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.04]'
  return (
    <h2 className={`text-balance font-normal ${sz} ${className}`} style={{ fontFamily: DISPLAY, fontWeight: 500 }}>
      {children}{quiet && <> <span style={{ color: dark ? 'rgba(255,255,255,.45)' : QUIET }}>{quiet}</span></>}
    </h2>
  )
}

export const Lead = ({ children, dark, className = '' }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <p className={`max-w-[46ch] text-pretty text-[18px] leading-[1.6] ${dark ? 'text-white/60' : 'text-[#6f6f6f]'} ${className}`}>{children}</p>
)

/** Deterministic pseudo-random in [0, 1). */
export const rand = (i: number) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x) }

/** Pill button used for in-scene controls. */
export function Pill({ on, onClick, children, dark, label }: { on?: boolean; onClick: () => void; children: React.ReactNode; dark?: boolean; label?: string }) {
  return (
    <button onClick={onClick} aria-pressed={on} aria-label={label} className={`rounded-full px-4 py-2 text-[14px] transition ${on ? (dark ? 'bg-white text-[#171A22]' : 'bg-[#171A22] text-white') : dark ? 'text-white ring-1 ring-white/20 hover:text-white hover:ring-white/50' : 'text-[#6f6f6f] ring-1 ring-[#171A22]/15 hover:text-[#171A22] hover:ring-[#171A22]/40'}`}>{children}</button>
  )
}
