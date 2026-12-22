import type { NextConfig } from 'next';
import path from 'path';

// Report-only: the browser logs violations to the console but blocks nothing.
// Once no violations show up in production, rename the header to `Content-Security-Policy` to enforce it.
// Osano (cookie consent, app/layout.tsx): the script and its iframe come from cmp.osano.com; it calls the consent,
// tattle, disclosure, locale and lookups endpoints, and starts a Web Worker from a blob: URL (worker-src).
// SRI isn't possible (osano.js changes on every config publish).
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cmp.osano.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://cmp.osano.com https://consent.api.osano.com https://tattle.api.osano.com https://disclosure.api.osano.com https://locale.cmp.osano.com https://lookups.api.osano.com",
  "frame-src https://cmp.osano.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'v5.airtableusercontent.com' },
      { protocol: 'https', hostname: 'coin-images.coingecko.com' },
      { protocol: 'https', hostname: 'assets.coingecko.com' },
      { protocol: 'https', hostname: 'www.ledger.com' },
      { protocol: 'https', hostname: 'li.fi' },
      { protocol: 'https', hostname: 'swapkit.dev' },
      { protocol: 'https', hostname: '*.trustwallet.com' },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
