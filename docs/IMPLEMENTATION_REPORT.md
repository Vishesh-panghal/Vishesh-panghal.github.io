# Implementation Report — Vishesh Panghal Personal Research Website

**Date:** 2026-12-11  
**Specification:** [docs/WEBSITE_DESIGN_CHARTER.md](./WEBSITE_DESIGN_CHARTER.md) (preserved unmodified)  
**Target Environment:** Static Astro build (`output: 'static'`) for zero-cost GitHub Pages (`*.github.io`)

---

## 1. Status Summary (Implemented vs. Tested vs. Pending vs. Proposed)

### Implemented (Phase 1 MVP)
- **Framework & Configuration:** Astro `7.5.0`, strict TypeScript (`tsconfig.json`), `@astrojs/mdx` `8.2.0`, `@astrojs/sitemap` `3.7.7` (conditionally enabled when `SITE_URL` is configured), `@astrojs/check` `0.9.12`, pinned via `package-lock.json`.
- **Paper & Pine Design System (`src/styles/tokens.css`, `src/styles/global.css`):**
  - Exact light (`#F7F5EF`, `#FFFFFF`, `#ECEAE2`, `#202925`, `#59645F`, `#245C50`, `#9B5034`, `#D6D9CE`) and dark (`#151D1B`, `#202C27`, `#28352F`, `#E7ECE7`, `#A9B7AF`, `#91C8B5`, `#D69C7D`, `#35433C`) tokens, plus WCAG AA boundary tokens (`--border-control`) and accessible dark-mode primary button ink (`--accent-ink`).
  - Self-hosted Latin WOFF2 font subsets (`Source Serif 4`, `Inter`, `IBM Plex Mono`) via `@fontsource/*` packages (OFL-1.1, zero external requests, zero cost).
  - Fluid `clamp()` type scale matching Charter §6, `1200px` max container, `720px` article measure, `96px`/`48px` desktop/mobile section rhythm, `4px`/`8px` radii, 1px borders, skip link, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
  - No-flash theme hydration in `<head>` with automatic `@media (prefers-color-scheme: dark)` fallback when JavaScript is disabled and persistent `localStorage['vp-theme']` manual toggle.
- **Reusable Layouts & Components:**
  - `src/layouts/BaseLayout.astro` (semantic landmarks, Open Graph, conditional canonical URL, `Person` JSON-LD with verified `sameAs` links, Quick Search `<dialog>`).
  - `src/layouts/ProjectLayout.astro` (`SoftwareSourceCode` JSON-LD, breadcrumb, sticky `On This Page` TOC with scroll highlighting, reading time estimate, metadata sidebar, dataset governance panel, code-snippet copy buttons).
  - `src/components/Header.astro`, `Footer.astro`, `ThemeToggle.astro`, `SearchDialog.astro` (`/` and `Cmd/Ctrl+K` instant client-side navigation), `Monogram.astro`, `Icon.astro`, `ProjectCard.astro`, `DoiLink.astro`, `CitationBox.astro`, `ProjectFigures.astro`, `ProjectEvidenceExplorer.astro`, `ResearchWorkflowDiagram.astro`, `ConceptualSchematic.astro`.
- **Verified Content Collections & Routes:**
  - `/` (`src/pages/index.astro`): Hero (`Understanding intelligence. Building reliability.`), verified affiliation intro, two featured public research software cards (with real CC BY 4.0 Figure 1 for `Multimodal Interaction Learning` and typographic plate for `BRAX-Calibration-QA`), verified ORCID, Zenodo, GitHub (`@Vishesh-panghal`), and Google Scholar links, five verified research directions, non-linear research workflow schematic, and verified DOI strip.
  - `/about/` (`src/pages/about.astro`): Third-person formal bio, appointment at PIET Jaipur, education (M.Tech Data Science, NIT Jalandhar; B.Tech Computer Science and Engineering, IIIT Kota), verified identifiers, editorial boundaries, and workflow methodology.
  - `/research/` (`src/pages/research/index.astro`): Filterable public research catalogue with `aria-live` count updates and URL query synchronization (with progressive fallback when JS is disabled).
  - `/research/brax-calibration-qa/` & `/research/multimodal-interaction-learning/` (`src/pages/research/[slug].astro`): Enriched software project pages populated from Charter §3, live Zenodo public API metadata (`10.5281/zenodo.24997420` and `10.5281/zenodo.24757410`), verified aggregate results and preserved negative/mixed findings from the public Zenodo v1.0.0 release `README.md`s, Astro-optimized CC BY 4.0 figures (`src/components/ProjectFigures.astro`), and interactive copy-citation / BibTeX controls (`src/components/CitationBox.astro`).
  - `/publications/` (`src/pages/publications/index.astro`): Strict separation of formal peer-reviewed articles/chapters (none claimed yet; verified Google Scholar profile `1hRDA22rUXAC` also currently lists zero articles), preprints (none claimed yet), and public research software releases (with formatted + BibTeX copyable citations).
  - `/open-science/` (`src/pages/open-science/index.astro`): Reproducibility practices, clinical data governance boundaries, software archive table, and ORCID record integration notes.
  - `/contact/` (`src/pages/contact/index.astro`): Verified institutional appointment, verified email (`pvt.panghal@gmail.com` from published Zenodo `CITATION.cff`s), ORCID, Google Scholar, GitHub, and Zenodo links; private phone number and unpublished CV PDF withheld.
  - `/404.html` (`src/pages/404.astro`), `public/favicon.svg`, `public/robots.txt`.
- **Interactive Evidence & Academic Polish:**
  - `ProjectEvidenceExplorer.astro` adds an interactive SVG + accessible `<details>` data table explorer on `/research/brax-calibration-qa/` (Stratum `T3` Brier Score comparison and `T1 -> T3` Brier Skill Score / MIMIC stress test) and a Setting A / Setting B policy switcher on `/research/multimodal-interaction-learning/`, using exclusively verified aggregate numbers from the archived Zenodo v1.0.0 releases.
  - `ResearchWorkflowDiagram.astro` supports clicking or focusing any of the 8 workflow stages to highlight the corresponding node and stage card.
  - `src/styles/global.css` includes an academic `@media print` stylesheet that hides interactive chrome and prints clean monochrome articles with full external URLs.
- **Deployment Workflow & Docs:**
  - `.github/workflows/deploy.yml`: GitHub Actions workflow targeting free GitHub Pages via `actions/upload-pages-artifact@v3` and `actions/deploy-pages@v4`, reading `vars.SITE_URL` and optional `vars.BASE_PATH`. Not executed or pushed.
  - `README.md`: Local dev, build, verification, content editing, theme tokens, and GitHub Pages release instructions.

### Tested
1. **Live Seed Link Verification (`curl` against public endpoints):**
   - `https://orcid.org/0009-0004-9355-2011` → `HTTP/2 200`; public ORCID works API lists the exact two `software` entries.
   - `https://doi.org/10.5281/zenodo.24997420` → resolves to `https://zenodo.org/records/24997420` (`HTTP/2 200`); Zenodo JSON API confirms v1.0.0 (`2026-12-09`, MIT License).
   - `https://doi.org/10.5281/zenodo.24757410` → resolves to `https://zenodo.org/records/24757410` (`HTTP/2 200`); Zenodo JSON API confirms v1.0.0 (`2026-12-02`, MIT / CC BY 4.0) and lists `https://github.com/Vishesh-panghal/multimodal-interaction-learning` (`HTTP/2 200`).
2. **Type Check & Static Build (`npm run check && npm run build`):**
   - `astro check && tsc --noEmit`: `Result (28 files): 0 errors, 0 warnings, 0 hints`.
   - `astro build`: `9 page(s) built in 1.23s` into `dist/` with 16 WebP image optimization variants.
3. **Automated Static & Contrast Verification (`npm test` -> `node scripts/verify-site.mjs`):**
   - `199` checks passed: expected Phase 1 routes/assets present, zero broken internal links across `dist/`, semantic landmarks (`<header>`, `<main id="main-content">`, `<footer>`, skip link, single `<h1>`), `rel="noopener noreferrer"` on external links, zero private manuscript/submission-ID/phone leaks (`CMPB-D-26-07832`, `Paper ID: 385`, `Swasthya Doot`, `federated traffic`, etc.), and WCAG 2.2 AA contrast verification (>=4.5:1 text, >=3.0:1 UI control borders) in both Light and Dark palettes.
4. **Headless Chrome Audit (`Google Chrome 158.0.8127.108` via CDP against `http://127.0.0.1:4321/`):**
   - All 8 Phase 1 routes loaded with `0` console exceptions, `0` failed requests, and `8` loaded self-hosted font faces (`Inter`, `Source Serif 4`, `IBM Plex Mono`).
   - Responsive overflow verified (`scrollWidth === innerWidth`, `hasOverflow: false`) at `320`, `390`, `768`, `1024`, and `1440px` across `/`, `/research/`, `/research/brax-calibration-qa/`, and `/open-science/`.
   - Theme toggle verified (`light` -> `dark`, `localStorage['vp-theme'] = 'dark'`, persisted across page reload with `rgb(21, 29, 27)` background).
   - Keyboard navigation verified: `Tab` focuses and reveals `.skip-link`; mobile menu opens at `390px` and closes on `Escape` with focus returning to `[data-menu-toggle]`.
   - `/research/` filter pills verified (`2 -> 1 -> 1 -> 2`) with `aria-live` status updates.
   - SVG bounding-box inspection confirmed `0` text overlaps across all 3 schematic figures.
   - Visual PNG screenshots inspected for desktop light, desktop dark, project detail, workflow diagram, and mobile (`390px`).
5. **Mobile Lighthouse Audit (`npx lighthouse http://127.0.0.1:4321/`):**
   - Measured scores: **Performance: 100**, **Accessibility: 100**, **Best Practices: 100**, **SEO: 100**.

### Pending (Phase 2 — Intentionally Modular & Unbuilt)
- `/notebook/` and `/notebook/[slug]/` (public research notes and long-form observations)
- `/lab/` (curated public workflow timeline and experiments)
- `/teaching/` (courses and approved educational materials)
- `/innovation/` (approved prototypes and public IP)
- `/now/` (dated, manually curated current focus)
- Optional scheduled GitHub Actions metadata snapshot sync (`scripts/` offline ORCID/Zenodo cache)

### Unresolved Blockers, Assumptions & Approvals Required
1. **GitHub Pages Deployment (`https://vishesh-panghal.github.io/`):** The owner confirmed the root user site `Vishesh-panghal.github.io` (`https://vishesh-panghal.github.io/`). `astro.config.mjs`, `public/robots.txt`, and `.github/workflows/deploy.yml` are configured accordingly, and `sitemap-index.xml` and canonical `<link>` tags are generated in `dist/`. A clean local git repository (`main`) is initialized; pushing to GitHub and enabling **Settings → Pages → GitHub Actions** remains pending owner execution.
2. **Owner-Pending Profile Assets:** Public CV PDF (for an optional CV download CTA) remains omitted until hosted and confirmed by the owner. Verified ORCID, Zenodo, GitHub (`@Vishesh-panghal`), Google Scholar (`1hRDA22rUXAC`), LinkedIn (`vishesh-panghal`), email (`pvt.panghal@gmail.com`), and profile portrait (`vishesh-panghal.jpeg`) are integrated.
3. **Zenodo Version Notice:** `BRAX-Calibration-QA` cites the owner-seeded DOI `https://doi.org/10.5281/zenodo.24997420` (v1.0.0, `2026-12-09`). Live Zenodo metadata also shows concept DOI `https://doi.org/10.5281/zenodo.24997419` and a newer version `https://doi.org/10.5281/zenodo.25065042` (v1.0.1, `2026-12-10`); owner should confirm whether to retain v1.0.0 or update to v1.0.1 / concept DOI.
4. **Local Node Installation Note:** The workspace environment initially lacked `npm` (only legacy `/usr/local/bin/node` v16.14.2 existed). Verified `node-v22.24.0-darwin-arm64` (SHA-256 checked against `nodejs.org`) was installed locally under `~/.local/` and symlinked into `~/.local/bin/` to satisfy Astro 7 (`node >= 22.23.4`).
5. **MCP Browser Tool Note:** The `chrome_devtools` MCP server was unavailable to the `browser` subagent in this session; interactive browser verification and Lighthouse auditing were therefore performed directly against `astro preview` using local `Google Chrome 158` via CDP and `npx lighthouse`.

---

## 2. Files Created / Modified

| Path | Role |
|---|---|
| `package.json`, `package-lock.json`, `tsconfig.json`, `.gitignore` | Project dependencies, lockfile, strict TS config, ignores |
| `astro.config.mjs` | Static Astro config with conditional `SITE_URL`/`BASE_PATH` and MDX/Sitemap |
| `.github/workflows/deploy.yml` | GitHub Actions workflow for Pages build & deploy (not yet run) |
| `public/favicon.svg`, `public/robots.txt` | Original VP monogram SVG favicon and crawler directive |
| `src/styles/tokens.css`, `src/styles/global.css` | Paper & Pine color, typography, spacing, motion, and layout tokens |
| `src/data/profile.ts` | Verified identity, education, interests, navigation, workflow stages |
| `src/utils/url.ts` | `withBase()` helper supporting root or subpath GitHub Pages URLs |
| `src/content.config.ts` | Zod-validated `research` and `publications` collections (`astro/zod`) |
| `src/content/research/*.md` | Two verified public research software entries (`brax-calibration-qa`, `multimodal-interaction-learning`) |
| `src/content/publications/*.md` | Separate software citation entries for `/publications/` |
| `src/assets/images/vishesh-panghal.jpeg`, `src/assets/figures/multimodal-interaction-learning/` | Owner-supplied portrait and CC BY 4.0 figures optimized to WebP at build time |
| `src/layouts/BaseLayout.astro`, `ProjectLayout.astro` | Semantic document shell, JSON-LD, theme hydration, project layout |
| `src/components/*.astro` | `Header`, `Footer`, `ThemeToggle`, `Monogram`, `Icon`, `ProjectCard`, `DoiLink`, `ResearchWorkflowDiagram`, `ConceptualSchematic` |
| `src/pages/**/*.astro` | Phase 1 static routes (`/`, `/about/`, `/research/`, `/research/[slug]/`, `/publications/`, `/open-science/`, `/contact/`, `404`) |
| `scripts/verify-site.mjs` | Automated post-build route, link, privacy, landmark, and WCAG contrast tests |
| `README.md`, `docs/IMPLEMENTATION_REPORT.md` | Developer documentation and delivery report |
