/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  output: 'export',

  basePath: '/vihanga-portfolio',
  assetPrefix: '/vihanga-portfolio/',

  trailingSlash: true,

  images: {
    unoptimized: true,
    qualities: [75, 90, 100],
  },
};

export default nextConfig;