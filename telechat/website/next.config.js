/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    return [
      { source: '/sitemap.xml', destination: '/seo/sitemap.xml' },
      { source: '/robots.txt', destination: '/seo/robots.txt' },
    ];
  },
};

module.exports = nextConfig;
