import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The docs are written in MDX.
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  // The captures have small text. AVIF keeps its colors sharp, and the exact sizes they are shown at avoid resampling.
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1176, 1440, 1764, 2352, 2700, 3528],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Turbopack takes the plugins by name.
export default createMDX({ options: { remarkPlugins: ["remark-gfm"] } })(nextConfig);
