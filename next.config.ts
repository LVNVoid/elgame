import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'thumbnails.libretro.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'art.gametdb.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
