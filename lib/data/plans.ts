export type Plan = {
  slug: string;
  name: string;
  price: number;
  priceLabel: string;
  cadence?: string;
  timeline: string;
  /** Page allowance, shown as a badge on the card. */
  scope?: string;
  pitch: string;
  featured?: boolean;
  badge?: string;
  features: { text: string; ai?: boolean }[];
  cta: string;
  /** Soft upsell line rendered under the CTA. */
  footnote?: string;
  /** External CTA (e.g. a Cal.com booking page) instead of the contact form. */
  href?: string;
};

/** "$1,250" style money label, used everywhere a price is printed. */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Build packages. */
export const buildPlans: Plan[] = [
  {
    slug: "starter",
    name: "Starter",
    price: 750,
    priceLabel: "$750",
    timeline: "Live in 5–7 business days",
    scope: "2 pages",
    pitch: "A custom site for businesses that need to look professional online, fast.",
    cta: "Start with Starter",
    footnote:
      "Keep it running smoothly. Add Genova Care for $149/mo. Hosting, security, and peace of mind so your site's always working. Cancel anytime.",
    features: [
      { text: "Custom-designed, professional website (never a template)" },
      { text: "Optimized for every device" },
      {
        text: "AI Lead Capture Assistant, inquiries sent straight to your email",
        ai: true,
      },
      { text: "Click-to-call & Google Maps" },
      { text: "SEO foundation, built to be found on Google" },
      { text: "Website visitor analytics" },
      { text: "14 days of post-launch support" },
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    price: 2000,
    priceLabel: "$2,000",
    timeline: "Live in 7–10 business days",
    scope: "Up to 5 pages",
    pitch: "A custom site that covers every service you offer, set up properly on Google.",
    featured: true,
    badge: "Most Popular",
    cta: "Choose Growth",
    features: [
      { text: "Everything in Starter" },
      { text: "A dedicated page for each service you offer" },
      { text: "Google Business Profile setup" },
      { text: 'Local search setup, designed to win "near me" searches' },
      { text: "Professional copywriting for every page" },
      { text: "Customer reviews section" },
      { text: "Organized lead inbox + instant alerts", ai: true },
      { text: "30 days of support" },
    ],
  },
  {
    slug: "pro",
    name: "Pro",
    price: 3500,
    priceLabel: "$3,500",
    timeline: "Live in 10–14 business days",
    scope: "Up to 10 pages",
    pitch:
      "Premium custom design, built, optimized and looked after for you, so you never have to touch it.",
    cta: "Go Pro",
    features: [
      { text: "Everything in Growth" },
      { text: "Premium custom design & brand polish" },
      { text: "Multi-location & service-area pages" },
      { text: "Advanced SEO foundation: technical, local & on-page setup" },
      { text: "Google Search Console setup & connection" },
      {
        text: "3 months of Genova Care included (a $447 value)",
        ai: true,
      },
      { text: "Priority delivery & launch support" },
    ],
  },
];

/** Monthly options: hosting on its own, or full care. Both month to month. */
export const carePlans: Plan[] = [
  {
    slug: "hosting",
    name: "Hosting only",
    price: 50,
    priceLabel: "$50",
    cadence: "/mo",
    timeline: "Month to month",
    pitch: "Keep it online and secure. Nothing more.",
    cta: "Add hosting",
    features: [
      { text: "Managed hosting & SSL" },
      { text: "Daily backups" },
      { text: "Uptime monitoring" },
    ],
  },
  {
    slug: "care",
    name: "Genova Care",
    price: 149,
    priceLabel: "$149",
    cadence: "/mo",
    timeline: "Month to month",
    pitch: "Keep it online, secure, and handled, so you never think about it.",
    featured: true,
    badge: "Recommended",
    cta: "Add Genova Care",
    features: [
      { text: "Everything in hosting: managed hosting, SSL, daily backups, uptime monitoring" },
      {
        text: "Lead-system monitoring: if your AI lead capture breaks, we catch it and fix it",
        ai: true,
      },
      { text: "Unlimited content edits" },
      { text: "Quarterly check-in: a quick look at what's working and what to fix next" },
    ],
  },
];

/**
 * Online store builds are quoted, not tiered — catalog size, variants and
 * integrations swing the scope too much for a fixed card. This is the floor
 * shown in the menu and on /services/online-stores. Change it here only.
 */
export const storePlans: Plan[] = [
  {
    slug: "launch-store",
    name: "Launch Store",
    price: 4000,
    priceLabel: "$4,000",
    timeline: "2–3 weeks",
    scope: "Up to 100 products",
    pitch:
      "A custom-coded Shopify store designed around your brand, for businesses ready to start selling online.",
    features: [
      { text: "Custom-coded Shopify theme, designed to your brand" },
      { text: "Up to 100 products imported and organized" },
      { text: "Cards, Apple Pay & Google Pay checkout" },
      { text: "Shipping rates and sales tax set up" },
      { text: "Quote requests for big-ticket items", ai: true },
      { text: "Product SEO + product schema" },
      { text: "2 revision rounds · walkthrough video" },
      { text: "30 days of post-launch support" },
    ],
    cta: "Start a Launch Store",
  },
  {
    slug: "custom-store",
    name: "Custom Store",
    price: 7500,
    priceLabel: "$7,500",
    timeline: "3–5 weeks",
    scope: "Up to 250 products",
    featured: true,
    badge: "Fully bespoke",
    pitch:
      "Every page designed from scratch, for brands where the store is the business, or bigger catalogs.",
    features: [
      { text: "Everything in Launch Store" },
      { text: "Home, collection & product layouts designed from scratch" },
      { text: "Up to 250 products imported and organized" },
      { text: "Wholesale / B2B pricing and quote workflows", ai: true },
      { text: "Email capture + abandoned-cart setup" },
      { text: "Full product SEO across the catalog" },
      { text: "3 revision rounds" },
      { text: "60 days of post-launch support" },
    ],
    cta: "Start a Custom Store",
  },
  {
    slug: "signature-store",
    name: "Signature",
    price: 12000,
    priceLabel: "$12,000+",
    timeline: "Custom timeline",
    scope: "Any catalog size",
    pitch:
      "For brand relaunches and stores with real complexity, scoped on a call, priced to the project.",
    features: [
      { text: "Everything in Custom Store" },
      { text: "Fully custom or headless build" },
      { text: "Migration from WooCommerce, Wix, Squarespace & more" },
      { text: "Inventory, POS or ERP integrations", ai: true },
      { text: "Brand relaunch: identity, photo & video" },
      { text: "Unlimited products" },
    ],
    cta: "Book a call",
    href: "https://cal.com/genovaweb/discovery",
    footnote: "Final price depends on scope. We'll quote it after a call.",
  },
];

/**
 * The floor shown in the menu ("From $4,000"), the service page hero and the
 * pricing FAQ. Derived from the first store tier so there's one number to change.
 */
export const storeStartingPrice = storePlans[0].price;

/** Catalog import beyond the products a store tier includes. */
export const catalogImport = { perProduct: 1, minimum: 150 };

/**
 * Store Care is separate from Genova Care: store owners need product, banner
 * and promo updates, not just site edits. The client pays Shopify directly.
 */
export const storeCare = { price: 299, hours: 3 };

export const rushOptions = [
  { plan: "Starter", surcharge: "+$200", timeline: "3–4 days" },
  { plan: "Growth", surcharge: "+$300", timeline: "5–6 days" },
  { plan: "Pro", surcharge: "+$500", timeline: "7 days" },
];

/**
 * Feature matrix for the /pricing comparison table.
 * `value` of true/false renders a check/dash; a string renders as-is.
 */
export const comparisonRows: {
  group: string;
  rows: { label: string; starter: boolean | string; growth: boolean | string; pro: boolean | string }[];
}[] = [
  {
    group: "The website",
    rows: [
      { label: "Custom-built, mobile-first site", starter: true, growth: true, pro: true },
      { label: "Designed from scratch, never a template", starter: true, growth: true, pro: true },
      { label: "Pages included", starter: "2 pages", growth: "Up to 5 pages", pro: "Up to 10 pages" },
      { label: "A page per service you offer", starter: false, growth: true, pro: true },
      { label: "Professional copywriting", starter: false, growth: true, pro: true },
      { label: "Premium custom design & brand polish", starter: false, growth: false, pro: true },
    ],
  },
  {
    group: "Getting found",
    rows: [
      { label: "SEO foundation (titles, schema, sitemap)", starter: true, growth: true, pro: true },
      { label: "Google Business Profile setup", starter: false, growth: true, pro: true },
      { label: '"Near me" local search setup', starter: false, growth: true, pro: true },
      { label: "Multi-location & service-area pages", starter: false, growth: false, pro: true },
      { label: "Google Search Console setup & connection", starter: false, growth: false, pro: true },
    ],
  },
  {
    group: "Getting in touch",
    rows: [
      { label: "AI Lead Capture Assistant", starter: true, growth: true, pro: true },
      { label: "Instant email alerts", starter: true, growth: true, pro: true },
      { label: "Click-to-call & Google Maps", starter: true, growth: true, pro: true },
      { label: "Organized lead inbox", starter: false, growth: true, pro: true },
      { label: "Customer reviews section", starter: false, growth: true, pro: true },
    ],
  },
  {
    group: "After launch",
    rows: [
      { label: "Post-launch support", starter: "14 days", growth: "30 days", pro: "Priority" },
      { label: "Visitor analytics", starter: true, growth: true, pro: true },
      { label: "Genova Care included", starter: false, growth: false, pro: "3 months" },
      // Ongoing monitoring and content edits reach Pro clients through the
      // included 3 months of Genova Care, not as separate Pro line items.
      { label: "Lead-system monitoring", starter: false, growth: false, pro: "Via Care" },
      { label: "Hosting after launch", starter: "$50/mo or Care", growth: "$50/mo or Care", pro: "Included 3 mo" },
    ],
  },
];

/**
 * Honest, factual comparison — every claim is about how the offer is
 * structured, not about results.
 *
 * NOTE: the cost rows deliberately avoid framing a monthly fee as the bad
 * outcome ("$20–$60/mo forever" used to sit here). Genova sells a $149/mo care
 * plan, so an argument that recurring cost is inherently a trap argues against
 * our own product. The real distinction is what you get for it and whether
 * it's optional — so that's what these rows compare.
 */
const minBuild = Math.min(...buildPlans.map((p) => p.price));
const maxBuild = Math.max(...buildPlans.map((p) => p.price));
const minCare = Math.min(...carePlans.map((p) => p.price));

/**
 * One agency price claim, used everywhere the site compares against agencies
 * (this table, the About page, the Orlando and city FAQs). Keep them in step.
 */
export const agencyBuildRange = "$5,000 to $15,000";

/** "$750 to $3,500": the website build range, for FAQs and city pages. */
export const buildRange = `${usd(minBuild)} to ${usd(maxBuild)}`;

export type ComparisonRow = {
  label: string;
  genova: string;
  diy: string;
  agency: string;
};

/*
 * Genova vs DIY builders vs traditional agencies, shown on /pricing.
 * Prices are read from the plan data so the table can't drift from the cards.
 * Agency cells say "often" or "varies": agencies differ, and the table
 * shouldn't claim they all work one way. No em dashes (site rule).
 */
export const alternativeComparison: ComparisonRow[] = [
  {
    label: "Who builds it",
    genova: "We do: custom design, copy and launch",
    diy: "You do, on a template everyone else uses",
    agency: "An assigned team",
  },
  {
    label: "Time to launch",
    genova: "As little as 5 business days",
    diy: "However long you have spare",
    agency: "Often 6 to 12 weeks",
  },
  {
    label: "Website cost",
    genova: `${usd(minBuild)} to ${usd(maxBuild)}, one time`,
    diy: "Your evenings and weekends",
    agency: `Often ${agencyBuildRange}`,
  },
  {
    label: "Online store",
    genova: `Custom online stores from ${usd(storeStartingPrice)}, built on Shopify`,
    diy: "A theme you set up yourself",
    agency: "A separate, larger quote",
  },
  {
    label: "How you pay",
    genova: "50% up front, 50% when you approve it",
    diy: "A monthly subscription",
    agency: "Varies by contract",
  },
  {
    label: "Lead capture",
    genova: "AI lead capture in every plan",
    diy: "A contact form that emails you",
    agency: "Usually an add-on",
  },
  {
    label: "Local SEO",
    genova: "Built in from Growth up",
    diy: "Your responsibility",
    agency: "Often a separate retainer",
  },
  {
    label: "After launch",
    genova: `${usd(minCare)}/mo hosting; care plans optional, never required`,
    diy: "Platform fees, plus your time",
    agency: "Retainer, usually required",
  },
  {
    label: "Who owns it",
    genova: "You do: site, code and domain",
    diy: "You rent the platform",
    agency: "Varies by contract",
  },
];

/* ==========================================================================
 * MARKETING (Release A, Dec 2026)
 * Every marketing package, price and inclusion lives here. Pages, menu,
 * homepage cards, pricing cards, schema and the intake form all read these.
 * NEVER add: ad spend minimums or budgets, pilot / pay-per-booking offers,
 * commitment discounts, or unreleased packages (no "coming soon").
 * ========================================================================== */


export type MarketingPackage = {
  slug: string;
  name: string;
  /** One-line promise used on cards, menu and page hero. */
  promise: string;
  monthly: number;
  setup?: number;
  /** Ad spend is billed by Google/Meta directly, on top of the fee. */
  plusAdSpend?: boolean;
  minimumMonths: number;
  /** Shown as a card on the homepage. Found stays off it by design. */
  onHomepage: boolean;
  /** The 3 bullets the pricing page shows. */
  topBullets: [string, string, string];
  /** The full list, shown on the package's own page. */
  included: string[];
};

export const marketingPackages: MarketingPackage[] = [
  {
    slug: "booked-meta",
    name: "Booked Meta",
    promise: "Fill your calendar from Facebook and Instagram.",
    monthly: 1295,
    setup: 1150,
    plusAdSpend: true,
    minimumMonths: 3,
    onHomepage: true,
    topBullets: [
      "Meta lead campaigns with instant reply to every lead",
      "4 to 6 new ads a month built from your job photos and video",
      "Monthly report focused on booked appointments",
    ],
    included: [
      "Meta lead campaigns (instant forms or a landing page)",
      "Instant reply to every lead, booking link, missed-call text-back",
      "Retargeting for people who engaged but didn't book",
      "4 to 6 new ads a month built from your job photos and video",
      "Lead tracking and a monthly report focused on booked appointments",
    ],
  },
  {
    slug: "booked-google",
    name: "Booked Google",
    promise: "Show up when customers search, and book them before your competitors call back.",
    monthly: 1295,
    setup: 1150,
    plusAdSpend: true,
    minimumMonths: 3,
    onHomepage: true,
    topBullets: [
      "Google Search ads with a landing page for each core service",
      "Instant reply to every ad lead, booking link, missed-call text-back",
      "Monthly report focused on booked jobs",
    ],
    included: [
      "Google Search ads",
      "A landing page for each core service",
      "Instant reply to every ad lead, booking link, missed-call text-back",
      "Call and form tracking",
      "Monthly optimization and a monthly report focused on booked jobs",
    ],
  },
  {
    slug: "booked-lsa",
    name: "Booked LSA",
    promise: "Get the Google Guaranteed badge and show up at the very top of Google.",
    monthly: 425,
    plusAdSpend: true,
    minimumMonths: 3,
    onHomepage: true,
    topBullets: [
      "Local Services Ads setup and Google verification",
      "Budget pacing and lead rating so Google sends better leads",
      "Review requests to strengthen your ranking",
    ],
    included: [
      "Local Services Ads setup and Google verification",
      "Profile management: services, service area, hours, photos",
      "Budget pacing and lead rating so Google sends better leads",
      "Review requests to strengthen your ranking",
      "Monthly report",
      "Pairs with Lead Leak Fix to answer every lead instantly",
    ],
  },
  {
    slug: "found",
    name: "Found",
    promise: "Get found on Google Maps, Google search and AI search.",
    monthly: 1500,
    minimumMonths: 6,
    onHomepage: false,
    topBullets: [
      "Local SEO: new service and city pages every month",
      "AI search visibility (ChatGPT, Gemini, Google AI Overviews)",
      "Google Business Profile management: weekly posts, photos, Q&A",
    ],
    included: [
      "Local SEO: new service and city pages every month",
      "AI search visibility (ChatGPT, Gemini, Google AI Overviews)",
      "Google Business Profile management: weekly posts, photos, Q&A",
      "Review requests and monitoring",
      "Genova Care included",
      "Monthly report",
    ],
  },
  {
    slug: "lead-leak-fix",
    name: "Lead Leak Fix",
    promise: "Stop losing the leads you already get.",
    monthly: 475,
    setup: 1250,
    minimumMonths: 3,
    onHomepage: true,
    topBullets: [
      "Instant text and email reply to every new lead, day or night",
      "Missed-call text-back on your business number",
      "Online booking link and automatic follow-ups",
    ],
    included: [
      "Instant text and email reply to every new lead, day or night",
      "Missed-call text-back on your business number",
      "Online booking link so leads schedule themselves",
      "Automatic follow-ups for leads who don't book",
      "Review requests after every job",
      "Branded lead inbox with every lead in one place",
      "Live in about two weeks; the monthly fee covers texting, phone and upkeep",
    ],
  },
];

export const getMarketingPackage = (slug: string) =>
  marketingPackages.find((p) => p.slug === slug);

/** "$1,295/mo + ad spend" */
export const monthlyLabel = (p: MarketingPackage) =>
  `${usd(p.monthly)}/mo${p.plusAdSpend ? " + ad spend" : ""}`;

/** "$1,250 setup + $475/mo", "$1,295/mo + ad spend", "$1,500/mo" */
export const fullPriceLabel = (p: MarketingPackage) =>
  p.setup && !p.plusAdSpend
    ? `${usd(p.setup)} setup + ${usd(p.monthly)}/mo`
    : monthlyLabel(p);

export const minimumLabel = (p: MarketingPackage) =>
  `${p.minimumMonths}-month minimum, then month to month`;

export const marketingFrom = Math.min(...marketingPackages.map((p) => p.monthly));

/** The free front-door offer. Used on the homepage, Lead Leak Fix page and contact form. */
export const leadLeakAudit = {
  slug: "lead-leak-audit",
  name: "Free Lead Leak Audit",
  cta: "Get a free Lead Leak Audit",
  body:
    "We'll test how fast your business responds to a new lead (form, after-hours call, booking) and show you exactly where leads slip through. Free, takes 15 minutes on our side.",
};

/** One-time services. */
export const oneTimeServices = [
  {
    slug: "ad-launch-setup",
    name: "Ad Launch Setup",
    price: 1500,
    priceLabel: `${usd(1500)} + ad spend`,
    promise: "Your first campaign, built and launched in your own ad account.",
    body:
      "We build and launch your first campaign in your own ad account (research, one landing page with instant reply and booking, tracking), check in at 30 days, and hand you a run-it-yourself guide.",
    credit: `${usd(750)} off your first month if you move to Booked Meta or Booked Google within 30 days.`,
  },
  {
    slug: "content-day",
    name: "Content Day",
    price: 2500,
    priceLabel: usd(2500),
    promise: "A season of content from one shoot.",
    body:
      "A planning call, a 3-hour on-location shoot (video, photo, drone), 8 edited short-form videos and 20 to 30 edited photos sized for your website, social and ads.",
  },
];

/** Ad management fee is flat up to this spend; above it, a percentage of the excess. */
export const adSpendTier = { flatUpTo: 10000, percentAbove: 10 };

export const marketingFinePrint: { q: string; a: string }[] = [
  {
    q: "Who pays for the ads?",
    a: "You do, directly to Google or Meta, on your own card. We never mark up ad spend, and we recommend a budget on the strategy call.",
  },
  {
    q: "Is the management fee flat?",
    a: `Yes, up to ${usd(adSpendTier.flatUpTo)}/mo in ad spend. Above that, it's ${adSpendTier.percentAbove}% of the spend over ${usd(adSpendTier.flatUpTo)}.`,
  },
  {
    q: "Who owns the ad accounts?",
    a: "You do: the ad accounts, the landing pages and the data. If you ever leave, all of it stays with you.",
  },
  {
    q: "Is there a contract?",
    a: "Marketing packages have a 3-month minimum (6 on Found), then they go month to month.",
  },
  {
    q: "Booked Meta or Booked Google?",
    a: "They're the same price. On the strategy call we recommend the platform that fits your business: Google when people search for what you do right when they need it, Meta when your work sells itself in photos and video.",
  },
];
