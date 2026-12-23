'use client';

import { useId, useState, type FormEvent } from 'react';
import { LuCircleAlert, LuCircleCheck, LuLoaderCircle, LuSend } from 'react-icons/lu';
import { CONTACT_EMAIL } from '@/lib/site';
import { track } from '@/lib/analytics';

type Perfil = 'negocio' | 'repartidor' | 'inversionista';

const perfiles: { value: Perfil; label: string }[] = [
  { value: 'negocio', label: 'Tengo un negocio' },
  { value: 'repartidor', label: 'Soy repartidor' },
  { value: 'inversionista', label: 'Quiero invertir' },
];

type Errors = Partial<Record<'nombre' | 'email' | 'mensaje', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(data: { nombre: string; email: string; mensaje: string }): Errors {
  const errors: Errors = {};
  if (data.nombre.trim().length < 2) errors.nombre = 'Escribe tu nombre.';
  if (!data.email.trim()) errors.email = 'Escribe tu correo.';
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = 'Revisa el correo: parece incompleto.';
  if (data.mensaje.trim().length < 10) errors.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).';
  return errors;
}

/**
 * Formulario de contacto. No hay backend: al enviar, valida y abre el correo del
 * usuario con el mensaje ya escrito, dirigido a CONTACT_EMAIL.
 */
export default function ContactForm({ defaultPerfil = 'negocio', origen }: { defaultPerfil?: Perfil; origen: string }) {
  const id = useId();
  const [perfil, setPerfil] = useState<Perfil>(defaultPerfil);
  const [values, setValues] = useState({ nombre: '', email: '', empresa: '', mensaje: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      track('contacto_formulario_error', { origen, campos: Object.keys(found).join(',') });
      const first = Object.keys(found)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    setStatus('sending');
    track('contacto_formulario_enviado', { origen, perfil });

    const etiqueta = perfiles.find((p) => p.value === perfil)?.label ?? perfil;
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

    // Un instante de "enviando" para que el cambio de estado se perciba.
    window.setTimeout(() => {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
    }, 450);
  };

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-[#cfe9a0] bg-[#f5fbe8] p-8 text-center text-movelo-blue">
        <LuCircleCheck className="mx-auto mb-4 h-12 w-12 text-[#5f7d00]" aria-hidden="true" />
        <h3 className="font-display text-2xl">Tu mensaje está listo</h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600">
          Abrimos tu aplicación de correo con el mensaje escrito. Solo falta que lo envíes. Si no se abrió, escríbenos a{' '}
          <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => setStatus('idle')}>
          Editar el mensaje
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby={`${id}-nota`}>
      <fieldset>
        <legend className="field-label">¿Quién eres?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {perfiles.map((p) => (
            <label key={p.value} className="choice">
              <input
                type="radio"
                name="perfil"
                value={p.value}
                checked={perfil === p.value}
                onChange={() => setPerfil(p.value)}
                className="sr-only"
              />
              <span>{p.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-nombre`} label="Nombre" error={errors.nombre}>
          <input
            id={`${id}-nombre`}
            type="text"
            autoComplete="name"
            value={values.nombre}
            onChange={set('nombre')}
            className="input"
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? `${id}-nombre-error` : undefined}
            disabled={sending}
          />
        </Field>
        <Field id={`${id}-email`} label="Correo" error={errors.email}>
          <input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            value={values.email}
            onChange={set('email')}
            className="input"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            disabled={sending}
          />
        </Field>
      </div>

      <Field id={`${id}-empresa`} label={perfil === 'inversionista' ? 'Empresa o fondo' : 'Negocio'} optional>
        <input
          id={`${id}-empresa`}
          type="text"
          autoComplete="organization"
          value={values.empresa}
          onChange={set('empresa')}
          className="input"
          disabled={sending}
        />
      </Field>

      <Field id={`${id}-mensaje`} label="Mensaje" error={errors.mensaje}>
        <textarea
          id={`${id}-mensaje`}
          rows={4}
          value={values.mensaje}
          onChange={set('mensaje')}
          className="input resize-y"
          placeholder={
            perfil === 'negocio'
              ? '¿Qué vendes, en qué zona y cuántos domicilios haces al día?'
              : perfil === 'repartidor'
                ? '¿En qué zona trabajas y en qué horarios?'
                : '¿Qué te interesa conocer del proyecto?'
          }
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? `${id}-mensaje-error` : undefined}
          disabled={sending}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-nota`} className="text-sm text-slate-500">
          Se abrirá tu correo con el mensaje listo para enviar.
        </p>
        <button type="submit" className="btn btn-dark min-w-[11rem]" disabled={sending} aria-busy={sending}>
          {sending ? (
            <>
              <LuLoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> Preparando…
            </>
          ) : (
            <>
              <LuSend className="h-5 w-5" aria-hidden="true" /> Enviar mensaje
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ml-1 font-normal text-slate-500">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#b42318]">
          <LuCircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
