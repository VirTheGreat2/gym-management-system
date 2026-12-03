import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      allowedOrigins: [
        '*.app.github.dev',
        'humble-fiesta-r766gjjxvpg3x995-3000.app.github.dev',
        'localhost:3000',
      ],
    },
  },
};

export default nextConfig;
