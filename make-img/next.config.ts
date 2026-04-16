import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // basePath removed — Studio now runs at root for studio.rubl.in subdomain
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4005",
      },
      {
        protocol: "http",
        hostname: "minio",
        port: "9000",
      },
    ],
  },
  turbopack: {},
  webpack: (config) => {
    // Required for Konva.js to work in Next.js
    config.externals = [...(config.externals || []), { canvas: "canvas" }];
    return config;
  },
};

export default nextConfig;
