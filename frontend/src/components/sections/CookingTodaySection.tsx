import { cookingToday } from '../../data/content'
import { Container } from '../ui/Container'
import { IconBowl, IconFlame, IconFork, IconSteak } from '../ui/KitchenIcons'
import { Reveal } from '../ui/Reveal'

const icons = {
  steak: IconSteak,
  flame: IconFlame,
  bowl: IconBowl,
  fork: IconFork,
}

export function CookingTodaySection() {
  return (
    <section className="relative pb-6 pt-8 md:pb-8 md:pt-12" aria-labelledby="cooking-heading">
      <Container>
        <Reveal>
          <div className="text-center">
            <p className="label-meta">What&apos;s cooking today</p>
            <h2
              id="cooking-heading"
              className="display-title mt-2 text-[clamp(2.6rem,6vw,4.2rem)] tracking-[0.03em] text-white"
            >
              Live. Learn. Eat.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {cookingToday.map((card, index) => {
            const Icon = icons[card.icon]
            return (
              <Reveal key={card.id} delay={0.05 * index}>
                <article className="cooking-card">
                  <div className="cooking-card__media overflow-hidden rounded-xl">
                    <img src={card.src} alt={card.alt} />
                    <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-full bg-accent text-white shadow-[0_8px_18px_rgba(0,0,0,0.45)]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-4 text-[0.95rem] font-bold uppercase tracking-[0.1em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[0.9rem] text-white/55">{card.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
