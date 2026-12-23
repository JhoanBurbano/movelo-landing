import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Movelo: entregas más rápidas, negocios más libres';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const montserrat = await readFile(join(process.cwd(), 'node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#003670',
          color: '#ffffff',
          padding: '72px 80px',
          fontFamily: 'Montserrat',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="#003670" />
            <rect x="0.5" y="0.5" width="31" height="31" rx="5.5" stroke="#FFFFFF" strokeOpacity="0.25" />
            <path d="M8 22C11 19 14 25 18 16" stroke="#A9D800" strokeWidth="2" strokeDasharray="2 1" />
            <circle cx="8" cy="22" r="3" fill="#003670" stroke="#FFBE00" strokeWidth="1.5" />
            <circle cx="18" cy="16" r="3" fill="#FFBE00" />
            <path d="M13.5 10.5L16 8L18.5 10.5" stroke="#FFBE00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ fontSize: 48 }}>Movelo</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, lineHeight: 1.05 }}>
          <div style={{ color: '#FFBE00' }}>Entregas más rápidas,</div>
          <div>negocios más libres.</div>
        </div>
        <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.8)' }}>
          Repartidores cercanos · Rutas optimizadas · Avisos por WhatsApp
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Montserrat', data: montserrat, weight: 700, style: 'normal' }] }
  );
}
