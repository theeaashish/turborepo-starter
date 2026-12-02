import type { NextConfig } from "next";
import { resolve } from "node:path";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/database", "@repo/env"],
  reactCompiler: true,
  turbopack: {
    root: resolve(__dirname, "../.."),
  },
};

export default nextConfig;
