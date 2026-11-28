import 'server-only';
import { cookies } from 'next/headers';
import { cache } from 'react';
import type { User } from './types';

export const TOKEN_COOKIE = 'meshur_token';

export async function getToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value ?? null;
}

export async function setToken(token: string) {
  (await cookies()).set(TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearToken() {
  (await cookies()).delete(TOKEN_COOKIE);
}

/** The signed-in user (once per request), or null. */
export const getMe = cache(async (): Promise<User | null> => {
  if (!(await getToken())) return null;
  const { api } = await import('./api');
  const r = await api<User>('/auth/profile');
  return r.ok ? r.data : null;
});
