'use server';

import { redirect } from 'next/navigation';
import { api } from '@/services/http/api';
import { str, type ActionState } from '@/shared/lib/form';
import { clearAccessToken, setAccessToken } from '@/services/auth/token.service';
import type { User } from '@/shared/types';

export type AuthState = (NonNullable<ActionState> & { step?: 'credentials' | 'otp'; email?: string; purpose?: 'login' | 'register' }) | null;

/** Step 1: password (or new account) → the API e-mails a 6-digit code. */
export async function startAuth(_: AuthState, fd: FormData): Promise<AuthState> {
  const purpose = str(fd, 'purpose') === 'register' ? 'register' : 'login';
  const email = str(fd, 'email') ?? '';
  const body =
    purpose === 'register'
      ? { email, password: str(fd, 'password'), firstName: str(fd, 'firstName'), lastName: str(fd, 'lastName'), locale: str(fd, 'locale') }
      : { email, password: str(fd, 'password') };
  const r = await api(`/auth/${purpose}`, { method: 'POST', body, auth: false });
  if (!r.ok) return { step: 'credentials', purpose, email, error: r.error.code, message: r.error.message };
  return { step: 'otp', purpose, email };
}

/** Step 2: code → token cookie. `role` limits the panel to creators. */
export async function verifyAuth(_: AuthState, fd: FormData): Promise<AuthState> {
  const purpose = str(fd, 'purpose') === 'register' ? 'register' : 'login';
  const email = str(fd, 'email') ?? '';
  const role = str(fd, 'role');
  const r = await api<{ accessToken: string; user: User }>(`/auth/${purpose}-verify-otp-code`, {
    method: 'POST', body: { email, otpCode: str(fd, 'otp') }, auth: false,
  });
  if (!r.ok) return { step: 'otp', purpose, email, error: r.error.code, message: r.error.message };
  if (role && !r.data.user.roles.includes(role as User['roles'][number])) {
    return { step: 'credentials', purpose, email, error: 'ROLE_REQUIRED' };
  }
  await setAccessToken(r.data.accessToken);
  redirect(str(fd, 'next') || '/');
}

export async function logout() {
  await clearAccessToken();
  redirect('/');
}
