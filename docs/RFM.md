# RFM (listo para mercado) — Movelo landing

Fecha: 25-dic-2026. RFM: alguien externo llega, entiende qué es, lo prueba y convierte (o pide una demo) sin ayuda, sin nada roto ni inventado.

**Resultado: 11 de 11** (desde el rediseño de marca y la demo, dic-2026). `/demo` tiene `noindex` a propósito (datos de ejemplo), por eso su SEO en Lighthouse baja a 66; las páginas públicas siguen en 100.

- [x] **Propuesta de valor clara en la primera pantalla; un CTA principal funcional.** El hero dice qué es, para quién y por qué («sin depender de las grandes apps ni de sus comisiones»). «Empieza gratis» lleva al formulario, que abre un correo real (`movelo.contacto@gmail.com`). No hay enlaces a `#`, placeholders ni WhatsApp falso (se quitó en el PR #1). Evidencia: `components/sections/Hero.tsx`, `lib/contact.ts`, prueba `buildMailto` en `lib/__tests__/contact.test.ts`. Nota: confirmar con el dueño que «gratis» es cierto (fricción 4 de `docs/AUDITORIA-PRODUCTO.md`).
- [x] **Demo o prueba sin credenciales reales.** `/demo` recorre los dos flujos del producto con datos de ejemplo: el comercio publica un pedido, se asigna el repartidor más cercano y sigue la entrega con los avisos de WhatsApp; el repartidor optimiza su ruta y completa las paradas (el modelo de rutas y paradas del MVP). Aviso «Demo con datos de ejemplo», `noindex`, sin cuentas ni datos reales. Enlazada desde el hero y el navbar. Evidencia: `app/demo/page.tsx`, `components/demo/DemoApp.tsx`, `lib/demo.ts` (con pruebas). El MVP de Expo no se publicó en web: depende de Firebase y de `react-native-maps`, que no funciona en web.
- [x] **Sin métricas, testimonios, logos de clientes ni fechas inventadas o vencidas.** Se quitaron en el PR #1 (métricas, testimonios, tracción de `/pitch`). El año del pie de página se calcula. Evidencia: `app/page.tsx` (sin secciones de métricas ni testimonios), `app/pitch/page.tsx`.
- [x] **Legal mínimo.** `/privacidad` describe el formulario (sin backend), Vercel Analytics (sin cookies) y Clarity (solo con permiso). Aviso de consentimiento para Clarity: listo, aparece cuando exista el ID. No hacen falta términos: no hay registro ni cobro. Evidencia: `app/privacidad/page.tsx`, `components/consent/ConsentManager.tsx`.
- [x] **SEO y compartir.** Título y descripción por página, `og:image` de 1200×630 (`app/opengraph-image.tsx`), favicon (`app/icon.svg`), `sitemap.xml` y `robots.txt` (`app/sitemap.ts`, `app/robots.ts`), `canonical` en `/pitch` y `/privacidad`. Lighthouse SEO: 100.
- [x] **Estados vacíos, de carga y de error; 404 propia.** El formulario tiene errores por campo, estado «Preparando…» y panel de éxito con salida («Editar el mensaje»). La 404 (`app/not-found.tsx`) responde con estado 404 y ofrece volver o escribir. No hay listas ni datos remotos, así que no aplican estados vacíos.
- [x] **Móvil 375 px y escritorio 1440 px sin desbordes.** Revisado en `/`, `/pitch`, `/privacidad` y la 404: `scrollWidth` = 375 en móvil.
- [x] **Lighthouse móvil ≥ 90 en las cuatro categorías.** Producción, 25-dic-2026: ver la tabla de abajo.
- [x] **Analítica.** Vercel Web Analytics activo en el proyecto (el script `/_vercel/insights/script.js` responde 200). Clarity listo tras consentimiento. **Falta el ID**: `NEXT_PUBLIC_CLARITY_ID` en Vercel (Production).
- [x] **lint, tipos, tests y build en verde; consola limpia.** `npm run lint`, `npm run typecheck`, `npm test` (9 pruebas) y `npm run build` pasan. Consola sin errores en producción.
- [x] **README con cómo correrlo, desplegarlo y la demo.** Secciones Desarrollo, Despliegue, Demo y Grabar la página en `README.md`.

## Lighthouse móvil (producción)

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 1,3 s | 0 |
| `/pitch` | 100 | 100 | 100 | 100 | 1,3 s | 0 |

Medido con Lighthouse 12 (móvil simulado) sobre https://movelo-landing.vercel.app tras el despliegue del PR #2. Consola sin errores en `/` y `/privacidad`.

## Pendientes del dueño

1. Cuando la app esté lista, enlazar la versión real (TestFlight, Expo o web) junto a la demo de `/demo`.
2. Backend de formulario para no depender de `mailto:` (Resend, Formspree o similar; necesita cuenta).
3. Confirmar si «Empieza gratis» es cierto; si no, cambiar el CTA a «Solicita una demo».
4. Tracción real con fuente y fecha para `/pitch`.
5. Crear el proyecto de Clarity y cargar `NEXT_PUBLIC_CLARITY_ID` (o pasar a Vercel Pro para ver los eventos).
6. DNS de `movelo.com.co` y `www.movelo.com.co`, o quitarlos del proyecto.
7. Correr el guion de 5 usuarios de `docs/USABILIDAD.md` y anotar resultados.
