/**
 * Returns an optimized image URL.
 * All food photography in this template comes from Pexels (free license, replaceable).
 * Replace the URLs in `src/data/images.ts` with your own photography at any time.
 */
export function img(src: string, width = 800, height?: number): string {
  if (!src) return '';
  if (src.startsWith('data:') || src.startsWith('blob:') || src.startsWith('/')) return src;
  if (src.includes('images.pexels.com')) {
    const base = src.split('?')[0];
    const params = new URLSearchParams({ auto: 'compress', cs: 'tinysrgb', w: String(width) });
    if (height) {
      params.set('h', String(height));
      params.set('fit', 'crop');
    }
    return `${base}?${params.toString()}`;
  }
  return src;
}
