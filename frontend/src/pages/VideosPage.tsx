import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/content'
import { useSiteContent } from '../context/ContentContext'
import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { SkipLink } from '../components/layout/SkipLink'
import { Container } from '../components/ui/Container'

const PAGE_SIZE = 6

export function VideosPage() {
  const { videos, videoCategories } = useSiteContent()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (videos.length === 0) {
      setActiveId(null)
      return
    }
    setActiveId((current) => {
      if (current && videos.some((v) => v.id === current)) return current
      return videos[0].id
    })
  }, [videos])

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeId) ?? videos[0] ?? null,
    [videos, activeId],
  )

  const filteredVideos = useMemo(() => {
    if (categoryFilter === 'all') return videos
    return videos.filter((v) => v.categoryId === categoryFilter)
  }, [videos, categoryFilter])

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filteredVideos.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const categoryLabel = (id: string) =>
    videoCategories.find((c) => c.id === id)?.name ?? 'Uncategorized'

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
                  All videos
                </h1>
                <p className="mt-2 max-w-xl text-muted">{site.videosBody}</p>
              </div>
              <Link
                to="/#videos"
                className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-muted no-underline transition hover:text-accent-bright"
              >
                ← Back to home
              </Link>
            </div>

            {activeVideo ? (
              <div className="mx-auto max-w-4xl">
                <div className="video-frame">
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="section-kicker !normal-case !tracking-normal">
                      {categoryLabel(activeVideo.categoryId)}
                    </span>
                    {activeVideo.duration && activeVideo.duration !== '—' ? (
                      <span className="text-[0.75rem] tabular-nums text-muted">{activeVideo.duration}</span>
                    ) : null}
                  </div>
                  <h2 className="display-title text-distress mt-2 text-[clamp(1.6rem,4vw,2.4rem)] leading-none tracking-[0.04em]">
                    {activeVideo.title}
                  </h2>
                  {activeVideo.description ? (
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                      {activeVideo.description}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="video-frame">
                <div className="video-frame__placeholder" role="status">
                  <div className="video-frame__placeholder-inner">
                    <p className="video-frame__placeholder-kicker">Playlist</p>
                    <p className="video-frame__placeholder-title">No videos yet</p>
                    <p className="video-frame__placeholder-body">
                      Featured videos will show up here once they’re added.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-10">
              <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.16em] text-muted">
                More videos
              </h3>

              <div
                className="mt-4 flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Video categories"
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
                {videoCategories.map((category) => (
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
                <p className="mt-6 text-muted">No videos in this category.</p>
              ) : (
                <ul className="mt-5 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {pageItems.map((video) => {
                    const isActive = video.id === activeVideo?.id
                    return (
                      <li key={video.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveId(video.id)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          className={[
                            'group w-full overflow-hidden rounded-card border text-left transition',
                            isActive
                              ? 'border-accent/50 bg-accent/10'
                              : 'border-white/10 bg-ink-elevated hover:border-white/25',
                          ].join(' ')}
                        >
                          <div className="relative aspect-video overflow-hidden bg-ink">
                            <img
                              src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                              alt=""
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 transition group-hover:opacity-100">
                              <span className="rounded-full border border-white/30 bg-black/50 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-paper">
                                Play
                              </span>
                            </span>
                          </div>
                          <div className="p-3.5">
                            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-accent-bright">
                              {categoryLabel(video.categoryId)}
                            </span>
                            <p className="mt-1.5 line-clamp-2 font-semibold text-paper">{video.title}</p>
                            <p className="mt-1 line-clamp-2 text-[0.8rem] text-muted">
                              {video.description || '—'}
                            </p>
                          </div>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}

              {filteredVideos.length > 0 ? (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <p className="text-[0.8rem] text-muted">
                    Showing {(currentPage - 1) * PAGE_SIZE + 1}–
                    {Math.min(currentPage * PAGE_SIZE, filteredVideos.length)} of{' '}
                    {filteredVideos.length}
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
