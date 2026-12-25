import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import Providers from '@/components/Providers';
import ConsentManager from '@/components/consent/ConsentManager';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// Tipografía de la marca: Montserrat Bold (servida desde @fontsource, sin depender de Google en el build).
// Solo el subconjunto latin: cubre el español completo (á, é, ñ, ¿, ¡). latin-ext era una segunda
// fuente precargada que competía con el texto principal (LCP).
const montserrat = localFont({
  src: [{ path: '../node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff2', weight: '700' }],
  variable: '--font-montserrat',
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
  themeColor: '#003670',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${montserrat.variable} antialiased`}>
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
