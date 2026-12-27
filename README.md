# SK — Kiruthikkumar S Portfolio

Personal multi-page portfolio built with React, TypeScript, Vite, Tailwind CSS, React Router, and Framer Motion.

## Deploy to Render (Static Site)

This site is 100% static and requires **no environment variables**.

### Option 1: One-click Blueprint (recommended)
1. Push this repository to GitHub.
2. In Render, click **New + → Blueprint** and select the repository.
3. Render automatically detects `render.yaml`, builds with Node 22 (`npm install && npm run build`), publishes `dist`, and configures SPA rewrites (`/* → /index.html`).

### Option 2: Manual Static Site
1. Push this repository to GitHub.
2. In Render, click **New + → Static Site**.
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Under **Redirects/Rewrites**, add a rule:
   - **Source:** `/*`
   - **Destination:** `/index.html`
   - **Action:** `Rewrite`

## Updating Content
All portfolio content lives in modular TypeScript files under `src/data/`:
- `profileData.ts`
- `experienceData.ts`
- `achievementsData.ts`
- `projectsData.ts`
- `skillsData.ts`
- `certificationsData.ts`
- `careerData.ts`
