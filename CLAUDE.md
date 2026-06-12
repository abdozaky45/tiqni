# CLAUDE.md — Tiqni Full-Stack Monorepo

> This file is the single source of truth for this project.
> Read it fully before writing any code. Follow every decision here without asking for confirmation unless something is genuinely ambiguous.

---

## 1. Project Overview

**Name:** Tiqni (`tiqni`)
**Type:** Software services & consulting startup website
**Audience:** Arabic-speaking individuals and small businesses looking to build apps, websites, or get technical consulting
**Language:** Arabic-first UI (RTL), with English variable/code names
**Goal:** Marketing website + Admin Panel to manage all dynamic content

---

## 2. Monorepo Structure

```
tiqni/
├── apps/
│   ├── web/          → Next.js 14 (App Router) — public website
│   └── api/          → NestJS — REST API + Admin endpoints
├── packages/
│   ├── types/        → Shared TypeScript interfaces/enums
│   └── config/       → Shared tsconfig, eslint config
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
└── CLAUDE.md
```

**Rules:**
- Use **pnpm** as the package manager (always)
- Use **Turborepo** for monorepo orchestration
- `packages/types` is imported as `@tiqni/types` in both apps
- `packages/config` is imported as `@tiqni/config`
- Never install a package in root unless it's a dev tool (turbo, typescript, eslint)

---

## 3. Tech Stack

### Frontend — `apps/web`
| Item | Choice |
|------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v3 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Animations | Framer Motion |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios |
| State | Zustand (admin panel only) |
| Font | Cairo (Google Fonts) — Arabic-optimized |

### Backend — `apps/api`
| Item | Choice |
|------|--------|
| Framework | NestJS v10 |
| Language | TypeScript (strict mode) |
| Database | MongoDB |
| ODM | Mongoose |
| Auth | JWT (access token only for admin) |
| File Upload | Multer + Cloudinary |
| Mail | Nodemailer (Gmail SMTP) |
| Validation | class-validator + class-transformer |
| Config | @nestjs/config (.env) |

---

## 4. Environment Variables

### `apps/api/.env`
```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/tiqni
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=
MAIL_PASS=
MAIL_FROM=noreply@tiqni.com
ADMIN_NOTIFICATION_EMAIL=admin@tiqni.com
```

### `apps/web/.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

---

## 5. Database — MongoDB Collections & Schemas

### `projects` collection
```ts
{
  _id: ObjectId,
  title: string,           // اسم المشروع
  description: string,     // وصف قصير
  image: string,           // Cloudinary URL
  tags: string[],          // ['React', 'Node.js', 'MongoDB']
  category: string,        // 'web' | 'mobile' | 'ecommerce' | 'other'
  liveUrl?: string,
  isVisible: boolean,      // Admin toggle
  order: number,           // ترتيب العرض
  createdAt: Date,
  updatedAt: Date
}
```

### `posts` collection (Blog)
```ts
{
  _id: ObjectId,
  title: string,
  slug: string,            // unique, auto-generated from title
  content: string,         // Rich text (HTML string)
  excerpt: string,         // ملخص قصير
  coverImage: string,      // Cloudinary URL
  tags: string[],
  isPublished: boolean,
  publishedAt?: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### `testimonials` collection
```ts
{
  _id: ObjectId,
  clientName: string,
  clientTitle?: string,    // مثلاً "مدير شركة X"
  content: string,         // نص الريفيو
  avatar?: string,         // Cloudinary URL
  rating: number,          // 1-5
  isVisible: boolean,
  order: number,
  createdAt: Date
}
```

### `contacts` (Leads) collection
```ts
{
  _id: ObjectId,
  name: string,
  email: string,
  phone?: string,
  serviceType: 'web' | 'mobile' | 'consulting' | 'marketing' | 'other',
  message: string,
  status: 'new' | 'in_review' | 'done',
  createdAt: Date
}
```

### `admins` collection
```ts
{
  _id: ObjectId,
  email: string,           // unique
  password: string,        // bcrypt hashed
  createdAt: Date
}
```

---

## 6. API Endpoints

### Public endpoints (no auth)
```
GET    /projects              → list visible projects (sorted by order)
GET    /posts                 → list published posts
GET    /posts/:slug           → single post
GET    /testimonials          → list visible testimonials
POST   /contacts              → submit contact form
```

### Admin endpoints (JWT required)
```
POST   /auth/login            → returns access token

GET    /admin/projects        → all projects
POST   /admin/projects        → create
PATCH  /admin/projects/:id    → update
DELETE /admin/projects/:id    → delete

GET    /admin/posts           → all posts
POST   /admin/posts           → create
PATCH  /admin/posts/:id       → update
DELETE /admin/posts/:id       → delete

GET    /admin/testimonials    → all
POST   /admin/testimonials    → create
PATCH  /admin/testimonials/:id
DELETE /admin/testimonials/:id

GET    /admin/contacts        → all leads
PATCH  /admin/contacts/:id/status → update status only
```

### Upload endpoint
```
POST   /upload                → upload image to Cloudinary, returns { url }
```

---

## 7. Frontend Pages & Routes

### Public site — `apps/web/app/(site)/`
```
/                    → Home page (all sections)
/blog                → Blog listing
/blog/[slug]         → Single blog post
```

### Admin panel — `apps/web/app/(admin)/`
```
/admin/login         → Login page
/admin               → Dashboard (stats overview)
/admin/projects      → Projects CRUD
/admin/posts         → Blog posts CRUD
/admin/testimonials  → Testimonials CRUD
/admin/contacts      → Leads list + status update
```

---

## 8. Home Page Sections (in order)

All sections are on `/` (single page). Each is a separate component in `apps/web/components/sections/`.

### Section 1 — Hero
- Full viewport height
- Main headline (Arabic, bold, large)
- Subheadline describing Tiqni
- Two CTAs: "ابدأ مشروعك" (→ /contact or #contact) and "شوف أعمالنا" (→ #projects)
- Subtle background (geometric or gradient — clean, not loud)

### Section 2 — About Us
- Company story: started 3 years ago
- Mission statement
- Key numbers (animated on scroll): عملاء+، مشاريع+، سنوات خبرة
- Team photo placeholder or illustration

### Section 3 — Why Us?
- 4 feature cards with icon + title + description:
  1. سرعة التسليم
  2. كود نظيف وقابل للتوسع
  3. دعم تقني مستمر
  4. أسعار شفافة بدون مفاجآت

### Section 4 — Our Services
- 4 service cards:
  1. تطوير تطبيقات الجوال
  2. تصميم وبناء المواقع
  3. استشارات تقنية
  4. حملات إعلانية ورقمية
- Each card: icon + title + short description

### Section 5 — Projects
- Grid of project cards (fetched from API — visible ones only)
- Each card: image + title + tags + category badge
- Filter by category (web / mobile / ecommerce / other)
- "شوف كل المشاريع" button if more than 6

### Section 6 — Testimonials (Sprint 2)
- Horizontal scroll or grid of testimonial cards
- Client name + title + content + star rating
- Fetched from API

### Section 7 — Stats (Sprint 2)
- Animated counter section
- Numbers: مشاريع منجزة، عملاء سعداء، سنوات خبرة، تقنيات مستخدمة

### Section 8 — Contact
- Contact form: الاسم، الإيميل، رقم الهاتف (optional)، نوع الخدمة (select)، تفاصيل المشروع (textarea)
- On submit: POST /contacts + show success message
- On new lead: API sends email notification to admin

---

## 9. Admin Panel Behavior

- Route group `(admin)` with a layout that checks JWT in localStorage
- If no token → redirect to `/admin/login`
- Login page posts to `POST /auth/login`, stores token in localStorage
- All admin API calls send `Authorization: Bearer <token>` header
- Admin sidebar: Dashboard, مشاريع, مقالات, تيستيمونيالز, طلبات
- Each CRUD page has a table + add/edit modal (shadcn Dialog) + delete confirm
- Image upload: uses `POST /upload` endpoint, shows preview before save

---

## 10. Shared Types — `packages/types/src/index.ts`

```ts
export interface Project {
  _id: string
  title: string
  description: string
  image: string
  tags: string[]
  category: 'web' | 'mobile' | 'ecommerce' | 'other'
  liveUrl?: string
  isVisible: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Post {
  _id: string
  title: string
  slug: string
  content: string
  excerpt: string
  coverImage: string
  tags: string[]
  isPublished: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

export interface Testimonial {
  _id: string
  clientName: string
  clientTitle?: string
  content: string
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
  serviceType: 'web' | 'mobile' | 'consulting' | 'marketing' | 'other'
  message: string
  status: 'new' | 'in_review' | 'done'
  createdAt: string
}
```

---

## 11. Coding Conventions

- **TypeScript strict mode** everywhere — no `any`
- **No default exports** in NestJS files (use named exports)
- **Next.js:** use `default export` for page components, named for everything else
- **Naming:** camelCase variables, PascalCase components/classes, kebab-case files
- **NestJS services:** thin — business logic in service, controller only handles HTTP
- **No re-querying after save** — return the saved document directly
- **Zod** for frontend form validation, **class-validator** for backend DTOs
- **No lodash** — use native JS/TS
- **Error handling:** NestJS global exception filter, Next.js error boundaries
- **RTL:** all text is Arabic, use `dir="rtl"` on `<html>`, Tailwind `rtl:` prefix when needed

---

## 12. Build Order (follow this sequence)

1. **Root setup** — pnpm workspace, turbo.json, root package.json
2. **`packages/types`** — shared interfaces
3. **`packages/config`** — shared tsconfig base
4. **`apps/api`** — NestJS bootstrap
   - a. MongoDB connection (Mongoose)
   - b. Auth module (login + JWT guard)
   - c. Upload module (Cloudinary)
   - d. Contacts module (public POST + admin GET/PATCH)
   - e. Projects module (public GET + admin CRUD)
   - f. Posts module (public GET + admin CRUD)
   - g. Testimonials module (public GET + admin CRUD)
   - h. Mail service (send email on new contact)
5. **`apps/web`** — Next.js bootstrap
   - a. Layout + fonts (Cairo) + Tailwind + shadcn
   - b. Sections components (Hero → About → Why Us → Services → Projects → Contact)
   - c. Blog pages
   - d. Admin layout + login page
   - e. Admin CRUD pages (Projects, Posts, Testimonials, Contacts)

---

## 13. What NOT to do

- Do NOT use Prisma or TypeORM — we use Mongoose only
- Do NOT use Redux — Zustand for admin state only
- Do NOT add a Pricing section — it was explicitly removed
- Do NOT use `any` type
- Do NOT create separate repos — everything lives in this monorepo
- Do NOT use CSS modules or styled-components — Tailwind only
- Do NOT use npm or yarn — pnpm only
- Do NOT ask for confirmation on obvious decisions — just build it

---

## 14. Seed Data

After building the API, create a seed script at `apps/api/src/seed.ts` that:
1. Creates one admin user: `email: admin@tiqni.com`, `password: Admin@123`
2. Creates 3 sample projects
3. Creates 2 sample blog posts
4. Creates 3 sample testimonials

Run with: `pnpm --filter api seed`

---

## 15. Final Deliverable Checklist

Before considering the project done, verify:

- [ ] `pnpm install` works from root
- [ ] `pnpm dev` starts both apps (web on :3000, api on :4000)
- [ ] All public API endpoints return correct data
- [ ] Contact form submits and sends email
- [ ] Admin login works and JWT is validated
- [ ] All admin CRUD operations work
- [ ] Image upload to Cloudinary works
- [ ] Home page renders all Sprint 1 sections
- [ ] Blog listing and single post pages work
- [ ] Admin panel protected — redirects to login if no token
- [ ] RTL layout correct on all pages
- [ ] No TypeScript errors (`pnpm typecheck`)
- [ ] No ESLint errors (`pnpm lint`)
- [ ] Seed script works

---

*Built with: NestJS + Next.js 14 + MongoDB + Turborepo + pnpm*
*Project: Tiqni — تقني*
