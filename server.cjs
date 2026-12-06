/* AFTERMILES — tiny zero-dependency static server for the built game. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { exec } = require('node:child_process');

const root = path.join(__dirname, 'dist');
const preferredPort = Number(process.env.PORT || 5175);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.hdr': 'application/octet-stream',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
};

function openBrowser(url) {
  const platform = process.platform;
  let command;
  if (platform === 'win32') command = `start "" "${url}"`;
  else if (platform === 'darwin') command = `open "${url}"`;
  else command = `xdg-open "${url}"`;
  exec(command, { windowsHide: true }, () => {});
}

function start(port) {
  const server = http.createServer((req, res) => {
    let urlPath;
    try {
      urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400);
      res.end('Bad request');
      return;
    }

    const filePath = path.normalize(path.join(root, urlPath === '/' ? 'index.html' : urlPath));
    if (!filePath.startsWith(root)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.stat(filePath, (err, stat) => {
      if (err || !stat.isFile()) {
        // SPA-ish fallback for paths without extensions.
        if (!path.extname(filePath)) {
          const fallback = path.join(root, 'index.html');
          fs.readFile(fallback, (readErr, data) => {
            if (readErr) {
              res.writeHead(404);
              res.end('Not found');
              return;
            }
            res.writeHead(200, { 'Content-Type': mime['.html'] });
            res.end(data);
          });
          return;
        }
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': mime[ext] || 'application/octet-stream',
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
      });
      fs.createReadStream(filePath).pipe(res);
    });
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && port < preferredPort + 12) {
      start(port + 1);
      return;
    }
    console.error(error);
    process.exitCode = 1;
  });

  server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${port}`;
    console.log('');
    console.log('  AFTERMILES');
    console.log('  ---------------------------------------------------');
    console.log(`  The road is open at ${url}`);
    console.log('  Press Ctrl+C in this window when you are done.');
    console.log('');
    openBrowser(url);
  });
}

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('Could not find dist/index.html. Run `npm install` and `npm run build` first.');
  process.exit(1);
}

start(preferredPort);
