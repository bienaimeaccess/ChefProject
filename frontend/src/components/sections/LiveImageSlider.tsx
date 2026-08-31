import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import { ScreenCard } from '../ui/ScreenCard'

const SLIDE_MS = 4200

export function LiveImageSlider() {
  const reduce = useReducedMotion()
  const { kitchenMoments } = useSiteContent()
  const [index, setIndex] = useState(0)
  const total = kitchenMoments.length

  useEffect(() => {
    if (reduce || total < 2) return
    const id = window.setInterval(() => {
      setIndex((v) => (v + 1) % total)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [reduce, total])

  useEffect(() => {
    if (total === 0) {
      setIndex(0)
      return
    }
    setIndex((v) => Math.min(v, total - 1))
  }, [total])

  if (total === 0) {
    return null
  }

  const safeIndex = index % total
  const visible = [
    kitchenMoments[safeIndex],
    kitchenMoments[(safeIndex + 1) % total],
    kitchenMoments[(safeIndex + 2) % total],
  ]
  const active = kitchenMoments[safeIndex]

  return (
    <div className="mt-7" aria-roledescription="carousel" aria-label="Kitchen gallery">
      <div className="mb-4 flex justify-end">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((v) => (v - 1 + total) % total)}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-paper transition hover:border-accent/40 hover:bg-accent/10"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((v) => (v + 1) % total)}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-paper transition hover:border-accent/40 hover:bg-accent/10"
          >
            →
          </button>
        </div>
      </div>

      <div className="hidden gap-4 md:grid md:grid-cols-3 md:gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((slide, i) => (
            <motion.div
              key={`${slide.id}-${safeIndex}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <ScreenCard title={slide.title} description={slide.description} tag={slide.tag}>
                <div className="relative h-36 overflow-hidden rounded-[0.9rem] bg-[#07101f] ring-1 ring-accent/20">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101f] via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(227,28,35,0.28),transparent_50%)]" />
                </div>
              </ScreenCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="md:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ScreenCard title={active.title} description={active.description} tag={active.tag}>
              <div className="relative h-44 overflow-hidden rounded-[0.9rem] bg-[#07101f] ring-1 ring-accent/20">
                <img
                  src={active.src}
                  alt={active.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07101f] via-transparent to-transparent opacity-80" />
              </div>
            </ScreenCard>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Gallery slides">
        {kitchenMoments.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === safeIndex}
            aria-label={`Show ${slide.title}`}
            onClick={() => setIndex(i)}
            className={[
              'h-1.5 rounded-full transition-all duration-300',
              i === safeIndex ? 'w-7 bg-accent-bright shadow-glow-sm' : 'w-1.5 bg-white/25 hover:bg-white/45',
            ].join(' ')}
          />
        ))}
      </div>

      <span className="sr-only" aria-live="polite">
        {active.title}
      </span>
    </div>
  )
}
