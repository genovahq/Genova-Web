import type { NextConfig } from "next";

// Next.js draft-mode cookie, present only after the Studio turns on a preview.
const DRAFT_COOKIE = "__prerender_bypass";
const STUDIO_FRAME_ANCESTORS = "frame-ancestors 'self' https://www.sanity.io";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Images edited in Sanity are served from its CDN.
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  async redirects() {
    return [
      // AI Lead Capture is no longer part of website builds; Lead Leak Fix replaces it.
      { source: "/services/ai-lead-capture", destination: "/marketing/lead-leak-fix", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // Public visitors, every route except /studio and the draft-mode switches:
      // only this site may frame it.
      {
        source: "/((?!studio(?:/|$)|api/draft-mode(?:/|$)).*)",
        missing: [{ type: "cookie", key: DRAFT_COOKIE }],
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      // Studio previews (draft-mode cookie set by /api/draft-mode/enable): the page
      // sits inside the Studio, which may itself sit inside the Sanity Dashboard,
      // so allow both. X-Frame-Options can't list sanity.io, so CSP is used.
      {
        source: "/((?!studio(?:/|$)|api/draft-mode(?:/|$)).*)",
        has: [{ type: "cookie", key: DRAFT_COOKIE }],
        headers: [{ key: "Content-Security-Policy", value: STUDIO_FRAME_ANCESTORS }],
      },
      // /studio and the draft-mode switches: framable by this site and the Sanity Dashboard.
      {
        source: "/:path(studio|studio/.*|api/draft-mode/.*)",
        headers: [{ key: "Content-Security-Policy", value: STUDIO_FRAME_ANCESTORS }],
      },
    ];
  },
};

export default nextConfig;
