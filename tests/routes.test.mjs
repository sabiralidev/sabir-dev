import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile('dist/' + path, 'utf8');
const projects = JSON.parse(await readFile('projects.json', 'utf8'));
const site = 'https://sabiralidev.com';
const home = await read('index.html');

function verify(html, url) {
  assert.ok(html.includes(`rel="canonical" href="${url}"`));
  assert.ok(html.includes(`property="og:url" content="${url}"`));
  assert.match(html, /<h1>/);
  assert.doesNotMatch(html, /preloader-shell/);
  if (![site + '/', site + '/about'].includes(url))
    assert.doesNotMatch(html, /href="\/Sabir.webp"/);
}

test('hero portrait is present before JavaScript and prioritized', async () => {
  const portrait = home.match(/<img [^>]*class="hero-portrait"[^>]*>/)?.[0];
  assert.ok(portrait);
  assert.match(portrait, /src="\/Sabir\.webp"/);
  assert.match(portrait, /fetchPriority="high"/i);
  assert.match(portrait, /alt="Sabir Ali"/);
  await access('dist/Sabir.webp');
});

const sections = ['/work', '/about', '/experience', '/contact'];
for (const path of sections) {
  test('prerender ' + path, async () => {
    const html = await read(path.slice(1) + '/index.html');
    verify(html, site + path);
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(home.includes(`href="${path}"`));
    assert.match(html, /<main id="content"/);
    if (path === '/contact') assert.match(html, /<textarea/);
    if (path === '/work')
      for (const p of projects)
        assert.ok(html.includes('href="/projects/' + p.slug + '"'));
  });
}

test('homepage and sitemap cover each project exactly once', async () => {
  verify(home, site + '/');
  const urls = [
    ...(await read('sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => m[1]);
  assert.deepEqual(urls, [
    site + '/',
    ...sections.map((path) => site + path),
    ...projects.map((p) => site + '/projects/' + p.slug),
  ]);
  assert.equal(new Set(urls).size, urls.length);
});

for (const project of projects) {
  test(project.slug, async () => {
    const path = '/projects/' + project.slug;
    assert.match(project.slug, /^[a-z0-9-]+$/);
    assert.ok(home.includes(`href="${path}"`));
    const html = await read(path.slice(1) + '/index.html');
    verify(html, site + path);
    assert.ok(html.includes(`<h1>${project.title}</h1>`));
    await access('dist' + project.image);
    const schema = JSON.parse(
      html.match(/<script [^>]*data-seo-jsonld[^>]*>(.*?)<\/script>/)[1],
    );
    const id = schema.find((item) => item['@type'] === 'WebPage').breadcrumb[
      '@id'
    ];
    assert.equal(id, site + path + '#breadcrumb');
    assert.equal(
      schema.find((item) => item['@type'] === 'BreadcrumbList')['@id'],
      id,
    );
  });
}

test('custom error page stays out of search', async () => {
  const html = await read('404.html');
  verify(html, site + '/404');
  assert.match(html, /name="robots" content="noindex/);
  assert.doesNotMatch(html, /data-seo-jsonld/);
});

test('every portfolio page has substantive sections and a distinct social preview', async () => {
  const titles = new Set(),
    descriptions = new Set(),
    images = new Set();
  for (const route of [
    '',
    ...sections,
    ...projects.map((p) => '/projects/' + p.slug),
  ]) {
    const html = route ? await read(route.slice(1) + '/index.html') : home;
    const count = html.match(/<section\b/g)?.length;
    assert.ok(count >= 5 && count <= 6, route + ' section count: ' + count);
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.ok(description.length >= 100 && description.length <= 170);
    assert.ok(html.includes('name="twitter:image" content="' + image + '"'));
    assert.ok(html.includes('property="og:title" content="' + title + '"'));
    assert.ok(
      html.includes('property="og:description" content="' + description + '"'),
    );
    assert.equal(new URL(image).origin, site);
    await access('dist' + new URL(image).pathname);
    assert.ok(
      !titles.has(title) &&
        !descriptions.has(description) &&
        !images.has(image),
    );
    titles.add(title);
    descriptions.add(description);
    images.add(image);
  }
});

test('CV and public profiles are reachable without a private edit URL', async () => {
  const contact = await read('contact/index.html');
  const schema = JSON.parse(
    contact.match(/<script [^>]*data-seo-jsonld[^>]*>(.*?)<\/script>/)[1],
  );
  const profiles = schema.find((e) => e['@type'] === 'Person').sameAs;
  assert.equal(new Set(profiles).size, 9);
  for (const url of profiles) assert.ok(contact.includes('href="' + url + '"'));
  assert.doesNotMatch(contact, /users\/edit/);
  assert.match(home, /href="\/Sabir%20Resume.pdf"/);
  await access('dist/Sabir Resume.pdf');
});
