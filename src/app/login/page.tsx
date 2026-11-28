import { AuthForm } from '@/features/auth/auth-form';
import { getT } from '@/shared/i18n/server';
import { AuthCard } from '@/shared/layout/auth-card';

export default async function LoginPage() {
  const { t } = await getT();
  return (
    <AuthCard title={t('login.title')} subtitle={t('login.subtitle')} suffix="creator">
      <AuthForm next="/" role="influencer" />
    </AuthCard>
  );
}
