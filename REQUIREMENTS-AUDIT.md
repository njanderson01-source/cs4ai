# AI Foundations — Requirements Audit

Audit date: 29 October 2026  
Scope: complete shipped source in `AI-Foundations-Source.zip` and the production build used by the preview.

## Release conclusion

**Pass — no known release-blocking requirement gaps.** The immediate formative **Try again** fix is present throughout the shared lesson component, and Modules 2–11 plus both course-level assessments are integrated.

Module 1 was approved by the user. The user then authorized the Try again fix and continuation through Modules 2–11. Internal drafting and review results are engineering evidence only; they are not represented as additional user approval.

## Course inventory

| Item | Required | Shipped and verified |
|---|---:|---:|
| Modules | 11 | 11 |
| Lessons | 55 | 55 |
| Module-level stages per module | 4 | 4 |
| Formative quick checks | 165 | 165 |
| Module-capstone questions | 55 | 55 |
| Module-exam questions | 110 | 110 |
| Course-capstone tasks | 11 | 11 |
| Final-exam questions | 22 | 22 |
| Total scored questions | 363 | 363 |
| Recall cards | 264 | 264 |
| Total learning time | 1,013 minutes | 1,013 minutes / 16 hours 53 minutes |
| Assessments, including course assessments | 24 | 24 |

## Curriculum and lesson contract

| Requirement | Result | Evidence |
|---|---|---|
| Fixed bottom-up curriculum in the approved Module 1–11 order | Pass | Course registry and order tests |
| Four stages retained inside every module; no course-level Stage 1–4 grouping | Pass | Module registry, course home, and structure tests |
| One Stage 1 lesson, three Stage 2 lessons, one Stage 3 case study per module | Pass | 55 lesson metadata checks |
| Five-question module capstone and ten-question module exam | Pass | All 22 module assessments checked |
| Separate 11-task course capstone and 22-question final exam | Pass | One task and two exam questions per module respectively |
| Brief relevant history inside every first lesson; no standalone history lesson | Pass | First-lesson history checks across all modules |
| Ten lesson sections in the exact approved order | Pass | Shared lesson renderer and browser heading checks |
| 10–15-minute lessons | Pass | Every lesson estimate checked |
| Beginner, entry-level AI evaluator/HAI relevance sentence | Pass | Required non-empty relevance metadata for every lesson |
| Worked examples, safe Try it activities, common mistakes, key terms, recall cards | Pass | Content schema and integrity suite |
| Official/source links, `Last checked: October 2026`, freshness notes, and explicit Verify items | Pass | Required metadata checks; full details in `CONTENT-REVIEW.md` |
| Exactly three four-option formative questions per lesson, with feedback for every option | Pass | 165 questions checked |
| No ambiguous assessment structure or long correct-answer-position runs | Pass | Four options and one correct index per question; maximum same-position run limited to two |

The content-integrity suite validates course totals, stable unique IDs, source metadata, assessment balance, answer structure, and module scope. The full lesson-by-lesson source and freshness record is generated from the shipped course data rather than maintained as a separate summary.

## Practice, scoring, remediation, and review

| Requirement | Result | Evidence |
|---|---|---|
| Immediate Try again on every lesson quick check | Pass | Shared formative `QuestionCard`; browser-verified in Modules 1 and 11 |
| Retry stays on the same lesson and clears only that question | Pass | Selection and feedback clear, radios re-enable, Check answer waits for a new selection |
| Assessments retain whole-assessment retakes instead of per-question retry | Pass | Assessment component and capstone/exam browser tests |
| Automated scoring with an 80% pass mark everywhere required | Pass | Unrounded ratio compared with 80%; display rounding is separate |
| Module capstone threshold | Pass | At least 4/5 |
| Module exam threshold | Pass | At least 8/10; exactly 8/10 browser test passes |
| Course capstone threshold | Pass | At least 9/11 |
| Final exam threshold | Pass | At least 18/22 |
| Saved per-assessment attempt history | Pass | Version 2 progress state and browser checks, including final exam |
| Stage 1–2 wrong answers stay formative | Pass | Current-lesson review behavior |
| Stage 3–4 and course wrong answers use exact selected-option targets | Pass | Every wrong option’s named lessons exactly match its queued target list |
| Correct assessment options queue nothing | Pass | Empty correct-option target arrays checked |
| Named lessons and all their recall cards are queued | Pass | Runtime capstone and exam tests plus pure review tests |
| No later-lesson Stage 3 targets | Pass | Course integrity checks |
| Spaced repetition at 1, 3, 7, 14, and 30 days | Pass | Pure scheduling tests and browser persistence tests |
| Forgotten cards return to the one-day step | Pass | Pure and browser tests |
| Searchable course-wide glossary | Pass | Glossary search browser/accessibility test |

## Offline, accessibility, device, and data behavior

| Requirement | Result | Evidence |
|---|---|---|
| Frontend-only application | Pass | No backend, database, account, or server API code |
| Offline PWA after successful first load/service-worker installation | Pass | Offline browser reload with network disabled |
| Complete bundled course available offline | Pass | Offline test opens Module 11, checks an answer, opens the 11-task capstone, and submits/scores the 22-question final exam |
| Course capstone is a clearly labeled simulation | Pass | Scenario and description explicitly labeled; no external resource required |
| Automatic local progress | Pass | Versioned localStorage persistence and reload tests |
| Version 1 Module 1 progress and schema 1 backups migrate | Pass | Unit and running-app migration tests |
| JSON export/import | Pass | Real downloaded schema 2 backup restored through the file input |
| Invalid imports rejected before replacement | Pass | Unit and browser tests; invalid attempt/card structures and out-of-range review steps rejected |
| Keyboard navigation, skip link, and visible focus | Pass | Keyboard browser test and styled focus states |
| Mobile layouts without page-level horizontal overflow | Pass | 375, 390, 768, 1024, and 1440-pixel browser checks |
| Reduced-motion support | Pass | Reduced-motion CSS and nonessential animation suppression |
| Accessibility scanning | Pass | Eight axe scans: home, answered lesson, scored assessment, review, glossary search, backup, module overview, and offline course capstone |
| No dead primary controls | Pass | Main course, lesson, assessment, review, glossary, backup, clipboard, retry, and navigation flows exercised in Chromium |
| Local fonts and assets | Pass | Figtree and Plus Jakarta Sans bundled; no runtime font CDN |

## Privacy and security boundaries

| Requirement | Result | Evidence |
|---|---|---|
| No accounts or login | Pass | Educational account content only; no app authentication flow |
| No ads or analytics | Pass | No advertising, analytics, or telemetry integration found |
| No paid services | Pass | No service integration, checkout, credential, or billing code |
| No API keys or secrets in the app | Pass | No real credentials found; training placeholders are explicitly simulated |
| No automatic AI requests | Pass | No AI SDK, endpoint call, or background request path |
| Ask Grok and Ask Kimi copy only the current lesson, question, and selected answer | Pass | Clipboard packet builder and no-network browser test |
| Learner controls any external paste | Pass | Copy confirmation and manual-textarea fallback; no automatic service contact |

See `CODE-SECURITY-REVIEW.md` for the detailed review and residual dependency notices.

## Exact final verification commands and results

Run from the extracted project folder. The release checks were run sequentially; the production build was completed before the final browser run.

```sh
npm test
```

Result: **5 test files passed; 460/460 tests passed.** This includes 215 complete-course integrity tests, 223 Module 1 tests, 10 review tests, 6 progress tests, and 6 scoring tests.

```sh
npm run test:coverage
```

Result: **5 files and 460/460 tests passed.** V8 coverage for the tested `src/lib` scope:

- Statements: **70.07%**
- Branches: **79.66%**
- Functions: **66.66%**
- Lines: **69.29%**
- `scoring.ts`: **100% statements and functions**
- `progress.ts`: **93.10% statements, 100% functions, 97.82% lines**

Coverage is not presented as whole-application coverage: interactive components are primarily covered by the separate real-browser suite, and clipboard fallback behavior is browser-tested rather than unit-covered.

```sh
npm run lint
```

Result: **pass, no lint errors.**

```sh
npm run build
```

Result: **pass.** TypeScript and Vite production build completed; 1,743 modules transformed. PWA output includes `dist/sw.js`, `dist/workbox-9c191d2f.js`, the manifest, registration script, local fonts/icons, and **45 precached entries totaling 1,677.62 KiB**. Vite reports a non-failing large-chunk warning for the bundled course application.

```sh
npm run test:browser
```

Result: **25/25 Chromium tests passed.** The count includes eight axe scans, clipboard/no-network behavior, JSON backup/restore, capstone and exam scoring, exact remediation, Module 1 and Module 11 Try again behavior, responsive layouts, keyboard access, full offline behavior, persistence/migration, and runtime console/network checks.

```sh
npm audit --omit=dev
```

Result: **0 production vulnerabilities.**

```sh
npm audit
```

Result: **4 low-severity development/build-tool vulnerabilities** through `vite-plugin-pwa` → `workbox-build` → `@rollup/plugin-node-resolve` → `deepmerge`. The suggested forced fix would downgrade `vite-plugin-pwa` to a breaking old version, so it was not applied. Production dependencies remain at zero reported vulnerabilities.

## Content review and corrections recorded

- Separate reviewer reports covered Modules 2–9; the final integrator reviewed the corrections, Modules 10–11, and both course-level assessments against the shipped data.
- Corrections included exact option-target wording, Windows 11 ZIP click paths, PowerShell `Get-Command` miss behavior, command-listing Mode wording, answer-position runs, JSON Lines encoding/separator details, and authenticator-app installation wording.
- Final assessment review corrected the course-capstone command-line diagnosis so a “not recognized” error triggers name/location checks rather than an unsupported wrong-folder-only conclusion.
- Final security-content review narrowed the keyless-authentication answer to removal of the team’s long-lived stored API key, avoiding an absolute claim that no credentials exist anywhere.
- Final code review bounded imported review-card steps to the valid 0–5 range and added rejection tests.

The detailed per-lesson source record is in `CONTENT-REVIEW.md`. Remaining constraints are listed honestly in `KNOWN-LIMITATIONS.md`.
