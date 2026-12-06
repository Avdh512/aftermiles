import * as THREE from 'three';
import { canvasTexture, makeCloudTexture, makeRadialTexture } from './utils.js';

export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/';
  const joined = `${base.replace(/\/$/, '')}/assets/${path.replace(/^\//, '')}`;
  return new URL(joined, window.location.href).href;
}

const TEXTURE_FILES = {
  asphalt: {
    map: 'textures/asphalt_01_diffuse.jpg',
    normalMap: 'textures/asphalt_01_nor_gl.jpg',
    roughnessMap: 'textures/asphalt_01_rough.jpg',
  },
  gravel: {
    map: 'textures/bicolour_gravel_diffuse.jpg',
    normalMap: 'textures/bicolour_gravel_nor_gl.jpg',
    roughnessMap: 'textures/bicolour_gravel_rough.jpg',
  },
  ground: {
    normalMap: 'textures/grass_ground_nor_gl.jpg',
    roughnessMap: 'textures/grass_ground_rough.jpg',
  },
  plaster: {
    map: 'textures/clay_plaster_diffuse.jpg',
    normalMap: 'textures/clay_plaster_nor_gl.jpg',
    roughnessMap: 'textures/clay_plaster_rough.jpg',
  },
  wood: {
    map: 'textures/wood_planks_diffuse.jpg',
    normalMap: 'textures/wood_planks_nor_gl.jpg',
    roughnessMap: 'textures/wood_planks_rough.jpg',
  },
  darkWood: {
    map: 'textures/dark_wooden_planks_diffuse.jpg',
    normalMap: 'textures/dark_wooden_planks_nor_gl.jpg',
    roughnessMap: 'textures/dark_wooden_planks_rough.jpg',
  },
  roof: {
    map: 'textures/clay_roof_tiles_02_diffuse.jpg',
    normalMap: 'textures/clay_roof_tiles_02_nor_gl.jpg',
    roughnessMap: 'textures/clay_roof_tiles_02_rough.jpg',
  },
  metal: {
    map: 'textures/metal_plate_diffuse.jpg',
    normalMap: 'textures/metal_plate_nor_gl.jpg',
    roughnessMap: 'textures/metal_plate_rough.jpg',
  },
  rust: {
    map: 'textures/rust_coarse_01_diffuse.jpg',
    normalMap: 'textures/rust_coarse_01_nor_gl.jpg',
    roughnessMap: 'textures/rust_coarse_01_rough.jpg',
  },
  concrete: {
    map: 'textures/concrete_wall_007_diffuse.jpg',
    normalMap: 'textures/concrete_wall_007_nor_gl.jpg',
    roughnessMap: 'textures/concrete_wall_007_rough.jpg',
  },
};

function countTextures() {
  return Object.values(TEXTURE_FILES).reduce((n, set) => n + Object.keys(set).length, 0);
}

function loadOne(loader, file) {
  return new Promise((resolve) => {
    loader.load(
      assetUrl(file),
      (tex) => resolve(tex),
      undefined,
      () => {
        console.warn('Could not load texture', file);
        resolve(null);
      }
    );
  });
}

function configureTexture(tex, kind) {
  if (!tex) return null;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = kind === 'map' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export async function loadTextures(renderer, onProgress = () => {}) {
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin('anonymous');
  const total = countTextures();
  let done = 0;
  const sets = {};

  for (const [name, files] of Object.entries(TEXTURE_FILES)) {
    const set = {};
    const tasks = Object.entries(files).map(async ([kind, file]) => {
      const tex = await loadOne(loader, file);
      done += 1;
      onProgress(done / total);
      return [kind, configureTexture(tex, kind)];
    });
    const entries = await Promise.all(tasks);
    for (const [kind, tex] of entries) set[kind] = tex;
    sets[name] = set;
  }
  return sets;
}


function makeGrassDetail(renderer) {
  const tex = canvasTexture(512, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#536f45');
    grad.addColorStop(0.5, '#67834e');
    grad.addColorStop(1, '#4b663e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16000; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const len = 2 + Math.random() * 7;
      const light = Math.random();
      ctx.strokeStyle = light > 0.75
        ? 'rgba(150,172,103,.40)'
        : light > 0.42
          ? 'rgba(102,132,73,.52)'
          : 'rgba(48,72,44,.44)';
      ctx.lineWidth = 0.7 + Math.random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 2.2, y - len);
      ctx.stroke();
    }
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(184,188,138,.18)' : 'rgba(42,57,36,.17)';
      ctx.beginPath();
      ctx.ellipse(Math.random() * w, Math.random() * h, 2 + Math.random() * 7, 1 + Math.random() * 2, Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }, { repeat: [1, 1], srgb: true, renderer });
  tex.repeat.set(90, 430);
  return tex;
}

function repeatTexture(source, x, y) {
  if (!source) return null;
  const tex = source.clone();
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(x, y);
  tex.needsUpdate = true;
  return tex;
}

function mat(options = {}) {
  return new THREE.MeshStandardMaterial({
    roughness: 0.9,
    metalness: 0.0,
    ...options,
  });
}

export function createMaterials(renderer, textures) {
  const makeSet = (set, repeat, extra = {}) =>
    mat({
      map: repeatTexture(set.map, repeat[0], repeat[1]),
      normalMap: repeatTexture(set.normalMap, repeat[0], repeat[1]),
      roughnessMap: repeatTexture(set.roughnessMap, repeat[0], repeat[1]),
      normalScale: new THREE.Vector2(0.55, 0.55),
      ...extra,
    });

  const m = {
    terrain: (() => {
      const material = makeSet(textures.ground, [70, 70], {
        color: 0xffffff,
        vertexColors: true,
        roughness: 1,
        metalness: 0,
        normalScale: new THREE.Vector2(0.44, 0.44),
      });
      material.map = makeGrassDetail(renderer);
      if (material.normalMap) material.normalMap.repeat.set(90, 430);
      if (material.roughnessMap) material.roughnessMap.repeat.set(90, 430);
      material.needsUpdate = true;
      return material;
    })(),
    road: makeSet(textures.asphalt, [1, 1], {
      color: 0xb7b8b2,
      roughness: 0.94,
      metalness: 0.02,
      normalScale: new THREE.Vector2(0.35, 0.35),
    }),
    shoulder: makeSet(textures.gravel, [1, 1], {
      color: 0xa7a28e,
      roughness: 1,
    }),
    gravel: makeSet(textures.gravel, [8, 8], { color: 0xa89b83, roughness: 1 }),
    dirt: makeSet(textures.ground, [8, 8], { color: 0x8c7b5d, roughness: 1 }),
    plaster: makeSet(textures.plaster, [2, 1.2], { color: 0xc7bda7, roughness: 0.94 }),
    plasterDark: makeSet(textures.plaster, [2, 1.2], { color: 0x897f6c, roughness: 0.96 }),
    wood: makeSet(textures.wood, [2, 1.3], { color: 0x9c8362, roughness: 0.92 }),
    darkWood: makeSet(textures.darkWood, [2, 1.3], { color: 0x66533f, roughness: 0.94 }),
    roof: makeSet(textures.roof, [3, 2], { color: 0x8c7461, roughness: 0.9 }),
    roofDark: makeSet(textures.roof, [3, 2], { color: 0x5c5049, roughness: 0.92 }),
    concrete: makeSet(textures.concrete, [2, 1], { color: 0xaaa69d, roughness: 0.95 }),
    concreteDark: makeSet(textures.concrete, [2, 1], { color: 0x6f6d68, roughness: 0.94 }),
    metal: makeSet(textures.metal, [2, 2], {
      color: 0x898e89,
      roughness: 0.45,
      metalness: 0.66,
      envMapIntensity: 0.8,
    }),
    darkMetal: makeSet(textures.metal, [2, 2], {
      color: 0x3d4240,
      roughness: 0.5,
      metalness: 0.7,
      envMapIntensity: 0.75,
    }),
    rust: makeSet(textures.rust, [2, 2], {
      color: 0x9a7258,
      roughness: 0.86,
      metalness: 0.25,
    }),
    black: mat({ color: 0x111411, roughness: 0.5, metalness: 0.35 }),
    rubber: mat({ color: 0x131413, roughness: 0.94 }),
    line: mat({ color: 0xd8d0b3, roughness: 0.74 }),
    lineYellow: mat({ color: 0xcaa65a, roughness: 0.78 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x8ea2a3,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.1,
    }),
    darkGlass: new THREE.MeshStandardMaterial({
      color: 0x0d1718,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
    }),
    puddle: new THREE.MeshPhysicalMaterial({
      color: 0x8d9c9a,
      roughness: 0.04,
      metalness: 0.12,
      transparent: true,
      opacity: 0.46,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.3,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
    }),
    water: new THREE.MeshStandardMaterial({
      color: 0x506e6d,
      roughness: 0.1,
      metalness: 0.24,
      transparent: true,
      opacity: 0.85,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
    }),
    windowLit: new THREE.MeshStandardMaterial({
      color: 0x3b2d1c,
      emissive: 0xffb55c,
      emissiveIntensity: 1.5,
      roughness: 0.3,
    }),
    windowDark: mat({ color: 0x111a19, roughness: 0.24, metalness: 0.2 }),
    lamp: new THREE.MeshStandardMaterial({
      color: 0x403119,
      emissive: 0xffbd69,
      emissiveIntensity: 2.6,
      roughness: 0.36,
    }),
    redLight: new THREE.MeshStandardMaterial({
      color: 0x32100d,
      emissive: 0xc42d20,
      emissiveIntensity: 0.3,
      roughness: 0.28,
    }),
    amberLight: new THREE.MeshStandardMaterial({
      color: 0x33200b,
      emissive: 0xff9f36,
      emissiveIntensity: 0.25,
      roughness: 0.3,
    }),
    cloud: new THREE.MeshBasicMaterial({
      map: makeCloudTexture(),
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }),
    mist: new THREE.SpriteMaterial({
      map: makeRadialTexture('rgba(221,225,216,0.55)', 'rgba(221,225,216,0)'),
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      toneMapped: false,
    }),
    smoke: new THREE.PointsMaterial({
      map: makeRadialTexture('rgba(183,166,135,0.8)', 'rgba(183,166,135,0)'),
      color: 0xb6aa94,
      size: 1.4,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      sizeAttenuation: true,
      toneMapped: false,
    }),
    firefly: new THREE.PointsMaterial({
      map: makeRadialTexture('rgba(255,232,168,1)', 'rgba(255,214,120,0)'),
      color: 0xffd47c,
      size: 0.5,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  };

  m.roadline = new THREE.MeshStandardMaterial({
    color: 0xcfc7aa,
    roughness: 0.7,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  m.roadedge = new THREE.MeshStandardMaterial({
    color: 0xc8c0a4,
    roughness: 0.8,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });

  m.wetRoad = m.road.clone();
  m.wetRoad.roughness = 0.38;
  m.wetRoad.color = new THREE.Color(0x8b9795);
  m.wetRoad.envMapIntensity = 1.4;

  m.signPost = m.darkMetal;
  m.tent = mat({ color: 0x596550, roughness: 1, side: THREE.DoubleSide });
  m.cloth = mat({ color: 0x74664f, roughness: 1, side: THREE.DoubleSide });
  m.seat = mat({ color: 0x493d31, roughness: 0.94 });
  m.leather = mat({ color: 0x4f4031, roughness: 0.84 });
  m.dashboard = mat({ color: 0x2e2d27, roughness: 0.78, metalness: 0.08 });
  m.dashWood = mat({ color: 0x6b5239, roughness: 0.7 });
  m.truckPaint = createTruckPaint(renderer);
  m.rustTruck = m.rust.clone();
  m.rustTruck.color = new THREE.Color(0x8d5b3b);
  m.rustTruck.roughness = 0.92;

  // ---- legacy aliases used by the world and vehicle geometry ----
  m.ground = m.terrain;
  m.paper = mat({ color: 0xd9d2bf, roughness: 0.92, side: THREE.DoubleSide });
  m.canvas = mat({ color: 0x9d927b, roughness: 1, side: THREE.DoubleSide });
  m.tarp = mat({ color: 0x55604f, roughness: 1, side: THREE.DoubleSide });
  m.tyre = m.rubber;
  m.window = m.glass;
  m.bark = mat({ color: 0x4b3a2c, roughness: 1 });
  m.pine = mat({ color: 0x2f4634, roughness: 1 });
  m.pineLight = mat({ color: 0x4a6248, roughness: 1 });
  m.bush = m.pine;
  m.rock = m.concreteDark;
  m.wallpaper = m.plasterDark;
  m.white = mat({ color: 0xe4dfd2, roughness: 0.9 });
  m.roadLine = m.line;
  m.amber = m.amberLight;
  m.red = m.redLight;

  return m;
}

function createTruckPaint(renderer) {
  const map = canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#777b6f';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const a = 0.02 + Math.random() * 0.08;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(225,218,196,${a})` : `rgba(20,22,18,${a})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 5);
    }
    for (let i = 0; i < 35; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 4 + Math.random() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(112,58,34,${0.18 + Math.random() * 0.32})`);
      g.addColorStop(0.55, `rgba(126,70,42,${0.08 + Math.random() * 0.15})`);
      g.addColorStop(1, 'rgba(126,70,42,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.4 + Math.random() * 0.7), Math.random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 65; i++) {
      ctx.strokeStyle = `rgba(224,214,187,${0.04 + Math.random() * 0.12})`;
      ctx.lineWidth = 0.5 + Math.random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * w, Math.random() * h);
      ctx.lineTo(Math.random() * w, Math.random() * h);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(28,31,26,.28)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      let x = Math.random() * w;
      let y = Math.random() * h;
      ctx.moveTo(x, y);
      for (let j = 0; j < 6; j++) {
        x += (Math.random() - 0.5) * 32;
        y += 4 + Math.random() * 28;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }, { repeat: [1, 1], renderer });
  return mat({
    map,
    color: 0xb8b7a8,
    roughness: 0.76,
    metalness: 0.22,
    envMapIntensity: 0.7,
  });
}
