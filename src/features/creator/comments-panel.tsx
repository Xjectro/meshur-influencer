'use client';

import { BadgeCheck, MessageCircle, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PostComment } from '@/shared/types';
import { useT } from '@/shared/i18n/client';
import { Card, Empty } from '@/shared/ui/m/card';
import { confirmDialog } from '@/shared/ui/m/error-dialog';
import { postComments, removeComment } from './actions';

/** Comments under one of the creator's videos; the creator can delete any of them. */
export function CommentsPanel({ postId }: { postId: string }) {
  const t = useT();
  const [items, setItems] = useState<PostComment[] | null>(null);
  useEffect(() => { void postComments(postId).then(setItems); }, [postId]);
  const del = async (c: PostComment) => {
    if (!(await confirmDialog(t('videos.deleteCommentConfirm'), { danger: true }))) return;
    if (await removeComment(c.id)) setItems((l) => (l ?? []).filter((x) => x.id !== c.id));
  };
  return (
    <Card title={`${t('videos.commentsTitle')}${items ? ` (${items.length})` : ''}`}>
      {items?.length ? (
        <ul className="divide-y divide-border">
          {items.map((c) => (
            <li key={c.id} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-[12px] font-bold text-muted-foreground">{c.authorName[0]}</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[12.5px]"><b>{c.authorName}</b>{c.byCreator && <BadgeCheck className="size-3.5 text-primary" />}<span className="text-muted-foreground">· {new Date(c.createdAt).toLocaleDateString('tr-TR')}</span></p>
                <p className="text-[14px] break-words">{c.body}</p>
              </div>
              <button type="button" onClick={() => void del(c)} className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label={t('videos.delete')}><Trash2 className="size-4" /></button>
            </li>
          ))}
        </ul>
      ) : items ? <Empty icon={<MessageCircle />} title={t('videos.noComments')} className="py-6 md:py-6" /> : null}
    </Card>
  );
}
