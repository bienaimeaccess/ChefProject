import { useMemo, useState } from 'react'
import { useSiteContent } from '../../context/ContentContext'
import type { ContactSubmission } from '../../lib/adminStore'

const PAGE_SIZE = 8

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString()
  } catch {
    return iso
  }
}

export function AdminContactsPage() {
  const { contactSubmissions, markContactRead, removeContactSubmission } = useSiteContent()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<ContactSubmission | null>(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return contactSubmissions
    return contactSubmissions.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q),
    )
  }, [contactSubmissions, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const unreadCount = contactSubmissions.filter((item) => !item.read).length

  const openMessage = (item: ContactSubmission) => {
    setSelected(item)
    if (!item.read) markContactRead(item.id)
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
          placeholder="Search submissions…"
          aria-label="Search submissions"
        />
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--muted)' }}>
          {unreadCount > 0 ? `${unreadCount} unread` : 'All read'}
        </p>
      </div>

      <div className="ap-card">
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="ap-empty">
                    {search.trim()
                      ? 'No submissions match your search.'
                      : 'No contact submissions yet.'}
                  </td>
                </tr>
              ) : (
                pageItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className={item.read ? 'ap-badge ap-badge-off' : 'ap-badge ap-badge-live'}>
                        {item.read ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>
                      <a href={`mailto:${item.email}`} style={{ color: 'inherit' }}>
                        {item.email}
                      </a>
                    </td>
                    <td>
                      <span style={{ display: 'block', maxWidth: '16rem' }} className="line-clamp-1">
                        {item.message}
                      </span>
                    </td>
                    <td>{formatDate(item.createdAt)}</td>
                    <td>
                      <div className="ap-actions">
                        <button
                          type="button"
                          className="ap-btn ap-btn-secondary ap-btn-sm"
                          onClick={() => openMessage(item)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="ap-btn ap-btn-danger ap-btn-sm"
                          onClick={() => {
                            if (window.confirm(`Delete message from “${item.name}”?`)) {
                              removeContactSubmission(item.id)
                              if (selected?.id === item.id) setSelected(null)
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

      {selected ? (
        <div
          className="ap-modal-backdrop"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === 'Escape' && setSelected(null)}
          role="presentation"
        >
          <div
            className="ap-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ap-modal-head">
              <h3>Contact message</h3>
              <button
                type="button"
                className="ap-btn ap-btn-secondary ap-btn-sm"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
            <div className="ap-modal-body space-y-3">
              <p style={{ margin: 0 }}>
                <strong>{selected.name}</strong>
              </p>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>
                <a href={`mailto:${selected.email}`}>{selected.email}</a>
                {' · '}
                {formatDate(selected.createdAt)}
              </p>
              <p style={{ margin: '0.75rem 0 0', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                {selected.message}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
