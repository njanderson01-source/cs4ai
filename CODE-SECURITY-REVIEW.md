# AI Foundations — Code and Security Review

Review date: 29 October 2026  
Review target: shipped React/TypeScript source, production configuration, generated PWA output, persistence/backup paths, clipboard integration, and real-browser behavior.

## Verdict

**Pass — no known release-blocking code, privacy, or security defect remains in the reviewed application.** The app is frontend-only and does not require credentials or a backend. Residual operational and dependency limitations are listed below and in `KNOWN-LIMITATIONS.md`.

This is an engineering review, not a penetration-test certification and not a statement of user approval.

## Architecture and trust boundaries

- The application runs in the learner’s browser. There is no application server, database, account system, advertising SDK, analytics SDK, payment integration, or AI-provider SDK.
- Course text and assessments are bundled at build time. The service worker precaches the built application for offline use.
- Progress is stored in browser localStorage under `ai-foundations-progress-v2`; the legacy Module 1 key is read for migration.
- JSON export creates a local Blob download. JSON import reads a learner-selected local file and validates it before calling the progress-replacement function.
- Official-source URLs are rendered as learner-initiated links with `target="_blank"` and `rel="noreferrer"`; they are not background API calls.
- External internet access is needed for dependency installation and source links, not for normal course operation after offline installation.

## Required privacy controls

| Control | Finding |
|---|---|
| Accounts/login | None implemented. Module 9 teaches account hygiene as subject matter only. |
| Ads/analytics/telemetry | No integration or event-beacon path found. |
| Paid services | None integrated or required. |
| API keys/secrets | No real API key, password, token, or secret configuration found. Simulated training placeholders are labeled and nonfunctional. |
| Automatic AI contact | None. Ask Grok and Ask Kimi do not open, fetch, or contact either service. |
| Clipboard packets | Include the current lesson, current question/options, and the learner’s selected answer. Copy occurs only after a button press and an answer selection. |
| Clipboard fallback | Uses a local copy fallback, then exposes a read-only manual-copy textarea if automatic copying fails. |
| Progress confidentiality | Stays in the current browser unless the learner exports it. The backup contains learning history, not app credentials. |

The Ask-button browser test monitors requests while copying and confirms that nothing is sent automatically.

## Network and injection review

- Active application code contains no API client, Axios, WebSocket, EventSource, `sendBeacon`, or automatic remote-content request path.
- The only application service-worker registration and local asset requests support the PWA. The final cold-load/navigation browser test recorded 11 local requests and no console errors, page errors, or failed local responses.
- Lesson, assessment, glossary, review, and backup values are rendered as React text. No learner-controlled value is passed to an active `dangerouslySetInnerHTML` path.
- An unused shared UI chart file contains a theme-style helper using `dangerouslySetInnerHTML`; it is not imported into the rendered application flow and receives no learner-controlled data.
- External source links use `noreferrer`, preventing opener access and suppressing referrer transmission on that navigation.
- No dynamic code execution (`eval`, `new Function`, or document-written markup) is used in the active app.

## Persistence and backup validation

The backup parser checks:

1. Valid JSON and a top-level object.
2. `app: "ai-foundations"`.
3. Backup schema version 1 or 2 and an export timestamp string.
4. A valid legacy or version 2 progress payload.
5. String arrays for completed lessons and lesson-review queues.
6. Finite quiz/attempt scores bounded to 0–100, boolean pass states, and attempt arrays.
7. Review-card object shape, integer review steps, and nullable/string due values.
8. Review steps bounded to **0–5**, matching the five review intervals plus the completed sequence state.

Invalid files throw before `onImport` is called. The browser test confirms that a bad file does not clobber existing progress. The final review added out-of-range review-step rejection to prevent malformed backups from causing later scheduling errors.

Version 1 local progress and schema 1 backups migrate capstone/exam history into the version 2 per-assessment attempt map. Valid version 2 backups round-trip without losing completed lessons, attempt history, review cards, or queue state.

### Residual local-data boundaries

- Validation checks structure and safety-relevant bounds, not whether every stored ID belongs to the course. Unknown IDs in a manually edited backup can produce unused or unlabeled history entries; they do not create code execution.
- Very large manually selected files or an unusually large accumulated attempt history can consume browser memory/storage. Storage-write failure is surfaced with a saving warning and a backup route.
- Device clock changes affect local review dates. No trusted server clock exists by design.

## Offline/PWA review

- `vite-plugin-pwa` uses GenerateSW with `clientsClaim` and `skipWaiting`.
- The build emits the manifest, registration script, service worker, Workbox runtime, local icons, fonts, course code, and content.
- Final output: **45 precached entries, 1,677.62 KiB**.
- Offline testing disables the browser context’s network, reloads the application, opens early and late course content, checks a Module 11 answer, opens the labeled 11-task course-capstone simulation, and submits/scores all 22 final-exam questions.
- Offline availability still depends on a successful first load, installed service worker, the same browser/site data, and browser support. External source links are not represented as offline resources.

## UI and accessibility checks relevant to security

- Primary controls are real buttons, radios, labels, or file inputs rather than clickable decorative elements.
- Formative Try again resets only the selected question and does not fabricate an attempt or leave the page.
- Assessment submission stores actual scoring results and exact wrong-answer remediation.
- Eight axe scans passed, along with keyboard skip-link/focus behavior and responsive overflow tests.
- Primary course, lesson, assessment, review, glossary, backup, clipboard, and retry flows were exercised; no known dead primary control remains.

## Dependency audit

```sh
npm audit --omit=dev
```

**0 vulnerabilities** in production dependencies.

```sh
npm audit
```

**4 low-severity vulnerabilities** in the development/build-tool chain:

```text
vite-plugin-pwa
  workbox-build
    @rollup/plugin-node-resolve
      deepmerge
```

The advisory concerns prototype poisoning in `deepmerge`’s returned objects during build tooling. The vulnerable package is not listed as a production dependency. The suggested `npm audit fix --force` would install the breaking old `vite-plugin-pwa@0.2.1`; it was not applied. Continue monitoring for a compatible upstream fix and rerun both audits before rebuilding.

## Non-blocking build observation

Vite reports that the main minified application chunk exceeds 500 kB. The shipped chunk is about 1.25 MB before gzip because the complete offline course is bundled. This is a performance/bundling warning, not a build failure or security vulnerability. It is recorded as a known limitation for slow first connections.

## Final evidence

- 460/460 unit and content-integrity tests passed.
- 25/25 real-browser Chromium tests passed, including eight axe scans and full offline scoring behavior.
- TypeScript production build and lint passed.
- Runtime console/page/local-response checks passed.
- Production dependency audit reported zero vulnerabilities.
