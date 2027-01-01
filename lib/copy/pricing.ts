/*
 * /pricing words. Edited in Sanity (Pages > Pricing); this file is the fallback.
 * Prices, packages, the comparison table, the marketing fine print and the
 * page's SEO title (which quotes prices) stay in lib/data/plans.ts.
 */
export const pricingCopy = {
  hero: {
    eyebrow: "Pricing",
    titleLead: "Clear prices. ",
    titleAccent: "No surprises on the invoice.",
    sub: "Marketing packages billed monthly, with ad spend paid straight to Google or Meta and never marked up. Custom websites as a one-time build, 50% up front and 50% on delivery.",
    cta: "Marketing packages",
    secondaryCta: "Website packages",
  },
  marketing: {
    kicker: "Get booked",
    bundlesTitle: "Bundles.",
    bundlesLead: "Your website, your marketing and your follow-up in one monthly price.",
    individualTitle: "Individual plans",
    lead: "Booked Meta and Booked Google are the same price; on the strategy call we recommend the platform that fits your business. Ad spend is paid directly to Google or Meta, never marked up.",
    auditLead: "Not sure where leads are slipping?",
  },
  oneTime: {
    kicker: "One-time",
    title: "Start with a single project.",
    sampleLink: "See a sample",
  },
  websites: {
    kicker: "Get seen",
    title: "Custom websites.",
    lead: "Every site is custom made: designed and coded from scratch for your business. Every plan is a complete, finished website; the difference is how much ground it covers.",
    rushLead: "Need it sooner?",
    rushPrefix: "Rush delivery available:",
    timelineNote: "Most projects launch sooner. Timelines depend on how quickly content, photos, and feedback are provided.",
  },
  compare: {
    kicker: "Line by line",
    title: "Exactly what's in each website plan.",
    lead: "No asterisks. If it's in the table, it's in the price.",
  },
  calculator: {
    kicker: "Work out the maths",
    title: "What is one extra customer a month worth to you?",
    body: "Enter your average job value and close rate, and see what a few extra booked jobs are worth per year. Your numbers, no assumptions from us.",
    cta: "Open the ROI calculator",
  },
  care: {
    kicker: "Ongoing care",
    title: "Launch is day one. Staying online is every day after.",
    lead: "Optional, month to month, cancel any time. You own the website either way.",
    note: "You keep the website no matter what. Both are month to month, no contract. If we’re not earning it, you leave and take everything with you.",
  },
  alternatives: {
    kicker: "The alternatives",
    title: "Websites: build it yourself, hire an agency, or Genova Web.",
    lead: "If you have time and patience but no budget, a DIY builder is a reasonable start. If you need enterprise systems, hire an agency. Here's where we actually fit.",
  },
  faq: {
    kicker: "Questions",
    title: "Pricing questions, answered straight.",
    /** Shown after the marketing fine print, which comes from lib/data/plans.ts. */
    websiteItems: [
      {
        q: "What does a website include?",
        a: "Custom design, build and launch on every plan. Custom copywriting for every page is included on Growth and Pro. 50% up front, 50% once you've approved the finished site. No setup or launch fees.",
      },
      {
        q: "Do I need a care plan?",
        a: "No. Hosting is {hostingPrice} on its own. Genova Care at {carePrice} adds monitoring, small content edits and a quarterly check-in. Both are month to month.",
      },
      {
        q: "Who owns the website?",
        a: "You do: the site, the code, the content and the domain.",
      },
    ],
  },
  final: {
    titleLead: "Know what it costs. ",
    titleAccent: "Now find out what it’s worth.",
    sub: "Tell us about your business and we'll come back within 24 hours with a straight quote and an honest recommendation on what you actually need.",
    secondaryLabel: "Get a quote",
  },
};
