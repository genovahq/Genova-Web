"use client";

/*
 * Sanity Studio for genovaweb.com, embedded at /studio.
 * Project c0vgyp31, dataset production.
 *
 * Every document type is generated from the site's own content (see
 * sanity/content.ts and sanity/shape.ts), and each one is a single fixed
 * document: Home, About, Team, Industries and so on. Editors change them,
 * they can't create or delete them.
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { presentationTool, defineLocations, type DocumentLocation } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId, studioUrl } from "./sanity/env";
import { contentDefs } from "./sanity/content";
import { schemaFor, type ContentDef } from "./sanity/shape";

const defs = contentDefs as readonly ContentDef[];
const ids = new Set(defs.map((d) => d.id));

const groups: { title: string; group: ContentDef["group"] }[] = [
  { title: "Pages", group: "page" },
  { title: "Lists", group: "list" },
];

export default defineConfig({
  name: "genova-web",
  title: "Genova Web",
  basePath: studioUrl,
  projectId,
  dataset,
  schema: {
    types: defs.map(schemaFor) as never,
    // Fixed documents only: hide "create new" for every content type.
    templates: (prev) => prev.filter((t) => !ids.has(t.schemaType)),
  },
  document: {
    actions: (prev, ctx) =>
      ids.has(ctx.schemaType)
        ? prev.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? ""))
        : prev,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items(
            groups.flatMap(({ title, group }, i) => [
              ...(i > 0 ? [S.divider()] : []),
              S.listItem()
                .title(title)
                .child(
                  S.list()
                    .title(title)
                    .items(
                      defs
                        .filter((d) => d.group === group)
                        .map((d) =>
                          S.listItem()
                            .id(d.id)
                            .title(d.title)
                            .child(S.document().schemaType(d.id).documentId(d.id).title(d.title)),
                        ),
                    ),
                ),
            ]),
          ),
    }),
    // Click-to-edit preview of the real site, same origin as the Studio.
    presentationTool({
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
      resolve: {
        locations: Object.fromEntries(
          defs
            .filter((d) => d.route)
            .map((d) => [
              d.id,
              defineLocations({
                message: "Used on",
                locations: [{ title: d.title, href: d.route! } satisfies DocumentLocation],
              }),
            ]),
        ),
        mainDocuments: defs
          .filter((d) => d.group === "page" && d.route)
          .map((d) => ({ route: d.route!, filter: `_id == "${d.id}"` })),
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
