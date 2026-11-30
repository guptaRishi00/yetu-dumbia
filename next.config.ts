import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Every image goes through our own loader (lib/imageLoader.ts): Wix and Unsplash resize on their
    // own CDNs, the logo's sizes are committed in public/_img. Vercel's on-demand optimiser is never
    // called: it bills per transformation, and over the free quota it returns 402 (blank images).
    // Same fix as the Softexedge site. Never use `unoptimized`: phones would get full-size originals.
    loader: "custom",
    loaderFile: "./lib/imageLoader.ts",
    // Yetu's own photography, hotlinked from her current Wix site (yetucoaching.com), plus Unsplash
    // photos the user picked (free licence). Move to /public or a CDN before launch.
    remotePatterns: [
      { protocol: "https", hostname: "static.wixstatic.com", pathname: "/media/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" },
    ],
  },
  partialPrefetching: true,
  reactCompiler: true,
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
