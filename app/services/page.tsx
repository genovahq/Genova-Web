import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead, Crumbs, FinalCta, SpecStrip } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { services } from "@/lib/data/services";
import { specs } from "@/lib/data/proof";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Services: Custom Web Design, Online Stores & Care",
  description:
    "Custom website design, online stores and care plans for service businesses. Designed and coded from scratch, never a template. Orlando-based, serving all of Florida.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Website Services | Genova Web" },
};

export default function ServicesPage() {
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
          <span className="eyebrow">Websites</span>
          <h1>
            <span className="chrome">A website that makes you look </span>
            <span className="chrome-purple">as good as your work.</span>
          </h1>
          <p className="sub">
            Every site is custom made: designed and coded from scratch for your business, never a
            template. Professional, fast and built to make a strong first impression. Looking for
            more customers? That&rsquo;s our <Link href="/marketing">marketing</Link>.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn-primary">
              Start a Project
            </Link>
            <Link href="/pricing" className="btn-ghost">
              See pricing <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHead
            kicker="Website services"
            title="Custom built, start to finish."
            lead={`Design, copy, build, launch and care after. Selling products? We build the store too, for businesses across ${site.regionName}.`}
          />
          <div className="grid-2">
            {services.map((s) => (
              <Link href={`/services/${s.slug}`} className="svc reveal" key={s.slug}>
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
                <span className="tag">{s.inPlans}</span>
                <span className="more">
                  Read more <span className="arw">→</span>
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
            <span className="chrome">Not sure which of these you need? </span>
            <span className="chrome-purple">That&rsquo;s a normal place to start.</span>
          </>
        }
        sub="Tell us what your business does and where customers currently find you. We'll tell you honestly which parts are worth paying for and which aren't."
        cta="Get an honest recommendation"
        secondary={{ label: "Browse by industry", href: "/industries" }}
      />
    </>
  );
}
