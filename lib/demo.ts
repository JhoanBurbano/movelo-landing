/**
 * Datos de ejemplo y lógica de la demo (/demo). Todo es ficticio y se calcula en el navegador:
 * no hay backend, cuentas ni datos reales. Los nombres y direcciones son inventados a propósito
 * y la página lo dice («Demo con datos de ejemplo»).
 */

export type Punto = { x: number; y: number };

/** Cada unidad del mapa de la demo equivale a 100 m. */
export const METROS_POR_UNIDAD = 100;

export function distancia(a: Punto, b: Punto) {
  return Math.hypot(a.x - b.x, a.y - b.y) * METROS_POR_UNIDAD;
}

export function distanciaRuta(inicio: Punto, paradas: Punto[]) {
  let total = 0;
  let actual = inicio;
  for (const p of paradas) {
    total += distancia(actual, p);
    actual = p;
  }
  return total;
}

/** Orden por vecino más cercano desde el inicio: simple, explicable y suficiente para la demo. */
export function optimizarRuta<T extends { punto: Punto }>(inicio: Punto, paradas: T[]): T[] {
  const pendientes = [...paradas];
  const orden: T[] = [];
  let actual = inicio;
  while (pendientes.length) {
    let mejor = 0;
    for (let i = 1; i < pendientes.length; i++) {
      if (distancia(actual, pendientes[i].punto) < distancia(actual, pendientes[mejor].punto)) mejor = i;
    }
    const [siguiente] = pendientes.splice(mejor, 1);
    orden.push(siguiente);
    actual = siguiente.punto;
  }
  return orden;
}

export function formatoDistancia(metros: number) {
  return metros < 1000 ? `${Math.round(metros / 10) * 10} m` : `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
}

/* ---------- Comercio ---------- */

export const NEGOCIO = { nombre: 'Panadería La Espiga (ejemplo)', punto: { x: 6, y: 14 } };

export const REPARTIDORES = [
  { id: 'r1', nombre: 'Andrés', vehiculo: 'Bicicleta', punto: { x: 9, y: 12 } },
  { id: 'r2', nombre: 'Camila', vehiculo: 'Moto', punto: { x: 14, y: 4 } },
  { id: 'r3', nombre: 'Julián', vehiculo: 'Moto', punto: { x: 2, y: 3 } },
];

/** El repartidor disponible más cercano al negocio. */
export function repartidorMasCercano(origen: Punto = NEGOCIO.punto) {
  return [...REPARTIDORES].sort((a, b) => distancia(origen, a.punto) - distancia(origen, b.punto))[0];
}

export type EstadoPedido = 'recogido' | 'en_camino' | 'entregado';

export const ESTADOS: { id: EstadoPedido; etiqueta: string; whatsapp: (cliente: string, repartidor: string) => string }[] = [
  {
    id: 'recogido',
    etiqueta: 'Recogido',
    whatsapp: (c, r) => `Hola ${c}, ${r} ya recogió tu pedido en ${NEGOCIO.nombre.replace(' (ejemplo)', '')}.`,
  },
  {
    id: 'en_camino',
    etiqueta: 'En camino',
    whatsapp: (c, r) => `${c}, tu pedido va en camino con ${r}. Síguelo en el enlace de seguimiento.`,
  },
  {
    id: 'entregado',
    etiqueta: 'Entregado',
    whatsapp: (c) => `¡Listo, ${c}! Tu pedido fue entregado. Gracias por comprar en el barrio.`,
  },
];

/* ---------- Repartidor ---------- */

export const INICIO_REPARTIDOR: Punto = { x: 3, y: 15 };

export type Parada = { id: string; tipo: 'recoger' | 'entregar'; lugar: string; detalle: string; punto: Punto };

/** Paradas en el orden en que llegaron los pedidos (sin optimizar). */
export const PARADAS: Parada[] = [
  { id: 'p1', tipo: 'entregar', lugar: 'Calle 45 #12-30 (ejemplo)', detalle: 'Pedido de la farmacia', punto: { x: 16, y: 3 } },
  { id: 'p2', tipo: 'recoger', lugar: 'Farmacia del parque (ejemplo)', detalle: '1 paquete', punto: { x: 6, y: 12 } },
  { id: 'p3', tipo: 'entregar', lugar: 'Cra. 9 #40-15 (ejemplo)', detalle: 'Pedido de la panadería', punto: { x: 10, y: 9 } },
  { id: 'p4', tipo: 'recoger', lugar: 'Panadería La Espiga (ejemplo)', detalle: '2 bolsas', punto: { x: 4, y: 13 } },
];
