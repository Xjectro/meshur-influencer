import type { Metadata } from 'next';

import { mergeOpenGraph } from './open-graph';
import { DEFAULT_OG_IMAGE, SITE_NAME } from './site-config';

type BuildMetadataOptions = {
  title: string;
  description: string;
  slug?: string;
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
};

export function buildMetadata({
  title,
  description,
  slug,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  type = 'website',
}: BuildMetadataOptions): Metadata {
  const fullTitle = `${title} — ${SITE_NAME}`;
  const canonical = `/${slug ?? ''}`;

  return {
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    alternates: { canonical },
    openGraph: mergeOpenGraph({
      type,
      title: fullTitle,
      description,
      url: canonical,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    }),
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
