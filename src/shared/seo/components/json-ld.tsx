import { jsonLdScriptProps } from '../utils/json-ld/helpers';

type JsonLdProps = {
  data: Parameters<typeof jsonLdScriptProps>[0];
};

export function JsonLd({ data }: JsonLdProps) {
  return <script {...jsonLdScriptProps(data)} />;
}
