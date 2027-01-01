import { defineCliConfig } from "sanity/cli";

/*
 * Sanity CLI settings (not used by the website itself).
 *
 * The Studio is embedded at https://www.genovaweb.com/studio and registered
 * with the Sanity Dashboard as an external studio. After a schema change,
 * re-register it so the Dashboard gets the new schema manifest:
 *
 *   npx sanity deploy --external --url https://www.genovaweb.com/studio
 */
export default defineCliConfig({
  api: { projectId: "c0vgyp31", dataset: "production" },
  deployment: { appId: "k34nwgflvej52gnzuwe6l7lb" },
});
