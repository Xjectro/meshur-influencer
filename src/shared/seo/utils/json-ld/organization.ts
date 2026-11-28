import { SITE_NAME } from '../site-config';
import { getSiteUrl } from './helpers';
import type { WithContext } from './types';

export type OrganizationJsonLd = WithContext<{
  '@type': 'Organization';
  name: string;
  url: string;
}>;

export function buildOrganizationJsonLd(): OrganizationJsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: getSiteUrl(),
  };
}
