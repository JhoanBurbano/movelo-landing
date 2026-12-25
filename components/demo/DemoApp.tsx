'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LuArrowRight,
  LuBike,
  LuCircleCheck,
  LuMapPin,
  LuMessageCircle,
  LuPackage,
  LuRotateCcw,
  LuRoute,
  LuSparkles,
  LuStore,
} from 'react-icons/lu';
import { track } from '@/lib/analytics';
import {
  ESTADOS,
  INICIO_REPARTIDOR,
  NEGOCIO,
  PARADAS,
  REPARTIDORES,
  distancia,
  distanciaRuta,
  formatoDistancia,
  optimizarRuta,
  repartidorMasCercano,
  type Parada,
  type Punto,
} from '@/lib/demo';

type Perfil = 'comercio' | 'repartidor';

/**
 * Demo navegable de Movelo con datos de ejemplo. Recorre los dos flujos del producto:
 * el comercio que publica un pedido y lo sigue, y el repartidor que optimiza y completa su ruta
 * (el mismo modelo de rutas y paradas del MVP de la app).
 */
export default function DemoApp() {
  const [perfil, setPerfil] = useState<Perfil>('comercio');
  const iniciado = useRef<Record<Perfil, boolean>>({ comercio: false, repartidor: false });

  const marcarInicio = (p: Perfil) => {
    if (iniciado.current[p]) return;
    iniciado.current[p] = true;
    track('demo_iniciada', { perfil: p });
  };

  return (
    <div>
      <div role="tablist" aria-label="Elige un flujo" className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-full bg-white/10 p-1">
        {(
          [
            { id: 'comercio', label: 'Soy comercio', icon: LuStore },
            { id: 'repartidor', label: 'Soy repartidor', icon: LuBike },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={perfil === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setPerfil(t.id)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${
              perfil === t.id ? 'bg-accent text-night' : 'text-white/80 hover:text-white'
            }`}
          >
            <t.icon className="h-4 w-4" aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {perfil === 'comercio' ? (
          <div role="tabpanel" id="panel-comercio" aria-labelledby="tab-comercio">
            <FlujoComercio onInicio={() => marcarInicio('comercio')} />
          </div>
        ) : (
          <div role="tabpanel" id="panel-repartidor" aria-labelledby="tab-repartidor">
            <FlujoRepartidor onInicio={() => marcarInicio('repartidor')} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Comercio                                                            */
/* ------------------------------------------------------------------ */

type PasoComercio = 'pedido' | 'buscando' | 'seguimiento';

function FlujoComercio({ onInicio }: { onInicio: () => void }) {
  const [paso, setPaso] = useState<PasoComercio>('pedido');
  const [cliente, setCliente] = useState('Laura');
  const [direccion, setDireccion] = useState('Cra. 9 #40-15');
  const [productos, setProductos] = useState('6 pandebonos y 1 café');
  const [estado, setEstado] = useState(-1);
  const repartidor = useMemo(() => repartidorMasCercano(), []);
  const destino: Punto = { x: 14, y: 6 };

  const pedir = () => {
    onInicio();
    setPaso('buscando');
    window.setTimeout(() => {
      setPaso('seguimiento');
      setEstado(0);
    }, 1400);
  };

  const avanzar = () => {
    const siguiente = Math.min(estado + 1, ESTADOS.length - 1);
    setEstado(siguiente);
    if (siguiente === ESTADOS.length - 1) track('demo_completada', { perfil: 'comercio' });
  };

  const reiniciar = () => {
    setPaso('pedido');
    setEstado(-1);
  };

  const entregado = estado === ESTADOS.length - 1;
  const nombreCliente = cliente.trim() || 'tu cliente';

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
      <Panel titulo={NEGOCIO.nombre} icono={LuStore}>
        {paso === 'pedido' && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              pedir();
            }}
          >
            <p className="text-sm text-muted">Paso 1 de 3 · Publica el pedido. Los datos ya vienen de ejemplo; puedes cambiarlos.</p>
            <Campo id="demo-cliente" label="Cliente" value={cliente} onChange={setCliente} />
            <Campo id="demo-direccion" label="Dirección de entrega" value={direccion} onChange={setDireccion} />
            <Campo id="demo-productos" label="Qué se lleva" value={productos} onChange={setProductos} />
            <button type="submit" className="btn btn-dark w-full">
              <LuBike className="h-5 w-5" aria-hidden="true" /> Pedir repartidor
            </button>
          </form>
        )}

        {paso === 'buscando' && (
          <div role="status" className="py-6">
            <p className="text-sm text-muted">Paso 2 de 3 · Buscando al repartidor disponible más cercano…</p>
            <ul className="mt-4 space-y-2">
              {REPARTIDORES.map((r) => (
                <li
                  key={r.id}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
                    r.id === repartidor.id ? 'border-brand bg-brand/5' : 'border-line'
                  }`}
                >
                  <span className="font-semibold">
                    {r.nombre} <span className="font-normal text-muted">· {r.vehiculo}</span>
                  </span>
                  <span className="text-muted">a {formatoDistancia(distancia(NEGOCIO.punto, r.punto))}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {paso === 'seguimiento' && (
          <div className="space-y-5">
            <p className="text-sm text-muted">Paso 3 de 3 · Sigue la entrega. Avanza el estado como lo haría el repartidor.</p>
            <div className="flex items-center gap-3 rounded-xl bg-mist p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                <LuBike className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="text-sm">
                <p className="font-bold">{repartidor.nombre} va con tu pedido</p>
                <p className="text-muted">
                  {repartidor.vehiculo} · estaba a {formatoDistancia(distancia(NEGOCIO.punto, repartidor.punto))} de tu negocio
                </p>
              </div>
            </div>

            <ol className="grid grid-cols-3 gap-2" aria-label="Estado del pedido">
              {ESTADOS.map((s, i) => (
                <li key={s.id} aria-current={i === estado ? 'step' : undefined}>
                  <span className={`block h-1.5 rounded-full ${i <= estado ? 'bg-brand' : 'bg-line'}`} />
                  <span className={`mt-1.5 block text-xs ${i <= estado ? 'font-bold text-night' : 'text-muted'}`}>{s.etiqueta}</span>
                </li>
              ))}
            </ol>

            {entregado ? (
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={reiniciar} className="btn btn-outline flex-1">
                  <LuRotateCcw className="h-4 w-4" aria-hidden="true" /> Crear otro pedido
                </button>
                <Link href="/#contacto" className="btn btn-dark flex-1" onClick={() => track('cta_principal_click', { ubicacion: 'demo' })}>
                  Lo quiero en mi negocio
                </Link>
              </div>
            ) : (
              <button type="button" onClick={avanzar} className="btn btn-dark w-full">
                Marcar «{ESTADOS[estado + 1].etiqueta}» <LuArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </Panel>

      <div className="space-y-6">
        <Mapa
          inicio={NEGOCIO.punto}
          paradas={[destino]}
          progreso={paso === 'seguimiento' ? (estado + 1) / ESTADOS.length : 0}
          repartidores={paso === 'pedido' || paso === 'buscando' ? REPARTIDORES.map((r) => r.punto) : []}
          etiquetaInicio="Tu negocio"
          etiquetaFin={direccion || 'Entrega'}
        />
        <Panel titulo={`WhatsApp de ${nombreCliente}`} icono={LuMessageCircle}>
          <div aria-live="polite" className="space-y-2">
            {estado < 0 ? (
              <p className="text-sm text-muted">Aquí aparecen los avisos que recibe tu cliente, sin instalar nada.</p>
            ) : (
              ESTADOS.slice(0, estado + 1).map((s) => (
                <motion.p
                  key={s.id}
                  initial={{ y: 6 }}
                  animate={{ y: 0 }}
                  className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-success-bg px-3.5 py-2 text-sm text-ink"
                >
                  {s.whatsapp(nombreCliente, repartidor.nombre)}
                </motion.p>
              ))
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Repartidor                                                          */
/* ------------------------------------------------------------------ */

function FlujoRepartidor({ onInicio }: { onInicio: () => void }) {
  const [paradas, setParadas] = useState<Parada[]>(PARADAS);
  const [optimizada, setOptimizada] = useState(false);
  const [iniciada, setIniciada] = useState(false);
  const [hechas, setHechas] = useState(0);

  const distanciaOriginal = distanciaRuta(INICIO_REPARTIDOR, PARADAS.map((p) => p.punto));
  const distanciaActual = distanciaRuta(INICIO_REPARTIDOR, paradas.map((p) => p.punto));
  const terminada = hechas === paradas.length;

  const optimizar = () => {
    onInicio();
    setParadas(optimizarRuta(INICIO_REPARTIDOR, PARADAS));
    setOptimizada(true);
  };

  const completar = () => {
    const n = hechas + 1;
    setHechas(n);
    if (n === paradas.length) track('demo_completada', { perfil: 'repartidor' });
  };

  const reiniciar = () => {
    setParadas(PARADAS);
    setOptimizada(false);
    setIniciada(false);
    setHechas(0);
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
      <Panel titulo="Tu ruta de hoy" icono={LuRoute}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted">
            {paradas.length} paradas · {formatoDistancia(distanciaActual)}
            {optimizada && (
              <span className="ml-1 font-semibold text-success">
                ({formatoDistancia(distanciaOriginal - distanciaActual)} menos)
              </span>
            )}
          </p>
          {!iniciada && !optimizada && (
            <button type="button" onClick={optimizar} className="btn btn-outline px-4 py-2 text-sm">
              <LuSparkles className="h-4 w-4" aria-hidden="true" /> Optimizar ruta
            </button>
          )}
        </div>

        <ol className="space-y-2" aria-label="Paradas">
          <AnimatePresence initial={false}>
            {paradas.map((p, i) => {
              const hecha = i < hechas;
              const actual = iniciada && i === hechas;
              return (
                <motion.li
                  layout
                  key={p.id}
                  aria-current={actual ? 'step' : undefined}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-sm ${
                    actual ? 'border-brand bg-brand/5' : 'border-line'
                  } ${hecha ? 'opacity-60' : ''}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      hecha ? 'bg-success text-white' : p.tipo === 'recoger' ? 'bg-night text-white' : 'bg-accent text-night'
                    }`}
                  >
                    {hecha ? <LuCircleCheck className="h-4 w-4" aria-label="Hecha" /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">
                      {p.tipo === 'recoger' ? 'Recoger' : 'Entregar'} · {p.lugar}
                    </span>
                    <span className="block text-muted">{p.detalle}</span>
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>

        <div className="mt-5">
          {!iniciada && (
            <button
              type="button"
              className="btn btn-dark w-full"
              onClick={() => {
                onInicio();
                setIniciada(true);
              }}
            >
              <LuBike className="h-5 w-5" aria-hidden="true" /> Iniciar ruta
            </button>
          )}
          {iniciada && !terminada && (
            <button type="button" className="btn btn-dark w-full" onClick={completar}>
              {paradas[hechas].tipo === 'recoger' ? <LuPackage className="h-5 w-5" aria-hidden="true" /> : <LuCircleCheck className="h-5 w-5" aria-hidden="true" />}
              {paradas[hechas].tipo === 'recoger' ? 'Marcar recogido' : 'Marcar entregado'}
            </button>
          )}
          {terminada && (
            <div role="status" className="rounded-2xl border border-success/25 bg-success-bg p-4 text-center">
              <p className="font-display text-lg text-night">Ruta completada</p>
              <p className="mt-1 text-sm text-muted">
                {paradas.length} paradas en {formatoDistancia(distanciaActual)}. Los clientes recibieron sus avisos por WhatsApp.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <button type="button" onClick={reiniciar} className="btn btn-outline flex-1">
                  <LuRotateCcw className="h-4 w-4" aria-hidden="true" /> Repetir
                </button>
                <Link href="/#contacto" className="btn btn-dark flex-1" onClick={() => track('cta_principal_click', { ubicacion: 'demo' })}>
                  Quiero repartir
                </Link>
              </div>
            </div>
          )}
        </div>
      </Panel>

      <Mapa
        inicio={INICIO_REPARTIDOR}
        paradas={paradas.map((p) => p.punto)}
        progreso={iniciada ? hechas / paradas.length : 0}
        etiquetaInicio="Tú"
        etiquetaFin="Última parada"
        numerar
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Piezas comunes                                                      */
/* ------------------------------------------------------------------ */

function Panel({ titulo, icono: Icono, children }: { titulo: string; icono: typeof LuStore; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 text-night shadow-2xl shadow-black/20 md:p-7">
      <h2 className="mb-4 flex items-center gap-2 font-display text-lg">
        <Icono className="h-5 w-5 text-brand" aria-hidden="true" />
        {titulo}
      </h2>
      {children}
    </section>
  );
}

function Campo({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

const ESCALA = 20; // px del SVG por unidad del mapa

/** Mapa esquemático de la demo: cuadras, la ruta y el avance del repartidor. */
function Mapa({
  inicio,
  paradas,
  progreso,
  repartidores = [],
  etiquetaInicio,
  etiquetaFin,
  numerar = false,
}: {
  inicio: Punto;
  paradas: Punto[];
  progreso: number;
  repartidores?: Punto[];
  etiquetaInicio: string;
  etiquetaFin: string;
  numerar?: boolean;
}) {
  const pts = [inicio, ...paradas];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x * ESCALA} ${p.y * ESCALA}`).join(' ');
  const total = pts.slice(1).reduce((acc, p, i) => acc + distancia(pts[i], p), 0) || 1;

  return (
    <figure className="overflow-hidden rounded-3xl border border-white/10 bg-mist shadow-2xl shadow-black/20">
      <svg viewBox="0 0 400 340" className="block h-auto w-full" role="img" aria-label={`Mapa de ejemplo de ${etiquetaInicio} a ${etiquetaFin}`}>
        {/* Calles: una cuadrícula ligera; la ruta es esquemática (línea recta entre paradas). */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="340" stroke="#DCE3EE" strokeWidth="2" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50 + 20} x2="400" y2={i * 50 + 20} stroke="#DCE3EE" strokeWidth="2" />
        ))}
        <rect x="262" y="76" width="36" height="36" rx="6" fill="#CDEFD9" />
        <path d={d} stroke="#1F48D1" strokeOpacity="0.2" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <motion.path
          d={d}
          stroke="#1F48D1"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: Math.max(progreso, 0.001) }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
        {repartidores.map((p, i) => (
          <g key={i}>
            <circle cx={p.x * ESCALA} cy={p.y * ESCALA} r="11" fill="#0B1B3F" stroke="#fff" strokeWidth="3" />
            <circle cx={p.x * ESCALA} cy={p.y * ESCALA} r="3.5" fill="#35D0EE" />
          </g>
        ))}
        {paradas.map((p, i) => (
          <g key={`${p.x}-${p.y}`}>
            <circle cx={p.x * ESCALA} cy={p.y * ESCALA} r="12" fill="#35D0EE" stroke="#fff" strokeWidth="3" />
            {numerar && (
              <text x={p.x * ESCALA} y={p.y * ESCALA + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0B1B3F">
                {i + 1}
              </text>
            )}
          </g>
        ))}
        <circle cx={inicio.x * ESCALA} cy={inicio.y * ESCALA} r="12" fill="#1F48D1" stroke="#fff" strokeWidth="3" />
      </svg>
      <figcaption className="flex items-center justify-between gap-3 bg-white px-4 py-3 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" /> {etiquetaInicio}
        </span>
        <span className="flex min-w-0 items-center gap-1.5">
          <LuMapPin className="h-3.5 w-3.5 shrink-0 text-accent-ink" aria-hidden="true" />
          <span className="truncate">{etiquetaFin}</span>
        </span>
        <span className="whitespace-nowrap">Recorrido: {formatoDistancia(total * Math.min(progreso, 1))} de {formatoDistancia(total)}</span>
      </figcaption>
    </figure>
  );
}
