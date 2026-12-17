import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@synemaze/core", "@synemaze/db", "@synemaze/media", "@synemaze/providers", "@synemaze/ui"],
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["lucide-react"] },
};

export default nextConfig;
