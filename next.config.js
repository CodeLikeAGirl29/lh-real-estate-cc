/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
<<<<<<< HEAD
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
=======
  images: {
    formats: ["image/avif", "image/webp"],
>>>>>>> b474f92b1a5afb88db8d538e3fdbb569f9213f97
  },
};

module.exports = nextConfig;
