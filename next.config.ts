import type { NextConfig } from "next";

const publicCmsUrl =
  process.env.NEXT_PUBLIC_STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_API_URL;
const cmsUploads = publicCmsUrl
  ? [new URL(`${publicCmsUrl.replace(/\/$/, "")}/uploads/**`)]
  : [];

const nextConfig: NextConfig = {
  distDir: "next-build",
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      ...cmsUploads,
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
      },
      {
        protocol: "https",
        hostname: "**.skyyatraa.com",
      },
      {
        protocol: "https",
        hostname: "**.aamirzaidi.dev",
      },
      {
        protocol: "https",
        hostname: "api-skyyatra.aamirzaidi.dev",
      },
    ],
  },
};

export default nextConfig;
