import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sans = resolve(root, 'node_modules/@fontsource/source-sans-3/files');
const serif = resolve(root, 'node_modules/@fontsource/source-serif-4/files');
const outDir = resolve(root, 'public');

const cards = [
  {
    file: 'og-en.png',
    width: 1200,
    height: 630,
    line1: 'I put AI into the daily work of a team.',
    line2: 'I get stalled projects back to a working state.',
    foot: 'Filip Bekić · Novi Sad · remote',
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
    fontFace('Source Serif 4', `${serif}/source-serif-4-latin-600-normal.woff2`, '600', 'normal', latinRange),
    fontFace('Source Sans 3', `${sans}/source-sans-3-latin-400-normal.woff2`, '400', 'normal', latinRange),
    fontFace('Source Sans 3', `${sans}/source-sans-3-latin-600-normal.woff2`, '600', 'normal', latinRange),
    fontFace('Source Sans 3', `${sans}/source-sans-3-latin-ext-400-normal.woff2`, '400', 'normal', extRange),
  ].join('');
}

function cardHtml(card) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
${css()}
html,body{margin:0;width:${card.width}px;height:${card.height}px;overflow:hidden;background:#fafafa;color:#1a1a1a}
body{font-family:"Source Sans 3",sans-serif}
.frame{box-sizing:border-box;height:100%;padding:72px 80px;display:flex;flex-direction:column}
.brand{font-size:28px;font-weight:600}
h1{margin:48px 0 0;font-family:"Source Serif 4",Georgia,serif;font-weight:600;font-size:58px;line-height:1.2;letter-spacing:-0.015em;max-width:16em}
.foot{margin-top:auto;font-size:24px;color:#3f3f3f}
</style>
</head>
<body>
  <div class="frame">
    <p class="brand">RescueStack</p>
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
html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:#1a1a1a;color:#fafafa}
body{display:grid;place-items:center;font-family:Georgia,serif;font-size:${Math.round(size * 0.62)}px}
</style>
</head>
<body>
R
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
