import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Lang } from '../content/types'

const T = {
  en: { prev: 'Previous projects', next: 'Next projects', pause: 'Pause the slideshow', play: 'Play the slideshow', label: 'Projects', of: 'of' },
  fr: { prev: 'Projets précédents', next: 'Projets suivants', pause: 'Mettre le défilement en pause', play: 'Relancer le défilement', label: 'Projets', of: 'sur' },
}

/**
 * A horizontal rail of cards that scrolls by itself every few seconds. It waits 8 s after any manual scroll or arrow
 * click, stops when it is off screen, and stays still when the reader presses pause (WCAG 2.2.2) or asks the system
 * for reduced motion, until they press play. A bar filling the active dot shows that it is running. Hovering or
 * focusing it does not pause it: that made the rail look broken, since a reader's mouse is usually on it.
 * Without JavaScript it is a plain scrollable row.
 */
export function Rail({ children, lang, interval = 4500 }: { children: ReactNode; lang: Lang; interval?: number }) {
  const t = T[lang]
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)
  const [nudge, setNudge] = useState(0) // bumped by every manual action: restarts the wait
  const [wait, setWait] = useState(interval)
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
    if (!playing || !visible) return
    const id = window.setTimeout(() => {
      setWait(interval)
      go(1)
    }, wait)
    return () => window.clearTimeout(id)
  }, [playing, visible, active, nudge, wait, go, interval])

  const onScroll = () => {
    const el = track.current
    const s = step()
    if (el && s) setActive(Math.min(count - 1, Math.round(el.scrollLeft / s)))
  }
  const manual = () => {
    setWait(8000) // a reader who moved the rail gets time to read before it moves again
    setNudge((n) => n + 1)
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t.label}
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
            <span key={i} className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-accent/30' : 'w-1.5 bg-line'}`}>
              {i === active && (
                <span
                  key={`${active}-${nudge}-${playing}-${visible}`}
                  className={`absolute inset-y-0 left-0 rounded-full bg-accent ${playing && visible ? 'rail-progress' : 'w-full'}`}
                  style={{ animationDuration: `${wait}ms` }}
                />
              )}
            </span>
          ))}
        </div>
        <p className="metric ml-auto whitespace-nowrap text-sm text-faint" aria-hidden="true">
          {active + 1} {t.of} {count}
        </p>
      </div>
    </div>
  )
}
