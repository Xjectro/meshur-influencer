'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useActionState, useState } from 'react';
import { useLocale, useT } from '@/shared/i18n/client';
import { Field } from '@/shared/ui/m/field';
import { FormMessage } from '@/shared/ui/m/form-message';
import { Submit } from '@/shared/ui/m/submit';
import { startAuth, verifyAuth, type AuthState } from './actions';

export function AuthForm({ mode = 'login', role, next = '/', allowRegister = false }: {
  mode?: 'login' | 'register'; role?: string; next?: string; allowRegister?: boolean;
}) {
  const t = useT();
  const locale = useLocale();
  const [startState, start] = useActionState<AuthState, FormData>(startAuth, null);
  const [verifyState, verify] = useActionState<AuthState, FormData>(verifyAuth, null);
  const [back, setBack] = useState(0);
  const onOtp = startState?.step === 'otp' && back < 1 && verifyState?.step !== 'credentials';
  const purpose = mode;

  if (onOtp) {
    return (
      <form action={verify} className="space-y-4">
        <input type="hidden" name="email" value={startState.email} />
        <input type="hidden" name="purpose" value={purpose} />
        <input type="hidden" name="next" value={next} />
        {role && <input type="hidden" name="role" value={role} />}
        <button type="button" onClick={() => setBack(1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> {t('common.back')}
        </button>
        <div>
          <h2 className="text-[22px] font-semibold">{t('auth.otpTitle')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('auth.otpText', { email: startState.email ?? '' })}</p>
        </div>
        <input name="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required autoFocus
          className="m-input h-14 text-center text-[26px] font-semibold tracking-[0.5em]" placeholder="••••••" />
        <FormMessage state={verifyState} />
        <Submit size="lg" className="w-full">{t('auth.verify')}</Submit>
      </form>
    );
  }

  return (
    <form action={(fd) => { setBack(0); start(fd); }} className="space-y-4">
      <input type="hidden" name="purpose" value={purpose} />
      <input type="hidden" name="locale" value={locale} />
      {purpose === 'register' && (
        <div className="grid grid-cols-2 gap-3">
          <Field name="firstName" label={t('auth.firstName')} required autoComplete="given-name" />
          <Field name="lastName" label={t('auth.lastName')} required autoComplete="family-name" />
        </div>
      )}
      <Field name="email" type="email" label={t('auth.email')} required autoComplete="email" defaultValue={startState?.email} />
      <Field name="password" type="password" label={t('auth.password')} required minLength={8}
        autoComplete={purpose === 'register' ? 'new-password' : 'current-password'} />
      <FormMessage state={verifyState?.step === 'credentials' ? verifyState : startState} />
      <Submit size="lg" className="w-full">{purpose === 'register' ? t('auth.createAccount') : t('auth.continue')}</Submit>
      {allowRegister && (
        <p className="text-center text-sm text-muted-foreground">
          {purpose === 'register' ? t('auth.haveAccount') : t('auth.noAccount')}{' '}
          <Link className="m-link" href={`${purpose === 'register' ? '/login' : '/register'}?next=${encodeURIComponent(next)}`}>
            {purpose === 'register' ? t('auth.signIn') : t('auth.signUp')}
          </Link>
        </p>
      )}
    </form>
  );
}
