import * as THREE from 'three';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1);
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const smootherstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const distance2D = (a, b) => Math.hypot(a.x - b.x, (a.z ?? 0) - (b.z ?? 0));

export const angleLerp = (a, b, t) => {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
};

export const shortestAngle = (a, b) => {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
};

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(x, y) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

const wrap = (v, p) => {
  const m = v % p;
  return m < 0 ? m + p : m;
};

export function periodicNoise(x, y, period = 8) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const x0 = wrap(xi, period);
  const y0 = wrap(yi, period);
  const x1 = wrap(xi + 1, period);
  const y1 = wrap(yi + 1, period);
  const a = hash2(x0, y0);
  const b = hash2(x1, y0);
  const c = hash2(x0, y1);
  const d = hash2(x1, y1);
  return lerp(lerp(a, b, sx), lerp(c, d, sx), sy);
}

export function fbm(x, z, octaves = 4, period = 8) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let p = period;
  for (let i = 0; i < octaves; i++) {
    sum += periodicNoise(x * p, z * p, p) * amp;
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

export function canvas2D(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (draw) draw(ctx, width, height);
  return canvas;
}

export function canvasTexture(
  width,
  height,
  draw,
  { repeat = [1, 1], srgb = true, renderer = null, filter = THREE.LinearFilter } = {}
) {
  const canvas = canvas2D(width, height, draw);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  if (renderer) {
    tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  }
  tex.magFilter = filter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function makeTextTexture(
  main,
  sub = '',
  {
    width = 512,
    height = 256,
    bg = '#23342b',
    fg = '#e8dfc7',
    border = true,
    font = '600 66px Georgia, serif',
    subFont = '500 24px Arial, sans-serif',
    grain = true,
  } = {}
) {
  return canvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    if (border) {
      ctx.strokeStyle = fg;
      ctx.lineWidth = Math.max(3, w * 0.012);
      ctx.strokeRect(w * 0.035, h * 0.07, w * 0.93, h * 0.86);
    }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = font;
    ctx.fillText(main, w / 2, sub ? h * 0.43 : h * 0.52);
    if (sub) {
      ctx.globalAlpha = 0.78;
      ctx.font = subFont;
      ctx.fillText(sub, w / 2, h * 0.71);
      ctx.globalAlpha = 1;
    }
    if (grain) {
      for (let i = 0; i < 1700; i++) {
        const a = Math.random() * 0.07;
        ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,245,220,${a})` : `rgba(0,0,0,${a})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
      }
    }
  });
}

export function makeSpriteTexture(draw, size = 128) {
  return canvasTexture(size, size, draw, { repeat: [1, 1] });
}

export function makeRadialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, inner);
    g.addColorStop(0.38, inner.replace(/[\d.]+\)$/, '0.45)'));
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { srgb: true });
}

export function makeCloudTexture() {
  return canvasTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = w * (0.18 + Math.random() * 0.64);
      const y = h * (0.38 + Math.random() * 0.26);
      const rx = 30 + Math.random() * 90;
      const ry = 14 + Math.random() * 40;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
      g.addColorStop(0, `rgba(245,241,230,${0.13 + Math.random() * 0.12})`);
      g.addColorStop(0.6, `rgba(235,231,218,${0.05 + Math.random() * 0.06})`);
      g.addColorStop(1, 'rgba(230,225,210,0)');
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }, { srgb: true });
}

export function makeTextSprite(text, { color = '#e7d9b7', size = 48, font = 'Georgia, serif' } = {}) {
  const canvas = canvas2D(512, 128, (ctx, w, h) => {
    ctx.font = `600 ${size}px ${font}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, w / 2, h / 2);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3.4, 0.85, 1);
  return sprite;
}

export function formatDistance(meters) {
  if (!Number.isFinite(meters)) return '—';
  if (Math.abs(meters) >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.max(0, Math.round(meters / 10) * 10)} m`;
}

export function formatClock(hours) {
  const h = ((hours % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function sampleNoise1D(seed, x) {
  const i = Math.floor(x);
  const f = x - i;
  const a = Math.sin((i + seed) * 127.1) * 43758.5453;
  const b = Math.sin((i + 1 + seed) * 127.1) * 43758.5453;
  const aa = a - Math.floor(a);
  const bb = b - Math.floor(b);
  const t = f * f * (3 - 2 * f);
  return lerp(aa, bb, t);
}

export function gaussian(x, center, width) {
  const d = (x - center) / width;
  return Math.exp(-d * d);
}
