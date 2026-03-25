/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: process.env.CDN_URL,
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/candidatos',
        destination: '/carreiras/recolocacao-candidatos',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
