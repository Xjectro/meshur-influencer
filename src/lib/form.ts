/** Helpers for reading FormData in server actions. */
export const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;
};
export const num = (fd: FormData, k: string) => {
  const v = str(fd, k);
  return v === undefined ? undefined : Number(v.replace(',', '.'));
};
export const bool = (fd: FormData, k: string) => fd.get(k) === 'on' || fd.get(k) === 'true';

export type ActionState = { ok?: boolean; error?: string; message?: string; fields?: Record<string, string> } | null;
