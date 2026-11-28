import 'server-only';
import { getLocale } from '@/shared/i18n/server';
import { getToken } from './session';
import type { ApiError, Result } from './types';

const BASE = `${process.env.API_URL ?? 'http://localhost:3000'}/v1`;

type Opts = { method?: string; body?: unknown; query?: Record<string, unknown>; auth?: boolean; revalidate?: number; token?: string };

/** Calls the Meshur API from the server. Never throws: returns `{ ok, data | error }`. */
export async function api<T>(path: string, opts: Opts = {}): Promise<Result<T>> {
  const url = new URL(BASE + path);
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  }
  const headers: Record<string, string> = { 'accept-language': await getLocale() };
  const token = opts.auth === false ? null : (opts.token ?? (await getToken()));
  if (token) headers.authorization = `Bearer ${token}`;
  let body: BodyInit | undefined;
  if (opts.body instanceof FormData) body = opts.body;
  else if (opts.body !== undefined) {
    headers['content-type'] = 'application/json';
    body = JSON.stringify(opts.body);
  }
  try {
    const res = await fetch(url, {
      method: opts.method ?? 'GET',
      headers,
      body,
      ...(opts.revalidate !== undefined && !token ? { next: { revalidate: opts.revalidate } } : { cache: 'no-store' as const }),
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || json?.success === false) {
      const error: ApiError = {
        status: res.status,
        code: json?.errorCode ?? `HTTP_${res.status}`,
        message: json?.message ?? res.statusText,
        details: json?.details,
      };
      return { ok: false, error };
    }
    return { ok: true, data: (json?.data ?? json) as T };
  } catch (e) {
    return { ok: false, error: { status: 0, code: 'NETWORK', message: (e as Error).message } };
  }
}

/** For pages: returns data or a fallback, so a down API renders an empty state instead of crashing. */
export async function apiOr<T>(path: string, fallback: T, opts?: Opts): Promise<T> {
  const r = await api<T>(path, opts);
  return r.ok ? r.data : fallback;
}
