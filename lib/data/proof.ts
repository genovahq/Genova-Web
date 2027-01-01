/**
 * PROOF / SOCIAL PROOF
 * ---------------------------------------------------------------------------
 * READ THIS BEFORE ADDING ANYTHING HERE.
 *
 * `testimonials` and `caseStudies` ship EMPTY on purpose. Inventing a customer
 * quote, a client name, or a results stat is not a placeholder — it is a false
 * statement of fact about a real business, and for a US company that is an FTC
 * problem, not a design detail. Same goes for "50+ sites launched" style
 * numbers before they're true.
 *
 * Until real ones exist, the UI automatically falls back to `commitments` —
 * promises Genova Web controls and can actually keep. That block is honest,
 * it converts well, and it needs no permission from anyone.
 *
 * TO GO LIVE WITH REAL PROOF:
 *   1. Get written permission from the client to use their name and quote.
 *   2. Add the entry below. The <Proof /> component swaps over automatically
 *      as soon as the array is non-empty — no other file needs editing.
 *   3. For `caseStudies`, only use metrics you can actually evidence from
 *      analytics or Search Console. Round honestly; don't extrapolate.
 */

export type Testimonial = {
  /** Verbatim. Don't tidy a verified review's wording — quote it as written. */
  quote: string;
  name: string;
  /** e.g. "Owner" */
  role?: string;
  business: string;
  /** City is fine; a street address is not necessary and invites mistakes. */
  location?: string;
  /** Where the review lives, e.g. "Google review". */
  source?: string;
  /** Star rating the reviewer gave (1–5), if the source has one. */
  rating?: number;
  /** Slug in `portfolio` below, to pair the quote with the live site. */
  project?: string;
};

export type CaseStudy = {
  slug: string;
  business: string;
  industry: string;
  challenge: string;
  approach: string;
  /** Only evidenced numbers. Leave empty rather than guessing. */
  results: { metric: string; detail: string }[];
  plan: string;
};

// Example shape, kept commented so the format is obvious when real ones arrive:
//
// export const testimonials: Testimonial[] = [
//   {
//     quote: "We went from two calls a week to two a day.",
//     name: "Real Name",
//     business: "Real Business LLC",
//     location: "Orlando, FL",
//   },
// ];

export const testimonials: Testimonial[] = [
  {
    // Verified 5-star Google review, supplied by the owner of Genova Web on
    // 2026-11-21. Spelling and punctuation cleaned at the owner's request
    // (2026-12-09); the reviewer's words are unchanged.
    quote:
      "I am the owner of Showroom Shine, and let me say, Genova is hands down the best online website service I have used. Prices are fair and hid no extra fees. I highly recommend you check out Genova if you yourself are looking for a website to get built!",
    name: "Devin Lee",
    role: "Owner",
    business: "Showroom Shine",
    source: "Google review",
    rating: 5,
    project: "showroom-shine",
  },
];

export const caseStudies: CaseStudy[] = [];

/**
 * PORTFOLIO / SELECTED WORK
 * ---------------------------------------------------------------------------
 * A lighter, visual showcase than `caseStudies`: a screenshot, the business
 * name, an industry tag, and a link to the genuinely live site. No metrics to
 * substantiate, so it's safe the moment an entry is real.
 *
 * SAME RULE AS ABOVE: only real clients who have given permission to be named
 * and linked, and only sites that are actually live. No demos or spec builds
 * presented as client work. Screenshots live in /public/work/<slug>.png.
 */
export type Project = {
  slug: string;
  business: string;
  industry: string;
  /** Live site, absolute https URL. Opens in a new tab. */
  url: string;
  /** Screenshot path under /public, e.g. "/work/showroom-shine.png". */
  image: string;
  alt: string;
};

export const portfolio: Project[] = [
  {
    slug: "showroom-shine",
    business: "Showroom Shine",
    industry: "Mobile detailing",
    url: "https://showroomshine.online",
    image: "/work/showroom-shine.png",
    alt: "Showroom Shine home page, a veteran-owned mobile detailing site serving Tennessee, Kentucky, and Central Florida.",
  },
  {
    slug: "bonsai-tea",
    business: "Bonsai Tea",
    industry: "Boba tea shop",
    url: "https://bonjourbonsai.com",
    image: "/work/bonjour-bonsai.png",
    alt: "Bonsai Tea home page, a Winter Park craft tea and boba shop where every cup is made by hand.",
  },
  {
    slug: "ss-equipment-solutions",
    business: "S&S Equipment Solutions",
    industry: "Fitness & rehab equipment",
    url: "https://www.ssequipsolutions.com",
    image: "/work/ss-equipment-solutions.png",
    alt: "S&S Equipment Solutions home page, commercial and rehab fitness equipment from an authorized Spirit Fitness supplier, delivered and installed.",
  },
  {
    slug: "madamo",
    business: "Madamo",
    industry: "Island sweets & desserts",
    url: "https://madamo-genova-s-projects.vercel.app",
    image: "/work/madamo.png",
    alt: "Madamo home page, handmade peanut tablet and island sweets, with a coming-soon launch notice.",
  },
];

/**
 * Video samples for the "What a shoot with us looks like" section on /work
 * (#shoot). Shot by our own team; captions credit the person, never a client
 * we didn't work with. Empty array hides the section.
 */
export type ShootVideo = {
  slug: string;
  /** Web-compressed MP4 under /public, e.g. "/work/dino-shoot-1.mp4". */
  src: string;
  /** Poster frame shown before play, e.g. "/work/dino-shoot-1.jpg". */
  poster: string;
  /** Accessible description of what the video shows. */
  label: string;
  credit: string;
  /** Vertical (9:16) videos get a narrow card; horizontal go wide. */
  orientation: "vertical" | "horizontal";
  /** Intrinsic size of the compressed file, to reserve space before load. */
  width: number;
  height: number;
};

export const shootVideos: ShootVideo[] = [
  {
    slug: "dino-shoot-1",
    src: "/work/dino-shoot-1.mp4",
    poster: "/work/dino-shoot-1.jpg",
    label: "Promo video for a restaurant and sports bar: guests arriving, toasting at the bar and watching the game.",
    credit: "Shot by Dino Mondesir, Head of Content Production",
    orientation: "horizontal",
    width: 1280,
    height: 720,
  },
];

/**
 * The honest fallback: terms Genova Web sets itself. Every line here is a
 * promise about how the business operates, which is verifiable and safe to
 * publish on day one.
 */
export const commitments: { title: string; body: string }[] = [
  {
    title: "You own everything",
    body:
      "Your website, domain, content and code. Your ad accounts, landing pages and lead data. If you ever leave, you leave with all of it.",
  },
  {
    title: "Websites: 50% up front, 50% on delivery",
    body:
      "You don't pay the balance until you've seen the finished site and signed off on it. The risk is split, not stacked on you.",
  },
  {
    title: "A reply within 24 hours",
    body:
      "On every inquiry, before you're a customer and after. If we're going to sell you fast response times, we should be able to demonstrate one.",
  },
  {
    title: "Revision rounds in every plan",
    body:
      "1 round on Starter, 2 on Growth and 3 on Pro. You see the site, tell us what to change, and we change it. Extra rounds can be added if you need them.",
  },
  {
    title: "Clear terms, no surprises",
    body:
      "Care plans are month to month. All bundles, Booked Meta, Booked Google and Found have a 6-month minimum, and our other marketing packages have a 3-month minimum. After that, they go month to month. We'd rather earn your business every month.",
  },
  {
    title: "No ranking guarantees",
    body:
      "Nobody can promise you a position in Google, and anyone who does is either guessing or lying. We guarantee the work and report exactly what it produced.",
  },
];

/**
 * Spec claims — statements about how the service is structured, not about
 * history or results. Safe to publish immediately.
 */
export const specs = [
  { value: "5 days", label: "Fastest launch (business days)" },
  { value: "24 hr", label: "Reply to every inquiry" },
  { value: "50/50", label: "Payment split" },
  { value: "{buildFrom}", label: "Website builds from" },
];
