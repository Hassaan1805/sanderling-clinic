/**
 * Schema for config/site.ts.
 * You should not need to edit this file when rebranding a client.
 * Change values in config/site.ts instead.
 */

/* ---------- Primitives ---------- */

export type ImageAsset = {
  src: string;
  alt: string;
  /** Intrinsic size of the source, used by next/image to prevent layout shift. */
  width: number;
  height: number;
  /** CSS object-position for cropping, e.g. "50% 30%". Defaults to center. */
  focus?: string;
};

export type Link = {
  label: string;
  href: string;
};

/**
 * Icons are referenced by name so the config stays plain data.
 * Each name maps to a lucide-react icon in components/icon.tsx.
 */
export type IconName =
  | "stethoscope"
  | "sparkles"
  | "anchor"
  | "align-center"
  | "activity"
  | "wand"
  | "baby"
  | "siren"
  | "scan"
  | "shield-check"
  | "heart-handshake"
  | "receipt"
  | "clock"
  | "credit-card"
  | "calendar"
  | "message-circle"
  | "smile"
  | "award"
  | "microscope"
  | "leaf";

export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "x";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/** 24h "HH:MM" */
export type Time = `${number}${number}:${number}${number}`;

/* ---------- Brand & theme ---------- */

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceSunk: string;
  foreground: string;
  muted: string;
  primary: string;
  primaryForeground: string;
  primaryMuted: string;
  accent: string;
  accentHover: string;
  accentForeground: string;
  accentSoft: string;
  border: string;
  borderStrong: string;
  success: string;
  error: string;
};

export type Clinic = {
  name: string;
  /** Used in tight spots (mobile header, WhatsApp message). */
  shortName: string;
  tagline: string;
  /** One-paragraph description, used in footer and structured data. */
  description: string;
  foundedYear: number;
  /** Production URL without trailing slash. Used for canonical URLs, sitemap and OG. */
  url: string;
  logo: {
    /** Shown when no image is provided. */
    text: string;
    /** Small secondary line under the logo text, e.g. "Dental Care". */
    subtext?: string;
    image?: ImageAsset;
    /** One or two characters for the browser tab icon and home-screen icon, e.g. "S". */
    monogram: string;
  };
};

export type Seo = {
  /** "%s" is replaced with the page title. */
  titleTemplate: string;
  defaultTitle: string;
  description: string;
  keywords: string[];
  ogImage: ImageAsset;
  /** BCP 47, e.g. "en-AE". */
  locale: string;
  /** Twitter/X handle without @, optional. */
  twitterHandle?: string;
  /** Rough price range for search results, e.g. "AED 350–9,000". Omit to leave out. */
  priceRange?: string;
};

/* ---------- Contact & hours ---------- */

export type Contact = {
  phone: {
    /** Human-readable, shown on screen. */
    display: string;
    /** E.164 for tel: links and schema, e.g. "+97141234567". */
    e164: string;
  };
  whatsapp: {
    /** Digits only with country code, no "+", e.g. "971501234567". */
    number: string;
    display: string;
    /** Pre-filled message for generic WhatsApp buttons. */
    defaultMessage: string;
  };
  email: string;
  address: {
    street: string;
    area: string;
    city: string;
    region: string;
    postalCode?: string;
    country: string;
    /** ISO 3166-1 alpha-2, e.g. "AE". */
    countryCode: string;
  };
  geo: { lat: number; lng: number };
  /** iframe src. The no-API-key form is fine: https://www.google.com/maps?q=LAT,LNG&z=16&output=embed */
  mapEmbedUrl: string;
  /** "Get directions" link. */
  mapLink: string;
  /** Google Business Profile URL, used for "Read reviews on Google". */
  googleBusinessUrl?: string;
};

export type OpeningHours = {
  day: DayOfWeek;
  /** Empty array = closed. Multiple intervals allow split shifts. */
  intervals: { opens: Time; closes: Time }[];
}[];

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
  /** Accessible label, e.g. "Instagram". */
  label: string;
};

/* ---------- People & content ---------- */

export type Doctor = {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  qualifications: string[];
  yearsOfExperience: number;
  languages: string[];
  bio: string[];
  /** A short, human detail. Optional. */
  outsideTheClinic?: string;
  photo: ImageAsset;
};

export type ProcedureStep = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  /** Short line for lists and cards (aim for under 110 characters). */
  shortDescription: string;
  /** Used for the meta description. Falls back to shortDescription. */
  metaDescription?: string;
  /** Detail-page intro, one string per paragraph. */
  longDescription: string[];
  icon: IconName;
  image: ImageAsset;
  whoItsFor: string[];
  benefits: string[];
  procedure: ProcedureStep[];
  /** e.g. "60–90 minutes per visit" */
  duration: string;
  /** e.g. "Back to normal the same day" */
  recovery: string;
  /** Starting price in the configured currency. Omit to hide the price. */
  priceFrom?: number;
  /** Optional qualifier shown next to the price, e.g. "per tooth". */
  priceNote?: string;
  faqs: Faq[];
};

export type Testimonial = {
  name: string;
  treatment: string;
  /** 1–5 */
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** e.g. "October 2026" */
  date?: string;
  photo?: ImageAsset;
};

export type BeforeAfterCase = {
  title: string;
  treatment: string;
  /** Plain-language summary of what was done and over what time. */
  summary: string;
  before: ImageAsset;
  after: ImageAsset;
  /**
   * true = stock or illustrative images, not a real patient.
   * The gallery then shows a visible "Illustrative" label.
   * Set to false only for real cases with written patient consent.
   */
  illustrative: boolean;
};

export type Feature = {
  icon: IconName;
  title: string;
  description: string;
};

export type Stats = {
  yearsOfCare: { value: number; label: string };
  patientsTreated: { value: number; label: string; suffix?: string };
  rating: {
    value: number;
    count: number;
    /** "{count}" is replaced with the review count. */
    label: string;
    /** Where the rating comes from, e.g. "Google". */
    source: string;
    /**
     * Only include in JSON-LD when the rating is real and verifiable.
     * Keep false for demos.
     */
    includeInStructuredData: boolean;
  };
};

/* ---------- Page copy ---------- */

export type SectionIntro = {
  eyebrow: string;
  title: string;
  /** Optional lead paragraph. */
  intro?: string;
};

export type HomeContent = {
  hero: {
    eyebrow: string;
    /** The H1. Wrap one word in *asterisks* to italicize it. */
    title: string;
    subtitle: string;
    image: ImageAsset;
    imageCaption?: string;
    /** Small reassurance line under the CTAs. */
    reassurance: string;
  };
  services: SectionIntro & { cta: string };
  whyUs: SectionIntro & { image: ImageAsset; imageCaption?: string };
  doctors: SectionIntro & {
    cta: string;
    /** "{years}" is replaced with years of experience. */
    experienceLabel: string;
  };
  gallery: SectionIntro & { disclaimer: string };
  testimonials: SectionIntro & { cta: string };
  steps: SectionIntro & { items: ProcedureStep[] };
  faq: SectionIntro & { cta: string };
  finalCta: {
    title: string;
    subtitle: string;
    note: string;
  };
};

export type AboutContent = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string; image: ImageAsset };
  story: { eyebrow: string; title: string; paragraphs: string[] };
  mission: { eyebrow: string; statement: string; values: Feature[] };
  technology: SectionIntro & {
    items: { title: string; description: string; image?: ImageAsset }[];
  };
  certifications: SectionIntro & {
    items: { name: string; issuer: string; description: string }[];
  };
  team: SectionIntro;
};

export type ServicesPageContent = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string };
  labels: {
    whoItsFor: string;
    benefits: string;
    procedure: string;
    duration: string;
    recovery: string;
    priceFrom: string;
    faqs: string;
    related: string;
    bookThis: string;
    viewService: string;
    priceDisclaimer: string;
    /** WhatsApp message from a service page. "{service}" is replaced. */
    whatsappMessage: string;
  };
};

export type BookingContent = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string };
  timeSlots: { value: string; label: string }[];
  form: {
    nameLabel: string;
    phoneLabel: string;
    phoneHint: string;
    emailLabel: string;
    dateLabel: string;
    timeLabel: string;
    serviceLabel: string;
    servicePlaceholder: string;
    /** Extra option for people who are unsure. */
    serviceUnsure: string;
    messageLabel: string;
    messagePlaceholder: string;
    optional: string;
    consentLabel: string;
    submit: string;
    submitting: string;
    whatsappAlternative: string;
    /** First line of the WhatsApp message built from the form. "{clinic}" is replaced. */
    whatsappIntro: string;
  };
  /** Subject of the email the clinic receives. "{name}" is replaced. */
  emailSubject: string;
  errors: {
    nameRequired: string;
    phoneInvalid: string;
    emailInvalid: string;
    dateRequired: string;
    datePast: string;
    timeRequired: string;
    serviceRequired: string;
    messageTooLong: string;
    consentRequired: string;
    tooManyRequests: string;
    generic: string;
  };
  success: {
    title: string;
    message: string;
    whatsappFollowUp: string;
    again: string;
  };
  sidebar: {
    callTitle: string;
    whatsappTitle: string;
    hoursTitle: string;
    addressTitle: string;
    directions: string;
    emergencyNote: string;
  };
};

export type LegalDocument = {
  title: string;
  /** e.g. "1 December 2026" */
  lastUpdated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export type Legal = {
  /** Shown in the footer on every page. */
  disclaimer: string;
  /** Banner shown on privacy and terms pages until replaced. */
  placeholderNotice: string;
  lastUpdatedLabel: string;
  privacy: LegalDocument;
  terms: LegalDocument;
  /**
   * Shown only when analytics is switched on (NEXT_PUBLIC_PLAUSIBLE_DOMAIN).
   * Analytics loads only after the visitor accepts.
   */
  cookieNotice: {
    /** Accessible name of the notice, e.g. "Cookie notice". */
    label: string;
    message: string;
    /** Link text to the privacy policy. */
    privacyLink: string;
    accept: string;
    decline: string;
    /** Footer button that reopens the notice so visitors can change their choice. */
    manage: string;
  };
};

export type UiStrings = {
  nav: Link[];
  ctas: {
    book: string;
    bookShort: string;
    whatsapp: string;
    call: string;
    allServices: string;
    learnMore: string;
    directions: string;
  };
  a11y: {
    skipToContent: string;
    breadcrumb: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    floatingWhatsapp: string;
    quickActions: string;
    previous: string;
    next: string;
    rating: string; // "{rating} out of 5 stars"
    slideLabel: string; // "{index} of {total}"
    sliderLabel: string; // "Compare before and after"
    before: string;
    after: string;
    illustrative: string;
  };
  footer: {
    quickLinks: string;
    services: string;
    visit: string;
    hours: string;
    closed: string;
    followUs: string;
    phone: string;
    whatsapp: string;
    email: string;
    legalLinks: Link[];
    copyright: string; // "{year} {name}. All rights reserved."
  };
  mobileBar: { call: string; whatsapp: string; book: string };
  map: {
    /** Button that loads the Google Map (maps load on request for speed and privacy). */
    load: string;
    /** iframe title, e.g. "Map showing {name}" */
    title: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    message: string;
    home: string;
  };
  demoBanner?: string;
};

/* ---------- Root ---------- */

export type SiteConfig = {
  /** Shows a slim "demo" banner. Set to false for client launches. */
  demo: boolean;
  /** Used for formatting prices and dates, e.g. "en-AE". */
  locale: string;
  currency: { code: string; display: string };
  clinic: Clinic;
  seo: Seo;
  theme: { colors: ThemeColors };
  contact: Contact;
  hours: OpeningHours;
  /** Optional line under the hours, e.g. holiday note. */
  hoursNote?: string;
  social: SocialLink[];
  stats: Stats;
  whyChooseUs: Feature[];
  doctors: Doctor[];
  services: Service[];
  testimonials: Testimonial[];
  faqs: Faq[];
  gallery: BeforeAfterCase[];
  home: HomeContent;
  about: AboutContent;
  servicesPage: ServicesPageContent;
  booking: BookingContent;
  legal: Legal;
  ui: UiStrings;
};
