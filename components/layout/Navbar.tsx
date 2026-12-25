'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMenu, LuX } from 'react-icons/lu';
import Logo from '@/components/ui/Logo';
import { track } from '@/lib/analytics';

const links = [
  { href: '/#que-es', label: '¿Qué es Movelo?' },
  { href: '/#beneficios', label: 'Beneficios' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/demo', label: 'Demo' },
  { href: '/pitch', label: 'Inversionistas' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-night/95 shadow-lg shadow-black/10 backdrop-blur' : 'bg-night'
      }`}
    >
      <nav className="container flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Principal">
        <Logo onClick={close} />

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nav-link text-sm font-medium text-white/85 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contacto"
            className="btn btn-primary px-4 py-2 text-sm sm:px-5 sm:py-2.5"
            onClick={() => track('cta_principal_click', { ubicacion: 'navbar' })}
          >
            Empieza gratis
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <ul className="container flex flex-col gap-1 py-4">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="block rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-white/10">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/#contacto"
                  onClick={() => {
                    close();
                    track('cta_principal_click', { ubicacion: 'menu_movil' });
                  }}
                  className="btn btn-primary w-full"
                >
                  Empieza gratis
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
