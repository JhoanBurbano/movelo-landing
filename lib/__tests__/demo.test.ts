import { describe, expect, it } from 'vitest';
import { INICIO_REPARTIDOR, PARADAS, distanciaRuta, formatoDistancia, optimizarRuta, repartidorMasCercano } from '../demo';

const puntos = (ps: { punto: { x: number; y: number } }[]) => ps.map((p) => p.punto);

describe('demo', () => {
  it('asigna al repartidor más cercano al negocio', () => {
    expect(repartidorMasCercano().nombre).toBe('Andrés');
  });

  it('optimizar la ruta nunca la alarga y conserva todas las paradas', () => {
    const antes = distanciaRuta(INICIO_REPARTIDOR, puntos(PARADAS));
    const optimizada = optimizarRuta(INICIO_REPARTIDOR, PARADAS);
    const despues = distanciaRuta(INICIO_REPARTIDOR, puntos(optimizada));
    expect(despues).toBeLessThan(antes);
    expect(new Set(optimizada.map((p) => p.id))).toEqual(new Set(PARADAS.map((p) => p.id)));
  });

  it('recoge antes de entregar en la ruta de ejemplo', () => {
    const orden = optimizarRuta(INICIO_REPARTIDOR, PARADAS).map((p) => p.id);
    expect(orden.indexOf('p4')).toBeLessThan(orden.indexOf('p3'));
    expect(orden.indexOf('p2')).toBeLessThan(orden.indexOf('p1'));
  });

  it('formatea metros y kilómetros en español', () => {
    expect(formatoDistancia(452)).toBe('450 m');
    expect(formatoDistancia(2350)).toBe('2,4 km');
  });
});
