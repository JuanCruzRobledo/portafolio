# Portafolio — Juan Cruz Robledo

Software developer, applied AI.

**Para actualizar el portafolio empezá por [design-system/VERSIONES.md](design-system/VERSIONES.md)**: la portada tiene versiones visuales con historial y el texto es el mismo en todas. Las reglas para agentes están en [AGENTS.md](AGENTS.md).

## Stack

- **Astro 5** (static output, view transitions)
- **Three.js** for the scroll-driven portrait of the "plano" version, loaded on demand
- **Tailwind v4** via `@tailwindcss/vite` on the case pages
- **MDX** content collection for case studies
- **Vercel** static deploy

## Local development

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # build static output
npm run preview      # preview the built site
```

## Project structure

```
public/
  cv/                       — PDF (served as /cv/JuanCruzRobledo-2026.pdf)
  talks/                    — standalone HTML decks, not linked from the home
design-system/              — versions guide, tokens, brand and approved mockups
src/
  styles/
    tokens.css              — copy of design-system/tokens.css plus legacy names
    global.css              — Tailwind v4 + @theme inline mapping
    site.css                — header, footer and the "plano" home; base of every version
  scripts/
    header.js, home.js      — behaviour of the header and of the "plano" home
    retrato/                — 3D scene and the generated portrait points
  i18n/
    ui.ts, home.ts          — bilingual dictionaries (es / en)
    utils.ts                — useTranslations, localizedPath
  components/
    astro/                  — header, footer and case-page pieces
    sections/               — home sections, shared by every version
  versions/                 — registry, one folder per visual version and the loop
  layouts/
    BaseLayout.astro        — head, theme bootstrap, ClientRouter, JSON-LD
    ProjectLayout.astro     — wrapper for case studies (MDX prose)
  content/
    projects/{es,en}/*.mdx  — case studies
  pages/
    index.astro             — root → redirects to /es/ or /en/
    [lang]/index.astro      — home, newest version
    [lang]/v/[version]      — earlier versions of the home
    [lang]/projects/[slug]  — case studies
    [lang]/[moved].astro    — old addresses → home sections
  content.config.ts         — collections schema (zod)
astro.config.mjs            — i18n, integrations, vercel adapter
```

## Design system

The current version is "Malbec"; "Plano" (ink and paper, 3D dotted portrait) is
the previous one and still styles the case pages. See
[`design-system/VERSIONES.md`](design-system/VERSIONES.md). `src/styles/tokens.css`
holds the "Plano" tokens, copied from `design-system/tokens.css`.

## i18n

Astro's native i18n with `prefixDefaultLocale: true`. URLs are always
`/es/...` or `/en/...`. The root `pages/index.astro` does a meta-refresh +
JS detection of the browser language with a cookie override from the
header's language links.

Adding a new UI string:
1. Add the key to both `es` and `en` blocks in `src/i18n/ui.ts`.
2. Reference it in templates via `t("my.key")` with the `useTranslations`
   helper.

Adding a new case study:
1. Create `src/content/projects/es/<slug>.mdx` and `.../en/<slug>.mdx`.
2. Frontmatter fields are validated by `src/content.config.ts`.
3. Set `featured: true` to surface it on the home page; `order` controls
   sort.

## Deploying to Vercel

The project ships with `@astrojs/vercel` and a `vercel.json` configured
with cache headers and security headers.

### Option 1 — connect the GitHub repo

1. Push the repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo.
3. Vercel auto-detects Astro. Leave the defaults; the `vercel` adapter
   handles the output.
4. Add the custom domain when ready.

### Option 2 — Vercel CLI

```bash
npm install -g vercel
vercel              # first deploy → preview URL
vercel --prod       # promote to production
```

### After the first deploy

- Run a Lighthouse audit on the production URL. Targets: Performance ≥ 95,
  Accessibility 100, Best Practices 100, SEO 100.
- Validate the JSON-LD `Person` schema with
  <https://validator.schema.org/> — paste the production URL.
- Check that `sitemap-index.xml` exists at the root and references
  `/es/` and `/en/` with `hreflang`.
- If a custom domain is set, update `astro.config.mjs` `site` and
  redeploy so canonical URLs and the JSON-LD `url` reflect it.

## Open decisions (deferred from the plan)

- Production domain: `juancruzrobledo.com.ar` (decided; DNS on Vercel)
- Whether to ship a translated CV (currently single PDF, served for both
  locales)
- Wordmark / logo (placeholder is the lowercase `jcr` + accent dot)
- ⌘K command palette (~15 KB JS extra; deferred)
- Vercel Analytics on/off

## License

The portfolio code is for personal use. Fonts are under the OFL; licences are
in `public/fonts/`.
