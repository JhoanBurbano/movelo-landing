# Movelo — landing

Landing de **Movelo**, la plataforma que conecta pequeños comercios con repartidores cercanos, optimiza rutas y avisa al cliente final por WhatsApp.

Producción: https://movelo-landing.vercel.app

## Stack

- Next.js 15 (App Router) y TypeScript
- Tailwind CSS 4 (tokens de marca en `app/globals.css`)
- Framer Motion para transiciones (respeta `prefers-reduced-motion`)
- Vercel Analytics y Microsoft Clarity con consentimiento (ver `docs/EVENTOS.md`)

## Desarrollo

```bash
npm install
npm run dev
```

Otros comandos: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

Variables de entorno (opcionales), ver `.env.example`:

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_CLARITY_ID` | ID del proyecto de Microsoft Clarity. Sin ella, Clarity no se carga. |

## Estructura

```
app/
  layout.tsx            Fuentes, metadatos, Analytics y aviso de consentimiento
  page.tsx              Landing
  pitch/page.tsx        Página para inversionistas
  opengraph-image.tsx   Imagen para compartir (1200×630)
  icon.svg              Favicon (isotipo de la ruta)
components/
  layout/               Navbar (con menú móvil) y Footer
  sections/             Hero, Qué es, Beneficios, Cómo funciona, Contacto
  ui/                   Logo, mockup de seguimiento, formulario, Reveal
  consent/              Aviso de medición y carga de Clarity
lib/
  analytics.ts          track() y la lista de eventos
  site.ts               Correo de contacto y URL del sitio
docs/EVENTOS.md         Definición de eventos y configuración de medición
```

## Marca

- Azul `#003670`, amarillo `#FFBE00`, lima `#A9D800`
- Títulos en Montserrat Bold, texto en Geist
- Logo: isotipo de la ruta (`app/icon.svg`) + «Movelo» en Montserrat (`components/ui/Logo.tsx`)

## Contacto

El formulario no tiene backend: valida y abre el correo del usuario con el mensaje listo para **movelo.contacto@gmail.com**.

## Grabar la página

`https://movelo-landing.vercel.app/?demo` oculta el aviso de consentimiento para grabar.
