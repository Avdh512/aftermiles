import { formatClock } from './utils.js';

const WEATHER_LABELS = {
  clear: 'CLEAR',
  mist: 'MIST',
  rain: 'RAIN',
  auto: 'CHANGING',
};

export class GameUI {
  constructor(handlers = {}) {
    this.handlers = handlers;
    this.el = {};
    this.routeDots = [];
    this.toastTimer = null;
    this.locationTimer = null;
    this.playlistTracks = [];
    this.currentTrackIndex = 0;
    this.musicPlaying = false;
    this._bindElements();
    this._buildRouteDots();
    this._bindEvents();
    this.openLoading();
    if (this.el['loading-percent']) this.el['loading-percent'].textContent = '0%';
  }

  _bindElements() {
    const ids = [
      'hud', 'menu', 'pause', 'radio', 'settings', 'milo-panel', 'arrival', 'quit', 'loading',
      'destination-card', 'route-number', 'destination-name', 'destination-distance', 'destination-note',
      'route-dots', 'clock', 'weather', 'temperature', 'mile-count', 'compass-arrow', 'speed-number',
      'speed-arc', 'gear', 'surface', 'mini-radio', 'mini-cover', 'mini-title', 'mini-artist',
      'mini-frequency', 'prompt', 'prompt-key', 'prompt-text', 'toast', 'location-banner',
      'location-kicker', 'location-title', 'arrival-flash', 'np-cover', 'np-title', 'np-artist',
      'np-source', 'np-progress', 'np-elapsed', 'np-duration', 'np-current', 'play-icon',
      'playlist-list', 'playlist-count', 'btn-play', 'btn-prev', 'btn-next', 'btn-shuffle',
      'btn-play', 'music-volume', 'file-input', 'spotify-embed-wrap', 'spotify-embed', 'btn-spotify-embed',
      'arrival-mile', 'arrival-name', 'arrival-description', 'arrival-stats', 'arrival-continue',
      'arrival-pause', 'loading-bar', 'loading-message', 'loading-percent', 'fade', 'cover-shell',
      'milo-battery', 'btn-milo-close', 'milo-reset', 'menu-time', 'set-master', 'set-music',
      'set-engine', 'set-ambient', 'set-time', 'set-weather', 'set-quality', 'set-shake',
    ];
    for (const id of ids) {
      this.el[id] = document.getElementById(id);
    }
    this.el.coverShell = document.querySelector('.cover-shell');
    this.el.radioMiniEq = this.el['mini-radio']?.querySelector('.eq');
  }

  _buildRouteDots() {
    const wrap = this.el['route-dots'];
    if (!wrap) return;
    wrap.innerHTML = '';
    this.routeDots = [];
    for (let i = 0; i < 4; i++) {
      const dot = document.createElement('i');
      dot.className = 'route-dot';
      wrap.appendChild(dot);
      this.routeDots.push(dot);
    }
  }

  _bindEvents() {
    const on = (id, event, handler) => {
      const el = this.el[id] || document.getElementById(id);
      if (el) el.addEventListener(event, handler);
    };

    on('btn-start', 'click', () => this.handlers.onStart?.());
    on('btn-resume', 'click', () => this.handlers.onResume?.());
    on('btn-menu-music', 'click', () => this.handlers.onOpenMusic?.('menu'));
    on('btn-menu-settings', 'click', () => this.handlers.onOpenSettings?.('menu'));
    on('btn-quit', 'click', () => this.handlers.onOpenQuit?.('menu'));
    on('btn-quit-return', 'click', () => this.handlers.onQuitReturn?.());
    on('btn-pause-music', 'click', () => this.handlers.onOpenMusic?.('pause'));
    on('btn-pause-settings', 'click', () => this.handlers.onOpenSettings?.('pause'));
    on('btn-pause-quit', 'click', () => this.handlers.onOpenQuit?.('pause'));
    on('btn-close-settings', 'click', () => this.handlers.onCloseSettings?.());
    on('btn-milo-close', 'click', () => this.handlers.onCloseMilo?.());
    on('milo-reset', 'click', () => this.handlers.onMiloReset?.());
    on('arrival-continue', 'click', () => this.handlers.onContinueArrival?.());
    on('arrival-pause', 'click', () => this.handlers.onArrivalPause?.());
    on('mini-radio', 'click', () => this.handlers.onOpenMusic?.('drive'));
    on('btn-play', 'click', () => this.handlers.onPlayPause?.());
    on('btn-prev', 'click', () => this.handlers.onPrev?.());
    on('btn-next', 'click', () => this.handlers.onNext?.());
    on('btn-shuffle', 'click', () => this.handlers.onShuffle?.());
    on('btn-spotify-embed', 'click', () => this.toggleSpotifyEmbed());
    on('set-master', 'input', (e) => this.handlers.onMasterVolume?.(Number(e.target.value)));
    on('set-music', 'input', (e) => this.handlers.onMusicVolume?.(Number(e.target.value)));
    on('set-engine', 'input', (e) => this.handlers.onEngineVolume?.(Number(e.target.value)));
    on('set-ambient', 'input', (e) => this.handlers.onAmbientVolume?.(Number(e.target.value)));
    on('music-volume', 'input', (e) => this.handlers.onMusicVolume?.(Number(e.target.value)));
    on('set-time', 'change', (e) => this.handlers.onTimeOfDay?.(e.target.value));
    on('set-weather', 'change', (e) => this.handlers.onWeather?.(e.target.value));
    on('set-quality', 'change', (e) => this.handlers.onQuality?.(e.target.value));
    on('set-shake', 'change', (e) => this.handlers.onCameraShake?.(e.target.checked));
    on('file-input', 'change', (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length) this.handlers.onFiles?.(files);
      e.target.value = '';
    });

    document.querySelectorAll('[data-close-radio]').forEach((button) => {
      button.addEventListener('click', () => this.handlers.onCloseRadio?.());
    });

    document.querySelectorAll('[data-milo-button]').forEach((button) => {
      button.addEventListener('click', () => {
        this.handlers.onMiloButton?.(Number(button.dataset.miloButton));
      });
    });

    if (this.el['playlist-list']) {
      this.el['playlist-list'].addEventListener('click', (event) => {
        const item = event.target.closest('[data-track-index]');
        if (!item) return;
        const index = Number(item.dataset.trackIndex);
        if (Number.isFinite(index)) this.handlers.onSelectTrack?.(index);
      });
    }

  }

  openLoading() {
    this.el.loading.classList.add('open');
  }

  setLoading(progress, message) {
    const p = Math.max(0, Math.min(1, progress));
    this.el['loading-bar'].style.width = `${Math.round(p * 100)}%`;
    this.el['loading-percent'].textContent = `${Math.round(p * 100)}%`;
    if (message) this.el['loading-message'].textContent = message;
  }

  hideLoading() {
    this.setLoading(1, 'Ready');
    setTimeout(() => {
      this.el.loading.classList.remove('open');
      this.el.loading.classList.add('hidden');
    }, 500);
  }

  showLoadingError(message) {
    this.el['loading-message'].textContent = message;
    this.el['loading-percent'].textContent = '!';
  }

  showMenu() {
    this._closeAll();
    this.el.menu.classList.add('open');
    this.hideHUD();
  }

  hideMenu() {
    this.el.menu.classList.remove('open');
  }

  showHUD() {
    this.el.hud.classList.remove('hidden');
    this.el.hud.style.opacity = '1';
    this.el.hud.style.pointerEvents = 'none';
  }

  hideHUD() {
    this.el.hud.classList.add('hidden');
  }

  showHUDInstant() {
    this.el.hud.classList.remove('hidden');
  }

  showPause() {
    this.el.pause.classList.remove('hidden');
    this.el.pause.classList.add('open');
  }

  hidePause() {
    this.el.pause.classList.remove('open');
  }

  showRadio() {
    this.el.radio.classList.remove('hidden');
    this.el.radio.classList.add('open');
    this.el.pause.classList.remove('open');
  }

  hideRadio() {
    this.el.radio.classList.remove('open');
  }

  showSettings() {
    this.el.settings.classList.remove('hidden');
    this.el.settings.classList.add('open');
    this.el.pause.classList.remove('open');
  }

  hideSettings() {
    this.el.settings.classList.remove('open');
  }

  showMilo() {
    this.el['milo-panel'].classList.remove('hidden');
    this.el['milo-panel'].classList.add('open');
  }

  hideMilo() {
    this.el['milo-panel'].classList.remove('open');
  }

  showArrival({ kicker, name, description, stats }) {
    this.el.arrival.classList.remove('hidden');
    this.el['location-banner'].classList.remove('visible');
    document.body.classList.add('arrival-open');
    if (kicker) this.el['arrival-mile'].textContent = kicker;
    this.el['arrival-name'].textContent = name;
    this.el['arrival-description'].textContent = description;
    this.el['arrival-stats'].textContent = stats;
    this.el.arrival.classList.add('open');
    this.el['arrival-flash'].classList.remove('flash');
    void this.el['arrival-flash'].offsetWidth;
    this.el['arrival-flash'].classList.add('flash');
  }

  hideArrival() {
    this.el.arrival.classList.remove('open');
    document.body.classList.remove('arrival-open');
  }

  setArrivalButton(label, showStay = true) {
    if (this.el['arrival-continue']) {
      this.el['arrival-continue'].innerHTML = `${escapeHtml(label)} <span>→</span>`;
    }
    if (this.el['arrival-pause']) {
      this.el['arrival-pause'].style.display = showStay ? '' : 'none';
    }
  }

  showQuit() {
    this.el.quit.classList.remove('hidden');
    this.el.quit.classList.add('open');
    this.el.pause.classList.remove('open');
  }

  hideQuit() {
    this.el.quit.classList.remove('open');
  }

  _closeAll() {
    for (const key of ['menu', 'pause', 'radio', 'settings', 'milo-panel', 'arrival', 'quit']) {
      this.el[key]?.classList.remove('open');
    }
  }

  setHUD({
    destination,
    routeNumber,
    distance,
    note,
    legIndex,
    completedLegs,
    clock,
    weather,
    temperature,
    miles,
    compass,
    speed,
    gear,
    surface,
    track,
    playing,
    prompt,
    paused,
  }) {
    if (destination) this.el['destination-name'].textContent = destination;
    if (routeNumber) this.el['route-number'].textContent = routeNumber;
    if (distance) this.el['destination-distance'].textContent = distance;
    if (note) this.el['destination-note'].textContent = note;
    if (this.routeDots.length) {
      this.routeDots.forEach((dot, i) => {
        dot.classList.toggle('done', i < completedLegs);
        dot.classList.toggle('active', i === legIndex);
      });
    }
    if (clock != null) this.el.clock.textContent = formatClock(clock);
    if (weather) this.el.weather.textContent = WEATHER_LABELS[weather] || weather.toUpperCase();
    if (temperature != null) this.el.temperature.textContent = temperature;
    if (miles != null) this.el['mile-count'].textContent = String(Math.floor(miles)).padStart(3, '0');
    if (compass != null) this.el['compass-arrow'].style.transform = `rotate(${compass}deg)`;
    if (speed != null) {
      this.el['speed-number'].textContent = Math.round(speed);
      const clamped = Math.max(0, Math.min(140, speed));
      const dash = 251 * (1 - clamped / 140);
      this.el['speed-arc'].style.strokeDashoffset = String(dash);
    }
    if (gear) this.el.gear.textContent = gear;
    if (surface) this.el.surface.textContent = surface.toUpperCase();
    if (track) this.updateMini(track, playing);
    if (prompt !== undefined) {
      if (prompt) this.setPrompt(prompt.key || 'E', prompt.text);
      else this.setPrompt(null, null);
    }
    if (paused != null) {
      this.el['mini-radio'].classList.toggle('paused', !playing);
    }
  }

  setPrompt(key, text) {
    if (!text) {
      this.el.prompt.classList.add('hidden');
      this.el.prompt.classList.remove('visible');
      return;
    }
    this.el['prompt-key'].textContent = key;
    this.el['prompt-text'].textContent = text;
    this.el.prompt.classList.remove('hidden');
    requestAnimationFrame(() => this.el.prompt.classList.add('visible'));
  }

  toast(text, duration = 2800) {
    if (!this.el.toast) return;
    this.el.toast.textContent = text;
    this.el.toast.classList.remove('hidden');
    this.el.toast.classList.add('visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.el.toast.classList.remove('visible');
    }, duration);
  }

  showLocation(kicker, title) {
    this.el['location-kicker'].textContent = kicker;
    this.el['location-title'].textContent = title;
    this.el['location-banner'].classList.add('visible');
    clearTimeout(this.locationTimer);
    this.locationTimer = setTimeout(() => {
      this.el['location-banner'].classList.remove('visible');
    }, 4200);
  }

  flashArrival() {
    this.el['arrival-flash'].classList.remove('flash');
    void this.el['arrival-flash'].offsetWidth;
    this.el['arrival-flash'].classList.add('flash');
  }

  setRain(active) {
    document.body.classList.toggle('is-raining', active);
  }

  setGrain(enabled) {
    document.body.classList.toggle('grain-on', enabled);
  }

  updateMini(track, playing) {
    if (!track) return;
    this.el['mini-cover'].src = track.cover || '';
    this.el['mini-title'].textContent = track.title;
    this.el['mini-artist'].textContent = track.artist;
    this.el['mini-radio'].classList.toggle('paused', !playing);
    if (this.el.radioMiniEq) this.el.radioMiniEq.style.opacity = playing ? '1' : '0.36';
  }

  updateNowPlaying(track, playing, progress = 0, elapsed = 0, duration = 0) {
    if (!track) return;
    this.el['np-cover'].src = track.cover || '';
    this.el['np-title'].textContent = track.title;
    this.el['np-artist'].textContent = track.artist;
    this.el['np-source'].textContent = track.type === 'file' ? 'YOUR TAPE' : 'BUILT-IN';
    this.el['np-progress'].style.width = `${Math.round(progress * 100)}%`;
    this.el['np-elapsed'].textContent = this.formatTime(elapsed);
    this.el['np-duration'].textContent = this.formatTime(duration);
    this.el['play-icon'].textContent = playing ? '❚❚' : '▶';
    this.el.coverShell?.classList.toggle('playing', playing);
    if (this.el['btn-shuffle']) this.el['btn-shuffle'].classList.toggle('active', this.shuffleActive);
    this.updateMini(track, playing);
  }

  formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  renderPlaylist(tracks, currentIndex, playing, shuffle = false) {
    this.playlistTracks = tracks;
    this.currentTrackIndex = currentIndex;
    this.musicPlaying = playing;
    this.shuffleActive = shuffle;
    if (!this.el['playlist-list']) return;
    this.el['playlist-count'].textContent = `${tracks.length} TRACKS`;
    const html = tracks.map((track, i) => {
      const active = i === currentIndex;
      const file = track.type === 'file';
      return `
        <button class="playlist-item ${active ? 'active' : ''}" data-track-index="${i}">
          <span class="playlist-num">${active ? (playing ? '►' : '❚❚') : String(i + 1).padStart(2, '0')}</span>
          <span class="playlist-copy">
            <span class="playlist-title">${escapeHtml(track.title)}</span>
            <span class="playlist-artist">${escapeHtml(track.artist)}${file ? ' · YOUR TAPE' : ''}</span>
          </span>
          <span class="playlist-duration">${track.duration ? this.formatTime(track.duration) : (file ? '—' : '')}</span>
        </button>
      `;
    }).join('');
    this.el['playlist-list'].innerHTML = html;
    if (this.el['btn-shuffle']) this.el['btn-shuffle'].classList.toggle('active', shuffle);
  }

  setPlayState(playing) {
    this.musicPlaying = playing;
    this.el['play-icon'].textContent = playing ? '❚❚' : '▶';
    this.el.coverShell?.classList.toggle('playing', playing);
  }

  setShuffle(active) {
    this.shuffleActive = active;
    this.el['btn-shuffle']?.classList.toggle('active', active);
  }

  toggleSpotifyEmbed() {
    const wrap = this.el['spotify-embed-wrap'];
    const iframe = this.el['spotify-embed'];
    if (iframe && !iframe.src) iframe.src = iframe.dataset.src;
    wrap.classList.toggle('hidden');
  }

  setMiloBattery(text) {
    if (this.el['milo-battery']) this.el['milo-battery'].textContent = text;
  }

  setMenuClock(clock) {
    if (this.el['menu-time']) this.el['menu-time'].textContent = `SOMEWHERE · ${formatClock(clock)}`;
  }

  setMusicVolume(value) {
    if (this.el['set-music']) this.el['set-music'].value = String(value);
    if (this.el['music-volume']) this.el['music-volume'].value = String(value);
  }

  setMasterVolume(value) {
    if (this.el['set-master']) this.el['set-master'].value = String(value);
  }

  setShake(value) {
    if (this.el['set-shake']) this.el['set-shake'].checked = value;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
