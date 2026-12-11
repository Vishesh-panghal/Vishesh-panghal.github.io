# Hero Visual Polish — V1.4

**Date:** 2026-12-11  
**Direction:** Refined Scientific Editorial (Paper & Pine)  
**Scope:** Homepage hero visual polish, academic link iconography, and header visual weight alignment without altering locked copy, portrait subject, color palette, fonts, or global architecture.

---

## 1. Summary of Changes

### [src/pages/index.astro](../src/pages/index.astro)
- **Background Texture & Ambient Wash (`.hero-ambient`):** Added a static, non-animated `radial-gradient` (`color-mix(in srgb, var(--accent) 4%, transparent)`) behind the portrait column paired with an inline SVG `<feTurbulence>` paper-grain overlay at `2.5%` opacity (`opacity: 0.025`).
- **Typography & Vertical Rhythm:**
  - Refined `.hero-eyebrow` letter-spacing (`0.1em`), `.hero-name` lockup spacing (`margin-bottom: 0.625rem`), `.hero-headline` optical tracking (`-0.024em`) and line-height (`1.06`), `.headline-accent` italic spacing (`margin-top: 0.12em`, `letter-spacing: -0.018em`), and `.hero-intro` / `.hero-affiliation` vertical cadence.
  - Reduced bottom hero padding modestly (`clamp(2rem, 3.4vw, 3.25rem)`) and added a `1px solid var(--border)` bottom divider separating the hero canvas from `01 / Selected Work`.
- **Portrait Presentation (`.portrait-stage`, `.portrait-frame`, `.corner-mark`):**
  - Preserved the `1:1` square (`336 × 336px` desktop, `168 × 168px` mobile), `object-fit: contain; object-position: center`, and unmodified photograph.
  - Added subtle `10px` archival corner registration marks (`.corner-mark--tl`, `.corner-mark--br`, `opacity: 0.65`) alongside the `1px` `--border-control` frame and `8px` offset card (`6px` mobile).
- **Button Polish (`.hero-btn-primary`, `.hero-btn-secondary`, `.btn-arrow`):**
  - Standardized `44px` minimum height, `0.6875rem 1.375rem` padding, `200ms ease` transitions, surface-backed secondary button, and `3.5px` horizontal arrow translation on hover/focus (`prefers-reduced-motion` respected globally).
- **Academic Links (`.hero-links`, `.meta-link`, `.meta-link-text`):**
  - Added `15px` inline platform icons (`orcid`, `zenodo`, `github`, `scholar`), `44px` tap targets, muted `·` separators, and restrained `1px` `scaleX(0 → 1)` baseline underline animation on hover/focus.

### [src/components/Icon.astro](../src/components/Icon.astro)
- Added `orcid`, `zenodo`, `github`, and `scholar` `1.5px`-stroke monochrome inline SVG icons (`aria-hidden="true"`).

### [src/components/Header.astro](../src/components/Header.astro) & [src/components/ThemeToggle.astro](../src/components/ThemeToggle.astro)
- Refined header bar height (`min-height: 68px`), tightened brand/control spacing, added `1.5px` animated active/hover underline indicators on `.nav-link`, and softened resting borders on `.search-trigger` and `.theme-toggle` (`var(--border)` at rest, `var(--border-control)` on hover) to reduce visual weight.

---

## 2. Validation Results

- **Type & Astro Check (`npm run check`):** Passed (`0 errors`, `0 warnings`, `0 hints` across `29` files).
- **Production Build (`npm run build`):** Passed (`9` static pages built in `1.54s`; responsive WebP portrait variants generated).
- **Automated Verification (`npm test`):** Passed (`199` checks passed — route integrity, internal links, landmarks, privacy/leak guards, WCAG 2.2 AA contrast).
- **Responsive & Theme Audit (Headless Chrome, before/after in Light & Dark modes):**
  - `375px`: `scrollWidth: 375`, `overflow: false`, portrait `168 × 168px`, two-statement headline on separate lines, `4` academic platform icons.
  - `768px`: `scrollWidth: 768`, `overflow: false`, portrait `168 × 168px`, statements on separate lines, `4` icons.
  - `1024px`: `scrollWidth: 1024`, `overflow: false`, portrait `280 × 280px`, statements on separate lines, `4` icons.
  - `1440px`: `scrollWidth: 1440`, `overflow: false`, portrait `336 × 336px`, statements on separate lines, `4` icons.
  - `1920px`: `scrollWidth: 1920`, `overflow: false`, portrait `336 × 336px`, statements on separate lines, `4` icons.
