import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ContentProvider } from './context/ContentContext'
import { ScrollToHash } from './components/ui/ScrollToHash'
import { HomePage } from './pages/HomePage'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminLayout } from './pages/admin/AdminLayout'
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage'
import { AdminLivePage } from './pages/admin/AdminLivePage'
import { AdminVideosPage } from './pages/admin/AdminVideosPage'
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage'
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage'
import { AdminGalleryCategoriesPage } from './pages/admin/AdminGalleryCategoriesPage'
import { AdminMomentsPage } from './pages/admin/AdminMomentsPage'
import { AdminMomentCategoriesPage } from './pages/admin/AdminMomentCategoriesPage'
import { AdminAboutPage } from './pages/admin/AdminAboutPage'
import { AdminContactsPage } from './pages/admin/AdminContactsPage'
import { RequireAdmin } from './pages/admin/RequireAdmin'
import { VideosPage } from './pages/VideosPage'
import { GalleryPage } from './pages/GalleryPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

function DistressFilters() {
  return (
    <svg aria-hidden className="pointer-events-none absolute h-0 w-0 overflow-hidden" focusable="false">
      <defs>
        <filter id="chalk-distress" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ContentProvider>
        <ScrollToHash />
        <DistressFilters />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route path="/admin" element={<RequireAdmin />}>
            <Route element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="live" element={<AdminLivePage />} />
              <Route path="about" element={<AdminAboutPage />} />
              <Route path="contacts" element={<AdminContactsPage />} />
              <Route path="videos" element={<AdminVideosPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="gallery" element={<AdminGalleryPage />} />
              <Route path="gallery-categories" element={<AdminGalleryCategoriesPage />} />
              <Route path="moments" element={<AdminMomentsPage />} />
              <Route path="moment-categories" element={<AdminMomentCategoriesPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ContentProvider>
    </BrowserRouter>
  )
}
