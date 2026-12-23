'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

// reducedMotion="user": con prefers-reduced-motion se omiten los desplazamientos y escalas.
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
