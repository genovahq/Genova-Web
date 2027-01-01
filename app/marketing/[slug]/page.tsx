import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHead, Crumbs, FaqList, FinalCta } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import AdDashboard from "@/components/AdDashboard";
import {
  marketingPackages,
  getMarketingPackage,
  fullPriceLabel,
  minimumLabel,
  leadLeakAudit,
  usd,
} from "@/lib/data/plans";
import { getContent, getContentClean } from "@/sanity/fetch";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

const dashCopy: Record<string, string> = {
  "booked-google":
    "Your campaigns run in a Google Ads account you own, so clicks, calls and conversions are always in plain view, not hidden behind our login.",
  "booked-lsa":
    "Leads come in through your own Local Services account. You see every call and message, and which ones turned into booked jobs.",
  "booked-meta":
    "Your Facebook and Instagram ads run in a Meta ad account you own. Reach, clicks and leads are always there for you to check.",
  found:
    "Your Google Business Profile stays yours. Profile views, calls, direction requests and the searches you show up for, all in one view.",
  seen:
    "One shoot becomes a month of videos, photos and posts, and it all goes out on accounts you own. Here's an example of how a month can look.",
  "lead-leak-fix":
    "Calls, texts, form fills and social leads land in one inbox, each with the instant reply that went out and what happens next.",
};

/** Heading over the example dashboard; packages not listed use the default. */
const dashHead: Record<string, { eyebrow: string; title: string }> = {
  seen: { eyebrow: "Your content", title: "A month of content, filmed and posted for you." },
  "lead-leak-fix": { eyebrow: "Your lead inbox", title: "Every lead and every reply, in one place." },
};
const defaultDashHead = { eyebrow: "Your reporting", title: "See every number we see." };

export function generateStaticParams() {
  return marketingPackages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { marketingCopy } = await getContentClean("marketingCopy");
  const copy = marketingCopy.find((m) => m.slug === slug);
  if (!copy) return {};
  return {
    title: { absolute: `${copy.metaTitle} | ${site.name}` },
    description: copy.metaDescription,
    alternates: { canonical: `/marketing/${slug}` },
    openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: `/marketing/${slug}` },
  };
}

export default async function MarketingPackagePage({ params }: Params) {
  const { slug } = await params;
  const pkg = getMarketingPackage(slug);
  const { marketingCopy } = await getContent("marketingCopy");
  const copy = marketingCopy.find((m) => m.slug === slug);
  if (!pkg || !copy) notFound();

  const head = dashHead[pkg.slug] ?? defaultDashHead;
  const isLeak = pkg.slug === "lead-leak-fix";
  const others = marketingPackages.filter((p) => p.slug !== pkg.slug);
  const crumbs = [
    { name: "Marketing", path: "/marketing" },
    { name: pkg.name, path: `/marketing/${pkg.slug}` },
  ];
  // Lead Leak Fix leads with the free audit; every other package with a strategy call.
  const primary = isLeak
    ? { label: leadLeakAudit.cta, href: `/contact?plan=${leadLeakAudit.slug}` }
    : { label: "Book a strategy call", href: `/contact?plan=${pkg.slug}` };

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: pkg.name,
          description: copy.metaDescription,
          path: `/marketing/${pkg.slug}`,
          serviceType: copy.metaTitle,
        })}
        id={`schema-service-${pkg.slug}`}
      />
      <JsonLd data={faqSchema(copy.faq)} id={`schema-faq-${pkg.slug}`} />
      <JsonLd data={breadcrumbSchema(crumbs)} id={`schema-crumbs-${pkg.slug}`} />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={crumbs} />
          <span className="eyebrow">{copy.kicker}</span>
          <h1>
            <span className="chrome">{copy.h1}</span>
          </h1>
          <p className="sub">{copy.lead}</p>
          <p className="service-price">
            <b>{fullPriceLabel(pkg)}</b>
            <span> · {minimumLabel(pkg)}</span>
          </p>
          <div className="actions">
            <Link href={primary.href} className="btn-primary">
              {primary.label}
            </Link>
            <Link href="/pricing#marketing" className="btn-ghost">
              See pricing <span className="arw">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* THE DASHBOARD: an illustrative view of what the client gets to see. */}
      <section className="block block-tight">
        <div className="wrap dash-split">
          <div className="dash-copy reveal">
            <span className="eyebrow">{head.eyebrow}</span>
            <h2>{head.title}</h2>
            <p>{dashCopy[pkg.slug]}</p>
          </div>
          <AdDashboard slug={pkg.slug} className="reveal" />
        </div>
      </section>

      {/* WHAT'S INCLUDED: the full list, straight from lib/data/plans.ts */}
      <section className="block">
        <div className="wrap wrap-narrow">
          <SectionHead
            kicker="What's included"
            title="Everything in the package."
            lead={
              pkg.plusAdSpend
                ? `Ad spend is paid directly to ${pkg.slug === "booked-meta" ? "Meta" : "Google"} by you, never marked up.${
                    pkg.setup ? ` One-time setup: ${usd(pkg.setup)}.` : ""
                  }`
                : pkg.setup
                  ? `One-time setup: ${usd(pkg.setup)}, then ${usd(pkg.monthly)}/mo.`
                  : `${usd(pkg.monthly)}/mo, ${minimumLabel(pkg).toLowerCase()}.`
            }
          />
          <ul className="contact-points reveal" style={{ maxWidth: 680, margin: "0 auto" }}>
            {pkg.included.map((item, i) => (
              <li key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="block band-cream">
        <div className="wrap">
          <SectionHead kicker="How it works" title="From first call to running." />
          <div className="grid-2">
            {copy.howItWorks.map((s, i) => (
              <div className="svc reveal" key={s.t}>
                <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE AUDIT (Lead Leak Fix only) */}
      {isLeak && (
        <section className="block block-tight" id="audit">
          <div className="wrap wrap-narrow">
            <div className="reveal prose">
              <span className="kicker">Free</span>
              <h2>{leadLeakAudit.name}</h2>
              <p>{leadLeakAudit.body}</p>
              <div className="actions" style={{ marginTop: 24 }}>
                <Link href={`/contact?plan=${leadLeakAudit.slug}`} className="btn-primary">
                  {leadLeakAudit.cta}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="block">
        <div className="wrap">
          <SectionHead kicker="Questions" title={`${pkg.name}, answered.`} />
          <FaqList items={copy.faq} />
        </div>
      </section>

      {/* OTHER PACKAGES */}
      <section className="block block-tight band-cream">
        <div className="wrap">
          <SectionHead kicker="Marketing" title="The other packages." />
          <div className="grid-2">
            {others.map((p) => (
              <Link href={`/marketing/${p.slug}`} className="svc reveal" key={p.slug}>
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

      <FinalCta
        title={
          <>
            <span className="chrome">Get found. Get seen. </span>
            <span className="chrome-purple">Get booked.</span>
          </>
        }
        sub={`Tell us about your business and we'll come back within 24 hours with a straight recommendation. Orlando-based, serving all of ${site.regionName}.`}
        cta={primary.label}
        href={primary.href}
        secondary={{ label: "See pricing", href: "/pricing#marketing" }}
      />
    </>
  );
}
