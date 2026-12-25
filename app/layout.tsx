import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import Providers from '@/components/Providers';
import ConsentManager from '@/components/consent/ConsentManager';
import { SITE_URL } from '@/lib/site';
import './globals.css';

// Tipografía de la marca (docs/MARCA.md): Plus Jakarta Sans variable, una sola familia para
// titulares (800) y texto (400–600). Servida desde @fontsource, sin depender de Google en el build.
// Solo el subconjunto latin: cubre el español completo (á, é, ñ, ¿, ¡).
const jakarta = localFont({
  src: '../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-jakarta',
  display: 'swap',
});

const title = 'Movelo | Entregas más rápidas, negocios más libres';
const description =
  'Movelo conecta pequeños comercios con repartidores cercanos, optimiza rutas y avisa a tus clientes por WhatsApp, sin comisiones abusivas.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    url: '/',
    siteName: 'Movelo',
    locale: 'es_CO',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = {
  themeColor: '#0B1B3F',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${jakarta.variable} antialiased`}>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <Providers>{children}</Providers>
        <ConsentManager />
        <Analytics />
      </body>
    </html>
  );
}
