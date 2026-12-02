import type { NextConfig } from "next";

/** Site estático (pasta out/): sobe em qualquer hospedagem, ex.: Vercel, Netlify, Cloudflare Pages. */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
