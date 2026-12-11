import type { Metadata } from "next";
import { Suspense } from "react";
import { Crumbs, FaqList } from "@/components/ui";
import Questionnaire from "@/components/Questionnaire";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { getContent, getContentClean } from "@/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContentClean("contactPage");
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: "/contact" },
    openGraph: { url: "/contact", title: "Contact | Genova Web" },
  };
}

export default async function ContactPage() {
  const [c, cleanCopy] = await Promise.all([getContent("contactPage"), getContentClean("contactPage")]);
  const crumbs = [{ name: "Contact", path: "/contact" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} id="schema-contact-crumbs" />
      <JsonLd data={faqSchema(cleanCopy.faq.items)} id="schema-contact-faq" />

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
              <span className="kicker">{c.intro.kicker}</span>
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
                {c.intro.title}
              </h1>
              <p>{c.intro.body}</p>
              <ul className="contact-points">
                {c.intro.points.map((point, i) => (
                  <li key={i}>
                    <span>{String(i + 1).padStart(2, "0")}</span> {point}
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 30, fontSize: "0.9rem" }}>
                {c.intro.callPrefix}{" "}
                <a href={site.phoneHref} style={{ color: "var(--accent)" }}>
                  {site.phone}
                </a>{" "}
                {c.intro.emailPrefix}{" "}
                <a href={`mailto:${site.email}`} style={{ color: "var(--accent)" }}>
                  {site.email}
                </a>
                .
                <br />
                {c.intro.serving}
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
          <span className="kicker reveal">{c.faq.kicker}</span>
          <FaqList items={c.faq.items} />
        </div>
      </section>
    </>
  );
}
