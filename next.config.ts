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
            hostname: "pl2hlbda9l4ekqs5.public.blob.vercel-storage.com",
            pathname: "/cms/**",
            search: "",
          },
        ]
      : [],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
