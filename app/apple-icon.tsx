import { ImageResponse } from 'next/og';
import { BRAND, MARK_PATH } from '@/lib/brand';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// Ícono para la pantalla de inicio de iOS: el isotipo a sangre (iOS redondea las esquinas).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: BRAND.brand }}>
        <svg width="180" height="180" viewBox="0 0 32 32" fill="none">
          <path d={MARK_PATH} stroke={BRAND.white} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="23.2" r="2.6" fill={BRAND.accent} />
        </svg>
      </div>
    ),
    size
  );
}
