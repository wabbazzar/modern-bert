import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/modern-bert',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
