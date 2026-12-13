# Sistema de diseño del portafolio

Mode: system-and-mockups
Revision: 4
Approval: approved (13/12/2026, by user)

- Revisión 4 (publicada el 13/12/2026): la portada pasa a tener versiones con historial. La vigente es "Malbec" y "Plano" queda como la anterior; el texto es idéntico en todas. Reglas, arquitectura, decisiones de diseño y cómo sumar una: [VERSIONES.md](VERSIONES.md). Lo que sigue en este archivo describe "Plano" (revisión 3, aprobada el 30/11/2026).

- Revisión 3: el usuario aprobó la maqueta de la revisión 2 en funcionamiento, pero la sintió genérica. Referencias: https://diana.lu/ y https://viki-studio.com/. Eligió "El retrato se transforma", descargar tipografías propias y usar su foto por ahora.

- La revisión 1 fue aprobada por el usuario el 30/11/2026, con los pendientes marcados (TBD).
- Revisión 2: pedido del usuario de reflejar ODD, agentes, MCP y skills. Cambian la escena de portada (tres capas en lugar del ciclo SDD) y el componente "Cómo se hizo". Colores, letras y logo no cambian.
- Modo de entrega del rediseño: ODD (usuario, 30/11/2026).
- Decisión de política: el usuario eligió "Sistema y maquetas" el 30/11/2026.
- No existe `.active-orchestrator-state.json`; la política queda registrada solo acá.

## Idea

El protagonista es la persona. El retrato se dibuja con puntos cuadrados dentro de una caja de alambre, gira con el cursor y, al elegir una capa, **los mismos puntos** se reordenan y forman el método en tres capas (entorno, proyecto y entrega con ODD o SDD). Alrededor: el nombre partido en dos, interfaz en letra monoespaciada y un solo color de acento. Se conserva de las revisiones anteriores la evidencia por proyecto y el registro "Cómo se hizo". Fuente del método: [guía de Active Stack](https://active-stack-guia-equipo.vercel.app), basada en la versión 0.9.1.

Composición vigente: maqueta [`portada-scroll-3d`](mockups/portada-scroll-3d/README.md), aprobada por el usuario el 01/12/2026. Reemplaza a `rediseno-retrato`. Sin cambios en tokens ni en la revisión.

## Fuentes

| Qué | De dónde |
|---|---|
| Auditoría de lo actual | `src/styles/tokens.css`, `src/styles/global.css`, `src/components/` |
| Datos de los proyectos | `docs/datos-portafolio.md` |
| Reglas de evidencia y calidad | `docs/investigacion-portafolio.md` |
| Criterio de interfaz | Skills `emil-design-eng` y `design-taste-frontend-v1` |

## Qué cambia respecto del sitio actual

Pedido del usuario: que la interfaz no parezca generada con IA. Se reemplazan Inter desde Google Fonts, el azul de marca sobre fondo casi negro, los degradados ambientales, los paneles de vidrio y las filas de etiquetas redondeadas. Se conserva la marca `jcr` como provisional y los dos temas.

De las skills no se adoptan las animaciones infinitas ni las dependencias nuevas de animación: chocan con la lectura rápida y el rendimiento.

## Reglas de uso

1. Un solo color de acento (`--accent`): acciones y elemento activo. El verde solo marca algo comprobado, siempre con texto.
2. Líneas y espacio antes que tarjetas. Sombras solo en capas superpuestas.
3. Todo dato de un proyecto lleva fuente o fecha.
4. El contenido completo se lee sin la escena interactiva.
5. Movimiento de menos de 300 ms, solo `transform` y `opacity`; con movimiento reducido no hay desplazamientos.
6. Objetivos táctiles de 44 px; foco visible en todo control.

## Letras, foto y archivos

| Elemento | Archivo | Cómo reemplazarlo |
|---|---|---|
| Schibsted Grotesk (títulos y texto), IBM Plex Mono (interfaz), Doto (números) | `assets/fonts/`, licencias OFL incluidas | `@font-face` y `--font-*` en `tokens.css` |
| Foto | `assets/foto.webp` (la aportó el usuario) | Reemplazarla, ajustar `FACE` en `retrato.mjs` y ejecutar `node design-system/retrato.mjs` |
| Retrato en puntos | `assets/retrato-datos.js`, `retrato-claro.png`, `retrato-oscuro.png` | Se generan; no se editan |
| Color de acento | `--accent`; opciones `data-accent="verde"` y `"ultramar"` | Falta que el usuario elija uno |

## Pendiente (TBD)

| Tema | Estado |
|---|---|
| Color de acento | Bermellón propuesto; verde y ultramar para comparar en la maqueta |
| Foto definitiva | La actual tiene la cara en sombra; se aclara por programa. Conviene una con luz de frente |
| Logo | `jcr` provisional |
| Tema por defecto | Claro propuesto |
| `components.html` | Usa los colores y letras nuevos, con las composiciones de la revisión 2; la composición vigente es la maqueta `rediseno-retrato` |

## Vista previa

Abrir `components.html` en el navegador. Con `?theme=dark` abre en tema oscuro. Capturas en `previews/`.

Comprobado el 30/11/2026 (Edge en Windows):

- Capturas de escritorio (1440) y celular (390) en ambos temas, miradas: claro y oscuro de escritorio, claro y página completa de celular.
- A 375 px de ancho: sin desborde horizontal, botones, pestañas y enlaces de navegación de al menos 44 px; cambio de capa (botón y dibujo), de modo ODD/SDD y de pestaña funcionando (revisión 2).
- Contraste de texto de los colores en ambos temas: 4,5:1 o más. `--line` es decorativa y queda por debajo de 3:1; revisar si algún control depende solo de ese borde.
- Sin comprobar: otros navegadores y sistemas, teclado de punta a punta y lector de pantalla.
