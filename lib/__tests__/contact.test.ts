import { describe, expect, it } from 'vitest';
import { buildMailto, validateContact } from '../contact';
import { CONTACT_EMAIL } from '../site';

const ok = { nombre: 'Ana', email: 'ana@correo.com', empresa: '', mensaje: 'Hago 20 domicilios al día' };

describe('validateContact', () => {
  it('acepta un formulario completo', () => {
    expect(validateContact(ok)).toEqual({});
  });

  it('marca los tres campos obligatorios vacíos', () => {
    expect(Object.keys(validateContact({ nombre: ' ', email: '', mensaje: '' }))).toEqual(['nombre', 'email', 'mensaje']);
  });

  it('rechaza correos incompletos', () => {
    expect(validateContact({ ...ok, email: 'ana@correo' }).email).toMatch(/incompleto/);
    expect(validateContact({ ...ok, email: 'ana correo.com' }).email).toBeDefined();
  });

  it('pide al menos 10 caracteres de mensaje', () => {
    expect(validateContact({ ...ok, mensaje: 'Hola' }).mensaje).toBeDefined();
  });
});

describe('buildMailto', () => {
  it('apunta al correo de contacto real y codifica asunto y cuerpo', () => {
    const url = buildMailto('negocio', { ...ok, empresa: 'Panadería' });
    expect(url.startsWith(`mailto:${CONTACT_EMAIL}?subject=`)).toBe(true);
    const params = new URLSearchParams(url.split('?')[1]);
    expect(params.get('subject')).toBe('Movelo · Tengo un negocio · Ana');
    expect(params.get('body')).toContain('Negocio / empresa: Panadería');
  });

  it('omite la línea de empresa si está vacía', () => {
    const params = new URLSearchParams(buildMailto('repartidor', ok).split('?')[1]);
    expect(params.get('body')).not.toContain('Negocio / empresa');
  });
});
