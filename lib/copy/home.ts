/*
 * Homepage words. Edited in Sanity (Pages > Home); this file is the fallback
 * and the shape of the Studio form. Prices and package names come from
 * lib/data/plans.ts. {regionName}, {city}, {phone}, {hostingPrice} and
 * {carePrice} are filled in at render time.
 */
export const homeCopy = {
  hero: {
    eyebrow: "Marketing for service businesses · Orlando-based, serving all of {regionName}",
    titleLead: "Get found. Get seen.",
    titleAccent: "Get booked.",
    sub: "Marketing for {regionName} service businesses: ads, Google and instant follow-up on every lead, run by one team in {city}.",
    secondaryCta: "See pricing",
  },
  marquee: ["GET FOUND", "GET SEEN", "GET BOOKED", "GOOGLE ADS", "META ADS", "INSTANT FOLLOW-UP", "REVIEWS", "CUSTOM WEBSITES"],
  marketing: {
    kicker: "Get booked",
    title: "More customers, from the channels they already use.",
    individualTitle: "Individual plans",
    cardLink: "See what’s included",
    auditKicker: "Free",
    allLink: "All marketing packages",
    pricingLink: "Marketing pricing and fine print",
  },
  work: {
    kicker: "Live right now",
    title: "Real businesses. Real sites.",
    link: "See all our work",
  },
  team: {
    title: "Meet the leadership.",
    link: "About Genova",
  },
  websites: {
    kicker: "Get seen",
    titleLead: "A website that makes you look",
    titleAccent: "as good as your work.",
    lead: "Every site is custom made: designed and coded from scratch for your business. Professional, fast and built to make a strong first impression.",
    panels: [
      {
        slug: "website",
        name: "Website Design",
        kicker: "Custom-built for you",
        body: "Designed and coded from scratch around your business, your brand and your customers. Fast, professional and built to make a strong first impression.",
        points: ["Custom design and code", "Mobile-first and fast", "Live in as little as 5 business days"],
      },
      {
        slug: "stores",
        name: "Online Stores",
        kicker: "Custom-coded on Shopify",
        body: "A store designed around your brand, not a theme everyone else is using. Secure checkout, shipping and tax set up, and a catalog that's easy to run.",
        points: ["Custom-coded Shopify theme", "Cards, Apple Pay & Google Pay", "Product SEO built in"],
      },
      {
        slug: "leads",
        name: "Lead Leak Fix add-on",
        kicker: "Add to any build",
        body: "Instant text and email replies to every lead, missed-call text-back, online booking and follow-ups, so the people who find your site get answered right away.",
        points: ["Instant replies, day or night", "Missed-call text-back", "Booking link and follow-ups"],
      },
      {
        slug: "care",
        name: "Care Plans",
        kicker: "After launch",
        body: "Hosting, backups, security and monitoring handled, plus small content edits on Genova Care. Month to month, cancel any time.",
        points: ["Managed hosting & backups", "Site monitoring", "Small content edits"],
      },
    ],
  },
  why: {
    title: "Promises we can actually keep.",
  },
  process: {
    kicker: "How a website build works",
    title: "From first call to a custom site, in as little as 5 business days.",
    steps: [
      { n: "01", t: "Quick intake", b: "A short 10-question form. Ten minutes of your time gives us everything we need to design your site." },
      { n: "02", t: "We build", b: "You run your business. We design and code your site from scratch around your brand." },
      { n: "03", t: "You review", b: "We send a preview link. You tell us what to change. We make it exactly right." },
      { n: "04", t: "Go live", b: "We launch your site. You own all of it: the site, the code and the domain." },
    ],
  },
  pricing: {
    kicker: "Website packages",
    title: "Custom websites, published prices.",
    compareLink: "Compare website features, care plans and rush delivery",
    alternativesLink: "See how we compare to DIY builders and agencies",
  },
  faq: {
    title: "Questions, answered straight.",
    items: [
      {
        q: "Who pays for the ads?",
        a: "You do, directly to Google or Meta, on your own card. We never mark up ad spend, and you own your ad accounts, landing pages and data.",
      },
      {
        q: "Is there a contract on marketing?",
        a: "All bundles, Booked Meta, Booked Google and Found have a 6-month minimum. The other marketing packages have a 3-month minimum. After that, they go month to month.",
      },
      {
        q: "What does a website build include?",
        a: "Custom design, build and launch, with no setup fee and no launch charge. Custom copywriting for every page is included on Growth and Pro. Pro also includes an instant AI reply and a self-booking link.",
      },
      {
        q: "Do I have to take a care plan with my website?",
        a: "No. Every website plan is a one-time build. Hosting on its own is {hostingPrice}; Genova Care at {carePrice} adds monitoring, small content edits and a quarterly check-in.",
      },
      {
        q: "Who owns the website when it's done?",
        a: "You do: the site, the code, the content, and the domain. Nothing is held back as leverage.",
      },
    ],
  },
  final: {
    titleLead: "Get found. Get seen.",
    titleAccent: "Get booked.",
    sub: "Find out where your leads are slipping through. The audit is free and takes us about 15 minutes. Orlando-based, serving all of {regionName}.",
    callPrefix: "Call",
  },
};
