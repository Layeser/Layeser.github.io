import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Lang } from '../content/types'

const T = {
  en: { prev: 'Previous projects', next: 'Next projects', pause: 'Pause the slideshow', play: 'Play the slideshow', label: 'Projects', of: 'of' },
  fr: { prev: 'Projets précédents', next: 'Projets suivants', pause: 'Mettre le défilement en pause', play: 'Relancer le défilement', label: 'Projets', of: 'sur' },
}

/**
 * A horizontal rail of cards that scrolls by itself every few seconds. It stops while the pointer or the keyboard
 * focus is inside, for a while after any manual scroll, when it is off screen, and for good when the reader asks for
 * reduced motion or presses pause (WCAG 2.2.2). Without JavaScript it is a plain scrollable row.
 */
export function Rail({ children, lang, interval = 4500 }: { children: ReactNode; lang: Lang; interval?: number }) {
  const t = T[lang]
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false) // pointer or focus inside
  const [visible, setVisible] = useState(false)
  const lastManual = useRef(0)
  const count = Children.count(children)

  const step = useCallback(() => {
    const el = track.current
    const first = el?.children[0] as HTMLElement | undefined
    if (!el || !first) return 0
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    return first.offsetWidth + gap
  }, [])

  const go = useCallback(
    (dir: 1 | -1) => {
      const el = track.current
      if (!el) return
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
      if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: dir * step(), behavior: 'smooth' })
    },
    [step],
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const el = track.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || hold || !visible) return
    const id = window.setInterval(() => {
      if (Date.now() - lastManual.current > 8000) go(1)
    }, interval)
    return () => window.clearInterval(id)
  }, [playing, hold, visible, go, interval])

  const onScroll = () => {
    const el = track.current
    const s = step()
    if (el && s) setActive(Math.min(count - 1, Math.round(el.scrollLeft / s)))
  }
  const manual = () => {
    lastManual.current = Date.now()
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.label}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHold(false)}
    >
      <ul
        ref={track}
        onScroll={onScroll}
        onPointerDown={manual}
        onWheel={manual}
        onTouchStart={manual}
        className="rail fade-x -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-5 overflow-x-auto scroll-smooth px-5 pb-2 pt-1 sm:-mx-8 sm:scroll-pl-8 sm:px-8"
      >
        {children}
      </ul>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex gap-2">
          <button type="button" onClick={() => (manual(), go(-1))} aria-label={t.prev} className="btn-ghost !p-2.5">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => (manual(), go(1))} aria-label={t.next} className="btn-ghost !p-2.5">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? t.pause : t.play} className="btn-ghost !p-2.5">
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </div>
        <div className="hidden flex-1 items-center gap-1.5 sm:flex" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-accent' : 'w-1.5 bg-line'}`} />
          ))}
        </div>
        <p className="metric ml-auto whitespace-nowrap text-sm text-faint" aria-hidden="true">
          {active + 1} {t.of} {count}
        </p>
      </div>
    </div>
  )
}
