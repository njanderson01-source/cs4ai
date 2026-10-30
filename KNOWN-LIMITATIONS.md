# AI Foundations — Known Limitations

These constraints are intentional boundaries or unresolved non-blocking limitations in the 29 October 2026 delivery.

## Progress and devices

- **Progress is browser-local.** It does not synchronize between a Samsung phone, Windows laptop, different browsers, or different browser profiles. Export a JSON backup to move it manually.
- **Clearing site data can erase progress and offline files.** Keep regular JSON backups. The backup contains learning history and should be stored appropriately.
- **Review scheduling uses the device’s local date and clock.** Changing the clock or moving between time zones can change when cards appear due.
- **Automatic saving depends on available browser storage.** The app displays a saving warning if a write fails, but it cannot recover data that was never stored.

## Clipboard-only Ask buttons

- **Ask Grok and Ask Kimi do not contact Grok or Kimi.** They only copy the current lesson, question, and selected answer. The learner must choose where to paste the packet.
- Clipboard permissions and browser behavior vary. A legacy copy fallback and a manual-copy textarea are provided, but no external service integration is included.
- Learners should not add passwords, access tokens, private evaluation data, or other secrets to a packet they intend to paste elsewhere.

## Offline and internet behavior

- **Offline use requires a successful first load and service-worker installation.** A reload may be needed before the worker controls the tab. The same browser and site data must be retained.
- **External official-source links require internet.** Their availability and contents can change after the October 2026 content check.
- Dependency installation and Playwright browser installation require internet when setting up from source.
- Offline support depends on browser service-worker support and storage policy. Private browsing or aggressive storage clearing may remove offline access.

## Course and activity scope

- The course teaches conceptual, safe beginner workflows. It does **not** provide a live API, cloud account, GitHub repository, terminal service, real AI model, or real evaluation dataset.
- The course capstone and marked practice scenarios are simulations. They do not verify a learner’s actual computer, accounts, network, files, or cloud configuration.
- Guided Windows and Samsung references have not been physically device-tested in this Linux build environment. Interface paths can vary by OS version, device settings, language, and administrator policy; follow each lesson’s Verify items.
- Content was last checked in October 2026. Official documentation, provider terminology, console layouts, and security guidance should be rechecked before high-stakes or changing real-world use.

## Testing coverage

- Automated real-browser testing is **Chromium-only**. Firefox, Safari, Samsung Internet, Edge, and physical assistive-technology combinations were not separately tested.
- Eight automated axe scans passed, but automated scans do not prove complete WCAG conformance or replace testing with learners and assistive technology.
- Responsive checks cover 375, 390, 768, 1024, and 1440-pixel widths, not every device or zoom configuration.
- Unit coverage is concentrated on scoring, persistence/migration, scheduling, and course-data integrity. Interactive behavior is primarily covered by browser tests; the reported unit percentages are not whole-application coverage.

## Dependencies and performance

- `npm audit --omit=dev` reports **0 production vulnerabilities**.
- The full audit reports **4 low-severity development/build-tool vulnerabilities** through the `vite-plugin-pwa` / Workbox / `deepmerge` dependency chain. No compatible nonbreaking fix was applied; the forced npm suggestion would downgrade the PWA plugin to an old breaking version.
- The complete offline course produces a main JavaScript chunk of about **1.25 MB before gzip**, and Vite displays a large-chunk warning. The build succeeds, but the first download can be slower on a constrained connection. Subsequent offline reads use the precached app.
- The PWA uses prompt service-worker updates (`skipWaiting` and `clientsClaim`). A future updated build can replace cached files when the app is loaded online; learners should export progress before clearing data or troubleshooting installation issues.
