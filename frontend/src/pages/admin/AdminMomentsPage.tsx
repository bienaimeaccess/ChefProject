import { useMemo, useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import type { KitchenMoment } from '../../data/content'
import { galleryFallbackSrc } from '../../data/content'

const PAGE_SIZE = 8

export function AdminMomentsPage() {
  const {
    kitchenMoments,
    momentCategories,
    addKitchenMoment,
    updateKitchenMoment,
    removeKitchenMoment,
  } = useSiteContent()

  const emptyForm = {
    title: '',
    description: '',
    src: '',
    alt: '',
    categoryId: momentCategories[0]?.id ?? '',
  }

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)

  const categoryName = (id: string) =>
    momentCategories.find((c) => c.id === id)?.name ?? 'Uncategorized'

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return kitchenMoments
    return kitchenMoments.filter((item) => {
      const cat = categoryName(item.categoryId).toLowerCase()
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        cat.includes(q)
      )
    })
  }, [kitchenMoments, search, momentCategories])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const openAdd = () => {
    setEditingId(null)
    setForm({ ...emptyForm, categoryId: momentCategories[0]?.id ?? '' })
    setFormOpen(true)
  }

  const openEdit = (moment: KitchenMoment) => {
    setEditingId(moment.id)
    setForm({
      title: moment.title,
      description: moment.description,
      src: moment.src,
      alt: moment.alt,
      categoryId: moment.categoryId || momentCategories[0]?.id || '',
    })
    setFormOpen(true)
  }

  const closeForm = () => {
    setFormOpen(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const onFileChange = (file: File | null) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setForm((f) => ({
        ...f,
        src: String(reader.result ?? ''),
        alt: f.alt || file.name.replace(/\.[^.]+$/, ''),
      }))
    }
    reader.readAsDataURL(file)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const title = form.title.trim()
    const src = form.src.trim()
    if (!title || !src || !form.categoryId) return

    const category = momentCategories.find((c) => c.id === form.categoryId)
    const payload = {
      title,
      description: form.description.trim(),
      src,
      alt: form.alt.trim() || title,
      categoryId: form.categoryId,
      tag: category?.name ?? 'Kitchen',
    }

    if (editingId) {
      updateKitchenMoment(editingId, payload)
    } else {
      addKitchenMoment(payload)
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
          placeholder="Search moments…"
          aria-label="Search kitchen moments"
        />
        <button type="button" className="ap-btn ap-btn-primary" onClick={openAdd}>
          + Add moment
        </button>
      </div>

      <div className="ap-card">
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Moment</th>
                <th>Category</th>
                <th>Description</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="ap-empty">
                    {search.trim()
                      ? 'No moments match your search.'
                      : 'No moments yet. Click “Add moment” to create one.'}
                  </td>
                </tr>
              ) : (
                pageItems.map((moment) => (
                  <tr key={moment.id}>
                    <td>
                      <div className="ap-thumb">
                        <img
                          src={moment.src}
                          alt=""
                          onError={(e) => {
                            const img = e.currentTarget
                            if (img.dataset.fallback === '1') return
                            img.dataset.fallback = '1'
                            img.src = galleryFallbackSrc
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <strong>{moment.title}</strong>
                          <span>
                            {moment.src.startsWith('data:') ? 'Uploaded file' : 'Remote image'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="ap-badge">{categoryName(moment.categoryId)}</span>
                    </td>
                    <td>{moment.description || '—'}</td>
                    <td>
                      <div className="ap-actions">
                        <button
                          type="button"
                          className="ap-btn ap-btn-secondary ap-btn-sm"
                          onClick={() => openEdit(moment)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ap-btn ap-btn-danger ap-btn-sm"
                          onClick={() => {
                            if (window.confirm(`Delete “${moment.title}”?`)) {
                              removeKitchenMoment(moment.id)
                            }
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
              <h3>{editingId ? 'Edit moment' : 'Add kitchen moment'}</h3>
              <button type="button" className="ap-btn ap-btn-secondary ap-btn-sm" onClick={closeForm}>
                Close
              </button>
            </div>
            <form className="ap-modal-body ap-form" onSubmit={onSubmit}>
              <div className="ap-field">
                <label htmlFor="m-title">Title</label>
                <input
                  id="m-title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                  placeholder="Fire & finish"
                />
              </div>

              <div className="ap-field">
                <label htmlFor="m-desc">Short description</label>
                <textarea
                  id="m-desc"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={3}
                  placeholder="High heat, quick toss…"
                />
              </div>

              <div className="ap-field">
                <label htmlFor="m-file">Upload image</label>
                <input
                  id="m-file"
                  type="file"
                  accept="image/*"
                  onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
                  required={!form.src}
                />
              </div>

              {form.src ? (
                <div
                  style={{
                    overflow: 'hidden',
                    borderRadius: '0.3rem',
                    border: '1px solid var(--ap-border, rgba(246,241,234,0.12))',
                    aspectRatio: '16 / 10',
                    maxWidth: '14rem',
                    background: 'var(--ink)',
                  }}
                >
                  <img
                    src={form.src}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ) : null}

              <div className="ap-field">
                <label htmlFor="m-category">Category</label>
                <select
                  id="m-category"
                  value={form.categoryId}
                  onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                  required
                >
                  {momentCategories.length === 0 ? (
                    <option value="">No categories — add one first</option>
                  ) : (
                    momentCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="ap-field">
                <label htmlFor="m-alt">Alt text (optional)</label>
                <input
                  id="m-alt"
                  value={form.alt}
                  onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
                  placeholder="Chef plating over a hot pan"
                />
              </div>

              <div className="ap-form-actions">
                <button
                  type="submit"
                  className="ap-btn ap-btn-primary"
                  disabled={!form.title.trim() || !form.src.trim() || momentCategories.length === 0}
                >
                  {editingId ? 'Update moment' : 'Save moment'}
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
