import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')

  // 'unsafe-inline' is intentionally absent from script-src: only nonce-tagged
  // scripts run. 'strict-dynamic' lets nonce'd entry scripts (Next runtime,
  // gtag.js) load their own dependencies without a host allowlist.
  const csp = [
    "default-src 'self'",
    // Glassen's optics core is WASM; only the homepage hero needs to compile it.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${
      request.nextUrl.pathname === '/' ? " 'wasm-unsafe-eval'" : ''
    } https://www.googletagmanager.com`,
    // React/Next inject inline styles; nonce-per-style is impractical, kept scoped.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://formspree.io https://www.google-analytics.com",
    "media-src 'self'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' https://formspree.io",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  // Next.js reads the nonce from the CSP request header and applies it to
  // the framework scripts it renders.
  requestHeaders.set('Content-Security-Policy', csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = {
  matcher: [
    {
      source: '/((?!_next/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
