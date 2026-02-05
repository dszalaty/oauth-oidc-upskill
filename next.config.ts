import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's.gravatar.com',
        port: '',
        pathname: '/avatar/**',
        // search: 'd=https%3A%2F%2Fcdn.auth0.com%',
      },
    ],
  },
};

export default nextConfig;
