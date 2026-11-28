# Laboratory Equipment Borrowing System

A small web app for a laboratory custodian to check equipment stock, record borrowing, and process returns.

## Open the app

Download the [desktop ZIP](https://github.com/timothydevcastro/Laboratory-Management-System/releases/download/v1.0.0-windows/Laboratory-Equipment-Borrowing-System-Desktop.zip) and extract it. The folder contains both apps:

- **Mac (Apple Silicon):** Double-click `Laboratory Equipment Borrowing System.app`.
- **Windows (64-bit):** Double-click `Laboratory-Equipment-Borrowing-System.exe`.

The app opens your default browser. No commands, Node.js, or Python are needed to use these packaged apps. Keep the app running while using it.

The Mac app has an ad hoc signature but is not notarized by Apple, and the Windows app is not code-signed. Either system may ask you to approve the first launch.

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

To build both apps and the combined ZIP on an Apple Silicon Mac, run `npm run build:desktop`. The Windows binary was cross-compiled on macOS and has not yet been tested on Windows hardware.
