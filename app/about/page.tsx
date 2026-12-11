import type { Metadata } from "next";
import { SectionHead, Crumbs, FinalCta, SpecStrip } from "@/components/ui";
import Proof from "@/components/Proof";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { TeamCard } from "@/components/Team";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("aboutPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/about" },
    openGraph: { url: "/about", title: "About | Genova Web" },
  };
}

export default async function AboutPage() {
  const crumbs = [{ name: "About", path: "/about" }];
  const [c, teamDoc, proof] = await Promise.all([
    getContent("aboutPage"),
    getContent("team"),
    getContent("proof"),
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-about-crumbs" />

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
          <SpecStrip items={proof.specs} />
        </div>
      </section>

      {/* MEET THE LEADERSHIP + HOW WE WORK */}
      <section className="block" id="team">
        <div className="wrap">
          <SectionHead title={c.team.title} />
          <div className="team-grid">
            {teamDoc.team.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
          </div>

          <div className="team-how">
            <span className="kicker">{c.team.howKicker}</span>
            <ul>
              {teamDoc.howWeWork.map((h) => (
                <li key={h.title} data-anim="card">
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="team-cta">
            <a href={teamDoc.strategyCallUrl} target="_blank" rel="noopener" className="btn-primary">
              {c.team.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="block band-cream">
        <div className="wrap">
          <SectionHead kicker={c.beliefs.kicker} title={c.beliefs.title} lead={c.beliefs.lead} />
          <div className="grid-3">
            {c.beliefs.items.map((b) => (
              <div className="svc reveal" key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Proof />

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
