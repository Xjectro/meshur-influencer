'use client';

import type { ActionState } from '@/shared/lib/form';
import { ActionForm } from './action-form';
import { confirmDialog } from './error-dialog';
import type { BtnProps } from './button';
import { Submit } from './submit';

/** One-click action button: posts hidden fields to a server action. */
export function ActButton({ action, fields, children, variant = 'secondary', size = 'sm', confirm, success }: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  fields: Record<string, string | number | boolean | undefined>;
  children: React.ReactNode;
  variant?: BtnProps['variant'];
  size?: BtnProps['size'];
  confirm?: string;
  success?: string;
}) {
  return (
    <ActionForm action={action} success={success}>
      {Object.entries(fields).map(([k, v]) => v !== undefined && <input key={k} type="hidden" name={k} value={String(v)} />)}
      <Submit variant={variant} size={size} onClick={(e) => {
        if (!confirm) return;
        e.preventDefault();
        const form = e.currentTarget.form;
        void confirmDialog(confirm, { danger: variant === 'danger' }).then((ok) => ok && form?.requestSubmit());
      }}>
        {children}
      </Submit>
    </ActionForm>
  );
}
