import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { routing } from './lib/i18n/routing'
import { locales } from './lib/i18n/locales'

const handleI18n = createMiddleware(routing)

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip API routes, static files, and Next.js internals
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/_vercel/') ||
    pathname.includes('/images/') ||
    pathname === '/favicon.ico' ||
    pathname.endsWith('.txt') ||
    pathname.endsWith('.xml')
  ) {
    return NextResponse.next()
  }

  // If URL already has a locale prefix, let next-intl handle it
  if (locales.some(loc => pathname.startsWith(`/${loc}/`) || pathname === `/${loc}`)) {
    return handleI18n(request)
  }

  // Legacy URLs without locale → redirect to /en/ (301 permanent)
  // e.g. /machines/flake-ice-machine → /en/machines/flake-ice-machine
  request.nextUrl.pathname = `/en${pathname}`
  return NextResponse.redirect(request.nextUrl, 301)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
