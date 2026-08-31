import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { BrushStroke } from '../ui/BrushStroke'
import { WatchLiveMark } from '../ui/WatchLiveMark'
import { IconChat, IconClock, IconHat } from '../ui/KitchenIcons'

const ease = [0.22, 1, 0.36, 1] as const

const perks = [
  { icon: IconClock, title: 'Live cooking', body: 'Real-time sessions' },
  { icon: IconHat, title: 'Exclusive recipes', body: 'Tips & techniques' },
  { icon: IconChat, title: 'Fresh flavors', body: 'Straight from the pan' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const { liveStream } = useSiteContent()
  const showPlayer = liveStream.isLive && Boolean(liveStream.youtubeId)

  return (
    <section
      id="live"
      className="relative isolate overflow-hidden pb-10 pt-[calc(var(--header-h)+1.75rem)] md:pb-12 md:pt-[calc(var(--header-h)+2.5rem)]"
      aria-label="Jae's livestream"
    >
      <div className="relative z-10 mx-auto grid max-w-editorial items-center gap-10 px-[var(--space-gutter)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          {showPlayer ? (
            <motion.span
              className="inline-flex items-center gap-2 rounded-pill border border-white/10 bg-black/75 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <span className="live-dot" />
              {site.heroLiveKicker}
            </motion.span>
          ) : (
            <span className="inline-flex items-center rounded-pill border border-white/15 bg-black/50 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white/65">
              Offline
            </span>
          )}

          <motion.div
            className="mt-6"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease }}
          >
            <p className="font-script -rotate-2 origin-center text-[clamp(3rem,7.5vw,4.8rem)] leading-none text-accent lg:origin-left">
              {site.heroLiveScript}
            </p>
            <h1 className="display-title mt-1 text-[clamp(3.6rem,11vw,7.2rem)] leading-[0.86] tracking-[0.02em] text-white">
              {site.heroLiveTitle}
            </h1>
          </motion.div>

          <motion.p
            className="mx-auto mt-5 max-w-md text-[0.8rem] font-medium uppercase leading-relaxed tracking-[0.14em] text-white/80 lg:mx-0"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.12, ease }}
          >
            {site.heroLiveTagline}
          </motion.p>

          <motion.a
            href="#player"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-accent px-7 text-[0.8rem] font-bold uppercase tracking-[0.1em] text-white no-underline shadow-[0_12px_28px_rgba(227,28,35,0.35)] transition hover:bg-accent-bright lg:w-auto"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <WatchLiveMark className="h-5 w-5" />
            Watch live now
          </motion.a>

          <div className="mt-9 flex flex-col items-center gap-5 lg:flex-row lg:flex-wrap lg:items-start lg:justify-start lg:gap-x-7 lg:gap-y-4">
            {perks.slice(0, 1).map((perk, i) => {
              const Icon = perk.icon
              return (
                <motion.div
                  key={perk.title}
                  className="flex items-center gap-2.5"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.24 + i * 0.05, ease }}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-left">
                    <span className="block text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white">
                      {perk.title}
                    </span>
                    <span className="block text-[0.78rem] text-white/55">{perk.body}</span>
                  </span>
                </motion.div>
              )
            })}

            <div className="flex flex-nowrap items-start justify-center gap-x-5 sm:gap-x-8 lg:contents">
              {perks.slice(1).map((perk, i) => {
                const Icon = perk.icon
                return (
                  <motion.div
                    key={perk.title}
                    className="flex shrink-0 items-center gap-2"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.05, ease }}
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center text-white sm:h-8 sm:w-8">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <span className="text-left">
                      <span className="block text-[0.62rem] font-bold uppercase tracking-[0.08em] text-white sm:text-[0.7rem] sm:tracking-[0.1em]">
                        {perk.title}
                      </span>
                      <span className="block text-[0.7rem] text-white/55 sm:text-[0.78rem]">{perk.body}</span>
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        <motion.div
          id="player"
          className="hero-player"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          {showPlayer ? (
            <iframe
              src={`https://www.youtube.com/embed/${liveStream.youtubeId}?rel=0`}
              title={liveStream.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="video-frame__placeholder hero-player__placeholder" role="status">
              <div className="video-frame__placeholder-inner">
                <p className="video-frame__placeholder-kicker">Coming soon</p>
                <p className="video-frame__placeholder-title">We&apos;re offline for now</p>
                <p className="video-frame__placeholder-body">
                  The kitchen isn&apos;t live yet. Check back soon — when service starts, the stream
                  will appear right here.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <BrushStroke className="relative z-10 mt-10 opacity-95 md:mt-12" />
    </section>
  )
}
