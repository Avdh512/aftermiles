// AFTERMILES — gameplay extras (self-contained, no edits to existing modules)
//
// Keys added by this module:
//   O  — PHOTO MODE      (viewfinder; Enter / Space captures a PNG)
//   Y  — FIELD LOG       (compact stats + discovered zones)
//   B  — ROUTE BEACON    (amber light beam at the current objective)
//
// Existing bindings are untouched: WASD, Shift, Ctrl, Space, Escape, E, Tab/I,
// J, V, C, M, N, P, F, R, L, and the 1-3 MILO keys. O/Y/B are free.
//
// Integration (main.js):
//   import { installGameplayExtras } from './gameplay-extras.js';
//   const extras = installGameplayExtras(game);   // call once after `new Game()`
//   ...inside Game.animate(), after world/player updates: extras.update(dt);
// The module also drives its own requestAnimationFrame loop until an external
// update() call is seen, so it still works if wiring lands later.

import * as THREE from 'three';

const AMBER = 0xc9a227;
const BODY_PHOTO = 'am-photo-active';
const BODY_LOG = 'am-log-active';

const ZONE_DEFS = [
  { id: 'camp', label: 'Camp', test: (z) => z < 40 },
  { id: 'harlow', label: 'Harlow', test: (z) => z >= 40 && z <= 160 },
  { id: 'farmhouse', label: 'Farmhouse Road', test: (z) => z > 160 },
];

const OBJECTIVE_GARAGE = { x: 14.5, z: 102, label: 'Harlow garage' };
const OBJECTIVE_FARMHOUSE = { x: -20.5, z: 222, label: 'The farmhouse' };

const GAME_KEYS = /^(Key[A-Z]|Digit[0-9]|Space|Tab|Escape|Enter|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Control(Left|Right))$/;

export function installGameplayExtras(game) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { update() {}, dispose() {} };
  }

  const g = game || {};
  const state = {
    disposed: false,
    externalTicker: false,
    fallbackFrame: 0,
    fallbackLast: nowMs(),
    styleEl: null,
    photo: {
      active: false,
      root: null,
      focalEl: null,
      stampEl: null,
      flashEl: null,
      prevUiOpen: false,
      prevEnabled: true,
      lastReadout: 0,
    },
    log: {
      active: false,
      root: null,
      lastRefresh: 0,
      prevUiOpen: false,
      prevEnabled: true,
    },
    beacon: {
      active: false,
      group: null,
      beamMat: null,
      coreMat: null,
      markerMat: null,
      ringMat: null,
      glowMat: null,
      glowTex: null,
      target: null,
      elapsed: 0,
    },
    stats: {
      distance: 0,
      lastPos: null,
      zones: [],
      landmarks: [],
      tracksHeard: [],
    },
  };

  // ------------------------------------------------------------------ helpers
  function nowMs() {
    return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
  }

  function safeToast(text, gold = false) {
    try {
      if (typeof g.toast === 'function') g.toast(text, gold);
    } catch (err) { /* no-op */ }
  }

  function player() {
    return g.player || null;
  }

  function setPlayerEnabled(value) {
    const p = player();
    if (!p) return;
    try {
      if (typeof p.setEnabled === 'function') p.setEnabled(!!value);
      else p.enabled = !!value;
    } catch (err) { /* no-op */ }
  }

  function setUiOpen(value) {
    try { g.uiOpen = !!value; } catch (err) { /* no-op */ }
  }

  function clearGameKeys() {
    const keys = g.keys;
    if (!keys) return;
    for (const name of ['forward', 'back', 'left', 'right', 'sprint', 'crouch', 'jump', 'brake']) {
      try { keys[name] = false; } catch (err) { /* no-op */ }
    }
  }

  function exitPointerLock() {
    try {
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
    } catch (err) { /* no-op */ }
  }

  function requestPointerLock() {
    try {
      if (!g.started || g.paused) return;
      if (typeof g.requestPointerLock === 'function') {
        g.requestPointerLock();
        return;
      }
      const canvas = g.renderer && g.renderer.domElement;
      if (canvas && typeof canvas.requestPointerLock === 'function') {
        const maybe = canvas.requestPointerLock();
        if (maybe && typeof maybe.catch === 'function') maybe.catch(() => {});
      }
    } catch (err) { /* no-op */ }
  }

  function consume(event) {
    try {
      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
    } catch (err) { /* no-op */ }
  }

  function canUseWorldKeys() {
    return !!(g.started && !g.paused && !g.uiOpen && !g.miloOpen);
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function clockParts() {
    const dayNum = Number(g.day);
    const day = Number.isFinite(dayNum) ? Math.max(1, Math.floor(dayNum)) : 1;
    const hourRaw = Number(g.hour);
    const hour = Number.isFinite(hourRaw) ? ((hourRaw % 24) + 24) % 24 : 9.5;
    const hh = pad2(hour);
    const mm = pad2((hour - Math.floor(hour)) * 60);
    return { day, hh, mm, full: `DAY ${day} · ${hh}:${mm}` };
  }

  function timeLabel() {
    const t = clockParts();
    return `DAY ${t.day} ${t.hh}:${t.mm}`;
  }

  function finite(value, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function setText(el, text) {
    if (el) el.textContent = text;
  }

  function percent(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return '—';
    return `${Math.round(Math.max(0, Math.min(1, n)) * 100)}%`;
  }

  // ------------------------------------------------------------------ styles
  function injectStyles() {
    const existing = document.getElementById('am-extras-style');
    if (existing) existing.remove();
    const style = document.createElement('style');
    style.id = 'am-extras-style';
    style.textContent = `
      /* ---------- photo mode ---------- */
      body.${BODY_PHOTO} #objective,
      body.${BODY_PHOTO} #map-readout,
      body.${BODY_PHOTO} #crosshair,
      body.${BODY_PHOTO} #prompt,
      body.${BODY_PHOTO} #vitals,
      body.${BODY_PHOTO} #vehicle-hud,
      body.${BODY_PHOTO} #cabin-hud,
      body.${BODY_PHOTO} #interaction-hint {
        opacity: 0 !important;
        visibility: hidden !important;
      }
      /* Keep the "Saved photograph" toast above the viewfinder. */
      body.${BODY_PHOTO} #hud { z-index: 9500; }

      .am-photo-ui {
        position: fixed;
        inset: 0;
        z-index: 9000;
        pointer-events: none;
        opacity: 0;
        visibility: hidden;
        transition: opacity .28s ease;
        color: #e9e4d6;
        font-family: "Courier New", Courier, monospace;
        text-shadow: 0 1px 2px rgba(0,0,0,.9);
      }
      .am-photo-ui.is-on { opacity: 1; visibility: visible; }
      .am-photo-vignette {
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at center, rgba(0,0,0,0) 54%, rgba(0,0,0,.42) 100%);
      }
      .am-photo-frame {
        position: absolute;
        inset: 22px;
        border: 1px solid rgba(233,228,214,.26);
        box-shadow: inset 0 0 0 1px rgba(0,0,0,.28);
      }
      .am-photo-corner {
        position: absolute;
        width: 34px;
        height: 34px;
        border: 0 solid rgba(201,162,39,.92);
      }
      .am-photo-corner.tl { top: 22px; left: 22px; border-top-width: 1px; border-left-width: 1px; }
      .am-photo-corner.tr { top: 22px; right: 22px; border-top-width: 1px; border-right-width: 1px; }
      .am-photo-corner.bl { bottom: 22px; left: 22px; border-bottom-width: 1px; border-left-width: 1px; }
      .am-photo-corner.br { bottom: 22px; right: 22px; border-bottom-width: 1px; border-right-width: 1px; }
      .am-photo-top,
      .am-photo-bottom {
        position: absolute;
        left: 44px;
        right: 44px;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 18px;
        text-transform: uppercase;
      }
      .am-photo-top { top: 40px; }
      .am-photo-bottom { bottom: 40px; }
      .am-photo-brand {
        font-family: Georgia, "Times New Roman", serif;
        font-size: 15px;
        letter-spacing: .36em;
        color: #f1ead8;
      }
      .am-photo-small {
        font-size: 9px;
        letter-spacing: .22em;
        color: rgba(233,228,214,.7);
      }
      .am-photo-focal {
        font-size: 10px;
        letter-spacing: .18em;
        color: #c9a227;
      }
      .am-photo-stamp {
        font-size: 10px;
        letter-spacing: .2em;
        color: rgba(233,228,214,.82);
      }
      .am-photo-hint {
        font-size: 9px;
        letter-spacing: .18em;
        color: rgba(233,228,214,.46);
      }
      .am-photo-reticle {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 22px;
        height: 22px;
        transform: translate(-50%, -50%);
        opacity: .38;
      }
      .am-photo-reticle::before,
      .am-photo-reticle::after {
        content: "";
        position: absolute;
        background: rgba(233,228,214,.78);
      }
      .am-photo-reticle::before { left: 50%; top: 0; width: 1px; height: 100%; }
      .am-photo-reticle::after { top: 50%; left: 0; height: 1px; width: 100%; }
      .am-photo-flash {
        position: absolute;
        inset: 0;
        background: #fff8e6;
        opacity: 0;
        pointer-events: none;
      }
      .am-photo-flash.fire { animation: am-photo-flash .32s ease-out; }
      @keyframes am-photo-flash {
        0% { opacity: .72; }
        100% { opacity: 0; }
      }

      /* ---------- field log ---------- */
      .am-field-log {
        position: fixed;
        top: 86px;
        right: 24px;
        z-index: 8500;
        width: min(342px, calc(100vw - 48px));
        max-height: calc(100vh - 132px);
        overflow: auto;
        padding: 17px 18px 13px;
        background:
          linear-gradient(180deg, rgba(17,19,18,.94), rgba(8,10,10,.93));
        border: 1px solid rgba(201,162,39,.38);
        border-left: 2px solid rgba(201,162,39,.72);
        border-radius: 2px;
        box-shadow: 0 20px 56px rgba(0,0,0,.58), inset 0 0 40px rgba(0,0,0,.22);
        color: #e7e1d3;
        font-family: "Courier New", Courier, monospace;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-8px) scale(.985);
        transition: opacity .2s ease, transform .2s ease, visibility .2s;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }
      .am-field-log.is-open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0) scale(1);
      }
      .am-log-eyebrow {
        padding-right: 26px;
        font-size: 8px;
        letter-spacing: .28em;
        color: #c9a227;
        text-transform: uppercase;
      }
      .am-log-title {
        margin: 5px 0 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 23px;
        font-weight: 400;
        letter-spacing: .06em;
        color: #f2ebda;
      }
      .am-log-close {
        position: absolute;
        top: 11px;
        right: 11px;
        width: 26px;
        height: 26px;
        padding: 0;
        background: transparent;
        border: 1px solid rgba(201,162,39,.22);
        border-radius: 1px;
        color: rgba(231,225,211,.62);
        font-family: "Courier New", Courier, monospace;
        font-size: 15px;
        line-height: 22px;
        text-align: center;
        cursor: pointer;
      }
      .am-log-close:hover,
      .am-log-close:focus-visible {
        color: #f2ebda;
        border-color: rgba(201,162,39,.7);
        outline: none;
      }
      .am-log-rule {
        height: 1px;
        margin: 11px 0 12px;
        background: linear-gradient(90deg, rgba(201,162,39,.46), rgba(201,162,39,.06));
      }
      .am-log-grid {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 6px 14px;
        align-items: baseline;
        font-size: 11px;
      }
      .am-log-k {
        font-size: 8px;
        letter-spacing: .18em;
        color: #8f8876;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .am-log-v {
        color: #e7e1d3;
        text-align: right;
        letter-spacing: .045em;
        overflow-wrap: anywhere;
      }
      .am-log-v.amber { color: #d8b84a; }
      .am-log-section {
        margin-top: 14px;
        padding-top: 9px;
        border-top: 1px solid rgba(201,162,39,.14);
      }
      .am-log-section-title {
        margin-bottom: 6px;
        font-size: 8px;
        letter-spacing: .24em;
        color: #c9a227;
        text-transform: uppercase;
      }
      .am-log-list {
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 10px;
      }
      .am-log-list li {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 3px 0;
        border-bottom: 1px dotted rgba(231,225,211,.07);
      }
      .am-log-list li:last-child { border-bottom: 0; }
      .am-zone-name { color: #ded8c9; letter-spacing: .05em; }
      .am-zone-at { color: #79735f; white-space: nowrap; font-size: 9px; }
      .am-log-empty {
        color: #716b5b;
        font-family: Georgia, "Times New Roman", serif;
        font-style: italic;
        font-size: 11px;
        letter-spacing: .02em;
        padding: 2px 0;
      }
      .am-log-tracks {
        margin-top: 3px;
        color: #8b8473;
        font-size: 9px;
        line-height: 1.45;
        overflow-wrap: anywhere;
      }
      .am-log-foot {
        margin-top: 13px;
        padding-top: 9px;
        border-top: 1px solid rgba(201,162,39,.14);
        color: #77715f;
        font-size: 8px;
        letter-spacing: .16em;
        text-align: center;
        text-transform: uppercase;
      }
      @media (max-width: 620px) {
        .am-field-log { top: 74px; right: 12px; width: calc(100vw - 24px); max-height: calc(100vh - 96px); }
        .am-photo-top, .am-photo-bottom { left: 28px; right: 28px; }
        .am-photo-frame { inset: 12px; }
        .am-photo-corner.tl { top: 12px; left: 12px; }
        .am-photo-corner.tr { top: 12px; right: 12px; }
        .am-photo-corner.bl { bottom: 12px; left: 12px; }
        .am-photo-corner.br { bottom: 12px; right: 12px; }
        .am-photo-hint { display: none; }
      }
    `;
    (document.head || document.documentElement).appendChild(style);
    state.styleEl = style;
  }

  // ------------------------------------------------------------------ photo mode
  function buildPhotoDom() {
    if (state.photo.root) return;
    const root = document.createElement('div');
    root.className = 'am-photo-ui';
    root.id = 'am-photo-ui';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <div class="am-photo-vignette"></div>
      <div class="am-photo-frame"></div>
      <div class="am-photo-corner tl"></div>
      <div class="am-photo-corner tr"></div>
      <div class="am-photo-corner bl"></div>
      <div class="am-photo-corner br"></div>
      <div class="am-photo-reticle"></div>
      <div class="am-photo-top">
        <span class="am-photo-brand">AFTERMILES</span>
        <span class="am-photo-focal" id="am-photo-focal">25 MM · f/2.8 · ISO 400</span>
      </div>
      <div class="am-photo-bottom">
        <span class="am-photo-stamp" id="am-photo-stamp">DAY 1 · 09:30</span>
        <span class="am-photo-hint">O / ESC — EXIT &nbsp;·&nbsp; ENTER / SPACE — CAPTURE</span>
      </div>
      <div class="am-photo-flash" id="am-photo-flash"></div>
    `;
    document.body.appendChild(root);
    state.photo.root = root;
    state.photo.focalEl = root.querySelector('#am-photo-focal');
    state.photo.stampEl = root.querySelector('#am-photo-stamp');
    state.photo.flashEl = root.querySelector('#am-photo-flash');
  }

  function focalReadout() {
    const camera = g.camera;
    const fov = finite(camera && camera.fov, 72);
    const safeFov = fov > 1 && fov < 179 ? fov : 72;
    const mm = Math.round(18 / Math.tan((safeFov * Math.PI) / 360));
    return `${Math.max(8, Math.min(200, mm))} MM · f/2.8 · ISO 400`;
  }

  function refreshPhotoReadout() {
    if (!state.photo.active) return;
    setText(state.photo.focalEl, focalReadout());
    setText(state.photo.stampEl, clockParts().full);
  }

  function canEnterPhoto() {
    return !!(g.started && !g.paused && !g.uiOpen && !g.miloOpen &&
      g.renderer && g.scene && g.camera);
  }

  function enterPhoto() {
    if (state.photo.active || !canEnterPhoto()) return;
    buildPhotoDom();
    const p = player();
    state.photo.prevUiOpen = !!g.uiOpen;
    state.photo.prevEnabled = !(p && p.enabled === false);
    state.photo.active = true;
    clearGameKeys();
    setUiOpen(true);
    setPlayerEnabled(false);
    exitPointerLock();
    document.body.classList.add(BODY_PHOTO);
    state.photo.root.classList.add('is-on');
    state.photo.root.setAttribute('aria-hidden', 'false');
    refreshPhotoReadout();
  }

  function exitPhoto({ restorePointer = true } = {}) {
    if (!state.photo.active) return;
    state.photo.active = false;
    if (state.photo.root) {
      state.photo.root.classList.remove('is-on');
      state.photo.root.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove(BODY_PHOTO);
    setPlayerEnabled(state.photo.prevEnabled);
    setUiOpen(state.photo.prevUiOpen);
    if (restorePointer) requestPointerLock();
  }

  function photoFilename() {
    const t = clockParts();
    return `aftermiles-${t.day}-${t.hh}${t.mm}.png`;
  }

  function capturePhoto() {
    if (!state.photo.active) return;
    const renderer = g.renderer;
    const scene = g.scene;
    const camera = g.camera;
    if (!renderer || !scene || !camera || typeof renderer.render !== 'function' || !renderer.domElement) {
      safeToast('Nothing to photograph.');
      return;
    }

    let dataUrl = '';
    try {
      // Composer output may not preserve the drawing buffer. Render direct,
      // immediately before reading the canvas.
      renderer.render(scene, camera);
      dataUrl = renderer.domElement.toDataURL('image/png');
    } catch (err) {
      safeToast('Could not capture the photograph.');
      return;
    }
    if (!dataUrl || dataUrl === 'data:,') {
      safeToast('Could not capture the photograph.');
      return;
    }

    try {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = photoFilename();
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      safeToast('Could not save the photograph.');
      return;
    }

    if (state.photo.flashEl) {
      state.photo.flashEl.classList.remove('fire');
      // Force a reflow so the animation can restart on rapid captures.
      void state.photo.flashEl.offsetWidth;
      state.photo.flashEl.classList.add('fire');
      window.setTimeout(() => {
        if (state.photo.flashEl) state.photo.flashEl.classList.remove('fire');
      }, 380);
    }
    refreshPhotoReadout();
    safeToast('Saved photograph', true);
  }

  // ------------------------------------------------------------------ field log
  function buildLogDom() {
    if (state.log.root) return;
    const root = document.createElement('div');
    root.className = 'am-field-log';
    root.id = 'am-field-log';
    root.setAttribute('aria-hidden', 'true');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Field log');
    root.innerHTML = `
      <div class="am-log-eyebrow">AFTERMILES // FIELD LOG</div>
      <h2 class="am-log-title">Field Notes</h2>
      <button class="am-log-close" type="button" aria-label="Close field log">×</button>
      <div class="am-log-rule"></div>
      <div class="am-log-grid">
        <span class="am-log-k">Day / Time</span><span class="am-log-v" id="am-log-time">—</span>
        <span class="am-log-k">Km Walked</span><span class="am-log-v amber" id="am-log-distance">0.00 km</span>
        <span class="am-log-k">Mode / Gear</span><span class="am-log-v" id="am-log-mode">—</span>
        <span class="am-log-k">Vehicle</span><span class="am-log-v" id="am-log-vehicle">—</span>
        <span class="am-log-k">Tracks Heard</span><span class="am-log-v" id="am-log-tracks">0 / 10</span>
      </div>
      <div class="am-log-section">
        <div class="am-log-section-title">Zones Visited</div>
        <ul class="am-log-list" id="am-log-zones"></ul>
      </div>
      <div class="am-log-section">
        <div class="am-log-section-title">Landmarks</div>
        <ul class="am-log-list" id="am-log-landmarks"></ul>
      </div>
      <div class="am-log-tracks" id="am-log-track-list"></div>
      <div class="am-log-foot">Y / ESC - CLOSE &nbsp;·&nbsp; B — ROUTE BEACON</div>
    `;
    document.body.appendChild(root);
    state.log.root = root;
    const close = root.querySelector('.am-log-close');
    if (close) close.addEventListener('click', () => closeLog());
  }

  function canEnterLog() {
    return !!(g.started && !g.paused && !g.uiOpen && !g.miloOpen);
  }

  function enterLog() {
    if (state.log.active || !canEnterLog()) return;
    buildLogDom();
    const p = player();
    state.log.prevUiOpen = !!g.uiOpen;
    state.log.prevEnabled = !(p && p.enabled === false);
    state.log.active = true;
    clearGameKeys();
    setUiOpen(true);
    setPlayerEnabled(false);
    exitPointerLock();
    document.body.classList.add(BODY_LOG);
    state.log.root.classList.add('is-open');
    state.log.root.setAttribute('aria-hidden', 'false');
    refreshLog();
  }

  function closeLog({ restorePointer = true } = {}) {
    if (!state.log.active) return;
    state.log.active = false;
    if (state.log.root) {
      state.log.root.classList.remove('is-open');
      state.log.root.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove(BODY_LOG);
    setPlayerEnabled(state.log.prevEnabled);
    setUiOpen(state.log.prevUiOpen);
    if (restorePointer) requestPointerLock();
  }

  function addZone(zone) {
    if (!zone) return;
    if (state.stats.zones.some((entry) => entry.id === zone.id)) return;
    state.stats.zones.push({ id: zone.id, label: zone.label, at: timeLabel() });
  }

  function addLandmark(id, label) {
    if (state.stats.landmarks.some((entry) => entry.id === id)) return;
    state.stats.landmarks.push({ id, label, at: timeLabel() });
  }

  function updateDiscovery() {
    const p = player();
    const pos = p && p.position;
    const z = pos ? finite(pos.z, NaN) : NaN;
    if (Number.isFinite(z)) {
      for (const def of ZONE_DEFS) {
        if (def.test(z)) {
          addZone(def);
          break;
        }
      }
    }
    const flags = g.flags || {};
    if (flags.reachedGarage) addLandmark('garage', 'Harlow Garage');
    if (flags.reachedFarmhouse) addLandmark('farmhouse', 'Farmhouse');
  }

  function trackInfo() {
    const st = g.soundtrack;
    if (!st) return { current: null, total: 0 };
    let current = null;
    try {
      current = typeof st.current === 'function' ? st.current() : null;
    } catch (err) { current = null; }
    const total = Array.isArray(st.tracks) ? st.tracks.length : 0;
    return { current, total };
  }

  function updateTracksHeard() {
    const st = g.soundtrack;
    if (!st || !st.playing) return;
    const { current } = trackInfo();
    if (!current) return;
    const title = current.title || current.file;
    if (!title) return;
    if (!state.stats.tracksHeard.includes(title)) state.stats.tracksHeard.push(title);
  }

  function modeText() {
    const p = player();
    const v = g.vehicle;
    const inVehicle = !!((p && p.mode === 'vehicle') || (v && v.occupied));
    if (inVehicle) {
      const speed = Math.abs(finite(v && v.speed, 0)) * 3.6;
      let gear = 'P';
      if (v && v.engineOn) gear = finite(v.speed, 0) < -0.3 ? 'R' : 'D';
      return `DRIVE · ${gear} · ${Math.round(speed)} km/h`;
    }
    let text = 'ON FOOT';
    const light = p && p.flashlight;
    if (light && typeof light.visible === 'boolean') text += light.visible ? ' · LIGHT ON' : ' · LIGHT OFF';
    return text;
  }

  function vehicleText() {
    const v = g.vehicle;
    if (!v || !v.condition) return '—';
    return `BAT ${percent(v.condition.battery)} · FUEL ${percent(v.condition.fuel)}`;
  }

  function fillList(listEl, entries, emptyText) {
    if (!listEl) return;
    listEl.textContent = '';
    if (!entries.length) {
      const li = document.createElement('li');
      li.className = 'am-log-empty';
      li.textContent = emptyText;
      listEl.appendChild(li);
      return;
    }
    for (const entry of entries) {
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.className = 'am-zone-name';
      name.textContent = entry.label;
      const at = document.createElement('span');
      at.className = 'am-zone-at';
      at.textContent = entry.at;
      li.appendChild(name);
      li.appendChild(at);
      listEl.appendChild(li);
    }
  }

  function refreshLog() {
    if (!state.log.active || !state.log.root) return;
    const root = state.log.root;
    setText(root.querySelector('#am-log-time'), clockParts().full);
    setText(root.querySelector('#am-log-distance'), `${(state.stats.distance / 1000).toFixed(2)} km`);
    setText(root.querySelector('#am-log-mode'), modeText());
    setText(root.querySelector('#am-log-vehicle'), vehicleText());

    const { total } = trackInfo();
    const heard = state.stats.tracksHeard.length;
    setText(root.querySelector('#am-log-tracks'), total ? `${heard} / ${total}` : `${heard}`);
    const recent = state.stats.tracksHeard.slice(-3);
    setText(
      root.querySelector('#am-log-track-list'),
      recent.length ? `HEARD · ${recent.join(' · ')}` : 'HEARD · nothing yet.'
    );

    fillList(root.querySelector('#am-log-zones'), state.stats.zones, 'No zones visited yet.');
    fillList(root.querySelector('#am-log-landmarks'), state.stats.landmarks, 'No landmarks logged.');
  }

  // ------------------------------------------------------------------ beacon
  function makeGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 31);
    gradient.addColorStop(0, 'rgba(255, 232, 170, 0.95)');
    gradient.addColorStop(0.22, 'rgba(232, 194, 84, 0.55)');
    gradient.addColorStop(0.55, 'rgba(201, 162, 39, 0.16)');
    gradient.addColorStop(1, 'rgba(201, 162, 39, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const texture = new THREE.CanvasTexture(canvas);
    if ('colorSpace' in texture && THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  function buildBeacon() {
    if (state.beacon.group || !g.scene) return;
    const group = new THREE.Group();
    group.name = 'AM_RouteBeacon';
    group.visible = false;

    const beamMat = new THREE.MeshBasicMaterial({
      color: AMBER,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 1.45, 26, 18, 1, true),
      beamMat
    );
    beam.position.y = 13;
    beam.renderOrder = 2;
    group.add(beam);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffd97a,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.22, 29, 8, 1, true),
      coreMat
    );
    core.position.y = 14.5;
    core.renderOrder = 3;
    group.add(core);

    const markerMat = new THREE.MeshBasicMaterial({
      color: 0xffd77a,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), markerMat);
    marker.position.y = 3.8;
    marker.renderOrder = 4;
    group.add(marker);

    const ringMat = new THREE.MeshBasicMaterial({
      color: AMBER,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.028, 8, 48), ringMat);
    ring.position.y = 3.8;
    ring.rotation.x = Math.PI / 2;
    ring.renderOrder = 4;
    group.add(ring);

    const glowTex = makeGlowTexture();
    const glowMat = new THREE.SpriteMaterial({
      map: glowTex || null,
      color: 0xffdf94,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const glow = new THREE.Sprite(glowMat);
    glow.position.y = 3.8;
    glow.scale.set(3.2, 3.2, 1);
    glow.renderOrder = 3;
    group.add(glow);

    state.beacon.group = group;
    state.beacon.glow = glow;
    state.beacon.marker = marker;
    state.beacon.ring = ring;
    state.beacon.beamMat = beamMat;
    state.beacon.coreMat = coreMat;
    state.beacon.markerMat = markerMat;
    state.beacon.ringMat = ringMat;
    state.beacon.glowMat = glowMat;
    state.beacon.glowTex = glowTex;
    g.scene.add(group);
  }

  function beaconObjective() {
    return g.vehicleStarted ? OBJECTIVE_FARMHOUSE : OBJECTIVE_GARAGE;
  }

  function positionBeacon() {
    const group = state.beacon.group;
    if (!group) return;
    const objective = beaconObjective();
    const world = g.world;
    let y = 0;
    try {
      if (world && typeof world.heightAt === 'function') y = finite(world.heightAt(objective.x, objective.z), 0);
    } catch (err) { y = 0; }
    if (!state.beacon.target ||
        state.beacon.target.x !== objective.x ||
        state.beacon.target.z !== objective.z ||
        state.beacon.target.y !== y) {
      group.position.set(objective.x, y, objective.z);
      state.beacon.target = { x: objective.x, y, z: objective.z, label: objective.label };
    }
  }

  function toggleBeacon() {
    if (!g.started || g.paused || g.uiOpen || g.miloOpen) return;
    buildBeacon();
    if (!state.beacon.group) {
      safeToast('Route beacon unavailable.');
      return;
    }
    state.beacon.active = !state.beacon.active;
    state.beacon.group.visible = state.beacon.active;
    if (state.beacon.active) {
      positionBeacon();
      safeToast(`Route beacon lit — ${beaconObjective().label}.`, true);
    } else {
      safeToast('Route beacon off.');
    }
  }

  function updateBeacon(dt) {
    if (!state.beacon.active || !state.beacon.group) return;
    positionBeacon();
    state.beacon.elapsed += dt;
    const t = state.beacon.elapsed;

    const camera = g.camera;
    const camPos = camera && camera.position;
    const groupPos = state.beacon.group.position;
    let dist = 0;
    if (camPos && typeof camPos.distanceTo === 'function') {
      dist = camPos.distanceTo(groupPos);
    } else {
      const p = player();
      const pp = p && p.position;
      if (pp) dist = Math.hypot(finite(pp.x, 0) - groupPos.x, finite(pp.z, 0) - groupPos.z);
    }

    // Subtle with distance: never quite disappears, but fades out toward the horizon.
    const far = THREE.MathUtils.clamp(1 - (dist - 28) / 330, 0.24, 1);
    const pulse = 0.8 + Math.sin(t * 1.65) * 0.2;

    if (state.beacon.beamMat) state.beacon.beamMat.opacity = 0.15 * far * pulse;
    if (state.beacon.coreMat) state.beacon.coreMat.opacity = 0.28 * far * pulse;
    if (state.beacon.markerMat) state.beacon.markerMat.opacity = 0.9 * far;
    if (state.beacon.ringMat) state.beacon.ringMat.opacity = 0.6 * far * pulse;
    if (state.beacon.glowMat) state.beacon.glowMat.opacity = 0.55 * far * pulse;

    if (state.beacon.marker) {
      state.beacon.marker.position.y = 3.8 + Math.sin(t * 1.2) * 0.22;
      state.beacon.marker.rotation.y += dt * 0.65;
    }
    if (state.beacon.ring) {
      state.beacon.ring.position.y = state.beacon.marker ? state.beacon.marker.position.y : 3.8;
      state.beacon.ring.rotation.z += dt * 0.4;
    }
    if (state.beacon.glow) {
      state.beacon.glow.position.y = state.beacon.marker ? state.beacon.marker.position.y : 3.8;
      const scale = 3.2 + Math.sin(t * 1.65) * 0.18;
      state.beacon.glow.scale.set(scale, scale, 1);
    }
  }

  function disposeBeacon() {
    const b = state.beacon;
    if (b.group && g.scene) {
      try { g.scene.remove(b.group); } catch (err) { /* no-op */ }
    }
    if (b.group) {
      b.group.traverse((obj) => {
        if (obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            if (mat.map && typeof mat.map.dispose === 'function') mat.map.dispose();
            if (typeof mat.dispose === 'function') mat.dispose();
          }
        }
      });
    }
    if (b.glowTex && typeof b.glowTex.dispose === 'function') b.glowTex.dispose();
    b.group = null;
    b.glow = null;
    b.marker = null;
    b.ring = null;
    b.beamMat = null;
    b.coreMat = null;
    b.markerMat = null;
    b.ringMat = null;
    b.glowMat = null;
    b.glowTex = null;
    b.active = false;
  }

  // ------------------------------------------------------------------ tick
  function trackDistance() {
    const p = player();
    const pos = p && p.position;
    if (!pos) {
      state.stats.lastPos = null;
      return;
    }
    const x = finite(pos.x, NaN);
    const z = finite(pos.z, NaN);
    if (!Number.isFinite(x) || !Number.isFinite(z)) {
      state.stats.lastPos = null;
      return;
    }
    const last = state.stats.lastPos;
    if (!last) {
      state.stats.lastPos = { x, z };
      return;
    }
    const step = Math.hypot(x - last.x, z - last.z);
    // Ignore teleports / load jumps, but count normal walking and driving.
    if (step < 25) state.stats.distance += step;
    last.x = x;
    last.z = z;
  }

  function enforceModalHold() {
    if (!state.photo.active && !state.log.active) return;
    if (!g.started || g.paused) {
      if (state.photo.active) exitPhoto({ restorePointer: false });
      if (state.log.active) closeLog({ restorePointer: false });
      return;
    }
    if (!g.uiOpen) setUiOpen(true);
    const p = player();
    if (p && p.enabled) setPlayerEnabled(false);
  }

  function tick(dt) {
    try {
      const safeDt = Math.min(Math.max(finite(dt, 0), 0), 0.1);
      enforceModalHold();
      trackDistance();
      if (g.started) {
        updateDiscovery();
        updateTracksHeard();
      }
      if (state.beacon.active) updateBeacon(safeDt);

      if (state.photo.active && nowMs() - state.photo.lastReadout > 220) {
        state.photo.lastReadout = nowMs();
        refreshPhotoReadout();
      }
      if (state.log.active && nowMs() - state.log.lastRefresh > 180) {
        state.log.lastRefresh = nowMs();
        refreshLog();
      }
    } catch (err) {
      // Never let extras break the main game loop.
    }
  }

  // ------------------------------------------------------------------ keys
  function onKeyDown(event) {
    if (state.disposed) return;
    // Leave browser/OS shortcuts (Ctrl/Cmd/Alt combos) alone.
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const code = event.code;
    try {
      if (state.photo.active) {
        if (code === 'Escape' || code === 'KeyO') {
          consume(event);
          exitPhoto();
          return;
        }
        if (code === 'Enter' || code === 'Space') {
          consume(event);
          capturePhoto();
          return;
        }
        if (GAME_KEYS.test(code)) consume(event);
        return;
      }

      if (state.log.active) {
        if (code === 'Escape' || code === 'KeyY') {
          consume(event);
          closeLog();
          return;
        }
        if (GAME_KEYS.test(code)) consume(event);
        return;
      }

      if (code === 'KeyO') {
        if (canEnterPhoto()) {
          consume(event);
          enterPhoto();
        }
        return;
      }

      if (code === 'KeyY') {
        if (canEnterLog()) {
          consume(event);
          enterLog();
        }
        return;
      }

      if (code === 'KeyB') {
        if (canUseWorldKeys()) {
          consume(event);
          toggleBeacon();
        }
        return;
      }
    } catch (err) {
      // Swallow only our own errors.
    }
  }

  // ------------------------------------------------------------------ fallback loop
  function fallbackLoop(now) {
    if (state.disposed || state.externalTicker) return;
    const dt = Math.max(0, Math.min((now - state.fallbackLast) / 1000, 0.1));
    state.fallbackLast = now;
    tick(dt);
    state.fallbackFrame = window.requestAnimationFrame(fallbackLoop);
  }

  // ------------------------------------------------------------------ install
  injectStyles();
  window.addEventListener('keydown', onKeyDown, true);

  // If the integrator hasn't wired update(dt) yet, keep the beacon/readouts alive.
  if (typeof window.requestAnimationFrame === 'function') {
    state.fallbackFrame = window.requestAnimationFrame(fallbackLoop);
  }

  return {
    update(dt) {
      if (state.disposed) return;
      state.externalTicker = true;
      tick(dt);
    },

    dispose() {
      if (state.disposed) return;
      if (state.photo.active) exitPhoto({ restorePointer: false });
      if (state.log.active) closeLog({ restorePointer: false });
      state.disposed = true;
      if (state.fallbackFrame && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(state.fallbackFrame);
      }
      window.removeEventListener('keydown', onKeyDown, true);
      disposeBeacon();
      if (state.photo.root) {
        state.photo.root.remove();
        state.photo.root = null;
      }
      if (state.log.root) {
        state.log.root.remove();
        state.log.root = null;
      }
      if (state.styleEl) {
        state.styleEl.remove();
        state.styleEl = null;
      }
      document.body.classList.remove(BODY_PHOTO, BODY_LOG);
    },
  };
}
