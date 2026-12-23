'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { LuBike, LuCheck, LuMessageCircle, LuStore, LuMapPin } from 'react-icons/lu';
import { LogoMark } from './Logo';

const ROUTE = 'M48 196 C 70 168, 92 168, 104 140 S 150 104, 176 92 S 214 64, 236 52';

const steps = [
  { label: 'Pedido recibido', done: true },
  { label: 'Repartidor asignado', done: true },
  { label: 'En camino', done: false, current: true },
  { label: 'Entregado', done: false },
];

/**
 * Pantalla de seguimiento de pedido, dibujada en código (no es una captura).
 * Muestra lo que ve el cliente final: mapa con la ruta, estado y aviso por WhatsApp.
 */
export default function TrackingMockup({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();

  return (
    <figure className="relative mx-auto w-full max-w-[320px]" aria-label="Vista de ejemplo: seguimiento de un pedido en Movelo">
      {/* Resplandor de fondo */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-movelo-yellow/20 blur-3xl" aria-hidden="true" />

      <div className="rounded-[2.4rem] border border-white/15 bg-[#0b1626] p-2.5 shadow-2xl shadow-black/40">
        <div className="overflow-hidden rounded-[1.9rem] bg-white text-movelo-blue">
          {/* Barra superior */}
          <div className="flex items-center justify-between bg-movelo-blue px-4 pb-3 pt-4 text-white">
            <div className="flex items-center gap-2">
              <LogoMark className="h-6 w-6" />
              <span className="font-display text-sm">Movelo</span>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium">Pedido #0427</span>
          </div>

          {/* Mapa */}
          <div className="relative h-[210px] bg-[#eef2f7]" aria-hidden="true">
            <svg viewBox="0 0 280 230" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              {/* Manzanas */}
              {[0, 1, 2, 3, 4].map((r) =>
                [0, 1, 2, 3, 4, 5].map((c) => (
                  <rect key={`${r}-${c}`} x={8 + c * 46} y={6 + r * 46} width="38" height="38" rx="5" fill="#dde4ee" />
                ))
              )}
              <rect x="146" y="98" width="38" height="38" rx="5" fill="#d6ecb0" />
              {/* Ruta completa */}
              <path d={ROUTE} stroke="#003670" strokeOpacity="0.18" strokeWidth="7" fill="none" strokeLinecap="round" />
              {/* Tramo recorrido */}
              <motion.path
                d={ROUTE}
                stroke="#FFBE00"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 0.62 : 0.1 }}
                animate={{ pathLength: 0.62 }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
              {/* Origen: comercio */}
              <circle cx="48" cy="196" r="9" fill="#003670" />
              <circle cx="48" cy="196" r="3.5" fill="#FFBE00" />
              {/* Destino: cliente */}
              <circle cx="236" cy="52" r="9" fill="#A9D800" stroke="#fff" strokeWidth="2.5" />
              {/* Repartidor, sobre el punto de la ruta al 62 % */}
              <motion.g
                initial={{ opacity: reduce ? 1 : 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: reduce ? 0 : 0.9 }}
              >
                {!reduce && (
                  <circle cx="158" cy="99.5" r="17" fill="#FFBE00" opacity="0.35">
                    <animate attributeName="r" values="15;24;15" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.45;0;0.45" dur="2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx="158" cy="99.5" r="16" fill="#003670" stroke="#fff" strokeWidth="4" />
                <LuBike x="149" y="90.5" width="18" height="18" color="#FFBE00" />
              </motion.g>
            </svg>

            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold shadow">
              <LuStore className="h-3.5 w-3.5" /> Panadería del barrio
            </div>
            <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold shadow">
              <LuMapPin className="h-3.5 w-3.5 text-[#5f7d00]" /> Tu dirección
            </div>
          </div>

          {/* Estado */}
          <div className="space-y-3 px-4 pb-5 pt-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Estado</p>
                <p className="font-display text-lg leading-tight">Tu pedido va en camino</p>
              </div>
              <span className="whitespace-nowrap rounded-full bg-movelo-yellow px-2.5 py-1 text-xs font-bold">En ruta</span>
            </div>

            {!compact && (
              <ol className="grid grid-cols-4 gap-1.5" aria-label="Progreso del pedido">
                {steps.map((s) => (
                  <li key={s.label} className="space-y-1">
                    <span
                      className={`block h-1.5 rounded-full ${
                        s.done ? 'bg-movelo-blue' : s.current ? 'bg-movelo-yellow' : 'bg-slate-200'
                      }`}
                    />
                    <span className={`block text-[10px] leading-tight ${s.done || s.current ? 'text-movelo-blue' : 'text-slate-500'}`}>
                      {s.label}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            <div className="flex items-start gap-2.5 rounded-2xl bg-[#e9f9ee] p-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1f9d55] text-white">
                <LuMessageCircle className="h-4 w-4" />
              </span>
              <p className="text-[12px] leading-snug text-slate-700">
                <span className="font-semibold text-slate-900">WhatsApp · </span>
                Tu repartidor salió de la tienda. Te avisamos cuando esté en la puerta.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <LuCheck className="h-3.5 w-3.5 text-[#5f7d00]" /> Sin descargar apps: el cliente sigue el pedido desde un enlace.
            </div>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">Ilustración de la pantalla de seguimiento. Los datos son de ejemplo.</figcaption>
    </figure>
  );
}
