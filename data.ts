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
    'Jan 2026 – Present',
    'NACTA / NIFTAC',
    'Full-stack engineering intern',
    'On site',
    'I build monitoring dashboards and reporting tools for a federal government organization. My work spans the React interface, Node.js services and the database queries behind each report.',
  ],
  [
    'Oct – Dec 2025',
    'Project Starlit M3',
    'Full-stack web developer',
    'Remote',
    'I connected Google Gemini to a web application and integrated Stripe payments with a credit system. I worked on the APIs that track how people use those credits.',
  ],
  [
    'Jul 2024 – Sep 2025',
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
