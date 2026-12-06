# Modern Musee — Contemporary Kitchen & Cafe

Static React + Vite + Tailwind CSS website for **Modern Musee** (187-A, Rajguru Nagar Market, Ludhiana), configured for zero-config deployment to **GitHub Pages**.

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically runs `npm ci`, `npm run build`, and deploys the `dist/` bundle.

## Local Development

```bash
npm install
npm run dev
```

## Production Build Verification

```bash
npm run build
npm run preview
```
