import { beforeEach, describe, expect, it, vi } from 'vitest';

const vercelTrack = vi.fn();
vi.mock('@vercel/analytics', () => ({ track: (...a: unknown[]) => vercelTrack(...a) }));

import { track } from '../analytics';

describe('track', () => {
  beforeEach(() => {
    vercelTrack.mockReset();
    (globalThis as { window?: unknown }).window = {};
  });

  it('envía el evento a Vercel Analytics', () => {
    track('cta_principal_click', { ubicacion: 'hero' });
    expect(vercelTrack).toHaveBeenCalledWith('cta_principal_click', { ubicacion: 'hero' });
  });

  it('etiqueta la sesión de Clarity solo si está cargado', () => {
    const clarity = vi.fn();
    (globalThis as { window?: unknown }).window = { clarity };
    track('contacto_formulario_iniciado', { origen: 'landing' });
    expect(clarity).toHaveBeenCalledWith('event', 'contacto_formulario_iniciado');
  });

  it('nunca rompe la página si la medición falla', () => {
    vercelTrack.mockImplementation(() => {
      throw new Error('bloqueado');
    });
    expect(() => track('inversion_click')).not.toThrow();
  });
});
