import Link from "next/link";
import { alternativeComparison, type ComparisonRow } from "@/lib/data/plans";
import { getContent } from "@/sanity/fetch";
import Stars from "./Stars";

/*
 * Genova Web vs DIY builders vs traditional agencies.
 * Desktop: a table with the Genova column highlighted.
 * Phones: one compact card, Genova's answer first on each row, the first
 * few rows visible and the rest behind "Show all" (to keep scrolling short).
 * Below it, the line from a real review that backs up the table's point
 * (fair prices, no extra fees), shown only if that review still says it.
 */
const PULL = "prices are fair and hid no extra fees";
const MOBILE_VISIBLE = 4;

function MobileRows({ rows }: { rows: ComparisonRow[] }) {
  return (
    <ul className="cmp-rows">
      {rows.map((row) => (
        <li key={row.label}>
          <span className="cmp-row-label">{row.label}</span>
          <p className="cmp-row-genova">{row.genova}</p>
          <p className="cmp-row-others">
            <b>DIY:</b> {row.diy}
            <br />
            <b>Agency:</b> {row.agency}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default async function Comparison() {
  const { testimonials } = await getContent("proof");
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

      {/* Phones: one compact card. The first rows show; the rest open on tap. */}
      <div className="cmp-mobile">
        <p className="cmp-mobile-head">
          <span className="cmp-badge">Genova Web</span>
          <span>vs DIY builders and agencies</span>
        </p>
        <MobileRows rows={alternativeComparison.slice(0, MOBILE_VISIBLE)} />
        {alternativeComparison.length > MOBILE_VISIBLE && (
          <details className="cmp-more">
            <summary>
              <span className="cmp-more-open">
                Show all {alternativeComparison.length} comparisons
              </span>
              <span className="cmp-more-close">Show fewer</span>
            </summary>
            <MobileRows rows={alternativeComparison.slice(MOBILE_VISIBLE)} />
          </details>
        )}
      </div>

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
