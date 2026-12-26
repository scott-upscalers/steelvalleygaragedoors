import type { NextConfig } from "next";

/** Addresses from the client's previous website, so old links and Google results keep working. */
const OLD_PATHS: Record<string, string> = {
  "/akron-oh": "/service-areas/akron-oh",
  "/cleveland-oh": "/service-areas/cleveland-oh",
  "/youngstown-oh": "/service-areas/youngstown-oh",
  "/garage-door-repair": "/services/garage-door-repair-service",
  "/broken-spring-repair": "/services/garage-door-spring-repair",
  "/garage-door-opener-repair": "/services/garage-door-opener-repair",
  "/garage-door-installation": "/services/garage-door-installation",
  "/garage-door-replacement": "/services/garage-door-installation",
  "/garage-door-tune-ups": "/services/garage-door-maintenance",
  "/reviews": "/#reviews",
  "/privacy-policy": "/privacy",
  "/accessibility": "/contact",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return Object.entries(OLD_PATHS).map(([source, destination]) => ({ source, destination, permanent: true }));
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

export default nextConfig;
