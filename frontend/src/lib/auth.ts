import {
  apiFetch,
  clearAuthSession,
  getAccessToken,
  getStoredUser,
  hasStoredToken,
  setAuthSession,
  type AdminUser,
  type LoginResponse,
} from './api'

export type ChangePasswordResult =
  | { ok: true }
  | { ok: false; code: 'wrong_current' | 'weak' | 'mismatch' | 'unauthorized' | 'error'; message: string }

export function isAdminAuthenticated(): boolean {
  return hasStoredToken()
}

export function getAdminUser(): AdminUser | null {
  return getStoredUser()
}

export async function loginAdmin(username: string, password: string): Promise<LoginResponse> {
  const data = await apiFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username: username.trim(), password }),
  })

  setAuthSession(data.access_token, data.user)
  return data
}

export async function logoutAdmin(): Promise<void> {
  try {
    if (getAccessToken()) {
      await apiFetch('/auth/logout', { method: 'POST' }, true)
    }
  } catch {
    /* still clear local session */
  } finally {
    clearAuthSession()
  }
}

/** Verify JWT with backend; clears session if invalid */
export async function verifyAdminSession(): Promise<AdminUser | null> {
  if (!hasStoredToken()) return null
  try {
    const data = await apiFetch<{ user: AdminUser }>('/auth/me', { method: 'GET' }, true)
    setAuthSession(getAccessToken()!, data.user)
    return data.user
  } catch {
    clearAuthSession()
    return null
  }
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string,
): Promise<ChangePasswordResult> {
  if (newPassword.length < 6) {
    return { ok: false, code: 'weak', message: 'New password must be at least 6 characters.' }
  }
  if (newPassword !== confirmPassword) {
    return {
      ok: false,
      code: 'mismatch',
      message: 'New password and confirm password do not match.',
    }
  }

  try {
    await apiFetch(
      '/auth/change-password',
      {
        method: 'POST',
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
          new_password_confirmation: confirmPassword,
        }),
      },
      true,
    )
    return { ok: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Could not change password.'
    if (message.toLowerCase().includes('current password')) {
      return { ok: false, code: 'wrong_current', message: 'Current password is incorrect.' }
    }
    if (message.toLowerCase().includes('unauthorized') || message.toLowerCase().includes('unauthenticated')) {
      return { ok: false, code: 'unauthorized', message }
    }
    return { ok: false, code: 'error', message }
  }
}
