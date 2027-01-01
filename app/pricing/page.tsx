import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { SectionHead, Crumbs, FaqList, FinalCta } from "@/components/ui";
import PricingTiers from "@/components/PricingTiers";
import WebsiteFinePrint from "@/components/WebsiteFinePrint";
import BundleTiers from "@/components/BundleTiers";
import MarketingTiers from "@/components/MarketingTiers";
import JsonLd from "@/components/JsonLd";
import Comparison from "@/components/Comparison";
import {
  buildPlans,
  carePlans,
  rushOptions,
  comparisonRows,
  marketingPackages,
  marketingFinePrint,
  oneTimeServices,
  leadLeakAudit,
  marketingFrom,
  usd,
  websiteAddOnNote,
  fullPriceLabel,
  getMarketingPackage,
} from "@/lib/data/plans";

const leadLeakFix = getMarketingPackage("lead-leak-fix");
import { pricingSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { getContent, getContentClean } from "@/sanity/fetch";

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

export default async function PricingPage() {
  const [c, clean] = await Promise.all([getContent("pricingPage"), getContentClean("pricingPage")]);
  /* Kept short on purpose: the questions people actually ask. */
  const faq = [...marketingFinePrint, ...c.faq.websiteItems];
  const faqForSchema = [...marketingFinePrint, ...clean.faq.websiteItems];
  return (
    <>
      <JsonLd data={pricingSchema()} id="schema-pricing" />
      <JsonLd data={faqSchema(faqForSchema)} id="schema-pricing-faq" />
      <JsonLd
        data={breadcrumbSchema([{ name: "Pricing", path: "/pricing" }])}
        id="schema-pricing-crumbs"
      />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Pricing", path: "/pricing" }]} />
          <span className="eyebrow">{c.hero.eyebrow}</span>
          <h1>
            <span className="chrome">{c.hero.titleLead}</span>
            <span className="chrome-purple">{c.hero.titleAccent}</span>
          </h1>
          <p className="sub">{c.hero.sub}</p>
          <div className="actions">
            <Link href="#marketing" className="btn-primary">
              {c.hero.cta}
            </Link>
            <Link href="#packages" className="btn-ghost">
              {c.hero.secondaryCta} <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MARKETING */}
      <section className="block" id="marketing">
        <div className="wrap">
          <SectionHead
            kicker={c.marketing.kicker}
            title={c.marketing.bundlesTitle}
            lead={c.marketing.bundlesLead}
          />
          <BundleTiers />
          <div className="individual-plans" id="individual-plans">
            <SectionHead small title={c.marketing.individualTitle} lead={c.marketing.lead} />
            <MarketingTiers packages={marketingPackages} />
          </div>
          <div className="pricing-notes reveal">
            <div className="rush">
              <b>{c.marketing.auditLead}</b> {leadLeakAudit.body}{" "}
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
          <SectionHead kicker={c.oneTime.kicker} title={c.oneTime.title} />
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
                {"sample" in o && o.sample && (
                  <p>
                    <Link href={o.sample} style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>
                      {c.oneTime.sampleLink} <span className="arw">→</span>
                    </Link>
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
            kicker={c.websites.kicker}
            title={c.websites.title}
            lead={c.websites.lead}
          />
          <PricingTiers plans={buildPlans} />
          <WebsiteFinePrint />

          <div className="pricing-notes reveal">
            <div className="rush">
              <b>{c.websites.rushLead}</b> {c.websites.rushPrefix}{" "}
              {rushOptions.map((r, i) => (
                <span key={r.plan}>
                  {i > 0 ? ", " : ""}
                  {r.plan} {r.surcharge}
                </span>
              ))}
              .
            </div>
            <div className="rush">
              <b>Add Lead Leak Fix:</b> {websiteAddOnNote}{" "}
              <Link href="/marketing/lead-leak-fix" style={{ color: "var(--accent)" }}>
                {leadLeakFix ? fullPriceLabel(leadLeakFix) : "See Lead Leak Fix"} <span className="arw">→</span>
              </Link>
            </div>
            <div className="timeline-note">{c.websites.timelineNote}</div>
          </div>
        </div>
      </section>

      {/* FULL COMPARISON TABLE */}
      <section className="block" id="compare">
        <div className="wrap">
          <SectionHead
            kicker={c.compare.kicker}
            title={c.compare.title}
            lead={c.compare.lead}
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
              <span className="kicker">{c.calculator.kicker}</span>
              <h2>{c.calculator.title}</h2>
              <p>{c.calculator.body}</p>
              <Link href="/roi-calculator" className="btn-primary">
                {c.calculator.cta}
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
            kicker={c.care.kicker}
            title={c.care.title}
            lead={c.care.lead}
          />
          <PricingTiers plans={carePlans} className="care-tiers" />
          <p className="care-note reveal">{c.care.note}</p>
        </div>
      </section>

      {/* ALTERNATIVES */}
      <section className="block band-cream" id="alternatives">
        <div className="wrap">
          <SectionHead
            kicker={c.alternatives.kicker}
            title={c.alternatives.title}
            lead={c.alternatives.lead}
          />
          <Comparison />
        </div>
      </section>

      {/* FAQ */}
      <section className="block" id="faq">
        <div className="wrap">
          <SectionHead kicker={c.faq.kicker} title={c.faq.title} />
          <FaqList items={faq} />
        </div>
      </section>

      <FinalCta
        title={
          <>
            <span className="chrome">{c.final.titleLead}</span>
            <span className="chrome-purple">{c.final.titleAccent}</span>
          </>
        }
        sub={c.final.sub}
        cta={leadLeakAudit.cta}
        href={`/contact?plan=${leadLeakAudit.slug}`}
        secondary={{ label: c.final.secondaryLabel, href: "/contact" }}
      />
    </>
  );
}
