// Regenerates the static images in public/: social preview, icons and the
// public copy of the portrait. Run with `npm run images` after changing the
// portrait or the headline.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const ink = '#15140f';
const paper = '#f3efe6';
const accent = '#f0441a';
const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const ring = (cx, cy, r, width) => {
  const c = 2 * Math.PI * r;
  const gap = c * 0.06;
  const dash = c / 4 - gap;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${accent}" stroke-width="${width}" stroke-dasharray="${dash} ${gap}" transform="rotate(-21 ${cx} ${cy})"/>`;
};

// Icons
const icon = (size) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" fill="${ink}"/>${ring(16, 16, 8, 5.5)}</svg>`,
  );
for (const [name, size] of [
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await sharp(icon(size)).png().toFile(`public/${name}`);
}

// Portrait, public copy for structured data
await sharp('src/assets/filip.jpg').resize(600, 600).jpeg({ quality: 88 }).toFile('public/filip-bekic.jpg');

// Social preview, 1200x630
const photoSize = 300;
const mask = Buffer.from(
  `<svg width="${photoSize}" height="${photoSize}"><circle cx="${photoSize / 2}" cy="${photoSize / 2}" r="${photoSize / 2}"/></svg>`,
);
const photo = await sharp(await readFile('src/assets/filip.jpg'))
  .resize(photoSize, photoSize)
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const og = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${ink}"/>
  ${ring(96, 92, 17, 11)}
  <text x="134" y="104" font-family="${font}" font-size="36" font-weight="700" fill="${paper}" letter-spacing="-1">RescueStack</text>
  <text font-family="${font}" font-size="82" font-weight="800" fill="${paper}" letter-spacing="-3.5">
    <tspan x="72" y="290">I turn stalled</tspan>
    <tspan x="72" y="378">software into</tspan>
    <tspan x="72" y="466" fill="${accent}">shipped product.</tspan>
  </text>
  <text x="72" y="556" font-family="${font}" font-size="27" fill="#b9b4a6">Filip Bekić · 10 years in software · ex-Microsoft · startup CTO</text>
  <circle cx="990" cy="315" r="${photoSize / 2 + 9}" fill="none" stroke="${accent}" stroke-width="5"/>
</svg>`);

await sharp(og)
  .composite([{ input: photo, left: 990 - photoSize / 2, top: 315 - photoSize / 2 }])
  // JPEG keeps the file well under the ~300 kB limit WhatsApp applies to previews.
  .flatten({ background: ink })
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og.jpg');

console.log('Images written to public/');
