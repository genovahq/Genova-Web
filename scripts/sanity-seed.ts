/*
 * Copies the site's current content (and its images) into Sanity.
 *
 *   SANITY_WRITE_TOKEN=sk... npx tsx scripts/sanity-seed.ts            # only creates missing documents
 *   SANITY_WRITE_TOKEN=sk... npx tsx scripts/sanity-seed.ts --replace  # overwrites (DANGER: loses Studio edits)
 *   ... --only=homePage,team                                            # limit to some documents
 *
 * Needs an Editor token (sanity.io/manage > API > Tokens). Default mode uses
 * createIfNotExists, so a re-run can never undo edits made in the Studio.
 */
import { createReadStream, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { createClient } from "@sanity/client";
import { contentDefs } from "../sanity/content";
import { stripOmitted, isImagePath, isFilePath, type ContentDef, type Json } from "../sanity/shape";
import { apiVersion, dataset, projectId } from "../sanity/env";

const token = process.env.SANITY_WRITE_TOKEN?.trim();
if (!token) {
  console.error("Set SANITY_WRITE_TOKEN to an Editor token.");
  process.exit(1);
}
const replace = process.argv.includes("--replace");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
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
const key = () => `k${(++keySeq).toString(36).padStart(4, "0")}`;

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

async function main() {
  for (const def of contentDefs as readonly ContentDef[]) {
    if (only && !only.includes(def.id)) continue;
    const body = stripOmitted(def.defaults, "", new Set(def.omit ?? [])) as Record<string, Json>;
    const doc = { _id: def.id, _type: def.id, ...((await toSanity(body)) as object) };
    const res = replace ? await client.createOrReplace(doc) : await client.createIfNotExists(doc);
    console.log(`${replace ? "replaced" : "ensured"} ${def.id} (rev ${res._rev})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
