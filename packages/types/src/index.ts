export type ProjectCategory = 'web' | 'mobile' | 'ecommerce' | 'other'
export type ServiceType = 'web' | 'mobile' | 'consulting' | 'marketing' | 'other'
export type ContactStatus = 'new' | 'in_review' | 'done'
export type Locale = 'ar' | 'en'
/** Engineering specialty used for team members and project stack labels. */
export type DevSpecialty = 'frontend' | 'backend' | 'fullstack'

export interface LocalizedString {
  ar: string
  en: string
}

/** A field may come back from API as legacy string or as new {ar, en}. */
export type I18nField = string | LocalizedString

export interface Project {
  _id: string
  title: I18nField
  slug?: string
  description: I18nField
  image: string
  gallery: string[]
  tags: string[]
  category: ProjectCategory
  stackType?: DevSpecialty
  liveUrl?: string
  repoUrl?: string
  clientName?: I18nField
  challenge?: I18nField
  solution?: I18nField
  results?: I18nField
  longContent?: I18nField
  isVisible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Post {
  _id: string
  title: I18nField
  slug: string
  content: I18nField
  excerpt: I18nField
  coverImage: string
  tags: string[]
  isPublished: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface Testimonial {
  _id: string
  clientName: I18nField
  clientTitle?: I18nField
  content: I18nField
  avatar?: string
  rating: number
  isVisible: boolean
  order: number
  createdAt: string
}

export interface Contact {
  _id: string
  name: string
  email: string
  phone?: string
  serviceType: ServiceType
  message: string
  status: ContactStatus
  notes?: string
  tags?: string[]
  followUpAt?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  referrer?: string
  landingPage?: string
  createdAt: string
}

export interface Faq {
  _id: string
  question: I18nField
  answer: I18nField
  isVisible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface TeamMember {
  _id: string
  name: I18nField
  role: I18nField
  bio?: I18nField
  avatar?: string
  linkedinUrl?: string
  twitterUrl?: string
  githubUrl?: string
  isVisible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface ClientLogo {
  _id: string
  name: string
  logo: string
  websiteUrl?: string
  isVisible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Subscriber {
  _id: string
  email: string
  source: 'newsletter' | 'lead_magnet'
  isActive: boolean
  createdAt: string
}

export interface SiteSettings {
  statsProjects: string
  statsClients: string
  statsYears: string
  statsTech: string
  contactEmail: string
  contactPhone: string
  contactAddress: I18nField
  contactIntro: I18nField
  footerTagline: I18nField
  whatsappNumber: string
  calendlyUrl: string
  leadMagnetUrl: string
  leadMagnetTitle: I18nField
  linkedinUrl: string
  twitterUrl: string
  instagramUrl: string
}

export interface AuthResponse {
  accessToken: string
  email: string
}

export interface UploadResponse {
  url: string
}
