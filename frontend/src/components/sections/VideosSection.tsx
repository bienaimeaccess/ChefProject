import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ViewAllButton } from '../ui/ViewAllButton'

const ease = [0.22, 1, 0.36, 1] as const

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
}

function cardVariants(index: number, reduce: boolean | null) {
  if (reduce) {
    return {
      hidden: { opacity: 1, x: 0, scale: 1 },
      show: { opacity: 1, x: 0, scale: 1 },
    }
  }

  const fromLeft = index % 2 === 0

  return {
    hidden: {
      opacity: 0,
      x: fromLeft ? -110 : 110,
      scale: 0.92,
      rotate: fromLeft ? -4 : 4,
    },
    show: {
      opacity: 1,
      x: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.75,
        ease,
      },
    },
  }
}

export function VideosSection() {
  const reduce = useReducedMotion()
  const { videos } = useSiteContent()

  return (
    <section id="videos" className="section-pad section-shell">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_20%,rgba(227,28,35,0.08),transparent_55%)]" />

      <Container>
        <SectionHeading
          eyebrow={site.videosEyebrow}
          title={site.videosTitle}
          body={site.videosBody}
        />

        <motion.div
          className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {videos.map((video, index) => (
            <motion.article
              key={video.id}
              className="glass-card group h-full overflow-hidden rounded-card"
              variants={cardVariants(index, reduce)}
            >
              <div className="relative overflow-hidden">
                <div className="video-frame rounded-none border-0 shadow-none">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070b16] to-transparent opacity-70" />
              </div>

              <div className="border-t border-white/6 p-4 md:p-5">
                <span className="section-kicker !normal-case !tracking-normal">{video.tag}</span>
                <h3 className="display-title text-distress mt-3 text-[1.55rem] leading-none tracking-[0.04em]">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{video.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <Reveal delay={0.2}>
          <ViewAllButton to="/videos" />
        </Reveal>
      </Container>
    </section>
  )
}
