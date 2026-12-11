import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FaqList, FinalCta } from "@/components/ui";
import RoiCalculator from "@/components/RoiCalculator";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("roiPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/roi-calculator" },
    openGraph: {
      title: "Marketing ROI Calculator | Genova Web",
      description: seo.ogDescription,
      url: "/roi-calculator",
    },
  };
}

export default async function RoiCalculatorPage() {
  const [c, clean] = await Promise.all([getContent("roiPage"), getContentClean("roiPage")]);
  const crumbs = [{ name: "ROI Calculator", path: "/roi-calculator" }];

  return (
    <>
      <JsonLd data={faqSchema(clean.faq.items)} id="schema-roi-faq" />
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-roi-crumbs" />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={crumbs} />
          <span className="eyebrow">{c.hero.eyebrow}</span>
          <h1>
            <span className="chrome">{c.hero.titleLead}</span>
            <span className="chrome-purple">{c.hero.titleAccent}</span>
          </h1>
          <p className="sub">{c.hero.sub}</p>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <RoiCalculator />
        </div>
      </section>

      {/* HOW TO READ IT */}
      <section className="block block-tight band-cream">
        <div className="wrap">
          <SectionHead
            kicker={c.howTo.kicker}
            title={c.howTo.title}
            lead={c.howTo.lead}
          />
          <div className="grid-3">
            {c.howTo.items.map((item) => (
              <div className="svc reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap">
          <h2 data-anim="heading">
            <span className="chrome">{c.statement.titleLead}</span>
            <span className="chrome-purple">{c.statement.titleAccent}</span>
          </h2>
          <p
            className="reveal"
            style={{
              color: "var(--muted)",
              maxWidth: "52ch",
              margin: "28px auto 0",
              position: "relative",
            }}
          >
            {c.statement.body}
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHead kicker={c.faq.kicker} title={c.faq.title} />
          <FaqList items={c.faq.items} />
          <div className="actions" style={{ marginTop: 40 }}>
            <Link href="/pricing" className="btn-ghost">
              {c.faq.pricingLink} <span className="arw">→</span>
            </Link>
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
        href="/contact?plan=lead-leak-audit"
        secondary={{ label: c.final.secondaryLabel, href: "/pricing#marketing" }}
      />
    </>
  );
}
