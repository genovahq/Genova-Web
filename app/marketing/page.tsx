import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FinalCta } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import AdDashboard from "@/components/AdDashboard";
import { marketingPackages, fullPriceLabel, leadLeakAudit, oneTimeServices } from "@/lib/data/plans";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Marketing for Service Businesses: Ads, Google & Instant Follow-Up",
  description:
    "Marketing for Florida service businesses: Meta and Google ads, Local Services Ads, local SEO and instant follow-up on every lead. Orlando-based, serving all of Florida.",
  alternates: { canonical: "/marketing" },
  openGraph: { url: "/marketing", title: "Marketing | Genova Web" },
};

export default function MarketingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Marketing", path: "/marketing" }])} id="schema-marketing-crumbs" />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Marketing", path: "/marketing" }]} />
          <span className="eyebrow">Marketing</span>
          <h1>
            <span className="chrome">Get found. Get seen. </span>
            <span className="chrome-purple">Get booked.</span>
          </h1>
          <p className="sub">
            Ads, Google and instant follow-up on every lead, run by one team in {site.city}.
          </p>
          <div className="actions">
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className="btn-primary">
              {leadLeakAudit.cta}
            </Link>
            <Link href="/pricing#marketing" className="btn-ghost">
              See pricing <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHead kicker="Packages" title="Pick where your next customers come from." />
          <div className="grid-2">
            {marketingPackages.map((p) => (
              <Link href={`/marketing/${p.slug}`} className="svc reveal" key={p.slug}>
                <AdDashboard slug={p.slug} compact className="svc-dash" />
                <h3>{p.name}</h3>
                <p>{p.promise}</p>
                <span className="more">
                  {fullPriceLabel(p)} <span className="arw">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block band-cream">
        <div className="wrap">
          <SectionHead kicker="One-time" title="Not ready for monthly? Start here." />
          <div className="grid-2">
            {oneTimeServices.map((s) => (
              <div className="svc reveal" key={s.slug}>
                <h3>
                  {s.name} · {s.priceLabel}
                </h3>
                <p>{s.body}</p>
                {"credit" in s && s.credit && <p><b>{s.credit}</b></p>}
                {"sample" in s && s.sample && (
                  <p>
                    <Link href={s.sample} style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>
                      See a sample <span className="arw">→</span>
                    </Link>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        title={
          <>
            <span className="chrome">Find out where your leads </span>
            <span className="chrome-purple">are slipping through.</span>
          </>
        }
        sub={leadLeakAudit.body}
        cta={leadLeakAudit.cta}
        href={`/contact?plan=${leadLeakAudit.slug}`}
        secondary={{ label: "See pricing", href: "/pricing#marketing" }}
      />
    </>
  );
}
