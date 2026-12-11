# Personal Research Website — Design & Development Charter

**Owner:** Vishesh Panghal  
**Version:** 1.0 — proposed baseline  
**Project:** Personal academic website and public research notebook  
**Design philosophy:** Modern Scientific Editorial  
**Visual identity:** Paper & Pine  
**Budget:** INR 0 (no paid domain, hosting, subscriptions or APIs)  
**Deployment target:** GitHub Pages (`https://<github-username>.github.io/`)

## 1. Purpose and positioning

Build a credible, accessible, lightweight academic website that communicates both research outputs and the intellectual process behind them. It is a personal website, not an institutional laboratory, commercial startup, or claims of peer-reviewed validation.

The site should connect academic identity, research projects, open science, publications, teaching, and a curated research notebook. The public site is a selectively published view of the research workflow, never a mirror of private working directories.

**Proposed identity:** Vishesh Panghal — Research · Engineering · Education  
**Hero headline:** Understanding intelligence. Building reliability.  
**Signature line:** From curiosity to discovery.

**Audience:** Researchers, prospective PhD supervisors, faculty hiring committees, collaborators, students and technically interested readers.

### Success criteria

- A visitor can identify the researcher, current affiliation, research interests, and selected work within 30 seconds.
- Public research software and formal publications are clearly distinguished.
- Every published project has a traceable source, clear status, and appropriate links.
- A new project, note or publication can be added by editing content files, without modifying layout components.
- Core content works without client-side JavaScript; site is responsive and keyboard accessible.
- Hosting, domain/subdomain, dependencies, and routine operation incur no additional monetary cost.

## 2. Reference websites and design principles

These references are the inspiration set from the preceding design exploration; they are not templates to clone. No full browser-level audit is claimed.

| Reference | URL | Design idea to adapt |
|---|---|---|
| Anthropic Research | https://www.anthropic.com/research | Editorial hierarchy, restrained visual identity, research themes |
| Clarity | https://shikun.io/projects/clarity | Modular research project presentation, paper/code/demo links |
| Distill | https://distill.pub/ | Explanatory diagrams, readable scientific narratives |
| Lil'Log | https://lilianweng.github.io/ | Technical notebook, topic organization and archives |
| Andrej Karpathy | https://karpathy.ai/ | Lightweight personal identity and chronological organization |
| Jon Barron | https://jonbarron.info/ | Traditional academic bibliography and research thumbnails |

Primary direction: warm scientific editorial design. Secondary direction: precise computational-lab styling for experimental views. Keep the same brand tokens across all routes; no forced dark mode on the lab page.

Avoid neon gradients, AI-brain stock imagery, gratuitous glassmorphism, inflated animated counters, fake experimental charts, heavy 3D effects, decorative animation, and copied reference-site branding or assets.

## 3. Verified seed content and editorial boundaries

Use only the following owner-provided information as initial content. Public visibility of the ORCID works was demonstrated in the owner's private-browser screenshot; this charter does not independently revalidate the live metadata. Confirm current titles, versions, dates and links before production deployment.

| Field | Initial content |
|---|---|
| Name | Vishesh Panghal |
| Position | Assistant Professor, Department of Artificial Intelligence and Data Science |
| Affiliation | Poornima Institute of Engineering and Technology (PIET), Jaipur, India |
| Education | M.Tech, Data Science, NIT Jalandhar; B.Tech, IIIT Kota |
| Research interests | Healthcare AI, Computer Vision, Multimodal Learning, Edge AI, Reliable Machine Learning |
| ORCID | https://orcid.org/0009-0004-9355-2011 |
| BRAX-Calibration-QA | Research software; https://doi.org/10.5281/zenodo.24997420; release reported 2026-12-09 |
| Multimodal Fusion under Missing Modalities | Research software; https://doi.org/10.5281/zenodo.24757410; release reported 2026-12-02 |
| GitHub / Google Scholar / CV / email | Owner to supply or verify; omit links until valid |

**Draft short bio (third person):** Vishesh Panghal is an Assistant Professor in the Department of Artificial Intelligence and Data Science at Poornima Institute of Engineering and Technology, Jaipur. His research explores computer vision, healthcare AI, multimodal learning and the reliability of intelligent systems.

**Candidate project inventory — private by default until owner approves public descriptions:** ECG risk-controlled learning, SOTLI/deep learning dynamics, federated traffic signal control, heat and health research, Swasthya Doot, and patent-related work. Do not display submission IDs, journal status, private metrics, confidential manuscripts, patient data, unpublished methods, or patent-sensitive information without explicit approval. Never publish embargoed content.

Do not invent titles, citations, awards, impact metrics, coauthors, publication venues, project percentages, or research results. Accepted work is not automatically published; submitted manuscripts are not peer-reviewed publications; software DOI records are not journal articles. Only use real scientific figures with permission, captions and provenance. Empty sections may be hidden until content exists.

## 4. Information architecture

| Route | Role | Release phase |
|---|---|---|
| `/` | Identity, selected research, recent notes, academic links | 1 |
| `/about/` | Third-person bio, education, affiliation, research philosophy | 1 |
| `/research/` | Filterable research catalogue | 1 |
| `/research/[slug]/` | Individual public project story and artifacts | 1 |
| `/publications/` | Separate formal papers, chapters, preprints and software | 1 |
| `/open-science/` | DOI-linked software and reproducibility resources | 1 |
| `/notebook/` | Public research notes and observations | 2 |
| `/notebook/[slug]/` | Long-form scientific reading experience | 2 |
| `/lab/` | Curated workflow, research timeline and public experiments | 2 |
| `/teaching/` | Courses and approved educational materials | 2 |
| `/innovation/` | Approved prototypes and public intellectual property | 2 |
| `/now/` | Dated, manually curated current focus | 2 |
| `/contact/` | Verified contact and collaboration information | 1 |

Use compact primary navigation: Research, Publications, Notebook, Teaching, About. Group remaining destinations in a secondary navigation or footer; link only to implemented routes. Mobile menu must be keyboard and screen-reader accessible. CV link appears only when a reviewed public CV is provided.

## 5. Colour system — Paper & Pine

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--background` | `#F7F5EF` | `#151D1B` | Page background |
| `--surface` | `#FFFFFF` | `#202C27` | Content and figure surfaces |
| `--surface-muted` | `#ECEAE2` | `#28352F` | Subtle section fills |
| `--text-primary` | `#202925` | `#E7ECE7` | Titles and main text |
| `--text-secondary` | `#59645F` | `#A9B7AF` | Metadata and supporting text |
| `--accent` | `#245C50` | `#91C8B5` | Links, focus states, main actions |
| `--accent-warm` | `#9B5034` | `#D69C7D` | Editorial accents, note labels |
| `--border` | `#D6D9CE` | `#35433C` | Decorative dividers |

Suggested visual balance: predominantly ivory/linen, then ink, with pine and terracotta used sparingly. Do not treat the earlier 60/20/12/6/2 allocation as a rigid CSS requirement.

Light is the brand reference appearance; respect system colour preference on first visit, with a persistent manual light/dark switch. Verify all real component states against WCAG 2.2 AA: normal text 4.5:1, large text 3:1, relevant UI indicators 3:1. Decorative border colours are not necessarily suitable for required control boundaries. Never encode status or chart meaning solely by colour.

### CSS token implementation

```css
:root {
  color-scheme: light;
  --background: #F7F5EF;
  --surface: #FFFFFF;
  --surface-muted: #ECEAE2;
  --text-primary: #202925;
  --text-secondary: #59645F;
  --accent: #245C50;
  --accent-warm: #9B5034;
  --border: #D6D9CE;
  --font-display: 'Source Serif 4', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --container-width: 1200px;
  --article-width: 720px;
  --section-spacing: 96px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --transition: 200ms ease;
}
[data-theme='dark'] {
  color-scheme: dark;
  --background: #151D1B;
  --surface: #202C27;
  --surface-muted: #28352F;
  --text-primary: #E7ECE7;
  --text-secondary: #A9B7AF;
  --accent: #91C8B5;
  --accent-warm: #D69C7D;
  --border: #35433C;
}
@media (max-width: 768px) {
  :root { --section-spacing: 48px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Implement system preference fallback even when JavaScript is disabled, and avoid a theme flash on initial render.

## 6. Typography

| Family | Role | Weights | Source |
|---|---|---|---|
| Source Serif 4 | Hero, titles, long-form research headings | 400, 600; italic as needed | https://fonts.google.com/specimen/Source+Serif+4 |
| Inter | Body, navigation, controls | 400, 500, 600 | https://fonts.google.com/specimen/Inter |
| IBM Plex Mono | DOI, dates, experiment metadata, code | 400, 500 | https://fonts.google.com/specimen/IBM+Plex+Mono |

Use openly licensed fonts, preferably self-hosted WOFF2 subsets, preserve license notices, use `font-display: swap`, and avoid paid font services. Do not include unrelated font files in the repository.

| Element | Desktop | Mobile |
|---|---:|---:|
| Hero headline | 64px | 40px |
| Page title | 48px | 32px |
| Section heading | 32px | 26px |
| Research title | 24px | 21px |
| Article body | 18px | 17px |
| Interface body | 16px | 16px |
| Navigation | 14px | 14px |
| Metadata | 13px | 12px |

Use fluid sizing with `clamp()` where appropriate, about 1.7 line height for articles, 1.1–1.25 for headings, and an article measure of approximately 720px (or 65–75 characters). Keep normal links visibly distinguishable, including in prose. Avoid excessive uppercase beyond small editorial eyebrows.

## 7. Layout and identity

- Desktop: 12-column fluid grid; maximum content width 1200px; gutters 24–32px.
- Mobile: single-column layout; minimum side padding 16px; no horizontal scrolling except genuinely wide tables/code, which need accessible overflow handling.
- Spacing: 4, 8, 16, 24, 32, 48, 64, 96px; section rhythm 96px desktop / 48px mobile.
- Corners: 4–8px; borders: 1px; no heavy card shadows; use whitespace and typographic hierarchy.
- Icons: Lucide, consistent 1.5px stroke; icon-only controls require accessible names.
- Transitions: 150–250ms, purposeful and reduced-motion aware.
- Logo: original, restrained VP monogram in a pine square with a simple wordmark. Use an SVG favicon and text fallback. The monogram is optional until the owner approves it.
- Buttons: solid pine primary, outlined secondary, plain text links for scholarly resources; focus-visible styles required.

## 8. Homepage wireframe

```text
┌──────────────────────────────────────────────────────────────┐
│ VP  Vishesh Panghal     Research  Publications  Notebook  ◐ │
├──────────────────────────────────────────────────────────────┤
│ RESEARCHER · ENGINEER · EDUCATOR                             │
│                                                              │
│ Understanding intelligence.                                 │
│ Building reliability.                                        │
│                                                              │
│ Short research introduction, position and affiliation         │
│ Explore research →    CV ↓ (only when supplied)               │
│ ORCID · Zenodo · GitHub* · Scholar*                           │
├──────────────────────────────────────────────────────────────┤
│ 01 / SELECTED WORK                                           │
│ Research in focus.                                           │
│                                                              │
│ [Real figure if available]  [Real figure if available]        │
│ BRAX-Calibration-QA         Multimodal Interaction Learning   │
│ Research software · DOI     Research software · DOI           │
│ Project →                   Project →                        │
├──────────────────────────────────────────────────────────────┤
│ 02 / RESEARCH DIRECTIONS                                     │
│ Healthcare AI · Computer Vision · Foundational AI · Edge AI │
├──────────────────────────────────────────────────────────────┤
│ 03 / THE RESEARCH NOTEBOOK (only after content is approved)   │
│ Science in progress.                                         │
│ Recent public observations and notes                         │
├──────────────────────────────────────────────────────────────┤
│ Contact · Academic links · Copyright · Last updated          │
└──────────────────────────────────────────────────────────────┘
* Hide until a valid public URL is supplied.
```

Desktop selected research uses a two-column layout; mobile stacks projects. If a real figure is unavailable, use a typographic project block, not an invented result. First-person hero copy is acceptable; formal biography is third person.

## 9. Public research workflow and content presentation

Show an honest, non-linear research process. The stages are descriptive, not percentages or a ranking.

```text
Curiosity → Discovery → Hypothesis → Experimentation
               ↑                         │
               └──── unexpected results ──┘
                                         ↓
Validation → Documentation → Open Science → Publication
```

For each approved public project: overview, problem, observation, approach, evidence or limitations when public, timeline, public artifacts, citations and last-updated date. Include failed hypotheses or negative results only when reviewed and explicitly cleared for release. Use clear statuses such as `Research software released`, `Published`, `Preprint`, or `Public investigation`; hide confidential stages. No percentage completion bars.

Notebook entries support observations, questions, short technical notes and paper reflections. Do not auto-publish private logs. Lab dashboard and knowledge graph are phase 2, based only on approved public content and actual relationships.

## 10. Scientific visualization system

Use SVG and semantic HTML where sufficient; introduce D3 only for genuinely useful interaction. Chart palette (starting values):

| Series | Colour | Redundant encoding |
|---|---|---|
| Primary model | `#32816D` | Solid line / circle |
| Baseline A | `#BC785B` | Dashed line / square |
| Baseline B | `#5B83B5` | Dotted line / triangle |

Adjust chart colours for actual contrast in both themes; dark variants may be necessary. Include axis labels, units, uncertainty and data provenance where relevant. Use an accessible text summary or data table for interactive charts. Figures must reflect actual experiments; clearly label any illustrative conceptual schematic and do not present synthetic curves as findings. No dashboard vanity metrics.

## 11. Technical architecture — zero-cost

| Layer | Choice |
|---|---|
| Framework | Astro, static output |
| Language | TypeScript (strict mode) |
| Styling | CSS design tokens + Tailwind CSS if useful, not mandatory |
| Content | Astro content collections, Markdown/MDX and typed frontmatter |
| Interactive islands | React only when interaction justifies it |
| Scientific visualization | SVG first; D3 optional |
| Source control | GitHub public repository for public site source only |
| Hosting | GitHub Pages free subdomain, HTTPS |
| Deployment | GitHub Actions static build and Pages deploy |
| Search | Static local filtering; optional Pagefind later |
| Analytics | None by default; optional free privacy-conscious analytics after approval |
| Backend | None required |

Use compatible stable package versions and lockfile. Verify current official Astro and GitHub Pages deployment documentation at implementation time. Do not add paid or metered dependencies, commercial trials, credit-card requirements, external CMS, unnecessary database or proprietary service. A GitHub username must be confirmed before configuring the canonical site URL. GitHub Pages and other free-service terms may change. Keep local development and core content independent of hosted APIs.

### Suggested repository structure

```text
personal-research-site/
├── .github/workflows/deploy.yml
├── docs/WEBSITE_DESIGN_CHARTER.md
├── public/
│   ├── favicon.svg
│   ├── fonts/                 # licensed webfonts, if self-hosted
│   └── images/                # approved public assets only
├── src/
│   ├── components/           # Header, Footer, ProjectCard, DOI link, ThemeToggle
│   ├── layouts/              # BaseLayout, ArticleLayout, ProjectLayout
│   ├── content/              # reviewed Markdown/MDX entries only
│   │   ├── research/
│   │   ├── publications/
│   │   └── notebook/
│   ├── content.config.ts     # adjust to installed Astro version
│   ├── data/                 # profile, verified links, approved public metadata
│   ├── pages/                # static routes and dynamic slug routes
│   └── styles/global.css
├── scripts/                  # optional public metadata refresh
├── astro.config.mjs
├── package.json
├── lockfile                  # actual package-manager lockfile
├── README.md
└── .gitignore
```

Use the installed Astro version's documented collection APIs; directory sketch is a proposed structure, not a mandatory version-specific API. Private work must live outside the public repository. Draft flags and `.gitignore` alone do not protect committed confidential files. Do not commit credentials or raw restricted datasets.

## 12. Content schema

Suggested frontmatter for a public research software project (editor-reviewed seed):

```yaml
---
title: "BRAX-Calibration-QA"
slug: "brax-calibration-qa"
summary: "Investigating calibration quality and operational reliability in chest radiograph AI."
area: "Healthcare AI"
kind: "research-software"
status: "software-released"
visibility: "public"
released: "2026-12-09"
links:
  doi: "https://doi.org/10.5281/zenodo.24997420"
  orcid: "https://orcid.org/0009-0004-9355-2011"
featured: true
---
```

Validate with a schema. Make optional fields optional, not placeholder hyperlinks. Recommended separate publication fields: `title`, `authors`, `type`, `status`, `year`, `venue`, `doi`, `url`, `citation`, `relatedProject`. Notes: `title`, `date`, `summary`, `tags`, `relatedProject`, `lastUpdated`. Use valid dates and stable slugs. Preserve exact published titles when verified. Do not create fake entries to populate empty layouts.

## 13. Metadata synchronization (phase 2, optional)

- ORCID: public record metadata for the owner, subject to API terms and availability.
- Zenodo: public metadata by approved DOI or record ID; deduplicate versions/concept DOI where relevant.
- GitHub: explicitly allowlisted public repositories, once username and links are supplied.
- Scholar: link to verified profile; use manually confirmed metrics if ever displayed. No unauthorized scraping.
- Optional scheduled GitHub Actions job retrieves public metadata, validates and stores a last-known-good JSON snapshot. Respect rate limits, terms and free quotas; record source URL and retrieval timestamp. Never block site builds on external services. Use manual updates as baseline and retain editorial control. API failures must not become invented values or misleading zeroes. Keep any permitted credentials in secrets, never client code.

## 14. Accessibility, performance and SEO

Target WCAG 2.2 AA. Use semantic landmarks, skip link, logical headings, visible focus, keyboard navigation, accessible menu and theme toggle, alt text, labelled controls, comfortable touch targets (44px preferred), reduced-motion support, and readable text at 200% zoom. Test actual rendered states in light/dark. Automated checks do not prove full conformance.

Performance targets for homepage in a documented mobile Lighthouse environment: performance >= 95, accessibility >= 95, best practices >= 95, SEO >= 95. Treat these as targets, not achieved scores. Optimize images, responsive sizing, lazy loading below fold, minimal client JS, no unnecessary preloads. Monitor Core Web Vitals where measurable; no fabricated field data.

SEO: unique titles and descriptions, correct canonical URLs after username confirmation, Open Graph metadata, sitemap, robots.txt, descriptive link text, and accurate JSON-LD `Person` with verified `sameAs` links. Use appropriate scholarly/software metadata only for actual published artifacts; don't mislabel software as an article. Do not put private information in metadata or public bundles.

## 15. Delivery phases

1. **Design foundation and MVP:** inspect repository; establish tokens, theme, typography, header/footer; build homepage, About, Research and two software project pages, Publications/Open Science, and minimal Contact if verified information is available. Add static build, README and tests. Hide unimplemented nav links.
2. **Workflow and notebook:** implement public note collections, approved timeline/lab, teaching, innovation and Now routes; add optional metadata sync and knowledge graph only with real content.
3. **Quality and launch:** validate content, run build/type checks, accessibility and responsive tests, inspect screenshots, check links and confirm repository/public assets are safe. Configure GitHub Pages for confirmed username and document deployment steps. Deployment/publication requires owner approval; do not publish automatically during initial development.

## 16. Acceptance checklist

- [ ] No paid resources, external billing or required subscriptions.
- [ ] Design visibly follows Paper & Pine, responsive editorial typography, and restrained components.
- [ ] Light/dark theme, keyboard navigation and reduced motion function correctly.
- [ ] Homepage and all enabled routes work at 320, 390, 768, 1024 and 1440px widths.
- [ ] Both owner-provided Zenodo DOI links and ORCID link are verified or explicitly marked for verification in handoff.
- [ ] Software and formal publications are classified separately; no unsupported achievements.
- [ ] No private manuscripts, restricted datasets, secrets or patent-sensitive material in Git history or build output.
- [ ] No broken internal links, placeholder buttons or unimplemented routes in navigation.
- [ ] Production build, type checks and chosen tests pass; failures are disclosed with reproduction steps.
- [ ] Browser screenshots for desktop/mobile and both themes reviewed if tooling permits.
- [ ] README describes local run, content edits, theme tokens, verification and GitHub Pages deployment.
- [ ] Final handoff distinguishes implemented, tested, pending, and owner-approval items.

## 17. Decisions pending owner approval

GitHub username and target repo; public photo (optional); final logo; verified GitHub/Scholar links, email and CV; public scope of unpublished projects; approved figures; analytics; permission to deploy. Use a clean public-only MVP without these items until supplied. Do not imply that a site, repository or deployment already exists.
