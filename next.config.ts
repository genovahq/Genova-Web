import type { NextConfig } from "next";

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
      // Every route except /studio: only this site may frame it.
      {
        source: "/((?!studio(?:/|$)).*)",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      // /studio: framable by this site (Presentation) and the Sanity Dashboard.
      // X-Frame-Options would block the Dashboard, so CSP frame-ancestors is used instead.
      {
        source: "/studio/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://www.sanity.io" },
        ],
      },
    ];
  },
};

export default nextConfig;
