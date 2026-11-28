import type { NextConfig } from "next";

/**
 * The site is exported as fully static HTML (no server, no external APIs).
 * Vercel serves the `out/` folder directly; see /vercel.json at the repository root.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
