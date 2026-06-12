'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { adminApi } from '@/lib/api'
import { useAdminStore } from '@/lib/admin-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { AuthResponse } from '@tiqni/types'

export default function AdminLoginPage() {
  const router = useRouter()
  const setAuth = useAdminStore((s) => s.setAuth)
  const [email, setEmail] = useState('admin@tiqni.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const { data } = await adminApi.post<AuthResponse>('/auth/login', { email, password })
      setAuth(data.accessToken, data.email)
      router.push('/admin')
    } catch {
      setError('بيانات الدخول غير صحيحة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-secondary/40 px-4">
      <div className="brand-glow absolute inset-x-0 top-0 h-1/2" aria-hidden />
      <form
        onSubmit={onSubmit}
        className="relative w-full max-w-sm space-y-5 rounded-2xl border bg-card p-8 shadow-lifted"
      >
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground shadow-primary-glow">
            ت
          </div>
          <h1 className="mt-4 text-2xl font-bold">لوحة تحكم تقني</h1>
          <p className="mt-1 text-sm text-muted-foreground">سجّل الدخول للمتابعة</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">البريد الإلكتروني</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">كلمة المرور</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'جاري الدخول...' : 'دخول'}
        </Button>
      </form>
    </div>
  )
}
