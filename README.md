# Rany Boy Templado

Associate Software Engineer in Cavite, Philippines. I work on SAP S/4HANA data migration and build web applications with React, PHP and SQL.

[Portfolio](https://www.ranytemplado.tech/) · [LinkedIn](https://www.linkedin.com/in/ranyboy-templado) · [Get in touch](https://www.ranytemplado.tech/#contact)

## Selected work

- **SAP S/4HANA** — Map legacy records, validate imports and reconcile individual rows.
- **PhysiCapital** — Track physical assets and report on portfolio value.
- **Urban & Co.** — Coordinate property listings and viewings across clients, agents and administrators.

[Browse all six projects](https://www.ranytemplado.tech/#projects) or [read my career notes](https://www.ranytemplado.tech/#articles).

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm run dev
```

Vite serves the React frontend. Run `npm run build` to generate `dist/` and `npm run preview` to inspect the production bundle.

For the API routes, use `npx vercel dev` with server-side environment variables. Chat needs a configured provider such as `GEMINI_API_KEY`. Contact uses `RESEND_API_KEY` with optional `CONTACT_FROM` and `CONTACT_TO`. The visitor counter uses `MONGODB_URI` and optionally `MONGODB_DB`. Keep credentials out of Git and client-side Vite variables.

## Editing the site

- Update the introduction in `src/components/Hero.jsx` and social profiles in `src/data/socials.js`.
- Edit the gallery in `src/components/Projects.jsx` and place screenshots in `public/projects/`.
- Update career entries in `src/components/AboutSection.jsx` and credentials in `src/components/Certifications.jsx`.
- Keep the assistant's answers consistent with the site by updating `src/data/portfolioKnowledge.js`.

Vercel serves the Vite build and the functions in `api/`. Routing and security headers live in `vercel.json`. When changing domains, update the canonical and social URLs in `index.html`, the sitemap, robots.txt and the provider referrer in `api/chat.js`.
