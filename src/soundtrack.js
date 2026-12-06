// Original soundtrack player for AFTERMILES.
// Ten pieces written for this project (CC0), streamed from /audio/music.
// The Audio element is routed through the game's WebAudio master bus so the
// master and music sliders both apply.

const DUCK_3DB = 0.7079457843841379;

export class Soundtrack {
  constructor(audio) {
    this.audio = audio;
    this.tracks = [];
    this.index = 0;
    this.playing = false;
    this.shuffle = false;
    this.repeat = false;
    this.progress = 0;
    this.level = 0.7;
    this.gain = null;
    this.sourceNode = null;
    this.onChange = null;
    this.ready = false;
    this._ducked = false;
    this._engineDucked = false;
    this._pauseTimer = null;
    this.element = new Audio();
    this.element.preload = 'metadata';
    this.element.loop = false;
    this.element.crossOrigin = 'anonymous';
    this.element.addEventListener('ended', () => { if (this.repeat) this.play(this.index); else this.next(); });
    this.element.addEventListener('playing', () => { this.playing = true; this.emit(); });
    this.element.addEventListener('pause', () => { this.playing = false; this.emit(); });
    this.element.addEventListener('timeupdate', () => {
      const duration = this.element.duration || this.current()?.duration || 0;
      this.progress = duration ? Math.min(1, this.element.currentTime / duration) : 0;
      this.onProgress?.(this.progress);
    });
    this.element.addEventListener('error', () => {
      if (this.tracks.length) console.warn('[AFTERMILES] track failed:', this.current()?.file);
    });
    // Let the WebAudio layer find the score so engine-on can duck it.
    if (this.audio) this.audio.soundtrack = this;
  }

  async load() {
    try {
      const res = await fetch('/audio/music/tracklist.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(res.status);
      const list = await res.json();
      this.tracks = Array.isArray(list) ? list : [];
      this.ready = this.tracks.length > 0;
      if (this.ready && this.startRequested) {
        this.startRequested = false;
        this.play(this.index, { restart: false });
      }
    } catch (error) {
      console.warn('[AFTERMILES] soundtrack unavailable', error);
      this.tracks = [];
      this.ready = false;
    }
    this.emit();
    return this.ready;
  }

  attach() {
    if (this.gain || !this.ready) return;
    const ctx = this.audio.ensure();
    if (!ctx || !this.audio.master) return;
    this.sourceNode = ctx.createMediaElementSource(this.element);
    this.gain = ctx.createGain();
    this.gain.gain.value = 0;
    this.sourceNode.connect(this.gain).connect(this.audio.master);
    this.applyGain();
  }

  current() {
    return this.tracks[this.index] || null;
  }

  emit() {
    this.onChange?.({
      tracks: this.tracks,
      index: this.index,
      track: this.current(),
      playing: this.playing,
      shuffle: this.shuffle,
      repeat: this.repeat,
      progress: this.progress,
    });
  }

  url(track) {
    return track?.url || `/audio/music/${track.file}`;
  }

  _targetGain() {
    const ducked = this._ducked || this._engineDucked;
    return this.level * 0.5 * (ducked ? DUCK_3DB : 1);
  }

  // Equal-power-ish 0.35 s ramp used for pause / resume and soft ducks.
  _fade(target, seconds = 0.35) {
    if (!this.gain || !this.audio.ctx) return;
    const g = this.gain.gain;
    const now = this.audio.ctx.currentTime;
    const from = Number.isFinite(g.value) ? g.value : 0;
    const to = Math.max(0, target);
    try {
      g.cancelScheduledValues(now);
      g.setValueAtTime(from, now);
      const steps = 36;
      const curve = new Float32Array(steps);
      for (let i = 0; i < steps; i++) {
        const p = i / (steps - 1);
        curve[i] = from + (to - from) * Math.sin(p * Math.PI / 2);
      }
      g.setValueCurveAtTime(curve, now, Math.max(0.02, seconds));
    } catch (error) {
      // Safari / older implementations: fall back to a smooth target.
      g.setTargetAtTime(to, now, Math.max(0.04, seconds / 3));
    }
  }

  addFiles(fileList) {
    const files = [...(fileList || [])].filter((f) => f.type.startsWith('audio/'));
    if (!files.length) return 0;
    let added = 0;
    for (const file of files) {
      const title = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
      this.tracks.push({
        id: `local-${Date.now()}-${added}`,
        title: title || 'Local track',
        file: file.name,
        url: URL.createObjectURL(file),
        duration: 0,
        local: true,
      });
      added += 1;
    }
    this.ready = this.tracks.length > 0;
    this.emit();
    return added;
  }

  async play(index = this.index, { restart = true } = {}) {
    this.attach();
    if (this._pauseTimer) {
      clearTimeout(this._pauseTimer);
      this._pauseTimer = null;
    }
    if (!this.ready) { this.startRequested = true; return; }
    this.index = ((index % this.tracks.length) + this.tracks.length) % this.tracks.length;
    const track = this.current();
    if (!track) return;
    const want = this.url(track);
    const same = this.element.src.endsWith(want.replace(/^\//, '')) || this.element.getAttribute('src') === want;
    if (same) {
      if (restart) this.element.currentTime = 0;
      else if (!this.element.paused) {
        this.playing = true;
        this._fade(this._targetGain(), 0.35);
        this.emit();
        return;
      }
    } else {
      this.element.src = want;
    }
    try {
      await this.element.play();
      this.playing = true;
      this._fade(this._targetGain(), 0.35);
    } catch (error) {
      // Autoplay can still be blocked before a gesture; stay quiet and retry later.
      console.warn('[AFTERMILES] music blocked', error?.name || error);
    }
    this.emit();
  }

  pause() {
    this.playing = false;
    if (this.element.paused) {
      this.emit();
      return;
    }
    // Fade out before actually pausing so the score never cuts off.
    this._fade(0, 0.35);
    if (this._pauseTimer) clearTimeout(this._pauseTimer);
    this._pauseTimer = setTimeout(() => {
      this._pauseTimer = null;
      try {
        if (!this.element.paused) this.element.pause();
      } catch (error) { /* already paused */ }
    }, 370);
    this.emit();
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play(this.index, { restart: false });
  }

  next() {
    if (!this.ready) return;
    if (this.shuffle && this.tracks.length > 1) {
      let n = this.index;
      while (n === this.index) n = Math.floor(Math.random() * this.tracks.length);
      this.play(n);
    } else {
      this.play(this.index + 1);
    }
  }

  prev() {
    if (!this.ready) return;
    this.play(this.index - 1);
  }

  setVolume(v) {
    this.level = v;
    this.applyGain();
  }

  applyGain() {
    if (!this.gain || !this.audio.ctx) return;
    // Don't lift the gain while paused / fading out; play() ramps it back.
    if (this._pauseTimer || (!this.playing && this.element.paused)) return;
    // a little headroom; the master bus handles the rest
    this.gain.gain.setTargetAtTime(this._targetGain(), this.audio.ctx.currentTime, 0.15);
  }

  setDucked(ducked) {
    this._ducked = !!ducked;
    if (!this.gain || !this.audio.ctx) return;
    if (this._pauseTimer || (!this.playing && this.element.paused)) return;
    this._fade(this._targetGain(), 0.35);
  }

  // Called by GameAudio.engine() while the engine is running: a gentle 3 dB
  // duck so the score stays out of the way of the motor.
  setEngineDucked(ducked) {
    this._engineDucked = !!ducked;
    if (!this.gain || !this.audio.ctx) return;
    if (this._pauseTimer || (!this.playing && this.element.paused)) return;
    this._fade(this._targetGain(), 0.35);
  }
}
