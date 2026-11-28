'use server';

import { api } from '@/services/http/api';

export async function uploadImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  const r = await api<{ url: string }>('/uploads/image', { method: 'POST', body: fd });
  return r.ok ? { url: r.data.url } : { error: r.error.message };
}
