import { useEffect, useRef, useState, type FormEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { changeAdminPassword, logoutAdmin } from '../../lib/auth'
import { site } from '../../data/content'

const topLinks = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/live', label: 'Live Stream' },
  { to: '/admin/about', label: 'About' },
  { to: '/admin/contacts', label: 'Contacts' },
]

const videoSubLinks = [
  { to: '/admin/videos', label: 'All Videos' },
  { to: '/admin/categories', label: 'Categories' },
]

const gallerySubLinks = [
  { to: '/admin/gallery', label: 'All Images' },
  { to: '/admin/gallery-categories', label: 'Categories' },
]

const momentsSubLinks = [
  { to: '/admin/moments', label: 'All Moments' },
  { to: '/admin/moment-categories', label: 'Categories' },
]

const titles: Record<string, string> = {
  '/admin': 'Dashboard',
  '/admin/live': 'Live Stream',
  '/admin/about': 'About Page',
  '/admin/contacts': 'Contact Submissions',
  '/admin/videos': 'All Videos',
  '/admin/categories': 'Video Categories',
  '/admin/gallery': 'All Images',
  '/admin/gallery-categories': 'Gallery Categories',
  '/admin/moments': 'All Moments',
  '/admin/moment-categories': 'Moment Categories',
}

export function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const menuRef = useRef<HTMLDivElement>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  const videosSectionActive =
    location.pathname === '/admin/videos' || location.pathname === '/admin/categories'
  const gallerySectionActive =
    location.pathname === '/admin/gallery' || location.pathname === '/admin/gallery-categories'
  const momentsSectionActive =
    location.pathname === '/admin/moments' || location.pathname === '/admin/moment-categories'

  const [videosOpen, setVideosOpen] = useState(videosSectionActive)
  const [galleryOpen, setGalleryOpen] = useState(gallerySectionActive)
  const [momentsOpen, setMomentsOpen] = useState(momentsSectionActive)

  const onLogout = async () => {
    await logoutAdmin()
    navigate('/admin/login', { replace: true })
  }

  const closeSidebar = () => setSidebarOpen(false)
  const pageTitle = titles[location.pathname] ?? 'Admin'

  useEffect(() => {
    if (videosSectionActive) setVideosOpen(true)
  }, [videosSectionActive])

  useEffect(() => {
    if (gallerySectionActive) setGalleryOpen(true)
  }, [gallerySectionActive])

  useEffect(() => {
    if (momentsSectionActive) setMomentsOpen(true)
  }, [momentsSectionActive])

  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const openChangePassword = () => {
    setMenuOpen(false)
    setPasswordOpen(true)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setPasswordError('')
    setPasswordSuccess(false)
  }

  const closePasswordModal = () => {
    setPasswordOpen(false)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setPasswordError('')
    setPasswordSuccess(false)
  }

  const onChangePassword = async (e: FormEvent) => {
    e.preventDefault()
    setPasswordError('')
    setPasswordSuccess(false)

    const result = await changeAdminPassword(currentPassword, newPassword, confirmPassword)
    if (!result.ok) {
      setPasswordError(result.message)
      if (result.code === 'unauthorized') {
        await logoutAdmin()
        navigate('/admin/login', { replace: true })
      }
      return
    }

    setPasswordSuccess(true)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    window.setTimeout(() => closePasswordModal(), 1200)
  }

  return (
    <div className="ap-shell">
      {sidebarOpen ? (
        <button type="button" aria-label="Close menu" className="ap-overlay" onClick={closeSidebar} />
      ) : null}

      <aside className={['ap-sidebar', sidebarOpen ? 'ap-sidebar-open' : ''].filter(Boolean).join(' ')}>
        <div className="ap-sidebar-brand">
          <span className="ap-sidebar-brand-mark">JK</span>
          <div>
            <strong>{site.chefName}</strong>
            <span>Admin Panel</span>
          </div>
        </div>

        <nav className="ap-nav" aria-label="Admin">
          {topLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={closeSidebar}
              className={({ isActive }) => (isActive ? 'ap-active' : undefined)}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="ap-nav-group">
            <button
              type="button"
              className={['ap-nav-parent', videosSectionActive ? 'ap-nav-parent-active' : ''].join(' ')}
              aria-expanded={videosOpen}
              onClick={() => setVideosOpen((open) => !open)}
            >
              <span>Videos</span>
              <span className={['ap-nav-caret', videosOpen ? 'ap-nav-caret-open' : ''].join(' ')} aria-hidden>
                ▾
              </span>
            </button>
            {videosOpen ? (
              <div className="ap-nav-sub">
                {videoSubLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeSidebar}
                    className={({ isActive }) => (isActive ? 'ap-active' : undefined)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            ) : null}
          </div>

          <div className="ap-nav-group">
            <button
              type="button"
              className={['ap-nav-parent', gallerySectionActive ? 'ap-nav-parent-active' : ''].join(' ')}
              aria-expanded={galleryOpen}
              onClick={() => setGalleryOpen((open) => !open)}
            >
              <span>Gallery</span>
              <span className={['ap-nav-caret', galleryOpen ? 'ap-nav-caret-open' : ''].join(' ')} aria-hidden>
                ▾
              </span>
            </button>
            {galleryOpen ? (
              <div className="ap-nav-sub">
                {gallerySubLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeSidebar}
                    className={({ isActive }) => (isActive ? 'ap-active' : undefined)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            ) : null}
          </div>

          <div className="ap-nav-group">
            <button
              type="button"
              className={['ap-nav-parent', momentsSectionActive ? 'ap-nav-parent-active' : ''].join(' ')}
              aria-expanded={momentsOpen}
              onClick={() => setMomentsOpen((open) => !open)}
            >
              <span>Kitchen Moments</span>
              <span className={['ap-nav-caret', momentsOpen ? 'ap-nav-caret-open' : ''].join(' ')} aria-hidden>
                ▾
              </span>
            </button>
            {momentsOpen ? (
              <div className="ap-nav-sub">
                {momentsSubLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeSidebar}
                    className={({ isActive }) => (isActive ? 'ap-active' : undefined)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="ap-sidebar-foot">
          <a href="/">View website</a>
          <button type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      <div className="ap-main">
        <header className="ap-header">
          <div className="ap-header-left">
            <button
              type="button"
              aria-label="Open menu"
              className="ap-menu-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ display: 'block', width: 16, height: 2, background: 'currentColor' }} />
                <span style={{ display: 'block', width: 16, height: 2, background: 'currentColor' }} />
                <span style={{ display: 'block', width: 16, height: 2, background: 'currentColor' }} />
              </span>
            </button>
            <h1>{pageTitle}</h1>
          </div>

          <div className="ap-user" ref={menuRef}>
            <button
              type="button"
              className="ap-avatar"
              aria-label="Admin menu"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="ap-avatar-mark">A</span>
            </button>

            {menuOpen ? (
              <div className="ap-user-menu" role="menu">
                <p className="ap-user-menu-label">Admin</p>
                <button type="button" role="menuitem" onClick={openChangePassword}>
                  Change Password
                </button>
                <button type="button" role="menuitem" className="ap-user-menu-danger" onClick={onLogout}>
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </header>

        <main className="ap-content">
          <Outlet />
        </main>
      </div>

      {passwordOpen ? (
        <div
          className="ap-modal-backdrop"
          onClick={closePasswordModal}
          onKeyDown={(e) => e.key === 'Escape' && closePasswordModal()}
          role="presentation"
        >
          <div
            className="ap-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="change-password-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ap-modal-head">
              <h3 id="change-password-title">Change Password</h3>
              <button
                type="button"
                className="ap-btn ap-btn-secondary ap-btn-sm"
                onClick={closePasswordModal}
              >
                Close
              </button>
            </div>
            <form className="ap-modal-body ap-form" onSubmit={onChangePassword}>
              <div className="ap-field">
                <label htmlFor="current-password">Current password</label>
                <input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
              <div className="ap-field">
                <label htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />
              </div>
              <div className="ap-field">
                <label htmlFor="confirm-password">Confirm new password</label>
                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />
              </div>

              {passwordError ? <p className="ap-error">{passwordError}</p> : null}
              {passwordSuccess ? <p className="ap-toast">Password updated</p> : null}

              <div className="ap-form-actions ap-form-actions-end">
                <button type="button" className="ap-btn ap-btn-secondary" onClick={closePasswordModal}>
                  Cancel
                </button>
                <button type="submit" className="ap-btn ap-btn-primary">
                  Update password
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
