import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const baseConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Bilingual 404 for addresses outside the [locale] routes.
    globalNotFound: true,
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

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...baseConfig,
      // In production worker/index.ts picks the language for "/".
      async redirects() {
        return [{ source: "/", destination: "/ar", permanent: false }];
      },
    };
  }
  // The site is built as static files served by Cloudflare.
  return { ...baseConfig, output: "export" };
}
