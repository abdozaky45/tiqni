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
import type { LocalizedString, Testimonial } from '@tiqni/types'

interface FormState {
  clientName: LocalizedString
  clientTitle: LocalizedString
  content: LocalizedString
  avatar: string
  rating: number
  isVisible: boolean
  order: number
}

const EMPTY: FormState = {
  clientName: { ar: '', en: '' },
  clientTitle: { ar: '', en: '' },
  content: { ar: '', en: '' },
  avatar: '',
  rating: 5,
  isVisible: true,
  order: 0,
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<Testimonial[]>('/admin/testimonials')
    setItems(data)
  }

  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY)
    setOpen(true)
  }

  const openEdit = (t: Testimonial) => {
    setEditingId(t._id)
    setForm({
      clientName: toLocalized(t.clientName),
      clientTitle: toLocalized(t.clientTitle),
      content: toLocalized(t.content),
      avatar: t.avatar || '',
      rating: t.rating,
      isVisible: t.isVisible,
      order: t.order,
    })
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    const payload = {
      clientName: form.clientName,
      clientTitle: form.clientTitle.ar || form.clientTitle.en ? form.clientTitle : undefined,
      content: form.content,
      avatar: form.avatar || undefined,
      rating: Number(form.rating),
      isVisible: form.isVisible,
      order: Number(form.order) || 0,
    }
    try {
      if (editingId) {
        await adminApi.patch(`/admin/testimonials/${editingId}`, payload)
      } else {
        await adminApi.post('/admin/testimonials', payload)
      }
      setOpen(false)
      await load()
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id: string) => {
    if (!confirm('متأكد من حذف الشهادة؟')) return
    await adminApi.delete(`/admin/testimonials/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">الشهادات</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="ms-2 h-4 w-4" /> شهادة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل شهادة' : 'شهادة جديدة'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <LocalizedInput
                label="اسم العميل"
                value={form.clientName}
                onChange={(v) => setForm({ ...form, clientName: v })}
              />
              <LocalizedInput
                label="المسمى الوظيفي (اختياري)"
                value={form.clientTitle}
                onChange={(v) => setForm({ ...form, clientTitle: v })}
              />
              <LocalizedInput
                label="الشهادة"
                multiline
                rows={3}
                value={form.content}
                onChange={(v) => setForm({ ...form, content: v })}
              />
              <div className="space-y-2">
                <Label>الصورة الشخصية (اختياري)</Label>
                <ImageUpload value={form.avatar} onChange={(url) => setForm({ ...form, avatar: url })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>التقييم (1-5)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>الترتيب</Label>
                  <Input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                />
                ظاهر للزوار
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
              <th className="p-3 text-start">العميل</th>
              <th className="p-3 text-start">التقييم</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((t) => (
              <tr key={t._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">
                  <div className="font-medium">{pick(t.clientName, 'ar')}</div>
                  {t.clientTitle && (
                    <div className="text-xs text-muted-foreground">{pick(t.clientTitle, 'ar')}</div>
                  )}
                </td>
                <td className="p-3">{t.rating} / 5</td>
                <td className="p-3">{t.isVisible ? 'نعم' : 'لا'}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(t)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(t._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="p-6 text-center text-muted-foreground">
                  لا توجد شهادات بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
