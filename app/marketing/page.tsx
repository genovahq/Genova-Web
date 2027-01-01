import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FinalCta } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import BundleTiers from "@/components/BundleTiers";
import AdDashboard from "@/components/AdDashboard";
import { marketingPackages, fullPriceLabel, leadLeakAudit, oneTimeServices } from "@/lib/data/plans";
import { breadcrumbSchema } from "@/lib/schema";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("marketingIndexPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/marketing" },
    openGraph: { url: "/marketing", title: "Marketing | Genova Web" },
  };
}

export default async function MarketingPage() {
  const c = await getContent("marketingIndexPage");
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Marketing", path: "/marketing" }])} id="schema-marketing-crumbs" />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Marketing", path: "/marketing" }]} />
          <span className="eyebrow">{c.hero.eyebrow}</span>
          <h1>
            <span className="chrome">{c.hero.titleLead}</span>
            <span className="chrome-purple">{c.hero.titleAccent}</span>
          </h1>
          <p className="sub">{c.hero.sub}</p>
          <div className="actions">
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className="btn-primary">
              {leadLeakAudit.cta}
            </Link>
            <Link href="/pricing#marketing" className="btn-ghost">
              {c.hero.secondaryCta} <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="block" id="bundles">
        <div className="wrap">
          <SectionHead kicker={c.bundles.kicker} title={c.bundles.title} lead={c.bundles.lead} />
          <BundleTiers />
        </div>
      </section>

      <section className="block block-tight" id="individual-plans">
        <div className="wrap">
          <SectionHead small kicker={c.packages.kicker} title={c.packages.heading} lead={c.packages.title} />
          <div className="grid-3">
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
          <SectionHead kicker={c.oneTime.kicker} title={c.oneTime.title} />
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
                      {c.oneTime.sampleLink} <span className="arw">→</span>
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
            <span className="chrome">{c.final.titleLead}</span>
            <span className="chrome-purple">{c.final.titleAccent}</span>
          </>
        }
        sub={leadLeakAudit.body}
        cta={leadLeakAudit.cta}
        href={`/contact?plan=${leadLeakAudit.slug}`}
        secondary={{ label: c.final.secondaryLabel, href: "/pricing#marketing" }}
      />
    </>
  );
}
