'use client'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { LocalizedString } from '@tiqni/types'

interface Props {
  label: string
  value: LocalizedString
  onChange: (v: LocalizedString) => void
  multiline?: boolean
  rows?: number
  placeholderAr?: string
  placeholderEn?: string
}

export function LocalizedInput({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
  placeholderAr,
  placeholderEn,
}: Props) {
  const [tab, setTab] = useState<'ar' | 'en'>('ar')

  const update = (locale: 'ar' | 'en', text: string) =>
    onChange({ ...value, [locale]: text })

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <div className="inline-flex overflow-hidden rounded-md border text-xs">
          <button
            type="button"
            onClick={() => setTab('ar')}
            className={cn(
              'px-3 py-1 transition',
              tab === 'ar' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
            )}
          >
            عربي
          </button>
          <button
            type="button"
            onClick={() => setTab('en')}
            className={cn(
              'px-3 py-1 transition',
              tab === 'en' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
            )}
          >
            English
          </button>
        </div>
      </div>

      {tab === 'ar' ? (
        multiline ? (
          <Textarea
            dir="rtl"
            rows={rows}
            value={value.ar}
            onChange={(e) => update('ar', e.target.value)}
            placeholder={placeholderAr}
          />
        ) : (
          <Input
            dir="rtl"
            value={value.ar}
            onChange={(e) => update('ar', e.target.value)}
            placeholder={placeholderAr}
          />
        )
      ) : multiline ? (
        <Textarea
          dir="ltr"
          rows={rows}
          value={value.en}
          onChange={(e) => update('en', e.target.value)}
          placeholder={placeholderEn}
        />
      ) : (
        <Input
          dir="ltr"
          value={value.en}
          onChange={(e) => update('en', e.target.value)}
          placeholder={placeholderEn}
        />
      )}

      <div className="text-xs text-muted-foreground">
        <span className="opacity-60">AR:</span>{' '}
        <span className={value.ar ? '' : 'text-destructive'}>
          {value.ar ? `✓ ${value.ar.slice(0, 40)}${value.ar.length > 40 ? '…' : ''}` : 'فاضي'}
        </span>
        {' · '}
        <span className="opacity-60">EN:</span>{' '}
        <span className={value.en ? '' : 'text-destructive'}>
          {value.en ? `✓ ${value.en.slice(0, 40)}${value.en.length > 40 ? '…' : ''}` : 'empty'}
        </span>
      </div>
    </div>
  )
}
