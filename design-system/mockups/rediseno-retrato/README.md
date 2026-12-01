# Maqueta: portada "Retrato"

Approval: approved (2026-11-30, by user), con un cambio: ver el detalle de cada proyecto
Design system revision: 3
Modo de entrega: ODD (`rediseno-plano`)
Reemplaza a `../rediseno-plano/`, aprobada en funcionamiento pero descartada en estilo.

## Pantallas y estados

| Estado | Cómo verlo |
|---|---|
| Retrato (portada) | `index.html` |
| Capa Entorno / Proyecto / Entrega | `index.html?capa=0` / `?capa=1` / `?capa=2` |
| Entrega en SDD, paso elegido | `?capa=2&modo=sdd&parte=1` |
| Vista plana (también con movimiento reducido) | `?estado=plano` |
| Error al cargar el 3D | `?estado=error` |
| Tema oscuro | `?theme=dark` |
| Colores a elegir | `?accent=verde`, `?accent=ultramar`, o los botones A, B y C |

## Interacción

- El retrato gira con el cursor y los puntos cercanos se apartan y toman el color de acento.
- Al elegir una capa (botones o clic en el retrato) los mismos puntos se reordenan en las tres capas. "Yo" o Escape vuelven al retrato.
- En capas: clic en una pieza, en una capa o en sus etiquetas; arrastre horizontal para girar.
- Los cuadros se dibujan solo mientras algo se mueve.

## Cómo abrirla

- Con servidor local (`maquetas` en `.claude/launch.json`): `http://localhost:5178/design-system/mockups/rediseno-retrato/index.html`
- Doble clic en `index.html` desde el Explorador.
- `portada-autonoma.html` para visores que abren el archivo solo (`node design-system/empaquetar.mjs`).

## Comprobado el 30/11/2026

Edge sin ventana, WebGL por software, a 1440×900, 1280×720 y 390×844:

- Retrato, seguimiento del cursor, transformación, tres capas, ODD y SDD, selección, clic en el retrato, vuelta a "Yo", vista plana, tema oscuro, movimiento reducido y error forzado.
- Sin superposiciones entre los bloques de interfaz medidos, sin desborde horizontal, controles de al menos 44 px (sin las etiquetas sobre la escena), sin errores de consola ni solicitudes externas.
- `scene.js`: 540 KB minificado, 140 KB con gzip. Retrato: 9.815 puntos, 26 KB.

Contraste de los tres colores sobre el fondo y con su texto: 5,1:1 o más en ambos temas.

Sin comprobar: GPU y celular reales, gestos táctiles, Safari y Firefox, teclado de punta a punta, lector de pantalla y Core Web Vitals.

## Pendiente

Elegir color, textos finales, versión en inglés, foto con mejor luz (opcional) y cargar la escena solo cuando se muestre. Los botones de color y "Color a elegir" existen solo en la maqueta.
