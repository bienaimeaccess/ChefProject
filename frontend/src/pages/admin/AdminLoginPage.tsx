import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ApiError } from '../../lib/api'
import { isAdminAuthenticated, loginAdmin } from '../../lib/auth'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await loginAdmin(username, password)
      navigate('/admin', { replace: true })
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message || 'Invalid username or password.')
      } else {
        setError('Cannot reach server. Is the API running?')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ap-login">
      <div className="ap-login-card">
        <h1>Admin Login</h1>
        <p>Sign in with your database account (JWT protected).</p>

        <form className="ap-form" style={{ marginTop: '1.5rem' }} onSubmit={onSubmit}>
          <div className="ap-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          <div className="ap-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
            />
          </div>

          {error ? <p className="ap-error">{error}</p> : null}

          <button
            type="submit"
            className="ap-btn ap-btn-primary"
            style={{ width: '100%' }}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.85rem' }}>
          <Link to="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  )
}
