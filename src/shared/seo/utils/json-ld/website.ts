import { SITE_NAME } from '../site-config';
import { getSiteUrl } from './helpers';
import type { WithContext } from './types';

export type WebSiteJsonLd = WithContext<{
  '@type': 'WebSite';
  name: string;
  url: string;
  potentialAction?: {
    '@type': 'SearchAction';
    target: {
      '@type': 'EntryPoint';
      urlTemplate: string;
    };
    'query-input': string;
  };
}>;

type BuildWebSiteOptions = {
  searchUrlTemplate?: string;
};

export function buildWebSiteJsonLd({ searchUrlTemplate }: BuildWebSiteOptions = {}): WebSiteJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: getSiteUrl(),
    ...(searchUrlTemplate && {
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: searchUrlTemplate,
        },
        'query-input': 'required name=search_term_string',
      },
    }),
  };
}
