import 'server-only';
import { type RequestOptions, requestInterceptor } from './interceptors';
import { apiUrl } from './url';

/**
 * The raw API Response (streams, CSV/PDF downloads, upload pass-through) with the same headers and auth as
 * the http service. Use `api()` for JSON.
 */
export async function apiFetch(path: string, init: RequestOptions = {}): Promise<Response> {
  const [input, req] = await requestInterceptor(apiUrl(path), init);
  return fetch(input, req);
}
