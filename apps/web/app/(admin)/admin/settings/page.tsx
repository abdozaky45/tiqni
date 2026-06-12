'use client'
import { useEffect, useState } from 'react'
import { adminApi } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LocalizedInput } from '@/components/admin/localized-input'
import { Skeleton } from '@/components/ui/skeleton'
import { toLocalized } from '@/lib/i18n-pick'
import type { LocalizedString, SiteSettings } from '@tiqni/types'

interface FormState {
  statsProjects: string
  statsClients: string
  statsYears: string
  statsTech: string
  contactEmail: string
  contactPhone: string
  contactAddress: LocalizedString
  contactIntro: LocalizedString
  footerTagline: LocalizedString
  whatsappNumber: string
  calendlyUrl: string
  leadMagnetUrl: string
  leadMagnetTitle: LocalizedString
  linkedinUrl: string
  twitterUrl: string
  instagramUrl: string
}

const EMPTY: FormState = {
  statsProjects: '',
  statsClients: '',
  statsYears: '',
  statsTech: '',
  contactEmail: '',
  contactPhone: '',
  contactAddress: { ar: '', en: '' },
  contactIntro: { ar: '', en: '' },
  footerTagline: { ar: '', en: '' },
  whatsappNumber: '',
  calendlyUrl: '',
  leadMagnetUrl: '',
  leadMagnetTitle: { ar: '', en: '' },
  linkedinUrl: '',
  twitterUrl: '',
  instagramUrl: '',
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<string | null>(null)

  useEffect(() => {
    adminApi
      .get<SiteSettings>('/admin/settings')
      .then((r) => {
        const d = r.data
        setForm({
          statsProjects: d.statsProjects || '',
          statsClients: d.statsClients || '',
          statsYears: d.statsYears || '',
          statsTech: d.statsTech || '',
          contactEmail: d.contactEmail || '',
          contactPhone: d.contactPhone || '',
          contactAddress: toLocalized(d.contactAddress),
          contactIntro: toLocalized(d.contactIntro),
          footerTagline: toLocalized(d.footerTagline),
          whatsappNumber: d.whatsappNumber || '',
          calendlyUrl: d.calendlyUrl || '',
          leadMagnetUrl: d.leadMagnetUrl || '',
          leadMagnetTitle: toLocalized(d.leadMagnetTitle),
          linkedinUrl: d.linkedinUrl || '',
          twitterUrl: d.twitterUrl || '',
          instagramUrl: d.instagramUrl || '',
        })
      })
      .finally(() => setLoading(false))
  }, [])

  const save = async () => {
    setSaving(true)
    try {
      await adminApi.patch('/admin/settings', form)
      setSavedAt(new Date().toLocaleTimeString('ar'))
    } finally {
      setSaving(false)
    }
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  if (loading) {
    return (
      <div className="max-w-3xl space-y-8">
        <div className="space-y-2">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        {Array.from({ length: 3 }).map((_, s) => (
          <div key={s} className="rounded-xl border bg-card p-6">
            <Skeleton className="h-6 w-40" />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-10 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        ))}
        <Skeleton className="h-10 w-32 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">إعدادات الموقع</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          تحكم في الأرقام، معلومات التواصل، الروابط، والنصوص الثابتة في الموقع.
        </p>
      </div>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">الأرقام (Stats)</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>مشاريع منجزة</Label>
            <Input value={form.statsProjects} onChange={(e) => set('statsProjects', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>عملاء سعداء</Label>
            <Input value={form.statsClients} onChange={(e) => set('statsClients', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>سنوات خبرة</Label>
            <Input value={form.statsYears} onChange={(e) => set('statsYears', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>تقنيات مستخدمة</Label>
            <Input value={form.statsTech} onChange={(e) => set('statsTech', e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">معلومات التواصل</h2>
        <div className="mt-4 grid gap-4">
          <div className="space-y-2">
            <Label>البريد الإلكتروني</Label>
            <Input dir="ltr" value={form.contactEmail} onChange={(e) => set('contactEmail', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>رقم الهاتف</Label>
            <Input dir="ltr" value={form.contactPhone} onChange={(e) => set('contactPhone', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>رقم واتساب (أرقام فقط، مع رمز الدولة)</Label>
            <Input
              dir="ltr"
              value={form.whatsappNumber}
              placeholder="مثال: 9665XXXXXXXX"
              onChange={(e) => set('whatsappNumber', e.target.value)}
            />
          </div>
          <LocalizedInput
            label="العنوان"
            value={form.contactAddress}
            onChange={(v) => set('contactAddress', v)}
          />
          <LocalizedInput
            label="النص التعريفي في قسم التواصل"
            multiline
            rows={3}
            value={form.contactIntro}
            onChange={(v) => set('contactIntro', v)}
          />
        </div>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">الحجز والروابط</h2>
        <div className="mt-4 grid gap-4">
          <div className="space-y-2">
            <Label>رابط Calendly (لحجز المكالمات)</Label>
            <Input
              dir="ltr"
              value={form.calendlyUrl}
              placeholder="https://calendly.com/..."
              onChange={(e) => set('calendlyUrl', e.target.value)}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>LinkedIn</Label>
              <Input dir="ltr" value={form.linkedinUrl} onChange={(e) => set('linkedinUrl', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Twitter / X</Label>
              <Input dir="ltr" value={form.twitterUrl} onChange={(e) => set('twitterUrl', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Instagram</Label>
              <Input dir="ltr" value={form.instagramUrl} onChange={(e) => set('instagramUrl', e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Lead Magnet (الكتيب المجاني)</h2>
        <div className="mt-4 grid gap-4">
          <LocalizedInput
            label="عنوان الكتيب"
            value={form.leadMagnetTitle}
            onChange={(v) => set('leadMagnetTitle', v)}
          />
          <div className="space-y-2">
            <Label>رابط تحميل الكتيب (PDF)</Label>
            <Input
              dir="ltr"
              value={form.leadMagnetUrl}
              placeholder="https://..."
              onChange={(e) => set('leadMagnetUrl', e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">الفوتر</h2>
        <div className="mt-4">
          <LocalizedInput
            label="الجملة في الفوتر"
            value={form.footerTagline}
            onChange={(v) => set('footerTagline', v)}
          />
        </div>
      </section>

      <div className="flex items-center gap-4">
        <Button onClick={save} disabled={saving} size="lg">
          {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
        </Button>
        {savedAt && <span className="text-sm text-green-600">تم الحفظ في {savedAt}</span>}
      </div>
    </div>
  )
}
