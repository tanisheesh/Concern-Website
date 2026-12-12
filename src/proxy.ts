import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session      = request.cookies.get('__session')?.value;

  if (pathname === '/admin' || pathname === '/admin/') {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (pathname.startsWith('/admin/smp')) {
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Do not redirect /admin/login on the cookie alone: an expired or foreign cookie
  // would bounce between here and /admin/smp. The login page verifies the session.

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
