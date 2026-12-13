# Versiones de la portada

La portada se rediseña con el tiempo y conserva su historia: al llegar al final de una versión, la página se transforma en la anterior. Al terminar la más vieja, vuelve a la nueva.

## Reglas

1. **El texto es el mismo en todas las versiones.** Vive en `src/i18n/` y `src/content/`. Una versión cambia la presentación: no agrega, quita ni reescribe texto, tampoco anotaciones, rótulos o avisos. Las flechas, trazos e imágenes sin palabras sí se permiten.
2. **Única excepción: la entrada "Este portfolio"** (`#este-portfolio` en la sección Proyectos). Cuenta cómo se hizo *esa* versión: resumen, pasos, tecnologías, enlaces y capturas pueden ser propios de cada una. El texto nuevo lo aprueba el dueño antes de publicarse.
3. Un cambio de contenido general se hace en sus archivos y llega a todas las versiones. Se publica aparte y antes que un rediseño.
4. Solo entran al historial versiones que el dueño aprobó y le gustaron.
5. Una versión publicada no se rediseña: para cambiar el aspecto se crea otra.
6. Nada se publica sin pedido explícito. Primero plan y demostración breve, después la implementación.

## Cómo se actualiza el portafolio

1. Maquetar y esperar la aprobación.
2. Crear `src/versions/<id>/Home.astro`, partiendo de la más reciente: portada y método propios, secciones compartidas (`src/components/sections/Home*.astro`), todo el texto leído de `src/i18n/`.
3. Escribir sus estilos bajo `:root[data-version="<id>"]`, sin tocar `site.css` ni las otras versiones. Su script, si tiene, se monta solo cuando encuentra su propia clase raíz.
4. "Este portfolio": agregar en `src/i18n/home.ts` un bloque propio (como `recordMalbec`, en español e inglés) y pasarlo a `HomeProjects` con `own={...}`. `record` queda intacto: es el de `plano`.
5. Agregarla **primera** en `src/versions/registry.ts`, con su paleta y su retrato, y sumar su componente en `VersionPage.astro`. La anterior pasa sola a `/es/v/<id>/`.
6. En `Loop.astro`, indicar dónde queda el retrato de la versión nueva (`.to-<id> .loop-frame`, escritorio y celular), para que la transición termine donde ella empieza.
7. Comprobar:

   ```sh
   npm run build
   node scripts/check-versions.mjs
   ```

   Tiene que decir `same words`. Compara las palabras visibles y las etiquetas, sin contar "Este portfolio". No compara orden ni repeticiones: la revisión a ojo sigue haciendo falta.
8. Mirar en celular y escritorio, en los dos temas, con y sin movimiento reducido, y dar dos vueltas completas.

## Arquitectura

| Pieza | Archivo |
|---|---|
| Lista de versiones (la más nueva primero), paleta y retrato de cada una | `src/versions/registry.ts` |
| Portada de cada versión | `src/versions/<id>/Home.astro` |
| Página común y elección de la versión | `src/versions/VersionPage.astro` |
| Transformación hacia la siguiente | `src/versions/Loop.astro` |
| Control de texto | `scripts/check-versions.mjs` |

| Decisión | Por qué |
|---|---|
| Cada versión es una página (`/es/` la nueva, `/es/v/<id>/` las anteriores) y no dos diseños apilados en una | No se duplican identificadores ni se mezclan estilos o scripts; una versión vieja no se rompe al crear otra |
| Las anteriores llevan `noindex`, `canonical` a la portada y quedan fuera del sitemap | Repiten el mismo contenido |
| Un solo origen de texto y un control automático | La identidad cambia; lo que se cuenta, no |
| Las secciones comparten el marcado y cada versión solo las viste | Un proyecto nuevo aparece en todas |
| El bucle reemplaza la entrada del historial (`replace`) y solo se dispara si antes se estuvo arriba del final | "Atrás" sale del sitio y no rebota |
| Con movimiento reducido no hay cámara ni bucle; sin script el método es una lista | El contenido se lee siempre |

## Diseño

| Versión | Aspecto | Estilos |
|---|---|---|
| `malbec` | Trazo a mano, foto en una tinta, pizarra con cámara. De noche, fondo oscuro y ocre | `src/versions/malbec/malbec.css` |
| `plano` | Tinta y papel, retrato 3D en puntos | `src/styles/site.css`, que además es la base de las demás |

Criterios elegidos para la identidad (aprobados con `malbec`):

- Trazos a mano y bordes irregulares, no rectángulos perfectos.
- Foto real tratada en una tinta, con flechas dibujadas.
- Títulos condensados (Barlow Condensed) y notas manuscritas (Caveat), licencia OFL, en `public/fonts/`.
- El método se muestra como una planificación: post-its unidos por líneas pintadas. La cámara enfoca **de a uno** y muestra la pizarra entera solo al final; una pizarra completa ocupando la pantalla se descartó.
- El cambio de versión es una **transformación**: los colores se funden en los de la siguiente y un retrato se disuelve en el otro hasta su lugar. Se descartó una hoja con borde y sombra que tapaba la página: se veía como un corte.

## Pendiente

- Las páginas de cada proyecto conservan el aspecto de `plano`.
- Al publicar `malbec`: enlazar "Ver los cambios" a su pull request (hoy apunta al de `plano`) y sumar su captura a la evolución del diseño, con un texto aprobado.
- La foto de `malbec` sale de un recorte: `node scripts/identidad-foto.mjs <recorte.png>`.
- El isotipo sigue siendo `jcr`, provisional.
