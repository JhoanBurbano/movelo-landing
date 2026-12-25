import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { BRAND, MARK_PATH } from './brand';

export { BRAND, MARK_PATH };

/** Isotipo como SVG para ImageResponse. */
export function MarkSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill={BRAND.brand} />
      <path d={MARK_PATH} stroke={BRAND.white} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="23.2" r="2.6" fill={BRAND.accent} />
    </svg>
  );
}

/** Plus Jakarta Sans estática (satori no admite fuentes variables ni woff2). */
export async function brandFonts() {
  const dir = join(process.cwd(), 'node_modules/@fontsource/plus-jakarta-sans/files');
  const [bold, medium] = await Promise.all([
    readFile(join(dir, 'plus-jakarta-sans-latin-800-normal.woff')),
    readFile(join(dir, 'plus-jakarta-sans-latin-500-normal.woff')),
  ]);
  return [
    { name: 'Jakarta', data: bold, weight: 800 as const, style: 'normal' as const },
    { name: 'Jakarta', data: medium, weight: 500 as const, style: 'normal' as const },
  ];
}
