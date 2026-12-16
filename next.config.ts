
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  // Security: Enable strict type checking in production
  typescript: {
    ignoreBuildErrors: false,
  },
  // Note: eslint config removed - not supported in Next.js 16
  // ESLint will run automatically during builds unless disabled via CLI

  // Bundling firebase-admin (rather than leaving it external) lets Turbopack
  // handle the CJS/ESM interop for its jose dependency correctly — as an
  // external, Turbopack's externalImport bridge throws ERR_REQUIRE_ESM
  // trying to load jwks-rsa's synchronous require('jose') at runtime.
  serverExternalPackages: [],

  // Security Headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups'
          },
          {
            key: 'Content-Security-Policy',
            value: "object-src 'none'; base-uri 'self'; frame-ancestors 'self';"
          }
        ],
      },
    ];
  },

  images: {
    // Vercel's image optimizer has a monthly free quota; once it runs out every photo
    // returns 402 and disappears. Serve the originals directly instead.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'inline',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'drive.google.com',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com',
      }
    ],
  },
};

export default nextConfig;
