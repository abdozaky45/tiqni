'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { ImageUpload } from '@/components/admin/image-upload'
import { Pencil, Trash2, Plus } from 'lucide-react'
import type { ClientLogo } from '@tiqni/types'

interface FormState {
  name: string
  logo: string
  websiteUrl: string
  isVisible: boolean
  order: number
}

const EMPTY: FormState = { name: '', logo: '', websiteUrl: '', isVisible: true, order: 0 }

export default function AdminClientLogosPage() {
  const [items, setItems] = useState<ClientLogo[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<ClientLogo[]>('/admin/client-logos')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setEditingId(null); setForm(EMPTY); setOpen(true) }
  const openEdit = (c: ClientLogo) => {
    setEditingId(c._id)
    setForm({
      name: c.name, logo: c.logo,
      websiteUrl: c.websiteUrl || '',
      isVisible: c.isVisible, order: c.order,
    })
    setOpen(true)
  }
  const save = async () => {
    setSaving(true)
    const payload = {
      name: form.name, logo: form.logo,
      websiteUrl: form.websiteUrl || undefined,
      isVisible: form.isVisible,
      order: Number(form.order) || 0,
    }
    try {
      if (editingId) await adminApi.patch(`/admin/client-logos/${editingId}`, payload)
      else await adminApi.post('/admin/client-logos', payload)
      setOpen(false)
      await load()
    } finally { setSaving(false) }
  }
  const remove = async (id: string) => {
    if (!confirm('متأكد من الحذف؟')) return
    await adminApi.delete(`/admin/client-logos/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">شعارات العملاء</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}><Plus className="ms-2 h-4 w-4" /> شعار جديد</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل شعار' : 'شعار جديد'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>اسم العميل</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>الشعار</Label>
                <ImageUpload value={form.logo} onChange={(url) => setForm({ ...form, logo: url })} />
              </div>
              <div className="space-y-2">
                <Label>رابط الموقع (اختياري)</Label>
                <Input value={form.websiteUrl} onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>الترتيب</Label>
                  <Input type="number" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
                </div>
                <label className="flex items-center gap-2 self-end text-sm">
                  <input type="checkbox" checked={form.isVisible}
                    onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} />
                  ظاهر
                </label>
              </div>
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
              <th className="p-3 text-start">العميل</th>
              <th className="p-3 text-start">الشعار</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">{c.name}</td>
                <td className="p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={c.name} className="h-8 w-auto" />
                </td>
                <td className="p-3">{c.isVisible ? 'نعم' : 'لا'}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(c)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(c._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">لا توجد شعارات بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
