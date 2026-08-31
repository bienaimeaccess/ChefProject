import { aboutChefPhoto, meetJaeTraits, site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { Container } from '../ui/Container'
import { IconFlame, IconHat, IconPeople } from '../ui/KitchenIcons'
import { Reveal } from '../ui/Reveal'

const icons = {
  hat: IconHat,
  flame: IconFlame,
  people: IconPeople,
}

export function MeetJaeSection() {
  const { aboutContent } = useSiteContent()

  return (
    <section id="meet" className="relative pb-6 pt-4 md:pb-8 md:pt-6">
      <Container wide>
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr_0.95fr] lg:gap-10">
          <Reveal>
            <div className="mx-auto lg:mx-0">
              <div className="meet-jae-frame mx-auto">
                <div className="meet-jae-frame__photo">
                  <img src={aboutChefPhoto} alt={`${site.chefName} in the kitchen`} />
                </div>
                <p className="font-script absolute -bottom-1 left-1 z-[2] text-[2.4rem] text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.65)]">
                  Jae
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mx-auto max-w-md text-center lg:mx-0 lg:text-left">
              <p className="label-meta">{aboutContent.eyebrow}</p>
              <h2 className="display-title mt-2 text-[clamp(2.8rem,6vw,4.4rem)] tracking-[0.03em] text-white">
                {aboutContent.title}
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-white/72">{aboutContent.intro}</p>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-white/72">
                {aboutContent.storyBody}
              </p>
              <p className="font-script mt-6 text-[2rem] text-white">Chef. Creator. Flavor Chaser.</p>
            </div>
          </Reveal>

          <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 lg:mx-0 lg:max-w-none lg:items-start">
            {meetJaeTraits.map((trait, index) => {
              const Icon = icons[trait.icon]
              return (
                <Reveal key={trait.id} delay={0.06 * index}>
                  <article className="flex w-full gap-4 text-left lg:w-auto">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-accent bg-accent/10 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[0.82rem] font-bold uppercase tracking-[0.12em] text-white">
                        {trait.title}
                      </h3>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-white/60">{trait.description}</p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
