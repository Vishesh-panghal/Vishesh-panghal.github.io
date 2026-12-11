# Vishesh Panghal — Personal Research Website

Static academic website and public research showcase for **Vishesh Panghal**, Assistant Professor in the Department of Artificial Intelligence and Data Science at Poornima Institute of Engineering and Technology (PIET), Jaipur, India.

Built with **Astro** (`output: 'static'`), **TypeScript** (strict mode), **Markdown content collections**, and the **Paper & Pine** CSS token design system defined in [docs/WEBSITE_DESIGN_CHARTER.md](docs/WEBSITE_DESIGN_CHARTER.md).

## Prerequisites

- **Node.js:** `>= 22.23.4` (LTS v22 recommended; tested on `v22.24.0`)
- **npm:** `>= 9.6.5`

## Local Development

```bash
npm ci          # or npm install
npm run dev     # starts local dev server (default http://localhost:4321)
```

## Verification & Production Build

```bash
npm run check   # Astro diagnostics + strict TypeScript check
npm run build   # Generates static output in ./dist
npm test        # Runs static output, link, privacy, and WCAG contrast verification
npm run preview # Previews ./dist locally
```

To test a production build with a confirmed canonical URL (and generate `sitemap-index.xml`):

```bash
SITE_URL="https://<github-username>.github.io" npm run build
```

If deploying to a project subpath repository (`https://<github-username>.github.io/<repo-name>/`), also pass `BASE_PATH`:

```bash
SITE_URL="https://<github-username>.github.io" BASE_PATH="/<repo-name>/" npm run build
```

## Content Editing

All public content is stored in typed Astro content collections validated at build time by `src/content.config.ts`:

- **Verified profile & navigation:** `src/data/profile.ts`
- **Public research software & investigations:** `src/content/research/*.md`
- **Publications, preprints & software citations:** `src/content/publications/*.md`

### Adding a New Research Software Project

1. Create a new Markdown file in `src/content/research/<slug>.md` matching the `research` schema in `src/content.config.ts`:
   - Set `kind: "research-software"`, `status: "software-released"`, `statusLabel: "Research software released"`, and `visibility: "public"`.
   - Provide verified `released` and `lastUpdated` dates (`YYYY-MM-DD`) and a verified `links.doi` URL.
   - Document limitations and dataset governance boundaries; never commit restricted datasets, patient records, private manuscripts, or secrets.
2. Add a corresponding software citation entry in `src/content/publications/<slug>-software.md` with `type: "research-software"` so it appears under *Public Research Software Releases* on `/publications/` (kept separate from peer-reviewed articles).
3. Run `npm run check && npm run build && npm test`.

### Editorial Safeguards

- Formal peer-reviewed papers, preprints, and research software DOIs are rendered in distinct sections.
- Phase 2 destinations (`/notebook/`, `/lab/`, `/teaching/`, `/innovation/`, `/now/`) are intentionally omitted from navigation until approved public content exists.
- Unverified GitHub profile, Google Scholar, CV, and direct email links remain hidden until supplied and approved by the owner.

## Theme Tokens & Typography

- **Design tokens:** `src/styles/tokens.css` defines the Paper & Pine light (`#F7F5EF`, `#FFFFFF`, `#ECEAE2`, `#202925`, `#59645F`, `#245C50`, `#9B5034`, `#D6D9CE`) and dark (`#151D1B`, `#202C27`, `#28352F`, `#E7ECE7`, `#A9B7AF`, `#91C8B5`, `#D69C7D`, `#35433C`) palettes, fluid `clamp()` typography, layout widths (`1200px` container, `720px` article measure), `96px`/`48px` desktop/mobile section rhythm, and `prefers-reduced-motion` rules.
- **Self-hosted fonts:** Open-licensed Latin subsets of **Source Serif 4**, **Inter**, and **IBM Plex Mono** are bundled locally via `@fontsource/*` packages (OFL-1.1 licensed, zero external font requests, zero cost).
- **Theme persistence:** Respects OS `prefers-color-scheme` even when JavaScript is disabled, with a persistent manual toggle stored under `localStorage['vp-theme']` and inline head hydration to prevent theme flash.

## GitHub Pages Release Process

Deployment is configured in `.github/workflows/deploy.yml` and targets free GitHub Pages hosting (`*.github.io`):

1. **Owner confirmation:** Confirm the GitHub username, target repository name (`<username>.github.io` or `<username>.github.io/<repo>`), and public approval before pushing.
2. **Configure repository:** In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. **Set site variables:** In **Settings → Secrets and variables → Actions → Variables**, add `SITE_URL` (`https://<username>.github.io`) and, only for non-root project repos, `BASE_PATH` (`/<repo>/`).
4. **Push to `main`:** The workflow installs dependencies (`npm ci`), runs `npm run check`, builds static assets, runs `npm test`, and deploys via `actions/deploy-pages`.
