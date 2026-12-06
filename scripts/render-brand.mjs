import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fonts = resolve(root, 'node_modules/@fontsource-variable/fraunces/files');
const outfit = resolve(root, 'node_modules/@fontsource/outfit/files');
const outDir = resolve(root, 'public');

const cards = [
  {
    file: 'og-sr.png',
    width: 1200,
    height: 630,
    kicker: 'Samostalna praksa · Novi Sad',
    line1: 'Uvodim AI u svakodnevni rad tima.',
    line2: 'Projekte koji su stali vraćam u <em>radno stanje</em>.',
    foot: 'Fiksna cena, dogovorena unapred.',
  },
  {
    file: 'og-en.png',
    width: 1200,
    height: 630,
    kicker: 'Solo practice · Novi Sad',
    line1: 'AI in the day-to-day work of a team.',
    line2: 'Stalled projects, back to a <em>working state</em>.',
    foot: 'Fixed price, agreed upfront.',
  },
];

function fontFace(family, file, weight, style, range) {
  const weightRule = weight ? `font-weight: ${weight};` : 'font-weight: 100 900;';
  const unicode = range ? `unicode-range: ${range};` : '';
  return `@font-face{font-family:${family};font-style:${style};font-display:block;${weightRule}src:url("${file}") format("woff2");${unicode}}`;
}

const latinRange = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const extRange = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

function css() {
  return [
    fontFace('Fraunces', `${fonts}/fraunces-latin-opsz-normal.woff2`, '', 'normal', latinRange),
    fontFace('Fraunces', `${fonts}/fraunces-latin-ext-opsz-normal.woff2`, '', 'normal', extRange),
    fontFace('Fraunces', `${fonts}/fraunces-latin-opsz-italic.woff2`, '', 'italic', latinRange),
    fontFace('Fraunces', `${fonts}/fraunces-latin-ext-opsz-italic.woff2`, '', 'italic', extRange),
    fontFace('Outfit', `${outfit}/outfit-latin-500-normal.woff2`, '500', 'normal', latinRange),
    fontFace('Outfit', `${outfit}/outfit-latin-ext-500-normal.woff2`, '500', 'normal', extRange),
  ].join('');
}

function cardHtml(card) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
${css()}
html,body{margin:0;width:${card.width}px;height:${card.height}px;overflow:hidden;background:#f4efe6;color:#1c1915}
body{font-family:Outfit,sans-serif}
.frame{box-sizing:border-box;height:100%;padding:64px 72px;display:flex;flex-direction:column;border-top:14px solid #9a3412}
.brand{display:flex;align-items:center;gap:16px;font-family:Fraunces,Georgia,serif;font-size:42px;font-weight:560;letter-spacing:-0.03em}
.kicker{margin-top:54px;font-size:18px;letter-spacing:0.16em;text-transform:uppercase;color:#5c5348}
h1{margin:18px 0 0;font-family:Fraunces,Georgia,serif;font-weight:560;font-size:64px;line-height:1.02;letter-spacing:-0.03em;max-width:16em}
h1 em{font-style:italic;font-weight:500;color:#9a3412}
.foot{margin-top:auto;font-size:26px;font-weight:500}
</style>
</head>
<body>
  <div class="frame">
    <div class="brand">
      <svg width="46" height="46" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="1" y="4" width="30" height="6" rx="1" fill="#1c1915"></rect>
        <rect x="7" y="15" width="28" height="6" rx="1" fill="#9a3412"></rect>
        <rect x="1" y="26" width="22" height="6" rx="1" fill="#1c1915"></rect>
      </svg>
      RescueStack
    </div>
    <p class="kicker">${card.kicker}</p>
    <h1>${card.line1}<br>${card.line2}</h1>
    <p class="foot">${card.foot}</p>
  </div>
</body>
</html>`;
}

function iconHtml(size) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:#1c1915}
body{display:grid;place-items:center}
</style>
</head>
<body>
<svg width="${Math.round(size * 0.68)}" height="${Math.round(size * 0.68)}" viewBox="0 0 32 32" aria-hidden="true">
  <rect x="4" y="5" width="24" height="5" rx="1" fill="#f4efe6"></rect>
  <rect x="8" y="13.5" width="20" height="5" rx="1" fill="#e7a08a"></rect>
  <rect x="4" y="22" width="15" height="5" rx="1" fill="#f4efe6"></rect>
</svg>
</body>
</html>`;
}

function shoot(html, width, height, destination) {
  const htmlPath = resolve(tmpdir(), `rescuestack-${width}x${height}-${destination.split('/').pop()}.html`);
  writeFileSync(htmlPath, html);
  const result = spawnSync(
    '/usr/bin/google-chrome-stable',
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--no-first-run',
      '--force-device-scale-factor=1',
      `--user-data-dir=${resolve(tmpdir(), `rescuestack-chrome-${width}x${height}`)}`,
      `--window-size=${width},${height}`,
      '--virtual-time-budget=2500',
      `--screenshot=${destination}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'inherit', timeout: 20000 },
  );
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

mkdirSync(outDir, { recursive: true });

for (const card of cards) {
  shoot(cardHtml(card), card.width, card.height, resolve(outDir, card.file));
}

shoot(iconHtml(180), 180, 180, resolve(outDir, 'apple-touch-icon.png'));
shoot(iconHtml(32), 32, 32, resolve(outDir, 'favicon-32.png'));

console.log('Wrote brand images to public/');
