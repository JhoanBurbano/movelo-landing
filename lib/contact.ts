import { CONTACT_EMAIL } from './site';

/**
 * Lógica del formulario de contacto, separada del componente para poder probarla.
 * No hay backend: el envío arma un enlace mailto: con el mensaje listo.
 */

export type Perfil = 'negocio' | 'repartidor' | 'inversionista';

export const PERFILES: { value: Perfil; label: string }[] = [
  { value: 'negocio', label: 'Tengo un negocio' },
  { value: 'repartidor', label: 'Soy repartidor' },
  { value: 'inversionista', label: 'Quiero invertir' },
];

export type ContactValues = { nombre: string; email: string; empresa: string; mensaje: string };
export type ContactErrors = Partial<Record<'nombre' | 'email' | 'mensaje', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(data: Pick<ContactValues, 'nombre' | 'email' | 'mensaje'>): ContactErrors {
  const errors: ContactErrors = {};
  if (data.nombre.trim().length < 2) errors.nombre = 'Escribe tu nombre.';
  if (!data.email.trim()) errors.email = 'Escribe tu correo.';
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Revisa el correo: parece incompleto.';
  if (data.mensaje.trim().length < 10) errors.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).';
  return errors;
}

export function perfilLabel(perfil: Perfil) {
  return PERFILES.find((p) => p.value === perfil)?.label ?? perfil;
}

export function buildMailto(perfil: Perfil, values: ContactValues, to: string = CONTACT_EMAIL) {
  const etiqueta = perfilLabel(perfil);
  const subject = `Movelo · ${etiqueta} · ${values.nombre.trim()}`;
  const body = [
    `Perfil: ${etiqueta}`,
    `Nombre: ${values.nombre.trim()}`,
    `Correo: ${values.email.trim()}`,
    values.empresa.trim() ? `Negocio / empresa: ${values.empresa.trim()}` : null,
    '',
    values.mensaje.trim(),
  ]
    .filter((l) => l !== null)
    .join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
