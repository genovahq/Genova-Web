import Link from "next/link";
import { bundles, bundleMinimum, bundleNote, customPlan } from "@/lib/data/plans";
import { strategyCallUrl } from "@/lib/data/team";

/**
 * The three marketing bundles plus the custom-plan card, for /marketing and
 * /pricing. Same card as the website tiers (PricingTiers).
 */
export default function BundleTiers() {
  return (
    <>
      <div className="pricing bundle-tiers">
        {bundles.map((b) => (
          <article
            key={b.slug}
            id={b.slug}
            className={`tier${b.featured ? " feat" : ""}`}
            data-anim="card"
          >
            {b.badge && <div className="tier-badge">{b.badge}</div>}
            <h3 className="tier-name">{b.name}</h3>
            <div className="tier-price">
              <sup>$</sup>
              {b.monthly.toLocaleString("en-US")}
              <span className="per">/mo</span>
            </div>
            <div className="tier-note">{bundleNote(b)}</div>
            <div className="tier-meta">
              <span className="tier-time">{bundleMinimum}</span>
            </div>
            <p className="tier-pitch">{b.promise}</p>
            <div className="tier-line" />
            <ul>
              {b.features.map((f, i) => (
                <li key={f} style={{ "--li": i } as React.CSSProperties}>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href={`/contact?plan=${b.slug}`}
              className={`tier-btn ${b.featured ? "solid" : "line"}`}
            >
              {b.cta}
            </Link>
          </article>
        ))}
        <article className="tier tier-custom" id="custom-plan" data-anim="card">
          <div>
            <h3>{customPlan.title}</h3>
            <p>{customPlan.body}</p>
          </div>
          <a href={strategyCallUrl} target="_blank" rel="noopener noreferrer" className="tier-btn line">
            {customPlan.cta} <span className="arw">↗</span>
          </a>
        </article>
      </div>
      <BundleFinePrint />
    </>
  );
}

/** Small print shown wherever the bundles appear. */
export function BundleFinePrint() {
  return (
    <p className="timeline-note tier-fine-print">
      Website included in every bundle, paid over the first 12 months. Leave early? Pay the remaining
      website balance and keep your site. The balance is the website&rsquo;s regular price, less 1/12
      for each month paid. Ad spend is paid directly to Google or Meta on your card, never marked up.
    </p>
  );
}
