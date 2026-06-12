import axios from 'axios'

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export const api = axios.create({
  baseURL: API_URL,
})

export const adminApi = axios.create({
  baseURL: API_URL,
})

if (typeof window !== 'undefined') {
  adminApi.interceptors.request.use((config) => {
    const token = window.localStorage.getItem('tiqni_admin_token')
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  adminApi.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err?.response?.status === 401) {
        window.localStorage.removeItem('tiqni_admin_token')
        if (!window.location.pathname.startsWith('/admin/login')) {
          window.location.href = '/admin/login'
        }
      }
      return Promise.reject(err)
    },
  )
}
