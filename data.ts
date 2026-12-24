import projects from './projects.json';
import type { Project } from './types';

export const PROJECTS: Project[] = projects;

export const repositories = [
  [
    'StaffPilot',
    'Attendance, assignments and project tracking for teams with different access levels.',
    'React · Express · MongoDB',
  ],
  [
    'metricores',
    'Calculators that show the assumptions and formulas behind each result.',
    'Financial planning',
  ],
  [
    'E-Commerce-App',
    'A mobile shop with product variants, account recovery and order management.',
    'Expo · React Native',
  ],
  [
    'Economic-Club-Karachi',
    'A responsive website for Economic Club Karachi.',
    'Next.js · TypeScript',
  ],
  [
    'Face-Emotions',
    'An experiment in classifying facial expressions and speech using machine learning.',
    'Flask · OpenCV · Keras',
  ],
];

export const roles = [
  [
    'Nov 2026 to Present',
    'BrandUpCrew',
    'Co-Founder',
    'Punjab, Pakistan · On-site · Self-employed',
    'I founded BrandUpCrew in November 2026 and moved into the Co-Founder role that same month. I lead business development, manage client relationships and oversee the delivery of web applications and custom software.',
  ],
  [
    'Jan 2026 to Aug 2026',
    'NACTA',
    'Full Stack Engineer',
    'Islamabad, Pakistan · On-site · Full-time',
    'I built and maintained monitoring dashboards and reporting tools for Pakistan’s National Counter Terrorism Authority (NACTA). I developed React interfaces, Node.js services and the database queries behind each report.',
  ],
  [
    'Oct 2025 to Jan 2026',
    'Project Starlit',
    'Full Stack Engineer',
    'Remote · Full-time',
    'I connected Google Gemini to a web application and integrated Stripe payments with a credit system. I worked on the APIs that track how people use those credits.',
  ],
  [
    'Jul 2024 to Sep 2025',
    'Evoxty Marketing Agency',
    'Full-stack web developer',
    'Chakwal',
    'I worked on wallet transfers, referral programs and scheduled payouts. I built REST endpoints and the interfaces customers used to follow their transactions.',
  ],
];

export const tools = [
  [
    'Interfaces',
    'React, Next.js, React Native, TypeScript, Redux Toolkit, Tailwind CSS',
  ],
  ['Backend', 'Node.js, Express, REST APIs, JWT, OAuth, webhooks'],
  ['Data', 'MongoDB, PostgreSQL, Firebase, Supabase, Neon'],
  ['Integrations', 'Stripe, Google Gemini, Cloudinary, GitHub Actions, Vercel'],
];

export const articles = [
  ['Mindset is everything.', 'mindset-is-everything-4lh8'],
  [
    'Overthinking Is a Maze',
    'overthinking-is-a-maze-not-every-problem-needs-another-solution-4nl1',
  ],
];

export const services = [
  [
    'Web applications',
    'Storefronts and dashboards in React and Next.js, with separate views for customers and administrators.',
  ],
  [
    'Mobile products',
    'React Native apps with account recovery, product selection and order tracking.',
  ],
  [
    'APIs & integrations',
    'Node.js services that connect databases to Stripe payments, Gemini workflows and scheduled jobs.',
  ],
];

export const education = [
  ['Sep 2021', 'ICS · Computer Science', 'Superior College, Chakwal'],
  [
    '2019 to 2021',
    'Matriculation · Computer Science',
    'Jinnah Public High School, Chakwal',
  ],
];

export const certificates = [
  ['2024', 'MERN Stack Development', 'NexusBerry Training & Solutions'],
  ['2023', 'Full Stack Web Development', 'Ehunar'],
];
