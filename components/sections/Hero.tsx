'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { LuArrowRight, LuBike, LuMessageCircle, LuRoute } from 'react-icons/lu';
import TrackingMockup from '@/components/ui/TrackingMockup';
import { track } from '@/lib/analytics';

const chips = [
  { icon: LuBike, label: 'Repartidores cercanos' },
  { icon: LuRoute, label: 'Rutas optimizadas' },
  { icon: LuMessageCircle, label: 'Avisos por WhatsApp' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-movelo-blue pb-20 pt-28 text-white md:pb-24 md:pt-36">
      {/* Trama de calles, muy sutil */}
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-[#0a4c94] opacity-60 blur-3xl" aria-hidden="true" />

      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/85">
            <span className="h-2 w-2 rounded-full bg-movelo-lime" aria-hidden="true" />
            Entregas locales para pequeños comercios
          </p>
          <h1 className="font-display text-[2.5rem] leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.75rem]">
            <span className="text-movelo-yellow">Entregas más rápidas,</span>
            <br />
            negocios más libres.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
            Movelo conecta tu negocio con repartidores cercanos, arma la mejor ruta y le avisa a tu cliente por WhatsApp. Sin
            depender de las grandes apps ni de sus comisiones.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contacto"
              className="btn btn-primary group text-base"
              onClick={() => track('cta_principal_click', { ubicacion: 'hero' })}
            >
              Empieza gratis
              <LuArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="#como-funciona"
              className="btn btn-ghost text-base"
              onClick={() => track('como_funciona_click', { ubicacion: 'hero' })}
            >
              Ver cómo funciona
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
            {chips.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-movelo-yellow" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="relative"
        >
          <TrackingMockup />
        </motion.div>
      </div>
    </section>
  );
}
