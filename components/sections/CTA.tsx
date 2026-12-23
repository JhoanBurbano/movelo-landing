'use client';

import Link from 'next/link';
import { LuMail, LuTrendingUp } from 'react-icons/lu';
import ContactForm from '@/components/ui/ContactForm';
import Reveal from '@/components/ui/Reveal';
import { CONTACT_EMAIL } from '@/lib/site';
import { track } from '@/lib/analytics';

export default function CTA() {
  return (
    <section id="contacto" className="bg-gradient-to-b from-movelo-blue to-[#00244b] py-20 text-white md:py-28">
      <div className="container grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-movelo-yellow">Empieza gratis</p>
          <h2 className="font-display text-3xl leading-tight tracking-tight md:text-[2.75rem]">
            ¿Cansado de depender de apps costosas para entregar tus pedidos?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Con Movelo, tu negocio se mueve más rápido, más cerca y sin comisiones abusivas. Cuéntanos de tu operación y te
            respondemos para ponerla en marcha.
          </p>
          <p className="mt-4 font-display text-xl text-movelo-yellow">Movelo. Lo llevamos distinto.</p>

          <div className="mt-10 space-y-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10"
              onClick={() => track('contacto_directo_click', { canal: 'email', ubicacion: 'contacto' })}
            >
              <LuMail className="h-5 w-5 text-movelo-yellow" aria-hidden="true" />
              <span>
                <span className="block text-sm text-white/70">¿Prefieres escribir directo?</span>
                <span className="font-medium">{CONTACT_EMAIL}</span>
              </span>
            </a>
            <Link
              href="/pitch"
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition-colors hover:bg-white/10"
              onClick={() => track('inversion_click', { ubicacion: 'contacto' })}
            >
              <LuTrendingUp className="h-5 w-5 text-movelo-yellow" aria-hidden="true" />
              <span>
                <span className="block text-sm text-white/70">¿Te interesa invertir?</span>
                <span className="font-medium">Conoce el proyecto para inversionistas</span>
              </span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-3xl bg-white p-6 text-movelo-blue shadow-2xl shadow-black/20 md:p-9">
            <h3 className="mb-6 font-display text-2xl">Escríbenos</h3>
            <ContactForm origen="landing" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
