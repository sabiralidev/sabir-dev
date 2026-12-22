# Sabir Ali — Portfolio

[Portfolio](https://sabiralidev.com) · [GitHub](https://github.com/sabiralidev) · [LinkedIn](https://www.linkedin.com/in/sabiralidev/)

## Development

Use Node.js 24. Install with `npm ci`, run `npm run dev` locally and use `npm run check` for lint, contact tests, TypeScript, production builds and generated page tests. GitHub Actions runs the same checks on pull requests and pushes to main. No SMTP credentials are required for tests.

## Pages

Home, Work, About, Experience, Contact and individual project pages use React Router. The build renders the full content and metadata for each URL with React on the server at build time. Vercel serves `dist` and the separate `api/contact.ts` function. Keep the actual 404 response for unknown URLs. The client maps old homepage fragments such as `/#projects` to the corresponding page.

- Edit the profile in `src/config/profile.ts`, career and repository entries in `data.ts`, and case studies in `projects.json`. The slugs are public URLs.
- Update page descriptions and schema in `src/routes.ts`. The build generates the sitemap and social preview in `dist`.
- The experience page supports printing and saving a résumé as PDF. Verify dates and contact details before sharing. The public PDF is the direct CV download. Keep its name and public contact line in sync with the profile.
- The homepage uses two original AI-generated WebP assets, a CSS 3D star field and scroll and pointer parallax. Pause is available in the lower right. Home and About load a projected 3D trefoil separately. Its tilt follows scroll position and you can rotate it by dragging or using the arrow keys. It caps the drawing resolution and pauses outside the viewport. Check pause, drag and reduced motion at phone and desktop widths. Browser and GPU performance vary.
- Test direct page loads, internal navigation, keyboard focus, print layout and mobile menu dismissal. Use a mocked endpoint for submission tests.

## Contact

Copy the settings in `.env.example` into a local environment file and configure SMTP on the server. Never expose credentials as VITE variables. Vite development uses a local handler. Static preview has no mail delivery.

The API accepts JSON up to 16 KiB and silently discards filled website traps. It permits three validated delivery attempts per IP per ten minutes. HTTP 429 includes Retry-After in seconds. It uses the Vercel forwarding header on Vercel and the socket address elsewhere. Shared networks can share a quota. Up to 4,096 addresses are held per instance. Cold starts clear counters and separate instances have separate quotas. Use shared storage or an edge rule for a site-wide limit.
