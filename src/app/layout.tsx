import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { NavigationEvents } from '@/shared/layout/navigation-events';
import { I18nProvider } from '@/shared/i18n/client';
import { LANG_TAG } from '@/shared/i18n/config';
import { getLocale } from '@/shared/i18n/server';
import { ClientProviders } from '@/shared/providers/client-provider';
import { ErrorDialog } from '@/shared/ui/m/error-dialog';
import { Toaster } from '@/shared/ui/primitives/sonner';
import { SITE_NAME, SITE_URL } from '@/shared/seo';
import '@/styles/globals.css';

/** Poppins everywhere (latin-ext for Turkish letters). */
const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL || 'http://localhost:3000'),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={LANG_TAG[locale]} className={poppins.variable} suppressHydrationWarning>
      <body className="overflow-x-hidden">
        <ClientProviders>
          <I18nProvider locale={locale}>
            <NavigationEvents />
            {children}
            <Toaster position="top-center" />
            <ErrorDialog />
          </I18nProvider>
        </ClientProviders>
      </body>
    </html>
  );
}
