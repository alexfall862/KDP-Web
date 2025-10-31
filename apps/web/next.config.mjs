/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    const CMS = process.env.NEXT_PUBLIC_CMS_URL || 'http://127.0.0.1:1337'
    return [
      // Proxy ALL Strapi API calls through Next
      { source: '/cms-api/:path*', destination: `${CMS}/:path*` },
    ]
  },
}
export default nextConfig