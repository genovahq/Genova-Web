import { getContent } from "@/sanity/fetch";
import { SectionHead } from "./ui";
import Stars from "./Stars";

/**
 * Social proof: real, permissioned testimonials from lib/data/proof.ts
 * (if any), followed by the commitments block — promises Genova Web sets and
 * controls, which stay useful even once reviews exist.
 *
 * Deliberately no invented quotes, no made-up client names, no "trusted by
 * 50+ businesses" counter. See the header comment in lib/data/proof.ts.
 */
export default async function Proof() {
  const { testimonials, commitments, sections } = await getContent("proof");
  const hasTestimonials = testimonials.length > 0;

  return (
    <section className="block" id="proof">
      <div className="wrap">
        {hasTestimonials && (
          <>
            <SectionHead kicker={sections.reviewsKicker} title={sections.reviewsTitle} />
            <div className={testimonials.length === 1 ? "quote-solo" : "grid-2"}>
              {testimonials.map((t) => (
                <figure key={t.name + t.business} className="quote reveal">
                  {!!t.rating && <Stars rating={t.rating} />}
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <b>{t.name}</b>
                    {[t.role, t.business].filter(Boolean).join(", ")}
                    {t.location ? ` · ${t.location}` : ""}
                    {t.source ? ` · Verified ${t.source}` : ""}
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}

        <div className={hasTestimonials ? "proof-commit-gap" : undefined}>
          <SectionHead
            kicker={sections.commitmentsKicker}
            title={sections.commitmentsTitle}
            lead={sections.commitmentsLead}
          />
          <div className="grid-3">
            {commitments.map((c) => (
              <div key={c.title} className="commit reveal">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
