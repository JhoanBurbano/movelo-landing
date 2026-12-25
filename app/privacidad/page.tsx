import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacidad | Movelo',
  description: 'Qué datos recoge la página de Movelo, para qué y cómo puedes cambiar tu decisión sobre la medición.',
  alternates: { canonical: '/privacidad' },
};

/**
 * Aviso de privacidad de la landing. Describe solo lo que el código hace hoy:
 * formulario sin backend (mailto:), Vercel Analytics sin cookies y Clarity con consentimiento.
 * Si cambia la medición o se agrega un backend, actualizar esta página en el mismo PR.
 */
export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="bg-white pb-20 pt-32 text-slate-700 md:pt-40">
        <article className="container max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-movelo-blue/70">Privacidad</p>
          <h1 className="font-display text-3xl leading-tight text-movelo-blue md:text-5xl">Cómo tratamos tus datos</h1>
          <p className="mt-6 text-lg leading-relaxed">
            Esta página explica qué información recoge el sitio de Movelo, para qué la usamos y cómo puedes cambiar tu decisión.
            Aplica a este sitio web; la aplicación de Movelo tendrá su propio aviso cuando esté disponible.
          </p>

          <Section title="1. Formulario de contacto">
            <p>
              El formulario no guarda nada en nuestros servidores. Al enviarlo, abrimos tu aplicación de correo con el mensaje
              escrito y dirigido a <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Solo recibimos los
              datos (nombre, correo, negocio y mensaje) si tú envías ese correo, y los usamos únicamente para responderte.
            </p>
          </Section>

          <Section title="2. Medición de visitas (Vercel Analytics)">
            <p>
              Usamos Vercel Analytics para contar visitas, páginas vistas, de dónde llega la gente y algunos clics clave (por
              ejemplo, en «Empieza gratis»). No usa cookies, no identifica a la persona y no recibe lo que escribes en el
              formulario.
            </p>
          </Section>

          <Section title="3. Mapas de calor (Microsoft Clarity), solo con tu permiso">
            <p>
              Si lo activamos, te preguntaremos antes de cargar Microsoft Clarity, que registra de forma anónima cómo se navega
              el sitio (clics y scroll) para mejorarlo. Si no aceptas, no se carga. Tu decisión se guarda en tu navegador y
              puedes cambiarla desde «Preferencias de medición» en el pie de página.
            </p>
          </Section>

          <Section title="4. Tus derechos">
            <p>
              Puedes pedirnos conocer, corregir o borrar los datos que nos hayas enviado por correo escribiendo a{' '}
              <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </Section>

          <p className="mt-12">
            <Link href="/" className="btn btn-dark">
              Volver al inicio
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl text-movelo-blue md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}
