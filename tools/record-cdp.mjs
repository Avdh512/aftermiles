#!/usr/bin/env node
/**
 * Records the AFTERMILES demo through Chrome DevTools Protocol.
 * Usage: node tools/record-cdp.mjs <output.mp4> [maxMinutes] [url]
 * Requires Edge/Chrome started with --remote-debugging-port=9223 and a page target.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2] || 'release/aftermiles-playthrough.mp4';
const MAX_MIN = Number(process.argv[3] || 20);
const URL = process.argv[4] || 'http://127.0.0.1:5173/?demo=1';
const PORT = 9223;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === 'page' && t.url.includes('127.0.0.1:5173'));
      if (page) return page;
    } catch (error) { /* not ready */ }
    await sleep(500);
  }
  throw new Error('No game page target found on port ' + PORT);
}

const target = await findTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener('open', resolve, { once: true });
  ws.addEventListener('error', reject, { once: true });
});

let nextId = 0;
const pending = new Map();
let latestFrame = null;
let frames = 0;
let stopped = false;
let ffmpeg = null;
let timer = null;
let poll = null;

function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const resolve = pending.get(msg.id);
    pending.delete(msg.id);
    resolve(msg);
    return;
  }
  if (msg.method === 'Page.screencastFrame') {
    latestFrame = Buffer.from(msg.params.data, 'base64');
    frames += 1;
    send('Page.screencastFrameAck', { sessionId: msg.params.sessionId });
  }
});

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1280, height: 720, deviceScaleFactor: 1, mobile: false,
});

// fresh start so the recording includes the whole run
await send('Page.navigate', { url: URL });
await sleep(1800);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const FPS = 24;
const FRAME_MS = 1000 / FPS;
ffmpeg = spawn('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
  '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT,
], { stdio: ['pipe', 'inherit', 'inherit'] });

await send('Page.startScreencast', {
  format: 'jpeg', quality: 86, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1,
});

const startedAt = Date.now();
let written = 0;
timer = setInterval(() => {
  if (!latestFrame) return;
  const expected = Math.floor((Date.now() - startedAt) / FRAME_MS);
  let burst = 0;
  while (written < expected && burst < 3) {
    const ok = ffmpeg.stdin.write(latestFrame);
    written += 1;
    burst += 1;
    if (!ok) break;
  }
}, FRAME_MS / 2);

async function stop(reason) {
  if (stopped) return;
  stopped = true;
  clearInterval(timer);
  clearInterval(poll);
  console.log(`stopping: ${reason} · ${frames} frames · ${((Date.now() - startedAt) / 1000).toFixed(1)}s`);
  try { await send('Page.stopScreencast'); } catch (error) { /* ignore */ }
  try { ws.close(); } catch (error) { /* ignore */ }
  await new Promise((resolve) => {
    ffmpeg.on('close', resolve);
    ffmpeg.stdin.end();
  });
  console.log('wrote', OUT);
  process.exit(0);
}

poll = setInterval(async () => {
  try {
    const result = await send('Runtime.evaluate', { expression: 'document.title', returnByValue: true });
    const title = result?.result?.result?.value || '';
    if (title.includes('DEMO COMPLETE')) return stop('demo complete');
    if (Date.now() - startedAt > MAX_MIN * 60000) return stop('time limit');
  } catch (error) {
    // page may be mid-navigation
  }
}, 2000);

process.on('SIGINT', () => stop('interrupted'));
