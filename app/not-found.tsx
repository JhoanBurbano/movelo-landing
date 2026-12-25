import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { LogoMark } from '@/components/ui/Logo';

export const metadata: Metadata = {
  title: 'Página no encontrada | Movelo',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="relative flex min-h-[80vh] items-center overflow-hidden bg-movelo-blue pb-20 pt-32 text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative max-w-xl text-center">
          <LogoMark className="mx-auto h-16 w-16" />
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-movelo-yellow">Error 404</p>
          <h1 className="mt-2 font-display text-3xl md:text-5xl">Esta ruta no lleva a ningún lado</h1>
          <p className="mt-4 text-lg text-white/80">La página que buscas no existe o cambió de dirección.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn btn-primary">
              <LuArrowLeft className="h-5 w-5" aria-hidden="true" /> Volver al inicio
            </Link>
            <Link href="/#contacto" className="btn btn-ghost">
              Escríbenos
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
