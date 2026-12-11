import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "./env";

/**
 * Field names whose values are used as links, slugs, file paths or keys, never
 * as visible text. Stega (the invisible click-to-edit markers added in draft
 * mode) would break them, so they are always left clean.
 */
const NON_TEXT_KEYS = new Set([
  "slug", "url", "href", "src", "path", "poster", "image", "photo", "id", "key",
  "orientation", "phoneHref", "email", "industry", "sample", "strategyCallUrl",
]);

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  stega: {
    studioUrl,
    filter: (props) => {
      const last = props.sourcePath.at(-1);
      if (typeof last === "string" && NON_TEXT_KEYS.has(last)) return false;
      return props.filterDefault(props);
    },
  },
});
