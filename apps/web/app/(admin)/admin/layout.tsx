'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  Star,
  Inbox,
  LogOut,
  Settings as SettingsIcon,
  HelpCircle,
  Users,
  Building2,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import { useAdminStore } from '@/lib/admin-store'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/theme-toggle'

const NAV = [
  { href: '/admin', label: 'لوحة التحكم', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'المشاريع', icon: FolderGit2 },
  { href: '/admin/posts', label: 'المقالات', icon: FileText },
  { href: '/admin/testimonials', label: 'الشهادات', icon: Star },
  { href: '/admin/team', label: 'الفريق', icon: Users },
  { href: '/admin/client-logos', label: 'شعارات العملاء', icon: Building2 },
  { href: '/admin/faqs', label: 'الأسئلة الشائعة', icon: HelpCircle },
  { href: '/admin/contacts', label: 'الطلبات', icon: Inbox },
  { href: '/admin/subscribers', label: 'المشتركون', icon: Mail },
  { href: '/admin/settings', label: 'الإعدادات', icon: SettingsIcon },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { token, email, loadFromStorage, clear } = useAdminStore()
  const [ready, setReady] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    loadFromStorage()
    setReady(true)
  }, [loadFromStorage])

  useEffect(() => {
    if (!ready) return
    if (pathname === '/admin/login') return
    if (!token) router.replace('/admin/login')
  }, [ready, token, pathname, router])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  if (pathname === '/admin/login') return <>{children}</>

  if (!ready || !token) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        جاري التحقق...
      </div>
    )
  }

  const NavLinks = () => (
    <nav className="flex flex-col gap-1 px-3">
      {NAV.map((item) => {
        const active = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-primary text-primary-foreground shadow-soft'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
            )}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )

  const SidebarHeader = () => (
    <div className="px-6 py-5">
      <Link href="/admin" className="text-xl font-bold text-foreground">
        تقني
      </Link>
      <p className="mt-0.5 text-xs text-muted-foreground">لوحة التحكم</p>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-l bg-card md:flex md:flex-col">
        <SidebarHeader />
        <div className="flex-1 overflow-y-auto pb-6">
          <NavLinks />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 end-0 flex w-72 max-w-[80%] flex-col border-s bg-card shadow-lifted">
            <div className="flex items-center justify-between pe-3">
              <SidebarHeader />
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="إغلاق"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pb-6">
              <NavLinks />
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b bg-card/80 px-4 backdrop-blur-xl md:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="القائمة"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-secondary md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="truncate text-sm text-muted-foreground">{email}</div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => {
                clear()
                router.push('/admin/login')
              }}
              className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">خروج</span>
            </button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
