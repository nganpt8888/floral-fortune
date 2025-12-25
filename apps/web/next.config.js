/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@floral-fortune/ui', '@floral-fortune/types', '@floral-fortune/utils'],
  images: {
    domains: ['localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;