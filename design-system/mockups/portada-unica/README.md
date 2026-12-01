# Maqueta: portada única "Yo → Mi método"

Revisión de maqueta: 1
Approval: approved (2026-12-01, by user), salvo la primera pantalla
Estado: guardada como propuesta 1; la primera pantalla se revisa en `../portada-scroll-3d/` (antes `../portada-recorrido/`)
Design system revision: 3
Modo de entrega: ODD (`portada-unica`, usuario, 01/12/2026)
Reemplaza a `../rediseno-retrato/` solo si se aprueba.

## Pantallas y estados

| Estado | Cómo verlo |
|---|---|
| Portada | `index.html` |
| Capa Entorno / Proyecto / Entrega | `index.html?capa=0` / `?capa=1` / `?capa=2` |
| Entrega en SDD | `?capa=2&modo=sdd` |
| Tema oscuro | `?theme=dark` |
| Menú de celular abierto | `?menu=1` |
| Sin movimiento (también con movimiento reducido) | `?quieto=1` |
| Página de caso con el mismo header | `caso.html` |

## Cómo abrirla

Con el servidor `maquetas` de `.claude/launch.json`:
`http://localhost:5178/design-system/mockups/portada-unica/index.html`

## Fuentes

Textos de `src/i18n/`, `src/content/projects/es/` y `src/content/talks/es/`. Retrato de `../../assets/retrato-datos.js`. Tokens de `../../tokens.css`.

## Qué propone

- Primera pantalla en dos mitades: "Yo" (claro) y "Mi método" (invertido), unidas por un hilo de puntos que sale del retrato y arma la capa elegida. El hilo viaja una vez (900 ms) y queda quieto.
- En celular: nombre, CV y retrato; el hilo baja al método sin cruzar el texto.
- Un header fijo con CV en la portada y en los casos. Hasta 74rem usa botón "Menú".
- Proyectos con rol, tecnologías y enlaces a la vista; "Este portfolio" reemplaza el bloque "Cómo se hizo".
- Textos largos plegados en pantallas angostas.
- Valores nuevos `--panel-*` en `styles.css`. Si se aprueban, pasan a `tokens.css` como revisión 4.

## A dónde fue cada contenido

| Hoy | En la maqueta |
|---|---|
| Capas, lista "Método" y "Pipeline agéntico" | Mi método |
| Sobre mí, docencia y formación | Experiencia |
| Enseñanza (3 charlas y nota) | Experiencia, "Material que dicto en clase" |
| Habilidades, "APIs REST" y "Hacia dónde voy" | Habilidades |
| Contacto y "Hablemos" | Contacto |
| Cómo se hizo | Proyecto "Este portfolio" |

Texto unificado o quitado:

- Las viñetas de "Profesor y tutor" y "Metodología y IA en el aula" repetían las filas y la lista de charlas.
- La entradilla de Enseñanza se repartió entre el público de cada charla y la nota final.
- "Stack: Java 17…" y "Proyecto destacado" quedaron como "También con Swagger" y "Dónde: ElBuenSabor".
- "…documentada y auditable, no improvisada" perdió "no improvisada".
- "¿Querés ver el detalle?" quedó como fila "CV".
- Salen las ayudas de la escena ("Mové el cursor…", "Elegí una capa…") y los botones "Vista plana" y "Centrar".

## Textos nuevos, pendientes de aprobación

- "Construyo con agentes. Yo decido." y "Así trabajo".
- "Qué decido yo" y "Qué hace el agente" de cada capa (marcados "propuesta").
- Resumen y rol de "Este portfolio".

## Pendiente

- Verificación de "Este portfolio": se escribe después de probar en celular real y con lector de pantalla. El texto publicado hoy se mantiene hasta entonces.
- Contrastar con el código "APIs REST" (hexagonal, JWT/OAuth2) y los casos de Active IA, Roch y MetalLiniers.
- Habilidades sin enlace: la mayoría de "Prácticas".
- `img/antes.jpg` es la composición de la revisión 2, recortada para no mostrar "remoto o híbrido". `img/despues.jpg` es la portada publicada hoy.
- Versión en inglés, redirecciones de `/skills`, `/teaching`, `/contact` y `/projects`, y color de acento.
- En la maqueta solo "Ver caso" de Active IA abre una página; ES/EN no cambian de idioma.
- El retrato usa canvas 2D; la implementación decide si conserva Three.js (giro del retrato).

## Comprobado el 01/12/2026

Edge sin ventana a 360×740, 390×844, 768×1024, 992×700, 1024×768, 1280×720, 1366×768, 1440×900 y 1920×1080:

- Sin desborde horizontal; enlaces, botones y desplegables visibles de 44 px o más; la etiqueta "Así trabajo" no tapa texto.
- Sin errores de consola ni respuestas fallidas; enlaces y archivos locales responden; las anclas existen.
- Cambio de capa y pieza, "Método" desde el menú de celular y enlace al ejemplo.
- Miradas: escritorio 1440, 1280×720, 1024×768, celular (primera pantalla, método y menú), oscuro en SDD y caso.

Contraste de `--panel-*` en ambos temas: 5,3:1 o más.

Largo de la portada: a 390×844, 9.143 px contra 7.386 de la publicada (+24 %); a 1440×900, 7.478 px contra 4.894 (+53 %). La maqueta suma lo que hoy está en otras páginas.

Sin comprobar: celular real, Safari, Firefox, teclado de punta a punta, lector de pantalla y rendimiento.
