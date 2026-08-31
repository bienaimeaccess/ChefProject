import { site } from '../../data/content'
import { useSiteContent } from '../../context/ContentContext'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import { LiveImageSlider } from './LiveImageSlider'

export function LiveSection() {
  const { kitchenMoments } = useSiteContent()

  return (
    <section id="moments" className="section-pad relative">
      <Container>
        <Reveal>
          <p className="label-meta">From the pass</p>
          <h2 className="display-title text-distress mt-2 text-[clamp(2.2rem,5vw,3.4rem)]">
            Kitchen moments
          </h2>
          <p className="mt-3 max-w-xl text-[0.98rem] text-white/60">
            {site.liveBody}
          </p>
        </Reveal>

        {kitchenMoments.length > 0 ? (
          <Reveal delay={0.08}>
            <div className="mx-auto mt-2 max-w-editorial">
              <LiveImageSlider />
            </div>
          </Reveal>
        ) : (
          <p className="mt-6 text-sm text-white/55">No kitchen moments yet.</p>
        )}
      </Container>
    </section>
  )
}
