import { useMemo, useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import type { GalleryImage } from '../../data/content'
import { galleryFallbackSrc } from '../../data/content'

const PAGE_SIZE = 8

export function AdminGalleryPage() {
  const {
    galleryImages,
    galleryCategories,
    addGalleryImage,
    updateGalleryImage,
    removeGalleryImage,
  } = useSiteContent()

  const emptyForm = {
    src: '',
    alt: '',
    categoryId: galleryCategories[0]?.id ?? '',
  }

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)

  const categoryName = (id: string) =>
    galleryCategories.find((c) => c.id === id)?.name ?? 'Uncategorized'

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return galleryImages
    return galleryImages.filter((img) => {
      const cat = categoryName(img.categoryId).toLowerCase()
      return img.alt.toLowerCase().includes(q) || cat.includes(q)
    })
  }, [galleryImages, search, galleryCategories])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const openAdd = () => {
    setEditingId(null)
    setForm({ ...emptyForm, categoryId: galleryCategories[0]?.id ?? '' })
    setFormOpen(true)
  }

  const openEdit = (image: GalleryImage) => {
    setEditingId(image.id)
    setForm({
      src: image.src,
      alt: image.alt,
      categoryId: image.categoryId || galleryCategories[0]?.id || '',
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
    const src = form.src.trim()
    if (!src || !form.categoryId) return

    const payload = {
      src,
      alt: form.alt.trim() || 'Kitchen gallery image',
      categoryId: form.categoryId,
    }

    if (editingId) {
      updateGalleryImage(editingId, payload)
    } else {
      addGalleryImage(payload)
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
          placeholder="Search images…"
          aria-label="Search images"
        />
        <button type="button" className="ap-btn ap-btn-primary" onClick={openAdd}>
          + Add new image
        </button>
      </div>

      <div className="ap-card">
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Category</th>
                <th>Alt text</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="ap-empty">
                    {search.trim()
                      ? 'No images match your search.'
                      : 'No images yet. Click “Add new image” to create one.'}
                  </td>
                </tr>
              ) : (
                pageItems.map((image) => (
                  <tr key={image.id}>
                    <td>
                      <div className="ap-thumb">
                        <img
                          src={image.src}
                          alt=""
                          onError={(e) => {
                            const img = e.currentTarget
                            if (img.dataset.fallback === '1') return
                            img.dataset.fallback = '1'
                            img.src = galleryFallbackSrc
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <strong>{image.alt || 'Untitled'}</strong>
                          <span>
                            {image.src.startsWith('data:') ? 'Uploaded file' : 'Remote image'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="ap-badge">{categoryName(image.categoryId)}</span>
                    </td>
                    <td>{image.alt || '—'}</td>
                    <td>
                      <div className="ap-actions">
                        <button
                          type="button"
                          className="ap-btn ap-btn-secondary ap-btn-sm"
                          onClick={() => openEdit(image)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ap-btn ap-btn-danger ap-btn-sm"
                          onClick={() => {
                            if (window.confirm(`Delete “${image.alt || 'this image'}”?`)) {
                              removeGalleryImage(image.id)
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
              <h3>{editingId ? 'Edit image' : 'Add new image'}</h3>
              <button type="button" className="ap-btn ap-btn-secondary ap-btn-sm" onClick={closeForm}>
                Close
              </button>
            </div>
            <form className="ap-modal-body ap-form" onSubmit={onSubmit}>
              <div className="ap-field">
                <label htmlFor="g-file">Upload image</label>
                <input
                  id="g-file"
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
                    aspectRatio: '1',
                    maxWidth: '10rem',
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
                <label htmlFor="g-category">Category</label>
                <select
                  id="g-category"
                  value={form.categoryId}
                  onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
                  required
                >
                  {galleryCategories.length === 0 ? (
                    <option value="">No categories — add one first</option>
                  ) : (
                    galleryCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="ap-field">
                <label htmlFor="g-alt">Alt text (optional)</label>
                <input
                  id="g-alt"
                  value={form.alt}
                  onChange={(e) => setForm((f) => ({ ...f, alt: e.target.value }))}
                  placeholder="Kitchen gallery image"
                />
              </div>

              <div className="ap-form-actions">
                <button
                  type="submit"
                  className="ap-btn ap-btn-primary"
                  disabled={!form.src.trim() || galleryCategories.length === 0}
                >
                  {editingId ? 'Update image' : 'Save image'}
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
