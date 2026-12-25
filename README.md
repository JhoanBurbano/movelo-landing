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

Antes de abrir un PR, todo debe pasar:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Las pruebas (Vitest) están en `lib/__tests__/`: validación y armado del correo del formulario, y la función `track()`.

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
  demo/page.tsx         Demo navegable con datos de ejemplo
  privacidad/page.tsx   Aviso de privacidad
  not-found.tsx         404 propia
  sitemap.ts, robots.ts SEO
  opengraph-image.tsx   Imagen para compartir (1200×630)
  icon.svg              Favicon (isotipo de la ruta)
components/
  layout/               Navbar (con menú móvil) y Footer
  sections/             Hero, Qué es, Beneficios, Cómo funciona, Contacto
  ui/                   Logo, mockup de seguimiento, formulario, Reveal
  consent/              Aviso de medición y carga de Clarity
lib/
  analytics.ts          track() y la lista de eventos
  contact.ts            Validación y armado del correo del formulario
  site.ts               Correo de contacto y URL del sitio
docs/
  EVENTOS.md            Definición de eventos y configuración de medición
  KPIS.md               North Star, KPIs y guardarraíles
  AUDITORIA-PRODUCTO.md Recorrido, fricciones y pendientes
  USABILIDAD.md         Heurísticas, accesibilidad y guion de prueba con usuarios
  RFM.md                Checklist de listo para mercado
  MARCA.md              Marca: benchmark, paleta, tipografía, logo y voz
```

## Despliegue

El proyecto `movelo-landing` de Vercel está conectado a GitHub: cada PR genera una vista previa y cada fusión a `main` despliega a producción sola. Para activar Clarity, crear `NEXT_PUBLIC_CLARITY_ID` en Vercel (Production) y volver a desplegar (ver `docs/EVENTOS.md`).

## Marca

Sistema completo, benchmark y justificación en `docs/MARCA.md`.

- Azul trayecto `#1F48D1`, Noche `#0B1B3F`, Cian pin `#35D0EE`, Arena `#FFF6EC` (tokens en `app/globals.css`)
- Plus Jakarta Sans: ExtraBold en titulares, regular en texto
- Logo: «m» de trazo continuo con punto de llegada (`app/icon.svg`, `components/ui/Logo.tsx`) + «movelo» en minúsculas

## Contacto

El formulario no tiene backend: valida y abre el correo del usuario con el mensaje listo para **movelo.contacto@gmail.com**.

## Demo

https://movelo-landing.vercel.app/demo: demo navegable con datos de ejemplo (`noindex`). Flujo de comercio (publicar un pedido, asignar repartidor, seguir la entrega con avisos de WhatsApp) y de repartidor (optimizar la ruta y completar paradas). La lógica y los datos de ejemplo están en `lib/demo.ts`.

## Grabar la página

`https://movelo-landing.vercel.app/?demo` oculta el aviso de consentimiento para grabar.
