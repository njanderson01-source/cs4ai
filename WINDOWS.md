# cS4Ai — Windows PowerShell Instructions

These instructions run the complete app locally from a clone or source ZIP. No account, API key, paid service, database, or backend is required.

## 1. Install the prerequisite

Install a current Node.js LTS release, version **22.12 or newer**, from the official Node.js website. Close and reopen PowerShell after installation.

Check that Windows can find Node and npm:

```powershell
node --version
npm.cmd --version
```

Using `npm.cmd` avoids PowerShell execution-policy issues that can affect `npm.ps1`.

## 2. Open the project folder

If you cloned the repository, open that folder in PowerShell.

If you downloaded a source ZIP, this example assumes the ZIP is in your Downloads folder. Change the first path if you saved it elsewhere.

```powershell
$Zip = "$HOME\Downloads\cs4ai-source.zip"
$Destination = "$HOME\Documents"
Expand-Archive -LiteralPath $Zip -DestinationPath $Destination -Force
Set-Location "$Destination\cs4ai"
```

The remaining commands assume this project folder is your current PowerShell directory.

## 3. Install dependencies and build the app

The dependency installation needs internet access. It downloads the pinned packages from `package-lock.json`; it does not install an AI service or require credentials.

```powershell
npm.cmd ci
npm.cmd run build
```

A successful build creates the production app and its offline service-worker files in `dist`.

## 4. Start the local preview

```powershell
npm.cmd run preview -- --host 127.0.0.1 --port 4173
```

Open this address in your browser:

```text
http://127.0.0.1:4173
```

Keep the PowerShell window open while using the app. To stop the local server later, click the PowerShell window and press **Ctrl+C**.

If port 4173 is already used by another program, run the preview with a different port, such as `--port 4174`, and open the matching address instead.

## 5. Use the app offline

1. Load the app successfully while your computer is online.
2. Keep the browser tab open long enough for the service worker to install. A second reload can help it take control of the tab.
3. After that, the lessons, quick checks, assessments, glossary, review queue, local progress, and offline course-capstone simulation can work without internet.
4. External official-source links still need internet.

You can also use the browser’s install command if it offers installation for this local app. Offline availability is browser-specific and requires the same browser and site data used for the first load. Clearing site data removes both offline files and local progress.

## 6. Back up and move progress

Progress is stored only in the current browser on the current device. It does not synchronize between your phone and laptop.

1. Open **Backup** in the app.
2. Choose **Export JSON backup** and keep the downloaded file somewhere safe.
3. On another browser or device, open **Backup**, then **Choose JSON backup**.
4. The app validates the file before replacing local progress. Invalid files are rejected.

The JSON file contains learning progress and attempt history, not account credentials or API secrets. Treat it as personal learning data.

## 7. Run the verification commands

Run these from the extracted project folder:

```powershell
npm.cmd test
npm.cmd run test:coverage
npm.cmd run lint
npm.cmd run build
npm.cmd audit --omit=dev
```

For real-browser tests, install Playwright’s Chromium once, then run the suite:

```powershell
npx.cmd playwright install chromium
npm.cmd run test:browser
```

The browser suite starts its own local preview on port 4173. Stop any other preview using that port before running it.

## Troubleshooting

- **`node` or `npm.cmd` is not recognized:** close and reopen PowerShell, confirm Node.js is installed, and check that the Node.js installer added it to PATH.
- **Dependency installation fails:** check internet access and retry `npm.cmd ci`. Do not switch to an untrusted package mirror.
- **The browser cannot open the preview:** confirm the build succeeded, the preview command is still running, and the address uses the same port shown in PowerShell.
- **Offline reload does not work:** reconnect, load the app, wait for service-worker installation, reload once, and try again. Do not clear site data.
- **Progress is missing:** check that you are using the same browser and device. Restore your most recent JSON backup if necessary.
- **Browser tests cannot find Chromium:** rerun `npx.cmd playwright install chromium` from the project folder.

## Privacy and security boundaries

The app has no accounts, login, ads, analytics, backend, paid services, API keys, or automatic AI requests. **Ask Grok** and **Ask Kimi** only copy the current lesson, question, and your selected answer; you choose whether to paste that text elsewhere. Do not paste passwords, access tokens, private evaluation data, or other secrets into the app or its copy packets.
