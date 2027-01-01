/*
 * Copies the site's current content (and its images) into Sanity.
 *
 *   SANITY_WRITE_TOKEN=sk... npx tsx scripts/sanity-seed.ts            # only creates missing documents
 *   SANITY_WRITE_TOKEN=sk... npx tsx scripts/sanity-seed.ts --replace  # overwrites (DANGER: loses Studio edits)
 *   ... --only=homePage,team                                            # limit to some documents
 *
 * Needs an Editor token (sanity.io/manage > API > Tokens). Default mode uses
 * createIfNotExists, so a re-run can never undo edits made in the Studio.
 *
 * New list items (an industry, a city, a service...) added in code don't show
 * on the site until Sanity has them, because the Studio's list decides what
 * exists. --add-missing appends code items whose slug the Sanity list lacks,
 * leaving every existing item and Studio edit alone. It can also run with your
 * own Sanity login instead of a token:
 *
 *   npx sanity exec scripts/sanity-seed.ts --with-user-token -- --add-missing --only=industries
 */
import { randomUUID } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { createClient, type SanityClient } from "@sanity/client";
import { contentDefs } from "../sanity/content";
import { stripOmitted, isImagePath, isFilePath, type ContentDef, type Json } from "../sanity/shape";
import { apiVersion, dataset, projectId } from "../sanity/env";

const token = process.env.SANITY_WRITE_TOKEN?.trim();
const replace = process.argv.includes("--replace");
const addMissing = process.argv.includes("--add-missing");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

let client: SanityClient;
const assets = new Map<string, string>();

async function upload(path: string, kind: "image" | "file"): Promise<string> {
  const cached = assets.get(path);
  if (cached) return cached;
  const file = join(process.cwd(), "public", path);
  if (!existsSync(file)) throw new Error(`Missing file for ${path}`);
  const doc = await client.assets.upload(kind, createReadStream(file), { filename: basename(file) });
  assets.set(path, doc._id);
  console.log(`  uploaded ${path}`);
  return doc._id;
}

let keySeq = 0;
// Appended items get random keys so they can't collide with ones already saved.
const key = () => (addMissing ? randomUUID().slice(0, 12) : `k${(++keySeq).toString(36).padStart(4, "0")}`);

async function toSanity(value: Json): Promise<unknown> {
  if (typeof value === "string" && isImagePath(value)) {
    return { _type: "image", asset: { _type: "reference", _ref: await upload(value, "image") } };
  }
  if (typeof value === "string" && isFilePath(value)) {
    return { _type: "file", asset: { _type: "reference", _ref: await upload(value, "file") } };
  }
  if (Array.isArray(value)) {
    const out = [];
    for (const v of value) {
      if (v === null) continue;
      const item = await toSanity(v);
      out.push(item && typeof item === "object" && !Array.isArray(item) ? { _key: key(), ...item } : item);
    }
    return out;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === null || v === undefined) continue;
      out[k] = await toSanity(v);
    }
    return out;
  }
  return value;
}

async function getClient(): Promise<SanityClient> {
  if (token) return createClient({ projectId, dataset, apiVersion, token, useCdn: false });
  try {
    // Present when run through `sanity exec --with-user-token`.
    const { getCliClient } = await import("sanity/cli");
    return getCliClient({ apiVersion, useCdn: false }) as unknown as SanityClient;
  } catch {
    console.error("Set SANITY_WRITE_TOKEN to an Editor token, or run through `sanity exec --with-user-token`.");
    process.exit(1);
  }
}

async function appendMissing(def: ContentDef, body: Record<string, Json>) {
  const existing = await client.getDocument(def.id);
  if (!existing) return console.log(`skipped ${def.id} (not in Sanity yet; run without --add-missing)`);
  let tx = client.patch(def.id);
  let added = 0;
  for (const [field, value] of Object.entries(body)) {
    if (!Array.isArray(value)) continue;
    const saved = (existing[field] ?? []) as { slug?: string }[];
    const have = new Set(saved.map((i) => i?.slug));
    const missing = value.filter(
      (v): v is Record<string, Json> =>
        !!v && typeof v === "object" && !Array.isArray(v) && typeof v.slug === "string" && !have.has(v.slug),
    );
    if (missing.length === 0) continue;
    tx = tx.setIfMissing({ [field]: [] }).append(field, (await toSanity(missing)) as unknown[]);
    added += missing.length;
    console.log(`  ${def.id}.${field}: adding ${missing.map((m) => m.slug).join(", ")}`);
  }
  if (added === 0) return console.log(`${def.id}: nothing missing`);
  if (process.argv.includes("--dry-run")) return console.log(`${def.id}: dry run, nothing saved`);
  const res = await tx.commit();
  console.log(`${def.id}: added ${added} (rev ${res._rev})`);
}

async function main() {
  client = await getClient();
  for (const def of contentDefs as readonly ContentDef[]) {
    if (only && !only.includes(def.id)) continue;
    const body = stripOmitted(def.defaults, "", new Set(def.omit ?? [])) as Record<string, Json>;
    if (addMissing) {
      await appendMissing(def, body);
      continue;
    }
    const doc = { _id: def.id, _type: def.id, ...((await toSanity(body)) as object) };
    const res = replace ? await client.createOrReplace(doc) : await client.createIfNotExists(doc);
    console.log(`${replace ? "replaced" : "ensured"} ${def.id} (rev ${res._rev})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
