import { PostForm } from '@/features/creator/post-form';
import { getT } from '@/shared/i18n/server';
import { Btn } from '@/shared/ui/m/button';
import { PageHeader } from '@/shared/ui/m/card';

export default async function NewVideo() {
  const { t } = await getT();
  return (
    <>
      <PageHeader title={t('videos.new')} actions={<Btn variant="outline" href="/videos">{t('common.back')}</Btn>} />
      <PostForm />
    </>
  );
}
