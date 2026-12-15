/**
 * ============================================================
 *  SITE CONFIG — the only file you edit to rebrand a clinic.
 * ============================================================
 *  Everything business-specific lives here: name, contact, hours,
 *  colors, doctors, services, copy, legal text and UI labels.
 *
 *  The demo clinic below is FICTIONAL. Before launching for a client,
 *  work through the "Customize before launch" checklist in README.md.
 *
 *  Translations later: copy this file to config/site.ar.ts (for example),
 *  translate the strings, and select by locale. The schema stays the same.
 */
import type { ImageAsset, SiteConfig } from "./types";

/* Demo-only helper for Unsplash images. Client photos can be plain objects:
   { src: "/images/team/dr-name.jpg", alt: "...", width: 1200, height: 1500 } */
const unsplash = (
  id: string,
  width: number,
  height: number,
  alt: string,
  focus?: string,
  /** Extra imgix parameters, e.g. "&sat=-20" (used for the illustrative "before"). */
  adjust = "",
): ImageAsset => ({
  src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${Math.min(width, 1600)}&q=75${adjust}`,
  alt,
  width,
  height,
  focus,
});

const images = {
  hero: unsplash(
    "photo-1777331903190-341a3dd0441b",
    2000,
    1500,
    "A dentist sitting beside a patient in a bright treatment room, talking through a treatment plan",
    "45% 50%",
  ),
  treatmentRoom: unsplash(
    "photo-1629909613654-28e377c37b09",
    2000,
    1337,
    "A calm, daylight-filled treatment room with a modern dental chair",
  ),
  lounge: unsplash(
    "photo-1629909614456-6b1c5c94cecc",
    2000,
    1298,
    "A quiet waiting lounge with a soft sofa and a large green plant",
  ),
  whitening: unsplash(
    "photo-1489278353717-f64c6ee8a4d2",
    2000,
    1333,
    "A woman laughing naturally, her smile relaxed and bright",
    "50% 40%",
  ),
  implantModel: unsplash(
    "photo-1593022356769-11f762e25ed9",
    2000,
    1333,
    "A dental model showing how an implant sits in the jaw beneath a crown",
  ),
  aligners: unsplash(
    "photo-1609840114035-3c981b782dfe",
    2000,
    1333,
    "A person fitting a clear aligner over their upper teeth",
  ),
  xray: unsplash(
    "photo-1588776814546-1ffcf47267a5",
    2000,
    1333,
    "A dentist reviewing dental X-ray images on a light panel",
  ),
  cosmetic: unsplash(
    "photo-1758273239858-e2090a60b45d",
    2000,
    1125,
    "A young woman with her hair in a bun, smiling warmly",
    "50% 35%",
  ),
  pediatric: unsplash(
    "photo-1758205307836-0829c799890b",
    2000,
    1331,
    "A dentist checking a young boy's teeth while he sits comfortably in the chair",
  ),
  emergency: unsplash(
    "photo-1598256989800-fe5f95da9787",
    2000,
    1333,
    "A treatment room prepared and ready, with the dental chair and lights set up",
  ),
  team: unsplash(
    "photo-1685022036574-12bffde5e2b7",
    2000,
    1125,
    "Two dentists in white coats standing in a bright, open-plan dental clinic",
    "50% 30%",
  ),
  sterileTray: unsplash(
    "photo-1688565631957-0306970fdd74",
    2000,
    1333,
    "A sealed tray of sterilized instruments prepared for the next patient",
  ),
  // Demo only: the same photo, toned down to stand in for "before".
  smileBefore: unsplash(
    "photo-1769559893692-c6d0623bf8e4",
    1600,
    1280,
    "Illustrative close-up of a smile with duller, more yellow teeth before whitening",
    undefined,
    "&sepia=30&sat=-15&exp=-6&con=-8",
  ),
  smileAfter: unsplash(
    "photo-1769559893692-c6d0623bf8e4",
    1600,
    1280,
    "Illustrative close-up of the same smile with brighter teeth after whitening",
  ),
} satisfies Record<string, ImageAsset>;

export const siteConfig: SiteConfig = {
  demo: false,
  locale: "en-AE",
  currency: { code: "AED", display: "AED" },

  /* ------------------------------------------------------------
   * Clinic identity
   * ---------------------------------------------------------- */
  clinic: {
    name: "Sanderling Dental Care",
    shortName: "Sanderling",
    tagline: "Unhurried dentistry in the heart of Jumeirah.",
    description:
      "Sanderling Dental Care is a small, family-run dental clinic in Jumeirah, Dubai. Three dentists offer general, cosmetic, implant, orthodontic and children's dentistry, with clear pricing and time to talk things through.",
    foundedYear: 2012,
    url: "https://sanderling-clinic.vercel.app",
    logo: {
      text: "Sanderling",
      subtext: "Dental Care",
      monogram: "S",
    },
  },

  seo: {
    titleTemplate: "%s · Sanderling Dental Care, Dubai",
    defaultTitle: "Sanderling Dental Care · Gentle dentistry in Jumeirah, Dubai",
    description:
      "A calm, family-run dental clinic in Jumeirah, Dubai. Check-ups, whitening, implants, aligners and children's dentistry, with transparent prices and same-day emergency slots.",
    keywords: [
      "dentist Jumeirah",
      "dental clinic Dubai",
      "teeth whitening Dubai",
      "dental implants Dubai",
      "clear aligners Dubai",
      "pediatric dentist Dubai",
      "emergency dentist Dubai",
    ],
    ogImage: images.treatmentRoom,
    locale: "en_AE",
    priceRange: "AED 350–9,000",
  },

  /* ------------------------------------------------------------
   * Theme — see DESIGN.md for contrast rules before changing.
   * ---------------------------------------------------------- */
  theme: {
    colors: {
      background: "#F7F5F0",
      surface: "#FFFFFF",
      surfaceSunk: "#EFEBE3",
      foreground: "#1A2421",
      muted: "#5B6661",
      primary: "#1F4D45",
      primaryForeground: "#F7F5F0",
      primaryMuted: "#B9C9C3",
      accent: "#A84A28",
      accentHover: "#8F3D1F",
      accentForeground: "#FFFFFF",
      accentSoft: "#F3E3DA",
      border: "#E2DDD3",
      borderStrong: "#7D8782",
      success: "#2F6B3F",
      error: "#B42318",
    },
  },

  /* ------------------------------------------------------------
   * Contact & location (placeholder numbers — replace per client)
   * ---------------------------------------------------------- */
  contact: {
    phone: { display: "+971 4 123 4567", e164: "+97141234567" },
    whatsapp: {
      number: "971501234567",
      display: "+971 50 123 4567",
      defaultMessage:
        "Hello Sanderling Dental Care, I'd like to ask about booking an appointment.",
    },
    email: "hello@sanderling-dental.ae",
    address: {
      street: "Villa 14, Al Wasl Road",
      area: "Jumeirah 1",
      city: "Dubai",
      region: "Dubai",
      country: "United Arab Emirates",
      countryCode: "AE",
    },
    geo: { lat: 25.219, lng: 55.256 },
    mapEmbedUrl: "https://www.google.com/maps?q=25.219,55.256&z=16&output=embed",
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=25.219,55.256",
    googleBusinessUrl: "https://www.google.com/maps/search/?api=1&query=25.219,55.256",
  },

  hours: [
    { day: "Monday", intervals: [{ opens: "09:00", closes: "21:00" }] },
    { day: "Tuesday", intervals: [{ opens: "09:00", closes: "21:00" }] },
    { day: "Wednesday", intervals: [{ opens: "09:00", closes: "21:00" }] },
    { day: "Thursday", intervals: [{ opens: "09:00", closes: "21:00" }] },
    {
      day: "Friday",
      intervals: [
        { opens: "09:00", closes: "12:00" },
        { opens: "14:30", closes: "21:00" },
      ],
    },
    { day: "Saturday", intervals: [{ opens: "10:00", closes: "19:00" }] },
    { day: "Sunday", intervals: [] },
  ],
  hoursNote: "Emergency slots are held every day we're open. Call before you come in.",

  social: [
    { platform: "instagram", url: "https://instagram.com/", label: "Instagram" },
    { platform: "facebook", url: "https://facebook.com/", label: "Facebook" },
    { platform: "tiktok", url: "https://tiktok.com/", label: "TikTok" },
  ],

  /* ------------------------------------------------------------
   * Trust numbers
   * ---------------------------------------------------------- */
  stats: {
    yearsOfCare: { value: 14, label: "years caring for Jumeirah families" },
    patientsTreated: { value: 12000, suffix: "+", label: "patients seen" },
    rating: {
      value: 4.9,
      count: 380,
      label: "average from {count} Google reviews",
      source: "Google",
      includeInStructuredData: false,
    },
  },

  whyChooseUs: [
    {
      icon: "microscope",
      title: "Modern, low-dose equipment",
      description:
        "Digital X-rays use a fraction of the radiation of film, and 3D scans replace messy impression trays for most treatments.",
    },
    {
      icon: "shield-check",
      title: "Hospital-grade sterilization",
      description:
        "Every instrument is cleaned, sealed and steam-sterilized between patients. You'll see us open a fresh pack in front of you.",
    },
    {
      icon: "heart-handshake",
      title: "A comfort-first approach",
      description:
        "Nervous? Tell us. We explain each step before we do it, numb gently, and agree a hand signal so you can pause at any time.",
    },
    {
      icon: "receipt",
      title: "Prices before treatment",
      description:
        "You get a written estimate before anything starts. If the plan changes, we talk about it first, never after.",
    },
    {
      icon: "clock",
      title: "Same-day emergency slots",
      description:
        "We keep time free every day for toothache, swelling and broken teeth, so you're not left waiting until next week.",
    },
    {
      icon: "credit-card",
      title: "Flexible ways to pay",
      description:
        "Direct billing with most major insurers, and interest-free instalments on larger treatments like implants and aligners.",
    },
  ],

  /* ------------------------------------------------------------
   * Doctors (fictional)
   * ---------------------------------------------------------- */
  doctors: [
    {
      slug: "dr-layla-haddad",
      name: "Dr. Layla Haddad",
      role: "Founder & Clinical Director",
      specialty: "General & Cosmetic Dentistry",
      qualifications: ["BDS", "MSc Aesthetic Dentistry", "DHA licensed"],
      yearsOfExperience: 16,
      languages: ["English", "Arabic", "French"],
      bio: [
        "Layla opened Sanderling in 2012 with a simple idea: a dental visit should never feel rushed. She still keeps longer appointment times than most clinics so there's room for questions.",
        "Her work focuses on conservative cosmetic dentistry, improving a smile while keeping as much natural tooth as possible.",
      ],
      outsideTheClinic: "Early-morning swims at Kite Beach.",
      photo: unsplash(
        "photo-1623854767648-e7bb8009f0db",
        1200,
        1800,
        "Portrait of Dr. Layla Haddad, smiling, in a white clinical coat",
        "50% 25%",
      ),
    },
    {
      slug: "dr-omar-siddiqui",
      name: "Dr. Omar Siddiqui",
      role: "Implant Dentist",
      specialty: "Dental Implants & Oral Surgery",
      qualifications: ["BDS", "MFDS RCS (Edinburgh)", "PG Dip Implant Dentistry", "DHA licensed"],
      yearsOfExperience: 12,
      languages: ["English", "Urdu", "Hindi"],
      bio: [
        "Omar looks after implant, extraction and gum surgery at Sanderling. Patients often say he's the reason they finally went ahead with treatment they'd put off for years.",
        "He plans every implant on a 3D scan first and walks you through it on screen, so you know exactly what will happen and why.",
      ],
      outsideTheClinic: "Coaches his daughter's weekend football team.",
      photo: unsplash(
        "photo-1712215544003-af10130f8eb3",
        1200,
        1800,
        "Portrait of Dr. Omar Siddiqui standing in a white coat",
        "50% 20%",
      ),
    },
    {
      slug: "dr-anna-kowalska",
      name: "Dr. Anna Kowalska",
      role: "Orthodontist",
      specialty: "Braces, Clear Aligners & Children's Dentistry",
      qualifications: ["DDS", "MSc Orthodontics", "DHA licensed"],
      yearsOfExperience: 10,
      languages: ["English", "Polish", "Russian"],
      bio: [
        "Anna straightens teeth for children and adults, using fixed braces or clear aligners depending on what will work best for you.",
        "She also sees most of our younger patients. Her first rule with children: nothing happens until they're ready.",
      ],
      outsideTheClinic: "Weekend hikes in the Hajar mountains.",
      photo: unsplash(
        "photo-1706565029539-d09af5896340",
        1200,
        1799,
        "Portrait of Dr. Anna Kowalska in a white jacket",
        "50% 20%",
      ),
    },
  ],

  /* ------------------------------------------------------------
   * Services — slugs become /services/[slug]
   * Prices are demo placeholders in AED.
   * ---------------------------------------------------------- */
  services: [
    {
      slug: "general-dentistry",
      title: "General Dentistry",
      shortDescription:
        "Check-ups, cleaning and fillings that keep small problems small, at a pace that suits you.",
      longDescription: [
        "Most dental problems are easy to fix when they're caught early and hard to fix when they're not. A regular check-up is the simplest way to stay ahead of them.",
        "At each visit we check your teeth, gums and bite, take low-dose X-rays only when they're needed, and give your teeth a thorough, gentle clean. If we find anything, we'll show you on screen and explain your options before doing anything.",
      ],
      icon: "stethoscope",
      image: images.treatmentRoom,
      whoItsFor: [
        "Anyone due a check-up (most people every 6 months)",
        "People who haven't seen a dentist in a while and feel a bit nervous about it",
        "Anyone with bleeding gums, sensitivity or a tooth that feels \"not quite right\"",
      ],
      benefits: [
        "Problems spotted early, when treatment is quicker and simpler",
        "A professional clean that removes hardened plaque brushing can't reach",
        "Tooth-coloured fillings that blend in with your natural teeth",
        "A clear, written plan for anything that needs attention",
      ],
      procedure: [
        { title: "A quick conversation", description: "We ask about your health, any worries, and anything you've noticed." },
        { title: "Examination", description: "A careful check of every tooth, your gums and your bite, with X-rays only if needed." },
        { title: "Gentle clean", description: "Scaling and polishing to remove plaque and surface stains." },
        { title: "Your plan", description: "We explain what we found in plain language, with prices, and you decide what's next." },
      ],
      duration: "45–60 minutes",
      recovery: "None. Back to your day straight away.",
      priceFrom: 450,
      priceNote: "check-up and clean",
      faqs: [
        {
          question: "How often should I have a check-up?",
          answer:
            "Every six months suits most people. If your gums need extra care, we may suggest every three or four months, and we'll explain why.",
        },
        {
          question: "Does a scale and polish hurt?",
          answer:
            "Most people find it comfortable. If your teeth or gums are sensitive, tell us. We can use a numbing gel and go more slowly.",
        },
      ],
    },
    {
      slug: "teeth-whitening",
      title: "Teeth Whitening",
      shortDescription:
        "A brighter, natural-looking shade, with careful checks first so whitening is safe for your teeth.",
      longDescription: [
        "Coffee, tea and time all leave their mark. Professional whitening lifts those stains safely and more evenly than over-the-counter kits.",
        "We always check your teeth and gums first. Whitening only works on natural enamel, not on crowns or fillings, so we'll tell you honestly what result to expect before you begin.",
      ],
      icon: "sparkles",
      image: images.whitening,
      whoItsFor: [
        "Adults with healthy teeth and gums who'd like a brighter shade",
        "People with staining from coffee, tea, smoking or age",
        "Anyone preparing for a wedding or big event (start 3–4 weeks before)",
      ],
      benefits: [
        "A noticeably brighter shade in a single visit, or gradually at home",
        "Custom-fitted trays that protect your gums",
        "Sensitivity-reducing gel included",
        "A shade chosen with you, to suit your skin tone and look natural",
      ],
      procedure: [
        { title: "Suitability check", description: "We check for decay, gum problems or old fillings that could affect the result." },
        { title: "Shade match", description: "We record your starting shade and agree a realistic goal together." },
        { title: "Whitening", description: "In-clinic whitening in about 90 minutes, or custom trays to use at home over two weeks." },
        { title: "Aftercare", description: "Simple tips to keep your new shade for longer, plus top-up gel when you need it." },
      ],
      duration: "90 minutes in clinic, or 2 weeks at home",
      recovery: "Some people feel mild sensitivity for 24–48 hours.",
      priceFrom: 1500,
      faqs: [
        {
          question: "Will whitening damage my enamel?",
          answer:
            "Professional whitening, used as directed, does not harm healthy enamel. That's why we check your teeth first and use carefully controlled gel strengths.",
        },
        {
          question: "How long does the result last?",
          answer:
            "Usually one to three years, depending on diet and habits. Occasional top-ups at home help keep the shade.",
        },
        {
          question: "Will my crowns or fillings whiten too?",
          answer:
            "No. Whitening only works on natural teeth. If you have visible crowns or fillings at the front, we'll talk about matching them afterwards.",
        },
      ],
    },
    {
      slug: "dental-implants",
      title: "Dental Implants",
      shortDescription:
        "A fixed, natural-feeling replacement for missing teeth, planned on a 3D scan before we begin.",
      longDescription: [
        "An implant is a small titanium post placed in the jaw where a tooth is missing. Once it has bonded with the bone, a custom crown is fitted on top. It looks, feels and works much like a natural tooth.",
        "Every implant at Sanderling is planned on a 3D scan first. You'll see exactly where it will go, how long it will take, and what it will cost before you decide.",
      ],
      icon: "anchor",
      image: images.implantModel,
      whoItsFor: [
        "Anyone missing one or more teeth",
        "People with loose or uncomfortable dentures",
        "Adults with healthy gums and enough jaw bone (we can check this on a scan)",
      ],
      benefits: [
        "Fixed in place, with no removing or adhesives",
        "Helps protect the jaw bone from shrinking where a tooth is missing",
        "Neighbouring teeth don't need to be filed down, unlike a bridge",
        "With good care, implants can last for many years",
      ],
      procedure: [
        { title: "Consultation & 3D scan", description: "We check your bone and gums and plan the implant position digitally." },
        { title: "Implant placement", description: "A short procedure under local anaesthetic. Most people say it was easier than they expected." },
        { title: "Healing", description: "The implant bonds with the bone over 8–12 weeks. You'll have a temporary tooth if it's at the front." },
        { title: "Your new crown", description: "A custom crown, colour-matched to your other teeth, is fitted on top." },
      ],
      duration: "3–6 months from start to finish",
      recovery: "Mild soreness for 2–3 days. Most people return to work the next day.",
      priceFrom: 5500,
      priceNote: "per implant, crown included",
      faqs: [
        {
          question: "Does getting an implant hurt?",
          answer:
            "The area is fully numbed, so you should feel pressure but not pain during the procedure. Afterwards, most people manage any soreness with ordinary painkillers for a few days.",
        },
        {
          question: "Am I too old for implants?",
          answer:
            "There's no upper age limit. What matters is your general health and bone. A consultation and scan will tell us whether implants are a good option for you.",
        },
        {
          question: "Can I pay in instalments?",
          answer:
            "Yes. We offer interest-free instalments on implant treatment. Ask us at your consultation for the options.",
        },
      ],
    },
    {
      slug: "braces-and-clear-aligners",
      title: "Braces & Clear Aligners",
      shortDescription:
        "Straighter teeth with fixed braces or near-invisible aligners, chosen for what will work best for you.",
      longDescription: [
        "Crooked or crowded teeth can be harder to clean and can wear unevenly. Straightening them can help your teeth stay healthier, and many people simply feel more confident smiling.",
        "Our orthodontist will recommend either fixed braces or clear aligners based on your teeth, not on what's fashionable. You'll see a digital preview of the planned movement before you commit.",
      ],
      icon: "align-center",
      image: images.aligners,
      whoItsFor: [
        "Teens and adults with crowded, gapped or crooked teeth",
        "Adults whose teeth have shifted since childhood braces",
        "People with bite problems such as an overbite or underbite",
      ],
      benefits: [
        "A digital preview of your planned result before you begin",
        "Clear aligners are removable for eating and nearly invisible",
        "Fixed braces handle more complex movements reliably",
        "Retainers included to help keep your teeth in place afterwards",
      ],
      procedure: [
        { title: "Orthodontic assessment", description: "A 3D scan, photos and a conversation about what you'd like to change." },
        { title: "Your digital plan", description: "We show you the planned tooth movement and how long it should take." },
        { title: "Treatment", description: "Fitting braces, or your first set of aligners, with check-ins every 6–10 weeks." },
        { title: "Retention", description: "Retainers to help your teeth stay where they are." },
      ],
      duration: "Typically 6–24 months, depending on complexity",
      recovery: "A few days of tenderness after fitting and each adjustment.",
      priceFrom: 9000,
      faqs: [
        {
          question: "Braces or aligners: which is better?",
          answer:
            "Neither is better for everyone. Aligners suit many mild to moderate cases. Braces can be more predictable for complex movement. We'll recommend what suits your teeth and explain why.",
        },
        {
          question: "How many hours a day do I wear aligners?",
          answer:
            "About 22 hours. You take them out to eat, drink anything other than water, and brush.",
        },
      ],
    },
    {
      slug: "root-canal-treatment",
      title: "Root Canal Treatment",
      shortDescription:
        "Relief from deep tooth pain while saving your natural tooth, done carefully and fully numbed.",
      longDescription: [
        "When the soft tissue inside a tooth becomes infected or inflamed, it can cause throbbing pain and swelling. Root canal treatment removes that tissue, cleans the inside of the tooth and seals it.",
        "Root canals have a worse reputation than they deserve. With modern numbing and careful technique, most patients tell us it felt similar to having a filling, and the pain they came in with is gone.",
      ],
      icon: "activity",
      image: images.xray,
      whoItsFor: [
        "Anyone with a lingering toothache, especially at night",
        "Teeth that are very sensitive to hot or cold for a long time",
        "Swelling or a small bump on the gum near a tooth",
      ],
      benefits: [
        "Relieves the pain caused by infection",
        "Keeps your natural tooth instead of removing it",
        "Usually completed in one or two visits",
        "Rotary instruments and magnification for precise, efficient cleaning",
      ],
      procedure: [
        { title: "Diagnosis", description: "An X-ray and a few simple tests to confirm what's causing the pain." },
        { title: "Numbing", description: "We make sure the tooth is fully numb before we start, and check with you along the way." },
        { title: "Cleaning & sealing", description: "The infected tissue is removed and the canals are cleaned, shaped and sealed." },
        { title: "Protecting the tooth", description: "A filling or crown to protect the tooth for the long term." },
      ],
      duration: "60–90 minutes per visit, usually 1–2 visits",
      recovery: "Some tenderness for a few days. Normal activity the same day.",
      priceFrom: 1800,
      priceNote: "per tooth, excluding crown",
      faqs: [
        {
          question: "Is a root canal painful?",
          answer:
            "The treatment is done under local anaesthetic, so you should feel pressure rather than pain. The tooth may be tender for a few days afterwards, which ordinary painkillers usually manage well.",
        },
        {
          question: "Wouldn't it be easier to just remove the tooth?",
          answer:
            "Sometimes removal is the right choice, and we'll tell you if so. But keeping your own tooth usually avoids the cost and time of replacing it later.",
        },
      ],
    },
    {
      slug: "cosmetic-dentistry",
      title: "Cosmetic Dentistry & Smile Makeovers",
      shortDescription:
        "Veneers, bonding and reshaping, planned around your face so the result looks like you.",
      longDescription: [
        "A smile makeover can be as small as reshaping one chipped tooth or as complete as a set of porcelain veneers. The goal is always the same: a smile that looks natural and feels like yours.",
        "We start with photos, a 3D scan and a conversation about what bothers you. You'll see a digital preview, and often a trial smile in your mouth, before anything permanent is done.",
      ],
      icon: "wand",
      image: images.cosmetic,
      whoItsFor: [
        "Anyone unhappy with chipped, worn, uneven or discoloured teeth",
        "People with small gaps they'd like closed",
        "Anyone who wants to see options before deciding",
      ],
      benefits: [
        "A digital and in-mouth preview before you commit",
        "Minimal-preparation options that keep more of your natural tooth",
        "Shape and shade designed around your face and skin tone",
        "Natural-looking results, not a one-size-fits-all \"Hollywood\" smile",
      ],
      procedure: [
        { title: "Smile consultation", description: "Photos, a scan and an honest conversation about what you'd like to change." },
        { title: "Design & preview", description: "A digital design and, where suitable, a temporary trial smile to try on." },
        { title: "Treatment", description: "Bonding, veneers or reshaping, usually over two to three visits." },
        { title: "Review", description: "A follow-up to check comfort, bite and how you feel about the result." },
      ],
      duration: "1–3 visits, depending on the plan",
      recovery: "Little or none. A few days to get used to the feel of new veneers.",
      priceFrom: 1800,
      priceNote: "per tooth",
      faqs: [
        {
          question: "Will veneers look fake?",
          answer:
            "They shouldn't. We design shape, length and shade around your features, and you'll preview the result before anything is bonded.",
        },
        {
          question: "How long do veneers last?",
          answer:
            "Porcelain veneers often last 10–15 years with good care. Composite bonding typically lasts 5–7 years and is easy to repair.",
        },
      ],
    },
    {
      slug: "pediatric-dentistry",
      title: "Children's Dentistry",
      shortDescription:
        "Calm, playful first visits that help children feel at home in the dental chair.",
      longDescription: [
        "A child's early visits shape how they'll feel about the dentist for life. We keep them short, friendly and positive, and we never rush a nervous child.",
        "We check growth and development, clean and protect young teeth, and give parents simple, practical advice on brushing, snacks and thumb-sucking.",
      ],
      icon: "baby",
      image: images.pediatric,
      whoItsFor: [
        "Children from their first tooth, or by their first birthday",
        "Children who are anxious about the dentist",
        "Parents who want guidance on brushing, diet and teething",
      ],
      benefits: [
        "Friendly \"tell, show, do\" approach: we explain, show, then begin",
        "Fluoride varnish and fissure sealants to help prevent decay",
        "Early spotting of crowding or bite issues",
        "Parents stay with their child throughout",
      ],
      procedure: [
        { title: "Meet & explore", description: "Your child gets to sit in the chair, ride it up and down, and meet the team." },
        { title: "Gentle check", description: "A look at teeth, gums and growth, often with your child on your lap for little ones." },
        { title: "Protect", description: "Fluoride varnish or sealants where helpful." },
        { title: "Tips for home", description: "Simple, realistic advice for brushing and snacks." },
      ],
      duration: "20–30 minutes",
      recovery: "None. A sticker is usually involved.",
      priceFrom: 350,
      faqs: [
        {
          question: "When should my child first see a dentist?",
          answer:
            "When their first tooth appears, or by their first birthday. Early visits are mostly about getting comfortable, which makes later visits much easier.",
        },
        {
          question: "My child is scared. What should I do?",
          answer:
            "Tell us when you book. We'll schedule a longer, quieter visit and go entirely at your child's pace. Some first visits are just a chair ride and a chat.",
        },
      ],
    },
    {
      slug: "emergency-dental-care",
      title: "Emergency Dental Care",
      shortDescription:
        "Same-day help for toothache, swelling, broken teeth and knocked-out teeth.",
      longDescription: [
        "Dental emergencies rarely happen at a convenient time. We hold appointments free every day we're open, so if you're in pain, you can usually be seen the same day.",
        "Our first job is to get you comfortable. Then we'll explain what's happened and the options for fixing it properly, with prices, so you can decide without pressure.",
      ],
      icon: "siren",
      image: images.emergency,
      whoItsFor: [
        "Severe or throbbing toothache",
        "Facial or gum swelling",
        "A broken, chipped or knocked-out tooth",
        "A lost filling or crown, or a broken brace wire",
      ],
      benefits: [
        "Same-day slots held for emergencies",
        "Pain relief as the first priority",
        "Clear options and prices before further treatment",
        "Call or WhatsApp and we'll advise you on what to do right now",
      ],
      procedure: [
        { title: "Call or WhatsApp us", description: "Tell us what's happened. We'll give you advice and the next available slot." },
        { title: "Assessment", description: "We examine the area and take an X-ray if needed." },
        { title: "Relief", description: "We treat the immediate problem to ease pain or protect the tooth." },
        { title: "Next steps", description: "If more treatment is needed, we explain the options and book it in." },
      ],
      duration: "30–60 minutes",
      recovery: "Depends on the treatment. We'll give you clear aftercare advice.",
      priceFrom: 400,
      priceNote: "emergency assessment",
      faqs: [
        {
          question: "What should I do if a tooth is knocked out?",
          answer:
            "Pick it up by the crown (the white part), not the root. If it's dirty, rinse it briefly in milk. Keep it in milk or inside your cheek and call us straight away. Being seen within an hour gives the best chance of saving it.",
        },
        {
          question: "When should I go to a hospital instead?",
          answer:
            "If swelling is affecting your breathing, swallowing or your eye, or you have a high fever, go to the nearest hospital emergency department immediately.",
        },
      ],
    },
  ],

  /* ------------------------------------------------------------
   * Testimonials — SAMPLE CONTENT. Replace with real, consented
   * reviews before launch.
   * ---------------------------------------------------------- */
  testimonials: [
    {
      name: "Mariam A.",
      treatment: "Dental Implant",
      rating: 5,
      text: "I'd avoided replacing a missing tooth for six years because I was scared. Dr. Omar showed me the whole plan on screen first, and the day itself was so much calmer than I'd imagined.",
      date: "September 2026",
    },
    {
      name: "James R.",
      treatment: "Emergency Care",
      rating: 5,
      text: "Cracked a tooth on a Friday morning. I sent a WhatsApp at 8am and was seen before lunch. Clear about the cost before they started, which I really appreciated.",
      date: "August 2026",
    },
    {
      name: "Priya S.",
      treatment: "Children's Dentistry",
      rating: 5,
      text: "My son cried at his last dentist. Here, Dr. Anna let him ride the chair up and down and count his own teeth. He actually asked when we're going back.",
      date: "October 2026",
    },
    {
      name: "Elena V.",
      treatment: "Clear Aligners",
      rating: 5,
      text: "Eleven months of aligners and my teeth are straighter than they ever were after braces as a teenager. The check-ins were quick and never felt like a sales pitch.",
      date: "July 2026",
    },
    {
      name: "Khalid M.",
      treatment: "Root Canal",
      rating: 4,
      text: "Honestly expected the worst. It felt like a long filling. Tooth was tender for two days afterwards, but the pain I came in with was gone the next morning.",
      date: "November 2026",
    },
    {
      name: "Sophie L.",
      treatment: "Teeth Whitening",
      rating: 5,
      text: "They talked me out of going too white, and they were right. It looks like me on a good day, not a filter.",
      date: "June 2026",
    },
  ],

  /* ------------------------------------------------------------
   * Global FAQs (also output as FAQPage structured data)
   * ---------------------------------------------------------- */
  faqs: [
    {
      question: "I'm really nervous about the dentist. Can you help?",
      answer:
        "Yes, and you're far from alone. Tell us when you book. We'll give you a longer appointment, explain everything before we do it, and agree a signal so you can pause at any time. Your first visit can simply be a conversation.",
    },
    {
      question: "Do you accept my insurance?",
      answer:
        "We offer direct billing with most major insurers in the UAE. Send us your insurance card details on WhatsApp and we'll confirm your cover before your visit.",
    },
    {
      question: "How much will my treatment cost?",
      answer:
        "Starting prices are listed on each service page. After your consultation you'll get a written estimate for your specific treatment. We won't start anything without your agreement on the cost.",
    },
    {
      question: "Can I be seen today?",
      answer:
        "For emergencies, usually yes. We hold same-day slots every day we're open. Call or WhatsApp us and we'll find you the next available time.",
    },
    {
      question: "Is there parking?",
      answer:
        "Yes, there are free parking spaces directly outside the clinic, plus paid street parking along Al Wasl Road.",
    },
    {
      question: "Do you offer payment plans?",
      answer:
        "Yes. Larger treatments such as implants, aligners and smile makeovers can be spread over interest-free monthly instalments. Ask us for details at your consultation.",
    },
  ],

  /* ------------------------------------------------------------
   * Before / after — ILLUSTRATIVE ONLY in the demo.
   * Real cases need written patient consent.
   * ---------------------------------------------------------- */
  gallery: [
    // Add more cases below; a case picker appears automatically when there is more than one.
    {
      title: "Brighter, more even shade",
      treatment: "Teeth Whitening",
      summary: "In-clinic whitening followed by two weeks of home trays.",
      before: images.smileBefore,
      after: images.smileAfter,
      illustrative: true,
    },
  ],

  /* ------------------------------------------------------------
   * Home page copy
   * ---------------------------------------------------------- */
  home: {
    hero: {
      eyebrow: "Family dental clinic · Jumeirah, Dubai",
      title: "A healthier smile, without the *dread*.",
      subtitle:
        "Unhurried appointments, clear prices before treatment, and a team that explains every step. Gentle dentistry for nervous adults, busy parents and everyone in between.",
      image: images.hero,
      imageCaption: "Every plan starts with a conversation.",
      reassurance: "Same-day emergency slots · Direct billing with most insurers",
    },
    services: {
      eyebrow: "What we do",
      title: "Everything your smile needs, under one roof.",
      intro:
        "From a six-monthly check-up to a full smile makeover, each treatment starts with an honest conversation about your options.",
      cta: "See all treatments",
    },
    whyUs: {
      eyebrow: "Why patients stay",
      title: "Small details that make a visit feel different.",
      intro:
        "We're a small clinic on purpose. It means longer appointments, the same dentist each time, and time to answer every question.",
      image: images.lounge,
      imageCaption: "Our lounge: no TV news, just quiet.",
    },
    doctors: {
      eyebrow: "Meet your dentists",
      title: "Three dentists. Each one knows your name.",
      intro:
        "You'll see the same dentist at every visit, someone who knows your history and remembers what matters to you.",
      cta: "Book with our team",
      experienceLabel: "{years} years' experience",
    },
    gallery: {
      eyebrow: "Smile stories",
      title: "Real change, kept natural.",
      intro:
        "Drag the handle to compare. We aim for results that look like you on your best day, not a filter.",
      disclaimer:
        "Demo images are illustrative. Real cases are shown with written patient consent. Results vary by patient.",
    },
    testimonials: {
      eyebrow: "In their words",
      title: "What patients tell us after their visit.",
      cta: "Read more reviews on Google",
    },
    steps: {
      eyebrow: "Your first visit",
      title: "Three simple steps to a healthier smile.",
      items: [
        {
          title: "Book in a minute",
          description:
            "Choose a time online, or send us a WhatsApp. We'll confirm within working hours, usually much sooner.",
        },
        {
          title: "Talk it through",
          description:
            "Your consultation is a conversation first. We examine, explain what we see, and give you a written plan with prices.",
        },
        {
          title: "Treatment at your pace",
          description:
            "Nothing starts until you're ready. Gentle care, regular check-ins, and clear aftercare advice to take home.",
        },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "Things people often ask us.",
      intro: "Can't see your question? Message us on WhatsApp. A real person will reply.",
      cta: "Ask on WhatsApp",
    },
    finalCta: {
      title: "Ready when you are.",
      subtitle:
        "Book a check-up or consultation in under a minute. If you're nervous, tell us. We'll plan around it.",
      note: "Emergency? Call us now for a same-day slot.",
    },
  },

  /* ------------------------------------------------------------
   * About page
   * ---------------------------------------------------------- */
  about: {
    meta: {
      title: "About us",
      description:
        "A small, family-run dental clinic in Jumeirah since 2012. Meet our team, see our technology and learn how we care for nervous patients.",
    },
    hero: {
      eyebrow: "About Sanderling",
      title: "A smaller clinic, on purpose.",
      intro:
        "We started Sanderling because we believed dental care should feel personal: the same faces, enough time, and honest advice.",
      image: images.team,
    },
    story: {
      eyebrow: "Our story",
      title: "It began with a twenty-minute appointment.",
      paragraphs: [
        "In 2011, Dr. Layla Haddad was working at a busy clinic where appointments were booked every twenty minutes. Patients had questions she didn't have time to answer properly.",
        "A year later she opened Sanderling in a converted villa on Al Wasl Road, with three treatment rooms, longer appointments and a simple rule: every patient leaves understanding their own teeth.",
        "Fourteen years on, we've grown to a team of three dentists and seven support staff. The villa, and the rule, haven't changed.",
      ],
    },
    mission: {
      eyebrow: "What we believe",
      statement:
        "Good dentistry is careful, honest and explained. No one should feel rushed, judged or surprised by a bill.",
      values: [
        {
          icon: "heart-handshake",
          title: "Explain first",
          description: "We show you what we see and explain your options before any treatment begins.",
        },
        {
          icon: "leaf",
          title: "Keep what's natural",
          description: "We choose the least invasive treatment that will do the job well.",
        },
        {
          icon: "receipt",
          title: "No surprises",
          description: "Written estimates before treatment. If anything changes, we discuss it first.",
        },
      ],
    },
    technology: {
      eyebrow: "Technology",
      title: "Equipment chosen for comfort and precision.",
      intro: "We invest in technology when it makes treatment gentler, quicker or more accurate for you.",
      items: [
        {
          title: "Digital, low-dose X-rays",
          description:
            "Instant images on screen with a fraction of the radiation of traditional film X-rays.",
          image: images.xray,
        },
        {
          title: "3D intraoral scanner",
          description:
            "A small camera replaces most putty impressions. Quick, comfortable and no gagging.",
        },
        {
          title: "Cone-beam CT (3D imaging)",
          description:
            "Detailed 3D scans let us plan implants and complex treatment precisely before we begin.",
        },
        {
          title: "Class B steam sterilization",
          description:
            "Hospital-standard sterilizers with every cycle logged. Instruments are sealed until opened in front of you.",
          image: images.sterileTray,
        },
      ],
    },
    certifications: {
      eyebrow: "Standards",
      title: "Licensed, accredited and regularly inspected.",
      items: [
        {
          name: "Dubai Health Authority licence",
          issuer: "Dubai Health Authority (DHA)",
          description: "The clinic and every dentist hold current DHA licences.",
        },
        {
          name: "Infection control certification",
          issuer: "Placeholder: replace with the client's accreditation",
          description: "Annual audit of sterilization and infection-control procedures.",
        },
        {
          name: "Continuing education",
          issuer: "Ongoing",
          description: "Each dentist completes accredited training every year to stay current.",
        },
      ],
    },
    team: {
      eyebrow: "The team",
      title: "The people you'll see.",
      intro: "Every dentist is DHA licensed and sees their own patients from first visit to follow-up.",
    },
  },

  /* ------------------------------------------------------------
   * Services pages
   * ---------------------------------------------------------- */
  servicesPage: {
    meta: {
      title: "Treatments",
      description:
        "Dental treatments at Sanderling Dental Care, Jumeirah: check-ups, whitening, implants, aligners, root canals, cosmetic, children's and emergency dentistry.",
    },
    hero: {
      eyebrow: "Treatments",
      title: "Care for every stage of your smile.",
      intro:
        "Each treatment begins with a consultation and a written plan. Starting prices are shown so you know where you stand before you book.",
    },
    labels: {
      whoItsFor: "Who it's for",
      benefits: "What you can expect",
      procedure: "How it works",
      duration: "Time in clinic",
      recovery: "Recovery",
      priceFrom: "From",
      faqs: "Common questions",
      related: "Other treatments",
      bookThis: "Book a consultation",
      viewService: "View treatment",
      priceDisclaimer:
        "Starting price only. Your exact cost depends on your needs and is confirmed in a written estimate after consultation.",
      whatsappMessage: "Hello, I'd like to ask about {service}.",
    },
  },

  /* ------------------------------------------------------------
   * Booking / contact page
   * ---------------------------------------------------------- */
  booking: {
    meta: {
      title: "Book an appointment",
      description:
        "Book a dental appointment at Sanderling Dental Care in Jumeirah, Dubai. Online booking, WhatsApp or call. Same-day emergency slots.",
    },
    hero: {
      eyebrow: "Book a visit",
      title: "Let's find a time that suits you.",
      intro:
        "Send us your preferred day and time and we'll confirm by phone or WhatsApp, usually within a couple of hours during opening times.",
    },
    timeSlots: [
      { value: "morning", label: "Morning (9:00–12:00)" },
      { value: "afternoon", label: "Afternoon (12:00–16:00)" },
      { value: "evening", label: "Evening (16:00–21:00)" },
      { value: "any", label: "Any time" },
    ],
    form: {
      nameLabel: "Full name",
      phoneLabel: "Mobile number",
      phoneHint: "We'll call or WhatsApp to confirm.",
      emailLabel: "Email",
      dateLabel: "Preferred date",
      timeLabel: "Preferred time",
      serviceLabel: "Treatment",
      servicePlaceholder: "Choose a treatment",
      serviceUnsure: "Not sure yet: I'd like a consultation",
      messageLabel: "Anything we should know?",
      messagePlaceholder: "For example: I'm nervous, I have a toothache, or I'd like a specific dentist.",
      optional: "optional",
      consentLabel:
        "I agree to Sanderling Dental Care contacting me about this appointment and storing my details as described in the privacy policy.",
      submit: "Request appointment",
      submitting: "Sending…",
      whatsappAlternative: "Send via WhatsApp instead",
      whatsappIntro: "Hello {clinic}, I'd like to book an appointment.",
    },
    emailSubject: "New appointment request: {name}",
    errors: {
      nameRequired: "Please enter your name.",
      phoneInvalid: "Please enter a valid mobile number, including country code if outside the UAE.",
      emailInvalid: "Please check your email address.",
      dateRequired: "Please choose a date.",
      datePast: "Please choose today or a future date.",
      timeRequired: "Please choose a time of day.",
      serviceRequired: "Please choose a treatment, or select \"Not sure yet\".",
      messageTooLong: "Please keep your message under 1,000 characters.",
      consentRequired: "Please tick the box so we can contact you.",
      tooManyRequests: "Too many requests. Please wait a minute and try again, or message us on WhatsApp.",
      generic: "Something went wrong sending your request. Please try again, or call or WhatsApp us.",
    },
    success: {
      title: "Thank you. We've got your request.",
      message:
        "We'll call or WhatsApp you to confirm your appointment, usually within a couple of hours during opening times.",
      whatsappFollowUp: "Need an answer sooner? Message us on WhatsApp.",
      again: "Book another appointment",
    },
    sidebar: {
      callTitle: "Prefer to talk?",
      whatsappTitle: "Message us",
      hoursTitle: "Opening hours",
      addressTitle: "Find us",
      directions: "Get directions",
      emergencyNote: "In pain right now? Call us for a same-day emergency slot.",
    },
  },

  /* ------------------------------------------------------------
   * Legal — PLACEHOLDER TEXT. Must be reviewed by the client's
   * legal advisor before launch.
   * ---------------------------------------------------------- */
  legal: {
    disclaimer:
      "Results vary by patient. Information on this site does not replace professional dental advice.",
    placeholderNotice:
      "Placeholder text: replace before launch. This page must be reviewed by the clinic's legal advisor.",
    lastUpdatedLabel: "Last updated",
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "1 December 2026",
      intro:
        "This policy explains what personal information Sanderling Dental Care collects through this website, why we collect it, and how we look after it.",
      sections: [
        {
          heading: "Information we collect",
          paragraphs: [
            "When you request an appointment, we collect your name, phone number, and optionally your email address, preferred date and time, chosen treatment, and any message you send.",
            "If analytics is enabled and you accept it, we collect anonymous information about how the site is used, such as pages visited and device type.",
          ],
        },
        {
          heading: "How we use it",
          paragraphs: [
            "We use your details only to respond to your request and arrange your appointment. We do not sell your information or use it for unrelated marketing without your consent.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "Appointment requests are kept for as long as needed to arrange your care and meet our legal obligations, then securely deleted.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can ask to see, correct or delete the personal information we hold about you. Contact us using the details on this site.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            "For privacy questions, contact us using the email address or phone number shown below.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      lastUpdated: "1 December 2026",
      intro: "By using this website, you agree to these terms.",
      sections: [
        {
          heading: "Information only",
          paragraphs: [
            "Content on this website is for general information. It is not a diagnosis or a substitute for an examination and advice from a qualified dentist.",
          ],
        },
        {
          heading: "Appointments",
          paragraphs: [
            "Submitting a request does not confirm an appointment. Your appointment is confirmed only when our team contacts you.",
          ],
        },
        {
          heading: "Prices",
          paragraphs: [
            "Prices shown are starting prices and may change. Your treatment cost is confirmed in a written estimate after consultation.",
          ],
        },
        {
          heading: "Results",
          paragraphs: [
            "Treatment results vary from patient to patient. Images on this website may be illustrative and do not guarantee a particular outcome.",
          ],
        },
        {
          heading: "Changes",
          paragraphs: ["We may update these terms from time to time. The latest version will always be on this page."],
        },
      ],
    },
    cookieNotice: {
      label: "Cookie notice",
      message:
        "We use privacy-friendly analytics to understand how our site is used. No advertising cookies.",
      privacyLink: "Privacy policy",
      accept: "Accept",
      decline: "Decline",
      manage: "Cookie preferences",
    },
  },

  /* ------------------------------------------------------------
   * Interface labels (translate these for other languages)
   * ---------------------------------------------------------- */
  ui: {
    nav: [
      { label: "Treatments", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    ctas: {
      book: "Book appointment",
      bookShort: "Book",
      whatsapp: "WhatsApp us",
      call: "Call now",
      allServices: "All treatments",
      learnMore: "Learn more",
      directions: "Get directions",
    },
    a11y: {
      skipToContent: "Skip to content",
      breadcrumb: "Breadcrumb",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainNav: "Main navigation",
      floatingWhatsapp: "Chat with us on WhatsApp",
      quickActions: "Quick actions",
      previous: "Previous",
      next: "Next",
      rating: "{rating} out of 5 stars",
      slideLabel: "{index} of {total}",
      sliderLabel: "Compare before and after",
      before: "Before",
      after: "After",
      illustrative: "Illustrative",
    },
    footer: {
      quickLinks: "Explore",
      services: "Treatments",
      visit: "Visit us",
      hours: "Hours",
      closed: "Closed",
      followUs: "Follow us",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      legalLinks: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
      ],
      copyright: "© {year} {name}. All rights reserved.",
    },
    mobileBar: { call: "Call", whatsapp: "WhatsApp", book: "Book" },
    map: { load: "Show map", title: "Map showing the location of {name}" },
    notFound: {
      eyebrow: "Error 404",
      title: "This page has gone missing.",
      message: "The page you're looking for may have moved. Let's get you back on track.",
      home: "Back to home",
    },
    demoBanner: "Demo site. Sanderling Dental Care is a fictional clinic.",
  },
};
