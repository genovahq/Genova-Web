/**
 * Sanity connection settings. The project ID and dataset are public by design
 * (they ship in every page that talks to Sanity), so they default to the real
 * values here: the site builds even if the env vars are missing on Vercel.
 * Values are trimmed because a stray newline from a CLI or dashboard paste
 * makes Sanity reject the project ID with an error that points nowhere near
 * the cause.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "c0vgyp31";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION?.trim() || "2025-11-01";

/**
 * Viewer token, server-only. Powers draft previews and Visual Editing in the
 * Studio's Presentation tool. Optional: without it the public site still reads
 * published content; only the draft preview goes dark.
 */
export const readToken = process.env.SANITY_API_READ_TOKEN?.trim() || "";

export const studioUrl = "/studio";
