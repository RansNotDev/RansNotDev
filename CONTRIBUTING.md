# Working on the portfolio

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Vite serves the React frontend. Run `npm run build` to generate `dist/` and `npm run preview` to inspect the production bundle.

Vite serves the chat and contact API routes locally. For live chat, configure a server-side provider such as `GEMINI_API_KEY`. Without one, chat can still answer common questions from the portfolio. Contact uses `RESEND_API_KEY` with optional `CONTACT_FROM` and `CONTACT_TO`. Keep credentials out of Git and client-side Vite variables.

Run `node --test scripts/chat.test.js` to check the assistant.

## Editing the site

- The root `README.md` is the GitHub profile. The cover illustration in `public/cavite.svg` appears on both the profile and the site.
- Update the introduction in `src/components/Hero.jsx` and social profiles in `src/data/socials.js`.
- Edit project descriptions in `src/data/projects.js`. The portfolio and assistant share these entries.
- Update career entries in `src/components/AboutSection.jsx` and credentials in `src/components/Certifications.jsx`.
- Keep the assistant's answers consistent with the site by updating `src/data/portfolioKnowledge.js`.

Vercel serves the Vite build and the functions in `api/`. Routing and security headers live in `vercel.json`. When changing domains, update the canonical and social URLs in `index.html`, the sitemap, robots.txt and the provider referrer in `api/chat.js`.
