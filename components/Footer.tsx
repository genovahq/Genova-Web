import Link from "next/link";
import { site } from "@/lib/site";
import { marketingLinks, websiteLinks } from "@/lib/menu";
import { cityPath } from "@/lib/data/cities";
import { getContent } from "@/sanity/fetch";
import Wordmark from "./Wordmark";

export default async function Footer() {
  const [{ industries }, { cities }] = await Promise.all([getContent("industries"), getContent("cities")]);
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-cols">
          <div>
            <Link href="/" className="wordmark" style={{ fontSize: "0.95rem" }}>
              <Wordmark />
            </Link>
            <p className="footer-blurb">
              Marketing for service businesses: ads, Google and instant follow-up on every lead, plus
              custom websites. Orlando-based, serving all of {site.regionName}.
            </p>
            <div className="footer-contact">
              <a href={site.phoneHref} className="btn-ghost" style={{ fontSize: "0.82rem" }}>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="btn-ghost" style={{ fontSize: "0.82rem" }}>
                {site.email}
              </a>
            </div>
          </div>

          <div>
            <h3>Marketing</h3>
            <ul>
              {marketingLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/pricing">Pricing</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Websites</h3>
            <ul>
              {websiteLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Industries</h3>
            <ul>
              {industries.slice(0, 5).map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`}>{i.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/industries">All industries</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/work">Our Work</Link>
              </li>
              <li>
                <Link href="/orlando-web-design">Orlando Web Design</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        <nav className="footer-areas" aria-label="Service areas">
          <span className="footer-areas-label">Service areas</span>
          <ul>
            <li>
              <Link href="/orlando-web-design">Orlando</Link>
            </li>
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={cityPath(c.slug)}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-bottom">
          <p className="f-meta">
            © {new Date().getFullYear()} {site.name} · {site.city}, {site.region} · Serving{" "}
            {site.regionName}
          </p>
          <div className="f-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
