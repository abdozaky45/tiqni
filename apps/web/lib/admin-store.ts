import { create } from 'zustand'

interface AdminState {
  token: string | null
  email: string | null
  setAuth: (token: string, email: string) => void
  clear: () => void
  loadFromStorage: () => void
}

const TOKEN_KEY = 'tiqni_admin_token'
const EMAIL_KEY = 'tiqni_admin_email'

export const useAdminStore = create<AdminState>((set) => ({
  token: null,
  email: null,
  setAuth: (token, email) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(TOKEN_KEY, token)
      window.localStorage.setItem(EMAIL_KEY, email)
    }
    set({ token, email })
  },
  clear: () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(TOKEN_KEY)
      window.localStorage.removeItem(EMAIL_KEY)
    }
    set({ token: null, email: null })
  },
  loadFromStorage: () => {
    if (typeof window === 'undefined') return
    const token = window.localStorage.getItem(TOKEN_KEY)
    const email = window.localStorage.getItem(EMAIL_KEY)
    set({ token, email })
  },
}))
