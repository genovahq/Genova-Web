import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FinalCta } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("industriesIndexPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/industries" },
    openGraph: { url: "/industries", title: "Industries We Build For | Genova Web" },
  };
}

export default async function IndustriesPage() {
  const [c, { industries }] = await Promise.all([
    getContent("industriesIndexPage"),
    getContent("industries"),
  ]);
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "Industries", path: "/industries" }])}
        id="schema-industries-crumbs"
      />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={[{ name: "Industries", path: "/industries" }]} />
          <span className="eyebrow">{c.hero.eyebrow}</span>
          <h1>
            <span className="chrome">{c.hero.titleLead}</span>
            <span className="chrome-purple">{c.hero.titleAccent}</span>
          </h1>
          <p className="sub">{c.hero.sub}</p>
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
          <div className="grid-3">
            {industries.map((i) => (
              <Link href={`/industries/${i.slug}`} className="svc reveal" key={i.slug}>
                <h3>{i.name}</h3>
                <p>{i.lead}</p>
                <span className="more">
                  {c.list.cardLinkPrefix} {i.plural} <span className="arw">→</span>
                </span>
              </Link>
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
        sub={c.final.sub}
        cta={c.final.cta}
        secondary={{ label: c.final.secondaryLabel, href: "/services" }}
      />
    </>
  );
}
