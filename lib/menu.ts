import {
  buildPlans,
  carePlans,
  storeStartingPrice,
  marketingPackages,
  usd,
} from "./data/plans";
import { industries } from "./data/industries";

/*
 * Main menu: Marketing ▾ · Websites ▾ · Industries ▾ · Work · Pricing · About ·
 * Contact. Prices are read from lib/data/plans.ts so the menu can never
 * disagree with the pricing page.
 */

export type MenuItem = { href: string; label: string; note?: string };

const from = (n: number) => `From $${n.toLocaleString("en-US")}`;
const minBuild = Math.min(...buildPlans.map((p) => p.price));
const minCare = Math.min(...carePlans.map((p) => p.price));

/** Marketing first, in the brief's order: Lead Leak Fix last. */
export const marketingLinks: MenuItem[] = marketingPackages.map((p) => ({
  href: `/marketing/${p.slug}`,
  label: p.name,
  // Short enough for the phone menu; the full price line is on each page.
  note: p.plusAdSpend
    ? `${usd(p.monthly)}/mo + ads`
    : p.setup
      ? `${usd(p.setup)} + ${usd(p.monthly)}/mo`
      : `${usd(p.monthly)}/mo`,
}));

export const websiteLinks: MenuItem[] = [
  { href: "/services/website-design", label: "Website Design", note: from(minBuild) },
  { href: "/services/online-stores", label: "Online Stores", note: from(storeStartingPrice) },
  { href: "/services/care-plans", label: "Care Plans", note: `${from(minCare)}/mo` },
  { href: "/services/ai-lead-capture", label: "AI Lead Capture", note: "Every plan" },
];

/** Short labels for the dropdown; the full names stay on the industry pages. */
const shortName: Record<string, string> = {
  "auto-detailing": "Detailing",
  "landscaping": "Landscaping",
  "med-spas": "Med Spas",
};

export const industryLinks: MenuItem[] = industries.map((i) => ({
  href: `/industries/${i.slug}`,
  label: shortName[i.slug] ?? i.name,
}));

export type MenuGroup = {
  id: string;
  label: string;
  /** Path prefixes that light this menu up as "current". */
  match: string[];
  items: MenuItem[];
  /** Render items as chips (industries) instead of rows with notes. */
  chips?: boolean;
  extra?: MenuItem[];
};

export const menuGroups: MenuGroup[] = [
  {
    id: "marketing",
    label: "Marketing",
    match: ["/marketing"],
    items: marketingLinks,
    extra: [{ href: "/marketing", label: "All marketing" }],
  },
  {
    id: "websites",
    label: "Websites",
    match: ["/services"],
    items: websiteLinks,
    extra: [{ href: "/services", label: "All website services" }],
  },
  {
    id: "industries",
    label: "Industries",
    match: ["/industries", "/roi-calculator"],
    items: industryLinks,
    chips: true,
    extra: [
      { href: "/industries", label: "All industries" },
      { href: "/roi-calculator", label: "ROI calculator" },
    ],
  },
];

/** Plain top-level links beside the menus. */
export const topLinks: MenuItem[] = [
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const navCta = { href: "/contact?plan=lead-leak-audit", label: "Free audit" };
