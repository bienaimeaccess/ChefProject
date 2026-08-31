import { useMemo, useState, type FormEvent } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import type { KitchenMomentCategory } from '../../data/content'

const PAGE_SIZE = 8

export function AdminMomentCategoriesPage() {
  const {
    momentCategories,
    kitchenMoments,
    addMomentCategory,
    updateMomentCategory,
    removeMomentCategory,
  } = useSiteContent()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [formOpen, setFormOpen] = useState(false)
  const [name, setName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    for (const moment of kitchenMoments) {
      map.set(moment.categoryId, (map.get(moment.categoryId) ?? 0) + 1)
    }
    return map
  }, [kitchenMoments])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return momentCategories
    return momentCategories.filter((c) => c.name.toLowerCase().includes(q))
  }, [momentCategories, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const openAdd = () => {
    setEditingId(null)
    setName('')
    setFormOpen(true)
  }

  const openEdit = (category: KitchenMomentCategory) => {
    setEditingId(category.id)
    setName(category.name)
    setFormOpen(true)
  }

  const closeForm = () => {
    setFormOpen(false)
    setEditingId(null)
    setName('')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return

    if (editingId) {
      updateMomentCategory(editingId, { name: trimmed })
    } else {
      addMomentCategory({ name: trimmed })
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
          placeholder="Search categories…"
          aria-label="Search moment categories"
        />
        <button type="button" className="ap-btn ap-btn-primary" onClick={openAdd}>
          + Add category
        </button>
      </div>

      <div className="ap-card">
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Moments</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={3} className="ap-empty">
                    {search.trim()
                      ? 'No categories match your search.'
                      : 'No categories yet. Add your first one.'}
                  </td>
                </tr>
              ) : (
                pageItems.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <strong>{category.name}</strong>
                    </td>
                    <td>{counts.get(category.id) ?? 0}</td>
                    <td>
                      <div className="ap-actions">
                        <button
                          type="button"
                          className="ap-btn ap-btn-secondary ap-btn-sm"
                          onClick={() => openEdit(category)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ap-btn ap-btn-danger ap-btn-sm"
                          onClick={() => {
                            if (momentCategories.length <= 1) {
                              window.alert('At least one category is required.')
                              return
                            }
                            if (
                              window.confirm(
                                `Delete “${category.name}”? Moments in this category will move to another category.`,
                              )
                            ) {
                              removeMomentCategory(category.id)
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
              <h3>{editingId ? 'Edit category' : 'Add category'}</h3>
              <button type="button" className="ap-btn ap-btn-secondary ap-btn-sm" onClick={closeForm}>
                Close
              </button>
            </div>
            <form className="ap-modal-body ap-form" onSubmit={onSubmit}>
              <div className="ap-field">
                <label htmlFor="mcat-name">Category name</label>
                <input
                  id="mcat-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="ap-form-actions">
                <button type="submit" className="ap-btn ap-btn-primary">
                  {editingId ? 'Update category' : 'Save category'}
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
