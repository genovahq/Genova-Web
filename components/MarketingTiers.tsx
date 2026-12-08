import Link from "next/link";
import CardScroller from "./CardScroller";
import {
  type MarketingPackage,
  usd,
  minimumLabel,
} from "@/lib/data/plans";

/**
 * Marketing package cards for /pricing. Same visual language as the website
 * tier cards (PricingTiers), but with monthly pricing, setup fees, ad spend
 * and minimums. Only the 3 most important bullets here; the full list lives
 * on each package's own page.
 */
export default function MarketingTiers({ packages }: { packages: MarketingPackage[] }) {
  return (
    <CardScroller label="Marketing packages" className="mkt-scroller">
      {packages.map((p) => (
        <article key={p.slug} id={p.slug} className="tier" data-anim="card">
          <h3 className="tier-name">{p.name}</h3>
          <div className="tier-price">
            <sup>$</sup>
            {p.monthly.toLocaleString("en-US")}
            <span className="per">/mo</span>
          </div>
          <div className="tier-note">
            {[p.plusAdSpend ? "+ ad spend" : null, p.setup ? `${usd(p.setup)} one-time setup` : null]
              .filter(Boolean)
              .join(" · ") || "No setup fee"}
          </div>
          <div className="tier-meta">
            <span className="tier-time">{minimumLabel(p)}</span>
          </div>
          <p className="tier-pitch">{p.promise}</p>
          <div className="tier-line" />
          <ul>
            {p.topBullets.map((b, i) => (
              <li key={b} style={{ "--li": i } as React.CSSProperties}>
                {b}
              </li>
            ))}
          </ul>
          <Link href={`/marketing/${p.slug}`} className="tier-btn line">
            See everything included
          </Link>
        </article>
      ))}
    </CardScroller>
  );
}
