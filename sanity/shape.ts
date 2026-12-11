/*
 * Turns the site's existing content (the plain objects in lib/data and
 * lib/copy) into Sanity schema, and Sanity documents back into those objects.
 *
 * The code's content is the single source of shape AND the fallback: every
 * Studio form is generated from it, the seed script uploads it, and any field
 * left empty in Sanity falls back to it. So the site can never render blank
 * because of a missing field, and a new field added to the code shows up in
 * the Studio on the next deploy with no schema work.
 *
 * Paths in `omit` (e.g. "services[].startingAt") are prices or wiring that
 * stay owned by the code: they get no Studio field, are never seeded, and are
 * always taken from the code.
 */

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const IMAGE_RE = /^\/[^\s]+\.(png|jpe?g|webp|gif|svg)$/i;
const FILE_RE = /^\/[^\s]+\.(mp4|webm|mov|pdf)$/i;

export const isImagePath = (v: unknown): boolean => typeof v === "string" && IMAGE_RE.test(v);
export const isFilePath = (v: unknown): boolean => typeof v === "string" && FILE_RE.test(v);

/** Fixed choices for fields that are code-level enums. */
const ENUMS: Record<string, string[]> = {
  recommendedPlan: ["starter", "growth", "pro"],
  orientation: ["vertical", "horizontal"],
};

const LABELS: Record<string, string> = {
  t: "Title", b: "Body", q: "Question", a: "Answer", h1: "Headline (H1)", h2: "Heading",
  metaTitle: "SEO title", metaDescription: "SEO description", cta: "Button", href: "Link",
  alt: "Alt text", src: "Video file", url: "URL", faq: "FAQs", n: "Number",
};

export function label(key: string): string {
  if (LABELS[key]) return LABELS[key];
  const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const join = (path: string, key: string) => (path ? `${path}.${key}` : key);
const isOmitted = (omit: Set<string>, path: string) => omit.has(path);

/* ------------------------------------------------------------------ schema */

type Field = Record<string, unknown>;

function firstTextKey(sample: Record<string, Json>): string | undefined {
  const pref = ["title", "name", "label", "heading", "t", "q", "business", "kicker", "slug", "value"];
  for (const k of pref) if (typeof sample[k] === "string") return k;
  return Object.keys(sample).find((k) => typeof sample[k] === "string" && !isImagePath(sample[k]));
}

/** Merges the keys of every item so optional fields present on only some items still get a field. */
function unionShape(items: Record<string, Json>[]): Record<string, Json> {
  const shape: Record<string, Json> = {};
  for (const it of items) {
    for (const [k, v] of Object.entries(it)) {
      if (!(k in shape) || shape[k] === null || shape[k] === undefined) shape[k] = v;
    }
  }
  return shape;
}

function fieldFor(key: string, value: Json, path: string, omit: Set<string>, required: boolean): Field | null {
  if (isOmitted(omit, path)) return null;
  const base: Field = { name: key, title: label(key) };
  // Only plain values are required; lists and groups may legitimately be empty.
  if (required && (typeof value === "string" || typeof value === "number")) {
    base.validation = (rule: { required: () => unknown }) => rule.required();
  }

  if (ENUMS[key]) return { ...base, type: "string", options: { list: ENUMS[key], layout: "radio" } };
  if (value === null || value === undefined) {
    return /photo|image|poster/i.test(key) ? { ...base, type: "image" } : { ...base, type: "string" };
  }
  if (typeof value === "boolean") return { ...base, type: "boolean" };
  if (typeof value === "number") return { ...base, type: "number" };
  if (typeof value === "string") {
    if (isImagePath(value)) return { ...base, type: "image", options: { hotspot: true } };
    if (isFilePath(value)) return { ...base, type: "file" };
    const long = value.length > 70 || value.includes("\n");
    const f: Field = { ...base, type: long ? "text" : "string" };
    if (long) f.rows = value.length > 240 ? 5 : 3;
    if (/\{\w+\}/.test(value)) {
      f.description = "Words in {braces} are filled in automatically (prices, phone, email, city). Keep them as they are.";
    }
    return f;
  }
  if (Array.isArray(value)) {
    const items = value.filter((v) => v !== null && v !== undefined);
    const sample = items[0];
    if (sample === undefined || typeof sample === "string") {
      return { ...base, type: "array", of: [{ type: "string" }] };
    }
    if (typeof sample === "number") return { ...base, type: "array", of: [{ type: "number" }] };
    if (Array.isArray(sample)) throw new Error(`Nested arrays are not supported in Sanity: ${path}`);
    const objs = items as Record<string, Json>[];
    const shape = unionShape(objs);
    const fields = objectFields(shape, `${path}[]`, omit, objs);
    const titleKey = firstTextKey(shape);
    const mediaKey = Object.keys(shape).find((k) => isImagePath(shape[k]));
    return {
      ...base,
      type: "array",
      of: [
        {
          type: "object",
          name: `${key}Item`,
          title: label(key),
          fields,
          preview: {
            select: { title: titleKey ?? "_key", ...(mediaKey ? { media: mediaKey } : {}) },
          },
        },
      ],
    };
  }
  // Plain object
  return {
    ...base,
    type: "object",
    options: { collapsible: true, collapsed: false },
    fields: objectFields(value, path, omit, [value]),
  };
}

function objectFields(
  shape: Record<string, Json>,
  path: string,
  omit: Set<string>,
  all: Record<string, Json>[],
): Field[] {
  const out: Field[] = [];
  for (const [k, v] of Object.entries(shape)) {
    const required = all.every((it) => it[k] !== undefined && it[k] !== null && it[k] !== "");
    const f = fieldFor(k, v, join(path, k), omit, required);
    if (f) out.push(f);
  }
  return out;
}

export type ContentDef = {
  /** Document _id and schema type name. */
  id: string;
  title: string;
  group: "page" | "list" | "settings";
  /** The page's route on the site, for the Presentation tool. */
  route?: string;
  defaults: Record<string, Json>;
  omit?: string[];
  /** Example items for lists that are empty in the code, so the Studio still knows their fields. */
  samples?: Record<string, Json[]>;
};

export function schemaFor(def: ContentDef) {
  const omit = new Set(def.omit ?? []);
  const shape = { ...def.defaults, ...(def.samples ?? {}) };
  return {
    name: def.id,
    title: def.title,
    type: "document",
    fields: objectFields(shape, "", omit, [def.defaults]),
    preview: { prepare: () => ({ title: def.title }) },
  };
}

/* -------------------------------------------------------------- documents */

/** Strips omitted paths so they are never stored in Sanity. */
export function stripOmitted(value: Json, path: string, omit: Set<string>): Json | undefined {
  if (isOmitted(omit, path)) return undefined;
  if (Array.isArray(value)) {
    return value.map((v) => stripOmitted(v, `${path}[]`, omit) ?? null);
  }
  if (value && typeof value === "object") {
    const out: Record<string, Json> = {};
    for (const [k, v] of Object.entries(value)) {
      const r = stripOmitted(v, join(path, k), omit);
      if (r !== undefined) out[k] = r;
    }
    return out;
  }
  return value;
}

/* ------------------------------------------------------------------ merge */

const isObj = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);

/**
 * Overlays Sanity content on the code's content. Empty or missing Sanity
 * fields keep the code's value. Lists of items with a `slug` are matched by
 * slug (so code-owned fields such as prices stay attached to the right item);
 * other lists are matched by position. A list that exists in Sanity replaces
 * the code's list, so editors can add, remove and reorder items.
 */
export function overlay(code: unknown, cms: unknown): unknown {
  if (cms === undefined || cms === null || cms === "") return code;
  if (Array.isArray(code) || Array.isArray(cms)) {
    if (!Array.isArray(cms)) return code;
    const codeArr = Array.isArray(code) ? code : [];
    return cms.map((item, i) => {
      if (!isObj(item)) return item;
      const match =
        typeof item.slug === "string"
          ? codeArr.find((c) => isObj(c) && c.slug === item.slug)
          : codeArr[i];
      return overlay(match ?? {}, item);
    });
  }
  if (isObj(code) && isObj(cms)) {
    const out: Record<string, unknown> = { ...code };
    for (const [k, v] of Object.entries(cms)) {
      if (k.startsWith("_")) continue;
      out[k] = overlay(code[k], v);
    }
    return out;
  }
  if (isObj(code) && !isObj(cms)) return code;
  return cms;
}
