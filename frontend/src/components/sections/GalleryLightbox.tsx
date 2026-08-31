import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { galleryFallbackSrc, type GalleryImage } from '../../data/content'

type Props = {
  images: GalleryImage[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function GalleryLightbox({ images, index, onClose, onPrev, onNext }: Props) {
  const reduce = useReducedMotion()
  const open = index !== null
  const image = index !== null ? images[index] : null
  const total = images.length

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {open && image ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02040a]/88 px-3 py-6 backdrop-blur-md sm:px-6"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={onClose}
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-lg text-paper transition hover:bg-white/20 md:right-6 md:top-6"
          >
            ✕
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            className="absolute left-2 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-xl text-paper transition hover:border-accent/40 hover:bg-accent/20 sm:left-4 md:left-6 md:h-12 md:w-12"
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            className="absolute right-2 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-xl text-paper transition hover:border-accent/40 hover:bg-accent/20 sm:right-4 md:right-6 md:h-12 md:w-12"
          >
            →
          </button>

          <motion.div
            className="relative z-10 flex max-h-[min(88svh,920px)] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={image.id}
                src={image.src}
                alt={image.alt}
                className="max-h-[min(78svh,820px)] w-auto max-w-full rounded-xl object-contain shadow-[0_30px_80px_rgba(0,0,0,0.55),0_0_40px_rgba(227,28,35,0.22)]"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onError={(e) => {
                  const img = e.currentTarget
                  if (img.dataset.fallback === '1') return
                  img.dataset.fallback = '1'
                  img.src = galleryFallbackSrc
                }}
              />
            </AnimatePresence>

            <p className="mt-4 text-sm text-muted">
              {(index ?? 0) + 1} / {total}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
