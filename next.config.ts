import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

    eslint: {
    ignoreDuringBuilds: true,
  },

  // ✅ Disable TypeScript errors during Vercel build
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
