/** @type {import('next').NextConfig} */

// Old blog URLs -> where that content lives now. The first two were merged
// during the Digital Ledger -> Coast Is Clear consolidation; the rest are
// posts from the hardcoded lib/blogPosts.jsx blog whose topic is covered by
// an MDX post in content/posts.
const BLOG_REDIRECTS = {
  "buying-waterfront-florida-flood-zones-dock-permits": "flood-zones-okaloosa-county",
  "flood-zones-decoded": "flood-zones-okaloosa-county",
  "florida-wind-mitigation-inspection-guide": "florida-wind-mitigation-guide",
  "florida-homestead-exemption-amendment-3-2026": "florida-homestead-exemption-guide",
  "first-time-home-buyer-guide-okaloosa-county-florida": "first-time-homebuyer-guide-emerald-coast",
  "pcs-eglin-hurlburt-bah-va-loan-guide": "pcs-eglin-hurlburt-guide",
};

const nextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The PCS planner is a standalone page in public/pcs.html, served at /pcs.
  async rewrites() {
    return [{ source: "/pcs", destination: "/pcs.html" }];
  },
  async redirects() {
    return Object.entries(BLOG_REDIRECTS).map(([from, to]) => ({
      source: `/blog/${from}`,
      destination: `/blog/${to}`,
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
