'use client'
import { useEffect, useState } from 'react'
import { FolderGit2, FileText, Star, Inbox, BellRing } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import type { Project, Post, Testimonial, Contact } from '@tiqni/types'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    projects: 0,
    posts: 0,
    testimonials: 0,
    contacts: 0,
    newContacts: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      adminApi.get<Project[]>('/admin/projects'),
      adminApi.get<Post[]>('/admin/posts'),
      adminApi.get<Testimonial[]>('/admin/testimonials'),
      adminApi.get<Contact[]>('/admin/contacts'),
    ])
      .then(([projects, posts, testimonials, contacts]) => {
        setStats({
          projects: projects.data.length,
          posts: posts.data.length,
          testimonials: testimonials.data.length,
          contacts: contacts.data.length,
          newContacts: contacts.data.filter((c) => c.status === 'new').length,
        })
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  const cards = [
    { title: 'المشاريع', value: stats.projects, icon: FolderGit2, highlight: false },
    { title: 'المقالات', value: stats.posts, icon: FileText, highlight: false },
    { title: 'الشهادات', value: stats.testimonials, icon: Star, highlight: false },
    { title: 'إجمالي الطلبات', value: stats.contacts, icon: Inbox, highlight: false },
    { title: 'طلبات جديدة', value: stats.newContacts, icon: BellRing, highlight: true },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">نظرة عامة</h1>
        <p className="mt-1 text-sm text-muted-foreground">ملخّص سريع لمحتوى الموقع والطلبات.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className={cn(
              'flex items-center justify-between rounded-2xl border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elevated',
              c.highlight && 'border-primary/30 bg-accent/40',
            )}
          >
            <div>
              <div className="text-sm text-muted-foreground">{c.title}</div>
              <div className="mt-2 text-3xl font-bold tabular-nums">
                {loading ? <Skeleton className="h-9 w-12" /> : c.value}
              </div>
            </div>
            <div
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-xl',
                c.highlight ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary',
              )}
            >
              <c.icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
