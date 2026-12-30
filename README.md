# cS4Ai

An offline-first PWA course on computer science fundamentals for entry-level AI evaluation and human–AI interaction work.

## Why I built it

I am moving from service advising, operations, and freight into AI evaluation and human–AI interaction. I built cS4Ai so I could learn the computer-science basics that evaluation work actually uses, in a course I could run and review myself.

## What it does

- Teaches a fixed path of 11 modules and 55 short lessons, from hardware through cloud and AI services.
- Gives each module four stages, then a module capstone and a module exam.
- Ends with a separate offline course capstone (a labeled simulation) and a final course exam.
- Scores assessments automatically with an 80% pass mark and keeps attempt history.
- Queues review lessons and recall cards from wrong answers, with review intervals of 1, 3, 7, 14, and 30 days.
- Lets learners retry formative quick-check questions in place.
- Includes a searchable glossary, a review queue, and JSON backup/restore of local progress.
- Stores progress in the browser. There are no accounts, ads, analytics, backend, or automatic AI requests.
- Copies the current lesson, question, and selected answer with **Ask Grok** and **Ask Kimi**. Those buttons do not contact Grok or Kimi.
- Works offline after a successful first load and service-worker install. External source links still need internet.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Open `http://127.0.0.1:4173`. See [WINDOWS.md](WINDOWS.md) for Windows PowerShell instructions.

For local development with Vite:

```sh
npm ci
npm run dev
```

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS and shadcn/ui components (MIT)
- vite-plugin-pwa for the offline service worker
- Vitest for unit and content-integrity tests
- Playwright for Chromium browser tests
- Fonts bundled locally: Figtree, Outfit, and Plus Jakarta Sans

## Project status

Working learning project. The course runs locally as a static PWA. There is no hosted demo in this repository.

## Verification

From the project root:

```sh
npm test
npm run test:coverage
npm run lint
npm run build
npx playwright install chromium
npm run test:browser
npm audit --omit=dev
```

On this pass, `npm test` reported 5 files and 460/460 tests passed. Coverage reported 5 files and 460/460 tests passed; V8 coverage for `src/lib` was 70.07% statements, 79.66% branches, 66.66% functions, and 69.29% lines. `npm run lint` passed. `npm run build` completed TypeScript and the Vite production build (1,747 modules transformed; PWA precache 51 entries, 1,760.44 KiB). `npm run test:browser` reported 25/25 Chromium tests passed. `npm audit --omit=dev` reported 0 production vulnerabilities.

## How it was built

Built by NJ Anderson with Kimi (Moonshot AI) and Alpha1, an AI agent on the Grok Bot platform. NJ scoped, directed, tested, and reviewed the work.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

The repository also includes shadcn/ui components in `src/components/ui/`, which are MIT-licensed. Bundled fonts come from the Fontsource packages for Figtree, Outfit, and Plus Jakarta Sans.
