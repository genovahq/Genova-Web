import Link from "next/link";
import { alternativeComparison } from "@/lib/data/plans";
import { testimonials } from "@/lib/data/proof";
import Stars from "./Stars";

/*
 * Genova Web vs DIY builders vs traditional agencies.
 * Desktop: a table with the Genova column highlighted.
 * Phones: one card per row, Genova's answer first, the other two beneath.
 * Below it, the line from a real review that backs up the table's point
 * (fair prices, no extra fees), shown only if that review still says it.
 */
const PULL = "prices are fair and hid no extra fees";

export default function Comparison() {
  const review = testimonials.find((t) => t.quote.includes(PULL));

  return (
    <div className="cmp-block reveal">
      {/* Desktop / tablet table */}
      <div className="table-scroll cmp-table">
        <table className="cmp">
          <caption className="hp">
            Comparison of Genova Web against DIY website builders and traditional agencies
          </caption>
          <thead>
            <tr>
              <th scope="col">&nbsp;</th>
              <th scope="col" className="hi">
                <span className="cmp-badge">Genova Web</span>
              </th>
              <th scope="col">DIY builder</th>
              <th scope="col">Traditional agency</th>
            </tr>
          </thead>
          <tbody>
            {alternativeComparison.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td className="hi">{row.genova}</td>
                <td>{row.diy}</td>
                <td>{row.agency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: stacked cards */}
      <ul className="cmp-cards" aria-label="Genova Web compared with DIY builders and agencies">
        {alternativeComparison.map((row) => (
          <li key={row.label} className="cmp-card">
            <span className="cmp-card-label">{row.label}</span>
            <p className="cmp-card-genova">
              <span className="cmp-badge">Genova Web</span>
              {row.genova}
            </p>
            <dl className="cmp-card-others">
              <div>
                <dt>DIY builder</dt>
                <dd>{row.diy}</dd>
              </div>
              <div>
                <dt>Traditional agency</dt>
                <dd>{row.agency}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      {review && (
        <figure className="cmp-proof">
          {!!review.rating && <Stars rating={review.rating} />}
          <blockquote>&ldquo;{PULL.charAt(0).toUpperCase() + PULL.slice(1)}.&rdquo;</blockquote>
          <figcaption>
            {review.name}, {[review.role, review.business].filter(Boolean).join(", ")}
            {review.source ? ` · ${review.source}` : ""}
            {" · "}
            <Link href="/#reviews">Read the full review</Link>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
