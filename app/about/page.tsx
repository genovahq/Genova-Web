import type { Metadata } from "next";
import { SectionHead, Crumbs, FinalCta, SpecStrip } from "@/components/ui";
import Proof from "@/components/Proof";
import JsonLd from "@/components/JsonLd";
import { specs } from "@/lib/data/proof";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { TeamCard } from "@/components/Team";
import { team, howWeWork, strategyCallUrl } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "About: A Marketing Agency for Service Businesses",
  description:
    "Genova Web is a marketing agency for service businesses: ads, Google, reviews and instant follow-up on every lead, plus custom websites. Orlando-based, serving all of Florida. Here's how we work and what we won't promise.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | Genova Web" },
};

const beliefs = [
  {
    title: "Marketing is measured in booked jobs",
    body: "Not clicks, not impressions. Every report we send is focused on the number that pays your bills: how many customers got booked.",
  },
  {
    title: "Speed of response beats everything",
    body: "The business that replies first usually wins the job. That's why instant follow-up on every lead is built into how we run marketing, not bolted on later.",
  },
  {
    title: "Prices belong on the website",
    body: "Ours are. If a service business is embarrassed to state what it charges, that's usually a sign the number changes depending on who's asking.",
  },
  {
    title: "You should own what you paid for",
    body: "Your website, domain and content. Your ad accounts, landing pages and lead data. No hostage situation if you ever move on.",
  },
  {
    title: "Nobody can guarantee a Google ranking",
    body: "Anyone who tells you otherwise is selling something. We guarantee the work and report honestly on what it produced.",
  },
  {
    title: "Custom, and still fast",
    body: "Every website we build is custom made, never a template, and most still go live in 1 to 3 weeks. A tight, well-defined scope removes the weeks of meetings that usually pad a project.",
  },
];

export default function AboutPage() {
  const crumbs = [{ name: "About", path: "/about" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-about-crumbs" />

      <section className="hero hero-sm">
        <div className="hero-ring" aria-hidden="true" />
        <div className="wrap">
          <Crumbs items={crumbs} />
          <span className="eyebrow">About</span>
          <h1>
            <span className="chrome">We get service businesses </span>
            <span className="chrome-purple">more customers.</span>
          </h1>
          <p className="sub">
            Genova Web is a marketing agency for service businesses: ads, Google, reviews and fast
            replies to every lead, plus custom websites that make you look established.
            Orlando-based, serving all of {site.regionName}.
          </p>
        </div>
      </section>

      <section className="block block-tight">
        <div className="wrap wrap-narrow">
          <div className="reveal prose">
            <span className="kicker">Why we exist</span>
            <p>
              <strong>
                Service businesses don&rsquo;t need more marketing jargon. They need more booked
                customers.
              </strong>{" "}
              That comes from showing up where people look (Google, Maps, Facebook and Instagram)
              and answering every lead before the competition does.
            </p>
            <p>
              So that&rsquo;s what we run: ads on Google and Meta, Local Services Ads, local SEO,
              review requests and instant follow-up, all from one team in {site.city}, with prices
              published and ad spend never marked up.
            </p>
            <p>
              Underneath it, we build custom websites, designed and coded from scratch, never a
              template, so that when a customer finds you, you look as good as your work.
            </p>
          </div>
          <SpecStrip items={specs} />
        </div>
      </section>

      {/* MEET THE TEAM + HOW WE WORK */}
      <section className="block" id="team">
        <div className="wrap">
          <SectionHead
            kicker="Meet the team"
            title="The people behind your marketing."
          />
          <div className="team-grid">
            {team.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
          </div>

          <div className="team-how">
            <span className="kicker">How we work</span>
            <ul>
              {howWeWork.map((h) => (
                <li key={h.title} data-anim="card">
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="team-cta">
            <a href={strategyCallUrl} target="_blank" rel="noopener" className="btn-primary">
              Book a free strategy call <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="block band-cream">
        <div className="wrap">
          <SectionHead
            kicker="How we think"
            title="Six opinions that shape how we work."
            lead="You'll be able to tell within one call whether these match how you see it."
          />
          <div className="grid-3">
            {beliefs.map((b) => (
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
            <span className="chrome">If that sounds like the right fit, </span>
            <span className="chrome-purple">let&rsquo;s talk.</span>
          </>
        }
        sub={`Tell us about your business. We reply to every inquiry within 24 hours, or email ${site.email} directly.`}
        cta="Start a Project"
        secondary={{ label: "See pricing", href: "/pricing" }}
      />
    </>
  );
}
