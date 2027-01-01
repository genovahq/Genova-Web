import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FaqList, FinalCta, SpecStrip } from "@/components/ui";
import PricingTiers from "@/components/PricingTiers";
import WebsiteFinePrint from "@/components/WebsiteFinePrint";
import JsonLd from "@/components/JsonLd";
import { buildPlans } from "@/lib/data/plans";
import { getContent, getContentClean } from "@/sanity/fetch";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

/*
 * Local landing page. This is the page that has a real shot at "web design
 * Orlando" style queries — the homepage is too general to rank for them.
 *
 * IMPORTANT: everything on this page is true today. There are no claimed
 * client counts, no "trusted by Orlando businesses since X", and no fake
 * neighbourhood case studies. Add those only when they're real.
 */

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("orlandoPage");
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: "/orlando-web-design" },
    openGraph: {
      title: "Orlando Web Design | Genova Web",
      description: seo.ogDescription,
      url: "/orlando-web-design",
    },
  };
}

export default async function OrlandoPage() {
  const [c, clean, { industries }, { specs }] = await Promise.all([
    getContent("orlandoPage"),
    getContentClean("orlandoPage"),
    getContent("industries"),
    getContent("proof"),
  ]);
  const crumbs = [{ name: "Orlando Web Design", path: "/orlando-web-design" }];

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: `Web design in ${site.city}, ${site.region}`,
          description:
            "Custom website design for Orlando service businesses.",
          path: "/orlando-web-design",
          serviceType: "Web design",
        })}
        id="schema-orlando"
      />
      <JsonLd data={faqSchema(clean.faq.items)} id="schema-orlando-faq" />
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-orlando-crumbs" />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={crumbs} />
          <span className="eyebrow">
            {site.city}, {site.region}
          </span>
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

      <section className="block block-tight">
        <div className="wrap wrap-narrow">
          <div className="reveal prose">
            <span className="kicker">{c.why.kicker}</span>
            {c.why.paragraphs.map((p, i) =>
              i === 0 ? (
                <p key={i}>
                  <strong>{c.why.leadBold}</strong> {p}
                </p>
              ) : (
                <p key={i}>{p}</p>
              ),
            )}
          </div>
          <SpecStrip items={specs} />
        </div>
      </section>

      {/* AREAS */}
      <section className="block">
        <div className="wrap">
          <SectionHead
            kicker={c.areas.kicker}
            title={c.areas.title}
            lead={c.areas.lead}
          />
          <div className="grid-4">
            {site.serviceAreas.map((area) => (
              <div className="step reveal" key={area} style={{ padding: "22px 24px" }}>
                <h3 style={{ marginBottom: 0 }}>{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="block">
        <div className="wrap">
          <SectionHead
            kicker={c.industries.kicker}
            title={c.industries.title}
          />
          <div className="grid-3">
            {industries.map((i) => (
              <Link href={`/industries/${i.slug}`} className="svc reveal" key={i.slug}>
                <h3>{i.name}</h3>
                <p>{i.lead}</p>
                <span className="more">
                  {c.industries.readMore} <span className="arw">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="block band-cream">
        <div className="wrap">
          <SectionHead
            kicker={c.pricing.kicker}
            title={c.pricing.title}
            lead={c.pricing.lead}
          />
          <PricingTiers plans={buildPlans} />
          <WebsiteFinePrint />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHead kicker={c.faq.kicker} title={c.faq.title} />
          <FaqList items={c.faq.items} />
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
        secondary={{ label: c.final.secondaryLabel, href: "/pricing" }}
      />
    </>
  );
}
