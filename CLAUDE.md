# CLAUDE.md — Project handoff

> Read this first. It records everything decided and built so far, so a new
> Claude session can continue with **Stage 6** without re-asking questions.
> Repo: https://github.com/Hassaan1805/sanderling-clinic (private, branch `main`).

---

## 1. What this project is

A premium, conversion-focused **website template for dental clinics**, sold by a
freelance web developer to many clinics. Every business-specific value lives in
**one file: `config/site.ts`**. Rebranding a client = editing that file only.

Goal of every page: get the visitor to **Book appointment**, **WhatsApp**, or **Call**.

Demo clinic (fictional): **Sanderling Dental Care**, Villa 14, Al Wasl Road,
Jumeirah 1, **Dubai, UAE**, prices in **AED**, 3 dentists, founded 2012.
Phone numbers, email and reviews are placeholders.

### How the developer works (important)
- Works **through chat only**: copies files from the chat, pushes to GitHub, deploys on **Vercel**.
- Wants **complete files with the path above each one**, never fragments or "rest unchanged".
- Works in **stages and stops after each one for approval**. After each stage: a short
  senior-designer **self-critique** (spacing, hierarchy, contrast, mobile 390px,
  desktop 1440px), fix problems, then present.
- Prefers plain, specific explanations of what changed and why.

---

## 2. Fixed tech stack (do not deviate)

| Area | Choice |
|---|---|
| Framework | Next.js **16.5** (App Router, Turbopack), React 19.3, TypeScript **5.9** (held below 6.1 because `eslint-config-next` requires it) |
| Styling | Tailwind CSS **v4** (CSS-first `@theme` in `app/globals.css`) |
| UI | Hand-written shadcn-style components in `components/ui` (no Radix, no CLI) |
| Icons | `lucide-react` 1.x (**has no brand icons**; brand SVGs are in `components/shared/brand-icons.tsx`, from Simple Icons, CC0) |
| Animation | `motion` 15 via `LazyMotion` + `m` from `motion/react-m`; respects reduced motion |
| Forms | `react-hook-form` + `zod` 4 + `@hookform/resolvers` 7 |
| Email | `resend` 6 (falls back to `console.log` when env vars are missing) |
| Helpers | `clsx` + `tailwind-merge` (for `cn()`) |
| Lint | ESLint 10 flat config + `eslint-config-next` |

No other UI libraries. Every dependency must be in `package.json`. `package-lock.json` is committed.

Next 16 notes: `next/image` uses **`preload`** (not the deprecated `priority`).
Route `params` are Promises (`await params`).

---

## 3. Design system (summary of `DESIGN.md`, approved)

- Personality: calm, precise, warm, unhurried, honest. Never promise outcomes; one accent per view; no shadow-based hierarchy.
- Colors (all AA-checked; set from `config.theme.colors` as CSS variables on `<html>`):
  background `#F7F5F0` (bone), surface `#FFFFFF`, surface-sunk `#EFEBE3`, foreground `#1A2421`,
  muted `#5B6661`, primary `#1F4D45` (pine), accent `#A84A28` (terracotta, **CTA only**),
  border `#E2DDD3`, border-strong `#7D8782`, success `#2F6B3F`, error `#B42318`.
- Fonts: **Fraunces** (headings, `SOFT` 50, opsz) + **Instrument Sans** (body), via `next/font` in `lib/fonts.ts`.
- Type utilities: `text-display`, `text-h1`…`text-h4`, `text-body-lg`, `text-body`, `text-small`, `text-eyebrow`.
- Radius: `rounded-sm` 6px, `rounded-md` 14px, `rounded-full`. Shadow: `shadow-float` only for floating things.
- Containers: `max-w-content` / `max-w-narrow` / `max-w-wide`. Section rhythm via `<Section>`; tones `default | sunk | dark` (at most one dark section per page + the final CTA).
- Motion: 150 / 250 / 600ms, ease `ease-out-quint`; scroll reveal via `<Reveal>` (below the fold only; never the H1).
- Utilities in `globals.css`: `link-underline`, `tabular`, `no-scrollbar`.

---

## 4. What is built (Stages 1–5 approved; Stage 6 built, awaiting approval)

### Routes (all static except the API)
`/`, `/services`, `/services/[slug]` ×8 (`dynamicParams = false`), `/about`, `/contact`,
`/privacy`, `/terms`, custom 404 (`app/not-found.tsx`), `POST /api/book`.
Stage 6 added: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon`, `/apple-icon`.

### Key files
```
config/site.ts            ALL content: clinic, seo, theme, contact, hours, social, stats,
                          whyChooseUs, doctors, services (8), testimonials (samples), faqs,
                          gallery (1 illustrative case), home/about/servicesPage/booking copy,
                          legal text, ui labels. `demo: false` (banner hidden on request).
config/types.ts           Typed schema for the config.
app/layout.tsx            Fonts, theme vars, default metadata, header/footer/action dock,
                          skip link, <noscript> fallback for reveal animations.
components/ui/*           button (Button, ButtonLink, ButtonArrow), card, badge, label,
                          input, textarea, select (native), checkbox (native), accordion (WAI-ARIA)
components/layout/*       container, section, heading (Eyebrow, SectionHeading), page-hero,
                          site-header (fixed + spacer, compacts on scroll, <dialog> mobile menu),
                          site-footer, footer-map (hidden on /contact), action-dock
                          (mobile Call/WhatsApp/Book bar; desktop floating WhatsApp), legal-page
components/home/*         hero, services-index, why-us, doctors (reusable with props),
                          before-after (range-input slider), testimonials (scroll-snap carousel),
                          visit-steps, faq-section (+ FAQPage JSON-LD; reused on service pages), final-cta
components/booking/booking-form.tsx   RHF + zod, inline errors, success state,
                          "Send via WhatsApp instead", ?service=slug preselect, honeypot field
components/shared/*       icon (config name → lucide), brand-icons, reveal, motion-provider,
                          emphasis (*word* → <em>), logo, opening-hours, map-embed
                          (click-to-load Google Map), star-rating, json-ld
lib/                      utils (cn, fillTemplate), theme, links (phoneHref, whatsappHref,
                          bookingHref = "/contact#book"), hours, format (formatPrice, formatNumber),
                          booking-schema (shared client/server zod), rate-limit (in-memory),
                          seo (pageMetadata), structured-data (faqPageSchema)
app/api/book/route.ts     Rate limit 5/10min per IP → honeypot (fake success) → zod →
                          Resend email (env) or console.log fallback.
```

### Verified so far
`next build`, `tsc --noEmit`, `eslint .` all clean. Browser-checked at 390px and 1440px.
Home CLS measured 0.004. Exactly one H1 per page. API tested: valid / invalid fields /
honeypot / bad JSON (400) / rate limit (429). Unknown service slug → 404.

### Env vars (in `.env.example`, documented in README.md)
`RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` (defaults to Resend's
`onboarding@resend.dev` test sender, which only delivers to the Resend account owner),
`NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (turns on analytics + cookie notice),
`NEXT_PUBLIC_PLAUSIBLE_SRC` (optional self-hosted script URL).

---

## 5. Decisions and lessons to keep

- **Config-only content.** No business text in components. New UI strings go into `config/site.ts` (`ui.*` or the relevant page block) and `config/types.ts`.
- **No fabricated proof in structured data:** `stats.rating.includeInStructuredData` is `false` by default; only emit `aggregateRating` when it's true (real numbers).
- **Before/after:** demo uses one Unsplash smile with an imgix-dulled "before", labelled **Illustrative**. The section hides when `gallery` is empty. Real cases need written patient consent.
- **Testimonials are sample content**; must be replaced with real, consented reviews.
- **Legal pages** show a visible "replace before launch" banner (`legal.placeholderNotice`).
- Dubai clinics may need **DHA approval** for advertising content (testimonials, before/after); put on the launch checklist.
- Rate limiting is per-instance memory on Vercel (a speed bump); suggest Upstash Redis for production.
- Images: Unsplash via `unsplash()` helper in `config/site.ts` (`w ≤ 1600`, `q=75`); `next.config.ts` allows `images.unsplash.com`.
- Formatting: Prettier, `--print-width 100`.
- **Local preview gotcha (developer's machine only):** Node failed TLS to Unsplash (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`, likely antivirus/proxy). Run `node --use-system-ca …/next start` locally. Not an issue on Vercel.

---

## 6. Stage 6 — SEO files, structured data, polish, README (DONE, awaiting approval)

What was built (December 2026):
- `app/sitemap.ts`, `app/robots.ts` (disallow `/api/`), `app/manifest.ts`; `absoluteUrl()` in `lib/seo.ts`.
- `lib/structured-data.ts`: `dentistSchema()` (site-wide in `app/layout.tsx`),
  `openingHoursSpecification()`, `breadcrumbSchema()`, `medicalProcedureSchema()` (service pages).
  `aggregateRating` only when `stats.rating.includeInStructuredData`.
- Removed the root layout's `canonical: "/"` (it leaked onto the 404); pages set their own.
- Analytics: `lib/analytics.ts` (env + consent store via `useSyncExternalStore`, sets
  Plausible's `plausible_ignore` on decline) and `components/shared/analytics.tsx`
  (`<Analytics>` in layout, `<CookiePreferencesButton>` in footer). Notice sits above
  the mobile action bar; equal-weight Accept/Decline.
- Icons: `lib/monogram.tsx` renders `clinic.logo.monogram` in Fraunces (fetched at build,
  falls back to default font offline) for `app/icon.tsx` (32px) and `app/apple-icon.tsx` (180px).
- New config fields: `clinic.logo.monogram`, `seo.priceRange`,
  `legal.cookieNotice.{label, privacyLink, manage}`.
- `README.md`: setup, env table, rebranding + contrast pairs, Vercel deploy, launch
  checklist, client photo list, five upgrade ideas, file tree.

Original Stage 6 plan, for reference:

Do these, verify (`npm run build`, `npm run typecheck`, `npm run lint`, browser at 390/1440), self-critique, then present complete files:

1. **`app/sitemap.ts`** — `/`, `/services`, each `/services/[slug]`, `/about`, `/contact`, `/privacy`, `/terms`, using `siteConfig.clinic.url`.
2. **`app/robots.ts`** — allow all, point to the sitemap; disallow `/api/`.
3. **Site-wide JSON-LD** in `app/layout.tsx` (helper in `lib/structured-data.ts`): `@type: "Dentist"` (a LocalBusiness subtype) with name, url, image, telephone, email, address (PostalAddress), geo, `openingHoursSpecification` from `config.hours` (including split shifts; closed days omitted), `sameAs` (social), `priceRange`, and `aggregateRating` **only if** `stats.rating.includeInStructuredData`. Optionally BreadcrumbList on service pages and `MedicalProcedure` per service.
4. **Optional analytics via env var** (no new dependency): e.g. `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` loaded with `next/script`. Show the **cookie notice only when analytics is enabled** (copy already in `legal.cookieNotice`); store the choice in `localStorage`; don't load analytics until accepted. Add the var to `.env.example`.
5. **Polish**: favicon / app icon (`app/icon.svg` or generated), optional `opengraph-image`, Lighthouse-minded checks (image `sizes`, no unused JS), final contrast/focus pass.
6. **`README.md`**: setup (`npm install`, `npm run dev`), env vars table, how to rebrand a client by editing `config/site.ts` (incl. colors + the contrast pairs to re-check), deploy to Vercel via GitHub (import repo → set env vars → deploy; custom domain).
7. **"Customize before launch" checklist** per client: content, real photos, colors, legal text (lawyer review), domain/`clinic.url`, Resend domain verification, analytics, Google Business Profile link, real reviews/rating flag, DHA ad approval, `demo` flag.
8. **Photos each client should supply**: hero (dentist + patient talking, natural light), each dentist portrait (consistent background, 4:5), treatment room, reception/lounge, sterilization area, team photo, 1 image per service, consented before/after pairs (same angle and lighting), logo (SVG).
9. **Five improvement ideas**: online payment/deposits, multi-language (Arabic RTL via config copies), blog/MDX for SEO, patient portal/online rescheduling, Google reviews integration (+ Upstash rate limiting).

Remaining Stage 6 deliverables from the original brief: complete file tree, README, checklist, five improvement ideas.

---

## 7. How to resume in a new session

1. `gh repo clone Hassaan1805/sanderling-clinic` (or open the existing clone), `npm install`.
2. Read this file and `DESIGN.md`, then skim `config/site.ts` and `config/types.ts`.
3. Start Stage 6 at section 6 above. Keep the stage-by-stage process: present complete files, self-critique, wait for approval.
4. Commit with a clear message; push only when the developer asks.
