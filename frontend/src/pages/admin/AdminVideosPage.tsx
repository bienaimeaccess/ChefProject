import { useMemo, useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import { parseYoutubeId } from '../../lib/adminStore'
import type { VideoItem } from '../../data/content'

const PAGE_SIZE = 5

export function AdminVideosPage() {
  const { videos, videoCategories, addVideo, updateVideo, removeVideo } = useSiteContent()
  const defaultCategoryId = videoCategories[0]?.id ?? ''

  const emptyForm = {
    title: '',
    description: '',
    youtubeId: '',
    categoryId: defaultCategoryId,
  }

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)

  const categoryName = (id: string) =>
    videoCategories.find((c) => c.id === id)?.name ?? 'Uncategorized'

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return videos
    return videos.filter((v) => {
      const cat = categoryName(v.categoryId).toLowerCase()
      return (
        v.title.toLowerCase().includes(q) ||
        cat.includes(q) ||
        v.youtubeId.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
      )
    })
  }, [videos, search, videoCategories])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const openAdd = () => {
    setEditingId(null)
    setForm({ ...emptyForm, categoryId: videoCategories[0]?.id ?? '' })
    setFormOpen(true)
  }

  const openEdit = (video: VideoItem) => {
    setEditingId(video.id)
    setForm({
      title: video.title,
      description: video.description,
      youtubeId: video.youtubeId,
      categoryId: video.categoryId || videoCategories[0]?.id || '',
    })
    setFormOpen(true)
  }

  const closeForm = () => {
    setFormOpen(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const youtubeId = parseYoutubeId(form.youtubeId)
    if (!youtubeId || !form.title.trim() || !form.categoryId) return

    const category = videoCategories.find((c) => c.id === form.categoryId)
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      youtubeId,
      duration: editingId
        ? videos.find((v) => v.id === editingId)?.duration || '—'
        : '—',
      categoryId: form.categoryId,
      tag: category?.name ?? 'Featured',
    }

    if (editingId) {
      updateVideo(editingId, payload)
    } else {
      addVideo(payload)
      setPage(1)
    }
    closeForm()
  }

  return (
    <div>
      <div className="ap-toolbar">
        <input
          className="ap-search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
          placeholder="Search videos…"
          aria-label="Search videos"
        />
        <button type="button" className="ap-btn ap-btn-primary" onClick={openAdd}>
          + Add new video
        </button>
      </div>

      <div className="ap-card">
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Video</th>
                <th>Category</th>
                <th>YouTube ID</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="ap-empty">
                    {search.trim()
                      ? 'No videos match your search.'
                      : 'No videos yet. Click “Add new video” to create one.'}
                  </td>
                </tr>
              ) : (
                pageItems.map((video) => (
                  <tr key={video.id}>
                    <td>
                      <div className="ap-thumb">
                        <img
                          src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                          alt=""
                        />
                        <div style={{ minWidth: 0 }}>
                          <strong>{video.title}</strong>
                          <span>{video.description || '—'}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="ap-badge">{categoryName(video.categoryId)}</span>
                    </td>
                    <td>
                      <code style={{ fontSize: '0.78rem' }}>{video.youtubeId}</code>
                    </td>
                    <td>
                      <div className="ap-actions">
                        <button
                          type="button"
                          className="ap-btn ap-btn-secondary ap-btn-sm"
                          onClick={() => openEdit(video)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ap-btn ap-btn-danger ap-btn-sm"
                          onClick={() => {
                            if (window.confirm(`Delete “${video.title}”?`)) removeVideo(video.id)
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="ap-pagination">
          <p>
            {filtered.length === 0
              ? '0 results'
              : `Showing ${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(currentPage * PAGE_SIZE, filtered.length)} of ${filtered.length}`}
          </p>
          <div className="ap-pagination-btns">
            <button
              type="button"
              className="ap-btn ap-btn-secondary ap-btn-sm"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', padding: '0 0.35rem' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              className="ap-btn ap-btn-secondary ap-btn-sm"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {formOpen ? (
        <div
          className="ap-modal-backdrop"
          onClick={closeForm}
          onKeyDown={(e) => e.key === 'Escape' && closeForm()}
          role="presentation"
        >
          <div
            className="ap-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ap-modal-head">
              <h3>{editingId ? 'Edit video' : 'Add new video'}</h3>
              <button type="button" className="ap-btn ap-btn-secondary ap-btn-sm" onClick={closeForm}>
                Close
              </button>
            </div>
            <form className="ap-modal-body ap-form" onSubmit={onSubmit}>
              <div className="ap-field">
                <label htmlFor="v-title">Title</label>
                <input
                  id="v-title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>

              <div className="ap-field">
                <label htmlFor="v-yt">YouTube link or ID</label>
                <input
                  id="v-yt"
                  value={form.youtubeId}
                  onChange={(e) => setForm((f) => ({ ...f, youtubeId: e.target.value }))}
                  placeholder="https://www.youtube.com/watch?v=..."
                  required
                />
              </div>

              <div className="ap-field">
                <label htmlFor="v-desc">Description</label>
                <textarea
                  id="v-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div className="ap-field">
                <label htmlFor="v-category">Category</label>
                <select
                  id="v-category"
                  value={form.categoryId}
                  onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                  required
                >
                  {videoCategories.length === 0 ? (
                    <option value="">No categories — add one first</option>
                  ) : (
                    videoCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="ap-form-actions">
                <button
                  type="submit"
                  className="ap-btn ap-btn-primary"
                  disabled={videoCategories.length === 0}
                >
                  {editingId ? 'Update video' : 'Save video'}
                </button>
                <button type="button" className="ap-btn ap-btn-secondary" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
