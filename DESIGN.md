# DESIGN.md — Dental Clinic Template

The design system for a config-driven dental clinic website. Every value below appears as a token in code. Per-client changes go through `config/site.ts`, not through component edits.

---

## 1. Brand personality

**Calm · Precise · Warm · Unhurried · Honest**

The site should feel like a well-run private clinic with good light, a quiet waiting room and staff who explain things clearly. It should not feel like a tech startup or a discount chain.

**Never rules**
1. **Never promise an outcome.** Copy says "gentle", "comfort-focused" and "most patients", never "painless", "guaranteed" or "best". Visuals follow the same rule: no flawless-teeth hero shots that suggest a guaranteed result.
2. **Never use more than one accent per view.** Terracotta is for the single most important action on screen. Every other element uses ink, pine or neutrals.
3. **Never use shadow or color to create hierarchy.** Hierarchy comes from type size, whitespace and hairline rules. Shadows are only for things that float above the page.

---

## 2. Color tokens

A warm neutral base, a deep pine primary for trust, and a terracotta accent for calls to action. There is no blue, no purple and no gradients.

| Token | Hex | Use |
|---|---|---|
| `background` | `#F7F5F0` | Page background (warm bone) |
| `surface` | `#FFFFFF` | Cards, inputs, form panels |
| `surface-sunk` | `#EFEBE3` | Alternating sections, badge backgrounds |
| `foreground` | `#1A2421` | Body and heading text (ink) |
| `muted` | `#5B6661` | Secondary text, captions, placeholders |
| `primary` | `#1F4D45` | Pine: dark sections, links, focus rings, icons |
| `primary-foreground` | `#F7F5F0` | Text on primary |
| `primary-muted` | `#B9C9C3` | Secondary text on primary backgrounds |
| `accent` | `#A84A28` | Terracotta: primary CTA background only |
| `accent-hover` | `#8F3D1F` | CTA hover and pressed state |
| `accent-foreground` | `#FFFFFF` | Text on accent |
| `accent-soft` | `#F3E3DA` | Soft badge background (text uses `accent-hover`) |
| `border` | `#E2DDD3` | Hairline dividers, card borders (decorative) |
| `border-strong` | `#7D8782` | Input borders and controls (meets the 3:1 non-text minimum) |
| `success` | `#2F6B3F` | Success text and icons |
| `error` | `#B42318` | Error text, icons and input borders |

### Contrast checks (WCAG 2.2)

| Pair | Ratio | Result |
|---|---|---|
| foreground on background | 14.6 : 1 | AAA |
| muted on background | 5.5 : 1 | AA |
| muted on surface-sunk | 5.0 : 1 | AA |
| primary-foreground on primary | 8.7 : 1 | AAA |
| primary-muted on primary | 5.5 : 1 | AA |
| accent-foreground on accent | 5.7 : 1 | AA |
| accent-hover on accent-soft | 5.9 : 1 | AA |
| primary on background (links) | 8.7 : 1 | AAA |
| success on background | 5.8 : 1 | AA |
| error on surface | 6.6 : 1 | AA |
| border-strong on background (non-text) | 3.4 : 1 | Passes the 3:1 minimum |

Error and success states always pair color with an icon and text. Color is never the only signal.

### Mapping (Tailwind v4, CSS-first)

Next.js ships with Tailwind v4, so tokens live in `app/globals.css`. Per-client colors come from `config/site.ts → theme.colors`. The root layout writes them as CSS variables on `<html>`, so you can rebrand without touching CSS.

```css
/* app/globals.css */
@import "tailwindcss";

:root {
  --background: #F7F5F0;
  --surface: #FFFFFF;
  --surface-sunk: #EFEBE3;
  --foreground: #1A2421;
  --muted: #5B6661;
  --primary: #1F4D45;
  --primary-foreground: #F7F5F0;
  --primary-muted: #B9C9C3;
  --accent: #A84A28;
  --accent-hover: #8F3D1F;
  --accent-foreground: #FFFFFF;
  --accent-soft: #F3E3DA;
  --border: #E2DDD3;
  --border-strong: #7D8782;
  --success: #2F6B3F;
  --error: #B42318;
}

@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-surface-sunk: var(--surface-sunk);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-muted: var(--primary-muted);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent-soft: var(--accent-soft);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-success: var(--success);
  --color-error: var(--error);
}
```

Usage: `bg-background`, `text-muted`, `bg-accent hover:bg-accent-hover`, `border-border`.

**Rebranding rule:** if a client changes `accent` or `primary`, re-check the four pairs that involve them (white on accent, bone on primary, primary on background, primary-muted on primary). The README will include a short check table for this.

---

## 3. Typography

| Role | Font (Google Fonts via `next/font`) | Why |
|---|---|---|
| Headings | **Fraunces** (variable, `opsz` axis, `SOFT` 50, `WONK` 0) | An editorial serif with soft, rounded terminals. It feels warm and expert rather than clinical, and the optical-size axis keeps it crisp from 18px to 88px. |
| Body / UI | **Instrument Sans** (variable) | A slightly condensed, humanist grotesk. It reads well at 17px and looks less default than Inter or Roboto. |

Headings use weight 400 (display, h1) and 450–500 (h2, h3). We never use bold serif; size does the work. Italics in Fraunces are allowed for one emphasized word per headline at most.

### Type scale (fluid, 390px → 1440px)

| Token | Font | Size | Line height | Tracking | Weight |
|---|---|---|---|---|---|
| `display` | Fraunces | `clamp(2.75rem, 1.6rem + 5vw, 5.5rem)` (44 → 88px) | 1.02 | -0.025em | 400 |
| `h1` | Fraunces | `clamp(2.25rem, 1.5rem + 3.2vw, 4rem)` (36 → 64px) | 1.05 | -0.02em | 400 |
| `h2` | Fraunces | `clamp(1.875rem, 1.4rem + 2vw, 3rem)` (30 → 48px) | 1.1 | -0.015em | 450 |
| `h3` | Fraunces | `clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)` (22 → 28px) | 1.2 | -0.01em | 500 |
| `h4` | Instrument Sans | 1.125rem (18px) | 1.35 | 0 | 600 |
| `body-lg` | Instrument Sans | 1.1875rem (19px) | 1.6 | 0 | 400 |
| `body` | Instrument Sans | 1.0625rem (17px) | 1.65 | 0 | 400 |
| `small` | Instrument Sans | 0.875rem (14px) | 1.5 | 0.005em | 400 |
| `eyebrow` | Instrument Sans | 0.75rem (12px), uppercase | 1.4 | 0.14em | 600 |

**Rules**
- `display` is used once, for the Home hero H1. Every other page uses `h1` for its single H1.
- Body text never runs wider than 68ch. Lead paragraphs use `body-lg` with a maximum of 56ch.
- Numbers in stats use Fraunces with `font-variant-numeric: lining-nums tabular-nums`.
- Headings use `text-wrap: balance` and paragraphs use `text-wrap: pretty`.

---

## 4. Spacing, containers, rhythm

**Base unit: 4px** (the Tailwind default). We use a reduced set so spacing stays consistent:
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128` → Tailwind `1 · 2 · 3 · 4 · 6 · 8 · 12 · 16 · 24 · 32`.

| Container | Max width | Use |
|---|---|---|
| `Container` (default) | 1400px | All standard sections |
| `Container size="narrow"` | 760px | Legal pages, FAQ, long-form service copy |
| `Container size="wide"` | 1440px | Full-bleed image bands |

Horizontal padding: **20px** below 640px, **32px** from 640px, **48px** from 1024px.

**Grid:** 4 columns on mobile and 12 on desktop. Gutter is 24px on mobile and 32px on desktop. Asymmetric splits use 5/7 and 7/5, never 6/6, for sections that need tension.

**Section rhythm (`<Section>` component)**

| Variant | Mobile | Desktop |
|---|---|---|
| `default` | 72px top/bottom | 128px |
| `compact` | 56px | 88px |
| `flush` | 0 (image bands, CTA banner) | 0 |

- Section header to content: 40px on mobile, 64px on desktop.
- Eyebrow to heading: 16px. Heading to lead paragraph: 20px. Paragraph to CTA: 32px.
- Sections alternate `background` → `surface-sunk` → `background`. At most one `primary` (dark) section per page, plus the final CTA banner.

---

## 5. Radius, shadow, border

**Radius (three values only)**

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6px | Inputs, select, checkbox, small badges, focus rings |
| `--radius-md` | 14px | Cards, images, map, form panel, slider |
| `--radius-full` | 9999px | Buttons, pills, floating WhatsApp button, avatar |

**Shadow (two values only, and only for floating things)**

| Token | Value | Use |
|---|---|---|
| `--shadow-none` | none | Default for everything |
| `--shadow-float` | `0 1px 2px rgb(26 36 33 / 0.04), 0 12px 32px -12px rgb(26 36 33 / 0.18)` | Sticky header after scroll, floating WhatsApp, mobile action bar, dropdowns |

**Borders**
- Hairline `1px solid var(--border)`: card edges, section dividers, list rules in the services index.
- Control `1px solid var(--border-strong)`: inputs, checkbox, secondary button.
- Error `1px solid var(--error)` plus an icon.
- Dividers are a design element, not filler: numbered service rows and the footer columns are separated by hairline rules.

---

## 6. Motion

Motion confirms, it doesn't perform. Built with `motion` (Framer Motion) and wrapped in a single `<Reveal>` primitive plus `MotionConfig reducedMotion="user"`.

| Token | Duration | Easing | Use |
|---|---|---|---|
| `fast` | 150ms | `cubic-bezier(0.22, 1, 0.36, 1)` (out-quint) | Hover color, button press, link underline |
| `base` | 250ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Accordion open/close, header compaction, carousel slide |
| `slow` | 600ms | `cubic-bezier(0.22, 1, 0.36, 1)` | Scroll reveal, image hover scale |

**What animates**
- Scroll reveal: `opacity 0 → 1` and `y 16px → 0`, once per element, triggered at 15% visibility. Stagger is 60ms with at most 6 children.
- Image hover in cards: `scale 1 → 1.03` inside an `overflow-hidden` frame.
- Button arrow icons: `translateX 0 → 3px` on hover.
- Ghost links: underline grows from left (`background-size` transition).
- Header: padding and logo size shrink after 24px of scroll; the shadow fades in.
- Accordion: height and chevron rotation (180°).

**What never animates**
- Headline text (no per-letter or per-word animation). The hero H1 is visible on first paint because it is the LCP element.
- Anything above the fold on load, except one soft fade of the hero image.
- Carousels never autoplay. Testimonials move only on user input.
- No parallax, bouncing or pulsing CTAs, looping animations, or scroll-jacking.
- Layout properties that cause shift (width/height of content blocks), except the accordion, whose space is user-initiated.

**Reduced motion:** transforms are removed and opacity changes become instant. The before/after slider and carousel work exactly the same.

---

## 7. Component rules

### Buttons

| Variant | Style | Use |
|---|---|---|
| `primary` | `bg-accent text-accent-foreground`, hover `bg-accent-hover` | The one main action: "Book appointment" |
| `secondary` | Transparent, `border-border-strong text-foreground`, hover `bg-foreground/5` | Second action: "WhatsApp us", "Call" |
| `inverse` | `bg-primary-foreground text-primary` | Primary action on dark (pine) sections |
| `ghost` | Text only, `text-primary`, animated underline | Tertiary: "View service", "Read more" |

| Size | Height | Padding x | Text |
|---|---|---|---|
| `sm` | 40px | 16px | 14px / 500 |
| `md` | 48px | 22px | 15px / 500 |
| `lg` | 56px | 28px | 16px / 500 |

- Fully rounded (`radius-full`). All sizes meet the 40px minimum and every touch target on mobile is at least 44px (`sm` adds hit-area padding on mobile).
- An icon is optional: leading for WhatsApp and phone, trailing arrow for navigation. Icon size is 18px.
- Focus: `outline 2px solid var(--primary)`, `outline-offset 3px`. On dark sections the outline uses `primary-foreground`.
- Loading: label stays, a spinner replaces the icon, `aria-busy="true"`, and the button is disabled. Width never changes.
- Never place two `primary` buttons side by side.

### Cards
- `bg-surface`, hairline border, `radius-md`, padding 24px on mobile and 32px on desktop. No shadow.
- Hover (interactive cards only): border becomes `foreground/25`, the image scales to 1.03, and the arrow nudges. The whole card is one link with a single accessible name.
- Image ratio is fixed (4:5 portraits, 3:2 landscapes) to prevent layout shift.
- **Use at most one uniform card grid per page.** Services, doctors and features each use a different layout pattern: numbered list rows, an offset portrait pair, and a split image with a list.

### Inputs
- Height 48px, `bg-surface`, `border-border-strong`, `radius-sm`, 16px text so iOS doesn't zoom.
- Labels always sit above the field (14px, weight 500, `foreground`). "Optional" is written in `muted`. Placeholders are never used as labels.
- Helper and error text sit below at 14px. Errors use `text-error` with an icon, `aria-invalid`, and `aria-describedby` linked to the message.
- Focus: border becomes `primary` plus a 2px `primary/20` ring.
- Checkbox: 20px box, `radius-sm`, and the whole label row is clickable.

### Badges
- Pill (`radius-full`), height 28px, padding x 12px, 12px text at weight 500.
- Variants:
  - `neutral`: `bg-surface-sunk text-foreground`
  - `accent`: `bg-accent-soft text-accent-hover`, used for "Emergency slots today"
  - `success`: `bg-success/10 text-success`
- Badges are for metadata such as treatment type, duration and specialty, never for CTAs.

### Signature details (what makes it look designed, not templated)
- **Numbered index:** services appear as `01–08` rows with hairline rules, the title in `h3` and a short line. The image appears on hover on desktop and inline on mobile.
- **Asymmetry:** the hero is a 7/5 split, image and copy both inside the centered container so the page stays balanced on wide screens. The doctors section is an offset portrait pair with the second portrait dropped 96px.
- **Oversized numerals:** the trust strip and stats use Fraunces at `h2` size, separated by hairline rules instead of boxes.
- **Image treatment:** one consistent warm, slightly desaturated grade, `radius-md`, and portrait-first crops. No circular cut-outs or blob masks.
- **Captions:** small `muted` captions under key images (for example, "Treatment room 2, natural light") add a sense of a real place.
