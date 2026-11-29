/**
 * Messages that used to be toasts now open the app-wide notice dialog (NoticeDialog): a clear, centred
 * confirmation the user acknowledges. Same call shape as before: toast.success('Saved'), toast.error('…').
 */
export type NoticeTone = 'success' | 'error' | 'info';
export type NoticeOptions = { description?: string; copy?: string; action?: { label: string; href: string } };
export type Notice = NoticeOptions & { tone: NoticeTone; title: string };
export const NOTICE_EVENT = 'meshur:notice';

function show(tone: NoticeTone, title: string, opts: NoticeOptions = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<Notice>(NOTICE_EVENT, { detail: { tone, title, ...opts } }));
}

export const toast = Object.assign((title: string, opts?: NoticeOptions) => show('info', title, opts), {
  success: (title: string, opts?: NoticeOptions) => show('success', title, opts),
  error: (title: string, opts?: NoticeOptions) => show('error', title, opts),
  info: (title: string, opts?: NoticeOptions) => show('info', title, opts),
});
