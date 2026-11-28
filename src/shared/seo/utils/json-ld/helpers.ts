import { SITE_URL } from '../site-config';
import type { WithContext } from './types';

export const getSiteUrl = (path = '/'): string => `${SITE_URL}${path}`;

export const jsonLdScriptProps = (data: WithContext<Record<string, unknown>>) => ({
  type: 'application/ld+json' as const,
  // Escape `<` so a value containing </script> cannot break out of the tag.
  dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, '\\u003c') },
});
