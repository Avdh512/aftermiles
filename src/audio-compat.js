// Compatibility layer so the game's existing call sites keep working with the
// richer AudioDirector. Adds the small, familiar SFX vocabulary (footsteps,
// pickups, doors, ignition, engine on/off) on top of the shared audio engine.

import { AudioDirector } from './audio.js';

const clamp01 = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(1, n));
};

export class GameAudio extends AudioDirector {
  constructor() {
    super();
    this.samples = {};
    this.samplesLoading = false;
    this.campfireNodes = null;
    this.cricketsNodes = null;
    this.soundtrack = null; // assigned by Soundtrack so we can duck the score
    this._engineState = null;
    this._engineDucked = false;
    this._ambientClock = 14;
  }

  setVolume(v) {
    this.setMasterVolume(v);
  }

  // ---------------------------------------------------------------- samples
  async loadSamples() {
    if (this.samplesLoading) return;
    this.samplesLoading = true;
    const names = [
      'footstep_grass', 'footstep_asphalt', 'pickup_metal', 'paper',
      'milo_beep', 'campfire_loop', 'rain_loop', 'wind_loop',
      'car_horn', 'gear_shift', 'brake_squeal', 'thunder_far', 'owl_night',
      'crickets_loop', 'crow_call', 'wind_gust', 'door_creak', 'metal_creak',
      'radio_tune_short', 'gravel_scuff',
    ];
    try {
      const ctx = this.ensure();
      if (!ctx) return;
      await Promise.all(names.map(async (name) => {
        if (this.samples[name]) return;
        try {
          const res = await fetch(`/audio/sfx/${name}.wav`);
          if (!res.ok) return;
          const data = await res.arrayBuffer();
          this.samples[name] = await ctx.decodeAudioData(data);
        } catch (error) {
          // optional; procedural fallbacks remain
        }
      }));
    } finally {
      this.samplesLoading = false;
    }
  }

  playSample(name, { gain = 1, rate = 1, loop = false, offset = 0, reverb = 0 } = {}) {
    if (!this.ctx || !this.samples[name]) return false;
    const src = this.ctx.createBufferSource();
    src.buffer = this.samples[name];
    src.loop = !!loop;
    src.playbackRate.value = Math.max(0.25, Math.min(4, Number(rate) || 1));
    const g = this.ctx.createGain();
    g.gain.value = Math.max(0, Number(gain) || 0);
    const dest = this.sfxGain || this.master;
    src.connect(g).connect(dest);
    if (reverb > 0 && this.reverb) {
      const send = this.ctx.createGain();
      send.gain.value = Math.max(0, Math.min(1, reverb));
      g.connect(send).connect(this.reverb);
    }
    try {
      const maxOffset = Math.max(0, src.buffer.duration - 0.01);
      src.start(0, Math.max(0, Math.min(offset, maxOffset)));
    } catch (error) {
      return false;
    }
    return true;
  }

  // ------------------------------------------------------------ tiny helpers
  _tone({ f0, f1 = f0, duration = 0.2, level = 0.02, type = 'sine', delay = 0, attack = 0.01 } = {}) {
    if (!this.ctx) return false;
    const now = this.ctx.currentTime + Math.max(0, delay);
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(1, f0), now);
    if (f1 && f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(1, f1), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), now + Math.max(0.004, attack));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.02, duration));
    osc.connect(gain).connect(this.sfxGain || this.master);
    osc.start(now);
    osc.stop(now + duration + 0.03);
    return true;
  }

  _noiseSwell({
    duration = 2.4, gain = 0.06, type = 'lowpass', freq = 600, freqEnd = 0,
    q = 0.7, attack = 0.4, release = 1.4, reverb = 0,
  } = {}) {
    if (!this.ctx || !this.noiseBuffer) return false;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(Math.max(20, freq), now);
    filter.Q.value = q;
    if (freqEnd > 0 && freqEnd !== freq) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), now + Math.max(0.02, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(attack + 0.05, attack + release));
    const dest = this.ambienceGain || this.sfxGain || this.master;
    src.connect(filter).connect(g).connect(dest);
    if (reverb > 0 && this.reverb) {
      const send = this.ctx.createGain();
      send.gain.value = Math.max(0, Math.min(1, reverb));
      g.connect(send).connect(this.reverb);
    }
    src.start(now);
    src.stop(now + attack + release + 0.08);
    return true;
  }

  _scuff(force = 1) {
    const f = Math.max(0.2, Math.min(1.6, Number(force) || 1));
    if (this.playSample('gravel_scuff', { gain: 0.12 + f * 0.1, rate: 0.85 + Math.random() * 0.35 })) return;
    this.click(0.16 * f);
  }

  // ------------------------------------------------------------------- SFX
  uiClick() {
    this.ensure();
    this.click(0.8);
  }

  footstep(surface = 'grass', force = 1) {
    if (!this.ctx) return;
    const f = Math.max(0.15, Math.min(1.6, Number(force) || 0.6));
    const s = String(surface || 'grass').toLowerCase();
    let sample = 'footstep_grass';
    let baseGain = 0.3;
    let baseRate = 0.98;
    let solid = false;
    if (/asphalt|road|concrete|pavement|stone/.test(s)) {
      sample = 'footstep_asphalt'; baseGain = 0.34; baseRate = 1.02; solid = true;
    } else if (/gravel|dirt|sand|dust/.test(s)) {
      sample = 'footstep_asphalt'; baseGain = 0.31; baseRate = 1.08;
    } else if (/wood|deck|board|plank/.test(s)) {
      solid = true; baseGain = 0.26;
    } else if (/metal|steel|tin/.test(s)) {
      solid = true; baseGain = 0.28;
    } else if (/grass|leaf|moss|forest/.test(s)) {
      baseGain = 0.28; baseRate = 0.94;
    }

    const vol = baseGain * (0.58 + f * 0.42) * (0.9 + Math.random() * 0.2);
    const rate = Math.max(0.7, baseRate * (1.05 - f * 0.09) + (Math.random() - 0.5) * 0.07);

    if (!solid && this.playSample(sample, { gain: vol, rate })) {
      if (f > 0.78 && Math.random() < 0.22) this._scuff(f);
      return;
    }

    // Wood / metal landings and the pre-load fallback.
    this.thud(0.16 + f * 0.14);
    if (solid) this.click(0.18 + f * 0.12);
    if (f > 0.78 && Math.random() < 0.2) this._scuff(f * 0.8);
  }

  pickup(kind = 'metal') {
    this.ensure();
    if (this.playSample('pickup_metal', { gain: 0.45, rate: kind === 'battery' ? 0.8 : 1 })) {
      if (kind === 'battery') this.beep(180, 0.08, 0.02, 'triangle');
      return;
    }
    this.chime();
  }

  paper() {
    this.ensure();
    if (this.playSample('paper', { gain: 0.5, rate: 0.95 + Math.random() * 0.1 })) return;
    this.click(0.6);
  }

  door() {
    this.ensure();
    this.thud(0.75);
    this.click(0.3);
  }

  drink() {
    this.ensure();
    for (let i = 0; i < 3; i++) this.beep(210 + i * 32, 0.1, 0.016, 'sine');
  }

  eat() {
    this.ensure();
    for (let i = 0; i < 3; i++) this.beep(90 + i * 12, 0.08, 0.018, 'triangle');
  }

  bird() {
    this.ensure();
    if (!this.ctx) return;
    const night = this.night || 0;
    if (night > 0.6) {
      if (this.playSample('owl_night', { gain: 0.34, rate: 0.95 + Math.random() * 0.1, reverb: 0.18 })) return;
    } else if (night > 0.3 && Math.random() < 0.55) {
      if (this.playSample('crow_call', { gain: 0.3, rate: 0.94 + Math.random() * 0.12, reverb: 0.1 })) return;
    } else if (Math.random() < 0.1) {
      if (this.playSample('crow_call', { gain: 0.22, rate: 1.02 + Math.random() * 0.1, reverb: 0.1 })) return;
    }
    this.birdChirp();
  }

  campfire(level = 0) {
    this.ensure();
    if (!this.ctx) return;
    const target = clamp01(level);
    if (target <= 0.0001 && !this.campfireNodes) return;

    if (!this.campfireNodes) {
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      gain.connect(this.ambienceGain || this.master);
      let src;
      let filter = null;
      let lfo = null;
      let base = 0.09;

      if (this.samples['campfire_loop']) {
        src = this.ctx.createBufferSource();
        src.buffer = this.samples['campfire_loop'];
        src.loop = true;
        src.connect(gain);
        src.start();
        base = 0.5;
      } else {
        src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 720;
        filter.Q.value = 0.6;
        // Slow flutter so the procedural fire breathes.
        lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.83;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.22;
        lfo.connect(lfoGain).connect(gain.gain);
        src.connect(filter).connect(gain);
        src.start();
        lfo.start();
      }
      this.campfireNodes = { gain, src, filter, lfo, base };
    }

    const n = this.campfireNodes;
    const now = this.ctx.currentTime;
    const dest = target * (n.base || 0.5);
    n.gain.gain.cancelScheduledValues(now);
    n.gain.gain.setTargetAtTime(dest, now, target > 0 ? 0.45 : 0.8);
  }

  // -------------------------------------------------------------- new sfx
  horn() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('car_horn', { gain: 0.5, rate: 0.97 + Math.random() * 0.06 })) return;
    // Fallback: a short, slightly detuned two-tone horn.
    this._tone({ f0: 370, duration: 0.55, level: 0.05, type: 'sawtooth', attack: 0.012 });
    this._tone({ f0: 466, duration: 0.55, level: 0.038, type: 'square', attack: 0.014 });
  }

  gearShift() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('gear_shift', { gain: 0.42, rate: 0.94 + Math.random() * 0.12 })) return;
    this.click(0.35);
    this.thud(0.22);
  }

  brakeSqueal() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('brake_squeal', { gain: 0.32, rate: 0.92 + Math.random() * 0.1 })) return;
    this._tone({ f0: 2250, f1: 2080, duration: 0.7, level: 0.02, type: 'sine', attack: 0.04 });
    this._tone({ f0: 2820, f1: 2580, duration: 0.62, level: 0.012, type: 'sine', attack: 0.05 });
  }

  thunder() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('thunder_far', { gain: 0.55, rate: 0.96 + Math.random() * 0.08, reverb: 0.28 })) return;
    this._noiseSwell({
      duration: 3.4, gain: 0.13, type: 'lowpass', freq: 170, freqEnd: 70,
      q: 0.5, attack: 0.5, release: 2.8, reverb: 0.3,
    });
    this.thud(0.4);
  }

  owl() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('owl_night', { gain: 0.4, rate: 0.95 + Math.random() * 0.1, reverb: 0.2 })) return;
    this._tone({ f0: 405, f1: 352, duration: 0.46, level: 0.02, type: 'sine', delay: 0.05, attack: 0.1 });
    this._tone({ f0: 388, f1: 322, duration: 0.62, level: 0.017, type: 'sine', delay: 0.75, attack: 0.12 });
  }

  crickets(level = 0.5) {
    this.ensure();
    if (!this.ctx) return;
    const target = clamp01(level);

    if (!this.cricketsNodes) {
      if (target <= 0.0001) return;
      const gain = this.ctx.createGain();
      gain.gain.value = 0;
      gain.connect(this.ambienceGain || this.master);
      let src;
      let filter = null;
      let lfo = null;
      let base = 0.02;

      if (this.samples['crickets_loop']) {
        src = this.ctx.createBufferSource();
        src.buffer = this.samples['crickets_loop'];
        src.loop = true;
        src.connect(gain);
        src.start();
        base = 0.42;
      } else {
        src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        src.loop = true;
        filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 4600;
        filter.Q.value = 5.5;
        lfo = this.ctx.createOscillator();
        lfo.type = 'square';
        lfo.frequency.value = 8.7;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.32;
        lfo.connect(lfoGain).connect(gain.gain);
        src.connect(filter).connect(gain);
        src.start();
        lfo.start();
      }
      this.cricketsNodes = { gain, src, filter, lfo, base };
    }

    const n = this.cricketsNodes;
    const now = this.ctx.currentTime;
    n.gain.gain.cancelScheduledValues(now);
    n.gain.gain.setTargetAtTime(target * (n.base || 0.42), now, target > 0 ? 0.5 : 0.9);
  }

  crow() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('crow_call', { gain: 0.38, rate: 0.94 + Math.random() * 0.14, reverb: 0.12 })) return;
    this._tone({ f0: 545, f1: 340, duration: 0.28, level: 0.03, type: 'sawtooth', attack: 0.015 });
    this._tone({ f0: 575, f1: 360, duration: 0.22, level: 0.02, type: 'sawtooth', delay: 0.4, attack: 0.02 });
  }

  windGust() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('wind_gust', { gain: 0.38, rate: 0.97 + Math.random() * 0.06 })) return;
    this._noiseSwell({
      duration: 2.9, gain: 0.055, type: 'bandpass', freq: 430, freqEnd: 980,
      q: 0.5, attack: 0.7, release: 1.6,
    });
  }

  creak() {
    this.ensure();
    if (!this.ctx) return;
    const name = Math.random() < 0.55 ? 'door_creak' : 'metal_creak';
    if (this.playSample(name, { gain: 0.34, rate: 0.9 + Math.random() * 0.2, reverb: 0.12 })) return;
    this._tone({ f0: 210, f1: 145, duration: 0.9, level: 0.022, type: 'sawtooth', attack: 0.09 });
    this.click(0.2);
  }

  radioTuneShort() {
    this.ensure();
    if (!this.ctx) return;
    if (this.playSample('radio_tune_short', { gain: 0.4, rate: 0.96 + Math.random() * 0.08 })) return;
    this.radioTune();
  }

  // ---------------------------------------------------------------- vehicle
  start() {
    this.ensure();
    this.click(0.7);
    this.beep(48, 0.4, 0.03, 'sawtooth');
    this.thud(0.6);
  }

  _engineDuck(on) {
    if (this._engineDucked === on) return;
    this._engineDucked = on;
    this.soundtrack?.setEngineDucked?.(on);
  }

  _overrunCrackle(now, strength = 1) {
    if (!this.ctx || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 380 + Math.random() * 620;
    filter.Q.value = 1.4;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.0003, 0.018 * strength), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    src.connect(filter).connect(gain).connect(this.engineGain || this.sfxGain || this.master);
    src.start(now, Math.random() * 2.5, 0.06);
  }

  _gearAndOverrun(speed, throttle) {
    if (!this.ctx || !this.engineNodes) return;
    const now = this.ctx.currentTime;
    const st = this._engineState || (this._engineState = {
      lastSpeed: speed, lastThrottle: throttle, gear: 0, dipUntil: 0, lastShift: 0, crackleAt: 0,
    });

    // Fast game speed is in game units (roughly m/s); these thresholds give a
    // gear-ish 8 / 16 / 24 step as the truck climbs through the range.
    let gear = 0;
    for (const threshold of [8, 16, 24]) if (speed >= threshold) gear += 1;
    if (gear > st.gear && now - st.lastShift > 1.0) {
      st.dipUntil = now + 0.24;
      st.lastShift = now;
    }
    st.gear = gear;

    let dip = 1;
    if (now < st.dipUntil) {
      const p = 1 - (st.dipUntil - now) / 0.24; // 0 -> 1 across the dip
      dip = 0.5 + 0.5 * p;
    }

    const e = this.engineNodes;
    const rpm = 0.48 + Math.min(2.25, speed / 13) + throttle * 0.18;
    const baseGain = 0.035 + Math.min(0.08, speed * 0.0028) + Math.max(0, throttle) * 0.018;
    e.gain.gain.setTargetAtTime(baseGain * dip, now, 0.06);
    if (dip < 1) {
      e.filter.frequency.setTargetAtTime(
        (260 + rpm * 280 + Math.max(0, throttle) * 160) * (0.62 + 0.38 * dip),
        now,
        0.06,
      );
    }

    // Overrun on a closed throttle / deceleration: sparse, very quiet pops.
    const lifting = speed < st.lastSpeed - 0.015 && throttle <= 0.05;
    if (speed > 1 && (lifting || throttle < -0.2) && now - st.crackleAt > 0.14 && Math.random() < 0.22) {
      st.crackleAt = now;
      this._overrunCrackle(now, Math.min(1, 0.35 + speed * 0.03));
    }

    st.lastSpeed = speed;
    st.lastThrottle = throttle;
  }

  engine(on, health = 0.7, speed = 0, throttle = 0) {
    if (!on) {
      this._engineDuck(false);
      this._engineState = null;
      if (!this.engineNodes || !this.ctx) return;
      const e = this.engineNodes;
      const t = this.engineNodes;
      try {
        e.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12);
        if (this.tyreNodes) this.tyreNodes.tyreGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      } catch (error) { /* already stopped */ }
      setTimeout(() => {
        try {
          t.osc1.stop(); t.osc2.stop(); t.osc3.stop(); t.rumble.stop();
          if (this.tyreNodes) this.tyreNodes.tyre.stop();
        } catch (error) { /* ignore */ }
      }, 420);
      this.engineNodes = null;
      this.tyreNodes = null;
      return;
    }

    this.ensure();
    if (!this.engineNodes) this.startEngine();
    const s = Math.abs(Number(speed) || 0);
    this.updateEngine(s, throttle, false, true);
    this._engineDuck(true);
    this._gearAndOverrun(s, throttle);
  }

  radio(on) {
    this.ensure();
    if (on) this.radioTuneShort();
  }

  sleep() {
    this.ensure();
    this.thud(0.5);
  }

  // Extra ambience scheduling on top of AudioDirector.update. Safe to call
  // before ensure(): it simply waits for the context.
  update(dt = 0, state = {}) {
    if (!this.ctx) return;
    const step = Number.isFinite(dt) && dt > 0 ? Math.min(dt, 0.1) : 0;
    super.update(step, state || {});
    if (!step) return;

    this._ambientClock -= step;
    if (this._ambientClock > 0) return;
    this._ambientClock = 18 + Math.random() * 26;

    if (this.rain > 0.55) {
      if (Math.random() < 0.45) this.thunder();
      return;
    }
    if (this.night > 0.62) {
      if (Math.random() < 0.55) this.owl();
      return;
    }
    if (this.night > 0.35 && Math.random() < 0.3) {
      this.crow();
      return;
    }
    if (Math.random() < 0.3) this.windGust();
    else this.bird();
  }

  // Optional door for the score API. The dedicated Soundtrack player lives in
  // soundtrack.js; these keep any older call sites harmless.
  startMusic() {
    this.ensure();
    this.music?.play(0, { fromUser: false });
  }

  stopMusic() {
    this.music?.pause();
  }
}
