import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildWebPageJsonLd,
  buildWebSiteJsonLd,
  getSiteUrl,
  JsonLd,
  SITE_NAME,
  SITE_URL,
} from '@/shared/seo';

export function HomeStructuredData() {
  return (
    <>
      <JsonLd
        data={buildWebSiteJsonLd({
          searchUrlTemplate: SITE_URL && getSiteUrl('/?s={search_term_string}'),
        })}
      />
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebPageJsonLd({ name: SITE_NAME, headline: SITE_NAME })} />
      <JsonLd data={buildBreadcrumbJsonLd([{ name: 'Home', url: '/' }])} />
    </>
  );
}
