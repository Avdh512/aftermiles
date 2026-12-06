#!/usr/bin/env node
/** Smooth 30fps feature reel from headless Chrome (port 9224). */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 9224;
const ROOT = path.resolve('.');
const REEL = path.join(ROOT, 'release', 'feature-reel.mp4');
const STAMPS = path.join(ROOT, 'release', 'reel-timestamps.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
const target = list.find((t) => t.type === 'page' && t.url.includes('127.0.0.1:5173'));
if (!target) throw new Error('game page not found');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.addEventListener('open', res, { once: true });
  ws.addEventListener('error', rej, { once: true });
});
let id = 0;
const pending = new Map();
let frame = null;
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
    return;
  }
  if (msg.method === 'Page.screencastFrame') {
    frame = Buffer.from(msg.params.data, 'base64');
    send('Page.screencastFrameAck', { sessionId: msg.params.sessionId });
  }
});
const send = (method, params = {}) => new Promise((resolve) => {
  const callId = ++id;
  pending.set(callId, resolve);
  ws.send(JSON.stringify({ id: callId, method, params }));
});
async function evaluate(expression) {
  const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (res.result?.exceptionDetails) console.warn('page exception:', res.result.exceptionDetails.text);
  return res.result?.result?.value;
}

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await sleep(9000);

const COMMON = `
  const g = window.aftermiles.game;
  const fresh = () => {
    g.newGame();
    g.flags.visited = { countryside: true, village: true, watertower: true, hunter: true, farmhouse: true, barn: true };
    g.arrivals?.hide(true);
    g.ui.clearToasts?.();
  };
  g.arrivals?.hide(true);
  g.weather.auto = false;
  g.weather.setRain(false, { quiet: true });
  g.ui.clearToasts?.();
`;

const scenes = [
  { name: 'aftermiles-thirdperson', hold: 5.2, setup: `${COMMON}
      fresh();
      g.player.cameraMode = 'third';
      g.player.updateCamera(0, true);
      g.keys.forward = true;`, cleanup: `window.aftermiles.game.keys.forward = false;` },
  { name: 'aftermiles-cabin', hold: 5.0, setup: `${COMMON}
      fresh();
      window.aftermiles.takeBattery(); window.aftermiles.takeFuel();
      g.installBattery(); g.addFuel(); g.tryStartEngine();
      const t = g.vehicle.group.position;
      g.player.teleport(t.x + 1.3, t.z + 2.2, Math.PI);
      g.enterTruck();
      g.player.cameraMode = 'first';
      g.weather.setRain(true, { quiet: true });
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyK' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyX' }));`, cleanup: `window.aftermiles.game.exitTruck();` },
  { name: 'aftermiles-driving', hold: 5.4, setup: `${COMMON}
      fresh();
      window.aftermiles.takeBattery(); window.aftermiles.takeFuel();
      g.installBattery(); g.addFuel(); g.tryStartEngine();
      const t = g.vehicle.group.position;
      g.player.teleport(t.x + 1.3, t.z + 2.2, Math.PI);
      g.enterTruck();
      g.player.cameraMode = 'third';
      g.player.updateCamera(0, true);
      g.vehicle.group.rotation.y = 0;
      g.vehicle.group.position.x = 0;
      g.vehicle.group.position.z = 12;
      g.weather.setRain(true, { quiet: true });
      g.keys.forward = true;`, cleanup: `const g=window.aftermiles.game; g.keys.forward=false; g.keys.brake=true; setTimeout(()=>g.keys.brake=false,1000);` },
  { name: 'aftermiles-milo', hold: 5.2, setup: `${COMMON}
      fresh();
      g.openMilo();
      setTimeout(() => g.milo.press(1), 700);
      setTimeout(() => g.milo.press(2), 2400);
      setTimeout(() => g.milo.press(3), 4100);`, cleanup: `window.aftermiles.game.closeMilo();` },
  { name: 'aftermiles-repair', hold: 5.4, setup: `${COMMON}
      fresh();
      window.aftermiles.takeBattery(); window.aftermiles.takeFuel();
      const t = g.vehicle.group.position;
      g.player.teleport(t.x + 1.3, t.z + 2.2, Math.PI);
      g.openVehiclePanel();
      setTimeout(() => g.installBattery(), 900);
      setTimeout(() => g.addFuel(), 2500);
      setTimeout(() => g.tryStartEngine(), 4000);`, cleanup: `window.aftermiles.game.closePanel();` },
  { name: 'aftermiles-map', hold: 4.4, setup: `${COMMON}
      fresh();
      g.player.teleport(1.5, 88, Math.PI);
      g.openMap();`, cleanup: `window.aftermiles.game.closePanel();` },
  { name: 'aftermiles-radio', hold: 5.0, setup: `${COMMON}
      fresh();
      g.openSoundtrack();
      g.soundtrack.play(0);`, cleanup: `window.aftermiles.game.closePanel();` },
  { name: 'aftermiles-journal', hold: 4.4, setup: `${COMMON}
      fresh();
      g.unlockJournal('photo_lake', false);
      g.openJournal('photo_lake');`, cleanup: `window.aftermiles.game.closePanel();` },
];

fs.mkdirSync(path.dirname(REEL), { recursive: true });
const FPS = 30;

// wait until the game has actually loaded
for (let i = 0; i < 120; i++) {
  const ready = await evaluate(`!!(window.aftermiles?.game?.ui && window.aftermiles?.game?.assets && Object.keys(window.aftermiles.game.assets.models || {}).length > 0)`);
  if (ready) break;
  await sleep(500);
}

await send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1 });
for (let i = 0; i < 80 && !frame; i++) await sleep(100);

const ff = spawn('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
  '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', REEL,
], { stdio: ['pipe', 'inherit', 'inherit'] });

const t0 = Date.now();
let written = 0;
let lastFrame = null;
const timer = setInterval(() => {
  if (!frame) return;
  lastFrame = frame;
  const expected = Math.floor((Date.now() - t0) / (1000 / FPS));
  let burst = 0;
  while (written < expected && burst < 6) {
    const ok = ff.stdin.write(lastFrame);
    written += 1;
    burst += 1;
    if (!ok) break;
  }
}, 1000 / FPS / 2);

const stamps = [];
for (const scene of scenes) {
  console.log('scene', scene.name);
  await evaluate('(() => {' + scene.setup + '})()');
  await sleep(1200);
  const start = (Date.now() - t0) / 1000;
  await sleep(scene.hold * 1000);
  const end = (Date.now() - t0) / 1000;
  await evaluate('(() => {' + scene.cleanup + '})()');
  await sleep(450);
  stamps.push({ name: scene.name, start: +start.toFixed(2), end: +end.toFixed(2), duration: +(end - start).toFixed(2) });
  console.log(`  ${start.toFixed(2)}s -> ${end.toFixed(2)}s`);
}

await sleep(500);
clearInterval(timer);
await send('Page.stopScreencast');
ws.close();
await new Promise((resolve) => { ff.on('close', resolve); ff.stdin.end(); });
fs.writeFileSync(STAMPS, JSON.stringify(stamps, null, 2));
console.log('wrote', REEL, `${(fs.statSync(REEL).size / 1_048_576).toFixed(1)} MB`);
