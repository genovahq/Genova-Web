/*
 * Page copy for the Marketing package pages (/marketing/[slug]).
 * Prices, minimums and the "what's included" lists live in lib/data/plans.ts:
 * this file only holds words. Site rules: no em dashes, no invented stats or
 * results, no trade names, no ranking guarantees.
 */

export type MarketingCopy = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  howItWorks: { t: string; b: string }[];
  faq: { q: string; a: string }[];
};

export const marketingCopy: MarketingCopy[] = [
  {
    slug: "booked-meta",
    metaTitle: "Facebook & Instagram Ads for Service Businesses | Booked Meta",
    metaDescription:
      "Booked Meta: Meta lead campaigns, fresh ads every month, instant reply to every lead and a report focused on booked appointments. Orlando-based, serving all of Florida.",
    kicker: "Booked Meta",
    h1: "Fill your calendar from Facebook and Instagram.",
    lead:
      "Your best work deserves to be seen by the people who live near you. We run the campaigns, build the ads from your own job photos and video, and answer every lead the second it comes in.",
    howItWorks: [
      { t: "Strategy call", b: "We learn your services, your area and what a booked job is worth to you, then recommend a budget." },
      { t: "Setup", b: "Campaigns, lead forms or a landing page, instant reply, booking link and tracking, all built in your own ad account." },
      { t: "Launch and refresh", b: "Ads go live, and 4 to 6 new ones ship every month so your audience never sees the same thing twice." },
      { t: "Monthly report", b: "One report, focused on what matters: how many appointments got booked." },
    ],
    faq: [
      { q: "Do I need great photos?", a: "Your real job photos and phone video are usually the best ad material there is. We turn them into ads. If you want a library of pro content, add a Content Day." },
      { q: "What happens when a lead comes in?", a: "They get an instant reply with your booking link, and you get the lead in your inbox. Missed calls get a text back automatically." },
      { q: "How fast will I see leads?", a: "Ads go live as soon as setup is done. How fast leads follow depends on your market and budget, so we won't promise a number we can't stand behind." },
    ],
  },
  {
    slug: "booked-google",
    metaTitle: "Google Ads Management for Service Businesses | Booked Google",
    metaDescription:
      "Booked Google: Google Search ads, a landing page for each core service, instant reply to every lead and call tracking. Orlando-based, serving all of Florida.",
    kicker: "Booked Google",
    h1: "Show up when customers search. Book them before your competitors call back.",
    lead:
      "When someone searches for what you do, they need it now. We put you in front of them with Google Search ads and a page built for that exact service, then reply to the lead instantly so the job is yours.",
    howItWorks: [
      { t: "Strategy call", b: "We map your core services and service area, and recommend a budget." },
      { t: "Setup", b: "Search campaigns, one landing page per core service, instant reply, booking link, and call and form tracking." },
      { t: "Optimize", b: "Every month we cut wasted spend, sharpen keywords and test what gets more bookings." },
      { t: "Monthly report", b: "Plain English, focused on booked jobs, not clicks." },
    ],
    faq: [
      { q: "Why a landing page for each service?", a: "Someone searching for one service should land on a page about that service, with one clear way to book. It's simply a better experience than dumping them on a homepage." },
      { q: "Do you track phone calls?", a: "Yes. Calls and form fills are both tracked, so the report shows where your bookings actually came from." },
      { q: "Can you guarantee the top spot?", a: "No one honestly can. Google sets ad position in a live auction. What we control is a tight campaign, a strong page and an instant reply." },
    ],
  },
  {
    slug: "booked-lsa",
    metaTitle: "Google Local Services Ads Management | Booked LSA",
    metaDescription:
      "Booked LSA: Google Local Services Ads setup, verification, profile management, budget pacing and lead rating. Orlando-based, serving all of Florida.",
    kicker: "Booked LSA",
    h1: "Get the Google Guaranteed badge and show up at the very top of Google.",
    lead:
      "Local Services Ads sit above everything else on Google, and you pay per lead, not per click. We handle the setup, the verification and the weekly upkeep that keeps Google sending you good leads.",
    howItWorks: [
      { t: "Setup and verification", b: "We set up your Local Services profile and walk you through Google's verification." },
      { t: "Profile management", b: "Services, service area, hours and photos kept accurate and complete." },
      { t: "Pacing and lead rating", b: "We pace your budget and rate every lead, which teaches Google what a good lead looks like for you." },
      { t: "Reviews and reporting", b: "Review requests strengthen your ranking, and a monthly report shows what came in." },
    ],
    faq: [
      { q: "Is the Google Guaranteed badge automatic?", a: "It comes with passing Google's verification, which Google controls. We prepare everything and guide you through it." },
      { q: "How is this different from Booked Google?", a: "Local Services Ads are a separate Google product with pay-per-lead pricing and a badge. Booked Google runs Search ads with your own landing pages. Some businesses run both." },
      { q: "What does Lead Leak Fix add?", a: "Instant replies and missed-call text-back on every lead, so the leads Google sends you get answered right away, day or night." },
    ],
  },
  {
    slug: "found",
    metaTitle: "Local SEO & AI Search Visibility | Found",
    metaDescription:
      "Found: monthly local SEO, Google Business Profile management, AI search visibility and review monitoring. Orlando-based, serving all of Florida.",
    kicker: "Found",
    h1: "Get found on Google Maps, Google search and AI search.",
    lead:
      "Ads stop the moment you stop paying. Being found doesn't. Every month we add pages, keep your Google Business Profile active and make sure AI search tools can describe what you do.",
    howItWorks: [
      { t: "Audit", b: "We look at your profile, your site and your competitors in your area." },
      { t: "Monthly pages", b: "New service and city pages every month, written for real people and structured for search." },
      { t: "Profile and reviews", b: "Weekly Google Business Profile posts, photos and Q&A, plus review requests and monitoring." },
      { t: "Monthly report", b: "What we shipped, where you show up, and what's next." },
    ],
    faq: [
      { q: "Why a 6-month minimum?", a: "Search takes time to respond. Six months is the honest window to judge it." },
      { q: "Can you guarantee rankings?", a: "No. No one can promise a ranking position, and anyone who does is guessing. We do the work that search rewards and report on it openly." },
      { q: "What is AI search visibility?", a: "Tools like ChatGPT, Gemini and Google AI Overviews now answer local questions. We make sure your business information is clear, consistent and easy for them to read." },
    ],
  },
  {
    slug: "seen",
    metaTitle: "Monthly Video, Photo & Social Posting | Seen",
    metaDescription:
      "Seen: a monthly on-location shoot, 8 short-form videos, 20+ edited photos, social and Nextdoor posting, and review management. Orlando-based, serving all of Florida.",
    kicker: "Seen",
    h1: "Show up in their feed every week, not just when they search.",
    lead:
      "Most people aren't searching for you today. We film your real work every month, edit it and post it for you, so they already know your name when they need what you do.",
    howItWorks: [
      { t: "Strategy call", b: "We learn your services, your area and the kind of work you want more people to see." },
      { t: "Monthly shoot", b: "One on-location shoot a month with video, photo and drone, so there's always something new to post." },
      { t: "Edit", b: "Each month's footage becomes 8 short-form videos and 20+ edited photos." },
      { t: "Post and manage", b: "We post to your social accounts and Nextdoor, and manage your reviews." },
    ],
    faq: [
      { q: "Whose accounts do you post on?", a: "Yours. Everything goes out on your own social accounts, so the audience you build stays with you." },
      { q: "How is this different from a Content Day?", a: "A Content Day is a single shoot, and you do the posting. Seen is a new shoot every month, plus the editing, posting and review management." },
      { q: "Does Seen include paid ads?", a: "No. Seen covers content, posting and reviews. If you want paid campaigns on Facebook and Instagram too, that's Booked Meta." },
    ],
  },
  {
    slug: "lead-leak-fix",
    metaTitle: "Instant Lead Response & Missed-Call Text-Back | Lead Leak Fix",
    metaDescription:
      "Lead Leak Fix: instant text and email reply to every lead, missed-call text-back, online booking, follow-ups and review requests. Live in about two weeks.",
    kicker: "Lead Leak Fix",
    h1: "Stop losing the leads you already get.",
    lead:
      "Most businesses don't need more leads first. They need to answer the ones they already get, fast, every time, even at 9pm on a Sunday. We set that up for you.",
    howItWorks: [
      { t: "Free Lead Leak Audit", b: "We test how fast you respond to a form, an after-hours call and a booking, and show you where leads slip through." },
      { t: "Build", b: "Instant replies, missed-call text-back, booking link, follow-ups and review requests, wired to your business number." },
      { t: "Go live", b: "Live in about two weeks, with every lead in one branded inbox." },
      { t: "Keep it running", b: "The monthly fee covers texting, phone and upkeep, so it keeps working without you touching it." },
    ],
    faq: [
      { q: "Do I need a new phone number?", a: "No. Missed-call text-back works on your existing business number." },
      { q: "Does it work with my website?", a: "Yes. Your site's forms connect to it, whether we built the site or not." },
      { q: "What does the audit cost?", a: "Nothing. It takes us about 15 minutes, and you get a clear picture of where leads are slipping through, whether or not you work with us." },
    ],
  },
];

export const getMarketingCopy = (slug: string) => marketingCopy.find((m) => m.slug === slug);
