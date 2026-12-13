import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: 'security',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://52.64.117.32:8000/api/:path*',
      },
    ];
  },
};

export default nextConfig;

