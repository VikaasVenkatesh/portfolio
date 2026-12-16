import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    formats: ["image/avif", "image/webp"],
  },
  redirects() {
    return [
      {
        source: "/resume",
        destination: "/Vikaas_Venkatesh_Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
