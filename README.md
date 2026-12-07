# Modern Musee — Ludhiana

Official static website for **Modern Musee**, located at `187-A, Rajguru Nagar Market, Ludhiana, Punjab 141012` (`+91 62397 13559`), built purely with **HTML, CSS, and vanilla JavaScript** with zero framework or build-bundler dependencies.

## Structure

- `index.html`, `about.html`, `menu.html`, `contact.html`, `404.html` — standard multi-page HTML entry points using relative links.
- `css/tokens.css`, `css/styles.css` — palette (`#160007` Oxblood, `#ECE2DC` Alabaster, `#D7282F` Crimson), Google Fonts (`Cormorant Garamond` + `DM Sans`), responsive grid, marquee, circular-arrow transitions, and reduced-motion support.
- `js/data.js`, `js/logic.js`, `js/shared.js`, `js/menu.js`, `js/contact.js` — pure ES modules handling navigation drawer, intro splash, menu category/dietary/search filtering, `localStorage` table shortlist with 5% GST summary, and validated reservation confirmation (`MM-XX####`).
- `assets/images/` — editorial photography for Modern Musee dining rooms and dishes.

## Local Preview & Checks

```bash
npm run dev    # Serves the static site at http://localhost:3000
npm test       # Runs pure logic tests via node:test
npm run lint   # Syntax-checks all JS modules via node --check
npm run build  # Verifies all assets and assembles dist/
```

## GitHub Pages Deployment

1. Push to `main` (`.nojekyll` and relative paths work directly from `/` root on **Deploy from a branch** OR via `.github/workflows/deploy.yml` with **GitHub Actions**).
