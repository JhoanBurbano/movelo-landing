import Link from 'next/link';

/**
 * Logo de Movelo: el isotipo de la ruta (el mismo de favicon.svg) y el nombre
 * escrito con Montserrat Bold, la tipografía de la marca que trae el repo.
 * El nombre es texto real, así que se lee igual en pantalla, en lectores de pantalla y en buscadores.
 */
export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#003670" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="5.5" stroke="#FFFFFF" strokeOpacity="0.18" />
      <path d="M8 22C11 19 14 25 18 16" stroke="#A9D800" strokeWidth="2" strokeDasharray="2 1" />
      <circle cx="8" cy="22" r="3" fill="#003670" stroke="#FFBE00" strokeWidth="1.5" />
      <circle cx="18" cy="16" r="3" fill="#FFBE00" />
      <path d="M13.5 10.5L16 8L18.5 10.5" stroke="#FFBE00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ href = '/', onClick }: { href?: string; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-lg"
      aria-label="Movelo, ir al inicio"
    >
      <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-display text-2xl leading-none tracking-tight text-white">
        Movelo
      </span>
    </Link>
  );
}
