export type WithContext<T extends Record<string, unknown>> = T & {
  '@context': 'https://schema.org';
};
