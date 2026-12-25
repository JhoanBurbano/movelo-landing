import type { Metadata } from 'next';
import Link from 'next/link';
import { LuInfo } from 'react-icons/lu';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DemoApp from '@/components/demo/DemoApp';

export const metadata: Metadata = {
  title: 'Demo | Movelo',
  description: 'Prueba Movelo con datos de ejemplo: publica un pedido como comercio o completa una ruta como repartidor.',
  alternates: { canonical: '/demo' },
  // Demo con datos de ejemplo: no debe aparecer en buscadores.
  robots: { index: false, follow: true },
};

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="relative overflow-hidden bg-night pb-20 pt-28 text-white md:pt-36">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
              <LuInfo className="h-4 w-4" aria-hidden="true" />
              Demo con datos de ejemplo
            </p>
            <h1 className="font-display text-4xl leading-tight md:text-5xl">Prueba Movelo en un minuto</h1>
            <p className="mt-4 text-lg text-white/80">
              Elige un flujo y recórrelo de punta a punta. Nombres, direcciones y distancias son ficticios; nada se guarda ni se
              envía.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl">
            <DemoApp />
          </div>

          <p className="mt-10 text-center text-white/75">
            ¿Te imaginas tu negocio así?{' '}
            <Link href="/#contacto" className="link text-accent">
              Escríbenos
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
