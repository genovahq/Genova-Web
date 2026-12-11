import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SectionHead, Crumbs, FinalCta } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { getContent, getContentClean } from "@/sanity/fetch";
import { breadcrumbSchema } from "@/lib/schema";

/*
 * /work
 *
 * Two kinds of proof, both real:
 *   - `portfolio` (lib/data/proof.ts) — a visual showcase of genuinely live
 *     client sites we built, each linking straight to the real thing. No stock
 *     photos captioned as our work, no demos passed off as clients.
 *   - `caseStudies` (still empty by design) — challenge/approach/results with
 *     evidenced metrics. When it has real entries, they render automatically.
 *
 * There are still no fabricated numbers or invented tiles here. When both
 * arrays are empty the page falls back to the honest "we're new" note below.
 * The anatomy section always shows what we actually build.
 */

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("workPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/work" },
    openGraph: { url: "/work", title: "Our Work | Genova Web" },
  };
}

export default async function WorkPage() {
  const [c, proof] = await Promise.all([getContent("workPage"), getContent("proof")]);
  const { caseStudies, portfolio, shootVideos } = proof;
  const crumbs = [{ name: "Work", path: "/work" }];
  const hasCaseStudies = caseStudies.length > 0;
  const hasPortfolio = portfolio.length > 0;

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-work-crumbs" />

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

      {hasPortfolio && (
        <section className="block" id="selected-work">
          <div className="wrap">
            <SectionHead
              kicker={c.portfolio.kicker}
              title={c.portfolio.title}
              lead={c.portfolio.lead}
            />
            <div className={`work-grid${portfolio.length === 1 ? " solo" : ""}`}>
              {portfolio.map((p) => (
                <a
                  className="work-card reveal"
                  key={p.slug}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="work-shot">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 640px"
                      style={{ objectFit: "contain", objectPosition: "center" }}
                    />
                  </div>
                  <div className="work-meta">
                    <span className="tag">{p.industry}</span>
                    <h3>{p.business}</h3>
                    <span className="work-link">
                      {c.portfolio.visitLink} <span className="arw">→</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {shootVideos.length > 0 && (
        <section className="block" id="shoot">
          <div className="wrap">
            <SectionHead
              kicker={c.shoot.kicker}
              title={c.shoot.title}
              lead={c.shoot.lead}
            />
            <div className="shoot-grid">
              {shootVideos.map((v) => (
                <figure className={`shoot-card reveal ${v.orientation}`} key={v.slug}>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={v.poster}
                    width={v.width}
                    height={v.height}
                    aria-label={v.label}
                  >
                    <source src={v.src} type="video/mp4" />
                  </video>
                  <figcaption>{v.credit}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasCaseStudies && (
        <section className="block">
          <div className="wrap">
            <SectionHead
              kicker={c.caseStudies.kicker}
              title={c.caseStudies.title}
              lead={c.caseStudies.lead}
            />
            <div className="grid-2">
              {caseStudies.map((cs) => (
                <article className="svc reveal" key={cs.slug}>
                  <span className="tag">{cs.industry}</span>
                  <h3 style={{ marginTop: 14 }}>{cs.business}</h3>
                  <p>
                    <strong>{c.caseStudies.challengeLabel}</strong>
                    {cs.challenge}
                  </p>
                  <p style={{ marginTop: 10 }}>
                    <strong>{c.caseStudies.approachLabel}</strong>
                    {cs.approach}
                  </p>
                  <ul className="calc-rows" style={{ marginTop: 18 }}>
                    {cs.results.map((r) => (
                      <li key={r.metric}>
                        <span>{r.metric}</span>
                        <b>{r.detail}</b>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ANATOMY */}
      <section className="block band-cream">
        <div className="wrap">
          <SectionHead
            kicker={c.anatomy.kicker}
            title={c.anatomy.title}
            lead={c.anatomy.lead}
          />
          <div className="grid-2">
            {c.anatomy.items.map((a) => (
              <div className="step reveal" key={a.n}>
                <div className="s-num">{a.n}</div>
                <h3>{a.t}</h3>
                <p>{a.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {!hasCaseStudies && !hasPortfolio && (
        <section className="block block-tight">
          <div className="wrap wrap-narrow">
            <div className="reveal prose">
              <span className="kicker">On case studies</span>
              <p>
                <strong>
                  We&rsquo;re new, and we&rsquo;d rather say that than fill this page with invented
                  results.
                </strong>{" "}
                Plenty of agency sites carry stock photos captioned as portfolio work, testimonials
                from people who don&rsquo;t exist, and percentage lifts nobody measured. It&rsquo;s
                common and it&rsquo;s dishonest.
              </p>
              <p>
                When we publish case studies here, they&rsquo;ll name a real business that gave
                permission, and every number will come from that client&rsquo;s own analytics or
                Search Console. Until then, judge us on the structure above, the terms on our{" "}
                <Link href="/pricing" style={{ color: "var(--accent)" }}>
                  pricing page
                </Link>
                , and the fact that this site is itself the product, built the same way, on the
                same principles.
              </p>
              <p>
                If you&rsquo;d like to be one of the first case studies we publish, early clients
                get extra attention for exactly that reason.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* THIS SITE */}
      <section className="statement">
        <div className="wrap">
          <h2 data-anim="heading">
            <span className="chrome">{c.statement.titleLead}</span>
            <span className="chrome-purple">{c.statement.titleAccent}</span>
          </h2>
          <div className="principles reveal">
            {c.statement.principles.map((p) => (
              <div className="principle" key={p.value}>
                <div className="p-num chrome-purple">{p.value}</div>
                <div className="p-lbl">{p.label}</div>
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
        sub={c.final.sub}
        cta={c.final.cta}
        secondary={{ label: c.final.secondaryLabel, href: "/pricing" }}
      />
    </>
  );
}
