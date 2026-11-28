import { notFound } from 'next/navigation';
import { CommentsPanel } from '@/features/creator/comments-panel';
import { PostForm } from '@/features/creator/post-form';
import { apiOr } from '@/services/http/api';
import type { Post } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { Btn } from '@/shared/ui/m/button';
import { PageHeader } from '@/shared/ui/m/card';

export default async function EditVideo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { t } = await getT();
  const post = (await apiOr<Post[]>('/influencer/posts', [])).find((p) => p.id === id);
  if (!post) notFound();
  return (
    <>
      <PageHeader title={t('videos.edit')} actions={<Btn variant="outline" href="/videos">{t('common.back')}</Btn>} />
      <PostForm post={post} />
      <div className="mt-4"><CommentsPanel postId={post.id} /></div>
    </>
  );
}
