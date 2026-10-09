import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.pmibdchapter.org',
      },
      {
        protocol: 'https',
        hostname: 'pmibdchapter.org',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cuubwwmxicczyohludij.supabase.co',
      },
    ],
  },
};

export default nextConfig;
