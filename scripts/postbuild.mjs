import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { pages, render, metadata } from '../dist-ssr/render.js';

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

const projects = JSON.parse(await readFile('projects.json', 'utf8'));
const orbit = await sharp(path.join(dist, 'orbit.webp'))
  .resize(1200, 630)
  .png()
  .toBuffer();
const pilot = await sharp(path.join(dist, 'explorer.webp'))
  .resize(484)
  .png()
  .toBuffer();

for (const route of pages) {
  const { image } = metadata(route);
  const project = projects.find((p) => route === '/projects/' + p.slug);
  const label =
    project?.title ??
    {
      '/': 'Full-Stack Engineer',
      '/about': 'About me',
      '/work': 'Web & mobile projects',
      '/experience': 'Experience & CV',
      '/contact': 'Let’s talk',
    }[route];
  const overlay = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="sans-serif">
    <rect fill="#040913" opacity=".2" width="1200" height="630"/>
    <text x="76" y="161" font-size="22" fill="#89c2ff" letter-spacing="4">SABIRALIDEV.COM</text>
    <text x="66" y="315" font-size="112" font-weight="bold" letter-spacing="-6" fill="#fff">Sabir Ali<tspan fill="#3585ff">.</tspan></text>
    <text x="76" y="392" font-size="43" font-weight="bold" letter-spacing="-1" fill="#92c9ff">${label.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</text>
  </svg>`);
  const output = path.join(dist, new URL(image).pathname);
  await mkdir(path.dirname(output), { recursive: true });
  const visual = project
    ? {
        input: await sharp(path.join(dist, project.image))
          .resize(510)
          .png()
          .toBuffer(),
        top: 185,
        left: 640,
      }
    : { input: pilot, top: 72, left: 650 };
  await sharp(orbit)
    .composite([{ input: overlay }, visual])
    .png({ palette: true, quality: 95 })
    .toFile(output);
}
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
