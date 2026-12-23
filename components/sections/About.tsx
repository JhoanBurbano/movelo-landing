import { LuBike, LuRoute, LuHandCoins, LuChartColumn, LuStore, LuUsers } from 'react-icons/lu';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const chips = [
  { icon: LuBike, label: 'Repartidores independientes' },
  { icon: LuRoute, label: 'Optimización de rutas' },
  { icon: LuHandCoins, label: 'Sin comisiones abusivas' },
  { icon: LuChartColumn, label: 'Analítica en tiempo real' },
];

const audiences = [
  {
    icon: LuStore,
    title: 'Para el comercio',
    text: 'Publica un pedido y Movelo busca al repartidor disponible más cercano. Ves en un panel dónde va cada entrega.',
  },
  {
    icon: LuBike,
    title: 'Para el repartidor',
    text: 'Recibe pedidos de negocios de su zona con la ruta ya armada, sin dar vueltas de más.',
  },
  {
    icon: LuUsers,
    title: 'Para el cliente final',
    text: 'Sigue su pedido desde un enlace y recibe los avisos por WhatsApp, sin instalar nada.',
  },
];

export default function About() {
  return (
    <section id="que-es" className="bg-white py-20 md:py-28">
      <div className="container">
        <SectionHeading
          eyebrow="¿Qué es Movelo?"
          title={
            <>
              Una red de entregas local, <span className="text-highlight">pensada para el barrio</span>
            </>
          }
          intro="Movelo es la plataforma que conecta pequeños comercios con repartidores independientes cercanos. Está diseñada para ciudades latinoamericanas, donde moverse rápido es parte del servicio."
        />

        <Reveal>
          <ul className="mb-14 flex flex-wrap justify-center gap-3">
            {chips.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-movelo-blue"
              >
                <Icon className="h-4 w-4 text-[#946d00]" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>

        <ul className="grid gap-6 md:grid-cols-3">
          {audiences.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className="card p-7">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-movelo-blue text-movelo-yellow">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl text-movelo-blue">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
