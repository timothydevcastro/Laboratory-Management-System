[README.md](https://github.com/user-attachments/files/35539140/README.md)
# Laboratory Equipment Borrowing System

A web-based system for a university laboratory custodian to monitor equipment stock, record borrowing transactions, and process returns. Built for the Software Engineering 2 Finals Culminating Activity.

**De Castro, Timothy Rhine L.** · BCS43

## Features

- Dashboard showing total, available, and borrowed units for each equipment item
- Borrowing form that records the student name, student ID, equipment, and quantity
- Automatic stock decrease on borrowing and restoration on return
- Transaction records with Borrowed and Returned status and a status filter
- Validation for empty fields, invalid quantities, insufficient stock, and duplicate returns
- Records saved in the browser, so they remain after the app is closed

## Download

Download the **[complete package ZIP](https://github.com/timothydevcastro/Laboratory-Management-System/releases/download/v1.0.0-windows/De_Castro_Timothy_SE2_Finals_Culminating_Activity_FIXED.zip)**. It contains:

| Folder | Contents |
|---|---|
| `Desktop App/` | Ready-to-run program for Windows (`.exe`) and Mac (`.app`) |
| `Source Code/` | Full source code and automated tests |

### Run the desktop app

- **Windows (64-bit):** double-click `Laboratory-Equipment-Borrowing-System.exe`
- **Mac (Apple Silicon):** double-click `Laboratory Equipment Borrowing System.app`

The app opens in your default browser. Keep it running while you use the system. No Node.js, Python, or terminal commands are needed.

The Windows app is not code-signed, and the Mac app is not notarized. Windows or macOS may ask you to approve the first launch. The launcher uses another local port if 8000 is busy.

## Run from source

Do not open `index.html` directly, because browsers block JavaScript modules on `file://` pages. Serve the folder instead:

```bash
npm start
```

Then open [http://localhost:8000](http://localhost:8000). Press `Ctrl+C` to stop.

`npm start` uses Python's built-in web server, so Python 3 must be installed. Without npm, run `python3 -m http.server 8000` in this folder.

## Tests

```bash
npm test
```

The tests cover the five required test cases (TC-01 to TC-05), invalid quantity entries, and saving records across a reload.

## Build the desktop apps

On an Apple Silicon Mac with Node.js installed:

```bash
npm ci
npm run build:submission
```

This builds the Windows executable, the Mac app, and a ZIP containing both apps and the source code in `dist/`. Use `npm run build:windows` or `npm run build:mac` to build one platform only.

## Project structure

| File | Purpose |
|---|---|
| `src/store.js` | Equipment data and all borrowing, return, and validation rules |
| `src/app.js` | Dashboard, Borrow Equipment, and Transaction Records screens |
| `styles.css` | Interface styling |
| `launcher.cjs` | Local server used by the desktop apps |
| `test/store.test.js` | Automated tests |

## Initial equipment

| ID | Equipment | Quantity |
|---|---|---|
| EQ001 | Keyboard | 10 |
| EQ002 | Mouse | 15 |
| EQ003 | HDMI Cable | 5 |
| EQ004 | Projector | 3 |
| EQ005 | Headset | 8 |

## Design

Figma prototype: [Laboratory Equipment Borrowing System, Task 3 Prototype](https://www.figma.com/design/h0Z1Jkt0xHCkJHRZFp30en/Laboratory-Equipment-Borrowing-System-%E2%80%94-Task-3-Prototype?node-id=0-1&t=6gZ4C19Ul9Sy9cYW-1)
