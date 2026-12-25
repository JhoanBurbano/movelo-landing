# Usabilidad y accesibilidad — Movelo landing

Fecha: 25-dic-2026. Evaluado sobre el sitio real (`/`, `/pitch`, `/privacidad`, 404) en escritorio (1440 px) y móvil (375 px), después del PR #1 y de este PR.

## 1. Heurísticas de Nielsen

| # | Heurística | Hallazgo | Estado |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | El formulario muestra cada estado: errores por campo, «Preparando…» con el botón deshabilitado y un panel de éxito que explica que falta enviar el correo. El mockup del hero muestra el estado del pedido en pasos. | Bien |
| 2 | Relación con el mundo real | Lenguaje del comercio de barrio («domicilios», «repartidor», «tu cliente»), con ejemplos concretos («Panadería del barrio»). Sin jerga técnica. | Bien |
| 3 | Control y libertad | «Editar el mensaje» devuelve al formulario sin perder lo escrito. El menú móvil se cierra con Escape o tocando un enlace. La decisión de medición se puede cambiar desde el pie de página. | Bien |
| 4 | Consistencia y estándares | Un solo sistema de botones y colores. El mismo destino tiene dos textos: «Empieza gratis» y «Solicitar una demo» (fricción 11 de la auditoría). | Mejorable (pendiente del dueño) |
| 5 | Prevención de errores | Validación antes de enviar; el correo se revisa con un patrón. El tipo de campo `email` abre el teclado correcto en móvil. | Bien |
| 6 | Reconocer antes que recordar | El perfil se elige con tres opciones visibles. El texto de ayuda del mensaje cambia según el perfil («¿Qué vendes, en qué zona…?»). | Bien |
| 7 | Flexibilidad y eficiencia | El CTA está en el navbar (visible también en móvil), en el hero y en beneficios. Hay correo directo para quien no quiere el formulario. | Bien |
| 8 | Diseño estético y minimalista | Una idea por sección y sin métricas de relleno (se quitaron las inventadas en el PR #1). | Bien |
| 9 | Ayudar a reconocer y recuperarse de errores | Los mensajes de error dicen qué hacer («Revisa el correo: parece incompleto») y el foco salta al primer campo con error. La 404 ofrece volver al inicio o escribir. | Bien |
| 10 | Ayuda y documentación | «Cómo funciona» explica el flujo en 4 pasos. No hay preguntas frecuentes (precio, zonas, cuándo arranca): son las dudas que un comercio tendrá antes de escribir. | Mejorable: agregar preguntas frecuentes cuando el dueño defina precio y zonas |

## 2. Accesibilidad (WCAG 2.2 AA)

| Criterio | Cómo se cumple | Evidencia |
|---|---|---|
| Contraste (1.4.3, 1.4.11) | Texto blanco sobre azul `#003670` y azul sobre blanco. El amarillo se usa en botones con texto azul oscuro. Lighthouse no reporta fallos de contraste. | Lighthouse móvil: accesibilidad 100 en `/` y `/pitch` |
| Foco visible (2.4.7, 2.4.11) | Anillo de foco global con `:focus-visible` en enlaces, botones y campos. | `app/globals.css` (capa base) |
| Teclado (2.1.1) | Todo se usa con teclado: enlace «Saltar al contenido», menú móvil con `aria-expanded` y cierre con Escape, radios nativos en el perfil. | `app/layout.tsx`, `components/layout/Navbar.tsx` |
| Etiquetas e instrucciones (1.3.1, 3.3.2) | Cada campo tiene `<label>`; el perfil es un `fieldset` con `legend`. Los errores se enlazan con `aria-describedby` y marcan `aria-invalid`. | `components/ui/ContactForm.tsx` |
| Identificación de errores (3.3.1) | El error se muestra en texto junto al campo, con ícono decorativo oculto a lectores. | `ContactForm.tsx` (`Field`) |
| Movimiento (2.3.3) | `MotionConfig reducedMotion="user"` y reglas CSS para `prefers-reduced-motion`. El mockup no anima la ruta si la persona lo pidió. | `components/Providers.tsx`, `TrackingMockup.tsx` |
| Objetivos táctiles (2.5.8, ≥ 24 px) | Botones de al menos 36 px de alto, opciones de perfil a ancho completo y enlaces del menú móvil con relleno de 12 px. Los enlaces dentro de un párrafo quedan exentos. | Revisión a 375 px |
| Idioma (3.1.1) | `<html lang="es">`. | `app/layout.tsx` |
| Encabezados y regiones (1.3.1, 2.4.6) | Un `h1` por página, `main#contenido`, `nav` con nombre accesible («Principal», «Pie de página»). | Todas las páginas |

Pendiente: una prueba con lector de pantalla real (VoiceOver en iOS y NVDA en Windows) sobre el formulario. Lighthouse no lo reemplaza.

## 3. Guion de prueba con 5 usuarios

Listo para correr. **No hay resultados todavía**: se llenan después de cada sesión.

**Participantes**: 5 dueños o encargados de comercios de barrio que hagan domicilios (al menos 2 que usen una app grande de domicilios hoy). Opcional: 1 repartidor independiente como sexto participante.

**Formato**: 20 minutos por persona, en su propio celular, con el sitio en producción. Se pide pensar en voz alta y el moderador no ayuda. Se graba la pantalla con permiso.

**Antes de empezar**: «Vamos a ver una página. No estamos evaluándote a ti, sino a la página. Di en voz alta lo que piensas.»

| # | Tarea (lo que se le dice) | Criterio de éxito | Tiempo esperado |
|---|---|---|---|
| 1 | «Mira esta página 10 segundos. Ahora sin mirarla: ¿qué es y para quién es?» | Menciona entregas o domicilios **y** comercios o negocios pequeños. | 10 s de exposición |
| 2 | «¿En qué se diferencia de la app que usas hoy?» | Menciona al menos uno: sin comisión por pedido, repartidores cercanos o aviso por WhatsApp. | < 1 min |
| 3 | «Quieres probar Movelo en tu negocio. Haz lo que harías.» | Llega al formulario y lo deja listo para enviar (se abre el correo con el mensaje). | < 3 min |
| 4 | «Antes de escribir, quieres ver cómo funciona el día a día. Pruébalo.» | Entra a la demo y completa el flujo de comercio hasta «Entregado». | < 2 min |
| 5 | «¿Qué pasa con tus datos si llenas el formulario?» | Encuentra la página de privacidad o explica que se abre su correo. | < 1 min |

**Qué anotar por tarea**: éxito (sí, con ayuda, no), tiempo, dónde dudó y citas textuales.

**Al terminar: SUS (System Usability Scale)**. Las 10 afirmaciones estándar, de 1 (muy en desacuerdo) a 5 (muy de acuerdo):

1. Creo que me gustaría usar esta página con frecuencia.
2. Encontré la página innecesariamente compleja.
3. Pensé que la página era fácil de usar.
4. Creo que necesitaría ayuda de una persona con conocimientos técnicos para usarla.
5. Las funciones de la página están bien integradas.
6. Pensé que había demasiada inconsistencia en la página.
7. Imagino que la mayoría de las personas aprendería a usarla muy rápido.
8. Encontré la página muy difícil de usar.
9. Me sentí muy confiado usando la página.
10. Necesité aprender muchas cosas antes de poder usarla.

Puntaje: (suma de [respuesta − 1] en las impares + suma de [5 − respuesta] en las pares) × 2,5. El resultado va de 0 a 100.

**Preguntas de cierre**: «¿Qué te faltó saber para escribirles?» y «¿Qué precio esperarías pagar?». Las respuestas alimentan las fricciones 3 y 4 de la auditoría.

### Resultados

| Participante | Tarea 1 | Tarea 2 | Tarea 3 | Tarea 4 | Tarea 5 | SUS | Notas |
|---|---|---|---|---|---|---|---|
| P1 | | | | | | | |
| P2 | | | | | | | |
| P3 | | | | | | | |
| P4 | | | | | | | |
| P5 | | | | | | | |
