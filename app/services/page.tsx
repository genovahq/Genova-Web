import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FinalCta, SpecStrip } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("servicesIndexPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/services" },
    openGraph: { url: "/services", title: "Website Services | Genova Web" },
  };
}

export default async function ServicesPage() {
  const [c, { services }, { specs }] = await Promise.all([
    getContent("servicesIndexPage"),
    getContent("services"),
    getContent("proof"),
  ]);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Websites", path: "/services" }])}
        id="schema-services-crumbs"
      />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Websites", path: "/services" }]} />
          <span className="eyebrow">{c.hero.eyebrow}</span>
          <h1>
            <span className="chrome">{c.hero.titleLead}</span>
            <span className="chrome-purple">{c.hero.titleAccent}</span>
          </h1>
          <p className="sub">
            {c.hero.sub} {c.hero.marketingLead}
            <Link href="/marketing">{c.hero.marketingLink}</Link>.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn-primary">
              {c.hero.cta}
            </Link>
            <Link href="/pricing" className="btn-ghost">
              {c.hero.secondaryCta} <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHead kicker={c.list.kicker} title={c.list.title} lead={c.list.lead} />
          <div className="grid-2">
            {services.map((s) => (
              <Link href={`/services/${s.slug}`} className="svc reveal" key={s.slug}>
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
                <span className="svc-note">{s.inPlans}</span>
                <span className="more">
                  {c.list.readMore} <span className="arw">→</span>
                </span>
              </Link>
            ))}
          </div>
          <SpecStrip items={specs} />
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
        cta={c.final.cta}
        secondary={{ label: c.final.secondaryLabel, href: "/industries" }}
      />
    </>
  );
}
