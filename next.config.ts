import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` produces a fully static site in /out
  // that can be hosted on Vercel, Netlify, Cloudflare Pages, GitHub Pages or S3.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Lets you open the dev server from your LAN address (e.g. a phone on the same Wi-Fi).
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
};

export default nextConfig;
