# Maqueta: propuesta 2, "Yo → recorrido del método"

Revisión de maqueta: 1
Approval: pending
Estado: reemplazada por `../portada-scroll-3d/`; el usuario pidió cambios (01/12/2026)
Design system revision: 3
Modo de entrega: ODD (`portada-unica`)
Base: `../portada-unica/` (propuesta 1, guardada). Cambia solo la primera pantalla; header, secciones y `caso.html` son los mismos.

## Pedido

El selector "Yo · 1 · 2 · 3" parecía un menú y no se entendía que era el método de trabajo. Tiene que verse que Yo va aparte, que me conecto con la metodología y que el método tiene partes con un recorrido, sin partir la pantalla al medio. La animación va con el scroll.

## Pantallas y estados

| Estado | Cómo verlo |
|---|---|
| Portada | `index.html` |
| Paso abierto | `index.html?paso=1`, `2` o `3` |
| Entrega en SDD | `?paso=3&modo=sdd` |
| Tema oscuro | `?theme=dark` |
| Sin movimiento (también con movimiento reducido) | `?quieto=1` |

Servidor `maquetas`: `http://localhost:5178/design-system/mockups/portada-recorrido/index.html`

## Interacción

- Arriba, "Yo": retrato, nombre y CV. Abajo, el método como tres pasos con ícono en puntos, verbo, descripción y frecuencia.
- Un hilo sale de un punto marcado en el retrato, pasa por la etiqueta "Mi método" y une 1, 2 y 3. El último tramo es un bucle: Entrega se repite en cada cambio.
- Al llegar, el hilo corre una vez hasta el paso 1. El resto avanza y retrocede con el scroll.
- Pantallas de 62rem de ancho y 40rem de alto o más: la primera pantalla queda fija durante 0,7 pantallas mientras el recorrido avanza. En las demás no se fija; en angostas el hilo baja en vertical siguiendo la lectura.
- Un paso abre su detalle sin cambiar de página: bajo el recorrido en escritorio y bajo el paso en celular.
- "Método" en el menú lleva al recorrido completo.
- El texto de los tres pasos se lee siempre; el scroll solo cambia el resaltado.

## Textos nuevos, pendientes de aprobación

- "Mi método: así trabajo cada proyecto".
- "Preparo el agente", "Defino qué construir", "Implemento y verifico" y sus descripciones.
- "Una vez", "Una vez por proyecto" y "En cada cambio".
- Los marcados "propuesta" en el detalle y en "Este portfolio".

Reemplaza "Construyo con agentes. Yo decido." y "Así trabajo" de la propuesta 1.

## Comprobado el 01/12/2026

Edge sin ventana a 360×740, 390×844, 768×1024, 992×700, 1024×768, 1280×600, 1280×720, 1366×768, 1440×900 y 1920×1080:

- Sin desborde horizontal, sin errores de consola ni respuestas fallidas; enlaces y anclas responden.
- Controles visibles de 44 px o más; la etiqueta y el enlace al ejemplo no tapan texto.
- Los pasos resaltados avanzan con el scroll y vuelven atrás.
- Abrir y cerrar un paso, "Método" desde el menú y desde el caso, movimiento reducido.
- Capturas miradas: escritorio (inicio, medio, recorrido, oscuro), 992×700, 1280×720 y celular.

Largo de la portada: 8.726 px a 390×844 y 8.063 px a 1440×900 (propuesta 1: 9.143 y 7.478).

Sin comprobar: celular real y gesto táctil, Safari, Firefox, teclado de punta a punta, lector de pantalla y rendimiento al hacer scroll.

## Pendiente

Lo de la propuesta 1 sigue igual: inglés, redirecciones, textos a contrastar con el código, verificación de "Este portfolio" y color de acento.
