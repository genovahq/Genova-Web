import type { Metadata } from "next";
import Link from "next/link";
import {
  buildPlans,
  carePlans,
  storePlans,
  marketingPackages,
  leadLeakAudit,
  usd,
  fullPriceLabel,
  getMarketingPackage,
} from "@/lib/data/plans";
import { commitments, portfolio } from "@/lib/data/proof";
import { site } from "@/lib/site";
import { ServicesScroll, type ServicePanel } from "@/components/home/HomeClient";
import { BrowserFrame, LeadAlertMock, CareMock } from "@/components/home/Frames";
import Reviews from "@/components/home/Reviews";
import { TeamPortrait } from "@/components/Team";
import { team } from "@/lib/data/team";
import CardScroller from "@/components/CardScroller";
import AdDashboard from "@/components/AdDashboard";
import styles from "@/components/home/home.module.css";
import HeroHeadline from "@/components/motion/HeroHeadline";
import HeroGlow from "@/components/motion/HeroGlow";

export const metadata: Metadata = {
  // Home keeps the default title from the layout, so no `title` override here.
  alternates: { canonical: "/" },
};

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const work = portfolio;
// The "What you get" section showcases S&S Equipment Solutions.
const showcase = work.find((p) => p.slug === "ss-equipment-solutions") ?? work[0];
const starter = buildPlans[0];

const madeFor = work.find((p) => p.slug === "showroom-shine") ?? work[0];
const hosting = carePlans[0];
const leadLeak = getMarketingPackage("lead-leak-fix")!;
const care = carePlans[1];

/*
 * Websites, framed as "get seen": custom-built sites that make a business look
 * established. No claim here that a website on its own brings in leads.
 */
const panels: ServicePanel[] = [
  {
    id: "website",
    name: "Website Design",
    kicker: "Custom-built, never a template",
    price: `From ${starter.priceLabel}`,
    body: "Designed and coded from scratch around your business, your brand and your customers. No templates, no page builders, no theme with your logo swapped in. Fast, professional and built to make a strong first impression.",
    points: ["Custom design and code", "Mobile-first and fast", "Live in as little as 5 business days"],
    href: "/services/website-design",
    visual: madeFor ? (
      <BrowserFrame src={madeFor.image} alt={madeFor.alt} domain={domain(madeFor.url)} />
    ) : null,
  },
  {
    id: "stores",
    name: "Online Stores",
    kicker: "Custom-coded on Shopify",
    price: `From ${storePlans[0].priceLabel}`,
    body: "A store designed around your brand, not a theme everyone else is using. Secure checkout, shipping and tax set up, and a catalog that's easy to run.",
    points: ["Custom-coded Shopify theme", "Cards, Apple Pay & Google Pay", "Product SEO built in"],
    href: "/services/online-stores",
    visual: showcase ? (
      <BrowserFrame src={showcase.image} alt={showcase.alt} domain={domain(showcase.url)} />
    ) : null,
  },
  {
    id: "leads",
    name: "Lead Leak Fix add-on",
    kicker: "Add to any build",
    price: fullPriceLabel(leadLeak),
    body: "Instant text and email replies to every lead, missed-call text-back, online booking and follow-ups, so the people who find your site get answered right away.",
    points: ["Instant replies, day or night", "Missed-call text-back", "Booking link and follow-ups"],
    href: "/marketing/lead-leak-fix",
    visual: <LeadAlertMock />,
  },
  {
    id: "care",
    name: "Care Plans",
    kicker: "After launch",
    price: `Hosting ${hosting.priceLabel}/mo · Care ${care.priceLabel}/mo`,
    body: "Hosting, backups, security and monitoring handled, plus unlimited content edits on Genova Care. Month to month, cancel any time.",
    points: ["Managed hosting & backups", "Site monitoring", "Unlimited content edits"],
    href: "/services/care-plans",
    visual: <CareMock />,
  },
];

/** Homepage marketing cards: name, promise, "from" price. No bullet lists. Found stays off. */
const homeMarketing = marketingPackages.filter((p) => p.onHomepage);

const steps = [
  { n: "01", t: "Quick intake", b: "A short 10-question form. Ten minutes of your time gives us everything we need to design your site." },
  { n: "02", t: "We build", b: "You run your business. We design, write and code your site from scratch around your brand. No templates." },
  { n: "03", t: "You review", b: "We send a preview link. You tell us what to change. We make it exactly right." },
  { n: "04", t: "Go live", b: "We launch your site. You own all of it: the site, the code and the domain." },
];

const faq = [
  {
    q: "Who pays for the ads?",
    a: "You do, directly to Google or Meta, on your own card. We never mark up ad spend, and you own your ad accounts, landing pages and data.",
  },
  {
    q: "Is there a contract on marketing?",
    a: "Marketing packages have a 3-month minimum (6 on Found), then they go month to month.",
  },
  {
    q: "What does a website build include?",
    a: "Custom design, copywriting, build and launch. No templates, no setup fee, no launch charge. Want every lead answered instantly? Add Lead Leak Fix.",
  },
  {
    q: "Do I have to take a care plan with my website?",
    a: `No. Every website plan is a one-time build. Hosting on its own is ${hosting.priceLabel}/mo; Genova Care at ${care.priceLabel}/mo adds monitoring, unlimited edits and a quarterly check-in.`,
  },
  {
    q: "Who owns the website when it's done?",
    a: "You do: the site, the code, the content, and the domain. Nothing is held back as leverage.",
  },
];

export default function HomePage() {
  return (
    <div className={styles.root}>
      {/* ---------- HERO (light): the brand line ---------- */}
      <section className={styles.hero}>
        <HeroGlow />
        <span className={styles.eyebrow}>
          Marketing for service businesses · Orlando-based, serving all of {site.regionName}
        </span>
        <HeroHeadline
          className={styles.heroTitle}
          accentClassName={styles.gradText}
          lead="Get found. Get seen."
          accent="Get booked."
        />
        <div className={styles.heroRow}>
          <p className={styles.heroSub}>
            Marketing for {site.regionName} service businesses: ads, Google and instant follow-up on
            every lead, run by one team in {site.city}.
          </p>
          <div className={styles.heroActions}>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing" className={styles.btnLine}>
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE (dark) ---------- */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((k) => (
            <span key={k}>
              GET FOUND <i>✦</i> GET SEEN <i>✦</i> GET BOOKED <i>✦</i> GOOGLE ADS <i>✦</i> META ADS{" "}
              <i>✦</i> INSTANT FOLLOW-UP <i>✦</i> REVIEWS <i>✦</i> CUSTOM WEBSITES <i>✦</i>{" "}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- MARKETING: "Get booked" (light) ---------- */}
      <section className={`${styles.sheet} ${styles.light}`} id="marketing">
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">Get booked</span>
          <h2 className={styles.h2} data-anim="heading">
            More customers, from the channels they already use.
          </h2>
          <CardScroller label="Marketing packages" className={styles.mktGrid}>
            {homeMarketing.map((p) => (
              <Link href={`/marketing/${p.slug}`} className={styles.price} key={p.slug} data-anim="card">
                <AdDashboard slug={p.slug} compact className={styles.mktDash} />
                <span className={styles.priceName}>{p.name}</span>
                <span className={styles.mktFrom}>
                  {p.plusAdSpend ? `From ${usd(p.monthly)}/mo + ad spend` : fullPriceLabel(p)}
                </span>
                <p>{p.promise}</p>
                <span className={styles.textLink}>
                  See what&rsquo;s included <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </CardScroller>

          <div className={styles.auditBand} data-anim="card">
            <div>
              <span className={styles.kickerLight}>Free</span>
              <h3>{leadLeakAudit.name}</h3>
              <p>{leadLeakAudit.body}</p>
            </div>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.textLinks}>
            <Link href="/marketing" className={styles.textLink}>
              All marketing packages <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing#marketing" className={styles.textLink}>
              Marketing pricing and fine print <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- REAL WORK (cream, rounded top) ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={styles.wrap}>
          <span className={styles.kicker} data-anim="heading">Live right now</span>
          <h2 className={styles.h2} data-anim="heading">Real businesses. Real sites.</h2>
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
            See all our work <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ---------- REVIEWS + CREDIBILITY (light) ---------- */}
      <Reviews />

      {/* ---------- THE TEAM (cream): short strip, full version on /about#team ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.teamStrip}`}>
          <div>
            <span className={styles.kicker} data-anim="heading">The team</span>
            <h2 className={styles.h2} data-anim="heading">The people behind your marketing.</h2>
            <Link href="/about#team" className={styles.textLink}>
              Meet the team <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className={styles.teamPeople}>
            {team.map((m) => (
              <li key={m.slug}>
                <TeamPortrait member={m} />
                <b>{m.name}</b>
                <span>{m.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- SERVICES, SCROLL-SYNCED (dark) ---------- */}
      <section className={`${styles.sheet} ${styles.dark}`} id="websites">
        <div className={styles.wrap}>
          <span className={styles.kickerLight} data-anim="heading">Get seen</span>
          <h2 className={`${styles.h2} ${styles.onDark}`} data-anim="heading">
            A website that makes you look{" "}
            <span className={styles.gradText}>as good as your work.</span>
          </h2>
          <p className={styles.sectionLeadDark}>
            Every site is custom made: designed and coded from scratch for your business, never a
            template. Professional, fast and built to make a strong first impression.
          </p>
          <ServicesScroll panels={panels} />
        </div>
      </section>

      {/* ---------- WHY GENOVA (gradient band) ---------- */}
      <section className={`${styles.sheet} ${styles.grad}`}>
        <div className={styles.wrap}>
          <h2 className={`${styles.h2} ${styles.onDark}`} data-anim="heading">Promises we can actually keep.</h2>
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
          <span className={styles.kicker} data-anim="heading">How a website build works</span>
          <h2 className={styles.h2} data-anim="heading">From first call to a custom site, in as little as 5 business days.</h2>
          <div className={styles.steps}>
            {steps.map((s) => (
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
          <span className={styles.kicker} data-anim="heading">Website packages</span>
          <h2 className={styles.h2} data-anim="heading">Custom websites, published prices.</h2>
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
              Compare website features, care plans and rush delivery <span aria-hidden="true">→</span>
            </Link>
            <Link href="/pricing#alternatives" className={styles.textLink}>
              See how we compare to DIY builders and agencies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ (cream) ---------- */}
      <section className={`${styles.sheet} ${styles.cream}`}>
        <div className={`${styles.wrap} ${styles.faqWrap}`}>
          <h2 className={styles.h2} data-anim="heading">Questions, answered straight.</h2>
          <div className={styles.faq}>
            {faq.map((f) => (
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
            Get found. Get seen.{" "}
            <span className={styles.gradText}>Get booked.</span>
          </h2>
          <p className={styles.finalSub}>
            Find out where your leads are slipping through. The audit is free and takes us about 15
            minutes. Orlando-based, serving all of {site.regionName}.
          </p>
          <div className={styles.heroActions}>
            <Link href={`/contact?plan=${leadLeakAudit.slug}`} className={styles.btnGrad}>
              {leadLeakAudit.cta} <span aria-hidden="true">→</span>
            </Link>
            <a href={site.phoneHref} className={styles.btnGhostDark}>
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
