import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/client";
import { readToken } from "@/sanity/env";

/**
 * Called by the Studio's Presentation tool to turn on draft mode. The Viewer
 * token validates the signed preview secret Sanity mints, so only the Studio
 * can switch the site into draft mode.
 */
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: readToken }),
});
