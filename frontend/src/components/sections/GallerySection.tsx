import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { galleryFallbackSrc, site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ViewAllButton } from '../ui/ViewAllButton'
import { GalleryLightbox } from './GalleryLightbox'

const ease = [0.22, 1, 0.36, 1] as const

const assembleFrom = [
  { x: -90, y: 0 }, // left
  { x: 0, y: -90 }, // top
  { x: 90, y: 0 }, // right
  { x: 0, y: 90 }, // bottom
] as const

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.028,
      delayChildren: 0.08,
    },
  },
}

function itemVariants(index: number, reduce: boolean | null) {
  if (reduce) {
    return {
      hidden: { opacity: 1, x: 0, y: 0, scale: 1 },
      show: { opacity: 1, x: 0, y: 0, scale: 1 },
    }
  }

  const from = assembleFrom[index % 4]

  return {
    hidden: {
      opacity: 0,
      x: from.x,
      y: from.y,
      scale: 0.72,
      rotate: from.x !== 0 ? (from.x > 0 ? 8 : -8) : from.y > 0 ? -6 : 6,
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.7,
        ease,
      },
    },
  }
}

export function GallerySection() {
  const { galleryImages } = useSiteContent()
  const reduce = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const total = galleryImages.length

  const openAt = useCallback((index: number) => setActiveIndex(index), [])
  const close = useCallback(() => setActiveIndex(null), [])
  const goPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current
      return (current - 1 + total) % total
    })
  }, [total])
  const goNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current
      return (current + 1) % total
    })
  }, [total])

  return (
    <section id="gallery" className="section-pad section-shell overflow-visible">
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(227,28,35,0.08),transparent_55%)]" />

      <Container wide className="relative overflow-visible">
        <SectionHeading
          eyebrow={site.galleryEyebrow}
          title={site.galleryTitle}
          body={site.galleryBody}
        />

        <motion.ul
          className="gallery-grid mt-8 grid list-none grid-cols-4 gap-1.5 overflow-visible p-0 sm:grid-cols-5 sm:gap-2 md:grid-cols-8 lg:grid-cols-10"
          aria-label="Kitchen photo gallery"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
        >
          {galleryImages.map((image, index) => (
            <motion.li
              key={image.id}
              className="gallery-grid__item relative aspect-square"
              variants={itemVariants(index, reduce)}
            >
              <button
                type="button"
                className="block h-full w-full cursor-zoom-in overflow-visible rounded-md bg-ink-soft p-0"
                aria-label={`Open ${image.alt}`}
                onClick={() => openAt(index)}
              >
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="gallery-grid__img h-full w-full rounded-md object-cover"
                  onError={(e) => {
                    const img = e.currentTarget
                    if (img.dataset.fallback === '1') return
                    img.dataset.fallback = '1'
                    img.src = galleryFallbackSrc
                  }}
                />
              </button>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.2}>
          <ViewAllButton to="/gallery" />
        </Reveal>
      </Container>

      <GalleryLightbox
        images={galleryImages}
        index={activeIndex}
        onClose={close}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  )
}
