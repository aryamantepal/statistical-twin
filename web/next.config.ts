import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH=/statistical-twin to serve under a sub-path
// (e.g. aryamantepal.com/statistical-twin). Empty for a standalone deploy.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  images: { unoptimized: true },
  // Pairs without a prerendered page share the static /vs page, so they never render or cache per URL.
  async rewrites() {
    return { beforeFiles: [], afterFiles: [], fallback: [{ source: "/vs/:a/:b", destination: "/vs" }] };
  },
  // sharp (~20 MB with its native libvips) is only used to optimize images, which is off above, but the
  // tracer still copies it into every function. Leave it out.
  outputFileTracingExcludes: {
    "/**": ["node_modules/.pnpm/sharp@*/**", "node_modules/.pnpm/@img+sharp-*/**"],
  },
};

export default nextConfig;
