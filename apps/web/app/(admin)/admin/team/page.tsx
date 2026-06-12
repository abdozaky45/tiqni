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
import type { LocalizedString, TeamMember } from '@tiqni/types'

interface FormState {
  name: LocalizedString
  role: LocalizedString
  bio: LocalizedString
  avatar: string
  linkedinUrl: string
  twitterUrl: string
  githubUrl: string
  isVisible: boolean
  order: number
}

const EMPTY: FormState = {
  name: { ar: '', en: '' },
  role: { ar: '', en: '' },
  bio: { ar: '', en: '' },
  avatar: '',
  linkedinUrl: '',
  twitterUrl: '',
  githubUrl: '',
  isVisible: true,
  order: 0,
}

export default function AdminTeamPage() {
  const [items, setItems] = useState<TeamMember[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<TeamMember[]>('/admin/team')
    setItems(data)
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setEditingId(null); setForm(EMPTY); setOpen(true) }
  const openEdit = (m: TeamMember) => {
    setEditingId(m._id)
    setForm({
      name: toLocalized(m.name),
      role: toLocalized(m.role),
      bio: toLocalized(m.bio),
      avatar: m.avatar || '',
      linkedinUrl: m.linkedinUrl || '',
      twitterUrl: m.twitterUrl || '',
      githubUrl: m.githubUrl || '',
      isVisible: m.isVisible,
      order: m.order,
    })
    setOpen(true)
  }
  const save = async () => {
    setSaving(true)
    const payload = {
      name: form.name,
      role: form.role,
      bio: form.bio.ar || form.bio.en ? form.bio : undefined,
      avatar: form.avatar || undefined,
      linkedinUrl: form.linkedinUrl || undefined,
      twitterUrl: form.twitterUrl || undefined,
      githubUrl: form.githubUrl || undefined,
      isVisible: form.isVisible,
      order: Number(form.order) || 0,
    }
    try {
      if (editingId) await adminApi.patch(`/admin/team/${editingId}`, payload)
      else await adminApi.post('/admin/team', payload)
      setOpen(false)
      await load()
    } finally { setSaving(false) }
  }
  const remove = async (id: string) => {
    if (!confirm('متأكد من الحذف؟')) return
    await adminApi.delete(`/admin/team/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">الفريق</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}><Plus className="ms-2 h-4 w-4" /> عضو جديد</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل عضو' : 'عضو جديد'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <LocalizedInput
                label="الاسم"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <LocalizedInput
                label="المسمى الوظيفي"
                value={form.role}
                onChange={(v) => setForm({ ...form, role: v })}
              />
              <LocalizedInput
                label="نبذة"
                multiline
                rows={3}
                value={form.bio}
                onChange={(v) => setForm({ ...form, bio: v })}
              />
              <div className="space-y-2">
                <Label>الصورة الشخصية</Label>
                <ImageUpload value={form.avatar} onChange={(url) => setForm({ ...form, avatar: url })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label>LinkedIn</Label>
                  <Input dir="ltr" value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Twitter</Label>
                  <Input dir="ltr" value={form.twitterUrl} onChange={(e) => setForm({ ...form, twitterUrl: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>GitHub</Label>
                  <Input dir="ltr" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
                </div>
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
              <th className="p-3 text-start">الاسم</th>
              <th className="p-3 text-start">المسمى</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3 text-start">الترتيب</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((m) => (
              <tr key={m._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">{pick(m.name, 'ar')}</td>
                <td className="p-3">{pick(m.role, 'ar')}</td>
                <td className="p-3">{m.isVisible ? 'نعم' : 'لا'}</td>
                <td className="p-3">{m.order}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(m)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => remove(m._id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">لا يوجد أعضاء بعد</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
