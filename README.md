# Laboratory Equipment Borrowing System

A small web app for a laboratory custodian to check equipment stock, record borrowing, and process returns.

## Open the app

### Mac (Apple Silicon): one-click version

Download the [Mac app ZIP](https://github.com/timothydevcastro/Laboratory-Management-System/releases/download/v1.0.0-windows/Laboratory-Equipment-Borrowing-System-macOS-arm64.zip), unzip it, and double-click `Laboratory Equipment Borrowing System.app`. The app opens your default browser. It includes everything needed to run; Node.js and Python are not required.

The Mac app has an ad hoc signature but is not notarized by Apple, so macOS may ask you to approve the first launch. It is built for Apple Silicon Macs.

### Windows: one-click version

Download [Laboratory-Equipment-Borrowing-System.exe](https://github.com/timothydevcastro/Laboratory-Management-System/releases/download/v1.0.0-windows/Laboratory-Equipment-Borrowing-System.exe), then double-click it. A console window starts the app and your default browser opens automatically. Keep the console window open while using the app; close it to stop the app. The executable includes the app and does not require Node.js or Python on the user's computer.

Windows may show a SmartScreen warning because this school-project executable is not code-signed. If you prefer, use the source instructions below instead.

### From source

Do not double-click `index.html`. The app uses JavaScript modules, which browsers may block when a page is opened as a `file://` URL. Serve the folder locally instead:

```bash
npm start
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Keep the terminal open while using the app; press `Ctrl+C` to stop the server.

`npm start` runs Python's built-in web server, so you need Node.js/npm and Python 3 installed. It does not download any packages. If you have Python 3 but not npm, run `python3 -m http.server 8000` in this folder instead.

## Tests

```bash
npm test
```

The app stores equipment and transaction records in your browser's local storage. It starts with five equipment types and two sample transactions. Use the same browser to see your saved records again.

## Build the Windows executable

On a development computer with Node.js and npm installed:

```bash
npm ci
npm run build:windows
```

The executable is written to `dist/`. It targets 64-bit Windows.

To build the Apple Silicon Mac app and ZIP instead, run `npm run build:mac` on a Mac. The Windows binary was cross-compiled on macOS and has not yet been tested on Windows hardware.
