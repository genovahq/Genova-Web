/*
 * Applies the wording changes in copy-edits-2027.json to the text saved in
 * Sanity, so it matches the code. Only the listed phrases change; every other
 * Studio edit is left alone. Prints the changes and writes nothing unless
 * --apply is passed. Applying is LIVE, so run it right after the matching deploy.
 *
 *   npx sanity exec scripts/sanity-copy-edits.ts --with-user-token
 *   npx sanity exec scripts/sanity-copy-edits.ts --with-user-token -- --apply
 */
import { getCliClient } from "sanity/cli";
import edits from "./copy-edits-2027.json";

const apply = process.argv.includes("--apply");
const client = getCliClient({ apiVersion: "2025-11-01" });

function collect(value: unknown, path: string, out: Record<string, string>) {
  if (typeof value === "string") {
    const next = edits.reduce((text, [from, to]) => text.split(from).join(to), value);
    if (next !== value) out[path] = next;
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => {
      const key = (item as { _key?: string } | null)?._key;
      collect(item, `${path}[${key ? `_key=="${key}"` : i}]`, out);
    });
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (!k.startsWith("_")) collect(v, path ? `${path}.${k}` : k, out);
    }
  }
}

async function main() {
  // Raw perspective, so unpublished drafts are fixed along with published text.
  const docs = await client.fetch<{ _id: string; _rev: string }[]>(
    `*[!(_id in path("_.**")) && !(_type match "sanity.*") && !(_type match "system.*")]`,
    {},
    { perspective: "raw" },
  );
  const tx = client.transaction();
  let count = 0;
  for (const doc of docs) {
    const set: Record<string, string> = {};
    collect(doc, "", set);
    for (const [path, text] of Object.entries(set)) console.log(`${doc._id}.${path}\n  => ${text}`);
    if (Object.keys(set).length === 0) continue;
    count += Object.keys(set).length;
    tx.patch(doc._id, { set, ifRevisionID: doc._rev });
  }
  console.log(`\n${count} text field(s) to change.`);
  if (!apply) return console.log("Dry run: nothing written.");
  if (count) await tx.commit();
  console.log("Applied.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
