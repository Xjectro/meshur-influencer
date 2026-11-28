/** Absolute API URL for a path (`/products` → `${API_URL}/v1/products`). No server-only deps (usable in proxy.ts). */
export function apiUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = process.env.API_URL;
  if (!base) throw new Error('API_URL is not set');
  return `${base.replace(/\/$/, '')}/v1${path}`;
}
