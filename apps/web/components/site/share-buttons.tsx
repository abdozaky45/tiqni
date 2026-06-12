'use client'
import { useState } from 'react'
import { Linkedin, Twitter, Check, Copy, MessageCircle } from 'lucide-react'

interface Props {
  url: string
  title: string
  label?: string
  copyLabel?: string
}

export function ShareButtons({ url, title, label = 'Share:', copyLabel = 'Copy link' }: Props) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* ignore */
    }
  }

  const enc = encodeURIComponent
  const text = enc(title)
  const link = enc(url)

  const items = [
    {
      label: 'Twitter',
      href: `https://twitter.com/intent/tweet?text=${text}&url=${link}`,
      icon: Twitter,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`,
      icon: Linkedin,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${text}%20${link}`,
      icon: MessageCircle,
    },
  ]

  return (
    <div className="mt-10 flex flex-wrap items-center gap-3 border-t pt-6">
      <span className="text-sm text-muted-foreground">{label}</span>
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={it.label}
          className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-accent hover:text-primary focus-ring"
        >
          <it.icon className="h-4 w-4" />
        </a>
      ))}
      <button
        onClick={copy}
        aria-label={copyLabel}
        className="flex h-9 w-9 items-center justify-center rounded-full border transition hover:border-primary hover:text-primary"
      >
        {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  )
}
