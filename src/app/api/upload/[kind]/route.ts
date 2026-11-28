import { getToken } from '@/lib/session';

const API = `${process.env.API_URL ?? 'http://localhost:3000'}/v1`;

const KINDS = new Set(['video']);

/**
 * Streams a video upload straight to the API (server actions cap bodies at 1 MB; videos are up to 50 MB).
 * The browser posts multipart/form-data here; the httpOnly session token is added on the way through.
 */
export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!KINDS.has(kind)) return Response.json({ error: 'NOT_FOUND' }, { status: 404 });
  const token = await getToken();
  if (!token) return Response.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const res = await fetch(`${API}/uploads/${kind}`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': req.headers.get('content-type') ?? '' },
    body: req.body,
    // @ts-expect-error -- Node fetch needs this to stream a request body
    duplex: 'half',
  }).catch(() => null);
  if (!res) return Response.json({ error: 'NETWORK' }, { status: 502 });
  const json = (await res.json().catch(() => ({}))) as { data?: { url?: string }; url?: string; message?: string };
  const url = json.data?.url ?? json.url;
  return url ? Response.json({ url }) : Response.json({ error: json.message ?? 'UPLOAD_FAILED' }, { status: res.status || 400 });
}
