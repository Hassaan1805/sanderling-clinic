# Dental Clinic Website Template

A calm, conversion-focused website for dental clinics, built with Next.js 16,
Tailwind CSS v4 and TypeScript. Every page is designed to lead visitors to one of
three actions: **Book appointment**, **WhatsApp** or **Call**.

All clinic-specific content lives in **one file: `config/site.ts`**. To rebrand for a
new client, you edit that file and swap the photos. No component changes needed.

The demo clinic, **Sanderling Dental Care** (Jumeirah, Dubai), is fictional. Its phone
numbers, email address, reviews and legal text are placeholders.

---

## Contents

1. [Quick start](#1-quick-start)
2. [Environment variables](#2-environment-variables)
3. [Rebrand for a client](#3-rebrand-for-a-client)
4. [Deploy to Vercel](#4-deploy-to-vercel)
5. [Customize before launch (per-client checklist)](#5-customize-before-launch)
6. [Photos to ask each client for](#6-photos-to-ask-each-client-for)
7. [What's included](#7-whats-included)
8. [Project structure](#8-project-structure)
9. [Ideas for future upgrades](#9-ideas-for-future-upgrades)

---

## 1. Quick start

Requirements: **Node.js 20.9 or newer** and npm.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (run this before every deploy) |
| `npm run start` | Serve the production build locally |
| `npm run typecheck` | TypeScript check, no output files |
| `npm run lint` | ESLint |

Copy `.env.example` to `.env.local` if you want to test booking emails or analytics
locally. Without it, the site works and booking requests are printed in the terminal.

**Windows tips**

- If `git clone` fails with *Filename too long*, run `git config --global core.longpaths true` and clone again.
- If local images fail with `UNABLE_TO_VERIFY_LEAF_SIGNATURE` (usually antivirus or a
  company proxy), start Next with the system certificates:
  `node --use-system-ca node_modules/next/dist/bin/next start`. This does not happen on Vercel.

---

## 2. Environment variables

Set these in `.env.local` for local work and in **Vercel → Project → Settings →
Environment Variables** for production. All are optional.

| Variable | Purpose | Without it |
|---|---|---|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) for booking emails | Booking requests are logged to the server console (visible in Vercel → Logs) |
| `BOOKING_TO_EMAIL` | Inbox that receives booking requests (the clinic's email) | Same as above |
| `BOOKING_FROM_EMAIL` | Sender, on a domain verified in Resend, e.g. `Clinic Bookings <bookings@clinic.com>` | Uses Resend's test sender `onboarding@resend.dev`, which only delivers to the Resend account owner |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Turns on [Plausible](https://plausible.io) analytics for this domain, e.g. `clinic.com` | No analytics script and no cookie notice |
| `NEXT_PUBLIC_PLAUSIBLE_SRC` | Script URL for self-hosted or proxied Plausible | Uses `https://plausible.io/js/script.js` |

**How analytics works:** when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set, visitors see a
small cookie notice with equal-weight **Accept** and **Decline** buttons. The analytics
script loads only after they accept. Their choice is stored in the browser, and a
**Cookie preferences** link in the footer lets them change it. `NEXT_PUBLIC_*` values
are built into the site, so **redeploy after changing them**.

---

## 3. Rebrand for a client

Everything below happens in **`config/site.ts`**. The file is commented section by
section; `config/types.ts` documents every field.

### 3.1 Identity and contact

- `clinic`: name, short name, tagline, description, founding year, and **`url`**
  (the production domain without a trailing slash; used for canonical URLs, the
  sitemap, Open Graph and structured data).
- `clinic.logo`: text logo (`text`, `subtext`), or set `image` to an SVG/PNG in
  `public/`. `monogram` (one or two letters) generates the browser tab icon and
  home-screen icon automatically.
- `contact`: phone (display + E.164), WhatsApp number (digits only), email, address,
  map coordinates, map embed URL, directions link and Google Business Profile link.
- `hours`: one entry per day. An empty `intervals` array means closed. Two intervals
  on one day create a split shift (e.g. Friday prayers).
- `social`: remove any platform the clinic doesn't use.

### 3.2 Content

- `doctors`, `services` (each becomes `/services/[slug]`), `testimonials`, `faqs`,
  `gallery` (before/after cases), `whyChooseUs`, `stats`.
- Page copy: `home`, `about`, `servicesPage`, `booking`, `legal`.
- Interface labels (buttons, navigation, accessibility text): `ui`.
- `seo`: title template, default title and description, keywords, Open Graph image,
  locale and `priceRange`.
- `currency` and `locale` control price and date formatting.

Sections hide themselves when their list is empty (for example, no `gallery` entries
means no before/after section).

### 3.3 Photos

Put client photos in `public/images/...` and reference them as plain objects:

```ts
photo: {
  src: "/images/team/dr-name.jpg",
  alt: "Portrait of Dr. Name in the treatment room",
  width: 1200,   // the file's real pixel size
  height: 1500,
  focus: "50% 25%", // optional crop focus
},
```

Export photos as JPG at 80% quality, about 2000px on the long edge (1200 × 1500 for
portraits). Next.js creates the smaller sizes and modern formats automatically.
When no Unsplash photos are left, you can remove the `images.unsplash.com` entry
from `next.config.ts`.

### 3.4 Colors

Change `theme.colors`. The site writes these as CSS variables, so no CSS edits are
needed. Keep the roles from `DESIGN.md`: one deep **primary** for trust, one
**accent** used only for the main call to action.

If you change `primary`, `accent` or their partner colors, re-check these pairs with
a contrast checker (for example [WebAIM](https://webaim.org/resources/contrastchecker/)):

| Text color | Background | Minimum | Demo value |
|---|---|---|---|
| `accentForeground` | `accent` | 4.5 : 1 | 5.7 : 1 |
| `primaryForeground` | `primary` | 4.5 : 1 | 8.7 : 1 |
| `primary` (links) | `background` | 4.5 : 1 | 8.7 : 1 |
| `primaryMuted` | `primary` | 4.5 : 1 | 5.5 : 1 |
| `accentHover` | `accentSoft` | 4.5 : 1 | 5.9 : 1 |
| `muted` | `background` and `surfaceSunk` | 4.5 : 1 | 5.5 / 5.0 : 1 |
| `borderStrong` (input borders) | `background` | 3 : 1 | 3.4 : 1 |

### 3.5 Structured data

The site outputs schema.org data automatically from the config:

- **Every page:** `Dentist` (a LocalBusiness type) with address, map coordinates,
  opening hours (including split shifts), phone, email, social profiles and price range.
- **Home and service pages:** `FAQPage` for the questions shown.
- **Service pages:** `MedicalProcedure` and `BreadcrumbList`.

`aggregateRating` is added **only** when `stats.rating.includeInStructuredData` is
`true`. Turn it on only when the rating and review count are real and match the
clinic's Google profile. After launch, test a few pages at
[Google's Rich Results Test](https://search.google.com/test/rich-results).

---

## 4. Deploy to Vercel

1. **Push to GitHub.** Create a private repository for the client and push this project.
2. **Import.** In [vercel.com/new](https://vercel.com/new), import the repository.
   Vercel detects Next.js; keep the default settings.
3. **Environment variables.** Add the variables from section 2 before the first deploy
   (or add them later and redeploy).
4. **Deploy.** Every push to `main` deploys to production; other branches get preview URLs.
5. **Custom domain.** In **Project → Settings → Domains**, add the clinic's domain and
   follow the DNS instructions (an `A` record for the root domain and a `CNAME` for `www`).
   Vercel issues the SSL certificate automatically.
6. **Update `clinic.url`** in `config/site.ts` to the final domain, push, and check
   `https://<domain>/sitemap.xml` and `https://<domain>/robots.txt`.
7. **Search Console.** Add the domain in [Google Search Console](https://search.google.com/search-console)
   and submit `/sitemap.xml`.

---

## 5. Customize before launch

Copy this list into the client's project notes and tick it off.

**Content**
- [ ] Clinic name, tagline, description and founding year
- [ ] Phone, WhatsApp number and default WhatsApp message tested on a real phone
- [ ] Email address, street address, map coordinates, map embed and directions link
- [ ] Opening hours, split shifts, closed days and `hoursNote`
- [ ] Doctors: names, roles, qualifications, licence wording, languages, bios
- [ ] Services: list, descriptions, durations, recovery notes and **prices confirmed by the clinic**
- [ ] FAQs (global and per service) checked by a dentist
- [ ] Booking time slots match real opening hours
- [ ] Certifications on the About page (replace the placeholder issuer)
- [ ] Stats (years, patients seen) confirmed by the clinic

**Photos and brand**
- [ ] All Unsplash images replaced with the client's photos (section 6)
- [ ] Before/after: real cases only, **written patient consent on file**, `illustrative: false`
- [ ] Logo (SVG) in `clinic.logo.image`, or text logo checked; `monogram` set
- [ ] `theme.colors` updated and contrast pairs re-checked (section 3.4)
- [ ] Open Graph image (`seo.ogImage`) set, about 1200 × 630

**Reviews and trust**
- [ ] Sample testimonials replaced with real, consented reviews (or the section removed)
- [ ] Rating and review count match the Google profile
- [ ] `stats.rating.includeInStructuredData` set to `true` only if the numbers are real
- [ ] `contact.googleBusinessUrl` points to the clinic's Google Business Profile

**Legal and compliance**
- [ ] Privacy Policy and Terms rewritten and **reviewed by the clinic's lawyer**
- [ ] `legal.placeholderNotice` set to `""` once the real text is in (this hides the "replace before launch" banner)
- [ ] Dubai: **DHA approval** for advertising content (testimonials, before/after, offers) where required
- [ ] Medical disclaimer (`legal.disclaimer`) agreed with the clinic

**Technical**
- [ ] `clinic.url` set to the final domain
- [ ] Custom domain connected in Vercel, `www` redirect working
- [ ] Resend: domain verified, `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` set; test booking received
- [ ] Analytics: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` set (or left empty on purpose); cookie notice checked
- [ ] `demo` is `false` (no demo banner)
- [ ] `npm run build`, `npm run typecheck` and `npm run lint` pass
- [ ] Sitemap submitted in Google Search Console; Rich Results Test passes
- [ ] Checked on a real iPhone and Android phone: call, WhatsApp, booking form, map

---

## 6. Photos to ask each client for

Natural light, real staff, real rooms. Ask for the largest originals they have
(at least 2000px on the long edge) and avoid heavy filters; the site applies one
consistent style.

| Photo | Notes |
|---|---|
| **Hero** | A dentist and patient talking (not mid-treatment), natural light, landscape. Leave space on one side. |
| **Each dentist's portrait** | Same background and lighting for all, **4:5 portrait**, chest-up, relaxed smile, clinic clothing. |
| **Treatment room** | Wide shot, tidy, lights on, chair visible. Also used as the default social-share image. |
| **Reception or lounge** | Shows the calm of the waiting area. |
| **Sterilization area** | Autoclave, sealed instrument pouches. Builds trust. |
| **Team photo** | Everyone together, landscape, for the About page. |
| **One image per service** | Something real for each treatment (equipment, a model, a consultation). Landscape 3:2. |
| **Before/after pairs** | Same angle, distance, lighting and lip position in both photos. **Written patient consent** for website use. |
| **Logo** | SVG preferred (or a large transparent PNG), plus the brand colors if they have them. |

---

## 7. What's included

- **Pages:** Home, Treatments, 8 treatment pages, About, Contact/Booking, Privacy,
  Terms, custom 404. All static except the booking API.
- **Booking:** validated form (react-hook-form + zod) with inline errors, a "Send via
  WhatsApp instead" option, treatment preselect from `?service=slug`, spam honeypot,
  rate limiting (5 requests per 10 minutes per IP) and email via Resend.
- **Conversion:** sticky mobile bar (Call / WhatsApp / Book), floating WhatsApp button
  on desktop, CTAs in every section.
- **SEO:** per-page titles, descriptions, canonical URLs and Open Graph;
  `sitemap.xml`, `robots.txt`, web manifest, structured data (section 3.5),
  generated favicon and Apple touch icon.
- **Accessibility:** WCAG AA colors, skip link, one H1 per page, visible focus,
  keyboard-friendly menu, accordion and carousel, reduced-motion support.
- **Performance:** static pages, `next/image` with responsive sizes and AVIF/WebP,
  self-hosted fonts via `next/font`, Google Maps loaded only on click,
  analytics loaded only after consent.

---

## 8. Project structure

```
app/
  layout.tsx              Fonts, theme colors, header/footer, Dentist JSON-LD, analytics
  page.tsx                Home
  services/page.tsx       Treatments overview
  services/[slug]/page.tsx  Treatment detail (+ MedicalProcedure, BreadcrumbList JSON-LD)
  about/  contact/  privacy/  terms/
  not-found.tsx           Custom 404
  api/book/route.ts       Booking endpoint (rate limit → honeypot → validate → email)
  sitemap.ts  robots.ts  manifest.ts
  icon.tsx  apple-icon.tsx  Generated from clinic.logo.monogram + theme colors
  globals.css             Tailwind v4 tokens (type scale, radius, shadow, motion)
components/
  ui/                     Button, Card, Badge, Input, Select, Checkbox, Accordion…
  layout/                 Header, footer, sections, containers, action dock, legal page
  home/                   Hero, services index, why us, doctors, before/after,
                          testimonials, visit steps, FAQ, final CTA
  booking/booking-form.tsx
  shared/                 Icons, logo, reveal animation, map, JSON-LD, analytics/cookie notice
config/
  site.ts                 ← ALL clinic content. Edit this to rebrand.
  types.ts                Schema for site.ts
lib/                      Helpers: links, hours, formatting, SEO, structured data,
                          analytics consent, booking schema, rate limit, theme
DESIGN.md                 Design system (colors, type, spacing, motion, components)
```

---

## 9. Ideas for future upgrades

1. **Online deposits and payments.** Take a refundable deposit when booking (Stripe or
   a regional gateway such as Telr or Network International) to cut no-shows, with
   instalment options for implants and aligners.
2. **Arabic and other languages.** Copy `config/site.ts` to `config/site.ar.ts`, translate
   it, and add a locale route segment with `dir="rtl"`. The schema already keeps every
   string in config, so no component text needs translating.
3. **Blog / patient guides (MDX).** Articles like "What to do with a knocked-out tooth"
   or "Aligners vs braces" rank well locally and link naturally to service pages.
4. **Patient self-service.** Let existing patients reschedule or cancel through a secure
   link, by connecting the form to the clinic's practice-management or calendar system.
5. **Live Google reviews and production-grade rate limiting.** Show the latest Google
   reviews and rating via the Places API (cached daily), and move the booking rate limit
   to Upstash Redis so it holds across all Vercel instances.
