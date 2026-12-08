import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { SectionHead, Crumbs, FaqList, FinalCta } from "@/components/ui";
import PricingTiers from "@/components/PricingTiers";
import MarketingTiers from "@/components/MarketingTiers";
import JsonLd from "@/components/JsonLd";
import Comparison from "@/components/Comparison";
import {
  buildPlans,
  carePlans,
  rushOptions,
  comparisonRows,
  storeStartingPrice,
  marketingPackages,
  marketingFinePrint,
  oneTimeServices,
  leadLeakAudit,
  marketingFrom,
  usd,
} from "@/lib/data/plans";
import { pricingSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";

const [starter, growth, pro] = buildPlans;
const planHeads = buildPlans.map((p) => `${p.name} · ${p.priceLabel}`);

export const metadata: Metadata = {
  title: `Pricing: Marketing from ${usd(marketingFrom)}/mo, Custom Websites from ${starter.priceLabel}`,
  description: `Published prices. Marketing packages from ${usd(marketingFrom)}/mo, ad spend never marked up. Custom websites: Starter ${starter.priceLabel}, Growth ${growth.priceLabel}, Pro ${pro.priceLabel}. Care plans from ${carePlans[0].priceLabel}/mo.`,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing | Genova Web",
    description: `Marketing from ${usd(marketingFrom)}/mo. Custom websites from ${starter.priceLabel}. No hidden fees, ad spend never marked up.`,
    url: "/pricing",
  },
};

const faq = [
  ...marketingFinePrint,
  {
    q: "What does a website build include?",
    a: "Custom design, copywriting, build, launch, and the AI Lead Capture Assistant. Every site is designed and coded from scratch, never a template. There's no separate setup fee or launch charge. The number on the card is the number you pay, plus rush delivery only if you choose it.",
  },
  {
    q: "How does the 50/50 payment split work?",
    a: "Half when you book, which reserves your build slot and starts the work. The other half when the site is finished and you've approved it, not before you've seen it.",
  },
  {
    q: "Do I have to take a care plan with a website?",
    a: "No. Every website plan is a one-time build. Genova Care is optional, month to month, and cancellable any time. Pro includes three months of Genova Care so you can judge it before deciding.",
  },
  {
    q: "What if I need more than the Pro plan covers?",
    a: `Then it's a custom quote rather than a package. Online stores start at $${storeStartingPrice.toLocaleString("en-US")} with three packages. See the Online Stores page. Booking systems, memberships, and multi-brand builds also sit outside these tiers. Tell us what you need and we'll price it honestly.`,
  },
  {
    q: "Are there ongoing costs I should expect?",
    a: `For a website, two: your domain (typically $12–20/year, paid to the registrar in your own name) and hosting. Hosting is ${carePlans[0].priceLabel}/mo on its own, or included in Genova Care at ${carePlans[1].priceLabel}/mo. Nothing else is billed unless you ask for it.`,
  },
  {
    q: `What's the difference between ${carePlans[0].priceLabel} hosting and the ${carePlans[1].priceLabel} care plan?`,
    a: "Hosting on its own keeps your site online and secure: managed hosting, SSL, daily backups, and uptime monitoring, nothing more. Genova Care includes all of that plus lead-system monitoring, unlimited content edits, and a quarterly check-in on what's working and what to fix next. Both are month to month.",
  },
  {
    q: "How many pages do I get?",
    a: `Starter covers ${starter.scope?.toLowerCase()}. Growth covers ${growth.scope?.toLowerCase()}, including a dedicated page per service. Pro covers ${pro.scope?.toLowerCase()}, which is what multi-location and service-area coverage needs. If you need more, we'll quote it.`,
  },
  {
    q: "Who owns the website when it's done?",
    a: "You do: the site, the code, the content, and the domain. There's no proprietary platform to stay subscribed to and nothing held back as leverage.",
  },
  {
    q: "What happens if I want changes after launch?",
    a: "Post-launch support covers fixes and tweaks for 14 days on Starter, 30 on Growth, priority on Pro. After that, edits are included in a care plan or quoted individually.",
  },
  {
    q: "Can you work with my existing domain and content?",
    a: "Yes. We can build on the domain you already have and preserve URLs that already rank so you don't lose existing search traffic.",
  },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="yes" aria-label="Included">
        ✓
      </span>
    );
  if (value === false)
    return (
      <span className="no" aria-label="Not included">
        ✕
      </span>
    );
  return <>{value}</>;
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingSchema()} id="schema-pricing" />
      <JsonLd data={faqSchema(faq)} id="schema-pricing-faq" />
      <JsonLd
        data={breadcrumbSchema([{ name: "Pricing", path: "/pricing" }])}
        id="schema-pricing-crumbs"
      />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Pricing", path: "/pricing" }]} />
          <span className="eyebrow">Pricing</span>
          <h1>
            <span className="chrome">Clear prices. </span>
            <span className="chrome-purple">No surprises on the invoice.</span>
          </h1>
          <p className="sub">
            Marketing packages billed monthly, with ad spend paid straight to Google or Meta and
            never marked up. Custom websites as a one-time build, 50% up front and 50% on delivery.
          </p>
          <div className="actions">
            <Link href="#marketing" className="btn-primary">
              Marketing packages
            </Link>
            <Link href="#packages" className="btn-ghost">
              Website packages <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MARKETING */}
      <section className="block" id="marketing">
        <div className="wrap">
          <SectionHead
            kicker="Get booked"
            title="Marketing packages."
            lead="Booked Meta and Booked Google are the same price; on the strategy call we recommend the platform that fits your business. Ad spend is paid directly to Google or Meta, never marked up."
          />
          <MarketingTiers packages={marketingPackages} />
          <div className="pricing-notes reveal">
            <div className="rush">
              <b>Not sure where leads are slipping?</b> {leadLeakAudit.body}{" "}
              <Link href={`/contact?plan=${leadLeakAudit.slug}`} style={{ color: "var(--accent)" }}>
                {leadLeakAudit.cta} <span className="arw">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ONE-TIME SERVICES */}
      <section className="block block-tight band-cream" id="one-time">
        <div className="wrap">
          <SectionHead kicker="One-time" title="Start with a single project." />
          <div className="one-time">
            {oneTimeServices.map((o) => (
              <div className="svc reveal" key={o.slug} id={o.slug}>
                <h3>
                  {o.name} · {o.priceLabel}
                </h3>
                <p>{o.body}</p>
                {"credit" in o && o.credit && (
                  <p>
                    <b>{o.credit}</b>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="block" id="packages">
        <div className="wrap">
          <SectionHead
            kicker="Get seen"
            title="Custom websites."
            lead="Every site is custom made: designed and coded from scratch for your business, never a template. Every plan is a complete, finished website; the difference is how much ground it covers."
          />
          <PricingTiers plans={buildPlans} />

          <div className="pricing-notes reveal">
            <div className="rush">
              <b>Need it sooner?</b> Rush delivery available:{" "}
              {rushOptions.map((r, i) => (
                <span key={r.plan}>
                  {i > 0 ? ", " : ""}
                  {r.plan} {r.surcharge} ({r.timeline})
                </span>
              ))}
              .
            </div>
            <div className="timeline-note">
              Most projects launch sooner. Timelines depend on how quickly content, photos, and
              feedback are provided.
            </div>
          </div>
        </div>
      </section>

      {/* FULL COMPARISON TABLE */}
      <section className="block" id="compare">
        <div className="wrap">
          <SectionHead
            kicker="Line by line"
            title="Exactly what's in each website plan."
            lead="No asterisks. If it's in the table, it's in the price."
          />
          <div className="table-scroll reveal">
            <table className="cmp">
              <caption className="hp">
                Feature comparison of the Starter, Growth, and Pro website packages
              </caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">{planHeads[0]}</th>
                  <th scope="col" className="hi">
                    {planHeads[1]}
                  </th>
                  <th scope="col">{planHeads[2]}</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((group) => (
                  <Fragment key={group.group}>
                    <tr className="group">
                      <th scope="colgroup" colSpan={4}>
                        {group.group}
                      </th>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td>
                          <Cell value={row.starter} />
                        </td>
                        <td className="hi">
                          <Cell value={row.growth} />
                        </td>
                        <td>
                          <Cell value={row.pro} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR TEASER — the tool now lives on its own page */}
      <section className="block block-tight" id="calculator">
        <div className="wrap">
          <div className="calc-teaser reveal">
            <div>
              <span className="kicker">Work out the maths</span>
              <h2>What is one extra customer a month worth to you?</h2>
              <p>
                Enter your average job value and close rate, and see what a few extra booked jobs
                are worth per year. Your numbers, no assumptions from us.
              </p>
              <Link href="/roi-calculator" className="btn-primary">
                Open the ROI calculator
              </Link>
            </div>
            <div className="calc-teaser-art" aria-hidden="true">
              <span className="cta-num">$30,240</span>
              <span className="cta-lbl">Added revenue / year</span>
              <div className="cta-bars">
                {[38, 62, 45, 78, 55, 92].map((h, i) => (
                  <i key={i} style={{ "--h": `${h}%`, "--i": i } as React.CSSProperties} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARE PLANS */}
      <section className="block" id="care">
        <div className="wrap">
          <SectionHead
            kicker="Ongoing care"
            title="Launch is day one. Staying online is every day after."
            lead="Optional, month to month, cancel any time. You own the website either way."
          />
          <PricingTiers plans={carePlans} className="care-tiers" />
          <p className="care-note reveal">
            You keep the website no matter what. Both are month to month, no contract. If
            we&rsquo;re not earning it, you leave and take everything with you.
          </p>
        </div>
      </section>

      {/* ALTERNATIVES */}
      <section className="block band-cream" id="alternatives">
        <div className="wrap">
          <SectionHead
            kicker="The alternatives"
            title="Websites: build it yourself, hire an agency, or Genova Web."
            lead="If you have time and patience but no budget, a DIY builder is a reasonable start. If you need enterprise systems, hire an agency. Here's where we actually fit."
          />
          <Comparison />
        </div>
      </section>

      {/* FAQ */}
      <section className="block" id="faq">
        <div className="wrap">
          <SectionHead kicker="Questions" title="Pricing questions, answered straight." />
          <FaqList items={faq} />
        </div>
      </section>

      <FinalCta
        title={
          <>
            <span className="chrome">Know what it costs. </span>
            <span className="chrome-purple">Now find out what it&rsquo;s worth.</span>
          </>
        }
        sub="Tell us about your business and we'll come back within 24 hours with a straight quote and an honest recommendation on what you actually need."
        cta={leadLeakAudit.cta}
        href={`/contact?plan=${leadLeakAudit.slug}`}
        secondary={{ label: "Get a quote", href: "/contact" }}
      />
    </>
  );
}
