'use client';

import Link from 'next/link';
import { LuRoute, LuSmartphone, LuMessageCircle, LuChartColumn, LuArrowRight } from 'react-icons/lu';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { track } from '@/lib/analytics';

const benefits = [
  {
    icon: LuRoute,
    title: 'Rutas optimizadas en tiempo real',
    text: 'La ruta se calcula con el tráfico y las entregas del momento, para que cada recorrido tenga menos kilómetros y menos esperas.',
    accent: 'bg-movelo-blue text-movelo-yellow',
  },
  {
    icon: LuSmartphone,
    title: 'Web y app, en cualquier equipo',
    text: 'El comercio entra desde el navegador o el celular. El cliente final no tiene que descargar ninguna aplicación.',
    accent: 'bg-movelo-yellow text-movelo-blue',
  },
  {
    icon: LuMessageCircle,
    title: 'Avisos por WhatsApp',
    text: 'Actualizaciones automáticas de estado, ubicación del repartidor y hora estimada, en la app que tus clientes ya usan.',
    accent: 'bg-movelo-lime text-movelo-blue',
  },
  {
    icon: LuChartColumn,
    title: 'Analítica de tus entregas',
    text: 'Un panel con tiempos, zonas y rendimiento por repartidor, para decidir con datos de tu propia operación.',
    accent: 'bg-movelo-blue text-movelo-yellow',
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-slate-50 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="Beneficios"
          title="Tecnología de grandes, al tamaño de tu negocio"
          intro="Todo lo que necesita una operación de domicilios, sin montar un equipo de logística."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text, accent }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className="card card-hover p-7">
              <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg leading-snug text-movelo-blue">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-600">{text}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-movelo-blue/10 bg-white p-7 shadow-sm md:flex-row md:items-center md:p-8">
            <div>
              <h3 className="font-display text-2xl text-movelo-blue">¿Quieres verlo con tu operación?</h3>
              <p className="mt-1 text-slate-600">Te mostramos cómo se adapta Movelo a tus horarios, zonas y volumen.</p>
            </div>
            <Link
              href="#contacto"
              className="btn btn-dark group shrink-0"
              onClick={() => track('cta_principal_click', { ubicacion: 'beneficios' })}
            >
              Solicitar una demo
              <LuArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
