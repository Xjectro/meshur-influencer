import 'server-only';
import { revalidatePath } from 'next/cache';
import { api } from '@/services/http/api';
import type { ActionState } from '@/shared/lib/form';

/** Calls the API from a server action and refreshes the given paths on success. */
export async function run(path: string, method: string, body?: unknown, revalidate: string[] = []): Promise<ActionState> {
  const r = await api(path, { method, body });
  if (!r.ok) return { error: r.error.code, message: r.error.message };
  revalidate.forEach((p) => revalidatePath(p, 'layout'));
  return { ok: true };
}
