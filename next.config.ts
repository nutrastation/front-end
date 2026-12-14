import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/2026/06/15',
        destination: '/guides',
        statusCode: 301,
      },
      {
        source: '/2026/06/15/:path*',
        destination: '/guides',
        statusCode: 301,
      },
      {
        source: '/collections/all',
        destination: '/products',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
