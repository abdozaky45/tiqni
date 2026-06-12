import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'تقني — Tiqni',
    short_name: 'تقني',
    description: 'استوديو تقني لبناء التطبيقات والمواقع وتقديم الاستشارات.',
    start_url: '/',
    display: 'standalone',
    background_color: '#11111f',
    theme_color: '#4f46e5',
    dir: 'rtl',
    lang: 'ar',
  }
}
