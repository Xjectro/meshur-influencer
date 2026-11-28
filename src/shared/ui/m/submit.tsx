'use client';

import { Loader2 } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { Btn, type BtnProps } from './button';

export function Submit({ children, ...props }: BtnProps) {
  const { pending } = useFormStatus();
  return (
    <Btn type="submit" disabled={pending || props.disabled} {...props}>
      {pending && <Loader2 className="animate-spin" />}
      {children}
    </Btn>
  );
}
