'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Entrada al hacer scroll. Solo desplaza: la opacidad arranca en 1, así que el
 * contenido nunca queda en blanco aunque el scroll sea rápido o se esté grabando.
 * Con prefers-reduced-motion no se mueve (ver MotionConfig en Providers).
 */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Component = as === 'li' ? motion.li : motion.div;
  return (
    <Component
      className={className}
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
    >
      {children}
    </Component>
  );
}
