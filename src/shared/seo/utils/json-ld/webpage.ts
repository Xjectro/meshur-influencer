import { getSiteUrl } from './helpers';
import type { WithContext } from './types';

export type WebPageJsonLd = WithContext<{
  '@type': 'WebPage';
  name: string;
  headline: string;
  url: string;
  isPartOf: { '@type': 'WebSite'; url: string };
}>;

type BuildWebPageOptions = {
  name: string;
  headline: string;
};

export function buildWebPageJsonLd({ name, headline }: BuildWebPageOptions): WebPageJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    headline,
    url: getSiteUrl(),
    isPartOf: { '@type': 'WebSite', url: getSiteUrl() },
  };
}
