'use client'
import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin brand-gradient bar at the top of the viewport tracking scroll depth. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary to-[hsl(var(--brand-accent))] rtl:origin-right"
      aria-hidden
    />
  )
}
