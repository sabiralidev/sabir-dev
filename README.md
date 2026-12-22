<div align="center">

# Sabir Ali | Full-Stack Engineer

### Full-Stack Engineer building scalable web architectures.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
![Live demo](https://img.shields.io/badge/Live_Demo-sabir--dev.vercel.app-111)

</div>


## 👋 About Me

I design systems that prioritize **data integrity, maintainability, and scalable architecture**.

As a Full-Stack Engineer, I work across MERN stack platforms, backend APIs, databases, responsive interfaces and AI-integrated workflows.

**Location:** Pakistan

| Area | Skills |
| --- | --- |
| Frontend | React, TypeScript, Next.js, Tailwind CSS, Redux Toolkit |
| Backend | Node.js, Express.js, REST APIs |
| Data and services | MongoDB, PostgreSQL, Firebase, Supabase, Neon |
| Tools and practices | Git, GitHub, CI/CD, authentication, Google Gemini |

### 📬 Connect With Me

- ✉️ **Email:** [sabirsheik12787@gmail.com](mailto:sabirsheik12787@gmail.com)
- 💼 **LinkedIn:** [linkedin.com/in/sabiralidev](https://www.linkedin.com/in/sabiralidev/)
- 💻 **GitHub:** [github.com/sabiralidev](https://github.com/sabiralidev)
- ✍️ **DEV:** [dev.to/sabiralidev](https://dev.to/sabiralidev)
- 🌐 **Portfolio:** [sabiralidev.com](https://sabiralidev.com)

---

## 💻 About This Project & How It Was Built

This personal portfolio presents my engineering profile, skills, approach, experience, and selected projects in one place. It helps visitors explore my work and get in touch through a responsive, animated single-page experience.

### ✨ Main Features

- 📱 Responsive layouts for mobile, tablet, and desktop.
- 🧭 Section navigation, active-section indicators, and reading progress.
- 🎞️ Scroll-based animations and smooth scrolling.
- 🌌 A 3D hero scene with an ambient animated background.
- 🧩 Hero, About, Skills, Approach, Projects, Experience, and Contact sections.
- 📩 A contact form with browser-side validation and server-side Gmail SMTP delivery.
- ♿ Reduced-motion support and a visual fallback when WebGL is unavailable.
- 📄 A downloadable résumé and links to selected projects.

### 🏗️ How This Project Was Built

1. **Planned the experience.** I designed the portfolio around a clear goal: help visitors understand my engineering focus, explore my work, and find a way to contact me. The site uses a dark, monochrome visual style.
2. **Set up the application.** Vite builds and serves the React application. `src/main.tsx` mounts it, while `src/App.tsx` brings together the shared navigation and page sections. Portfolio content and its TypeScript types are kept in `data.ts` and `types.ts`.
3. **Created the page sections.** Each section is a focused React component, with reusable interface elements and navigation grouped in `src/components/Common/`.
4. **Styled the site for different screens.** Tailwind CSS utilities and global styles define the typography, spacing, colors, and responsive layouts, adapting the page for phones, tablets, and desktop screens.
5. **Added motion and interaction.** GSAP and ScrollTrigger animate content as visitors scroll, and Lenis provides smooth scrolling. The homepage loads its canvas background during idle time when motion is enabled. The contact form validates fields in the browser and sends messages through a Vercel API function using Nodemailer. Gmail SMTP credentials stay on the server. Reduced-motion preferences are respected.
6. **Built and deployed the site.** Run `npm run build` to type-check the project and create the frontend in `dist/`. Deploy to Vercel with the environment variables below configured in the project settings; the `/api/contact` serverless function handles contact-form submissions.

### Contact form email setup

Configure these environment variables for the Vercel deployment and in `.env.local` for local development. The Vite development server exposes the same `/api/contact` handler locally.

```text
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-gmail-address
SMTP_PASS=your-google-app-password
CONTACT_EMAIL_TO=recipient-address
```

Use a Google App Password for `SMTP_PASS` with 2-Step Verification enabled. Do not expose these values in `VITE_` variables or commit them to the repository. `.env.example` lists the variable names.

```text
.
├── index.html
├── data.ts                  # Portfolio content
├── types.ts                 # Shared TypeScript types
├── public/                  # Portrait, résumé, project images, and favicon
└── src/
    ├── main.tsx             # React entry point
    ├── App.tsx              # Page composition and shared scroll behavior
    ├── index.css            # Global styles and Tailwind directives
    ├── hooks/               # Shared React hooks
    └── components/
        ├── Common/          # Navigation and reusable interface elements
        ├── HeroSection/
        ├── AboutSection/
        ├── SkillsSection/
        ├── ApproachSection/
        ├── ProjectsSection/
        ├── ExperienceSection/
        ├── ContactSection/
        └── Footer/
```

## Portfolio verification

Use Node.js 24, install with `npm ci`, and run `npm run check`. This runs ESLint, mocked contact tests, the TypeScript and Vite production build, and generated route checks. No SMTP credentials are needed. Use `projects.json` for project details, slugs, and image dimensions. The build generates the sitemap, page metadata, static fallback content and 404 page in `dist`. Keep the host’s real 404 response for missing paths.

For a browser smoke test, open both project URLs directly, follow the Projects link back, and open `/#contact` with reduced motion enabled. Confirm keyboard access without waiting for an intro, no canvas request under reduced motion, and no homepage animation bundles on direct project loads. Test form feedback with a mocked endpoint to avoid sending mail.

### Contact protection

The endpoint accepts JSON up to 16 KiB, discards filled website traps and permits three validated delivery attempts per IP per ten minutes. A 429 includes Retry-After in seconds. The server uses the Vercel forwarding header on Vercel and the socket address elsewhere. Shared networks can share a quota. Up to 4,096 active addresses are held in memory per instance, with new addresses throttled at capacity. Cold starts clear counters and separate instances have separate quotas. For a site-wide limit, configure a shared store or an edge rate rule for POST /api/contact. No external service or secret was added.
