# Marca Movelo — rediseño (dic-2026)

Este documento define la marca antes de aplicarla al código. Todo lo visual de la landing sale de aquí: tokens en `app/globals.css`, isotipo en `components/ui/Logo.tsx` y `app/icon.svg`.

## 1. Punto de partida

| | Antes (hasta dic-2026) |
|---|---|
| Colores | Azul `#003670`, amarillo `#FFBE00`, lima `#A9D800` |
| Tipografía | Montserrat Bold (títulos) + Geist (texto): dos familias y dos descargas |
| Logo | Un trazo de ruta punteado entre dos círculos amarillos dentro de un cuadrado azul. A 16 px el punteado se vuelve ruido y no se lee la «M» ni el nombre. |
| Problemas | El amarillo es casi el de Mercado Libre y el lima es la familia de color de inDrive: la marca se confundía con dos referentes. El amarillo como texto sobre blanco no pasa AA y obligaba a usar un ocre aparte (`#946D00`). |

## 2. Benchmark de referentes (LatAm)

Solo datos públicos y observación de sus sitios web; no se usan sus logos ni sus marcas. La columna «Cómo se verificó» distingue el color medido en el código del sitio (meta `theme-color` o el hex más repetido en el HTML, 25-dic-2026) de la observación visual.

| Referente | Categoría | Color principal | Cómo se verificó | Tono | Tipografía |
|---|---|---|---|---|---|
| Rappi | Delivery multicategoría | Naranja coral | Visual (el sitio no expone el color en el HTML) | Juvenil, cercano, con humor | Sans redondeada, propia |
| DiDi | Movilidad y comida | Naranja | Visual; el sitio declara `theme-color` negro | Directo, de precio | Sans geométrica |
| inDrive | Movilidad | Verde lima sobre oscuro | Visual | Reivindicativo («tú pones el precio») | Grotesca condensada, propia |
| Uber | Movilidad y delivery | Negro y blanco | Visual | Sobrio, funcional | Uber Move, propia (pública en su sitio de marca) |
| Cabify | Movilidad corporativa | Morado | Visual; el sitio declara `theme-color` blanco | Amable, «de confianza» | Sans humanista |
| Picap | Movilidad y mensajería (CO) | Morado | Medido: `#6D2FB0` y `#4B1D9A` en el HTML | Cercano, local | Sans geométrica |
| Mensajeros Urbanos | Última milla B2B (CO) | Naranja rojizo | Medido: `#FF5733` es el hex más repetido | Empresarial, operativo | Sans genérica |
| Mercado Libre / Mercado Envíos | E-commerce y envíos | Amarillo + azul | Medido: `#FFE600` y `#3483FA` | Confiable, masivo | Proxima Nova |

**Lectura del mercado**

- **Naranja y coral** están saturados (Rappi, DiDi, Mensajeros Urbanos). Elegirlos haría a Movelo «uno más».
- **Morado** es la señal de Cabify y Picap; **lima** es inDrive; **amarillo** es Mercado Libre.
- **Azul profundo** casi no lo usa nadie en delivery local, y en logística y pagos transmite confianza y operación seria (es la convención de bancos, transportadoras y software B2B).
- La convención que comparten todos: **un color dominante muy reconocible**, fondos claros, una sans geométrica gruesa en titulares y estados de pedido con verde = entregado.

## 3. Posicionamiento

- **A quién le habla**: al dueño del comercio de barrio (primario) y al repartidor independiente (secundario). No le habla al consumidor final: el cliente final solo ve el aviso por WhatsApp.
- **Frente a quién**: frente a las apps grandes (comisión por pedido) y al «domiciliario de confianza» coordinado por chat.
- **Atributos** (en orden): **confianza** (mi pedido y mi plata están en buenas manos), **rapidez** (sale ya, con alguien cerca) y **cercanía local** (del barrio, no de una multinacional).
- **Lo que no es**: no es una app de antojos ni de descuentos; no es frío ni corporativo.

## 4. Sistema visual

### Paleta

| Rol | Nombre | Hex | Uso |
|---|---|---|---|
| Primario | Azul trayecto | `#1F48D1` | Botones y enlaces sobre fondo claro, iconos, ruta en mapas. Hover `#183BB0`. |
| Superficie oscura | Noche | `#0B1B3F` | Hero, pie de página, títulos sobre claro. |
| Superficie más oscura | Noche profunda | `#071330` | Degradados y fondo del pie. |
| Acento | Cian pin | `#35D0EE` | CTA principal sobre oscuro (con texto Noche), resaltado del titular, el punto de llegada del isotipo. **Nunca como texto sobre blanco.** |
| Acento para texto claro | Cian tinta | `#0B6E85` | Antetítulos y detalles en cian sobre fondo claro. |
| Foco | Azul foco | `#2A8BD8` | Solo el anillo de foco del teclado: pasa 3:1 sobre blanco y sobre Noche. |
| Neutro cálido | Arena | `#FFF6EC` | Secciones de apoyo: aporta la calidez de «lo local» sin otro color fuerte. |
| Neutros | Tinta `#0F172A`, Pizarra `#475569`, Línea `#E2E8F0`, Niebla `#F5F7FB`, Blanco `#FFFFFF` | | Texto, texto secundario, bordes, fondos alternos. |
| Éxito | Verde entregado | `#13795B` sobre `#E6F5EE` | Pedido entregado, formulario listo. |
| Alerta | Ámbar | `#A04E07` sobre `#FEF2E2` | Demoras, avisos. |
| Error | Rojo | `#B4232A` sobre `#FDECEC` | Errores de formulario. |

**Contraste verificado (WCAG 2.2 AA)**, calculado con la fórmula de luminancia relativa:

| Combinación | Contraste | Resultado |
|---|---|---|
| Blanco sobre Noche | 16,9:1 | AA / AAA |
| Cian pin sobre Noche | 9,2:1 | AA / AAA |
| Noche sobre Cian pin (CTA) | 9,2:1 | AA / AAA |
| Blanco sobre Azul trayecto | 7,2:1 | AA / AAA |
| Azul trayecto sobre Blanco | 7,2:1 | AA / AAA |
| Cian tinta sobre Blanco | 5,9:1 | AA |
| Pizarra sobre Blanco / Arena | 7,6:1 / 7,1:1 | AA / AAA |
| Verde entregado sobre su fondo | 4,8:1 | AA |
| Ámbar sobre su fondo | 5,3:1 | AA |
| Rojo sobre su fondo / Blanco | 5,7:1 / 6,5:1 | AA |
| Foco `#2A8BD8` sobre Blanco / Noche | 3,6:1 / 4,7:1 | Anillo de foco visible en fondos claros y oscuros (≥ 3:1) |
| Cian pin sobre Azul trayecto | 3,9:1 | Solo gráficos y elementos grandes (≥ 3:1), nunca texto normal |

Modo oscuro: la landing ya usa Noche como superficie oscura (hero, contacto, pie). Si la app agrega modo oscuro, Noche es el fondo, Blanco y Cian pin el texto, y Azul trayecto pasa a `#5B7FF0` para los enlaces.

### Tipografía

- **Plus Jakarta Sans** (variable, de código abierto con licencia OFL): ExtraBold 800 en titulares y Regular a SemiBold (400–600) en texto.
- **Por qué**: es una sans geométrica gruesa como las del mercado (convención), pero con formas abiertas y terminaciones suaves que se sienten más cercanas que Montserrat. Una sola familia variable reemplaza a dos (Montserrat + Geist): un archivo menos que descargar.
- Titulares con tracking ligeramente negativo (`-0.02em`); antetítulos en mayúsculas con tracking `0.14em`.

### Isotipo y logotipo

- **Isotipo**: una «m» minúscula de trazo continuo y grueso, blanca sobre un cuadrado redondeado Azul trayecto, que termina en un punto Cian pin. Se lee a la vez como la inicial y como un recorrido que llega a destino.
- **Por qué funciona a 16 px**: dos arcos y un punto, sin punteados ni detalles finos. El trazo mide 3,5 de 32 unidades (≈ 1,75 px a 16 px) y el punto 2,6 de radio.
- **Logotipo (lockup)**: isotipo + «movelo» en minúsculas, Plus Jakarta Sans ExtraBold, tracking `-0.03em`. Las minúsculas transmiten cercanía; las marcas del sector usan mayúscula inicial o todo en mayúsculas.
- Archivos: `app/icon.svg` (favicon), `app/apple-icon.tsx` (180×180), `components/ui/Logo.tsx` (`LogoMark` y `Logo`).

**Reglas de uso**

- Área de respeto: la altura de la «m» del isotipo alrededor del lockup.
- Tamaño mínimo: 16 px el isotipo solo; 24 px de alto el lockup.
- Sobre fondo Noche: el lockup va con el texto en blanco. Sobre fondo claro: texto Noche.
- No cambiar los colores del isotipo, no rotarlo, no agregar sombras ni contornos, no poner el lockup sobre fotos sin una capa oscura.

## 5. Voz y tono

Movelo habla como un vecino que sabe de logística: claro, directo y de tú.

| Principio | Así sí | Así no |
|---|---|---|
| Claro antes que ingenioso | «Tu pedido sale con un repartidor a 5 cuadras.» | «¡Revolucionamos la última milla!» |
| Concreto, sin exagerar | «Sin comisión por pedido.» | «La plataforma n.º 1 de domicilios.» |
| De tú y cercano | «Cuéntanos qué vendes y en qué zona.» | «Estimado cliente, diligencie el formulario.» |
| Tranquilo en los problemas | «El repartidor va 10 minutos tarde. Ya le avisamos a tu cliente.» | «Error: retraso detectado.» |

Reglas fijas: nunca cifras, clientes o testimonios sin fuente; la palabra «gratis» solo si el plan existe (ver fricción 4 de `docs/AUDITORIA-PRODUCTO.md`).

## 6. En qué se diferencia y qué convención respeta

| Decisión | Se diferencia de | Respeta la convención de |
|---|---|---|
| Azul profundo + cian | Naranjas (Rappi, DiDi, MU), morados (Cabify, Picap), lima (inDrive), amarillo (Mercado Libre) | Azul = confianza en logística y pagos; un color dominante reconocible |
| Fondo arena en secciones de apoyo | La frialdad del azul corporativo | Fondos claros y aireados |
| «m» con punto de llegada | Pines y flechas genéricos del sector | Isotipo simple en cuadrado redondeado (formato de ícono de app) |
| Lockup en minúsculas | Mayúsculas de Uber y Rappi | Sans geométrica gruesa |
| Verde solo para «entregado» | — | Verde = completado en todos los referentes |
