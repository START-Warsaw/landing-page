import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Page changes run inside a browser View Transition (cross-fade, see app/template.tsx).
  experimental: { viewTransition: true },
  images: {
    // Optimised images are keyed by source content, so they can be cached for a month.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "www.startwarsaw.org" },
      { protocol: "https", hostname: "ndb.startwarsaw.org" },
      { protocol: "https", hostname: "images.lumacdn.com" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/apply-now",
        destination: "/apply",
        permanent: true,
      },
      {
        source: "/jobs",
        destination: "https://start-jobs-six.vercel.app/jobs",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
