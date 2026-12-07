import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const REQUIRED_FILES = [
  'index.html',
  'about.html',
  'menu.html',
  'contact.html',
  '404.html',
  '.nojekyll',
  'css/tokens.css',
  'css/styles.css',
  'js/data.js',
  'js/logic.js',
  'js/shared.js',
  'js/menu.js',
  'js/contact.js',
  'assets/images/hero_modern_musee_1796574915456.jpg',
  'assets/images/dish_tandoor_platter_1796574915418.jpg',
  'assets/images/dish_pasta_pizza_1796574915870.jpg',
  'assets/images/dish_gyoza_wok_1796574918069.jpg',
  'assets/images/cafe_coffee_dessert_1796574917219.jpg',
  'assets/images/ambiance_daylight_lounge_1796574918322.jpg',
];

for (const rel of REQUIRED_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required static file: ${rel}`);
  }
}

for (const htmlFile of ['index.html', 'about.html', 'menu.html', 'contact.html']) {
  const content = fs.readFileSync(path.join(ROOT, htmlFile), 'utf8');
  if (content.includes('/src/main.tsx') || content.includes('react') || content.includes('tailwindcss')) {
    throw new Error(`Unexpected framework reference detected in ${htmlFile}`);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const entry of ['index.html', 'about.html', 'menu.html', 'contact.html', '404.html', '.nojekyll']) {
  fs.copyFileSync(path.join(ROOT, entry), path.join(DIST, entry));
}

for (const dir of ['css', 'js', 'assets']) {
  fs.cpSync(path.join(ROOT, dir), path.join(DIST, dir), { recursive: true });
}

console.log('Static site verified and assembled cleanly in dist/');
