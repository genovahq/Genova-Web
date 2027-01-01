import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import {
  buildPlans,
  carePlans,
  storePlans,
  marketingPackages,
  bundles,
  bundleNote,
  leadLeakAudit,
  usd,
  fullPriceLabel,
  getMarketingPackage,
} from "@/lib/data/plans";
import { getContent } from "@/sanity/fetch";
import { site } from "@/lib/site";
import { ServicesScroll, type ServicePanel } from "@/components/home/HomeClient";
import { BrowserFrame, LeadAlertMock, CareMock } from "@/components/home/Frames";
import Reviews from "@/components/home/Reviews";
import { TeamCard } from "@/components/Team";
import CardScroller from "@/components/CardScroller";
import { BundleFinePrint } from "@/components/BundleTiers";
import AdDashboard from "@/components/AdDashboard";
import styles from "@/components/home/home.module.css";
import HeroHeadline from "@/components/motion/HeroHeadline";
import HeroGlow from "@/components/motion/HeroGlow";

export const metadata: Metadata = {
  // Home keeps the default title from the layout, so no `title` override here.
  alternates: { canonical: "/" },
};

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const starter = buildPlans[0];
const hosting = carePlans[0];
const care = carePlans[1];
const leadLeak = getMarketingPackage("lead-leak-fix")!;

/** Homepage marketing cards: name, promise, "from" price. No bullet lists. Found stays off. */
const homeMarketing = marketingPackages.filter((p) => p.onHomepage);

export default async function HomePage() {
  const [c, proof, teamDoc] = await Promise.all([
    getContent("homePage"),
    getContent("proof"),
    getContent("team"),
  ]);
  const work = proof.portfolio;
  const team = teamDoc.team;
  const commitments = proof.commitments;
  // The "What you get" section showcases S&S Equipment Solutions.
  const showcase = work.find((p) => p.slug === "ss-equipment-solutions") ?? work[0];
  const madeFor = work.find((p) => p.slug === "showroom-shine") ?? work[0];

  /*
   * Websites, framed as "get seen": custom-built sites that make a business look
   * established. No claim here that a website on its own brings in leads.
   * Words come from Sanity; prices, links and visuals stay in code.
   */
  const panelExtras: Record<string, Pick<ServicePanel, "price" | "href" | "visual">> = {
    website: {
      price: `From ${starter.priceLabel}`,
      href: "/services/website-design",
      visual: madeFor ? (
        <BrowserFrame src={madeFor.image} alt={madeFor.alt} domain={domain(madeFor.url)} />
      ) : null,
    },
    stores: {
      price: `From ${storePlans[0].priceLabel}`,
      href: "/services/online-stores",
      visual: showcase ? (
        <BrowserFrame src={showcase.image} alt={showcase.alt} domain={domain(showcase.url)} />
      ) : null,
    },
    leads: { price: fullPriceLabel(leadLeak), href: "/marketing/lead-leak-fix", visual: <LeadAlertMock /> },
    care: {
      price: `Hosting ${hosting.priceLabel}/mo · Care ${care.priceLabel}/mo`,
      href: "/services/care-plans",
      visual: <CareMock />,
    },
  };
  const panels: ServicePanel[] = c.websites.panels
    .filter((p) => panelExtras[p.slug])
    .map((p) => ({
      id: p.slug,
      name: p.name,
      kicker: p.kicker,
      body: p.body,
      points: p.points,
      ...panelExtras[p.slug],
    }));

  return (
    <div className={styles.root}>
      {/* ---------- HERO (light): the brand line ---------- */}
      <section className={styles.hero}>
        <HeroGlow />
        <span className={styles.eyebrow}>{c.hero.eyebrow}</span>
        <HeroHeadline
          className={styles.heroTitle}
          accentClassName={styles.gradText}
          lead={c.hero.titleLead}
          accent={c.hero.titleAccent}
        />
        <div className={styles.heroRow}>
          <p className={styles.heroSub}>{c.hero.sub}</p>
          <div className={styles.heroActions}>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing" className={styles.btnLine}>
              {c.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE (dark) ---------- */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((k) => (
            <span key={k}>
              {c.marquee.map((word, i) => (
                <Fragment key={i}>
                  {word} <i>✦</i>{" "}
                </Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- MARKETING: "Get booked" (light) ---------- */}
      <section className={`${styles.sheet} ${styles.light}`} id="marketing">
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">{c.marketing.kicker}</span>
          <h2 className={styles.h2} data-anim="heading">
            {c.marketing.title}
          </h2>
          <div className={styles.priceGrid}>
            {bundles.map((b) => (
              <div
                className={`${styles.price} ${b.featured ? styles.priceFeat : ""}`}
                key={b.slug}
                data-anim="card"
              >
                {b.badge && <span className={styles.priceBadge}>{b.badge}</span>}
                <span className={styles.priceName}>{b.name}</span>
                <span className={styles.priceNum}>
                  {usd(b.monthly)}
                  <small>/mo</small>
                </span>
                <span className={styles.priceNote}>{bundleNote(b)}</span>
                <p>{b.promise}</p>
                <Link
                  href={`/marketing#${b.slug}`}
                  className={b.featured ? styles.btnGrad : styles.btnLine}
                >
                  {c.marketing.cardLink}
                </Link>
              </div>
            ))}
          </div>
          <BundleFinePrint />

          <h3 className={styles.h3Sub} data-anim="heading">{c.marketing.individualTitle}</h3>
          <CardScroller label="Individual marketing plans" className={styles.mktGrid}>
            {homeMarketing.map((p) => (
              <Link href={`/marketing/${p.slug}`} className={styles.price} key={p.slug} data-anim="card">
                <AdDashboard slug={p.slug} compact className={styles.mktDash} />
                <span className={styles.priceName}>{p.name}</span>
                <span className={styles.mktFrom}>
                  {p.plusAdSpend ? `From ${usd(p.monthly)}/mo + ad spend` : fullPriceLabel(p)}
                </span>
                <p>{p.promise}</p>
                <span className={styles.textLink}>
                  {c.marketing.cardLink} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </CardScroller>

          <div className={styles.auditBand} data-anim="card">
            <div>
              <span className={styles.kickerLight}>{c.marketing.auditKicker}</span>
              <h3>{leadLeakAudit.name}</h3>
              <p>{leadLeakAudit.body}</p>
            </div>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.textLinks}>
            <Link href="/marketing" className={styles.textLink}>
              {c.marketing.allLink} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing#marketing" className={styles.textLink}>
              {c.marketing.pricingLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- REAL WORK (cream, rounded top) ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">{c.work.kicker}</span>
          <h2 className={styles.h2} data-anim="heading">{c.work.title}</h2>
          <div className={styles.workGrid}>
            {work.map((p) => (
              <a key={p.slug} href={p.url} target="_blank" rel="noopener" className={styles.workItem}>
                <BrowserFrame src={p.image} alt={p.alt} domain={domain(p.url)} />
                <div className={styles.workMeta}>
                  <b>{p.business}</b>
                  <span>{p.industry} ↗</span>
                </div>
              </a>
            ))}
          </div>
          <Link href="/work" className={styles.textLink}>
            {c.work.link} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ---------- REVIEWS + CREDIBILITY (light) ---------- */}
      <Reviews testimonials={proof.testimonials} portfolio={work} />

      {/* ---------- THE TEAM (cream): short strip, full version on /about#team ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.teamStrip}`}>
          <div>
            <h2 className={styles.h2} data-anim="heading">{c.team.title}</h2>
            <Link href="/about#team" className={styles.textLink}>
              {c.team.link} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.teamPeople}>
            {team.map((m) => (
              <TeamCard key={m.slug} member={m} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SERVICES, SCROLL-SYNCED (dark) ---------- */}
      <section className={`${styles.sheet} ${styles.dark}`} id="websites">
        <div className={styles.wrap}>
          <span className={styles.kickerLight} data-anim="heading">{c.websites.kicker}</span>
          <h2 className={`${styles.h2} ${styles.onDark}`} data-anim="heading">
            {c.websites.titleLead}{" "}
            <span className={styles.gradText}>{c.websites.titleAccent}</span>
          </h2>
          <p className={styles.sectionLeadDark}>{c.websites.lead}</p>
          <ServicesScroll panels={panels} />
        </div>
      </section>

      {/* ---------- WHY GENOVA (gradient band) ---------- */}
      <section className={`${styles.sheet} ${styles.grad}`}>
        <div className={styles.wrap}>
          <h2 className={`${styles.h2} ${styles.onDark}`} data-anim="heading">{c.why.title}</h2>
          <div className={styles.whyGrid}>
            {commitments.map((c) => (
              <div key={c.title} className={styles.why}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROCESS (light) ---------- */}
      <section className={`${styles.sheet} ${styles.light}`}>
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">{c.process.kicker}</span>
          <h2 className={styles.h2} data-anim="heading">{c.process.title}</h2>
          <div className={styles.steps}>
            {c.process.steps.map((s) => (
              <div className={styles.step} key={s.n}>
                <span className={styles.stepNum}>{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRICING (cream) ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">{c.pricing.kicker}</span>
          <h2 className={styles.h2} data-anim="heading">{c.pricing.title}</h2>
          <div className={styles.priceGrid}>
            {buildPlans.map((p) => (
              <div
                className={`${styles.price} ${p.featured ? styles.priceFeat : ""}`}
                key={p.slug}
                data-anim="card"
              >
                {p.badge && <span className={styles.priceBadge}>{p.badge}</span>}
                <span className={styles.priceName}>{p.name}</span>
                <span className={styles.priceNum}>{p.priceLabel}</span>
                <span className={styles.priceNote}>
                  {p.scope} · {p.timeline}
                </span>
                <p>{p.pitch}</p>
                <Link
                  href={`/contact?plan=${p.slug}`}
                  className={p.featured ? styles.btnGrad : styles.btnLine}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
          <div className={styles.textLinks}>
            <Link href="/pricing" className={styles.textLink}>
              {c.pricing.compareLink} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing#alternatives" className={styles.textLink}>
              {c.pricing.alternativesLink} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ (cream) ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.faqWrap}`}>
          <h2 className={styles.h2} data-anim="heading">{c.faq.title}</h2>
          <div className={styles.faq}>
            {c.faq.items.map((f) => (
              <details key={f.q} name="home-faq">
                <summary>
                  {f.q}
                  <span className={styles.faqBtn} aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FINAL CTA (dark, runs into the footer) ---------- */}
      <section className={`${styles.sheet} ${styles.dark} ${styles.final}`}>
        <div className={styles.wrap}>
          <h2 className={styles.finalTitle} data-anim="heading">
            {c.final.titleLead}{" "}
            <span className={styles.gradText}>{c.final.titleAccent}</span>
          </h2>
          <p className={styles.finalSub}>{c.final.sub}</p>
          <div className={styles.heroActions}>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
            <a href={site.phoneHref} className={styles.btnGhostDark}>
              {c.final.callPrefix} {site.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
