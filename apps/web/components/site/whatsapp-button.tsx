'use client'
import { useTranslations } from 'next-intl'
import { MessageCircle } from 'lucide-react'

interface Props {
  number: string
}

export function WhatsAppButton({ number }: Props) {
  const t = useTranslations('common')
  if (!number) return null
  const cleaned = number.replace(/[^\d]/g, '')
  if (!cleaned) return null

  return (
    <a
      href={`https://wa.me/${cleaned}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp')}
      className="fixed bottom-6 start-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-100"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
