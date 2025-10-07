/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['@prisma/client'],
  images: {
    domains: ['i.imgur.com'],
    unoptimized: true
  }
}

module.exports = nextConfig