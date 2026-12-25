'use client';

import Link from 'next/link';
import { LuMail } from 'react-icons/lu';
import Logo from '@/components/ui/Logo';
import { CONTACT_EMAIL } from '@/lib/site';
import { track } from '@/lib/analytics';
import { HAS_CLARITY, openConsentSettings } from '@/components/consent/consent-store';

export default function Footer() {
  return (
    <footer className="bg-[#00203f] py-14 text-white/80">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs leading-relaxed">
              La plataforma que conecta pequeños comercios con repartidores cercanos, optimiza rutas y reduce costos de entrega.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <h2 className="mb-4 font-display text-base text-white">Enlaces</h2>
            <ul className="space-y-2.5">
              <li><Link href="/#que-es" className="hover:text-movelo-yellow">¿Qué es Movelo?</Link></li>
              <li><Link href="/#beneficios" className="hover:text-movelo-yellow">Beneficios</Link></li>
              <li><Link href="/#como-funciona" className="hover:text-movelo-yellow">Cómo funciona</Link></li>
              <li><Link href="/pitch" className="hover:text-movelo-yellow">Para inversionistas</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-display text-base text-white">Contacto</h2>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 hover:text-movelo-yellow"
              onClick={() => track('contacto_directo_click', { canal: 'email', ubicacion: 'footer' })}
            >
              <LuMail className="h-5 w-5 text-movelo-yellow" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <div className="mt-5">
              <Link href="/#contacto" className="btn btn-primary px-5 py-2.5 text-sm">
                Contáctanos
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Movelo. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacidad" className="underline-offset-4 hover:text-white hover:underline">
              Privacidad
            </Link>
            {HAS_CLARITY && (
              <button type="button" onClick={openConsentSettings} className="underline-offset-4 hover:text-white hover:underline">
                Preferencias de medición
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
