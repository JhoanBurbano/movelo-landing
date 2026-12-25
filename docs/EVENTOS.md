# Eventos de medición — Movelo landing

Medimos con dos herramientas:

| Herramienta | Qué mide | ¿Necesita consentimiento? | Cómo se activa |
|---|---|---|---|
| **Vercel Analytics** (`@vercel/analytics`) | Visitas, páginas, referencias y los eventos de esta lista | No: no usa cookies ni identifica a la persona | Siempre activo en el despliegue de Vercel. Los eventos personalizados (`track`) se ven en el panel solo con el plan Pro o superior. |
| **Microsoft Clarity** | Mapas de calor y grabaciones de sesión anónimas | **Sí** | Solo si existe `NEXT_PUBLIC_CLARITY_ID` **y** la persona acepta el aviso. Sin ID no se muestra el aviso ni se carga nada. |

El código de los eventos está en `lib/analytics.ts`. La función `track()` envía cada evento a Vercel Analytics y, si Clarity está cargado (hubo consentimiento), marca la sesión con el mismo nombre (`clarity('event', …)`) para poder filtrar grabaciones.

## Eventos clave

| Evento | Cuándo se dispara | Propiedades | Por qué importa |
|---|---|---|---|
| `cta_principal_click` | Clic en «Empieza gratis» o «Solicitar una demo» | `ubicacion`: `hero` · `navbar` · `menu_movil` · `beneficios` · `demo` | Es el CTA principal. Mide qué ubicación lleva más gente al formulario. |
| `demo_click` | Clic en «Prueba la demo» del hero | `ubicacion`: `hero` | Intención de probar antes de convertir. Separa a quien explora de quien va directo al formulario. |
| `demo_iniciada` | Primera acción dentro de la demo (`/demo`): «Pedir repartidor», «Optimizar ruta» o «Iniciar ruta». Una vez por perfil y carga de página. | `perfil`: `comercio` · `repartidor` | Activación: la persona usa el producto, aunque sea con datos de ejemplo. |
| `demo_completada` | Llega al final del flujo: pedido entregado (comercio) o ruta completada (repartidor) | `perfil`: `comercio` · `repartidor` | La demo transmitió el flujo completo. |
| `contacto_formulario_iniciado` | Primera vez que la persona enfoca cualquier campo del formulario (una vez por carga de página y formulario) | `origen`: `landing` · `pitch` | Paso intermedio del embudo: empezar a escribir. Permite medir abandono del formulario (iniciados que no se envían). |
| `contacto_formulario_enviado` | El formulario de contacto pasa la validación y se abre el correo del usuario con el mensaje listo. Es el «registro» de la landing (no hay app para descargar ni backend de alta). | `origen`: `landing` · `pitch`; `perfil`: `negocio` · `repartidor` · `inversionista` | Conversión principal. Separa comercios, repartidores e inversionistas. |
| `contacto_formulario_error` | Se intenta enviar con campos inválidos | `origen`; `campos`: lista separada por comas (`nombre,email,mensaje`) | Fricción del formulario: qué campo frena a la gente. |
| `contacto_directo_click` | Clic en el correo de contacto (sección de contacto o pie de página) | `canal`: `email`; `ubicacion`: `contacto` · `footer` | Contacto directo, sin formulario. |
| `inversion_click` | Clic en «Conoce el proyecto para inversionistas» | `ubicacion`: `contacto` | Interés de inversionistas antes de llegar a `/pitch`. |

### Embudo sugerido

1. Visita a `/` (página vista, automática)
2. `cta_principal_click`, o `demo_click` → `demo_iniciada` → `demo_completada` si primero prueba
3. `contacto_formulario_iniciado` con `origen = landing`
4. `contacto_formulario_enviado` con `perfil = negocio`

Para inversionistas: `inversion_click` → visita a `/pitch` → `contacto_formulario_iniciado` → `contacto_formulario_enviado` con `origen = pitch`.

Los KPIs que usan estos eventos están en `docs/KPIS.md`.

> `contacto_formulario_enviado` confirma que se abrió el correo con el mensaje listo, no que la persona lo haya enviado. El dato confirmado es el conteo de correos recibidos en el buzón (ver `docs/KPIS.md`).

## Reglas

- No enviar datos personales en las propiedades: ni nombre, ni correo, ni el texto del mensaje.
- Los nombres van en español, en `snake_case`, con la forma `objeto_accion`.
- Si se agrega un evento: sumarlo al tipo `EventName` en `lib/analytics.ts` y a esta tabla en el mismo PR.

## Configuración de Clarity

1. Crear el proyecto en [clarity.microsoft.com](https://clarity.microsoft.com) (lo hace el dueño de la cuenta).
2. Copiar el ID del proyecto (Settings → Overview → Project ID).
3. En Vercel → proyecto `movelo-landing` → Settings → Environment Variables, crear `NEXT_PUBLIC_CLARITY_ID` en **Production** y volver a desplegar.

Mientras la variable no exista, Clarity no se carga y el aviso de consentimiento no aparece.

La decisión del usuario se guarda en `localStorage` (`movelo-consent-medicion`). Se puede cambiar desde «Preferencias de medición» en el pie de página (el enlace solo aparece si hay ID). Con `?demo` en la URL el aviso no se muestra, para grabar la página.
