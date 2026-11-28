import { NavigationEvents } from '@/shared/layout/navigation-events';
import { ClientProviders } from '@/shared/providers/client-provider';
import { mergeOpenGraph, SITE_NAME, SITE_URL } from '@/shared/seo';
import { Layout } from '@/shared/ui/react/design-system';
import '@/styles/globals.css';
import type { Metadata } from 'next';

type Props = {
  children: React.ReactNode;
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL || 'http://localhost:3000'),
  title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
  openGraph: mergeOpenGraph(),
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: Props) {
  return (
    <Layout>
      <body className="overflow-x-hidden">
        <ClientProviders>
          <NavigationEvents />
          {children}
        </ClientProviders>
      </body>
    </Layout>
  );
}
