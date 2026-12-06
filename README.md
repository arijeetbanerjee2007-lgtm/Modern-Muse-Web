# Modern Musee — Contemporary Kitchen & Cafe

Static React + Vite + Tailwind CSS website for **Modern Musee** (187-A, Rajguru Nagar Market, Ludhiana), ready to deploy on **GitHub Pages**.

## Deploying to GitHub Pages

Push this repository to GitHub on `main` (or `master`). Any of the three GitHub Pages source modes works out of the box:

- **Option 1 (Recommended — GitHub Actions):** In **Settings → Pages → Source**, choose **GitHub Actions**. `.github/workflows/deploy.yml` builds `dist/` and publishes automatically.
- **Option 2 (Deploy from branch `/docs`):** In **Settings → Pages → Source**, choose **Deploy from a branch**, select `main` and `/docs`.
- **Option 3 (Deploy from branch `/(root)`):** In **Settings → Pages → Source**, selecting `main` and `/(root)` automatically forwards to the compiled `./docs/` bundle.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```
