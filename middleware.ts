import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_FILE = /(\.(.*))$/;
const AUTH_PATHS = ['/auth/login', '/auth/register', '/api'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/fonts') || PUBLIC_FILE.test(pathname)) {
    return NextResponse.next();
  }

  if (AUTH_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get('sb-access-token');
  const refreshToken = request.cookies.get('sb-refresh-token');

  if (!accessToken && !refreshToken) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/auth/login';
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/dashboard/:path*', '/students/:path*', '/batches/:path*', '/attendance/:path*', '/tests/:path*', '/materials/:path*', '/performance/:path*', '/houses/:path*', '/api/:path*'],
};
