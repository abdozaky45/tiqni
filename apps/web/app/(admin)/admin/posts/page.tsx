'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ImageUpload } from '@/components/admin/image-upload'
import { LocalizedInput } from '@/components/admin/localized-input'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { toLocalized, pick } from '@/lib/i18n-pick'
import type { LocalizedString, Post } from '@tiqni/types'

interface FormState {
  title: LocalizedString
  slug: string
  excerpt: LocalizedString
  content: LocalizedString
  coverImage: string
  tags: string
  isPublished: boolean
}

const EMPTY: FormState = {
  title: { ar: '', en: '' },
  slug: '',
  excerpt: { ar: '', en: '' },
  content: { ar: '', en: '' },
  coverImage: '',
  tags: '',
  isPublished: false,
}

export default function AdminPostsPage() {
  const [items, setItems] = useState<Post[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<Post[]>('/admin/posts')
    setItems(data)
  }

  useEffect(() => {
    load()
  }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY)
    setOpen(true)
  }

  const openEdit = (p: Post) => {
    setEditingId(p._id)
    setForm({
      title: toLocalized(p.title),
      slug: p.slug,
      excerpt: toLocalized(p.excerpt),
      content: toLocalized(p.content),
      coverImage: p.coverImage,
      tags: p.tags.join(', '),
      isPublished: p.isPublished,
    })
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    const payload = {
      title: form.title,
      slug: form.slug || undefined,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      isPublished: form.isPublished,
    }
    try {
      if (editingId) {
        await adminApi.patch(`/admin/posts/${editingId}`, payload)
      } else {
        await adminApi.post('/admin/posts', payload)
      }
      setOpen(false)
      await load()
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id: string) => {
    if (!confirm('متأكد من حذف المقال؟')) return
    await adminApi.delete(`/admin/posts/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">المقالات</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="ms-2 h-4 w-4" /> مقال جديد
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل مقال' : 'مقال جديد'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <LocalizedInput
                label="العنوان"
                value={form.title}
                onChange={(v) => setForm({ ...form, title: v })}
              />
              <div className="space-y-2">
                <Label>الرابط (slug — اختياري، إنجليزي)</Label>
                <Input
                  dir="ltr"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                />
              </div>
              <LocalizedInput
                label="الملخص"
                multiline
                rows={2}
                value={form.excerpt}
                onChange={(v) => setForm({ ...form, excerpt: v })}
              />
              <LocalizedInput
                label="المحتوى (HTML)"
                multiline
                rows={8}
                value={form.content}
                onChange={(v) => setForm({ ...form, content: v })}
              />
              <div className="space-y-2">
                <Label>صورة الغلاف</Label>
                <ImageUpload
                  value={form.coverImage}
                  onChange={(url) => setForm({ ...form, coverImage: url })}
                />
                <Input
                  placeholder="أو الصق رابط صورة"
                  value={form.coverImage}
                  onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>الوسوم (مفصولة بفاصلة)</Label>
                <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                />
                منشور
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                إلغاء
              </Button>
              <Button onClick={save} disabled={saving}>
                {saving ? 'جاري الحفظ...' : 'حفظ'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-secondary/60 text-muted-foreground">
            <tr>
              <th className="p-3 text-start">العنوان</th>
              <th className="p-3 text-start">الرابط</th>
              <th className="p-3 text-start">منشور</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">{pick(p.title, 'ar')}</td>
                <td className="p-3 text-muted-foreground">{p.slug}</td>
                <td className="p-3">{p.isPublished ? 'نعم' : 'لا'}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(p._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-muted-foreground">
                  لا توجد مقالات بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
