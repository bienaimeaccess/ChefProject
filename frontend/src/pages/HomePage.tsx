import { SkipLink } from '../components/layout/SkipLink'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { Hero } from '../components/sections/Hero'
import { MeetJaeSection } from '../components/sections/MeetJaeSection'
import { CookingTodaySection } from '../components/sections/CookingTodaySection'
import { LiveJoinBar } from '../components/sections/LiveJoinBar'
import { LiveSection } from '../components/sections/LiveSection'
import { GallerySection } from '../components/sections/GallerySection'
import { VideosSection } from '../components/sections/VideosSection'

export function HomePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <Hero />
        <MeetJaeSection />
        <CookingTodaySection />
        <LiveJoinBar />
        <LiveSection />
        <GallerySection />
        <VideosSection />
      </main>
      <SiteFooter />
    </>
  )
}
