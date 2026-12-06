import * as THREE from 'three';

/*
 * atmosphere-extras.js
 * Cheap, additive set dressing for AFTERMILES: low mist banks, high cloud
 * sprites, camera-local motes and an optional rain point system.
 *
 * Wiring:
 *   import { createAtmosphere } from './atmosphere-extras.js';
 *   this.atmosphere = createAtmosphere(this.scene, this.camera, this.renderer);
 *   this.atmosphere.update(dt, this.night, this.weather || 'clear');
 *   this.atmosphere.dispose();
 */

const MIST_DAY = new THREE.Color('#c9d1c7');
const MIST_NIGHT = new THREE.Color('#8b9aa2');
const CLOUD_DAY = new THREE.Color('#e2ded2');
const CLOUD_NIGHT = new THREE.Color('#232c38');

const _color = new THREE.Color();

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function makeCanvasTexture(width, height, painter) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  painter(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/** A loose bank of soft blobs, meant to be stretched wide by a sprite. */
function makeMistTexture() {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    for (let i = 0; i < 11; i++) {
      const x = rand(30, w - 30);
      const y = rand(h * 0.38, h * 0.68);
      const rx = rand(34, 88);
      const ry = rand(9, 22);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, rx);
      g.addColorStop(0, 'rgba(246, 248, 242, 0.34)');
      g.addColorStop(0.42, 'rgba(240, 243, 237, 0.18)');
      g.addColorStop(0.78, 'rgba(232, 238, 232, 0.06)');
      g.addColorStop(1, 'rgba(228, 234, 228, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

/** Wide, very soft overcast sheets. */
function makeCloudTexture() {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    for (let i = 0; i < 7; i++) {
      const x = rand(38, w - 38);
      const y = rand(h * 0.32, h * 0.7);
      const rx = rand(56, 112);
      const ry = rand(18, 42);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      g.addColorStop(0, 'rgba(248, 247, 241, 0.30)');
      g.addColorStop(0.5, 'rgba(243, 242, 236, 0.14)');
      g.addColorStop(1, 'rgba(238, 238, 232, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
}

function wrap(v, span) {
  const size = span * 2;
  if (v > span) return v - size * Math.ceil((v - span) / size);
  if (v < -span) return v + size * Math.ceil((-span - v) / size);
  return v;
}

export function createAtmosphere(scene, camera, renderer) {
  void renderer; // accepted for API symmetry; nothing renderer-specific is needed.

  const group = new THREE.Group();
  group.name = 'atmosphere-extras';
  group.renderOrder = 1;
  scene.add(group);

  const textures = [];
  const materials = [];
  const geometries = [];

  const mistTex = makeMistTexture();
  const cloudTex = makeCloudTexture();
  textures.push(mistTex, cloudTex);

  /* ---------------------------------------------------------------- mist */
  const mistBanks = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: mistTex,
      color: MIST_DAY,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      depthTest: true,
      fog: true,
    });
    materials.push(mat);

    const sprite = new THREE.Sprite(mat);
    const height = rand(4.2, 7.4);
    const width = rand(18, 32);
    sprite.scale.set(width, height, 1);
    sprite.center.set(0.5, 0.4);
    group.add(sprite);

    mistBanks.push({
      sprite,
      offX: rand(-24, 24),
      offZ: rand(-52, 52),
      y: rand(0.35, 1.95),
      drift: rand(-0.22, -0.07),
      sway: rand(0.05, 0.13),
      phase: rand(0, Math.PI * 2),
      baseOpacity: rand(0.075, 0.17),
      baseScale: sprite.scale.clone(),
    });
  }

  /* --------------------------------------------------------------- clouds */
  const cloudSprites = [];
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.SpriteMaterial({
      map: cloudTex,
      color: CLOUD_DAY,
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
      depthTest: true,
      fog: true,
    });
    materials.push(mat);

    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(rand(74, 132), rand(24, 40), 1);
    group.add(sprite);

    cloudSprites.push({
      sprite,
      offX: rand(-210, 210),
      offZ: rand(-170, 240),
      y: rand(56, 86),
      drift: rand(0.18, 0.42),
      baseOpacity: rand(0.06, 0.12),
    });
  }

  /* ---------------------------------------------------------------- motes */
  const MOTE_COUNT = 150;
  const MOTE_SPAN = 11;
  const moteSeed = new Float32Array(MOTE_COUNT * 3);
  const moteSway = new Float32Array(MOTE_COUNT);
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(MOTE_COUNT * 3);
  for (let i = 0; i < MOTE_COUNT; i++) {
    const i3 = i * 3;
    moteSeed[i3] = rand(-MOTE_SPAN, MOTE_SPAN);
    moteSeed[i3 + 1] = rand(-0.6, 4.2);
    moteSeed[i3 + 2] = rand(-MOTE_SPAN, MOTE_SPAN);
    moteSway[i] = rand(0.7, 1.9);
    motePos[i3] = camera.position.x + moteSeed[i3];
    motePos[i3 + 1] = camera.position.y + moteSeed[i3 + 1];
    motePos[i3 + 2] = camera.position.z + moteSeed[i3 + 2];
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: 0xffecc8,
    size: 0.045,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    sizeAttenuation: true,
    fog: true,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  motes.renderOrder = 1;
  group.add(motes);
  geometries.push(moteGeo);
  materials.push(moteMat);

  /* ----------------------------------------------------------------- rain */
  const RAIN_COUNT = 700;
  const RAIN_SPAN_XZ = 16;
  const rainSeed = new Float32Array(RAIN_COUNT * 3);
  const rainSpeed = new Float32Array(RAIN_COUNT);
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(RAIN_COUNT * 3);
  for (let i = 0; i < RAIN_COUNT; i++) {
    const i3 = i * 3;
    rainSeed[i3] = rand(-RAIN_SPAN_XZ, RAIN_SPAN_XZ);
    rainSeed[i3 + 1] = rand(-3, 12);
    rainSeed[i3 + 2] = rand(-RAIN_SPAN_XZ, RAIN_SPAN_XZ);
    rainSpeed[i] = rand(7.5, 12.5);
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({
    color: 0xaebdc0,
    size: 0.075,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true,
    fog: true,
  });
  const rain = new THREE.Points(rainGeo, rainMat);
  rain.frustumCulled = false;
  rain.visible = false;
  rain.renderOrder = 1;
  group.add(rain);
  geometries.push(rainGeo);
  materials.push(rainMat);

  let elapsed = 0;
  let rainAmount = 0;

  function update(dt, night = 0, weather = 'clear') {
    const step = Math.min(Math.max(dt || 0, 0), 0.1);
    elapsed += step;
    const n = Math.min(Math.max(night, 0), 1);
    const cam = camera.position;

    /* rain fades in/out rather than snapping */
    const rainTarget = weather === 'rain' ? 1 : 0;
    rainAmount += (rainTarget - rainAmount) * Math.min(1, step * 1.8);

    /* mist */
    _color.copy(MIST_DAY).lerp(MIST_NIGHT, n * 0.8);
    for (let i = 0; i < mistBanks.length; i++) {
      const m = mistBanks[i];
      m.offZ += m.drift * step;
      if (m.offZ < -54) m.offZ += 108;
      else if (m.offZ > 54) m.offZ -= 108;

      m.offX += Math.sin(elapsed * m.sway + m.phase) * step * 0.22;
      m.offX = wrap(m.offX, 26);

      const sprite = m.sprite;
      sprite.position.set(cam.x + m.offX, m.y, cam.z + m.offZ);
      sprite.material.color.copy(_color);
      sprite.material.opacity = m.baseOpacity * (0.92 + n * 0.45) * (1 + rainAmount * 0.25);
    }

    /* high cloud sheets */
    _color.copy(CLOUD_NIGHT).lerp(CLOUD_DAY, 1 - n * 0.85);
    for (let i = 0; i < cloudSprites.length; i++) {
      const c = cloudSprites[i];
      c.offX += c.drift * step;
      if (c.offX > 220) c.offX -= 440;
      c.sprite.position.set(cam.x + c.offX, c.y, cam.z + c.offZ);
      c.sprite.material.color.copy(_color);
      c.sprite.material.opacity = c.baseOpacity * (1 - n * 0.55) * (1 + rainAmount * 0.45);
    }

    /* motes drift in a loose box that follows the camera */
    const motesVisible = 1 - rainAmount * 0.7;
    moteMat.opacity = 0.3 * (1 - n * 0.38) * motesVisible;
    motes.visible = moteMat.opacity > 0.012;
    if (motes.visible) {
      for (let i = 0; i < MOTE_COUNT; i++) {
        const i3 = i * 3;
        const sx = moteSeed[i3];
        const sy = moteSeed[i3 + 1];
        const sz = moteSeed[i3 + 2];
        const sway = moteSway[i];
        motePos[i3] = cam.x + sx + Math.sin(elapsed * 0.11 * sway + i * 1.7) * 0.42;
        motePos[i3 + 1] = cam.y + sy + Math.sin(elapsed * 0.19 * sway + i * 0.9) * 0.22;
        motePos[i3 + 2] = cam.z + sz + Math.cos(elapsed * 0.09 * sway + i * 2.3) * 0.42;
      }
      moteGeo.attributes.position.needsUpdate = true;
    }

    /* rain */
    rainMat.opacity = 0.4 * rainAmount * (0.6 + (1 - n) * 0.4);
    rain.visible = rainAmount > 0.015;
    if (rain.visible) {
      for (let i = 0; i < RAIN_COUNT; i++) {
        const i3 = i * 3;
        rainSeed[i3 + 1] -= rainSpeed[i] * step;
        if (rainSeed[i3 + 1] < -3) {
          rainSeed[i3 + 1] += 15;
          rainSeed[i3] = rand(-RAIN_SPAN_XZ, RAIN_SPAN_XZ);
          rainSeed[i3 + 2] = rand(-RAIN_SPAN_XZ, RAIN_SPAN_XZ);
        }
        rainPos[i3] = cam.x + rainSeed[i3];
        rainPos[i3 + 1] = cam.y + rainSeed[i3 + 1];
        rainPos[i3 + 2] = cam.z + rainSeed[i3 + 2];
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
  }

  function dispose() {
    scene.remove(group);
    group.clear();
    for (let i = 0; i < geometries.length; i++) geometries[i].dispose();
    for (let i = 0; i < materials.length; i++) materials[i].dispose();
    for (let i = 0; i < textures.length; i++) textures[i].dispose();
    mistBanks.length = 0;
    cloudSprites.length = 0;
  }

  return { update, dispose };
}
