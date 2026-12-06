// Self-running cinematic playthrough used for the 30-minute capture.
// Load with ?demo=1. It plays the real game systems, it does not fake footage.

const DEMO_SPEED = Math.max(1, Number(new URLSearchParams(location.search).get('speed') || 1));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms / DEMO_SPEED));

export async function runDemo(game) {
  const T0 = performance.now();
  const targetMs = (30 * 60 * 1000) / DEMO_SPEED;

  // ---------------------------------------------------------------- overlay
  const style = document.createElement('style');
  style.textContent = `
    #demo-card { position: fixed; inset: 0; z-index: 60; background: radial-gradient(ellipse at 50% 45%, #10140d, #050604 78%);
      display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .8s ease; pointer-events: none; }
    #demo-card.on { opacity: 1; }
    #demo-card .inner { width: min(760px, 80vw); text-align: center; }
    #demo-card .k { font-family: 'Courier New', monospace; font-size: 9px; letter-spacing: .4em; color: #c9a227; margin-bottom: 18px; }
    #demo-card h1 { font-family: Georgia, serif; font-weight: 400; font-size: clamp(46px, 8vw, 104px); letter-spacing: .05em; line-height: .9; margin: 0 0 18px; color: #e6e0cf; }
    #demo-card p { font-family: Georgia, serif; font-style: italic; font-size: clamp(14px, 1.7vw, 19px); color: #a9a392; line-height: 1.55; margin: 0 auto; max-width: 520px; }
    #demo-lower { position: fixed; left: 34px; bottom: 34px; z-index: 45; padding: 10px 16px; background: rgba(6,8,6,.72);
      border-left: 2px solid rgba(201,162,39,.7); opacity: 0; transform: translateY(6px); transition: all .5s ease; pointer-events: none; }
    #demo-lower.on { opacity: 1; transform: translateY(0); }
    #demo-lower .k { font-family: 'Courier New', monospace; font-size: 8px; letter-spacing: .26em; color: #c9a227; }
    #demo-lower .t { font-family: Georgia, serif; font-size: 21px; color: #e6e0cf; margin-top: 4px; }
    #demo-lower .s { font-family: Georgia, serif; font-style: italic; font-size: 12px; color: #a9a392; margin-top: 3px; }
    .demo-bar { position: fixed; left: 0; right: 0; height: 0; background: #040503; z-index: 59; transition: height .7s ease; pointer-events: none; }
    #demo-bar-top { top: 0; } #demo-bar-bottom { bottom: 0; }
    body.demo-cine #demo-bar-top, body.demo-cine #demo-bar-bottom { height: 5.5vh; }
  `;
  document.head.appendChild(style);

  const card = document.createElement('div');
  card.id = 'demo-card';
  card.innerHTML = '<div class="inner"><div class="k"></div><h1></h1><p></p></div>';
  document.body.appendChild(card);

  const lower = document.createElement('div');
  lower.id = 'demo-lower';
  lower.innerHTML = '<div class="k"></div><div class="t"></div><div class="s"></div>';
  document.body.appendChild(lower);

  for (const id of ['demo-bar-top', 'demo-bar-bottom']) {
    const b = document.createElement('div');
    b.id = id; b.className = 'demo-bar';
    document.body.appendChild(b);
  }

  function showCard(kicker, title, text, hold = 2600) {
    card.querySelector('.k').textContent = kicker;
    card.querySelector('h1').textContent = title;
    card.querySelector('p').textContent = text || '';
    card.classList.add('on');
    return wait(hold);
  }
  function hideCard() {
    card.classList.remove('on');
    return wait(700);
  }
  async function lowerThird(kicker, title, sub, hold = 5200) {
    lower.querySelector('.k').textContent = kicker;
    lower.querySelector('.t').textContent = title;
    lower.querySelector('.s').textContent = sub || '';
    lower.classList.add('on');
    await wait(hold);
    lower.classList.remove('on');
  }
  function cine(on) { document.body.classList.toggle('demo-cine', on); }

  // ---------------------------------------------------------------- helpers
  function tween(ms, fn) {
    return new Promise((resolve) => {
      const start = performance.now();
      const duration = Math.max(1, ms / DEMO_SPEED);
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / duration);
        fn(t);
        if (t < 1) requestAnimationFrame(step); else resolve();
      };
      step();
    });
  }

  function lookAt(x, y, z, duration = 900) {
    const p = game.player;
    const fromYaw = p.yaw;
    const dx = x - p.position.x, dz = z - p.position.z;
    const toYaw = Math.atan2(-dx, -dz);
    const dist = Math.hypot(dx, dz);
    const eye = p.eyeHeight || 1.66;
    const toPitch = Math.atan2(y - eye, Math.max(1, dist));
    return tween(duration, (t) => {
      let d = ((toYaw - fromYaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (d < -Math.PI) d += Math.PI * 2;
      p.yaw = fromYaw + d * t;
      p.pitch = p.pitch + (toPitch - p.pitch) * Math.min(1, t * 1.4);
    });
  }

  function face(x, z, duration = 600) { return lookAt(x, 1.4, z, duration); }

  async function walkTo(x, z, speed = 1.6, duration = null) {
    const p = game.player;
    const sx = p.position.x, sz = p.position.z;
    const dist = Math.hypot(x - sx, z - sz);
    const ms = duration || Math.max(500, (dist / speed) * 1000);
    await tween(ms, (t) => {
      p.position.x = sx + (x - sx) * t;
      p.position.z = sz + (z - sz) * t;
      const dx = x - sx, dz = z - sz;
      if (Math.hypot(dx, dz) > 0.2) p.yaw = Math.atan2(-dx, -dz);
    });
  }

  async function orbit(cx, cz, radius, seconds, startAngle = 0) {
    const p = game.player;
    const ms = seconds * 1000;
    await tween(ms, (t) => {
      const a = startAngle + t * Math.PI * 0.9;
      p.position.x = cx + Math.cos(a) * radius;
      p.position.z = cz + Math.sin(a) * radius;
      const dx = cx - p.position.x, dz = cz - p.position.z;
      p.yaw = Math.atan2(-dx, -dz);
      p.pitch = -0.05;
    });
  }

  async function hold(seconds) { await wait(seconds * 1000); }

  async function driveTo(z, { max = 60000, brakeAtEnd = false } = {}) {
    const v = game.vehicle;
    v.group.rotation.y = 0;
    v.group.position.x = 0;
    game.keys.forward = true;
    const start = performance.now();
    while (v.group.position.z < z && performance.now() - start < max) await wait(120);
    game.keys.forward = false;
    if (brakeAtEnd) {
      game.keys.brake = true;
      await wait(1800);
      game.keys.brake = false;
    }
  }

  async function setRain(on) {
    game.weather.auto = false;
    game.weather.setRain(on, { quiet: true });
    await wait(1200);
  }

  async function setTime(hour) {
    game.hour = hour;
    game.applyTimeAndSky(0, true);
    game.ui.setClock(game.day, game.hour);
  }

  function findPickup(id) { return game.world.pickups.find((p) => p.id === id); }

  function key(code) {
    window.dispatchEvent(new KeyboardEvent('keydown', { code, key: code.replace('Key', '').toLowerCase(), bubbles: true }));
  }

  // ---------------------------------------------------------------- begin
  // wait for the game to finish loading
  for (let i = 0; i < 120; i++) {
    if (game.ui && game.player && game.world && game.audio) break;
    await wait(500);
  }
  game.arrivals?.hide(true);
  game.weather.auto = false;
  game.weather.setRain(false, { quiet: true });
  game.newGame();
  game.weather.auto = false;
  await wait(1200);
  try { game.audio.ensure(); await game.soundtrack.play(0); } catch (error) { /* autoplay */ }
  game.arrivals?.hide(true);

  cine(true);
  await showCard('A ROAD GAME IN THREE ACTS', 'AFTERMILES', 'A dead pickup. A small broken toy. One road north.', 5200);
  await hideCard();
  cine(false);

  // ---------------------------------------------------------------- 1. camp
  await lowerThird('MILE 00', 'The camp', 'Day 1 · first light', 4200);
  await orbit(10.5, 2.5, 6.4, 34, 2.1);
  await orbit(8.5, 1.0, 4.2, 20, 1.0);

  await walkTo(10.2, -5.2, 1.5);
  await face(10.3, -5.4, 700);
  await hold(1.2);
  game.openJournal('note_camp');
  await hold(13);
  game.closePanel();
  await hold(1.5);

  await walkTo(7.8, 3.0, 1.5);
  await face(7.4, 3.6, 700);
  await lowerThird('THE FIRE', 'Still warm', 'Someone left in a hurry', 3800);
  await hold(5);
  game.warmUp?.();
  await hold(8);

  await walkTo(9.6, -5.6, 1.6);
  await face(9.5, -6.2, 700);
  await hold(2);
  await walkTo(11.3, 1.4, 1.6);
  await face(11.1, 1.2, 700);
  await hold(2);

  // MILO
  game.openMilo();
  await hold(7);
  game.milo.press(1); await hold(4);
  game.milo.press(2); await hold(4);
  game.milo.press(3); await hold(4);
  game.closeMilo();
  await hold(2);

  game.openPack();
  await hold(8);
  game.closePanel();
  await hold(1);

  // ---------------------------------------------------------------- 2. truck
  // third-person body shot on the way to the truck
  game.player.cameraMode = 'third';
  game.player.updateCamera(0, true);
  await walkTo(1.0, 8.4, 1.2);
  await face(-3.0, 7.0, 900);
  await hold(5);
  game.player.cameraMode = 'first';
  game.player.updateCamera(0, true);
  await hold(1);
  await lowerThird('THE PICKUP', '1980-something', 'She has been waiting', 4200);
  await orbit(-3.1, 7.0, 7.0, 28, 0.4);
  await walkTo(-1.2, 5.2, 1.2);
  await face(-3.1, 7.0, 600);
  game.openVehiclePanel();
  await hold(14);
  game.closePanel();
  await hold(2);
  await walkTo(2.0, 14.0, 1.6);
  await face(1.5, 40, 900);
  await lowerThird('THE ROAD NORTH', 'Harlow is 100 metres ahead', 'Follow the gold marker', 5000);

  // ---------------------------------------------------------------- 3. walk to Harlow
  await walkTo(0.8, 30, 2.0);
  await lookAt(10, 1.4, 55, 1200);
  await hold(4);
  await walkTo(0.4, 55, 2.0);
  await face(-10, 60, 1200);
  await hold(5);
  await walkTo(0.2, 76, 2.0);
  await face(12.7, 76.2, 900);
  await lowerThird('HARLOW', 'A village with no lights', 'The garage is a little further on', 4800);
  await walkTo(6.5, 92, 1.8);
  await lookAt(15, 2.0, 102, 1000);
  await hold(3);

  // ---------------------------------------------------------------- 4. garage
  await walkTo(8.8, 99.5, 1.6);
  await walkTo(13.0, 103.8, 1.5);
  await face(13.3, 105.3, 700);
  await hold(3);
  const battery = findPickup('battery');
  if (battery) game.takePickup(battery);
  await hold(2);
  await face(16.4, 105.3, 500);
  await walkTo(16.0, 103.8, 1.4);
  await hold(2);
  const fuel = findPickup('fuel');
  if (fuel) game.takePickup(fuel);
  await hold(3);

  await game.openJournal?.('garage_note');
  await hold(11);
  game.closePanel();

  // back to the truck
  await walkTo(2.0, 30, 2.2);
  await walkTo(-1.4, 9.2, 2.0);
  await face(-3.1, 7.0, 700);
  game.enterTruck();
  await hold(3);
  game.openVehiclePanel();
  await hold(4);
  game.installBattery();
  await hold(4);
  game.addFuel();
  await hold(4);
  game.tryStartEngine();
  await hold(8);
  game.closePanel();
  await hold(3);

  // ---------------------------------------------------------------- 5. drive north
  await lowerThird('THE ENGINE CATCHES', 'Let her warm up', 'The road is straight from here', 4500);
  await setRain(true);
  game.player.cameraMode = 'third';
  game.player.updateCamera(0, true);
  game.keys.forward = true;
  await wait(3500);
  game.keys.forward = false;
  key('KeyK');
  await hold(4);
  await driveTo(188, { max: 70000 });
  await hold(4);
  game.player.cameraMode = 'first';
  game.player.updateCamera(0, true);

  // hunter camp stop
  game.exitTruck();
  await walkTo(7.4, 188, 2.0);
  await face(8.8, 190, 900);
  await lowerThird('THE HUNTER CAMP', 'A tent and a cold fire', 'No one has been here for a while', 4800);
  await hold(6);
  const map = findPickup('map_hunter');
  if (map) game.takePickup(map);
  await hold(3);
  await walkTo(-0.5, 186, 2.0);
  game.enterTruck();
  await hold(2);

  // ---------------------------------------------------------------- 6. farmhouse / barn
  await driveTo(214, { max: 45000 });
  game.exitTruck();
  await walkTo(-8.0, 214, 2.2);
  game.player.cameraMode = 'third';
  game.player.updateCamera(0, true);
  await face(-20.5, 222, 1200);
  await lowerThird('THE FARMHOUSE', 'The door is unlocked', 'Someone left the table set', 5200);
  await walkTo(-17.5, 220.5, 1.6);
  await hold(3);
  game.player.cameraMode = 'first';
  game.player.updateCamera(0, true);

  const photo = findPickup('photo_farm');
  if (photo) game.takePickup(photo);
  await hold(3);
  await game.openJournal?.('photo_lake');
  await hold(12);
  game.closePanel();

  await walkTo(-15.9, 220.2, 1.4);
  await face(-16.1, 220.4, 600);
  const cassette = findPickup('cassette_farm');
  if (cassette) game.takePickup(cassette);
  await hold(3);
  await game.openJournal?.('cassette_note');
  await hold(12);
  game.closePanel();

  // barn
  await walkTo(-28, 240, 2.2);
  await face(-38, 252, 1200);
  await lowerThird('THE BARN', 'Half a roof', 'The other half is holding on out of habit', 5000);
  await walkTo(-35.6, 249.2, 1.6);
  const letter = findPickup('letter_barn');
  if (letter) game.takePickup(letter);
  await hold(3);
  await game.openJournal?.('letter_note');
  await hold(12);
  game.closePanel();
  await hold(2);

  // ---------------------------------------------------------------- 7. night
  await walkTo(-9, 214, 2.4);
  game.enterTruck();
  await setTime(21.2);
  await hold(3);
  await lowerThird('NIGHT', 'Headlights and a small radio', 'The road is still there', 5000);
  game.soundtrack.play(8);
  await driveTo(275, { max: 45000 });
  await hold(5);
  game.openSoundtrack();
  await hold(13);
  game.closePanel();
  game.openMap();
  await hold(10);
  await lowerThird('THE MAP', 'Six places, one road', 'You have been to most of them', 4200);
  game.closePanel();

  // photo mode and field log
  key('KeyO');
  await hold(7);
  key('KeyO');
  await hold(1.5);
  key('KeyY');
  await hold(8);
  key('KeyY');
  await hold(1.5);
  key('KeyB');
  await hold(6);
  key('KeyB');
  await hold(2);

  // ---------------------------------------------------------------- 8. dawn
  await setTime(6.2);
  await setRain(false);
  await driveTo(305, { max: 45000, brakeAtEnd: true });
  await hold(3);
  game.exitTruck();
  await walkTo(0.6, 302, 1.4);
  await face(0, 320, 1400);
  await lowerThird('THE ROAD CONTINUES', 'Eden is still out there', 'So are you', 6000);
  await showCard('AFTERMILES', 'THE ROAD NORTH', 'Thank you for travelling with us.', 6000);
  await hideCard();
  document.title = 'AFTERMILES — DEMO COMPLETE';
  try { fetch('http://127.0.0.1:9999/done', { mode: 'no-cors' }).catch(() => {}); } catch (error) { /* recorder optional */ }
  await hold(2);
}
