# Laboratory Equipment Borrowing System

A small web app for a laboratory custodian to check equipment stock, record borrowing, and process returns.

## Open the app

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
