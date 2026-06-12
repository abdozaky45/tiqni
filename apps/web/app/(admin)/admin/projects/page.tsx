'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ImageUpload } from '@/components/admin/image-upload'
import { LocalizedInput } from '@/components/admin/localized-input'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { toLocalized, pick } from '@/lib/i18n-pick'
import type { DevSpecialty, LocalizedString, Project, ProjectCategory } from '@tiqni/types'

interface FormState {
  title: LocalizedString
  slug: string
  description: LocalizedString
  image: string
  gallery: string
  tags: string
  category: ProjectCategory
  stackType: '' | DevSpecialty
  liveUrl: string
  repoUrl: string
  clientName: LocalizedString
  challenge: LocalizedString
  solution: LocalizedString
  results: LocalizedString
  longContent: LocalizedString
  isVisible: boolean
  order: number
}

const EMPTY: FormState = {
  title: { ar: '', en: '' },
  slug: '',
  description: { ar: '', en: '' },
  image: '',
  gallery: '',
  tags: '',
  category: 'web',
  stackType: '',
  liveUrl: '',
  repoUrl: '',
  clientName: { ar: '', en: '' },
  challenge: { ar: '', en: '' },
  solution: { ar: '', en: '' },
  results: { ar: '', en: '' },
  longContent: { ar: '', en: '' },
  isVisible: true,
  order: 0,
}

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([])
  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    const { data } = await adminApi.get<Project[]>('/admin/projects')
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

  const openEdit = (p: Project) => {
    setEditingId(p._id)
    setForm({
      title: toLocalized(p.title),
      slug: p.slug || '',
      description: toLocalized(p.description),
      image: p.image,
      gallery: (p.gallery || []).join('\n'),
      tags: p.tags.join(', '),
      category: p.category,
      stackType: p.stackType || '',
      liveUrl: p.liveUrl || '',
      repoUrl: p.repoUrl || '',
      clientName: toLocalized(p.clientName),
      challenge: toLocalized(p.challenge),
      solution: toLocalized(p.solution),
      results: toLocalized(p.results),
      longContent: toLocalized(p.longContent),
      isVisible: p.isVisible,
      order: p.order,
    })
    setOpen(true)
  }

  const save = async () => {
    setSaving(true)
    const payload = {
      title: form.title,
      slug: form.slug || undefined,
      description: form.description,
      image: form.image,
      gallery: form.gallery.split('\n').map((s) => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      category: form.category,
      stackType: form.stackType || undefined,
      liveUrl: form.liveUrl || undefined,
      repoUrl: form.repoUrl || undefined,
      clientName: form.clientName.ar || form.clientName.en ? form.clientName : undefined,
      challenge: form.challenge.ar || form.challenge.en ? form.challenge : undefined,
      solution: form.solution.ar || form.solution.en ? form.solution : undefined,
      results: form.results.ar || form.results.en ? form.results : undefined,
      longContent: form.longContent.ar || form.longContent.en ? form.longContent : undefined,
      isVisible: form.isVisible,
      order: Number(form.order) || 0,
    }
    try {
      if (editingId) {
        await adminApi.patch(`/admin/projects/${editingId}`, payload)
      } else {
        await adminApi.post('/admin/projects', payload)
      }
      setOpen(false)
      await load()
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id: string) => {
    if (!confirm('متأكد من حذف المشروع؟')) return
    await adminApi.delete(`/admin/projects/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">المشاريع</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus className="ms-2 h-4 w-4" /> مشروع جديد
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId ? 'تعديل مشروع' : 'مشروع جديد'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <LocalizedInput
                label="العنوان"
                value={form.title}
                onChange={(v) => setForm({ ...form, title: v })}
              />
              <div className="space-y-2">
                <Label>الرابط (slug — اختياري، إنجليزي فقط)</Label>
                <Input
                  dir="ltr"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                />
              </div>
              <LocalizedInput
                label="الوصف القصير"
                multiline
                rows={2}
                value={form.description}
                onChange={(v) => setForm({ ...form, description: v })}
              />
              <div className="space-y-2">
                <Label>الصورة الرئيسية</Label>
                <ImageUpload
                  value={form.image}
                  onChange={(url) => setForm({ ...form, image: url })}
                />
                <Input
                  placeholder="أو الصق رابط صورة"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>الفئة</Label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as ProjectCategory })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3.5 text-sm shadow-soft transition-colors hover:border-ring/50 focus:border-ring focus:outline-none focus:ring-4 focus:ring-ring/15"
                  >
                    <option value="web">ويب</option>
                    <option value="mobile">جوال</option>
                    <option value="ecommerce">متجر</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>نوع التطوير (اختياري)</Label>
                  <select
                    value={form.stackType}
                    onChange={(e) =>
                      setForm({ ...form, stackType: e.target.value as FormState['stackType'] })
                    }
                    className="flex h-10 w-full rounded-lg border border-input bg-background px-3.5 text-sm shadow-soft transition-colors hover:border-ring/50 focus:border-ring focus:outline-none focus:ring-4 focus:ring-ring/15"
                  >
                    <option value="">—</option>
                    <option value="frontend">واجهات أمامية (Frontend)</option>
                    <option value="backend">واجهات خلفية (Backend)</option>
                    <option value="fullstack">متكامل (Full Stack)</option>
                  </select>
                </div>
              </div>
              <LocalizedInput
                label="اسم العميل (اختياري)"
                value={form.clientName}
                onChange={(v) => setForm({ ...form, clientName: v })}
              />
              <div className="space-y-2">
                <Label>الوسوم (مفصولة بفاصلة)</Label>
                <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>رابط المشروع (اختياري)</Label>
                  <Input
                    dir="ltr"
                    placeholder="https://..."
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>رابط GitHub (اختياري)</Label>
                  <Input
                    dir="ltr"
                    placeholder="https://github.com/..."
                    value={form.repoUrl}
                    onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                  />
                </div>
              </div>

              <div className="rounded-lg border bg-secondary/30 p-4">
                <h3 className="font-semibold">Case Study (تفاصيل المشروع)</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  هذه الحقول تظهر في الصفحة التفصيلية للمشروع.
                </p>
                <div className="mt-4 grid gap-4">
                  <LocalizedInput
                    label="التحدي"
                    multiline
                    rows={2}
                    value={form.challenge}
                    onChange={(v) => setForm({ ...form, challenge: v })}
                  />
                  <LocalizedInput
                    label="الحل"
                    multiline
                    rows={2}
                    value={form.solution}
                    onChange={(v) => setForm({ ...form, solution: v })}
                  />
                  <LocalizedInput
                    label="النتائج"
                    multiline
                    rows={2}
                    value={form.results}
                    onChange={(v) => setForm({ ...form, results: v })}
                  />
                  <LocalizedInput
                    label="محتوى تفصيلي (HTML)"
                    multiline
                    rows={5}
                    value={form.longContent}
                    onChange={(v) => setForm({ ...form, longContent: v })}
                  />
                  <div className="space-y-2">
                    <Label>صور المعرض (رابط واحد في كل سطر)</Label>
                    <Textarea
                      rows={3}
                      value={form.gallery}
                      onChange={(e) => setForm({ ...form, gallery: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>الترتيب</Label>
                  <Input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  />
                </div>
                <label className="flex items-center gap-2 self-end text-sm">
                  <input
                    type="checkbox"
                    checked={form.isVisible}
                    onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                  />
                  ظاهر للزوار
                </label>
              </div>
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
          <thead className="border-b bg-secondary/60 text-muted-foreground text-start">
            <tr>
              <th className="p-3 text-start">العنوان</th>
              <th className="p-3 text-start">الفئة</th>
              <th className="p-3 text-start">ظاهر</th>
              <th className="p-3 text-start">الترتيب</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id} className="border-b transition-colors last:border-0 hover:bg-secondary/40">
                <td className="p-3">{pick(p.title, 'ar')}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">{p.isVisible ? 'نعم' : 'لا'}</td>
                <td className="p-3">{p.order}</td>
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
                <td colSpan={5} className="p-6 text-center text-muted-foreground">
                  لا توجد مشاريع بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
