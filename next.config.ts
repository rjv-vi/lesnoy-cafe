import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// На GitHub Pages сайт живёт по пути /lesnoy-cafe/, локально — по /
const basePath = isProd ? "/lesnoy-cafe" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
