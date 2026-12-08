import type { Metadata } from "next";
import { Suspense } from "react";
import { Crumbs, FaqList } from "@/components/ui";
import Questionnaire from "@/components/Questionnaire";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: Free Lead Leak Audit or a Straight Quote",
  description:
    "Get a free Lead Leak Audit or a straight quote on marketing or a custom website, within 24 hours. No obligation. Orlando-based, serving all of Florida.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | Genova Web" },
};

const faq = [
  {
    q: "How quickly will I hear back?",
    a: "Within 24 hours, every time. That's a commitment we hold ourselves to: if we can't respond quickly before you're a customer, there's no reason to believe we would after.",
  },
  {
    q: "What happens after I send this?",
    a: "We read it, look at how you get customers today, and reply with a straight recommendation on what fits and roughly what it will cost. Asked for the free Lead Leak Audit? We run the test and send you what we found. No sales sequence, no drip emails.",
  },
  {
    q: "Do I need to have everything ready?",
    a: "No. You don't need copy, photos, or a brand to start. The questions here are enough for us to quote. We write the first draft of everything and you correct it.",
  },
  {
    q: "What if I don't know which package I need?",
    a: "Skip that question. Most people don't know, and guessing wrong doesn't matter. We recommend based on what you tell us about the business, not what you clicked.",
  },
  {
    q: "Is the quote free? And the audit?",
    a: "Yes, and there's no obligation attached to it. If we're not the right fit we'll say so, and where we can we'll point you somewhere that is.",
  },
];

export default function ContactPage() {
  const crumbs = [{ name: "Contact", path: "/contact" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-contact-crumbs" />
      <JsonLd data={faqSchema(faq)} id="schema-contact-faq" />

      <section className="block" style={{ paddingTop: 170 }}>
        <div className="wrap">
          <Crumbs items={crumbs} />
          <div className="contact-grid">
            {/*
             * No `reveal` on anything above the fold. The reveal start state is
             * opacity:0 until JS hydrates, which on a mid-range phone kept the
             * headline and form invisible for ~4.6s and tanked LCP (PageSpeed 77).
             * First-screen content must paint with the HTML, not after JS.
             */}
            <div className="contact-copy">
              <span className="kicker">Get started</span>
              <h1
                style={{
                  fontFamily: "var(--font-sora)",
                  fontWeight: 700,
                  fontSize: "clamp(1.9rem,4vw,2.8rem)",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.1,
                  marginBottom: 20,
                }}
              >
                Let&rsquo;s get you more customers.
              </h1>
              <p>
                Ask for a free Lead Leak Audit, or tell us what you need. We&rsquo;ll come back
                within 24 hours with an honest recommendation. Takes about two minutes.
              </p>
              <ul className="contact-points">
                <li>
                  <span>01</span> Free Lead Leak Audit, no obligation
                </li>
                <li>
                  <span>02</span> Response within 24 hours
                </li>
                <li>
                  <span>03</span> One team for marketing and websites
                </li>
                <li>
                  <span>04</span> You own your accounts, pages and data
                </li>
              </ul>
              <p style={{ marginTop: 30, fontSize: "0.9rem" }}>
                Prefer to talk? Call{" "}
                <a href={site.phoneHref} style={{ color: "var(--accent)" }}>
                  {site.phone}
                </a>{" "}
                or email{" "}
                <a href={`mailto:${site.email}`} style={{ color: "var(--accent)" }}>
                  {site.email}
                </a>
                .
                <br />
                Orlando-based, serving businesses across all of {site.regionName}.
              </p>
            </div>

            <div>
              {/* useSearchParams needs a Suspense boundary to stay statically rendered. */}
              <Suspense fallback={<div className="quiz" style={{ minHeight: 520 }} />}>
                <Questionnaire />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="block block-tight">
        <div className="wrap">
          <span className="kicker reveal">Before you ask</span>
          <FaqList items={faq} />
        </div>
      </section>
    </>
  );
}
