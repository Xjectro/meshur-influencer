import { type NextRequest, NextResponse } from 'next/server';
import { CACHE_ID_KEY } from './services/auth/cache.constants';

/**
 * Assigns each visitor a cache id cookie if they do not have one yet.
 */
export default function proxy(request: NextRequest) {
  const response = NextResponse.next();

  if (!request.cookies.has(CACHE_ID_KEY)) {
    response.cookies.set(CACHE_ID_KEY, crypto.randomUUID(), {
      maxAge: 60 * 60 * 24,
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    });
  }

  return response;
}

export const config = {
  // Skip Next.js internals, API routes and static files.
  matcher: ['/((?!_next|api|.*\\.[\\w]+$).*)'],
};
