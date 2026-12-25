import { ImageResponse } from 'next/og';
import { BRAND, MarkSvg, brandFonts } from '@/lib/brand-image';

export const alt = 'Movelo: entregas más rápidas, negocios más libres';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: `linear-gradient(135deg, ${BRAND.night} 0%, ${BRAND.nightDeep} 100%)`,
          color: BRAND.white,
          padding: '72px 80px',
          fontFamily: 'Jakarta',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <MarkSvg size={76} />
          <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: '-0.03em' }}>movelo</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 80, fontWeight: 800, lineHeight: 1.04 }}>
          <div style={{ color: BRAND.accent }}>Entregas más rápidas</div>
          <div>negocios más libres</div>
        </div>
        <div style={{ fontSize: 30, fontWeight: 500, color: 'rgba(255,255,255,0.82)' }}>
          Repartidores cercanos · Rutas optimizadas · Avisos por WhatsApp
        </div>
      </div>
    ),
    { ...size, fonts: await brandFonts() }
  );
}
