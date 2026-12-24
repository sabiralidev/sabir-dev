import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { pages, render, metadata } from '../dist-ssr/render.js';

const dist = path.resolve('dist');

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
const thumbs = path.join(dist, 'thumbs');
await mkdir(thumbs, { recursive: true });
for (const project of projects) {
  const source = path.join(dist, project.image.replace(/\.webp$/, '.png'));
  for (const width of [480, 800]) {
    await sharp(source)
      .resize(width)
      .webp({ quality: 82 })
      .toFile(path.join(thumbs, project.id + '-' + width + '.webp'));
  }
}
const background = {
  create: { width: 1200, height: 630, channels: 3, background: '#101012' },
};
const portrait = await sharp(path.join(dist, 'Sabir.webp'))
  .resize(430, 460)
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
    <circle cx="890" cy="315" r="300" fill="#e85a22"/>
    <text x="76" y="161" font-size="22" fill="#ff915c" letter-spacing="4">SABIRALIDEV.COM</text>
    <text x="66" y="315" font-size="112" font-weight="bold" letter-spacing="-6" fill="#fff">Sabir Ali<tspan fill="#ff793e">.</tspan></text>
    <text x="76" y="392" font-size="43" font-weight="bold" letter-spacing="-1" fill="#ff915c">${label.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</text>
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
    : { input: portrait, top: 85, left: 675 };
  await sharp(background)
    .composite([{ input: overlay }, visual])
    .png({ palette: true, quality: 95 })
    .toFile(output);
}
