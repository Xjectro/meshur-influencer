import { apiFetch } from '@/services/http/raw';
import { getAccessToken } from '@/services/auth/token.service';


const KINDS = new Set(['video']);

/**
 * Streams a video upload straight to the API (server actions cap bodies at 1 MB; videos are up to 50 MB).
 * The browser posts multipart/form-data here; the httpOnly session token is added on the way through.
 */
export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.has(kind)) return Response.json({ error: 'NOT_FOUND' }, { status: 404 });
  if (!(await getAccessToken())) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const res = await apiFetch(`/uploads/${kind}`, {
    method: 'POST',
    headers: { 'content-type': req.headers.get('content-type') ?? '' },
    body: req.body,
  }).catch(() => null);
  if (!res) return Response.json({ error: 'NETWORK' }, { status: 502 });
  const json = (await res.json().catch(() => ({}))) as { data?: { url?: string }; url?: string; message?: string };
  const url = json.data?.url ?? json.url;
  return url ? Response.json({ url }) : Response.json({ error: json.message ?? 'UPLOAD_FAILED' }, { status: res.status || 400 });
}
