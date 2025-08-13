const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  experimental: {
    appDir: true
  },

  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1600],
    imageSizes: [16, 32, 48, 64, 96]
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
    styledComponents: true
  },

  eslint: {
    dirs: ["src", "components", "pages"],
  },

  // Add webpack configuration for path aliases
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Add path aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
      '@/data': path.resolve(__dirname, 'src/data'),
    };

    // Important: return the modified config
    return config;
  }
};

module.exports = nextConfig;