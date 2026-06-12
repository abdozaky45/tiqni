---
name: tiqni-design
description: Tiqni's visual identity and design-system rules. Use whenever styling, theming, or building UI for apps/web — colors, typography, RTL, motion, and component idioms must follow this document.
---

# Tiqni Design System

Tiqni (تقني) is an Arabic-first software & digital-ads studio. The UI must feel
like a modern tech agency: electric, precise, confident — never templated.

## Brand palette — tokens only

All colors live as HSL CSS variables in `apps/web/app/globals.css` and are
exposed through `apps/web/tailwind.config.ts`. **Never hardcode hex/hsl in
components** — use the semantic classes (`bg-primary`, `text-muted-foreground`,
`border`, `bg-card`, …).

| Token | Light | Dark | Role |
|---|---|---|---|
| `--primary` | indigo `245 64% 52%` | lifted indigo `240 84% 73%` | brand, CTAs, focus ring |
| `--brand-accent` | fuchsia `295 72% 56%` (theme-independent) | same | 2nd stop of brand gradient |
| `--background` | slate-white `228 36% 98%` | navy-slate `232 20% 8%` | canvas |
| `--accent` | indigo wash | deep indigo | tinted surfaces |

Both primary values are tuned to clear WCAG AA (4.5:1) as text and under white
button labels — keep that property if you retune them.

### Gradients (centralized, do not inline)
- `.text-gradient-brand` — headline highlight, starts at `--primary` so it adapts per theme.
- `.stats-band` — deep indigo→violet decorative band (Stats, CTA bands).
- Logo/monogram: `from-primary to-[hsl(var(--brand-accent))]`.
- `.brand-glow` — soft radial primary glow behind heroes/CTA areas.

### Intentionally hardcoded brand hex (update together if palette changes)
`#4f46e5 → #c026d3` in: `app/icon.tsx`, `app/(public)/[locale]/opengraph-image.tsx`,
`app/manifest.ts`, `app/global-error.tsx` (these render without the stylesheet).

Deliberate exceptions that must stay: WhatsApp green `#25D366`, gold stars
`text-amber-400` in testimonials.

## Typography & Arabic rules (critical)

- Body: **Cairo** via `var(--font-cairo)`; headings: **Alexandria** via
  `var(--font-display)` (`font-display` utility — applied to h1–h4 globally).
  The site is Arabic-first, `dir="rtl"`.
- **Never apply `letter-spacing` or `uppercase` to Arabic text** — it breaks
  letter connections. The `.caps-en` utility and heading tracking are already
  scoped to `html[lang='en']`; keep any new tracked/uppercase styles scoped the same way.
- Headings use `text-wrap: balance` (global); body copy `text-wrap: pretty`.
- Generous Arabic line-height: `leading-relaxed`/`leading-loose` for paragraphs.

## RTL idioms

- Use logical utilities only: `start/end`, `ps/pe`, `ms/me`, `text-start` — never `left/right`, `pl/pr`.
- Directional icons flip for LTR: `<ArrowLeft className="ltr:rotate-180" />`.
- Marquee/canvas tracks that must scroll one way get an explicit `dir="ltr"` wrapper.
- Transform origins: pair `origin-left` with `rtl:origin-right`.

## Motion

- Library: Framer Motion. Section reveals: `initial={{ opacity: 0, y: 20 }}`,
  `whileInView`, `viewport={{ once: true }}`, small stagger (`i * 0.08`).
- **Always respect reduced motion**: CSS animations via `motion-safe:`,
  JS loops via `useReducedMotion()` (see hero's `RotatingHighlight`).
- Ambient `animate-aurora`/`animate-aurora-slow` blobs and `animate-marquee`
  are defined in `tailwind.config.ts`. Hover lifts: `hover:-translate-y-1`
  with `shadow-card → shadow-elevated`.

## Component idioms

- shadcn/ui primitives in `components/ui`; page sections in `components/sections`;
  shared chrome in `components/site`. Section headers use `<SectionHeading>`.
- Cards: `rounded-2xl border bg-card p-6 shadow-card`, hover lift + `hover:border-primary/30`.
- Icon chips: `bg-primary/10 text-primary ring-1 ring-inset ring-primary/15`
  (or the brand gradient for hero/flagship chips).
- Focus: `.focus-ring` / `.focus-ring-inset` utilities — never remove focus styles.
- Shadows are cool slate-tinted tokens (`soft/card/elevated/lifted/primary-glow`)
  from `tailwind.config.ts` — don't use default Tailwind shadows.
- Skeletons (`<Skeleton>`) for every client-fetched section's loading state.

## Taste rules

- Spend boldness in one place per view (the gradient highlight, one band, one
  glow) — everything else stays quiet and editorial.
- Empty/error states are designed, localized (ar/en), and on-brand.
- No pricing section anywhere (explicitly removed). Tailwind only — no CSS
  modules/styled-components. pnpm only.

## Verifying visual work

Dev server: `pnpm --filter web dev` → http://localhost:3000/ar (and `/en`).
Check both themes (`.dark` class toggle), both locales, and mobile width
(~390px) before calling a visual change done.
