// Rebuilds the two generated files the pages rely on:
//   assets/css/tailwind.css            only the Tailwind classes the pages use
//   assets/fonts/material-symbols.woff2  only the icons the pages use
// Run it after adding a new Tailwind class or a new icon:  node tools/update-assets.mjs
// It needs an internet connection. The website itself does not need this script.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = [
  ...readdirSync(root).filter((name) => name.endsWith('.html')).map((name) => join(root, name)),
  ...readdirSync(join(root, 'assets/js')).filter((name) => name.endsWith('.js')).map((name) => join(root, 'assets/js', name))
];

const icons = new Set();
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const patterns = [
    /<span\b[^>]*material-symbols[^>]*>\s*([a-z0-9_]+)\s*<\/span>/g,
    /\bicon\s*[:=]\s*['"]([a-z0-9_]+)['"]/g,
    /showToast\([^;]*?,\s*['"]([a-z0-9_]+)['"]\)/g
  ];
  // Icons swapped by a script, e.g. icon.textContent = open ? 'expand_less' : 'expand_more'
  for (const [line] of text.matchAll(/icon\w*\.(?:textContent|innerText)\s*=[^;\n]+/gi)) {
    for (const match of line.matchAll(/['"]([a-z0-9_]+)['"]/g)) icons.add(match[1]);
  }
  for (const pattern of patterns) for (const match of text.matchAll(pattern)) icons.add(match[1]);
}

const names = [...icons].sort();
const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
const cssUrl = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@100..700&icon_names=${names.join(',')}`;
const cssResponse = await fetch(cssUrl, { headers: { 'User-Agent': userAgent } });
if (!cssResponse.ok) throw new Error(`Google Fonts rejected the icon list (${cssResponse.status}). Check for a misspelled icon name:\n${names.join(', ')}`);
const fontUrl = (await cssResponse.text()).match(/url\((https:[^)]+)\)\s*format\('woff2'\)/)?.[1];
if (!fontUrl) throw new Error('Google Fonts did not return a woff2 file.');
const font = Buffer.from(await (await fetch(fontUrl)).arrayBuffer());
if (font.subarray(0, 4).toString() !== 'wOF2') throw new Error('The downloaded icon file is not a woff2 font.');
writeFileSync(join(root, 'assets/fonts/material-symbols.woff2'), font);
console.log(`Icons: ${names.length}, ${Math.round(font.length / 1024)} KB`);

execSync('npx --yes tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/tailwind.input.css -o assets/css/tailwind.css --minify', { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
console.log(`Styles: ${Math.round(readFileSync(join(root, 'assets/css/tailwind.css')).length / 1024)} KB`);
