import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Friendly lowercase aliases for the events section.
      { source: "/events", destination: "/All-events", permanent: false },
      { source: "/events/:path*", destination: "/All-events/:path*", permanent: false },
      // Legacy blog URLs from the previous site.
      { source: "/blog", destination: "/blogs", permanent: false },
      { source: "/blog-details/:slug", destination: "/blogs/:slug", permanent: false },
      // Use-case pages moved from /use-cases/* to /usecases/*.
      { source: "/use-cases", destination: "/usecases/payments", permanent: false },
      { source: "/use-cases/:path*", destination: "/usecases/:path*", permanent: false },
      { source: "/usecases", destination: "/usecases/payments", permanent: false },
      // Common/legacy paths that have no page of their own (avoid 404s).
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/team", destination: "/about-us#team", permanent: true },
      { source: "/news", destination: "/blogs", permanent: false },
      { source: "/developers", destination: "/developer-hub", permanent: true },
      { source: "/validators", destination: "/validator", permanent: true },
      { source: "/chainpay", destination: "/enterprise", permanent: false },
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
    ];
  },
};

export default nextConfig;
