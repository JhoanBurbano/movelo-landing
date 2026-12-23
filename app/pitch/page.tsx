import type { Metadata } from 'next';
import Link from 'next/link';
import { LuRepeat, LuChartColumn, LuMap, LuStore, LuBike, LuMessageCircle, LuArrowRight } from 'react-icons/lu';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import TrackingMockup from '@/components/ui/TrackingMockup';
import ContactForm from '@/components/ui/ContactForm';

export const metadata: Metadata = {
  title: 'Movelo para inversionistas | Logística local para pequeños comercios',
  description:
    'Conoce el problema que resuelve Movelo, cómo funciona el producto y su modelo de negocio. Escríbenos para agendar una reunión.',
  alternates: { canonical: '/pitch' },
};

const problema = [
  {
    icon: LuStore,
    title: 'El comercio de barrio',
    text: 'Depende de apps grandes que cobran comisiones altas por pedido o de domiciliarios propios difíciles de coordinar.',
  },
  {
    icon: LuBike,
    title: 'El repartidor independiente',
    text: 'Pierde tiempo entre pedidos sueltos y recorridos sin planear, sin una fuente estable de trabajo cerca.',
  },
  {
    icon: LuMessageCircle,
    title: 'El cliente final',
    text: 'No sabe dónde va su pedido y termina llamando al negocio para preguntar.',
  },
];

const modelo = [
  {
    icon: LuRepeat,
    title: 'Suscripción SaaS',
    text: 'Una mensualidad accesible para el comercio, con niveles según el volumen de entregas. Sin comisión por pedido.',
  },
  {
    icon: LuChartColumn,
    title: 'Analítica como servicio',
    text: 'Reportes de comportamiento de clientes y de la operación logística para que el comercio decida mejor.',
  },
  {
    icon: LuMap,
    title: 'Expansión por ciudades',
    text: 'La red crece zona por zona: cada barrio con comercios activos atrae repartidores, y al revés.',
  },
];

export default function PitchPage() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <section className="relative overflow-hidden bg-movelo-blue pb-20 pt-28 text-white md:pt-36">
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="container relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-movelo-yellow">Para inversionistas</p>
              <h1 className="font-display text-[2.4rem] leading-[1.08] tracking-tight md:text-6xl">
                Invierte en el futuro de la <span className="text-movelo-yellow">logística local</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
                Movelo quiere que cualquier negocio pequeño ofrezca domicilios profesionales sin entregar su margen a las
                grandes plataformas. Te contamos el problema, el producto y el modelo.
              </p>
              <Link href="#reunion" className="btn btn-primary group mt-9">
                Agendar una reunión
                <LuArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
            <TrackingMockup compact />
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className="container">
            <SectionHeading eyebrow="El problema" title="Las entregas locales están pensadas para los grandes" />
            <ul className="grid gap-6 md:grid-cols-3">
              {problema.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 0.05} className="card p-7">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-movelo-blue text-movelo-yellow">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg text-movelo-blue">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-slate-50 py-20 md:py-28">
          <div className="container">
            <SectionHeading eyebrow="Modelo de negocio" title="Ingresos recurrentes, sin comisión por pedido" />
            <ul className="grid gap-6 md:grid-cols-3">
              {modelo.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 0.05} className="card card-hover p-7">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-movelo-yellow text-movelo-blue">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg text-movelo-blue">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="reunion" className="bg-white py-20 md:py-28">
          <div className="container max-w-3xl">
            <SectionHeading
              eyebrow="Hablemos"
              title="¿Te interesa invertir?"
              intro="Escríbenos y agendamos una reunión con el equipo para contarte el estado del proyecto y los próximos pasos."
            />
            <div className="card p-6 md:p-9">
              <ContactForm defaultPerfil="inversionista" origen="pitch" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
