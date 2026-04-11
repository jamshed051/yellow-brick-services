import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { extractUserFromRequest } from './lib/jwt-auth';

export async function middleware(req: NextRequest) {
  const user = extractUserFromRequest(req);

  if (!user && req.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/admin/login', req.url));
  }

  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
