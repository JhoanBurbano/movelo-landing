import Link from 'next/link';

/**
 * Logo de Movelo (ver docs/MARCA.md): una «m» de trazo continuo que termina en el punto
 * de llegada cian, sobre un cuadrado Azul trayecto. Es el mismo dibujo de app/icon.svg.
 * El nombre es texto real, así que se lee igual en pantalla, en lectores de pantalla y en buscadores.
 */
import { MARK_PATH } from '@/lib/brand';

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1F48D1" />
      <path d={MARK_PATH} stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="23.2" r="2.6" fill="#35D0EE" />
    </svg>
  );
}

export default function Logo({
  href = '/',
  onClick,
  tone = 'light',
}: {
  href?: string;
  onClick?: () => void;
  /** light: texto blanco (sobre Noche). dark: texto Noche (sobre fondo claro). */
  tone?: 'light' | 'dark';
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label="Movelo, ir al inicio"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className={`font-display text-[1.6rem] leading-none tracking-[-0.03em] ${tone === 'light' ? 'text-white' : 'text-night'}`}>
        movelo
      </span>
    </Link>
  );
}
