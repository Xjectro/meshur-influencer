'use server';

import { revalidatePath } from 'next/cache';
import { api } from '@/services/http/api';
import { str, type ActionState } from '@/shared/lib/form';
import { run } from '@/services/http/run';
import type { Post, ProductHit } from '@/shared/types';

type A = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/** Product search for tagging (active products only, public catalogue). */
export async function searchProducts(q: string): Promise<ProductHit[]> {
  const r = await api<{ items: ProductHit[] }>('/products', { auth: false, query: { q, limit: 12 } });
  return r.ok ? r.data.items : [];
}

export async function savePost(input: { id?: string; videoUrl: string; posterUrl?: string; caption: string; productIds: string[] }): Promise<{ ok: true; post: Post } | { ok: false; error: string; message?: string }> {
  const { id, ...body } = input;
  const r = id
    ? await api<Post>(`/influencer/posts/${id}`, { method: 'PATCH', body: { caption: body.caption, productIds: body.productIds, posterUrl: body.posterUrl } })
    : await api<Post>('/influencer/posts', { method: 'POST', body });
  if (!r.ok) return { ok: false, error: r.error.code, message: r.error.message };
  revalidatePath('/videos');
  revalidatePath('/');
  return { ok: true, post: r.data };
}

export const setPostStatus: A = async (_, fd) => run(`/influencer/posts/${str(fd, 'id')}`, 'PATCH', { status: str(fd, 'status') }, ['/videos']);
export const deletePost: A = async (_, fd) => run(`/influencer/posts/${str(fd, 'id')}`, 'DELETE', undefined, ['/videos', '/']);

export const saveProfile: A = async (_, fd) => {
  const avatar = JSON.parse(str(fd, 'avatar') ?? '[]') as string[];
  return run('/influencer/me', 'PATCH', {
    displayName: str(fd, 'displayName'),
    bio: str(fd, 'bio') ?? '',
    ...(avatar[0] ? { avatarUrl: avatar[0] } : {}),
    socials: { instagram: str(fd, 'instagram') ?? '', tiktok: str(fd, 'tiktok') ?? '', youtube: str(fd, 'youtube') ?? '' },
  }, ['/', '/profile']);
};

export async function postComments(postId: string) {
  const r = await api<{ items: import('@/shared/types').PostComment[] }>(`/influencer/posts/${postId}/comments`, { query: { limit: 100 } });
  return r.ok ? r.data.items : [];
}

export async function removeComment(commentId: string) {
  const r = await api(`/influencer/comments/${commentId}`, { method: 'DELETE' });
  if (r.ok) revalidatePath('/videos');
  return r.ok;
}

export const saveIban: A = async (_, fd) =>
  run('/influencer/me', 'PATCH', { iban: (str(fd, 'iban') ?? '').replace(/\s+/g, '').toUpperCase(), ibanHolder: str(fd, 'ibanHolder') }, ['/wallet']);

export const requestPayout: A = async (_, fd) => run('/influencer/payouts', 'POST', { amount: Number((str(fd, 'amount') ?? '0').replace(',', '.')), currency: str(fd, 'currency') ?? 'TRY' }, ['/wallet']);
