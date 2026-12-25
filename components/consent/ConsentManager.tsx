'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { CLARITY_ID, HAS_CLARITY, onOpenConsentSettings, readConsent, writeConsent, type Consent } from './consent-store';

function loadClarity(id: string) {
  if (document.getElementById('ms-clarity')) return;
  // Snippet oficial de Microsoft Clarity, cargado solo tras el consentimiento.
  const w = window as unknown as { clarity?: ((...a: unknown[]) => void) & { q?: unknown[] } };
  w.clarity =
    w.clarity ||
    function (...args: unknown[]) {
      (w.clarity!.q = w.clarity!.q || []).push(args);
    };
  const s = document.createElement('script');
  s.id = 'ms-clarity';
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  w.clarity('consent');
}

/**
 * Aviso de medición y carga de Microsoft Clarity.
 * - Sin NEXT_PUBLIC_CLARITY_ID no se muestra nada ni se carga nada.
 * - Clarity solo se carga si el usuario acepta. La decisión se guarda en localStorage.
 * - Con ?demo en la URL el aviso no aparece (para grabar la página).
 * Vercel Analytics no usa cookies y no depende de este aviso.
 */
export default function ConsentManager() {
  const [consent, setConsent] = useState<Consent>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!HAS_CLARITY) return;
    const current = readConsent();
    setConsent(current);
    const demo = new URLSearchParams(window.location.search).has('demo');
    if (current === null && !demo) setVisible(true);
    return onOpenConsentSettings(() => setVisible(true));
  }, []);

  useEffect(() => {
    if (HAS_CLARITY && consent === 'granted') loadClarity(CLARITY_ID);
  }, [consent]);

  if (!HAS_CLARITY) return null;

  const decide = (v: Exclude<Consent, null>) => {
    writeConsent(v);
    setConsent(v);
    setVisible(false);
    if (v === 'denied') {
      const w = window as unknown as { clarity?: (...a: unknown[]) => void };
      w.clarity?.('consent', false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-title"
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-movelo-blue shadow-2xl sm:inset-x-6 sm:bottom-6"
        >
          <h2 id="consent-title" className="font-display text-base">¿Nos ayudas a mejorar la página?</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Con tu permiso usamos Microsoft Clarity para ver, de forma anónima, cómo se navega el sitio (clics y scroll). Si
            no aceptas, no se carga. Puedes cambiarlo cuando quieras desde el pie de página.{' '}
            <Link href="/privacidad" className="link">
              Más detalles
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" className="btn btn-outline px-5 py-2.5 text-sm" onClick={() => decide('denied')}>
              No, gracias
            </button>
            <button type="button" className="btn btn-dark px-5 py-2.5 text-sm" onClick={() => decide('granted')}>
              Aceptar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
