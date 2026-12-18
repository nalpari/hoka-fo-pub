import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: '/story/utmb', destination: '/explore/partnerships/utmb' }];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'dms.deckers.com', pathname: '/hoka/image/upload/**' },
    ],
  },
};

export default nextConfig;
