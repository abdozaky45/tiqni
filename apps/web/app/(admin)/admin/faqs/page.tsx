'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { LocalizedInput } from '@/components/admin/localized-input'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { toLocalized, pick } from '@/lib/i18n-pick'
import type { Faq, LocalizedString } from '@tiqni/types'

interface FormState {
  question: LocalizedString
  answer: LocalizedString
  isVisible: boolean
  order: number
}

const EMPTY: FormState = {
  question: { ar: '', en: '' },
  answer: { ar: '', en: '' },
  isVisible: true,
  order: 0,
}

export default function AdminFaqsPage() {
  const [items, setItems] = useState<Faq[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<Faq[]>('/admin/faqs')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY)
    setOpen(true)
  }
  const openEdit = (q: Faq) => {
    setEditingId(q._id)
    setForm({
      question: toLocalized(q.question),
      answer: toLocalized(q.answer),
      isVisible: q.isVisible,
      order: q.order,
    })
    setOpen(true)
  }
  const save = async () => {
    setSaving(true)
    const payload = { ...form, order: Number(form.order) || 0 }
    try {
      if (editingId) await adminApi.patch(`/admin/faqs/${editingId}`, payload)
      else await adminApi.post('/admin/faqs', payload)
      setOpen(false)
      await load()
    } finally {
      setSaving(false)
    }
  }
  const remove = async (id: string) => {
    if (!confirm('متأكد من الحذف؟')) return
    await adminApi.delete(`/admin/faqs/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">الأسئلة الشائعة</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="ms-2 h-4 w-4" /> سؤال جديد
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل سؤال' : 'سؤال جديد'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <LocalizedInput
                label="السؤال"
                value={form.question}
                onChange={(v) => setForm({ ...form, question: v })}
              />
              <LocalizedInput
                label="الإجابة"
                multiline
                rows={4}
                value={form.answer}
                onChange={(v) => setForm({ ...form, answer: v })}
              />
              <div className="space-y-2">
                <Label>الترتيب</Label>
                <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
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
              <Button variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
              <Button onClick={save} disabled={saving}>{saving ? 'جاري الحفظ...' : 'حفظ'}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-secondary/60 text-muted-foreground">
            <tr>
              <th className="p-3 text-start">السؤال</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3 text-start">الترتيب</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((q) => (
              <tr key={q._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">{pick(q.question, 'ar')}</td>
                <td className="p-3">{q.isVisible ? 'نعم' : 'لا'}</td>
                <td className="p-3">{q.order}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(q)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(q._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">لا توجد أسئلة بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
