import { saveProfile } from '@/features/creator/actions';
import { apiOr } from '@/services/http/api';
import type { Creator } from '@/shared/types';
import { getT } from '@/shared/i18n/server';
import { ActionForm } from '@/shared/ui/m/action-form';
import { Card, PageHeader } from '@/shared/ui/m/card';
import { Field, TextArea } from '@/shared/ui/m/field';
import { ImageUpload } from '@/shared/ui/m/image-upload';
import { Submit } from '@/shared/ui/m/submit';

export default async function Profile() {
  const { t } = await getT();
  const c = await apiOr<Creator | null>('/influencer/me', null);
  if (!c) return null;
  return (
    <>
      <PageHeader title={t('profile.title')} subtitle={t('profile.subtitle')} />
      <ActionForm action={saveProfile} success={t('profile.saved')} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title={t('profile.title')}>
          <div className="space-y-3">
            <div><span className="m-label">{t('profile.avatar')}</span><ImageUpload name="avatar" max={1} initial={c.avatarUrl ? [c.avatarUrl] : []} /></div>
            <Field name="displayName" label={t('profile.displayName')} defaultValue={c.displayName} required maxLength={60} />
            <TextArea name="bio" label={t('profile.bio')} defaultValue={c.bio} maxLength={300} />
            <div className="grid grid-cols-2 gap-3">
              <Field label={t('profile.handle')} value={`@${c.handle}`} readOnly disabled />
              <Field label={t('profile.code')} value={c.refCode} readOnly disabled />
            </div>
            <p className="text-[12px] text-muted-foreground">{t('profile.fixed')}</p>
          </div>
        </Card>
        <div className="space-y-4">
          <Card title={t('profile.socials')}>
            <div className="space-y-3">
              <Field name="instagram" label={t('profile.instagram')} defaultValue={c.socials?.instagram} placeholder="kullaniciadi" maxLength={80} />
              <Field name="tiktok" label={t('profile.tiktok')} defaultValue={c.socials?.tiktok} placeholder="kullaniciadi" maxLength={80} />
              <Field name="youtube" label={t('profile.youtube')} defaultValue={c.socials?.youtube} placeholder="https://youtube.com/@kanal" maxLength={120} />
            </div>
          </Card>
          <Submit className="w-full">{t('common.save')}</Submit>
        </div>
      </ActionForm>
    </>
  );
}
