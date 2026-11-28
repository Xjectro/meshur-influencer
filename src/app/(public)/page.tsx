import { buildMetadata } from '@/shared/seo';
import { HomeStructuredData } from '@/shared/seo/components/home-structured-data';

export const metadata = buildMetadata({
  title: 'Modern Web Application Starter',
  description:
    'A modern, production-ready boilerplate with Next.js, TailwindCSS, and ShadCN UI. Build scalable web applications with dark mode and beautiful components.',
});

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      test
    </>
  );
}
