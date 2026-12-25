import { track as vercelTrack } from '@vercel/analytics';

/**
 * Eventos de producto de la landing. La definición de cada uno está en docs/EVENTOS.md.
 * Mantener esta lista y ese documento sincronizados.
 */
export type EventName =
  | 'cta_principal_click'
  | 'demo_click'
  | 'demo_iniciada'
  | 'demo_completada'
  | 'contacto_formulario_iniciado'
  | 'contacto_formulario_enviado'
  | 'contacto_formulario_error'
  | 'contacto_directo_click'
  | 'inversion_click';

export type EventProps = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(name: EventName, props?: EventProps) {
  try {
    vercelTrack(name, props);
    // Si el usuario aceptó la medición y Clarity está cargado, se etiqueta la sesión con el mismo evento.
    window.clarity?.('event', name);
  } catch {
    // La medición nunca debe romper la página.
  }
}
