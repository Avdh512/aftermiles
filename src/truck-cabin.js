// Truck cabin: 3D dashboard + steering wheel, wipers, indicator lamps and a
// dashboard HUD with speed / RPM / gear / fuel. Self-contained installer.

import * as THREE from 'three';
import { MiloModel } from './milo.js';

const $ = (id) => document.getElementById(id);

export function installTruckCabin(game) {
  const vehicle = game.vehicle;
  const group = vehicle.group;
  const M = game.materials;

  // ------------------------------------------------------------------ 3D bits
  const cabin = new THREE.Group();
  cabin.name = 'TruckCabin';
  group.add(cabin);

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x24241f, roughness: 0.82, metalness: 0.08 });
  const dashTop = new THREE.MeshStandardMaterial({ color: 0x2f2e27, roughness: 0.9 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x5f4933, roughness: 0.74, metalness: 0.05 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0x8e8f86, roughness: 0.34, metalness: 0.8 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xa9b7b4, roughness: 0.08, metalness: 0.02, transparent: true,
    opacity: 0.16, depthWrite: false, side: THREE.DoubleSide,
  });

  const box = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    cabin.add(m);
    return m;
  };

  // dashboard body and shelf
  box(1.82, 0.22, 0.36, dashTop, 0, 1.08, 0.86);
  box(1.78, 0.5, 0.12, dashMat, 0, 0.84, 0.7);
  box(1.82, 0.09, 0.28, trimMat, 0, 0.62, 0.56);
  box(0.62, 0.26, 0.08, dashMat, 0.46, 0.92, 0.72);
  box(0.3, 0.12, 0.08, dashMat, -0.32, 0.92, 0.72);
  // glovebox seam
  box(0.5, 0.05, 0.015, trimMat, -0.52, 0.82, 0.735);

  // instrument cluster hood
  box(0.5, 0.2, 0.12, dashMat, 0.5, 1.2, 0.8);
  const gaugeMat = new THREE.MeshStandardMaterial({
    color: 0x1a1c18, emissive: 0x7a9a5a, emissiveIntensity: 0.35, roughness: 0.5,
  });
  const gauge1 = new THREE.Mesh(new THREE.CircleGeometry(0.085, 18), gaugeMat);
  gauge1.position.set(0.38, 1.2, 0.865);
  gauge1.rotation.y = Math.PI;
  cabin.add(gauge1);
  const gauge2 = gauge1.clone();
  gauge2.position.x = 0.6;
  cabin.add(gauge2);
  const gauge3 = gauge1.clone();
  gauge3.position.x = 0.49;
  gauge3.position.y = 1.33;
  gauge3.scale.setScalar(0.55);
  cabin.add(gauge3);
  this_gauge_mats: {
    // collected below for night glow
  }
  const gaugeMats = [gaugeMat];

  // steering column + wheel
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.34, 10), dashMat);
  column.rotation.x = Math.PI / 2.55;
  column.position.set(-0.42, 1.06, 0.78);
  cabin.add(column);

  const wheel = new THREE.Group();
  wheel.position.set(-0.42, 1.16, 0.76);
  wheel.rotation.x = -0.32;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 8, 22), dashMat);
  wheel.add(rim);
  for (const a of [0, Math.PI / 2, Math.PI]) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.34, 0.028), chrome);
    spoke.rotation.z = a;
    wheel.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 14), trimMat);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);
  cabin.add(wheel);

  // gear lever
  const gearBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.08, 10), trimMat);
  gearBase.position.set(0.28, 0.66, 0.5);
  cabin.add(gearBase);
  const gearLever = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.46, 8), chrome);
  gearLever.position.set(0.28, 0.86, 0.5);
  gearLever.rotation.z = 0.16;
  cabin.add(gearLever);
  const gearKnob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), trimMat);
  gearKnob.position.set(0.31, 1.08, 0.5);
  cabin.add(gearKnob);

  // MILO rides on the dashboard, screen toward the driver.
  const milo = new MiloModel({ scale: 0.2 });
  milo.root.position.set(0.43, 1.2, 0.79);
  milo.root.rotation.set(-0.12, Math.PI + 0.08, 0);
  milo.root.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
  cabin.add(milo.root);

  // no rear-view mirror: a black stub blocks more than it shows

  // wipers: two pivots with blades lying on the windscreen
  const wipers = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.42, 1.42, 1.245);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.016, 0.012), dashMat);
    arm.position.x = 0.31;
    pivot.add(arm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.028, 0.01), new THREE.MeshStandardMaterial({ color: 0x0f110e, roughness: 0.9 }));
    blade.position.set(0.3, -0.02, 0.008);
    pivot.add(blade);
    pivot.rotation.z = side * 0.18;
    cabin.add(pivot);
    wipers.push({ pivot, side, base: side * 0.18 });
  }

  // indicator repeater lamps on the dash
  const lampGeo = new THREE.CircleGeometry(0.018, 10);
  const leftLampMat = new THREE.MeshStandardMaterial({ color: 0x2a1a08, emissive: 0xff9a2e, emissiveIntensity: 0, roughness: 0.4 });
  const rightLampMat = new THREE.MeshStandardMaterial({ color: 0x2a1a08, emissive: 0xff9a2e, emissiveIntensity: 0, roughness: 0.4 });
  const leftLamp = new THREE.Mesh(lampGeo, leftLampMat); leftLamp.position.set(0.32, 1.12, 0.87); leftLamp.rotation.y = Math.PI; cabin.add(leftLamp);
  const rightLamp = new THREE.Mesh(lampGeo, rightLampMat); rightLamp.position.set(0.68, 1.12, 0.87); rightLamp.rotation.y = Math.PI; cabin.add(rightLamp);

  // dashboard ambient light, only in the cab at night
  const dashLight = new THREE.PointLight(0x8fbf7a, 0, 2.4, 2);
  dashLight.position.set(-0.1, 1.2, 0.72);
  cabin.add(dashLight);

  // ------------------------------------------------------------------ HUD DOM
  const hud = document.createElement('div');
  hud.id = 'cabin-hud';
  hud.innerHTML = `
    <div class="cabin-row cabin-top">
      <span class="cabin-gear" id="cabin-gear">N</span>
      <span class="cabin-ind left" id="cabin-ind-left">◀</span>
      <span class="cabin-ind right" id="cabin-ind-right">▶</span>
      <span class="cabin-beam" id="cabin-beam">BEAM</span>
      <span class="cabin-wiper" id="cabin-wiper">WIPE</span>
      <span class="cabin-radio" id="cabin-radio">RADIO OFF</span>
    </div>
    <div class="cabin-row cabin-main">
      <div class="cabin-speed"><b id="cabin-speed">0</b><small>KM/H</small></div>
      <div class="cabin-bars">
        <div class="cabin-bar"><span>RPM</span><i id="cabin-rpm"></i></div>
        <div class="cabin-bar"><span>FUEL</span><i id="cabin-fuel" class="amber"></i></div>
        <div class="cabin-bar"><span>TEMP</span><i id="cabin-temp" class="blue"></i></div>
      </div>
    </div>
    <div class="cabin-row cabin-hint"><kbd>K</kbd> wipers <kbd>Z</kbd>/<kbd>X</kbd> indicators <kbd>H</kbd> horn</div>
  `;
  document.body.appendChild(hud);

  const style = document.createElement('style');
  style.textContent = `
    #cabin-hud { position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 12; display: none; pointer-events: none;
      font-family: 'Courier New', monospace; color: #d8d2c4; background: linear-gradient(180deg, rgba(8,10,7,.62), rgba(8,10,7,.86));
      border: 1px solid rgba(216,210,196,.16); border-radius: 8px; padding: 10px 14px 9px; width: min(370px, 82vw);
      box-shadow: 0 14px 40px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.05); backdrop-filter: blur(6px); }
    body.in-vehicle .vitals, body.in-vehicle #prompt, body.in-vehicle .interaction-hint, body.in-vehicle #vehicle-hud { display: none !important; }
    body.in-vehicle #cabin-hud { display: block; }
    .cabin-row { display: flex; align-items: center; gap: 10px; }
    .cabin-top { justify-content: flex-start; font-size: 8px; letter-spacing: .14em; color: rgba(216,210,196,.55); margin-bottom: 6px; }
    .cabin-gear { color: #e0c15a; font-size: 11px; border: 1px solid rgba(224,193,90,.4); padding: 1px 5px; }
    .cabin-ind { opacity: .18; color: #ffb347; font-size: 11px; transition: opacity .12s; }
    .cabin-ind.on { opacity: 1; text-shadow: 0 0 8px rgba(255,179,71,.8); }
    .cabin-beam, .cabin-wiper { opacity: .22; border: 1px solid rgba(216,210,196,.2); padding: 1px 4px; }
    .cabin-beam.on { opacity: 1; color: #b9e0ff; border-color: rgba(185,224,255,.5); }
    .cabin-wiper.on { opacity: 1; color: #cfe3c0; border-color: rgba(207,227,192,.5); }
    .cabin-radio { position: absolute; right: 10px; top: -15px; max-width: 72%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: rgba(224,193,90,.8); font-size: 7px; letter-spacing: .08em; text-shadow: 0 1px 6px rgba(0,0,0,.8); }
    .cabin-speed { display: flex; align-items: baseline; gap: 5px; min-width: 86px; }
    .cabin-speed b { font-family: Georgia, serif; font-weight: 400; font-size: 34px; line-height: 1; color: #e6e0cf; font-variant-numeric: tabular-nums; }
    .cabin-speed small { font-size: 7px; letter-spacing: .12em; color: rgba(216,210,196,.5); }
    .cabin-bars { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
    .cabin-bar { display: grid; grid-template-columns: 30px minmax(0, 1fr); gap: 7px; align-items: center; font-size: 7px; letter-spacing: .12em; color: rgba(216,210,196,.55); }
    .cabin-bar i { display: block; height: 3px; background: rgba(216,210,196,.18); position: relative; overflow: hidden; }
    .cabin-bar i::after { content: ""; position: absolute; inset: 0; width: var(--v, 0%); background: #a9b99a; transition: width .12s linear; }
    .cabin-bar i.amber::after { background: #c9a227; }
    .cabin-bar i.blue::after { background: #6f97a8; }
    .cabin-hint { margin-top: 7px; font-size: 7px; letter-spacing: .09em; color: rgba(216,210,196,.4); }
    .cabin-hint kbd { border: 1px solid rgba(216,210,196,.22); padding: 0 3px; margin: 0 2px; color: rgba(226,220,203,.7); }
    @media (max-width: 900px) { #cabin-hud { bottom: 10px; width: 82vw; padding: 8px 11px; } .cabin-speed b { font-size: 28px; } }
  `;
  document.head.appendChild(style);

  // ------------------------------------------------------------------ state
  let wipersOn = false;
  let indicator = 0; // -1 left, 1 right
  let wiperPhase = 0;
  let blinkPhase = 0;
  let hornTimer = 0;
  let hudTimer = 0;
  let rpm = 0;
  let gear = 'N';
  let lastGearIndex = 0;
  let lastSpeed = 0;

  const keyHandler = (e) => {
    if (!game.vehicle.occupied || game.uiOpen || game.paused || game.miloOpen) return;
    if (e.code === 'KeyK') {
      wipersOn = !wipersOn;
      game.toast(wipersOn ? 'Wipers on.' : 'Wipers off.');
      e.preventDefault();
    } else if (e.code === 'KeyZ') {
      indicator = indicator === -1 ? 0 : -1;
      game.toast(indicator ? 'Left indicator.' : 'Indicators off.');
      e.preventDefault();
    } else if (e.code === 'KeyX') {
      indicator = indicator === 1 ? 0 : 1;
      game.toast(indicator ? 'Right indicator.' : 'Indicators off.');
      e.preventDefault();
    } else if (e.code === 'KeyH') {
      hornTimer = 0.5;
      if (game.audio.horn) game.audio.horn();
      else { game.audio.ensure?.(); game.audio.beep?.(180, 0.35, 0.05, 'sawtooth'); }
      e.preventDefault();
    }
  };
  window.addEventListener('keydown', keyHandler);

  const headlightHandler = () => {
    // reflect headlight state next update
  };

  function update(dt) {
    const v = game.vehicle;
    if (!v) return;
    const occupied = v.occupied;
    const show = occupied && !game.uiOpen && !game.paused && !game.miloOpen && game.started;
    document.body.classList.toggle('in-vehicle', show);
    if (!show) {
      hud.style.display = 'none';
      if (!occupied) { if (indicator) indicator = 0; wipersOn = false; }
      return;
    }
    hud.style.display = 'block';

    // wheel / wipers / lamps
    wheel.rotation.z = v.steer * 1.9;
    milo.update(dt, game.elapsed || 0);
    wiperPhase += dt * (wipersOn ? 7.4 : 0);
    const sweep = wipersOn ? (Math.sin(wiperPhase) * 0.5 + 0.5) : 0;
    for (const w of wipers) {
      w.pivot.rotation.z = w.base + sweep * (w.side > 0 ? 0.72 : -0.72);
    }
    blinkPhase += dt * 4.4;
    const blinkOn = Math.sin(blinkPhase) > 0;
    leftLampMat.emissiveIntensity = indicator === -1 && blinkOn ? 2.4 : 0;
    rightLampMat.emissiveIntensity = indicator === 1 && blinkOn ? 2.4 : 0;
    $('cabin-ind-left')?.classList.toggle('on', indicator === -1 && blinkOn);
    $('cabin-ind-right')?.classList.toggle('on', indicator === 1 && blinkOn);
    $('cabin-beam')?.classList.toggle('on', v.headlightsOn);
    $('cabin-wiper')?.classList.toggle('on', wipersOn);
    const radio = $('cabin-radio');
    if (radio) {
      const s = game.soundtrack;
      radio.textContent = s?.playing ? `♪ ${s.current()?.title || 'RADIO'}` : 'RADIO OFF';
    }

    // dashboard glow at night / with lights
    const night = game.night || 0;
    dashLight.intensity = v.engineOn ? 0.12 + night * 0.5 : night * 0.12;
    for (const m of gaugeMats) m.emissiveIntensity = v.engineOn ? 0.55 + night * 0.6 : 0.12;

    // rpm + gear from speed / throttle
    const speed = Math.abs(v.speed);
    const throttle = game.keys.forward ? 1 : game.keys.back ? 0.4 : 0;
    const targetRpm = v.engineOn
      ? 0.18 + Math.min(1, speed / 20) * 0.62 + throttle * 0.18 + Math.sin(performance.now() * 0.008) * 0.012
      : 0;
    rpm = rpm + (targetRpm - rpm) * Math.min(1, dt * 7);
    const gearIndex = speed < 0.4 ? 0 : Math.min(4, 1 + Math.floor(speed / 5.2));
    gear = v.engineOn ? (gearIndex === 0 ? 'N' : String(gearIndex)) : 'N';
    if (gearIndex !== lastGearIndex) {
      if (v.engineOn && gearIndex > lastGearIndex && lastSpeed > 1) {
        game.audio.gearShift?.();
      }
      lastGearIndex = gearIndex;
    }
    lastSpeed = speed;

    hudTimer -= dt;
    if (hudTimer <= 0) {
      hudTimer = 0.08;
      const s = $('cabin-speed'); if (s) s.textContent = Math.abs(Math.round(v.speed * 3.6));
      const g = $('cabin-gear'); if (g) g.textContent = gear;
      $('cabin-rpm')?.style.setProperty('--v', `${Math.round(rpm * 100)}%`);
      $('cabin-fuel')?.style.setProperty('--v', `${Math.round(v.condition.fuel * 100)}%`);
      const temp = 0.45 + Math.min(0.5, speed / 40) + (v.engineOn ? 0.08 : 0);
      $('cabin-temp')?.style.setProperty('--v', `${Math.round(temp * 100)}%`);
    }

    hornTimer = Math.max(0, hornTimer - dt);
    if (indicator && blinkOn && !v.engineOn) {
      // no tick when engine is off
    }
  }

  function dispose() {
    window.removeEventListener('keydown', keyHandler);
    hud.remove();
    style.remove();
    cabin.removeFromParent();
  }

  return { update, dispose, get wipersOn() { return wipersOn; }, get indicator() { return indicator; } };
}
