# LAMAR — Software Engineering Portfolio

A single-page personal portfolio built with React 19, TypeScript, Vite and Tailwind CSS 4.

## Run locally

**Prerequisites:** Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev server prints a local URL (default `http://localhost:5173`).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-safe production build into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | Type-check with `tsc --noEmit` |

## Deploy

The project is configured for Vercel via `vercel.json` (framework `vite`, output `dist`).
Any push to the connected Git branch triggers a new deployment.

## Structure

```
src/
  components/    Page sections, modals and small UI primitives
  data/          Content: profile, projects, skills, education, contact
  types/         Shared TypeScript types
  index.css      Tailwind theme tokens and global styles
```

All page content lives in `src/data` — edit those files to update the site.
