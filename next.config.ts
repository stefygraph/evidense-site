import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Year-end greeting, two cuts: self-contained static pages in
      // public/2026, outside the app layout (no analytics, not in the sitemap).
      { source: "/2026", destination: "/2026/index.html" },
      { source: "/2026/institutions", destination: "/2026/institutions/index.html" },
    ];
  },
  async redirects() {
    return [
      // Placeholder note removed from The Briefing (it was a template, not
      // an article). Permanent redirect so any indexed or shared link lands
      // on the Briefing index rather than a 404.
      {
        source: "/insights/better-decisions-under-pressure",
        destination: "/insights",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
