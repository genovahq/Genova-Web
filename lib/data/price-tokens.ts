import { buildPlans, carePlans, catalogImport, storeCare, buildRange, agencyBuildRange } from "./plans";
import { site } from "../site";

/**
 * Prices and business facts that appear inside written copy (city
 * descriptions, service FAQs, page text). The copy stores a placeholder such
 * as {hostingPrice} or {phone}; the page fills in the live value from
 * lib/data/plans.ts and lib/site.ts at render time. So text edited in Sanity
 * can never show a stale price or an old phone number.
 */
export const tokens: Record<string, string> = {
  buildFrom: buildPlans[0].priceLabel,
  hostingPrice: `${carePlans[0].priceLabel}/mo`,
  carePrice: `${carePlans[1].priceLabel}/mo`,
  storeCarePrice: `$${storeCare.price}/mo`,
  storeCareHours: String(storeCare.hours),
  catalogPerProduct: `$${catalogImport.perProduct}`,
  catalogMinimum: `$${catalogImport.minimum}`,
  buildRange,
  agencyBuildRange,
  phone: site.phone,
  email: site.email,
  city: site.city,
  regionName: site.regionName,
  region: site.region,
  nearbyAreas: site.serviceAreas.slice(1, 6).join(", "),
};

const TOKEN = /\{(\w+)\}/g;

/** Replaces {token} placeholders in every string inside `value`. */
export function fillTokens<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(TOKEN, (m, k: string) => tokens[k] ?? m) as T;
  }
  if (Array.isArray(value)) return value.map(fillTokens) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = fillTokens(v);
    return out as T;
  }
  return value;
}
