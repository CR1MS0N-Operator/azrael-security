/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  async redirects() {
    return [
      {
        source: '/projects/aclguard',
        destination: '/projects/lant3rn',
        permanent: true,
      },
      {
        source: '/research/evasive-c2-implants',
        destination: '/research/stacksmash-re-2',
        permanent: true,
      },
    ];
  },
  experimental: {
    mdxRs: true,
  },
  async headers() {
    return [
      {
        // Apply security headers to all routes
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          // Content-Security-Policy is set per-request in src/middleware.ts
          // so script-src can carry a fresh nonce.
        ],
      },
    ];
  },
}

module.exports = withMDX(nextConfig)

