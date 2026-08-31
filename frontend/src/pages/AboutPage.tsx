import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/content'
import { useSiteContent } from '../context/ContentContext'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SkipLink } from '../components/layout/SkipLink'
import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'

export function AboutPage() {
  const { aboutContent } = useSiteContent()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" className="text-paper">
        <section className="section-pad section-shell pt-[calc(var(--header-h)+2rem)]">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <div className="max-w-3xl">
                <p className="section-kicker">{aboutContent.eyebrow}</p>
                <h1 className="display-title text-distress mt-2 text-[clamp(2.4rem,6vw,4rem)]">
                  {aboutContent.title}
                </h1>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{aboutContent.intro}</p>
              </div>
              <Link
                to="/"
                className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted no-underline transition hover:text-accent-bright"
              >
                ← Back to home
              </Link>
            </div>

            <div className="glass-card rounded-card p-6 md:p-8">
              <h2 className="display-title text-distress text-[clamp(1.8rem,4vw,2.6rem)] leading-none">
                {aboutContent.storyTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-[1rem] leading-relaxed text-muted">
                {aboutContent.storyBody}
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {aboutContent.highlights.map((item) => (
                <article key={item.id} className="glass-card rounded-card p-5">
                  <h3 className="font-display text-[1.45rem] tracking-[0.04em] text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{item.description}</p>
                </article>
              ))}
            </div>

            <div className="glass-card relative mt-8 overflow-hidden rounded-card px-6 py-8 text-center md:px-10 md:py-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(227,28,35,0.2),transparent_65%)]" />
              <div className="relative">
                <h3 className="display-title text-distress text-[clamp(1.8rem,4vw,2.8rem)]">
                  {aboutContent.ctaTitle}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-[1rem] text-muted">{aboutContent.ctaBody}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Button href="/#live" variant="primary">
                    {site.primaryCta}
                  </Button>
                  <Button href="/videos" variant="ghost">
                    {site.secondaryCta}
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
