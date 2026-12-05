# Current COD HERO React application

Read the current authority at the beginning of `DESIGN.md` and the product truth in `PRODUCT.md` before UI work. The 2026-11-28 COD HERO identity supersedes historical Hala visual rules; the approved compact HeroUI structure remains.

- Use React + Tailwind + HeroUI and existing shared components. `src/styles.css` imports ordered files; preserve the cascade with merchant theme followed by full-brand styling.
- Preserve the supplied wordmark via `BrandLogo`, red `#D7393A`, cream `#F3EEE8`, charcoal `#1F1B1A`, Arabic IBM Plex Sans Arabic, English Montserrat, RTL and compact merchant spacing. `--purple` is a legacy red compatibility token.
- Keep sidebar/header patterns and responsive adaptation. Public marketing surfaces can use the established charcoal hero and generous cream sections.
- Use shared Gravity `Icon`/`IconButton` and `AnimatedNumber` for the approved 400ms entrance count. Respect reduced motion; add no looping or card movement.
- Screenshots normally supply data and required functions; explicit user brand/design references are authoritative for that requested change.
- Preserve recorded values, SKUs, route names and storage keys. Do not invent records or replace unavailable data with zero. Clearly label local previews; do not imply backend actions or a new production domain.
- Run the production build after application edits. Use `scripts/export-standalone.mjs` for shareable HTML, never old dashboard source. Historical export filenames are compatibility paths.
- Keep design documentation current and saved release snapshots immutable.
