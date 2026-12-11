import { cache } from "react";
import { sanityFetch } from "./live";
import { client } from "./client";
import { resolveMedia } from "./media";
import { overlay } from "./shape";
import { getDef, type ContentId, type ContentMap } from "./content";
import { fillTokens } from "@/lib/data/price-tokens";

/**
 * Reads one content document from Sanity and lays it over the code's content.
 *
 * Never throws: if Sanity is unreachable, the document doesn't exist yet, or a
 * field is empty, the page gets the code's content for that part. Placeholders
 * such as {hostingPrice} are filled last, from lib/data/plans.ts.
 *
 * `stega: false` is for places where text must stay clean even in draft mode
 * (metadata, JSON-LD, generateStaticParams).
 */
async function load<K extends ContentId>(id: K, stega: boolean): Promise<ContentMap[K]> {
  const def = getDef(id);
  let cms: unknown = null;
  try {
    const { data } = stega
      ? await sanityFetch({ query: `*[_id == $id][0]`, params: { id } })
      : await sanityFetch({ query: `*[_id == $id][0]`, params: { id }, stega: false });
    cms = resolveMedia(data);
  } catch (err) {
    console.warn(`[sanity] ${id}: using built-in content (${(err as Error).message})`);
  }
  return fillTokens(overlay(def.defaults, cms)) as ContentMap[K];
}

/** Page and component content, with click-to-edit markers in draft mode. */
export const getContent = cache(<K extends ContentId>(id: K) => load(id, true));

/** Clean content for metadata, schema and route generation. */
export const getContentClean = cache(<K extends ContentId>(id: K) => load(id, false));

/**
 * Published content without the draft-mode check, for code that runs at build
 * time with no request (generateStaticParams). Used only to list URLs.
 */
export const getPublishedContent = cache(async <K extends ContentId>(id: K): Promise<ContentMap[K]> => {
  const def = getDef(id);
  let cms: unknown = null;
  try {
    cms = resolveMedia(await client.withConfig({ stega: false }).fetch(`*[_id == $id][0]`, { id: id as string }));
  } catch (err) {
    console.warn(`[sanity] ${id}: using built-in content (${(err as Error).message})`);
  }
  return fillTokens(overlay(def.defaults, cms)) as ContentMap[K];
});
