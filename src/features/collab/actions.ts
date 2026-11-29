'use server';

import { run } from '@/services/http/run';

export async function respondCollab(id: string, action: 'accept' | 'decline', reply?: string) {
  return run(`/creator/collabs/${id}`, 'POST', { action, reply }, ['/collabs']);
}
