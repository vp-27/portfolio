# Vandan’s portfolio

A React + TypeScript portfolio inspired by Robinhood’s classic web dashboard and iOS app. The timeline is an illustrative career chronology, not investment performance.

## Develop

```sh
npm ci
npm run dev
npm run build
npm run lint
npm test
```

The chart uses native SVG and timestamps, with seeded decorative stock-style movement that stays consistent across views. Dates, labels, and card targets live in `src/data/timeline.ts`; projects, experience, education, and skills live in `src/data/portfolioData.ts`. Public profile, contact links, and resume paths live in `src/data/profile.ts`.

## Search and assistant

Typing filters published experience, projects, and skills. Multiple terms require all terms unless the query explicitly uses “or”; unknown modifiers are preserved. Submitted answers and result links use the same ranked matches. Browsing another section clears the Home search, and newer queries cancel earlier requests.

The chart, results panel, and cards share one set of ranked matches. Skill-only searches show a skill count. Profile questions keep the portfolio visible. Press Enter or select Search deeper to ask Gemini about a matched topic or a phrase through `POST /api/portfolio-assistant`. A question mark is optional. Direct résumé, contact, and project link lookups use published answers. If credentials are missing or the provider fails, the assistant falls back to published portfolio content. Model responses supply prose only. Links and navigation stay local.

Submitting starts the answer request immediately. Each matching milestone sends a 580 ms pulse with a 40 ms stagger. The dot wave then fades in over 180 ms and stays visible for at least 700 ms or until the answer arrives, whichever is later. Without matching milestones the wave starts immediately. Reduced motion uses a static indicator for at least 700 ms. Editing or clearing the query cancels both the request and the animation.

To enable live answers, set `GEMINI_API_KEY` in `.env.local` for development and in the Vercel server environment for deployment, then restart/redeploy. `GEMINI_MODEL` is optional (default: `gemini-3.5-flash-lite`); choose a model available to the provider account. The Vite dev/preview middleware and Vercel `/api` function share the same handler. Only the public site records enter its context. The browser never reads the key; do not use a `VITE_`-prefixed provider secret.

API/client tests mock the provider. Live credentials and provider access still require an end-to-end check once configured.

## Content maintenance

Keep private drafts in `src/assets/resume/`, which Git ignores. Never import those files into the app. When updating a résumé, check the site’s job titles, dates, project metrics, and milestones against the new copy. Experience cards and search use the same bullet points.

Replace the downloadable PDFs in `public/resumes/` with public-safe versions before publishing a resume update. The current links point to `Vandan_Patel_CS.pdf` and `Vandan_Patel_Finance.pdf`; omit personal phone numbers and home addresses from replacement PDFs. An APM download can be added when its public-safe PDF is ready.

No deployment is performed by local development or build commands.
