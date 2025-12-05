import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: '/api/platzi-auth/:path*',
        destination: 'https://fakeapi.platzi.com/en/rest/auth-jwt/:path*',
      },
    ];
  },
};

export default nextConfig;
