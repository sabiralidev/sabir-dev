# Sabir Ali — Portfolio

[Portfolio](https://sabiralidev.com) · [GitHub](https://github.com/sabiralidev) · [LinkedIn](https://www.linkedin.com/in/sabiralidev/)

## Development

Use Node.js 24. Install with `npm ci`, run `npm run dev` locally and use `npm run check` for lint, contact tests, TypeScript, production builds and generated page tests. GitHub Actions runs the same checks on pull requests and pushes to main. No SMTP credentials are required for tests.

## Pages

Home, Work, About, Experience, Contact and individual project pages use React Router NavLink and Link in pre-rendered templates. The browser fetches internal pages and swaps the page content and metadata, with native navigation as a fallback. React generates complete HTML and metadata at build time. Only the small interaction module in `src/main.ts` runs in the browser. The Vite dev server uses the same renderer. Vercel serves `dist` and the separate `api/contact.ts` function. Keep the actual 404 response for unknown URLs. The client maps old homepage fragments such as `/#projects` to the corresponding page.

- Edit the profile in `src/config/profile.ts`, career and repository entries in `data.ts`, and case studies in `projects.json`. The slugs are public URLs.
- Update page descriptions and schema in `src/routes.ts`. The build generates the sitemap and social preview in `dist`.
- The experience page supports printing and saving a résumé as PDF. Verify dates and contact details before sharing. The public PDF is the direct CV download. Keep its name and public contact line in sync with the profile.
- The home portrait uses `public/Sabir.webp`. Its vector silhouette in `src/Hero.tsx` fits this specific photo. If replacing it, update the silhouette and regenerate the optimized WebP from the source. Project cards also use checked-in WebPs.
- Scroll-linked CSS animations in `src/index.css` run on native view timelines. Older browsers use one-time entrance effects via IntersectionObserver. Check reduced motion, page transitions and scrolling at phone and desktop widths. The route tests enforce a compressed JavaScript budget.
- Test direct page loads, internal navigation, keyboard focus, print layout and mobile menu dismissal. Use a mocked endpoint for submission tests.

## Contact

Copy the settings in `.env.example` into a local environment file and configure SMTP on the server. Never expose credentials as VITE variables. Vite development uses a local handler. Static preview has no mail delivery.

The API accepts JSON up to 16 KiB and silently discards filled website traps. It permits three validated delivery attempts per IP per ten minutes. HTTP 429 includes Retry-After in seconds. It uses the Vercel forwarding header on Vercel and the socket address elsewhere. Shared networks can share a quota. Up to 4,096 addresses are held per instance. Cold starts clear counters and separate instances have separate quotas. Use shared storage or an edge rule for a site-wide limit.
