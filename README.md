# AI Foundations

An offline-first, frontend-only beginner course for entry-level AI evaluation and human–AI interaction work. The fixed path contains 11 modules, 55 short lessons, module capstones and exams, a separate offline course capstone, and a final course exam.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Open `http://127.0.0.1:4173`. See `WINDOWS.md` for detailed Windows PowerShell instructions.

## Verification

```sh
npm test
npm run test:coverage
npm run lint
npm run build
npx playwright install chromium
npm run test:browser
npm audit --omit=dev
```

The Playwright configuration uses the sandbox Chromium at `/usr/lib/chromium/chromium` when that file exists; otherwise it uses the browser installed by Playwright.

## Learning design

Every module retains its own four stages: Introduction to Fundamentals; Core Methodologies; Advanced Techniques; Final Project & Assessment. Every lesson presents the required ten sections in order, official sources, freshness notes, Verify items, key terms, and recall cards. Module and course assessments use an 80% pass mark.

Stage 3 and Stage 4 wrong answers resolve the selected option’s exact lesson targets and queue those lessons and their recall cards. Review intervals are 1, 3, 7, 14, and 30 days; forgotten cards return to the one-day step. Every formative quick-check question has an in-place Try again control.

## Data and privacy

- No accounts, login, ads, analytics, backend, paid services, API keys, secrets, or automatic AI requests.
- Ask Grok and Ask Kimi only copy the current lesson, question, and selected answer. The learner chooses whether to paste the packet elsewhere.
- Progress is stored in localStorage under `ai-foundations-progress-v2`. Version 1 Module 1 data and backups are migrated without discarding lesson or assessment history.
- JSON export uses backup schema 2; schema 1 backups are accepted through migration. Invalid backups are rejected before progress is replaced.
- Progress does not synchronize across browsers or devices. Clearing browser data can erase it.

## Offline behavior

The Vite PWA plugin generates a service worker and precaches the application. After a successful first load and service-worker installation, lessons, assessments, glossary, review, and the labeled course-capstone simulation work offline. External source links require internet.

## Source layout

- `src/data/` — lesson and assessment content plus content-integrity tests
- `src/components/` — course, module, lesson, assessment, review, glossary, and backup views
- `src/lib/` — scoring, scheduling, persistence/migration, and clipboard helpers
- `src/hooks/` — automatic local progress persistence
- `tests/` — real-browser, accessibility, offline, mobile, clipboard, and persistence checks
- `public/` — local icons and install assets

All fonts are bundled locally. No runtime content delivery network is used.
