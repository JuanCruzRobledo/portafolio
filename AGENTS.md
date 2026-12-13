# Portafolio de Juan Cruz Robledo

Sitio Astro estático en español e inglés, publicado en https://juancruzrobledo.com.ar. Vercel publica `main` al fusionar un pull request.

**Antes de cambiar la portada, el diseño o el texto, leé [design-system/VERSIONES.md](design-system/VERSIONES.md).** Tiene las reglas, la arquitectura, las decisiones de diseño, dónde vive cada texto y los pasos para actualizar.

## Lo que no se puede romper

1. El texto es el mismo en todas las versiones visuales. La única excepción es la entrada "Este portfolio", que cuenta cómo se hizo cada una.
2. Un rediseño es una versión nueva; las publicadas no se rediseñan y quedan en el historial.
3. Todo dato tiene que poder comprobarse. No se inventan cifras, roles ni frases.
4. Primero plan y demostración; se implementa con la aprobación del dueño.
5. No se hace commit, push ni publicación sin que lo pida.
6. No se suben la foto original ni su recorte, las exploraciones de identidad ni `docs/`.

## Comprobar antes de entregar

```sh
npm run build
node scripts/check-versions.mjs
```

Después, mirar en el navegador: celular y escritorio, tema claro y oscuro.
