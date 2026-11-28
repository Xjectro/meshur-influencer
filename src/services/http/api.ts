import 'server-only';
import type { ApiError, Result } from '@/shared/types';
import { request } from './client';
import type { ApiError as HttpError } from './error-handler';

type Opts = { method?: string; body?: unknown; query?: Record<string, unknown>; auth?: boolean; revalidate?: number; token?: string };

/** Calls the Meşhur API through the http service. Never throws: returns `{ ok, data | error }` (data = the envelope's `data`). */
export async function api<T>(path: string, opts: Opts = {}): Promise<Result<T>> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  }
  const url = qs.size ? `${path}${path.includes('?') ? '&' : '?'}${qs}` : path;
  try {
    const json = await request<{ success?: boolean; data?: T; errorCode?: string; message?: string } | T>(url, {
      method: opts.method ?? 'GET',
      body: opts.body as BodyInit | undefined,
      auth: opts.auth,
      token: opts.token,
      ...(opts.revalidate !== undefined ? { next: { revalidate: opts.revalidate } } : {}),
    });
    const env = json as { success?: boolean; data?: T; errorCode?: string; message?: string } | null;
    if (env && typeof env === 'object' && env.success === false) {
      return { ok: false, error: { status: 200, code: env.errorCode ?? 'ERROR', message: env.message ?? '' } };
    }
    return { ok: true, data: (env && typeof env === 'object' && 'data' in env ? env.data : json) as T };
  } catch (e) {
    const err = e as HttpError;
    const error: ApiError = {
      status: err?.status ?? 0,
      code: err?.code ?? (err?.status ? `HTTP_${err.status}` : 'NETWORK'),
      message: err?.message ?? 'Network error',
      details: (err?.details as { details?: unknown })?.details ?? err?.details,
    };
    return { ok: false, error };
  }
}

/** For pages: data or a fallback, so a down API renders an empty state instead of crashing. */
export async function apiOr<T>(path: string, fallback: T, opts?: Opts): Promise<T> {
  const r = await api<T>(path, opts);
  return r.ok ? r.data : fallback;
}
