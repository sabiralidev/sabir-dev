import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { pages, render } from '../dist-ssr/render.js';

const dist = path.resolve('dist');
const publicDir = path.resolve('public');
const baseHtmlPath = path.join(dist, 'index.html');
const baseHtml = await readFile(baseHtmlPath, 'utf8');

for (const route of [...pages, '/404']) {
  const { head, body } = render(route);
  const file =
    route === '/404'
      ? path.join(dist, '404.html')
      : path.join(dist, route, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  const html = baseHtml
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  await writeFile(file, html);
}
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((route) => `  <url><loc>https://sabiralidev.com${route}</loc></url>`).join('\n')}
</urlset>
`,
);

const portraitPath = path.join(dist, 'Sabir.png');
let portraitBuffer;
try {
  portraitBuffer = await readFile(portraitPath);
} catch {
  portraitBuffer = await readFile(path.join(publicDir, 'Sabir.png'));
}

const portrait = await sharp(portraitBuffer)
  .resize(520, 520, { fit: 'cover', position: 'attention' })
  .png()
  .toBuffer();

const cardSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#121211"/>
  <rect x="32" y="32" width="1136" height="566" fill="#0a0a0b" stroke="#2a2a2a"/>
  <text x="92" y="210" fill="#ffffff" font-family="Arial, sans-serif" font-size="82" font-weight="700">Sabir Ali</text>
  <text x="92" y="282" fill="#d9dce0" font-family="Arial, sans-serif" font-size="42" font-weight="600">Full-Stack Engineer</text>
  <text x="92" y="350" fill="#a1a1aa" font-family="Arial, sans-serif" font-size="28">Product Builder · BrandUpCrew</text>
  <text x="92" y="420" fill="#ff7849" font-family="Arial, sans-serif" font-size="24">SabirAliDev</text>
</svg>`;

await sharp(Buffer.from(cardSvg))
  .composite([{ input: portrait, left: 690, top: 55 }])
  .png()
  .toFile(path.join(dist, 'og-image.png'));

const responsiveImages = [
  ['Sabir.png', 'Sabir.webp'],
  ['ecom.png', 'ecom.webp'],
  ['AIworldTech.png', 'AIworldTech.webp'],
];
for (const [sourceName, outputName] of responsiveImages) {
  const sourcePath = path.join(publicDir, sourceName);
  const source = await readFile(sourcePath);
  const webp = await sharp(source).webp({ quality: 82 }).toBuffer();
  await writeFile(path.join(dist, outputName), webp);
}
