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
    'Explore selected projects by Sabir Ali across commerce, workforce software, finance and AI.',
  ],
  [
    '/about',
    'About',
    'Meet Sabir Ali and explore the tools and techniques behind his web and mobile products.',
  ],
  [
    '/experience',
    'Experience',
    'Engineering experience, education and certifications of Sabir Ali, from Evoxty to NACTA and NIFTAC.',
  ],
  [
    '/contact',
    'Contact',
    'Contact Sabir Ali about full-stack engineering, web applications, mobile products and collaborations.',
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
    : (project?.title ?? section?.[1] ?? '404') + ' | Sabir Ali';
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
    address: { '@type': 'PostalAddress', addressCountry: 'PK' },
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
          '@type': home ? 'ProfilePage' : 'WebPage',
          '@id': canonical + '#page',
          name: title,
          description,
          url: canonical,
          isPartOf: { '@id': SITE_URL + '/#website' },
          mainEntity: {
            '@id': project ? canonical + '#project' : person['@id'],
          },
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
  return { title, description, canonical, type, noindex, jsonLd } as const;
}
