import { renderOgImage } from '@/lib/og';
import { site } from '@/lib/site';

export const alt = 'Alen Damadzic';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    title: 'Alen Damadzic',
    description:
      'Product manager putting frontier AI into the hands of the construction industry. Writing on product, building and the odd side project.',
    eyebrow: site.description,
  });
}
