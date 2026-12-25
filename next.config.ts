import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The docs are written in MDX.
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // It cannot optimize AVIF, and the captures already are: `pnpm captures` does it.
    ignoreIssue: [{ path: "**/_images/*.avif", title: "AVIF image not supported" }],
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
