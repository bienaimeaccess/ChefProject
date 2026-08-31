import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { galleryFallbackSrc, site } from '../data/content'
import { useSiteContent } from '../context/ContentContext'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SkipLink } from '../components/layout/SkipLink'
import { Container } from '../components/ui/Container'

const PAGE_SIZE = 12

export function GalleryPage() {
  const { galleryImages, galleryCategories } = useSiteContent()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (galleryImages.length === 0) {
      setActiveId(null)
      return
    }
    setActiveId((current) => {
      if (current && galleryImages.some((img) => img.id === current)) return current
      return galleryImages[0].id
    })
  }, [galleryImages])

  const activeImage = useMemo(
    () => galleryImages.find((img) => img.id === activeId) ?? galleryImages[0] ?? null,
    [galleryImages, activeId],
  )

  const filteredImages = useMemo(() => {
    if (categoryFilter === 'all') return galleryImages
    return galleryImages.filter((img) => img.categoryId === categoryFilter)
  }, [galleryImages, categoryFilter])

  const totalPages = Math.max(1, Math.ceil(filteredImages.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filteredImages.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const categoryLabel = (id: string) =>
    galleryCategories.find((c) => c.id === id)?.name ?? 'Uncategorized'

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" className="text-paper">
        <section className="section-pad section-shell pt-[calc(var(--header-h)+2rem)]">
          <Container>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="display-title text-distress text-[clamp(2.4rem,6vw,3.8rem)]">
                  All gallery
                </h1>
                <p className="mt-2 max-w-xl text-muted">{site.galleryBody}</p>
              </div>
              <Link
                to="/#gallery"
                className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted no-underline transition hover:text-accent-bright"
              >
                ← Back to home
              </Link>
            </div>

            {activeImage ? (
              <div className="mx-auto max-w-4xl">
                <div className="overflow-hidden rounded-card border border-white/12 bg-ink">
                  <img
                    key={activeImage.id}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="max-h-[min(70vh,720px)] w-full object-contain"
                    onError={(e) => {
                      const img = e.currentTarget
                      if (img.dataset.fallback === '1') return
                      img.dataset.fallback = '1'
                      img.src = galleryFallbackSrc
                    }}
                  />
                </div>
                <div className="mt-4">
                  <span className="section-kicker !normal-case !tracking-normal">
                    {categoryLabel(activeImage.categoryId)}
                  </span>
                  <h2 className="display-title text-distress mt-2 text-[clamp(1.5rem,3.5vw,2.2rem)] leading-none tracking-[0.04em]">
                    {activeImage.alt || 'Gallery image'}
                  </h2>
                </div>
              </div>
            ) : (
              <div className="video-frame">
                <div className="video-frame__placeholder" role="status">
                  <div className="video-frame__placeholder-inner">
                    <p className="video-frame__placeholder-kicker">Gallery</p>
                    <p className="video-frame__placeholder-title">No images yet</p>
                    <p className="video-frame__placeholder-body">
                      Gallery images will show up here once they’re added.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-10">
              <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.16em] text-muted">
                More images
              </h3>

              <div
                className="mt-4 flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Gallery categories"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'all'}
                  onClick={() => {
                    setCategoryFilter('all')
                    setPage(1)
                  }}
                  className={[
                    'shrink-0 rounded-[2px] border px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] transition',
                    categoryFilter === 'all'
                      ? 'border-accent bg-accent/20 text-accent-bright'
                      : 'border-white/15 text-muted hover:border-white/30 hover:text-paper',
                  ].join(' ')}
                >
                  All
                </button>
                {galleryCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === category.id}
                    onClick={() => {
                      setCategoryFilter(category.id)
                      setPage(1)
                    }}
                    className={[
                      'shrink-0 rounded-[2px] border px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.1em] transition',
                      categoryFilter === category.id
                        ? 'border-accent bg-accent/20 text-accent-bright'
                        : 'border-white/15 text-muted hover:border-white/30 hover:text-paper',
                    ].join(' ')}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {pageItems.length === 0 ? (
                <p className="mt-6 text-muted">No images in this category.</p>
              ) : (
                <ul className="mt-5 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {pageItems.map((image) => {
                    const isActive = image.id === activeImage?.id
                    return (
                      <li key={image.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveId(image.id)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          className={[
                            'group relative aspect-square w-full overflow-hidden rounded-card border p-0 transition',
                            isActive
                              ? 'border-accent/50 ring-1 ring-accent/40'
                              : 'border-white/10 hover:border-white/25',
                          ].join(' ')}
                        >
                          <img
                            src={image.src}
                            alt=""
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            onError={(e) => {
                              const img = e.currentTarget
                              if (img.dataset.fallback === '1') return
                              img.dataset.fallback = '1'
                              img.src = galleryFallbackSrc
                            }}
                          />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}

              {filteredImages.length > 0 ? (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <p className="text-[0.8rem] text-muted">
                    Showing {(currentPage - 1) * PAGE_SIZE + 1}–
                    {Math.min(currentPage * PAGE_SIZE, filteredImages.length)} of{' '}
                    {filteredImages.length}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={currentPage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded-[2px] border border-white/20 px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-paper transition enabled:hover:border-accent enabled:hover:text-accent-bright disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="min-w-[4.5rem] text-center text-[0.8rem] text-muted">
                      {currentPage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={currentPage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="rounded-[2px] border border-white/20 px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.1em] text-paper transition enabled:hover:border-accent enabled:hover:text-accent-bright disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
