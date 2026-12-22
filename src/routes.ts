import { PROJECTS } from '../data';
import { PROFILE, VERIFIED_SAME_AS, SITE_URL } from './config/profile';

export const sections = [
  [
    '/',
    'Home',
    'Sabir Ali, a full-stack engineer and co-founder of BrandUpCrew based in Chakwal, Pakistan. Explore my web and mobile projects.',
  ],
  [
    '/work',
    'Work',
    'Explore Sabir Ali’s web and mobile projects with React, Node.js and MongoDB. Read case studies, view live demos and browse the source code.',
    'Web & Mobile Development Projects | Sabir Ali',
  ],
  [
    '/about',
    'About',
    'Meet Sabir Ali, a full-stack engineer in Chakwal, Pakistan. Learn how he designs React interfaces, connects APIs and approaches payment workflows.',
    'About Sabir Ali | Full-Stack Engineer in Pakistan',
  ],
  [
    '/experience',
    'Experience',
    'Review Sabir Ali’s engineering roles at NACTA / NIFTAC, Project Starlit M3 and Evoxty, along with his technical skills, education and downloadable CV.',
    'Engineering Experience & CV | Sabir Ali',
  ],
  [
    '/contact',
    'Contact',
    'Contact Sabir Ali about a web or mobile app, a freelance project or an engineering role. Send a brief by email or connect on LinkedIn and Upwork.',
    'Contact Sabir Ali | Web & Mobile Development',
  ],
];

export const paths = [
  ...sections.map(([path]) => path),
  ...PROJECTS.map((p) => '/projects/' + p.slug),
];

export function metadata(path: string) {
  const section = sections.find(([url]) => url === path);
  const project = PROJECTS.find((p) => path === '/projects/' + p.slug);
  const noindex = !section && !project;
  const home = path === '/';
  const canonical = SITE_URL + (noindex ? '/404' : path);
  const title = home
    ? 'Sabir Ali | Full-Stack Engineer & Product Builder'
    : project
      ? project.title + ' · ' + project.category + ' case study | Sabir Ali'
      : (section?.[3] ?? '404 | Sabir Ali');
  const image =
    SITE_URL + (home || noindex ? '/og-image.png' : '/og' + path + '.png');
  const description =
    project?.description ?? section?.[2] ?? 'This page could not be found.';
  const type = home ? 'profile' : project ? 'article' : 'website';
  const person = {
    '@type': 'Person',
    '@id': SITE_URL + '/#person',
    name: PROFILE.name,
    alternateName: PROFILE.alternateName,
    jobTitle: PROFILE.jobTitle,
    url: SITE_URL + '/',
    image: PROFILE.image,
    sameAs: [...VERIFIED_SAME_AS],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chakwal',
      addressCountry: 'PK',
    },
  };
  const jsonLd = noindex
    ? []
    : [
        person,
        {
          '@type': 'WebSite',
          '@id': SITE_URL + '/#website',
          url: SITE_URL + '/',
          name: 'Sabir Ali',
          publisher: { '@id': person['@id'] },
        },
        {
          '@type':
            home || path === '/about'
              ? 'ProfilePage'
              : path === '/contact'
                ? 'ContactPage'
                : path === '/work'
                  ? 'CollectionPage'
                  : 'WebPage',
          '@id': canonical + '#page',
          name: title,
          description,
          url: canonical,
          isPartOf: { '@id': SITE_URL + '/#website' },
          mainEntity:
            path === '/work'
              ? {
                  '@type': 'ItemList',
                  itemListElement: PROJECTS.map((p, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: p.title,
                    url: SITE_URL + '/projects/' + p.slug,
                  })),
                }
              : { '@id': project ? canonical + '#project' : person['@id'] },
          ...(project && { breadcrumb: { '@id': canonical + '#breadcrumb' } }),
        },
        ...(project
          ? [
              {
                '@type': 'CreativeWork',
                '@id': canonical + '#project',
                name: project.title,
                description,
                url: canonical,
                image: SITE_URL + project.image,
                author: { '@id': person['@id'] },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': canonical + '#breadcrumb',
                itemListElement: [
                  ['Home', '/'],
                  ['Work', '/work'],
                  [project.title, path],
                ].map(([name, url], i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name,
                  item: SITE_URL + url,
                })),
              },
            ]
          : []),
      ].map((item) => ({ '@context': 'https://schema.org', ...item }));
  return {
    title,
    description,
    canonical,
    image,
    type,
    noindex,
    jsonLd,
  } as const;
}
