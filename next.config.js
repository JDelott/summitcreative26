/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["your-domain.com"], // Add your domain if you're using external images
  },
};

module.exports = nextConfig;
