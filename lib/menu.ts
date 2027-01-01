import { marketingPackages } from "./data/plans";
import { industries } from "./data/industries";

/*
 * Main menu: Services ▾ · Work · Pricing · About. Services opens one panel with
 * Marketing, Websites and Industries side by side. The phone menu lists the
 * same three groups and adds Contact. No prices here; they live on the pages.
 */

export type MenuItem = { href: string; label: string };

/** Bundles first, then the packages in order: Lead Leak Fix last. */
export const marketingLinks: MenuItem[] = [
  { href: "/marketing#bundles", label: "Bundles" },
  ...marketingPackages.map((p) => ({ href: `/marketing/${p.slug}`, label: p.name })),
];

export const websiteLinks: MenuItem[] = [
  { href: "/services/website-design", label: "Website Design" },
  { href: "/services/online-stores", label: "Online Stores" },
  { href: "/services/care-plans", label: "Care Plans" },
];

/** Short labels for the menu; the full names stay on the industry pages. */
const shortName: Record<string, string> = {
  "auto-detailing": "Detailing",
  "landscaping": "Landscaping",
  "med-spas": "Med Spas",
  "medical-equipment": "Medical Equipment",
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
  /** Show items as chips in the phone menu (industries). */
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

/** Plain links beside Services. */
export const topLinks: MenuItem[] = [
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

/** The phone menu has room for Contact too. */
export const phoneLinks: MenuItem[] = [...topLinks, { href: "/contact", label: "Contact" }];

export const navCta = { href: "/contact?plan=lead-leak-audit", label: "Free audit" };
