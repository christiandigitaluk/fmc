import type { NextConfig } from "next";

/**
 * Four headers with no functional cost, deliberately stopping short of a
 * Content-Security-Policy. CSP is the one header in this family that can
 * genuinely break a page if scoped wrong — it would need to enumerate
 * Sanity's API and CDN domains, the OpenStreetMap embed on every church
 * page, and Next's own hydration script, and a mistake in any of those is
 * the kind of thing a quick check can miss. Worth doing as its own
 * carefully tested piece of work, not folded in here under time pressure.
 *
 * X-Frame-Options is SAMEORIGIN, not the stricter DENY: Sanity's
 * Presentation tool previews the site by loading it in an iframe inside
 * Studio, which is same-origin (Studio is served from /studio on this same
 * app) and DENY would break that.
 *
 * Permissions-Policy explicitly allows geolocation, which "Find a church
 * near you" uses, and clipboard-write, which the article share button's
 * copy-link uses. Blocking either by default would silently break a real
 * feature.
 */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "geolocation=(self), clipboard-write=(self), camera=(), microphone=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      // Thumbnails for YouTube videos shown before they're played.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
    // The circuit map is fine-detail cartography with small place labels,
    // which the default quality of 75 visibly mushes. Allow a higher setting
    // for that one image (Next only honours qualities listed here).
    qualities: [75, 92],
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      // The autumn plan PDF was retired when the winter plan went up. Printed
      // notices and saved links still point at it, so send them to the
      // current plan rather than a 404.
      // Encounter Together in Brazil closed for applications on 27 November
      // 2026 and its post came down; the link had gone out to stewards.
      {
        source: "/news/encounter-together-in-brazil",
        destination: "/news",
        permanent: false,
      },
      {
        source: "/documents/preaching-plan-sept-nov-2026.pdf",
        destination: "/documents/preaching-plan-dec-2026-feb-2027.pdf",
        permanent: false,
      },
      // The nav link was renamed from "Hall hire" to "Venue hire" and the
      // route with it. Nothing is indexed under the real domain yet, so
      // there's no SEO history to protect, but this catches anyone who
      // already bookmarked or was sent the old /hall-hire link. Query
      // strings (?church=...) carry through automatically.
      { source: "/hall-hire", destination: "/venue-hire", permanent: true },
      // "Connexion" is the Methodist Church's own name for itself as one
      // joined-up body, and the page was first published under the everyday
      // spelling. The old address keeps working for anyone who saved it.
      { source: "/safeguarding/connection", destination: "/safeguarding/connexion", permanent: true },
      // Addresses from the circuit's previous website that Google still has
      // indexed (taken from Search Console and a site: search, October 2026).
      // Each points at the page that now covers the same ground, so old
      // search results and bookmarks land somewhere useful and Google moves
      // their ranking across instead of dropping it with a 404.
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/copy-of-about-us", destination: "/about", permanent: true },
      { source: "/mission-and-ministry-strategy", destination: "/about", permanent: true },
      { source: "/copy-of-from-the-superintendent", destination: "/about", permanent: true },
      { source: "/circuit-ministers", destination: "/staff", permanent: true },
      { source: "/circuit-churches-details", destination: "/churches", permanent: true },
      { source: "/circuit-churches-gallery", destination: "/churches", permanent: true },
      { source: "/special-services-and-meetings", destination: "/events", permanent: true },
      { source: "/current-news", destination: "/news", permanent: true },
      { source: "/copy-of-current-news", destination: "/news", permanent: true },
      { source: "/circuit-preaching-plan", destination: "/preaching-plan", permanent: true },
      { source: "/volunteer-job-descriptions", destination: "/jobs", permanent: true },
      { source: "/safeguarding-officers-forms", destination: "/safeguarding", permanent: true },
      { source: "/connection-safeguarding", destination: "/safeguarding/connexion", permanent: true },
      { source: "/data-protection", destination: "/safeguarding/data-protection", permanent: true },
      { source: "/methodist-women-in-britain", destination: "/useful-links", permanent: true },
    ];
  },
};

export default nextConfig;
