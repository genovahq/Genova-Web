import Link from "next/link";
import { extraPagePrice, extraRevisionPrice, usd } from "@/lib/data/plans";

/** Small print shown under the three website tiers, wherever they appear together. */
export default function WebsiteFinePrint() {
  return (
    <p className="timeline-note tier-fine-print">
      Extra pages {usd(extraPagePrice)} each · Extra revision rounds {usd(extraRevisionPrice)} ·
      Timeline pauses if content or photos are late · Not included: logo design, photography,
      ongoing SEO or ads (see our <Link href="/marketing">marketing packages</Link>)
    </p>
  );
}
