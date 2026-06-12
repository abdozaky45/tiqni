'use client'
import { useEffect, useMemo, useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { Contact, ContactStatus } from '@tiqni/types'

const STATUS_LABELS: Record<ContactStatus, string> = {
  new: 'جديد',
  in_review: 'قيد المراجعة',
  done: 'منتهي',
}

const COLUMNS: ContactStatus[] = ['new', 'in_review', 'done']

/** Short acquisition label: campaign → source → referrer host → direct. */
function sourceLabel(c: Contact): string {
  if (c.utmCampaign) return c.utmCampaign
  if (c.utmSource) return c.utmSource
  if (c.referrer) {
    try {
      return new URL(c.referrer).hostname.replace(/^www\./, '')
    } catch {
      return c.referrer
    }
  }
  return 'مباشر'
}

export default function AdminContactsPage() {
  const [items, setItems] = useState<Contact[]>([])
  const [view, setView] = useState<'list' | 'kanban'>('kanban')
  const [editing, setEditing] = useState<Contact | null>(null)
  const [notes, setNotes] = useState('')
  const [tagsText, setTagsText] = useState('')
  const [followUpAt, setFollowUpAt] = useState('')

  const load = async () => {
    const { data } = await adminApi.get<Contact[]>('/admin/contacts')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const byStatus = useMemo(() => {
    const map: Record<ContactStatus, Contact[]> = { new: [], in_review: [], done: [] }
    items.forEach((c) => map[c.status].push(c))
    return map
  }, [items])

  const updateStatus = async (id: string, status: ContactStatus) => {
    await adminApi.patch(`/admin/contacts/${id}/status`, { status })
    setItems((prev) => prev.map((c) => (c._id === id ? { ...c, status } : c)))
  }

  const openEdit = (c: Contact) => {
    setEditing(c)
    setNotes(c.notes || '')
    setTagsText((c.tags || []).join(', '))
    setFollowUpAt(c.followUpAt ? c.followUpAt.slice(0, 10) : '')
  }

  const saveEdit = async () => {
    if (!editing) return
    const payload = {
      notes,
      tags: tagsText.split(',').map((t) => t.trim()).filter(Boolean),
      followUpAt: followUpAt ? new Date(followUpAt).toISOString() : undefined,
    }
    await adminApi.patch(`/admin/contacts/${editing._id}`, payload)
    setEditing(null)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">الطلبات</h1>
        <div className="flex gap-2">
          <Button
            variant={view === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('list')}
          >
            <List className="ms-2 h-4 w-4" /> قائمة
          </Button>
          <Button
            variant={view === 'kanban' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setView('kanban')}
          >
            <LayoutGrid className="ms-2 h-4 w-4" /> Kanban
          </Button>
        </div>
      </div>

      {view === 'kanban' ? (
        <div className="grid gap-4 lg:grid-cols-3">
          {COLUMNS.map((status) => (
            <div key={status} className="rounded-xl border bg-card">
              <div className="border-b p-3 font-semibold">
                {STATUS_LABELS[status]}{' '}
                <span className="text-sm text-muted-foreground">({byStatus[status].length})</span>
              </div>
              <div className="space-y-2 p-3">
                {byStatus[status].map((c) => (
                  <div
                    key={c._id}
                    className="cursor-pointer rounded-lg border bg-background p-3 transition hover:border-primary"
                    onClick={() => openEdit(c)}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{c.name}</p>
                      <span className="text-xs text-muted-foreground">
                        {new Date(c.createdAt).toLocaleDateString('ar')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground" dir="ltr">{c.email}</p>
                    <p className="mt-1 text-xs">
                      <span className="rounded bg-secondary px-1.5 py-0.5 text-muted-foreground" dir="auto">
                        {sourceLabel(c)}
                      </span>
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                      {c.message}
                    </p>
                    {c.tags && c.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {c.tags.map((t) => (
                          <span key={t} className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 flex gap-1">
                      {COLUMNS.filter((s) => s !== status).map((s) => (
                        <button
                          key={s}
                          onClick={(e) => {
                            e.stopPropagation()
                            updateStatus(c._id, s)
                          }}
                          className="rounded border px-2 py-0.5 text-xs hover:bg-secondary"
                        >
                          → {STATUS_LABELS[s]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {byStatus[status].length === 0 && (
                  <p className="py-6 text-center text-xs text-muted-foreground">لا توجد</p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="border-b bg-secondary/60 text-muted-foreground">
              <tr>
                <th className="p-3 text-start">الاسم</th>
                <th className="p-3 text-start">التواصل</th>
                <th className="p-3 text-start">الخدمة</th>
                <th className="p-3 text-start">الرسالة</th>
                <th className="p-3 text-start">المصدر</th>
                <th className="p-3 text-start">Tags</th>
                <th className="p-3 text-start">الحالة</th>
                <th className="p-3 text-start">التاريخ</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c._id} className="border-b align-top last:border-0">
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3">
                    <div className="text-xs" dir="ltr">{c.email}</div>
                    {c.phone && <div className="text-xs text-muted-foreground" dir="ltr">{c.phone}</div>}
                  </td>
                  <td className="p-3">{c.serviceType}</td>
                  <td className="p-3 max-w-xs whitespace-pre-wrap text-xs text-muted-foreground">
                    {c.message}
                  </td>
                  <td className="p-3">
                    <span className="rounded bg-secondary px-1.5 py-0.5 text-xs text-muted-foreground" dir="auto">
                      {sourceLabel(c)}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1">
                      {(c.tags || []).map((t) => (
                        <span key={t} className="rounded bg-primary/10 px-2 py-0.5 text-xs text-primary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3">
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c._id, e.target.value as ContactStatus)}
                      className="rounded-lg border border-input bg-background px-2.5 py-1.5 text-xs shadow-soft transition-colors hover:border-ring/50 focus:border-ring focus:outline-none focus:ring-4 focus:ring-ring/15"
                    >
                      {COLUMNS.map((s) => (
                        <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 text-xs text-muted-foreground">
                    {new Date(c.createdAt).toLocaleDateString('ar')}
                  </td>
                  <td className="p-3">
                    <Button size="sm" variant="outline" onClick={() => openEdit(c)}>تفاصيل</Button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={9} className="p-6 text-center text-muted-foreground">لا توجد طلبات بعد</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing?.name}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="space-y-4">
              <div className="rounded-lg border bg-secondary/30 p-3 text-sm">
                <div dir="ltr">{editing.email}</div>
                {editing.phone && <div dir="ltr">{editing.phone}</div>}
                <div className="text-xs text-muted-foreground mt-1">
                  {editing.serviceType} · {new Date(editing.createdAt).toLocaleString('ar')}
                </div>
                <div className="mt-2 border-t pt-2 text-xs text-muted-foreground">
                  <div>المصدر: <span dir="auto">{sourceLabel(editing)}</span></div>
                  {editing.utmMedium && <div dir="ltr">utm_medium: {editing.utmMedium}</div>}
                  {editing.landingPage && (
                    <div dir="ltr" className="break-all">صفحة الهبوط: {editing.landingPage}</div>
                  )}
                  {editing.referrer && (
                    <div dir="ltr" className="break-all">referrer: {editing.referrer}</div>
                  )}
                </div>
              </div>

              <div className="rounded-lg border p-3 text-sm whitespace-pre-wrap">
                {editing.message}
              </div>

              <div className="space-y-2">
                <Label>ملاحظات داخلية</Label>
                <Textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مكالمة في 10/5، طلب عرض سعر..."
                />
              </div>

              <div className="space-y-2">
                <Label>Tags (مفصولة بفاصلة)</Label>
                <Input
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="مهم، عميل سابق، عاجل"
                />
              </div>

              <div className="space-y-2">
                <Label>تاريخ المتابعة</Label>
                <Input
                  type="date"
                  value={followUpAt}
                  onChange={(e) => setFollowUpAt(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditing(null)}>إلغاء</Button>
                <Button onClick={saveEdit}>حفظ</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
