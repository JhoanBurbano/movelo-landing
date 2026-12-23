import { LuClipboardList, LuBike, LuMapPinned, LuCircleCheck } from 'react-icons/lu';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    icon: LuClipboardList,
    title: 'Publicas el pedido',
    text: 'Desde el panel o el celular: dirección de entrega, qué se lleva y para cuándo.',
  },
  {
    icon: LuBike,
    title: 'Movelo asigna al repartidor',
    text: 'Se elige a un repartidor disponible cerca de tu negocio y se le arma la ruta.',
  },
  {
    icon: LuMapPinned,
    title: 'Tu cliente lo sigue',
    text: 'Recibe un enlace y avisos por WhatsApp con el estado y la hora estimada de llegada.',
  },
  {
    icon: LuCircleCheck,
    title: 'Entrega confirmada',
    text: 'El pedido se cierra con confirmación y queda en tu historial y en tus métricas.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-movelo-blue py-20 text-white md:py-28">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container relative">
        <SectionHeading
          dark
          eyebrow="Cómo funciona"
          title={
            <>
              De tu mostrador a la puerta, <span className="text-movelo-yellow">en cuatro pasos</span>
            </>
          }
        />

        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 0.06}
              className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-movelo-yellow text-movelo-blue">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-display text-4xl text-white/15" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-lg">
                <span className="sr-only">Paso {i + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 leading-relaxed text-white/75">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
