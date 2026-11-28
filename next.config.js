/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Merged into one comprehensive flood-zone article during the
      // Digital Ledger -> Coast Is Clear blog consolidation.
      {
        source: "/blog/buying-waterfront-florida-flood-zones-dock-permits",
        destination: "/blog/flood-zones-okaloosa-county",
        permanent: true,
      },
      {
        source: "/blog/flood-zones-decoded",
        destination: "/blog/flood-zones-okaloosa-county",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
