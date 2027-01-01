import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Michroma, Sora, Inter, Poppins } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealProvider from "@/components/RevealProvider";
import MotionProvider from "@/components/motion/MotionProvider";
import { ContactTracking } from "@/components/ContactTracking";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { SanityLive } from "@/sanity/live";
import HideOnStudio from "@/components/HideOnStudio";
import NovaChat from "@/components/NovaChat";
import "./globals.css";

/*
 * Fonts are self-hosted by next/font. The original site pulled three families
 * from the Google Fonts CDN with a render-blocking <link>, which cost a
 * connection + stylesheet round-trip before any text could paint. This removes
 * both and adds automatic size-adjust fallbacks, so swapping the font in
 * doesn't shift the layout (CLS).
 */
const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-michroma",
});

const sora = Sora({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

const inter = Inter({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Only the Nova chat uses Poppins, so it isn't preloaded: the browser fetches it
// when the chat appears.
const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Genova Web | Get Found. Get Seen. Get Booked.",
    // Every child page gets the brand appended automatically.
    template: "%s | Genova Web",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  keywords: [
    "marketing agency Orlando",
    "service business marketing Florida",
    "Google Ads management",
    "Facebook ads for service businesses",
    "Local Services Ads",
    "local SEO Florida",
    "custom website design Orlando",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Genova Web | Get Found. Get Seen. Get Booked.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Genova Web | Get Found. Get Seen. Get Booked.",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  // Never cap zoom — capping it fails WCAG 1.4.4.
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f4ef",
  colorScheme: "dark",
};

/*
 * GA4 measurement ID. Public by design — it ships in the client HTML on every
 * site that uses it, so there's nothing gained by hiding it in an env var.
 *
 * Gated to production deploys only. Without this, local dev sessions and
 * Vercel preview builds would fire real pageviews and quietly pollute the
 * reports with traffic that isn't customers. VERCEL_ENV is read at build time
 * in this server component, so no client bundle is affected.
 */
const GA_MEASUREMENT_ID = "G-MZFP57T56W";
const analyticsEnabled = process.env.VERCEL_ENV === "production";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled: isDraftMode } = await draftMode();
  return (
    <html
      lang="en"
      className={`${michroma.variable} ${sora.variable} ${inter.variable} ${poppins.variable}`}
      /*
       * The inline script below adds `js` to this element's class list before
       * React hydrates, so the client className legitimately differs from the
       * server one. This is the documented escape hatch for that pattern (the
       * same one theme-switcher scripts use); it suppresses the warning for
       * this element's attributes only, not for any child content.
       */
      suppressHydrationWarning
    >
      <head>
        {/*
         * Adds html.js before first paint so the reveal animation's hidden
         * start state only ever applies when JS is actually running. Inline
         * and synchronous on purpose — it must beat the first paint or
         * content would flash.
         */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <HideOnStudio>
          <Nav />
        </HideOnStudio>
        <main id="main">{children}</main>
        <HideOnStudio>
          <Footer />
          <RevealProvider />
          <MotionProvider />
          <ContactTracking />
          <NovaChat />
        </HideOnStudio>
        {/* Sanity: publishes show up within seconds; click-to-edit in the Studio preview. */}
        <SanityLive />
        {isDraftMode && <VisualEditing />}
        <JsonLd data={organizationSchema()} id="schema-org" />
        <JsonLd data={websiteSchema()} id="schema-website" />
      </body>
      {/*
       * GA loads with lazyOnload: after the page has finished loading and the
       * browser is idle. The @next/third-parties component fetched the 180KB
       * gtag.js at high priority alongside the CSS and fonts, which on a
       * throttled phone connection pushed first paint back. Pageviews still
       * record; only a visitor who leaves before the page finishes loading is
       * missed, which is an acceptable trade for a faster first screen.
       */}
      {analyticsEnabled && (
        <HideOnStudio>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="lazyOnload"
          />
          <Script id="ga-init" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
          </Script>
        </HideOnStudio>
      )}
    </html>
  );
}
