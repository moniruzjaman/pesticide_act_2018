import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Keep production builds honest: TypeScript errors must fail CI and Vercel.
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: false,
};

export default nextConfig;
