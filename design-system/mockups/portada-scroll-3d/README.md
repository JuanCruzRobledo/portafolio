# Maqueta: propuesta 3, "Yo ⇄ mi método en 3D con el scroll"

Revisión de maqueta: 1
Approval: approved (2026-12-01, by user)
Design system revision: 3
Modo de entrega: ODD (`portada-unica`)
Base: header, secciones y `caso.html` de `../portada-unica/` (propuesta 1). Cambia la primera pantalla. Las propuestas 1 y 2 se conservan.

## Pedido

La cara a pantalla completa; al deslizar aparece el recorrido y la imagen alterna entre el retrato y el método en 3D, como la portada publicada. Confirmado por el usuario el 01/12/2026.

## Cómo abrirla

Con el servidor `maquetas`: `http://localhost:5178/design-system/mockups/portada-scroll-3d/index.html`

`scene.js` no se versiona. Se genera con:

    node_modules/.bin/esbuild design-system/mockups/portada-scroll-3d/scene.src.js --bundle --minify --format=iife --global-name=Scene3D --outfile=design-system/mockups/portada-scroll-3d/scene.js

## Pantallas y estados

| Estado | Cómo verlo |
|---|---|
| Retrato a pantalla completa | `index.html` |
| Entorno / Proyecto / Entrega | `?momento=1`, `2`, `3` |
| Entrega en SDD con una pieza elegida | `?momento=3&modo=sdd&parte=3` |
| Sin 3D (también con movimiento reducido, sin WebGL o si se pierde el contexto) | `?quieto=1` |
| Tema oscuro | `?theme=dark` |

## Interacción

- La primera pantalla queda fija y el scroll la lleva por cuatro momentos: retrato, Entorno, Proyecto y Entrega. Subir lo revierte.
- Los mismos puntos del retrato forman las capas. Cada momento tiene un tramo de reposo.
- El recorrido (Yo, 1, 2, 3) aparece con el primer scroll, se llena y sirve para saltar. "Yo" vuelve al retrato.
- Cada tarjeta lista las piezas; elegir una (en la lista o en el 3D) la resalta y muestra su explicación. Entrega alterna ODD y SDD.
- Vuelven el giro con el cursor, los puntos que se apartan, las etiquetas y el arrastre.
- "Método" en el menú va a Entorno. "Ir a proyectos" salta el recorrido.

## Costo

- Proyectos empieza a unas 3,5 pantallas: 2.950 px a 390×844 y 3.157 px a 1440×900. Portada total: 10.239 y 9.735 px.
- `scene.js`: 563 KB minificado, 149 KB con gzip.

## Textos

Los de la propuesta 2 (pasos y frecuencia) y los marcados "propuesta" siguen pendientes de aprobación. En pantallas bajas o angostas la tarjeta oculta la entradilla y la nota final; "Quién hace qué" queda plegado.

## Comprobado el 01/12/2026

Edge sin ventana, WebGL por software, a 360×640, 360×740, 390×844, 768×1024, 992×700, 1024×768, 1280×720, 1366×768, 1440×900 y 1920×1080, en cada momento y volviendo al inicio:

- Sin desborde horizontal; la tarjeta no necesita scroll interno ni pisa el recorrido ni las etiquetas; controles visibles de 44 px (sin las etiquetas sobre la escena).
- Sin errores de consola ni respuestas fallidas con 3D; enlaces y anclas responden.
- Saltos desde el recorrido y el menú, elección de pieza, ODD y SDD, "Ir a proyectos".
- Sin WebGL (error esperado en consola), contexto perdido y movimiento reducido: página estática con el mismo contenido.
- Capturas miradas: retrato, transformación, capas, SDD oscuro y estático, en escritorio y celular.

Sin comprobar: GPU y celular reales, gesto táctil, Safari, Firefox, teclado de punta a punta, lector de pantalla, rendimiento al hacer scroll y Core Web Vitals.

## Pendiente

Lo de la propuesta 1: inglés, redirecciones, textos a contrastar con el código, verificación de "Este portfolio" y color de acento.
