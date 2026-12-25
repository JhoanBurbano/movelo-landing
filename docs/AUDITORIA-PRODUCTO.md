# Auditoría de producto — Movelo landing

Fecha: 25-dic-2026. Alcance: https://movelo-landing.vercel.app (`/`, `/pitch`, `/privacidad`), después del pulido UX/UI del PR #1.
Documentos relacionados: `docs/KPIS.md`, `docs/USABILIDAD.md`, `docs/RFM.md`, `docs/EVENTOS.md`.

## 1. Producto en una página

| | |
|---|---|
| **Propuesta de valor** | Movelo conecta al pequeño comercio con repartidores cercanos, arma la ruta y le avisa al cliente por WhatsApp, sin depender de las grandes apps ni de sus comisiones. |
| **Usuario objetivo** | Primario: dueño de un comercio de barrio (panadería, farmacia, restaurante pequeño) que hace domicilios. Secundarios: repartidor independiente que busca pedidos cerca e inversionista que evalúa el proyecto (`/pitch`). |
| **Trabajo a resolver (JTBD)** | «Cuando me llega un pedido a domicilio, quiero que salga rápido con alguien cercano y que mi cliente sepa dónde va, sin pagar una comisión alta por cada pedido.» |
| **Alternativa actual** | Apps grandes de domicilios (comisión por pedido), domiciliario propio coordinado por WhatsApp o llamadas, o el dueño entregando en persona. |
| **Qué hace la landing** | Explica la propuesta y capta contacto: comercio que quiere empezar, repartidor o inversionista. No hay app pública ni registro: la conversión es el formulario, que abre el correo del visitante con el mensaje listo para `movelo.contacto@gmail.com`. |

## 2. Recorrido de punta a punta

| Etapa | Qué pasa hoy | Evidencia |
|---|---|---|
| **Llegada** | Entra por enlace directo, portfolio o redes. La imagen para compartir (1200×630) y el título describen el producto. | `app/opengraph-image.tsx`, `app/layout.tsx` (metadata) |
| **Entender** | La primera pantalla dice qué es, para quién y muestra un mockup del seguimiento del pedido. Después siguen «Qué es», «Beneficios» y «Cómo funciona» (4 pasos). | `components/sections/Hero.tsx`, `HowItWorks.tsx` |
| **Probar** | `/demo`: el comercio publica un pedido y lo sigue; el repartidor optimiza y completa su ruta. Datos de ejemplo. | `components/demo/DemoApp.tsx` |
| **Convertir** | «Empieza gratis» lleva al formulario (perfil, nombre, correo, negocio, mensaje). Al enviarlo se abre el correo con el mensaje armado. También está el correo directo y `/pitch` para inversionistas. | `components/ui/ContactForm.tsx`, `lib/contact.ts` |
| **Volver** | No hay motivo para volver: ni novedades, ni lista de espera, ni canal de seguimiento. Es esperable en una landing de captación. | — |

## 3. Fricciones encontradas

| # | Fricción | Severidad | Evidencia | Arreglo | Estado |
|---|---|---|---|---|---|
| 1 | Se pedían datos personales (formulario) y se preparaba Clarity sin una página de privacidad que explique qué se recoge. | Alta | No existía `/privacidad` | Página `/privacidad` que describe solo lo que el código hace. Enlazada en el formulario, el aviso de consentimiento y el pie de página. | Cerrada en este PR |
| 2 | La conversión depende de `mailto:`. Si el visitante no tiene una app de correo configurada (muy común con webmail), el mensaje no sale y el lead se pierde sin que nadie lo sepa. | Alta | `components/ui/ContactForm.tsx` (envío con `window.location.href = mailto`) | Ya hay mitigación: el panel de éxito muestra el correo para escribir a mano. El arreglo de fondo es un backend de formulario (Resend, Formspree o una ruta con almacenamiento), que necesita una cuenta del dueño. | Pendiente del dueño |
| 3 | No hay demo ni prueba del producto. Un comercio no puede ver la app real antes de escribir. | Media | No hay enlace a la app; el MVP no está publicado | Demo navegable en `/demo` con datos de ejemplo (flujos de comercio y repartidor), enlazada desde el hero. La app real queda pendiente de publicarse. | Cerrada (rediseño, dic-2026) |
| 4 | «Empieza gratis» promete gratuidad, pero no se publican precios y `/pitch` habla de una suscripción mensual. Un visitante puede leerlo como contradicción. | Media | `Hero.tsx` (CTA), `app/pitch/page.tsx` (`modelo`) | Confirmar si hay un periodo o plan gratis. Si no lo hay, cambiar el CTA a «Solicita una demo». No se cambió porque es una decisión comercial. | Pendiente del dueño |
| 5 | `/pitch` no tiene tracción ni cifras: se quitaron en el PR #1 porque eran inventadas. Un inversionista no ve validación. | Media | `app/pitch/page.tsx` | Agregar datos reales cuando existan (comercios en piloto, entregas, cartas de intención), con fuente y fecha. | Pendiente del dueño |
| 6 | 404 por defecto de Next, en inglés y sin navegación. | Media | No existía `app/not-found.tsx` | 404 propia con la marca, «Volver al inicio» y «Escríbenos». | Cerrada en este PR |
| 7 | Sin `sitemap.xml` ni `robots.txt`. | Media | No existían | `app/sitemap.ts` y `app/robots.ts`. | Cerrada en este PR |
| 8 | No se medía el paso intermedio del embudo (empezar a escribir), así que no había forma de ver el abandono del formulario. Tampoco el clic en «Ver cómo funciona». | Media | `lib/analytics.ts` | Eventos `contacto_formulario_iniciado` y `como_funciona_click` (`docs/EVENTOS.md`). Con la demo, el botón del hero pasó a «Prueba la demo» y `como_funciona_click` se reemplazó por `demo_click`. | Cerrada |
| 9 | Sin pruebas automáticas. La validación y el armado del correo estaban dentro del componente. | Media | `package.json` sin `test` | La lógica pasó a `lib/contact.ts` y se agregaron 9 pruebas con Vitest (`npm test`). | Cerrada en este PR |
| 10 | Se precargaba una segunda fuente (Montserrat latin-ext) que el español no necesita. Competía con el título principal, que es el LCP. | Baja | `app/layout.tsx` | Solo el subconjunto latin, que cubre á, é, ñ, ¿ y ¡. | Cerrada en este PR |
| 11 | El mismo destino (formulario) tiene dos textos: «Empieza gratis» (hero y navbar) y «Solicitar una demo» (beneficios). | Baja | `Hero.tsx`, `Benefits.tsx` | Unificar cuando se resuelva la fricción 4. | Pendiente del dueño (depende de la 4) |
| 12 | Los dominios `movelo.com.co` y `www.movelo.com.co` están en el proyecto de Vercel, pero no resuelven (sin DNS). | Baja | Vercel → Domains | Configurar el DNS en el registrador o quitar los dominios del proyecto. No se tocó el DNS. | Pendiente del dueño |
| 13 | Los eventos personalizados no se ven en el panel de Vercel con el plan actual, y Clarity no tiene proyecto. | Baja | `docs/EVENTOS.md` | Plan Pro de Vercel o crear el proyecto de Clarity y cargar `NEXT_PUBLIC_CLARITY_ID`. | Pendiente del dueño |

## 4. Brechas RFM

El detalle con evidencia está en `docs/RFM.md`. Resumen:

- **Cerradas en este PR**: privacidad, 404 propia, sitemap y robots, pruebas automáticas, eventos del embudo y la fuente que retrasaba el LCP.
- **Pendientes del dueño**: backend de formulario (2); confirmar «gratis» (4); tracción real para `/pitch` (5); DNS de `movelo.com.co` (12); ID de Clarity o plan Pro (13).

## 5. Refactor hecho y por qué

- `lib/contact.ts`: la validación, la lista de perfiles y el armado del `mailto:` salieron de `ContactForm.tsx` para poder probarlos (punto «tests en verde» de la checklist RFM). El componente quedó solo con estado y presentación. El comportamiento no cambió.

No se hizo ningún otro refactor: el código del PR #1 ya era consistente.
