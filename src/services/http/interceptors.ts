import { cookies } from 'next/headers';
import { getAccessToken } from '@/services/auth/token.service';
import { getLocale } from '@/shared/i18n/server';

/** fetch options plus the API's own: `auth: false` (public call), `token` (explicit bearer, e.g. right after sign-in). */
export type RequestOptions = RequestInit & { auth?: boolean; token?: string; next?: { revalidate?: number | false; tags?: string[] } };

export type RequestInterceptor = (input: RequestInfo, init?: RequestOptions) => Promise<[RequestInfo, RequestInit]>;
export type ResponseInterceptor = (response: Response) => Promise<Response>;

/** Bodies that go to fetch as they are (files, streams…); plain objects and arrays are sent as JSON. */
const isRawBody = (b: unknown) =>
  b instanceof FormData || b instanceof Blob || b instanceof URLSearchParams || b instanceof ArrayBuffer || ArrayBuffer.isView(b) ||
  (typeof ReadableStream !== 'undefined' && b instanceof ReadableStream);

export const requestInterceptor: RequestInterceptor = async (input, init = {}) => {
  const { auth, token: explicitToken, ...rest } = init;
  const headers = new Headers(rest.headers);
  const token = auth === false ? null : (explicitToken ?? (await getAccessToken()));
  if (token) headers.set('Authorization', `Bearer ${token}`);

  // Language of the visitor; the API localizes texts and errors with it.
  if (!headers.has('accept-language')) headers.set('accept-language', await getLocale());

  const jar = await cookies();
  // Shopper's country: prices, availability and shipping depend on it (the fetch cache keys on headers).
  const country = jar.get('meshur_country')?.value;
  if (country) headers.set('x-country', country);

  // Cached (revalidate) calls stay shared: per-visitor headers only on uncached ones.
  const cached = rest.next?.revalidate !== undefined && !token;
  if (!cached) {
    const sid = jar.get('meshur_sid')?.value;
    if (sid) headers.set('x-session-id', sid);
    // Influencer referral (30-day last click): the API stamps it on the order at checkout.
    const ref = jar.get('meshur_ref')?.value;
    if (ref) headers.set('x-ref', ref);
  }

  let body = rest.body as unknown;
  if (body !== undefined && body !== null && !isRawBody(body) && typeof body === 'object') {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(body);
  } else if (typeof body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return [
    input,
    {
      ...rest,
      body: body as BodyInit | null | undefined,
      headers,
      ...(cached ? {} : { cache: rest.cache ?? 'no-store', next: undefined }),
      ...(isRawBody(body) && body instanceof ReadableStream ? { duplex: 'half' } : {}),
    } as RequestInit,
  ];
};

export const responseInterceptor: ResponseInterceptor = async (response) => {
  if (!response.ok) throw response;
  return response;
};
