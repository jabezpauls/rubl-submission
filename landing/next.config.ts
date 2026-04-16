import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  skipTrailingSlashRedirect: true,
  async rewrites() {
    const crmApi = process.env.CRM_API_URL || "http://localhost:4003";
    const waitlistApi = process.env.API_URL || "http://localhost:4226";
    return [
      {
        source: "/api/auth/:path*/",
        destination: `${crmApi}/api/auth/:path*/`,
      },
      {
        source: "/api/auth/:path*",
        destination: `${crmApi}/api/auth/:path*/`,
      },
      {
        source: "/api/waitlist",
        destination: `${waitlistApi}/api/waitlist`,
      },
    ];
  },
};

export default nextConfig;
