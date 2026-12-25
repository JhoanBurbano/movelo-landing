# KPIs y métricas — Movelo landing

Fecha: 25-dic-2026. Eventos definidos en `docs/EVENTOS.md`, enviados con `track()` de `lib/analytics.ts`.

**No hay metas ni cifras en este documento.** El sitio no tenía medición de eventos antes de este PR, así que la línea base está «por medir». Se toma el **22-ene-2027**, con las primeras 4 semanas completas de datos, y se anota aquí con la fecha y la fuente.

## North Star

**Comercios que piden empezar por semana**: contactos de perfil `negocio` que llegan al buzón.

- **Por qué esta métrica**: la landing existe para conseguir comercios que quieran usar Movelo. Los repartidores y los inversionistas importan, pero sin comercios no hay pedidos.
- **Definición exacta**: correos recibidos en `movelo.contacto@gmail.com` en la semana (lunes a domingo, hora de Colombia) cuyo asunto empieza con `Movelo · Tengo un negocio ·`. El formulario genera ese asunto (`lib/contact.ts`).
- **Fuente**: conteo en el buzón (filtro de Gmail por asunto). La señal temprana es el evento `contacto_formulario_enviado` con `perfil = negocio`. Ese evento cuenta el correo abierto y listo, no el enviado, así que siempre será mayor o igual que el conteo del buzón.
- **Frecuencia**: semanal.
- **Línea base**: por medir (22-ene-2027).

## KPIs de entrada

| KPI | Etapa | Definición y fórmula | Fuente | Frecuencia | Línea base |
|---|---|---|---|---|---|
| **Visitantes únicos** | Adquisición | Visitantes únicos de la semana en todas las páginas, separados por referencia (directo, portfolio, redes, buscadores). | Vercel Analytics → Visitors y Referrers | Semanal | Por medir (22-ene-2027) |
| **Tasa de intención** | Activación | Visitantes con al menos un `cta_principal_click` o `demo_click` ÷ visitantes únicos de `/`. | Eventos + páginas vistas | Semanal | Por medir (22-ene-2027) |
| **Activación de la demo** | Activación | Visitantes con `demo_completada` ÷ visitantes con `demo_iniciada`, por `perfil`. | Eventos | Semanal | Por medir (22-ene-2027) |
| **Tasa de inicio del formulario** | Activación | Visitantes con `contacto_formulario_iniciado` ÷ visitantes únicos de la página del formulario (`/` o `/pitch`, según `origen`). | Eventos + páginas vistas | Semanal | Por medir (22-ene-2027) |
| **Conversión del formulario** | Conversión | `contacto_formulario_enviado` ÷ `contacto_formulario_iniciado`, por `origen`. La diferencia es el abandono del formulario. | Eventos | Semanal | Por medir (22-ene-2027) |
| **Entrega real del correo** | Conversión | Correos recibidos en el buzón ÷ `contacto_formulario_enviado`. Mide cuánto se pierde con el `mailto:` (fricción 2 de la auditoría). | Buzón + eventos | Mensual | Por medir (22-ene-2027) |

Métricas de apoyo, sin ser KPI:
- **Fricción del formulario**: `contacto_formulario_error` agrupado por `campos`. Dice qué campo frena a la gente.
- **Interés de inversionistas**: `inversion_click` → visitas a `/pitch` → `contacto_formulario_enviado` con `origen = pitch`.
- **Contacto directo**: `contacto_directo_click` por `ubicacion`.
- **Retención**: no aplica. La landing no tiene cuentas ni contenido recurrente. Se medirá en la app cuando exista.

## Guardarraíles

No son metas de negocio: son mínimos que no se deben romper en ningún cambio.

| Guardarraíl | Umbral | Cómo se mide | Estado al 25-dic-2026 |
|---|---|---|---|
| LCP | < 2,5 s (p75, móvil) | Vercel Speed Insights o Lighthouse móvil | Lighthouse móvil en producción: 1,3 s en `/` y `/pitch` |
| INP | < 200 ms (p75) | Vercel Speed Insights (datos de campo) | Por medir con tráfico real |
| CLS | < 0,1 | Lighthouse y Speed Insights | 0 en `/` y `/pitch` |
| Errores de consola | 0 | Navegador en producción | 0 en `/` y `/privacidad` |
| Accesibilidad | Lighthouse ≥ 90 y sin fallos AA conocidos | Lighthouse + revisión de `docs/USABILIDAD.md` | 100 en `/` y `/pitch` |

## Limitaciones conocidas

- **Plan de Vercel**: Vercel Analytics recibe los eventos, pero el panel solo los muestra en el plan Pro o superior. Hasta entonces, las páginas vistas y las referencias sí se ven, y los eventos no. Otra opción es crear el proyecto de Clarity y cargar `NEXT_PUBLIC_CLARITY_ID`: Clarity etiqueta las sesiones con los mismos nombres de evento, pero solo las de quien acepta la medición.
- **Consentimiento**: Clarity solo mide a quien acepta, así que sus números son una muestra, no el total. Vercel Analytics no depende del consentimiento.
