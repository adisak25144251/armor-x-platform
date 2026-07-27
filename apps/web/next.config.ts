import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@armor-x/auth",
    "@armor-x/database",
  ],
};

export default nextConfig;