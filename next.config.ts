import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    // Door art never changes under the same name while a visitor is on the site.
    return [{ source: '/doors/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] }];
  },
};

export default nextConfig;
