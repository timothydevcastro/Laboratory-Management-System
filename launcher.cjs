const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
let port = Number(process.env.LAB_APP_PORT) || 8000;
const fallbackPorts = [8765, 8766, 8767, 8768, 8769];

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/src/app.js': ['src/app.js', 'text/javascript; charset=utf-8'],
  '/src/store.js': ['src/store.js', 'text/javascript; charset=utf-8'],
};

const server = http.createServer((request, response) => {
  const route = files[new URL(request.url, 'http://localhost').pathname];
  if (!route) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }

  const [filename, contentType] = route;
  fs.readFile(path.join(__dirname, filename), (error, data) => {
    if (error) {
      response.writeHead(500);
      response.end('Could not load the app');
      return;
    }
    response.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
    response.end(data);
  });
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE' && !process.env.LAB_APP_PORT && fallbackPorts.length) {
    port = fallbackPorts.shift();
    server.listen(port, '127.0.0.1');
    return;
  }
  console.error(`Could not start the app: ${error.message}`);
  process.exitCode = 1;
});

server.on('listening', () => {
  const url = `http://localhost:${port}`;
  console.log(`Laboratory Equipment Borrowing System is running at ${url}`);
  console.log('Keep this window open while using the app. Close it to stop.');

  if (process.platform === 'win32' || process.platform === 'darwin') {
    const command = process.platform === 'win32' ? 'cmd.exe' : 'open';
    const args = process.platform === 'win32' ? ['/c', 'start', '', url] : [url];
    const browser = spawn(command, args, {
      detached: true,
      stdio: 'ignore',
    });
    browser.unref();
  }
});

server.listen(port, '127.0.0.1');
