import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

type Ref = { _ref?: string };
const isAsset = (v: unknown, type: string): v is { _type: string; asset?: Ref } =>
  !!v && typeof v === "object" && (v as { _type?: string })._type === type;

/** "file-abc123-mp4" -> https://cdn.sanity.io/files/<project>/<dataset>/abc123.mp4 */
function fileUrl(ref: string): string | null {
  const m = /^file-([a-zA-Z0-9]+)-([a-z0-9]+)$/.exec(ref);
  return m ? `https://cdn.sanity.io/files/${projectId}/${dataset}/${m[1]}.${m[2]}` : null;
}

/**
 * Replaces Sanity image and file values with plain URLs, so components keep
 * receiving the same `string` paths they used before the content moved.
 */
export function resolveMedia(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(resolveMedia);
  if (isAsset(value, "image")) {
    return value.asset?._ref ? builder.image(value).auto("format").url() : null;
  }
  if (isAsset(value, "file")) {
    return value.asset?._ref ? fileUrl(value.asset._ref) : null;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = resolveMedia(v);
    return out;
  }
  return value;
}
