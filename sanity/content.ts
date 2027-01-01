/*
 * Everything editable in Sanity, in one list. Each entry becomes one document
 * in the Studio (its _id and type are the entry's `id`), with a form generated
 * from `defaults`, which is also the content the site falls back to.
 *
 * NOT here, on purpose:
 *  - Prices and packages (lib/data/plans.ts): they move after the 2027 prices land.
 *  - Business facts (lib/site.ts: phone, email, city): they feed schema and must
 *    match the Google Business Profile everywhere at once. Copy can still show
 *    them with {phone}, {email}, {city} and {regionName}.
 */
import type { ContentDef, Json } from "./shape";
import { team, howWeWork, strategyCallUrl } from "@/lib/data/team";
import { testimonials, caseStudies, portfolio, shootVideos, commitments, specs } from "@/lib/data/proof";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import { cities } from "@/lib/data/cities";
import { marketingCopy } from "@/lib/data/marketing";
import { homeCopy } from "@/lib/copy/home";
import { aboutCopy } from "@/lib/copy/about";
import { workCopy } from "@/lib/copy/work";
import { servicesIndexCopy } from "@/lib/copy/services-index";
import { industriesIndexCopy } from "@/lib/copy/industries-index";
import { contactCopy } from "@/lib/copy/contact";
import { marketingIndexCopy } from "@/lib/copy/marketing-index";
import { pricingCopy } from "@/lib/copy/pricing";
import { roiCopy } from "@/lib/copy/roi";
import { orlandoCopy } from "@/lib/copy/orlando";

/** Headings of the shared reviews + promises block (components/Proof.tsx). */
const proofSections = {
  reviewsKicker: "In their words",
  reviewsTitle: "What clients say.",
  commitmentsKicker: "What you get in writing",
  commitmentsTitle: "No guarantees we can't keep.",
  commitmentsLead: "Every line below is a commitment we set ourselves, and one you can hold us to.",
};

const j = (v: unknown) => v as Record<string, Json>;

export const contentDefs = [
  /* ---------------- pages ---------------- */
  { id: "homePage", title: "Home", group: "page", route: "/", defaults: j(homeCopy) },
  { id: "aboutPage", title: "About", group: "page", route: "/about", defaults: j(aboutCopy) },
  { id: "workPage", title: "Work", group: "page", route: "/work", defaults: j(workCopy) },
  { id: "pricingPage", title: "Pricing", group: "page", route: "/pricing", defaults: j(pricingCopy) },
  { id: "marketingIndexPage", title: "Marketing", group: "page", route: "/marketing", defaults: j(marketingIndexCopy) },
  { id: "servicesIndexPage", title: "Websites", group: "page", route: "/services", defaults: j(servicesIndexCopy) },
  { id: "industriesIndexPage", title: "Industries", group: "page", route: "/industries", defaults: j(industriesIndexCopy) },
  { id: "orlandoPage", title: "Orlando web design", group: "page", route: "/orlando-web-design", defaults: j(orlandoCopy) },
  { id: "roiPage", title: "ROI calculator", group: "page", route: "/roi-calculator", defaults: j(roiCopy) },
  { id: "contactPage", title: "Contact", group: "page", route: "/contact", defaults: j(contactCopy) },

  /* ---------------- lists ---------------- */
  {
    id: "team",
    title: "Team",
    group: "list",
    route: "/about#team",
    defaults: j({ team, howWeWork, strategyCallUrl }),
  },
  {
    id: "proof",
    title: "Work, reviews & promises",
    group: "list",
    route: "/work",
    defaults: j({ portfolio, shootVideos, testimonials, caseStudies, commitments, specs, sections: proofSections }),
    samples: {
      caseStudies: [
        {
          slug: "",
          business: "",
          industry: "",
          challenge: "",
          approach: "",
          results: [{ metric: "", detail: "" }],
          plan: "",
        },
      ],
    },
  },
  { id: "industries", title: "Industry pages", group: "list", route: "/industries", defaults: j({ industries }) },
  {
    id: "services",
    title: "Website services",
    group: "list",
    route: "/services",
    defaults: j({ services }),
    // Store prices and pricing tiers stay owned by lib/data/plans.ts.
    omit: ["services[].startingAt", "services[].tiers.plans"],
  },
  { id: "cities", title: "City pages", group: "list", route: "/winter-park-web-design", defaults: j({ cities }) },
  {
    id: "marketingCopy",
    title: "Marketing package pages",
    group: "list",
    route: "/marketing/booked-meta",
    defaults: j({ marketingCopy }),
  },
] as const satisfies readonly ContentDef[];

export type ContentId = (typeof contentDefs)[number]["id"];

/** The code's content for each document, typed as the site uses it. */
export type ContentMap = {
  homePage: typeof homeCopy;
  aboutPage: typeof aboutCopy;
  workPage: typeof workCopy;
  pricingPage: typeof pricingCopy;
  marketingIndexPage: typeof marketingIndexCopy;
  servicesIndexPage: typeof servicesIndexCopy;
  industriesIndexPage: typeof industriesIndexCopy;
  orlandoPage: typeof orlandoCopy;
  roiPage: typeof roiCopy;
  contactPage: typeof contactCopy;
  team: { team: typeof team; howWeWork: typeof howWeWork; strategyCallUrl: string };
  proof: {
    portfolio: typeof portfolio;
    shootVideos: typeof shootVideos;
    testimonials: typeof testimonials;
    caseStudies: typeof caseStudies;
    commitments: typeof commitments;
    specs: typeof specs;
    sections: typeof proofSections;
  };
  industries: { industries: typeof industries };
  services: { services: typeof services };
  cities: { cities: typeof cities };
  marketingCopy: { marketingCopy: typeof marketingCopy };
};

export const getDef = (id: ContentId) => contentDefs.find((d) => d.id === id)! as ContentDef;
