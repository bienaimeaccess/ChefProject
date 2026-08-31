import { site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function FeaturesSection() {
  const { aboutContent } = useSiteContent()

  return (
    <section id="about" className="section-pad section-shell">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_20%_80%,rgba(227,28,35,0.1),transparent_55%)]" />

      <Container>
        <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />
        {aboutContent.intro ? (
          <p className="mt-3 max-w-2xl text-[1rem] text-muted">{aboutContent.intro}</p>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {aboutContent.highlights.map((card, index) => (
            <Reveal key={card.id} delay={0.06 * index}>
              <article className="glass-card h-full rounded-card p-5">
                <h3 className="font-display text-[1.45rem] tracking-[0.04em] text-paper">{card.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="glass-card relative mt-8 overflow-hidden rounded-card px-6 py-8 text-center md:px-10 md:py-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(227,28,35,0.2),transparent_65%)]" />
            <div className="relative">
              <p className="label-meta">Stay close to the pass</p>
              <h3 className="display-title text-distress mt-2 text-[clamp(2rem,4vw,3.2rem)]">
                {aboutContent.ctaTitle}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-[1rem] text-muted">{aboutContent.ctaBody}</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button href="/about" variant="primary">
                  Read about
                </Button>
                <Button href="/contact" variant="ghost">
                  Contact
                </Button>
                <Button href="/#live" variant="ghost">
                  {site.primaryCta}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
