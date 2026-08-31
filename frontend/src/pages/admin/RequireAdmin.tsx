import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isAdminAuthenticated, verifyAdminSession } from '../../lib/auth'

export function RequireAdmin() {
  const location = useLocation()
  const [checking, setChecking] = useState(true)
  const [ok, setOk] = useState(isAdminAuthenticated())

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const user = await verifyAdminSession()
      if (cancelled) return
      setOk(Boolean(user))
      setChecking(false)
    })()
    return () => {
      cancelled = true
    }
  }, [location.pathname])

  if (checking) {
    return (
      <div className="ap-login">
        <div className="ap-login-card">
          <p style={{ margin: 0, textAlign: 'center', color: 'var(--muted)' }}>Checking session…</p>
        </div>
      </div>
    )
  }

  if (!ok) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
