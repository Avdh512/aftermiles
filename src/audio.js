import { canvas2D, clamp } from './utils.js';

const SCALES = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
};

const CHORD_SHAPES = {
  min7: [0, 3, 7, 10],
  min: [0, 3, 7, 12],
  maj7: [0, 4, 7, 11],
  maj: [0, 4, 7, 12],
  sus: [0, 5, 7, 12],
  dom7: [0, 4, 7, 10],
};

const TRACK_DEFS = [
  {
    title: 'Miles of Dust',
    artist: 'Aftermiles',
    bpm: 72,
    root: 50,
    scale: 'minor',
    chords: [
      [0, 'min7'],
      [8, 'maj7'],
      [3, 'maj7'],
      [10, 'dom7'],
    ],
    duration: 216,
    style: 'dreamy',
    colors: ['#3e4b4b', '#c18b63', '#e9cba1'],
    seed: 11,
  },
  {
    title: 'Golden Hour',
    artist: 'June & the Pines',
    bpm: 84,
    root: 57,
    scale: 'major',
    chords: [
      [0, 'maj7'],
      [7, 'maj'],
      [9, 'min7'],
      [5, 'maj7'],
    ],
    duration: 192,
    style: 'indie',
    colors: ['#675465', '#d6976b', '#f2d1a0'],
    seed: 24,
  },
  {
    title: 'Still Water',
    artist: 'Northline',
    bpm: 60,
    root: 48,
    scale: 'lydian',
    chords: [
      [0, 'maj7'],
      [5, 'maj7'],
      [9, 'min7'],
      [7, 'sus'],
    ],
    duration: 248,
    style: 'ambient',
    colors: ['#30454e', '#789091', '#d5c9ad'],
    seed: 42,
  },
  {
    title: 'Old Village Lights',
    artist: 'Aftermiles',
    bpm: 76,
    root: 54,
    scale: 'minor',
    chords: [
      [0, 'min7'],
      [5, 'maj7'],
      [8, 'maj7'],
      [7, 'dom7'],
    ],
    duration: 204,
    style: 'lofi',
    colors: ['#3a3930', '#8d7357', '#d9bd88'],
    seed: 57,
  },
  {
    title: 'Eden',
    artist: 'The Quiet Orchard',
    bpm: 88,
    root: 55,
    scale: 'major',
    chords: [
      [0, 'maj7'],
      [7, 'maj'],
      [9, 'min7'],
      [5, 'maj7'],
    ],
    duration: 228,
    style: 'hopeful',
    colors: ['#3f5a43', '#8fa76b', '#f2d891'],
    seed: 72,
  },
  {
    title: 'Telephone Wires',
    artist: 'Low Halo',
    bpm: 68,
    root: 52,
    scale: 'dorian',
    chords: [
      [0, 'min7'],
      [5, 'maj'],
      [10, 'maj'],
      [3, 'maj7'],
    ],
    duration: 198,
    style: 'dreamy',
    colors: ['#384147', '#6b7770', '#c7ad82'],
    seed: 88,
  },
  {
    title: 'Northbound Static',
    artist: "Milo's Radio",
    bpm: 80,
    root: 59,
    scale: 'minor',
    chords: [
      [0, 'min7'],
      [8, 'maj7'],
      [5, 'min7'],
      [7, 'dom7'],
    ],
    duration: 176,
    style: 'lofi',
    colors: ['#273d3b', '#5e7d70', '#d4b477'],
    seed: 103,
  },
  {
    title: 'Pines in the Rearview',
    artist: 'Aftermiles',
    bpm: 74,
    root: 57,
    scale: 'minor',
    chords: [
      [0, 'min7'],
      [3, 'maj7'],
      [8, 'maj7'],
      [10, 'sus'],
    ],
    duration: 222,
    style: 'indie',
    colors: ['#3f4d43', '#826f5c', '#d7bd8a'],
    seed: 121,
  },
  {
    title: 'River Mile',
    artist: 'The Quiet Orchard',
    bpm: 64,
    root: 50,
    scale: 'lydian',
    chords: [
      [0, 'maj7'],
      [9, 'min7'],
      [5, 'maj7'],
      [7, 'sus'],
    ],
    duration: 242,
    style: 'ambient',
    colors: ['#344e51', '#6f8d86', '#d9cdb1'],
    seed: 139,
  },
  {
    title: 'Greenhouse Light',
    artist: 'Hollow Pines',
    bpm: 78,
    root: 55,
    scale: 'major',
    chords: [
      [0, 'maj7'],
      [5, 'maj7'],
      [9, 'min7'],
      [7, 'sus'],
    ],
    duration: 210,
    style: 'hopeful',
    colors: ['#3d5748', '#8aa36f', '#ecd18b'],
    seed: 157,
  },
  {
    title: 'Low Battery Lullaby',
    artist: "Milo's Radio",
    bpm: 56,
    root: 48,
    scale: 'major',
    chords: [
      [0, 'maj7'],
      [5, 'maj7'],
      [7, 'sus'],
      [9, 'min7'],
    ],
    duration: 184,
    style: 'ambient',
    colors: ['#31443d', '#758d78', '#d8c59e'],
    seed: 171,
  },
  {
    title: 'Cold Engine',
    artist: 'Aftermiles',
    bpm: 86,
    root: 50,
    scale: 'minor',
    chords: [
      [0, 'min'],
      [10, 'maj'],
      [8, 'maj7'],
      [7, 'dom7'],
    ],
    duration: 194,
    style: 'indie',
    colors: ['#2e3f44', '#66777a', '#caa77e'],
    seed: 188,
  },
  {
    title: 'The Long Way Home',
    artist: 'June & the Pines',
    bpm: 82,
    root: 52,
    scale: 'major',
    chords: [
      [0, 'maj7'],
      [9, 'min7'],
      [5, 'maj7'],
      [7, 'dom7'],
    ],
    duration: 234,
    style: 'dreamy',
    colors: ['#4a4b5d', '#ad7d73', '#efd1a5'],
    seed: 203,
  },
  {
    title: 'Last Light at Eden',
    artist: 'The Quiet Orchard',
    bpm: 70,
    root: 57,
    scale: 'mixolydian',
    chords: [
      [0, 'maj7'],
      [7, 'maj'],
      [5, 'maj7'],
      [10, 'maj'],
    ],
    duration: 260,
    style: 'hopeful',
    colors: ['#43544e', '#9a8c69', '#f4d89a'],
    seed: 219,
  },
  {
    title: 'Ashes, Then Rain',
    artist: 'Aftermiles',
    bpm: 66,
    root: 45,
    scale: 'minor',
    chords: [
      [0, 'min7'],
      [5, 'min7'],
      [8, 'maj7'],
      [10, 'dom7'],
    ],
    duration: 226,
    style: 'ambient',
    colors: ['#30373b', '#596b6c', '#b9a98d'],
    seed: 235,
  },
];

function midiToFreq(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCover(track) {
  const canvas = canvas2D(320, 320, (ctx, w, h) => {
    const [a, b, c] = track.colors;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, a);
    grad.addColorStop(0.62, b);
    grad.addColorStop(1, c);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const sun = ctx.createRadialGradient(w * 0.68, h * 0.45, 2, w * 0.68, h * 0.45, w * 0.28);
    sun.addColorStop(0, 'rgba(255,236,184,.92)');
    sun.addColorStop(0.25, 'rgba(255,220,158,.42)');
    sun.addColorStop(1, 'rgba(255,210,150,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Layered mountain silhouettes.
    const layers = [
      { y: 0.63, color: 'rgba(25,36,33,.33)', amp: 32, step: 0.12 },
      { y: 0.74, color: 'rgba(22,30,28,.56)', amp: 45, step: 0.09 },
      { y: 0.88, color: 'rgba(14,22,20,.82)', amp: 28, step: 0.06 },
    ];
    for (const layer of layers) {
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) {
        const y =
          h * layer.y +
          Math.sin(x * 0.027 + track.seed) * layer.amp * 0.4 +
          Math.sin(x * 0.011 + track.seed * 2) * layer.amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }

    // Road thread.
    ctx.strokeStyle = 'rgba(225,204,164,.48)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.49, h);
    ctx.bezierCurveTo(w * 0.52, h * 0.8, w * 0.4, h * 0.67, w * 0.48, h * 0.56);
    ctx.stroke();

    // Grain and a few stars.
    for (let i = 0; i < 1700; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,245,220,.035)' : 'rgba(0,0,0,.04)';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
    ctx.fillStyle = 'rgba(255,240,210,.55)';
    for (let i = 0; i < 24; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h * 0.45;
      ctx.fillRect(x, y, 1, 1);
    }
    ctx.fillStyle = 'rgba(235,225,204,.75)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('AFTERMILES RADIO', w - 16, h - 14);
    ctx.textAlign = 'left';
    ctx.fillText(String(track.seed).padStart(3, '0'), 16, h - 14);
  });
  return canvas.toDataURL('image/jpeg', 0.86);
}

export const TRACKS = TRACK_DEFS.map((def, i) => ({
  id: `builtin-${i}`,
  type: 'builtin',
  ...def,
  cover: makeCover(def),
}));

export class AudioDirector {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.engineGain = null;
    this.ambienceGain = null;
    this.sfxGain = null;
    this.reverb = null;
    this.noiseBuffer = null;
    this.engineNodes = null;
    this.tyreNodes = null;
    this.windNodes = null;
    this.rainNodes = null;
    this.volumes = { master: 0.82, music: 0.72, engine: 0.7, ambient: 0.7 };
    this.started = false;
    this.lastBird = 3;
    this.music = null;
    this.rain = 0;
    this.night = 0;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volumes.master;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.volumes.music;
      this.musicGain.connect(this.master);

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = this.volumes.engine;
      this.engineGain.connect(this.master);

      this.ambienceGain = this.ctx.createGain();
      this.ambienceGain.gain.value = this.volumes.ambient;
      this.ambienceGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.7;
      this.sfxGain.connect(this.master);

      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this.makeImpulse(2.6, 2.4);
      const wet = this.ctx.createGain();
      wet.gain.value = 0.34;
      this.reverb.connect(wet).connect(this.master);
      this.reverbReturn = wet;

      this.noiseBuffer = this.makeNoiseBuffer(4);
      this.startAmbience();
      this.music = new MusicEngine(this);
      this.music.onChange = () => {};
      this.started = true;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  makeNoiseBuffer(seconds = 3) {
    const rate = this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, Math.floor(rate * seconds), rate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.94 + white * 0.06;
      data[i] = last * 2.4 + white * 0.12;
    }
    return buffer;
  }

  makeImpulse(duration = 2.5, decay = 2.2) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let channel = 0; channel < 2; channel++) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  setMasterVolume(v) {
    this.volumes.master = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.08);
  }

  setMusicVolume(v) {
    this.volumes.music = v;
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.08);
  }

  setEngineVolume(v) {
    this.volumes.engine = v;
    if (this.engineGain) this.engineGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.08);
  }

  setAmbientVolume(v) {
    this.volumes.ambient = v;
    if (this.ambienceGain) this.ambienceGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.08);
  }

  startAmbience() {
    if (!this.ctx || this.windNodes) return;
    const now = this.ctx.currentTime;

    const wind = this.ctx.createBufferSource();
    wind.buffer = this.noiseBuffer;
    wind.loop = true;
    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.045;
    wind.connect(windFilter).connect(windGain).connect(this.ambienceGain);
    wind.start(now);
    this.windNodes = { wind, windFilter, windGain };

    const rain = this.ctx.createBufferSource();
    rain.buffer = this.noiseBuffer;
    rain.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 2400;
    rainFilter.Q.value = 0.24;
    const rainGain = this.ctx.createGain();
    rainGain.gain.value = 0;
    rain.connect(rainFilter).connect(rainGain).connect(this.ambienceGain);
    rain.start(now);
    this.rainNodes = { rain, rainFilter, rainGain };
  }

  startEngine() {
    if (!this.ctx || this.engineNodes) return;
    const now = this.ctx.currentTime;
    const gain = this.ctx.createGain();
    gain.gain.value = 0;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 380;
    filter.Q.value = 1.2;

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 38;
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'square';
    osc2.frequency.value = 19;
    const osc3 = this.ctx.createOscillator();
    osc3.type = 'triangle';
    osc3.frequency.value = 77;
    const oscGain = this.ctx.createGain();
    oscGain.gain.value = 0.45;
    const rumble = this.ctx.createBufferSource();
    rumble.buffer = this.noiseBuffer;
    rumble.loop = true;
    const rumbleFilter = this.ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.value = 120;
    const rumbleGain = this.ctx.createGain();
    rumbleGain.gain.value = 0.18;

    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(oscGain).connect(filter);
    rumble.connect(rumbleFilter).connect(rumbleGain).connect(filter);
    filter.connect(gain).connect(this.engineGain);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    rumble.start(now);
    this.engineNodes = { gain, filter, osc1, osc2, osc3, rumble, oscGain, rumbleGain };

    // Tyre and gravel noise.
    const tyre = this.ctx.createBufferSource();
    tyre.buffer = this.noiseBuffer;
    tyre.loop = true;
    const tyreFilter = this.ctx.createBiquadFilter();
    tyreFilter.type = 'bandpass';
    tyreFilter.frequency.value = 900;
    tyreFilter.Q.value = 0.4;
    const tyreGain = this.ctx.createGain();
    tyreGain.gain.value = 0;
    tyre.connect(tyreFilter).connect(tyreGain).connect(this.ambienceGain);
    tyre.start(now);
    this.tyreNodes = { tyre, tyreFilter, tyreGain };
  }

  updateEngine(speed, throttle, offroad = false, on = true) {
    if (!this.ctx || !this.engineNodes) return;
    const now = this.ctx.currentTime;
    const s = Math.abs(speed);
    const rpm = 0.48 + Math.min(2.25, s / 13) + throttle * 0.18;
    const e = this.engineNodes;
    e.osc1.frequency.setTargetAtTime(31 + rpm * 23, now, 0.07);
    e.osc2.frequency.setTargetAtTime(16 + rpm * 11, now, 0.07);
    e.osc3.frequency.setTargetAtTime(67 + rpm * 46, now, 0.07);
    e.filter.frequency.setTargetAtTime(260 + rpm * 280 + throttle * 160, now, 0.12);
    e.gain.gain.setTargetAtTime(on ? 0.035 + Math.min(0.08, s * 0.0028) + throttle * 0.018 : 0, now, 0.2);
    if (this.tyreNodes) {
      this.tyreNodes.tyreGain.gain.setTargetAtTime(
        on ? clamp(s * 0.0032, 0, 0.07) * (offroad ? 1.7 : 1) : 0,
        now,
        0.12
      );
      this.tyreNodes.tyreFilter.frequency.setTargetAtTime(offroad ? 600 : 1100 + s * 12, now, 0.2);
    }
  }

  update(dt, state = {}) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const weather = state.weather || 'clear';
    this.night = state.night || 0;
    this.rain += ((weather === 'rain' ? 1 : 0) - this.rain) * Math.min(1, dt * 0.25);

    if (this.windNodes) {
      const windTarget = 0.035 + this.night * 0.012 + (weather === 'rain' ? 0.045 : 0);
      this.windNodes.windGain.gain.setTargetAtTime(windTarget, now, 0.4);
      this.windNodes.windFilter.frequency.setTargetAtTime(330 + this.rain * 300, now, 0.5);
    }
    if (this.rainNodes) {
      this.rainNodes.rainGain.gain.setTargetAtTime(this.rain * 0.055, now, 0.5);
      this.rainNodes.rainFilter.frequency.setTargetAtTime(1800 + this.rain * 1300, now, 0.5);
    }

    this.lastBird -= dt;
    if (this.lastBird <= 0) {
      this.lastBird = 8 + Math.random() * 18;
      if (this.night < 0.35 && this.rain < 0.4) this.birdChirp();
    }

    if (this.music) this.music.update(dt);
  }

  birdChirp() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + Math.random() * 0.1;
    const notes = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < notes; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const base = 1900 + Math.random() * 900;
      const at = now + i * 0.13;
      osc.frequency.setValueAtTime(base, at);
      osc.frequency.exponentialRampToValueAtTime(base * (1.18 + Math.random() * 0.2), at + 0.07);
      osc.frequency.exponentialRampToValueAtTime(base * 0.82, at + 0.15);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.013, at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0003, at + 0.18);
      osc.connect(gain).connect(this.ambienceGain);
      osc.start(at);
      osc.stop(at + 0.2);
    }
  }

  click(strength = 1) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1600;
    filter.Q.value = 1.6;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.035 * strength, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    src.connect(filter).connect(gain).connect(this.sfxGain);
    src.start(now, 0, 0.08);
  }

  thud(strength = 1) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.2);
    gain.gain.setValueAtTime(0.08 * strength, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  beep(freq = 660, duration = 0.11, level = 0.035, type = 'square') {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  chime() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const at = now + i * 0.14;
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.032, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0002, at + 1.5);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      gain.connect(this.reverb);
      osc.start(at);
      osc.stop(at + 1.6);
    });
  }

  radioTune() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(700, now);
    filter.frequency.exponentialRampToValueAtTime(3200, now + 0.18);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 0.37);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.015, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    src.connect(filter).connect(gain).connect(this.sfxGain);
    src.start(now, Math.random(), 0.42);
  }
}

export class MusicEngine {
  constructor(audio) {
    this.audio = audio;
    this.ctx = audio.ctx;
    this.tracks = TRACKS.map((track) => ({ ...track }));
    this.currentIndex = 0;
    this.playing = false;
    this.shuffle = false;
    this.elapsed = 0;
    this.voiceGain = null;
    this.reverbSend = null;
    this.step = 0;
    this.nextNoteTime = 0;
    this.playingStartedAt = 0;
    this.fileAudio = new Audio();
    this.fileAudio.preload = 'metadata';
    this.fileAudio.crossOrigin = 'anonymous';
    this.fileSource = null;
    this.filePlaying = false;
    this.fileElapsed = 0;
    this.fileDuration = 0;
    this.onChange = () => {};
    this.lastUiTick = 0;
    this.vinyl = this.createVinylNoise();
    this.fileAudio.addEventListener('ended', () => this.next());
    this.fileAudio.addEventListener('timeupdate', () => {
      this.fileElapsed = this.fileAudio.currentTime;
      this.fileDuration = this.fileAudio.duration || 0;
    });
    this.fileAudio.addEventListener('play', () => {
      this.filePlaying = true;
      this.onChange();
    });
    this.fileAudio.addEventListener('pause', () => {
      this.filePlaying = false;
      this.onChange();
    });
  }

  get current() {
    return this.tracks[this.currentIndex];
  }

  createVinylNoise() {
    const ctx = this.ctx;
    if (!ctx) return null;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let pop = 0;
    for (let i = 0; i < data.length; i++) {
      const hiss = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.00009) pop = (Math.random() * 2 - 1) * 0.15;
      pop *= 0.94;
      data[i] = hiss + pop;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 900;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(this.audio.musicGain);
    src.start();
    return { src, gain };
  }

  makeVoice() {
    if (this.voiceGain) {
      const old = this.voiceGain;
      old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      setTimeout(() => {
        try {
          old.disconnect();
        } catch (e) {}
      }, 1000);
    }
    const gain = this.ctx.createGain();
    gain.gain.value = 0.55;
    gain.connect(this.audio.musicGain);
    const send = this.ctx.createGain();
    send.gain.value = 0.25;
    gain.connect(send).connect(this.audio.reverb);
    this.voiceGain = gain;
    this.reverbSend = send;
  }

  play(index = this.currentIndex, { fromUser = true } = {}) {
    this.audio.ensure();
    if (!this.ctx) return;
    if (!this.tracks.length) return;
    if (index < 0 || index >= this.tracks.length) index = 0;
    if (this.currentIndex !== index || !this.playing) {
      this.currentIndex = index;
      this.startTrack();
    } else {
      this.resume();
    }
    if (fromUser) this.audio.radioTune();
    this.onChange();
  }

  startTrack() {
    const track = this.current;
    if (!track) return;
    if (track.type === 'file') {
      this.playFile(track);
      return;
    }
    this.stopFile();
    this.playing = true;
    this.elapsed = 0;
    this.step = 0;
    this.fileElapsed = 0;
    this.fileDuration = 0;
    this.playingStartedAt = this.ctx.currentTime;
    this.nextNoteTime = this.ctx.currentTime + 0.08;
    this.makeVoice();
    this.voiceGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.voiceGain.gain.exponentialRampToValueAtTime(0.55, this.ctx.currentTime + 0.7);
    if (this.vinyl) {
      const v = track.style === 'lofi' || track.style === 'dreamy' ? 0.55 : 0.28;
      this.vinyl.gain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.5);
    }
    this.onChange();
  }

  setPlaying(next) {
    if (next) this.play(this.currentIndex);
    else this.pause();
  }

  pause() {
    if (!this.ctx) return;
    if (this.current?.type === 'file') {
      this.fileAudio.pause();
      this.filePlaying = false;
      this.playing = false;
      this.onChange();
      return;
    }
    if (!this.playing) return;
    this.elapsed = this.ctx.currentTime - this.playingStartedAt;
    this.playing = false;
    if (this.voiceGain) this.voiceGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12);
    if (this.vinyl) this.vinyl.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    this.onChange();
  }

  resume() {
    if (!this.ctx) return;
    if (this.current?.type === 'file') {
      this.fileAudio.play().catch(() => {});
      return;
    }
    if (this.playing) return;
    this.playing = true;
    this.makeVoice();
    this.playingStartedAt = this.ctx.currentTime - this.elapsed;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    if (this.vinyl) this.vinyl.gain.gain.setTargetAtTime(0.35, this.ctx.currentTime, 0.4);
    this.onChange();
  }

  toggle() {
    if (this.playing || this.filePlaying) this.pause();
    else this.resume();
  }

  next() {
    if (!this.tracks.length) return;
    this.currentIndex = this.pickNext(1);
    this.startTrack();
    this.audio.radioTune();
  }

  prev() {
    if (!this.tracks.length) return;
    this.currentIndex = this.pickNext(-1);
    this.startTrack();
    this.audio.radioTune();
  }

  pickNext(direction) {
    if (this.shuffle) {
      let idx = this.currentIndex;
      if (this.tracks.length > 1) {
        while (idx === this.currentIndex) idx = Math.floor(Math.random() * this.tracks.length);
      }
      return idx;
    }
    return (this.currentIndex + direction + this.tracks.length) % this.tracks.length;
  }

  select(index) {
    if (index === this.currentIndex) {
      if (this.current?.type === 'file') {
        if (this.fileAudio.paused) this.fileAudio.play().catch(() => {});
        else this.fileAudio.pause();
      } else {
        this.toggle();
      }
      return;
    }
    this.currentIndex = index;
    this.startTrack();
    this.audio.radioTune();
  }

  playFile(track) {
    if (!track?.url) return;
    this.audio.ensure();
    this.stopSynth();
    this.currentIndex = this.tracks.indexOf(track);
    if (!this.fileSource) {
      this.fileSource = this.ctx.createMediaElementSource(this.fileAudio);
      this.fileSource.connect(this.audio.musicGain);
    }
    this.fileAudio.src = track.url;
    this.fileAudio.load();
    this.fileAudio.volume = 1;
    this.fileAudio.play().catch((error) => console.warn('Could not play file', error));
    this.playing = false;
    this.filePlaying = true;
    this.fileElapsed = 0;
    this.fileDuration = track.duration || 0;
    this.onChange();
  }

  stopFile() {
    if (this.fileAudio) {
      this.fileAudio.pause();
      this.fileAudio.removeAttribute('src');
      this.filePlaying = false;
    }
  }

  stopSynth() {
    if (this.voiceGain) this.voiceGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    this.playing = false;
    if (this.vinyl) this.vinyl.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
  }

  addFiles(files) {
    const added = [];
    for (const file of files) {
      if (!file.type.startsWith('audio/')) continue;
      const url = URL.createObjectURL(file);
      const clean = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      const track = {
        id: `file-${Date.now()}-${added.length}`,
        type: 'file',
        title: clean,
        artist: 'Your tape deck',
        duration: 0,
        url,
        cover: makeCover({ colors: ['#334447', '#807668', '#ceb890'], seed: 501 + added.length }),
        style: 'file',
      };
      this.tracks.push(track);
      added.push(track);
    }
    this.onChange();
    return added;
  }

  update() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const track = this.current;
    if (!track) return;

    if (track.type === 'file') {
      this.fileElapsed = this.fileAudio.currentTime || 0;
      this.fileDuration = this.fileAudio.duration || track.duration || 0;
      if (this.fileAudio.ended) this.next();
      return;
    }

    if (!this.playing) return;
    this.elapsed = now - this.playingStartedAt;
    if (this.elapsed >= track.duration) {
      this.next();
      return;
    }

    const stepDur = 60 / track.bpm / 4;
    while (this.nextNoteTime < now + 0.25) {
      this.scheduleStep(track, this.step, this.nextNoteTime, stepDur);
      this.step += 1;
      this.nextNoteTime += stepDur;
    }
  }

  scheduleStep(track, step, at, stepDur) {
    const bar = Math.floor(step / 16) % track.chords.length;
    const beat = step % 16;
    const [chordRoot, quality] = track.chords[bar];
    const scale = SCALES[track.scale] || SCALES.minor;
    const rng = seeded(track.seed + Math.floor(step / 32) * 17);
    const chord = (CHORD_SHAPES[quality] || CHORD_SHAPES.min7).map((n) => track.root + chordRoot + n);
    const style = track.style;
    const isAmbient = style === 'ambient';
    const isLofi = style === 'lofi';
    const isIndie = style === 'indie';
    const beatGain = isAmbient ? 0 : isLofi ? 0.62 : style === 'hopeful' ? 0.72 : 0.52;

    // Pads at the start of each bar, with a small overlap.
    if (beat === 0) {
      const padGain = isAmbient ? 0.058 : style === 'hopeful' ? 0.044 : 0.036;
      for (const note of chord) {
        this.pad(midiToFreq(note), at, stepDur * 16 * 1.05, padGain, style);
      }
      this.pad(midiToFreq(chord[0] - 12), at, stepDur * 16 * 1.08, padGain * 0.7, style);
    }

    // Bass pulse.
    if (beat === 0 || beat === 8 || (isLofi && beat === 6)) {
      this.bass(midiToFreq(chord[0] - 24), at, stepDur * (isAmbient ? 10 : 6.5), isAmbient ? 0.04 : 0.055);
    }

    // Plucked arpeggio / guitar figure.
    const arpPatterns = {
      dreamy: [0, 7, 12, 7, 16, 12, 7, 16],
      indie: [0, 12, 7, 16, 12, 4, 7, 12],
      lofi: [0, 7, 12, 7, 19, 12, 7, 4],
      ambient: [0, 12, 7, 16],
      hopeful: [0, 7, 12, 16, 12, 7, 19, 12],
    };
    const pattern = arpPatterns[style] || arpPatterns.dreamy;
    if (!isAmbient && beat % 2 === 0) {
      const idx = (beat / 2) % pattern.length;
      const note = track.root + chordRoot + pattern[idx];
      this.pluck(midiToFreq(note), at, stepDur * 2.2, style === 'hopeful' ? 0.025 : 0.018, style);
    }
    if (isAmbient && beat % 4 === 0) {
      const note = track.root + chordRoot + 12 + scale[(beat / 4 + bar) % scale.length];
      this.bell(midiToFreq(note), at, 2.4, 0.014);
    }

    // A simple, memorable melody enters after four bars.
    if (step >= 64 && beat % 4 === 0) {
      const melodyIndex = Math.floor((step + track.seed * 3) / 4) % 16;
      const melodyOffsets = [0, 2, 4, 2, 7, 4, 2, 0, 4, 7, 9, 7, 4, 2, 0, 2];
      const oct = melodyIndex > 11 ? 24 : 12;
      const mNote = track.root + melodyOffsets[melodyIndex] + oct;
      if (rng() > 0.32) {
        this.bell(midiToFreq(mNote), at, stepDur * 3.5, style === 'ambient' ? 0.009 : 0.011);
      }
    }

    // Kick, brushed snare, hat.
    if (beatGain > 0) {
      if (beat === 0 || beat === 8 || (isLofi && beat === 11)) {
        this.kick(at, beatGain);
      }
      if (beat === 4 || beat === 12) {
        this.snare(at, isLofi ? beatGain * 0.7 : beatGain * 0.52);
      }
      if ((isLofi || isIndie) && beat % 2 === 1) {
        this.hat(at, beatGain * 0.16);
      }
    }
  }

  pad(freq, at, duration, volume, style) {
    const ctx = this.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = style === 'ambient' ? 750 : 1050;
    filter.Q.value = 0.4;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + (style === 'ambient' ? 2.2 : 0.85));
    gain.gain.setValueAtTime(volume, at + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    filter.connect(gain).connect(this.voiceGain);
    for (const detune of [-7, 7]) {
      const osc = ctx.createOscillator();
      osc.type = style === 'lofi' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const local = ctx.createGain();
      local.gain.value = 0.5;
      osc.connect(local).connect(filter);
      osc.start(at);
      osc.stop(at + duration + 0.1);
    }
  }

  bass(freq, at, duration, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    sub.type = 'sine';
    osc.frequency.value = freq * 2;
    sub.frequency.value = freq;
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    const subGain = ctx.createGain();
    subGain.gain.value = 0.72;
    osc.connect(filter);
    sub.connect(subGain).connect(filter);
    filter.connect(gain).connect(this.voiceGain);
    osc.start(at);
    sub.start(at);
    osc.stop(at + duration + 0.05);
    sub.stop(at + duration + 0.05);
  }

  pluck(freq, at, duration, volume, style) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = style === 'indie' ? 'triangle' : 'sine';
    osc2.type = 'sine';
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2.002;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(style === 'lofi' ? 1900 : 3200, at);
    filter.frequency.exponentialRampToValueAtTime(700, at + duration);
    const g2 = ctx.createGain();
    g2.gain.value = 0.2;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(filter);
    osc2.connect(g2).connect(filter);
    filter.connect(gain).connect(this.voiceGain);
    osc.start(at);
    osc2.start(at);
    osc.stop(at + duration + 0.03);
    osc2.stop(at + duration + 0.03);
  }

  bell(freq, at, duration, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'sine';
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 1.006;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(volume, at + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    const g2 = ctx.createGain();
    g2.gain.value = 0.45;
    osc.connect(gain);
    osc2.connect(g2).connect(gain);
    gain.connect(this.voiceGain);
    gain.connect(this.reverbSend);
    osc.start(at);
    osc2.start(at);
    osc.stop(at + duration + 0.1);
    osc2.stop(at + duration + 0.1);
  }

  kick(at, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(105, at);
    osc.frequency.exponentialRampToValueAtTime(42, at + 0.16);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(0.07 * volume, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
    osc.connect(gain).connect(this.voiceGain);
    osc.start(at);
    osc.stop(at + 0.34);
  }

  snare(at, volume) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.audio.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1700;
    filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.04 * volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
    src.connect(filter).connect(gain).connect(this.voiceGain);
    src.start(at, Math.random() * 2, 0.22);
  }

  hat(at, volume) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.audio.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.035 * volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.045);
    src.connect(filter).connect(gain).connect(this.voiceGain);
    src.start(at, Math.random() * 2, 0.05);
  }

  getProgress() {
    const track = this.current;
    if (!track) return { elapsed: 0, duration: 1, progress: 0 };
    const elapsed = track.type === 'file' ? this.fileElapsed : this.elapsed;
    const duration = track.type === 'file' ? this.fileDuration || track.duration || 1 : track.duration;
    return {
      elapsed,
      duration,
      progress: clamp(elapsed / Math.max(1, duration), 0, 1),
    };
  }

  formatTime(seconds) {
    if (!Number.isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}
