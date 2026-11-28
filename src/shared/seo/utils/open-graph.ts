import type { Metadata } from 'next';

import { DEFAULT_OG_IMAGE, SITE_NAME } from './site-config';

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  siteName: SITE_NAME,
  title: SITE_NAME,
  images: [DEFAULT_OG_IMAGE],
};

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => ({
  ...defaultOpenGraph,
  ...og,
});
