import { ITEMS, JOURNAL } from './content.js';

const $ = (id) => document.getElementById(id);

export class GameUI {
  constructor(handlers = {}) {
    this.h = handlers;
    this.inventoryEntries = [];
    this.selectedItem = -1;
    this.journalEntries = [];
    this.selectedJournal = null;
    this.panel = null;
    this.paused = false;
    this.miloOpen = false;
    this.toastTimers = [];
    this.promptText = '';
    this.crosshairActive = false;
    this.bind();
  }

  bind() {
    $('btn-new').onclick = () => this.h.newGame?.();
    $('btn-continue').onclick = () => this.h.continueGame?.();
    $('btn-resume').onclick = () => this.h.resume?.();
    $('btn-save').onclick = () => this.h.save?.();
    $('btn-load').onclick = () => this.h.load?.();
    $('btn-settings').onclick = () => this.h.openSettings?.();
    $('btn-map').onclick = () => this.h.openMap?.();
    $('btn-soundtrack').onclick = () => this.h.openSoundtrack?.();
    $('btn-soundtrack-pause').onclick = () => this.h.openSoundtrack?.();
    $('ost-prev').onclick = () => this.h.soundtrackPrev?.();
    $('ost-next').onclick = () => this.h.soundtrackNext?.();
    $('ost-toggle').onclick = () => this.h.soundtrackToggle?.();
    $('ost-shuffle').onclick = () => this.h.soundtrackShuffle?.();
    $('ost-repeat').onclick = () => this.h.soundtrackRepeat?.();
    $('ost-file').onchange = (e) => { this.h.addMusicFiles?.(e.target.files); e.target.value = ''; };
    $('btn-quit').onclick = () => this.h.quit?.();
    $('btn-use-item').onclick = () => { if (this.selectedItem >= 0) this.h.useItem?.(this.selectedItem); };
    $('btn-drop-item').onclick = () => { if (this.selectedItem >= 0) this.h.dropItem?.(this.selectedItem); };
    document.querySelectorAll('.close-panel').forEach((b) => {
      b.onclick = () => this.h.closePanel?.();
    });
    $('btn-install-battery').onclick = () => this.h.installBattery?.();
    $('btn-add-fuel').onclick = () => this.h.addFuel?.();
    $('btn-truck-radio').onclick = () => this.h.truckRadio?.();
    $('btn-start-engine').onclick = () => this.h.startEngine?.();
    $('set-bob').onchange = (e) => this.h.setHeadBob?.(e.target.checked);
    $('set-sens').oninput = (e) => this.h.setSensitivity?.(parseFloat(e.target.value));
    $('set-audio').oninput = (e) => this.h.setAudio?.(parseFloat(e.target.value));
    $('set-music').oninput = (e) => this.h.setMusic?.(parseFloat(e.target.value));
    $('set-scale').oninput = (e) => this.h.setScale?.(parseFloat(e.target.value));
    $('set-preset').onchange = (e) => this.h.setPreset?.(e.target.value);
    $('btn-fullscreen').onclick = () => this.h.toggleFullscreen?.();
    const milo = $('milo');
    let dragging = false, lastX = 0, lastY = 0;
    milo.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    milo.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      this.h.miloDrag?.(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX; lastY = e.clientY;
    });
  }

  setHudVisible(v) {
    $('hud').classList.toggle('hidden', !v);
  }

  hideLoading() {
    $('loading').classList.add('hidden');
  }

  showMenu(hasSave) {
    $('menu').classList.remove('hidden');
    $('pause').classList.add('hidden');
    $('btn-continue').disabled = !hasSave;
    this.setHudVisible(false);
    this.setPointerLockHint(false);
  }

  hideMenu() { $('menu').classList.add('hidden'); }

  clearToasts() {
    const box = $('toasts');
    if (box) box.innerHTML = '';
  }

  startPlaying() {
    this.setHudVisible(true);
    $('menu').classList.add('hidden');
    $('pause').classList.add('hidden');
    this.panel = null;
    this.closeAllPanels();
    setTimeout(() => $('interaction-hint').classList.remove('show'), 4000);
  }

  setObjective(text, meta = '') {
    $('objective-text').textContent = text;
    $('objective-meta').textContent = meta;
  }

  setClock(day, hour) {
    const h = Math.floor(hour);
    const m = Math.floor((hour - h) * 60);
    $('clock').textContent = `DAY ${day}  ·  ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
  }

  setVitals(health, food, water) {
    $('num-health').textContent = Math.round(health);
    $('num-food').textContent = Math.round(food);
    $('num-water').textContent = Math.round(water);
    $('bar-health').style.width = `${health}%`;
    $('bar-food').style.width = `${food}%`;
    $('bar-water').style.width = `${water}%`;
    $('bar-health').style.background = health < 28 ? 'var(--red)' : '';
  }

  setPrompt(text, active = true) {
    const wrap = $('prompt');
    if (!text) {
      wrap.classList.remove('show');
      this.promptText = '';
      this.crosshairActive = false;
      $('crosshair').classList.remove('active');
      return;
    }
    if (text !== this.promptText) {
      this.promptText = text;
      const parts = text.split('—');
      if (parts.length > 1 && /^[A-Z]$/.test(parts[0].trim())) {
        $('prompt-text').textContent = parts.slice(1).join('—').trim();
        wrap.querySelector('kbd').textContent = parts[0].trim();
      } else {
        $('prompt-text').textContent = text;
      }
    }
    wrap.classList.add('show');
    this.crosshairActive = true;
    $('crosshair').classList.add('active');
  }

  setPointerLockHint(show) {
    $('interaction-hint').classList.toggle('show', show);
  }

  toast(text, gold = false) {
    if (!text) return;
    const box = $('toasts');
    const el = document.createElement('div');
    el.className = 'toast' + (gold ? ' gold' : '');
    el.textContent = text;
    box.appendChild(el);
    while (box.children.length > 4) box.removeChild(box.firstChild);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .35s ease'; setTimeout(() => el.remove(), 400); }, 3600);
  }

  setCompass(angle, distance, label = '') {
    $('compass-arrow').style.transform = `rotate(${angle}rad)`;
    const card = ((angle * 180 / Math.PI) + 360) % 360;
    $('compass-card').textContent = distance < 6 ? 'HERE' : (label || 'N');
  }

  setVehicleHud(visible, status = null, speed = 0) {
    $('vehicle-hud').classList.toggle('hidden', !visible);
    $('crosshair').classList.toggle('vehicle', visible);
    if (visible && status) {
      $('speed-number').textContent = Math.abs(Math.round(speed * 3.6));
      $('v-fuel').textContent = `${Math.round(status.fuel * 100)}%`;
      $('v-battery').textContent = `${Math.round(status.battery * 100)}%`;
      $('v-engine').textContent = `${Math.round(status.engine * 100)}%`;
    }
  }

  openPause() {
    $('pause').classList.remove('hidden');
    this.closeAllPanels(false);
    this.paused = true;
    this.setHudVisible(false);
    this.setPointerLockHint(false);
  }

  closePause() {
    $('pause').classList.add('hidden');
    this.paused = false;
    this.setHudVisible(true);
  }

  openPanel(name) {
    this.closeAllPanels(false);
    this.panel = name;
    const el = name === 'vehicle' ? $('vehicle-panel') : $(name);
    if (el) el.classList.remove('hidden');
    this.setHudVisible(false);
    this.setPointerLockHint(false);
  }

  closePanel(keepHud = false) {
    if (this.panel) {
      const el = this.panel === 'vehicle' ? $('vehicle-panel') : $(this.panel);
      if (el) el.classList.add('hidden');
    }
    this.panel = null;
    if (!keepHud && !this.paused && !this.miloOpen && $('menu').classList.contains('hidden')) this.setHudVisible(true);
  }

  closeAllPanels(keepHud = false) {
    ['pack', 'journal', 'vehicle-panel', 'settings', 'soundtrack', 'map'].forEach((id) => $(id).classList.add('hidden'));
    this.panel = null;
    if (!keepHud && !this.paused && !this.miloOpen && $('menu').classList.contains('hidden')) this.setHudVisible(true);
  }

  renderPack(inventory) {
    this.inventoryEntries = inventory.entries();
    const grid = $('pack-grid');
    grid.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const item = this.inventoryEntries[i];
      const btn = document.createElement('button');
      btn.className = 'pack-slot' + (item ? '' : ' empty') + (i === this.selectedItem ? ' selected' : '');
      btn.innerHTML = `<span class="slot-index">${String(i + 1).padStart(2,'0')}</span>
        <span class="slot-icon ${item && item.id === 'milo' ? 'milo' : ''}">${item ? item.glyph : '·'}</span>
        <span class="slot-name">${item ? item.name : 'EMPTY'}</span>
        ${item && item.count > 1 ? `<span class="slot-qty">×${item.count}</span>` : ''}`;
      if (item) btn.onclick = () => { this.selectedItem = i; this.renderPack(inventory); this.h.selectItem?.(i); };
      grid.appendChild(btn);
    }
    $('pack-count').textContent = `${this.inventoryEntries.length} / 20`;
    if (this.selectedItem < 0 || !this.inventoryEntries[this.selectedItem]) this.selectedItem = this.inventoryEntries.length ? 0 : -1;
    this.renderItemDetail();
  }

  renderItemDetail() {
    const item = this.inventoryEntries[this.selectedItem];
    if (!item) {
      $('item-category').textContent = 'EMPTY';
      $('item-name').textContent = 'Nothing';
      $('item-desc').textContent = 'The rest of the pack is empty.';
      $('item-visual').innerHTML = '';
      $('btn-use-item').disabled = true;
      $('btn-drop-item').disabled = true;
      return;
    }
    $('item-category').textContent = item.category;
    $('item-name').textContent = item.name;
    $('item-desc').textContent = item.desc;
    $('item-visual').innerHTML = `<span class="glyph">${item.glyph}</span>`;
    const labels = { battery: 'INFO', fuel: 'INFO', photo: 'READ', milo: 'HOLD' };
    $('btn-use-item').textContent = labels[item.id] || 'USE';
    $('btn-use-item').disabled = false;
    $('btn-drop-item').disabled = item.id === 'milo' || item.id === 'battery' || item.id === 'fuel';
  }

  openPack(inventory) {
    this.renderPack(inventory);
    this.openPanel('pack');
  }

  openJournal(entries, selectedId = null) {
    this.journalEntries = entries;
    this.selectedJournal = selectedId || entries[0]?.id || null;
    const list = $('journal-list');
    list.innerHTML = '';
    if (!entries.length) {
      const p = document.createElement('div');
      p.style.cssText = 'font-family:var(--serif);font-style:italic;color:var(--paper-dim);padding:20px 4px;font-size:14px;';
      p.textContent = 'Nothing worth keeping. Yet.';
      list.appendChild(p);
    }
    entries.forEach((e) => {
      const b = document.createElement('button');
      b.className = 'journal-item' + (e.id === this.selectedJournal ? ' active' : '');
      b.innerHTML = `${e.title}<small>${e.kicker || ''}</small>`;
      b.onclick = () => { this.selectedJournal = e.id; this.openJournal(entries, e.id); };
      list.appendChild(b);
    });
    $('journal-count').textContent = `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`;
    this.renderJournalReader();
    this.openPanel('journal');
  }

  renderJournalReader() {
    const e = this.journalEntries.find((x) => x.id === this.selectedJournal);
    const image = $('jr-image');
    if (!e) {
      $('jr-kicker').textContent = 'SELECT AN ENTRY';
      $('jr-title').textContent = '';
      $('jr-body').textContent = 'The pages are still blank.';
      image.classList.add('hidden');
      return;
    }
    $('jr-kicker').textContent = e.kicker || 'FROM THE ROAD';
    $('jr-title').textContent = e.title;
    $('jr-body').textContent = e.body;
    if (e.art === 'photo' || e.art === 'drawing') {
      image.classList.remove('hidden');
      image.innerHTML = '';
      const canvas = document.createElement('canvas');
      canvas.width = 480; canvas.height = 360;
      const ctx = canvas.getContext('2d');
      if (e.art === 'photo') this.drawPhoto(ctx, 480, 360); else this.drawDrawing(ctx, 480, 360);
      image.appendChild(canvas);
    } else {
      image.classList.add('hidden');
    }
  }

  drawPhoto(ctx, w, h) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * .6);
    sky.addColorStop(0, '#7d7869'); sky.addColorStop(1, '#b8ad91');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#59645c'; ctx.beginPath(); ctx.moveTo(0, h * .58); ctx.lineTo(w * .3, h * .42); ctx.lineTo(w * .55, h * .58); ctx.fill();
    ctx.fillStyle = '#3b4740'; ctx.fillRect(0, h * .58, w, h * .42);
    for (let i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(220,215,195,.22)'; ctx.beginPath(); ctx.moveTo(0, h * .63 + i * 10); ctx.lineTo(w, h * .63 + i * 10 + (Math.random() * 4 - 2)); ctx.stroke(); }
    // figures
    ctx.fillStyle = '#2b2822'; ctx.beginPath(); ctx.arc(w * .42, h * .43, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(w * .38, h * .47, 34, 92);
    ctx.fillStyle = '#71644c'; ctx.beginPath(); ctx.arc(w * .57, h * .54, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(w * .54, h * .57, 23, 55);
    ctx.fillStyle = '#d8d2c4'; ctx.fillRect(w * .55, h * .54, 22, 13);
    // border and scratches
    ctx.fillStyle = 'rgba(238,232,214,.9)'; ctx.fillRect(0, 0, w, 16); ctx.fillRect(0, h - 16, w, 16); ctx.fillRect(0, 0, 16, h); ctx.fillRect(w - 16, 0, 16, h);
    ctx.strokeStyle = 'rgba(245,240,225,.25)'; ctx.beginPath(); ctx.moveTo(60, h - 30); ctx.lineTo(w - 40, 30); ctx.stroke();
  }

  drawDrawing(ctx, w, h) {
    ctx.fillStyle = '#d8d1b9'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#53603f'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(15, h - 70); ctx.lineTo(w - 15, h - 75); ctx.stroke();
    const cols = ['#40576e', '#7a4138', '#4b6a3f'];
    for (let i = 0; i < 3; i++) {
      const x = 100 + i * 72, y = h - 120;
      ctx.strokeStyle = cols[i]; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(x, y - 70, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - 48); ctx.lineTo(x, y); ctx.lineTo(x - 26, y + 35); ctx.moveTo(x, y); ctx.lineTo(x + 28, y + 38); ctx.stroke();
    }
    ctx.strokeStyle = '#7a4138'; ctx.lineWidth = 6; ctx.strokeRect(255, 170, 135, 55);
    ctx.strokeRect(255, 135, 44, 32);
    ctx.fillStyle = '#242a1d'; ctx.font = 'bold 26px Arial'; ctx.fillText('MILO', 310, 115);
    ctx.strokeStyle = '#c59d2e'; ctx.beginPath(); ctx.arc(405, 80, 32, 0, Math.PI * 2); ctx.stroke();
  }

  openVehicle(vehicle, inventory) {
    this.refreshVehicle(vehicle, inventory);
    this.openPanel('vehicle');
  }

  refreshVehicle(vehicle, inventory) {
    const c = vehicle.condition;
    const pct = (v) => `${Math.round(v * 100)}%`;
    for (const [key, val] of [['battery', c.battery], ['fuel', c.fuel], ['engine', c.engine], ['tyres', c.tyres], ['body', c.body]]) {
      $('stat-' + key).style.width = pct(val);
      $('stat-' + key + '-num').textContent = pct(val);
    }
    $('truck-status-label').textContent = vehicle.engineOn ? 'ENGINE RUNNING' : (vehicle.occupied ? 'IN THE CAB' : 'ENGINE OFF');
    $('truck-location').textContent = vehicle.occupied ? 'IN THE CAB' : 'INSPECTION';
    const hasBattery = inventory.has('battery');
    const hasFuel = inventory.has('fuel');
    const bBtn = $('btn-install-battery');
    bBtn.disabled = !hasBattery || c.battery > 0.5;
    bBtn.textContent = c.battery > 0.5 ? 'BATTERY INSTALLED' : 'INSTALL BATTERY';
    const fBtn = $('btn-add-fuel');
    fBtn.disabled = !hasFuel || c.fuel > 0.95;
    fBtn.textContent = c.fuel > 0.95 ? 'TANK FULL' : 'ADD FUEL';
    const sBtn = $('btn-start-engine');
    sBtn.disabled = vehicle.engineOn || !vehicle.canDrive;
    sBtn.textContent = vehicle.engineOn ? 'ENGINE RUNNING' : 'START ENGINE';

    let note = '';
    if (c.battery <= 0.05) {
      note = hasBattery
        ? 'You have a replacement battery. Install it, then add fuel.'
        : 'The battery is flat. A spare is in the Harlow garage, 100 m north. Follow the gold marker.';
    } else if (c.fuel <= 0.01) {
      note = hasFuel
        ? 'The battery is in. Add the fuel can.'
        : 'The battery is in, but the tank is dry. The fuel can is in the Harlow garage.';
    } else if (!vehicle.engineOn) {
      note = 'Battery and fuel are ready. Press R or START ENGINE.';
    } else {
      note = 'Engine running. Press E to exit. She sounds rough, but she is alive.';
    }
    $('vehicle-note').textContent = vehicle.engineOn ? 'The whole cab trembles. It has been a long time.' : 'The keys are in the ignition.';
    $('vehicle-hint').textContent = note;
    if (vehicle.engineOn) $('vehicle-note').textContent = 'The whole cab trembles. It has been a long time.';
  }

  openSettings() {
    $('settings').classList.remove('hidden');
    this.panel = 'settings';
  }

  openSoundtrack(state) {
    this.renderSoundtrack(state);
    this.openPanel('soundtrack');
  }

  openMap(data) {
    this.mapData = data;
    this.openPanel('map');
    this.drawMap();
  }

  drawMap() {
    const canvas = $('map-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const d = this.mapData;
    if (!d) return;
    const b = d.bounds || { minX: -70, maxX: 70, minZ: -30, maxZ: 310 };
    const pad = 62;
    const s = Math.min((w - pad * 2) / (b.maxX - b.minX), (h - pad * 2) / (b.maxZ - b.minZ));
    const ox = (w - (b.maxX - b.minX) * s) / 2;
    const oz = (h - (b.maxZ - b.minZ) * s) / 2;
    const px = (x) => ox + (x - b.minX) * s;
    const py = (z) => h - oz - (z - b.minZ) * s;

    ctx.fillStyle = '#0a0d08';
    ctx.fillRect(0, 0, w, h);

    // faint grid, 25 m
    ctx.strokeStyle = 'rgba(216,210,196,.055)';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(b.minX / 25) * 25; x <= b.maxX; x += 25) {
      ctx.beginPath(); ctx.moveTo(px(x), py(b.minZ)); ctx.lineTo(px(x), py(b.maxZ)); ctx.stroke();
    }
    for (let z = Math.ceil(b.minZ / 25) * 25; z <= b.maxZ; z += 25) {
      ctx.beginPath(); ctx.moveTo(px(b.minX), py(z)); ctx.lineTo(px(b.maxX), py(z)); ctx.stroke();
    }

    // the old highway
    const roadX = 0;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#24261f';
    ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(px(roadX), py(-24)); ctx.lineTo(px(roadX), py(302)); ctx.stroke();
    ctx.strokeStyle = '#4c5043';
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(px(roadX), py(-24)); ctx.lineTo(px(roadX), py(302)); ctx.stroke();
    ctx.strokeStyle = 'rgba(201,162,39,.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([9, 11]);
    ctx.beginPath(); ctx.moveTo(px(roadX), py(-24)); ctx.lineTo(px(roadX), py(302)); ctx.stroke();
    ctx.setLineDash([]);

    // side roads
    ctx.strokeStyle = '#393c31';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(px(0), py(100)); ctx.lineTo(px(14.5), py(102)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px(0), py(210)); ctx.lineTo(px(-20), py(222)); ctx.stroke();

    const kindColor = { camp: '#d9b47b', garage: '#e0c15a', home: '#d8d2c4', barn: '#b07a5a', tower: '#9aa3a0', field: '#8f9c8a' };
    const marker = (x, z, label, kind, align = 'left') => {
      const sx = px(x), sy = py(z);
      ctx.fillStyle = kindColor[kind] || '#c9c2b0';
      ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(10,13,8,.7)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = '600 17px "Courier New", monospace';
      ctx.fillStyle = 'rgba(226,220,203,.86)';
      ctx.textAlign = align;
      ctx.fillText(label, sx + (align === 'left' ? 13 : -13), sy + 5);
    };

    (d.points || []).forEach((p) => marker(p.x, p.z, p.label, p.kind, p.x > 20 ? 'right' : 'left'));

    // objective diamond
    if (d.objective) {
      const sx = px(d.objective.x), sy = py(d.objective.z);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = '#e0c15a';
      ctx.lineWidth = 2;
      ctx.strokeRect(-7, -7, 14, 14);
      ctx.fillStyle = 'rgba(201,162,39,.25)';
      ctx.fillRect(-7, -7, 14, 14);
      ctx.restore();
      ctx.font = '600 15px "Courier New", monospace';
      ctx.fillStyle = '#e0c15a';
      ctx.textAlign = sx > w * 0.7 ? 'right' : 'left';
      ctx.fillText(d.objective.label || 'OBJECTIVE', sx + (sx > w * 0.7 ? -15 : 15), sy - 14);
    }

    // truck
    if (d.truck) {
      ctx.fillStyle = '#9aa38f';
      ctx.fillRect(px(d.truck.x) - 4, py(d.truck.z) - 4, 8, 8);
      ctx.strokeStyle = '#0a0d08'; ctx.lineWidth = 1.5; ctx.strokeRect(px(d.truck.x) - 4, py(d.truck.z) - 4, 8, 8);
    }

    // player arrow
    if (d.player) {
      const sx = px(d.player.x), sy = py(d.player.z);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate((d.player.yaw || 0) - Math.PI);
      ctx.fillStyle = '#c9a227';
      ctx.beginPath (); ctx.moveTo(0, -11); ctx.lineTo(7.5, 8); ctx.lineTo(0, 4); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(8,10,7,.85)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }

    // compass
    ctx.font = '700 13px Georgia, serif';
    ctx.fillStyle = 'rgba(226,220,203,.75)';
    ctx.textAlign = 'center';
    ctx.fillText('N', w - 34, 38);
    ctx.beginPath(); ctx.moveTo(w - 34, 47); ctx.lineTo(w - 34, 66); ctx.strokeStyle = 'rgba(226,220,203,.25)'; ctx.lineWidth = 1; ctx.stroke();

    // scale bar
    const tenMeters = 10 * s;
    ctx.strokeStyle = 'rgba(226,220,203,.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(32, h - 32); ctx.lineTo(32 + tenMeters, h - 32); ctx.stroke();
    ctx.font = '9px "Courier New", monospace';
    ctx.fillStyle = 'rgba(226,220,203,.5)';
    ctx.textAlign = 'left';
    ctx.fillText('10 m', 32, h - 40);
  }

  setRadioLabel(on, title = '') {
    const b = $('btn-truck-radio');
    if (b) b.textContent = on ? `RADIO: ${title ? 'ON' : 'ON'}` : 'RADIO: OFF';
  }

  renderSoundtrack(state) {
    if (!state) return;
    const tracks = state.tracks || [];
    const list = $('ost-list');
    list.innerHTML = '';
    if (!tracks.length) {
      const p = document.createElement('div');
      p.style.cssText = 'font-family:var(--serif);font-style:italic;color:var(--paper-dim);padding:22px 6px;font-size:14px;';
      p.textContent = 'The score is still loading.';
      list.appendChild(p);
    }
    tracks.forEach((track, i) => {
      const row = document.createElement('button');
      row.className = 'ost-row' + (i === state.index ? ' active' : '');
      const mins = Math.floor((track.duration || 0) / 60);
      const secs = String(Math.round((track.duration || 0) % 60)).padStart(2, '0');
      row.innerHTML = `<span class="num">${i === state.index && state.playing ? '▶' : String(i + 1).padStart(2, '0')}</span>
        <span class="name">${track.title}</span>
        <span class="dur">${mins}:${secs}</span>`;
      row.onclick = () => this.h.playTrack?.(i);
      list.appendChild(row);
    });
    const current = tracks[state.index];
    $('ost-title').textContent = current ? current.title : 'The Road North';
    $('ost-state').textContent = state.playing ? 'NOW PLAYING' : 'PAUSED';
    $('ost-toggle').textContent = state.playing ? 'PAUSE' : 'PLAY';
    $('ost-shuffle').textContent = `SHUFFLE: ${state.shuffle ? 'ON' : 'OFF'}`;
    $('ost-repeat').textContent = `REPEAT: ${state.repeat ? 'ON' : 'OFF'}`;
    $('ost-meta').textContent = `${tracks.length} PIECES${state.shuffle ? ' · SHUFFLE' : ''}`;
    this.setTrackProgress(state.progress || 0);
    this.setNowPlaying(current, state.playing);
  }

  setTrackProgress(p) {
    const bar = $('ost-progress');
    if (bar) bar.style.width = `${Math.max(0, Math.min(1, p)) * 100}%`;
  }

  setNowPlaying(track, playing) {
    const chip = $('now-playing');
    if (!chip) return;
    if (!track) { chip.classList.add('hidden'); return; }
    chip.classList.remove('hidden');
    $('now-playing-text').textContent = `${playing ? '' : 'paused · '}${track.title}`;
  }

  openMilo(milo) {
    this.miloOpen = true;
    $('milo').classList.remove('hidden');
    this.setHudVisible(false);
    this.setPointerLockHint(false);
    this.setMiloStatus(milo.statusText());
  }

  closeMilo() {
    this.miloOpen = false;
    $('milo').classList.add('hidden');
    this.setHudVisible(true);
  }

  setMiloStatus(text) { $('milo-status').textContent = text; }

  updateSaveButton(hasSave) { $('btn-continue').disabled = !hasSave; }
}
