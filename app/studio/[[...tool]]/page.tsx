/**
 * The Sanity Studio, served from this site at /studio. Sign in with a Sanity
 * account that is a member of project c0vgyp31.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return (
    <div className="studio-root">
      <NextStudio config={config} />
    </div>
  );
}
