# Portafolio — Juan Cruz Robledo

Backend engineer. Agentic by methodology, not by shortcut.

## Stack

- **Astro 5** (static output, view transitions)
- **React 19** islands for interactive bits (theme toggle, lang switcher, mobile nav)
- **Tailwind v4** via `@tailwindcss/vite`, tokens mapped from the Active IA design system with `@theme inline`
- **MDX** content collections for case studies and talks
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
  talks/                    — standalone HTML decks (served as /talks/<slug>/)
  favicon.svg, robots.txt
src/
  styles/
    tokens.css              — copy of Active IA Design System tokens
    global.css              — Tailwind v4 + @theme inline mapping
  i18n/
    ui.ts                   — bilingual dictionaries (es / en)
    utils.ts                — getLangFromUrl, useTranslations, switchLocalePath
  components/
    astro/                  — static components (Button, Card, Section, …)
    sections/               — composed sections (Hero, About, Methodology, …)
    islands/                — React islands (Theme, Lang, MobileNav)
  layouts/
    BaseLayout.astro        — head, theme bootstrap, ClientRouter, JSON-LD
    ProjectLayout.astro     — wrapper for case studies (MDX prose)
  content/
    projects/{es,en}/*.mdx  — case studies
    talks/{es,en}/*.mdx     — talks (decks live in public/talks/)
  pages/
    index.astro             — root → redirects to /es/ or /en/
    [lang]/index.astro      — home
    [lang]/projects/*       — case studies list + detail
    [lang]/skills.astro
    [lang]/teaching.astro
    [lang]/contact.astro
  content.config.ts         — collections schema (zod)
astro.config.mjs            — i18n, integrations, vercel adapter
```

## Design system

The visual language comes from the Active IA Design System (Apple-inspired,
dark-first, deep blue `#335FA6`, glass surfaces, Inter + JetBrains Mono).

Tokens live in `src/styles/tokens.css` — a copy of
`Active IA Design System/colors_and_type.css`. To resync after upstream
changes, copy that file over `tokens.css`. The `@theme inline` block in
`src/styles/global.css` maps CSS vars to Tailwind utilities (`bg-brand`,
`text-fg-2`, `rounded-lg`, etc.).

## i18n

Astro's native i18n with `prefixDefaultLocale: true`. URLs are always
`/es/...` or `/en/...`. The root `pages/index.astro` does a meta-refresh +
JS detection of the browser language with a cookie override from the
`LangSwitcher` island.

Adding a new UI string:
1. Add the key to both `es` and `en` blocks in `src/i18n/ui.ts`.
2. Reference it in templates via `t("my.key")` with the `useTranslations`
   helper.

Adding a new case study:
1. Create `src/content/projects/es/<slug>.mdx` and `.../en/<slug>.mdx`.
2. Frontmatter fields are validated by `src/content.config.ts`.
3. Set `featured: true` to surface it on the home page; `order` controls
   sort.

Adding a new talk:
1. Drop the deck folder into `public/talks/<slug>/` (must contain
   `index.html`).
2. Create `src/content/talks/{es,en}/<slug>.mdx` with `deckUrl:
   "/talks/<slug>/"` and `deckType: "internal"`.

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
- Wordmark / logo (placeholder is the lowercase `jcr` + brand-blue dot)
- ⌘K command palette (~15 KB JS extra; deferred)
- Vercel Analytics on/off

## License

The portfolio code is for personal use. The Active IA Design System
referenced in `src/styles/tokens.css` belongs to Anthropic; redistribute
only as Anthropic's terms permit.
