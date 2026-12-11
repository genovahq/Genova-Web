import { defineLive } from "next-sanity/live";
import { client } from "./client";
import { readToken } from "./env";

/**
 * Live content for the App Router. Outside draft mode `sanityFetch` reads
 * published content and <SanityLive /> (root layout) refreshes the page within
 * seconds of a publish, no redeploy. Inside draft mode (the Studio's
 * Presentation tool) it reads drafts with the Viewer token and adds stega so
 * any text on the page can be clicked to edit.
 */
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken || undefined,
  browserToken: readToken || undefined,
});
