import type { NextConfig } from "next";

const blobHost = process.env.CMS_BLOB_HOSTNAME;

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/admin", destination: "/admin/images", permanent: false },
    ];
  },
  images: {
    remotePatterns: blobHost
      ? [
          {
            protocol: "https",
            hostname: blobHost,
            pathname: "/cms/**",
            search: "",
          },
        ]
      : [],
  },
  outputFileTracingIncludes: { "/gallery": ["./public/images/**/*"] },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: ["192.168.1.18"],
};

export default nextConfig;
