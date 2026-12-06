#!/usr/bin/env node
/**
 * Captures short feature GIFs from the running AFTERMILES page.
 * Usage: node tools/record-feature-gifs.mjs
 * Requires Edge/Chrome with --remote-debugging-port=9223.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 9223;
const ROOT = path.resolve('.');
const FRAMES = path.join(ROOT, 'release', 'gif-frames');
const OUT = path.join(ROOT, 'assets', 'gifs');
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
let latestFrame = null;
ws.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
    return;
  }
  if (msg.method === 'Page.screencastFrame') {
    latestFrame = Buffer.from(msg.params.data, 'base64');
    send('Page.screencastFrameAck', { sessionId: msg.params.sessionId });
  }
});
function send(method, params = {}) {
  return new Promise((resolve) => {
    const callId = ++id;
    pending.set(callId, resolve);
    ws.send(JSON.stringify({ id: callId, method, params }));
  });
}
async function evaluate(expression) {
  const res = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (res.result?.exceptionDetails) {
    console.warn('page exception:', res.result.exceptionDetails.text);
  }
  return res.result?.result?.value;
}

await send('Page.enable');
await send('Runtime.enable');
await send('Page.bringToFront');
await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
await sleep(7000);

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
  {
    name: 'aftermiles-thirdperson',
    duration: 6200,
    setup: `${COMMON}
      fresh();
      g.player.cameraMode = 'third';
      g.player.updateCamera(0, true);
      g.keys.forward = true;`,
    cleanup: `window.aftermiles.game.keys.forward = false;`,
  },
  {
    name: 'aftermiles-cabin',
    duration: 5600,
    setup: `${COMMON}
      fresh();
      window.aftermiles.takeBattery(); window.aftermiles.takeFuel();
      g.installBattery(); g.addFuel(); g.tryStartEngine();
      const t = g.vehicle.group.position;
      g.player.teleport(t.x + 1.3, t.z + 2.2, Math.PI);
      g.enterTruck();
      g.player.cameraMode = 'first';
      g.weather.setRain(true, { quiet: true });
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyK' }));
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyX' }));`,
    cleanup: `window.aftermiles.game.exitTruck();`,
  },
  {
    name: 'aftermiles-driving',
    duration: 6500,
    setup: `${COMMON}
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
      g.keys.forward = true;`,
    cleanup: `const g=window.aftermiles.game; g.keys.forward=false; g.keys.brake=true; setTimeout(()=>g.keys.brake=false,1200);`,
  },
  {
    name: 'aftermiles-milo',
    duration: 5600,
    setup: `${COMMON}
      fresh();
      g.openMilo();
      setTimeout(() => g.milo.press(1), 500);
      setTimeout(() => g.milo.press(2), 2200);
      setTimeout(() => g.milo.press(3), 3900);`,
    cleanup: `window.aftermiles.game.closeMilo();`,
  },
  {
    name: 'aftermiles-repair',
    duration: 6200,
    setup: `${COMMON}
      fresh();
      window.aftermiles.takeBattery(); window.aftermiles.takeFuel();
      const t = g.vehicle.group.position;
      g.player.teleport(t.x + 1.3, t.z + 2.2, Math.PI);
      g.openVehiclePanel();
      setTimeout(() => g.installBattery(), 900);
      setTimeout(() => g.addFuel(), 2400);
      setTimeout(() => g.tryStartEngine(), 3900);`,
    cleanup: `window.aftermiles.game.closePanel();`,
  },
  {
    name: 'aftermiles-map',
    duration: 4800,
    setup: `${COMMON}
      fresh();
      g.player.teleport(1.5, 88, Math.PI);
      g.openMap();`,
    cleanup: `window.aftermiles.game.closePanel();`,
  },
  {
    name: 'aftermiles-radio',
    duration: 5400,
    setup: `${COMMON}
      fresh();
      g.openSoundtrack();
      g.soundtrack.play(0);`,
    cleanup: `window.aftermiles.game.closePanel();`,
  },
  {
    name: 'aftermiles-journal',
    duration: 4800,
    setup: `${COMMON}
      fresh();
      g.unlockJournal('photo_lake', false);
      g.openJournal('photo_lake');`,
    cleanup: `window.aftermiles.game.closePanel();`,
  },
];

fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(FRAMES, { recursive: true, force: true });
fs.mkdirSync(FRAMES, { recursive: true });

for (const scene of scenes) {
  console.log('capturing', scene.name);
  await evaluate('(() => {' + scene.setup + '})()');
  await sleep(1500);
  const dir = path.join(FRAMES, scene.name);
  fs.mkdirSync(dir, { recursive: true });
  latestFrame = null;
  const started = Date.now();
  let n = 0;
  while (Date.now() - started < scene.duration) {
    const res = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80, fromSurface: true });
    const data = res?.result?.data;
    if (data) {
      fs.writeFileSync(path.join(dir, `frame-${String(n).padStart(4, '0')}.jpg`), Buffer.from(data, 'base64'));
      n += 1;
    }
    await sleep(40);
  }
  const seconds = (Date.now() - started) / 1000;
  const fps = Math.max(5, Math.min(15, n / seconds));
  console.log(`  ${n} frames in ${seconds.toFixed(1)}s -> ${fps.toFixed(2)} fps`);
  await evaluate('(() => {' + scene.cleanup + '})()');
  await sleep(400);
  if (!n) { console.warn('  no frames, skipping'); continue; }

  const gif = path.join(OUT, `${scene.name}.gif`);
  const vf = `fps=${fps.toFixed(3)},scale=760:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=160:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3`;
  await new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-framerate', fps.toFixed(3), '-i', path.join(dir, 'frame-%04d.jpg'),
      '-vf', vf, '-loop', '0', gif,
    ], { stdio: 'inherit' });
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error('ffmpeg ' + code))));
  });
  console.log('  wrote', gif, `${(fs.statSync(gif).size / 1_048_576).toFixed(1)} MB`);
}

ws.close();
console.log('done');
