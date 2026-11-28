import 'server-only';
import { cache } from 'react';
import { api } from '@/services/http/api';
import type { User } from '@/shared/types';
import { getAccessToken } from './token.service';

/** The signed-in user (fetched once per request), or null. */
export const getMe = cache(async (): Promise<User | null> => {
  if (!(await getAccessToken())) return null;
  const r = await api<User>('/auth/profile');
  return r.ok ? r.data : null;
});
