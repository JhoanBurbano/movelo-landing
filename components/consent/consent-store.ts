export type Consent = 'granted' | 'denied' | null;

export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || '';
export const HAS_CLARITY = CLARITY_ID.length > 0;

const KEY = 'movelo-consent-medicion';
const OPEN_EVENT = 'movelo:abrir-consentimiento';

export function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(v: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    // Sin almacenamiento (modo privado estricto): la decisión dura solo esta visita.
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(cb: () => void) {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}
