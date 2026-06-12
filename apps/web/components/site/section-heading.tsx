'use client'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'start'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      {eyebrow && (
        <div className={cn('flex items-center gap-2.5', align === 'center' && 'justify-center')}>
          <span
            className="h-px w-8 bg-gradient-to-r from-transparent to-primary/60 rtl:bg-gradient-to-l"
            aria-hidden
          />
          <span className="text-sm font-semibold text-primary">{eyebrow}</span>
          {align === 'center' && (
            <span
              className="h-px w-8 bg-gradient-to-l from-transparent to-primary/60 rtl:bg-gradient-to-r"
              aria-hidden
            />
          )}
        </div>
      )}
      <h2
        className={cn(
          'text-balance text-3xl font-bold leading-[1.12] text-foreground sm:text-4xl lg:text-[2.75rem]',
          eyebrow && 'mt-5',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg',
            align === 'center' && 'mx-auto max-w-xl',
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
