import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { loadTextures, createMaterials, assetUrl } from './materials.js';
import {
  loadModels,
  makeInstancedTemplate,
  makeVehicleTemplate,
  enableWind,
  updateWind,
} from './models.js';
import {
  clamp,
  lerp,
  smoothstep,
  gaussian,
  fbm,
  mulberry32,
  makeTextTexture,
  canvasTexture,
  formatClock,
} from './utils.js';

export const ROAD_HALF = 4.6;
export const ROUTE_START = -140;
export const ROUTE_END = 5700;
export const MAX_Z = 5580;

export const DESTINATIONS = [
  {
    id: 'countryside',
    index: 0,
    name: 'Forgotten Countryside',
    short: 'Countryside',
    z: 100,
    kicker: 'A quiet place to begin',
    description: 'An old campsite at the edge of the pines. The keys are still in the truck.',
    color: '#d9b47b',
  },
  {
    id: 'village',
    index: 1,
    name: 'Old Village',
    short: 'Old Village',
    z: 1510,
    kicker: 'Mile 01',
    description: 'Houses with no lights. A petrol station with no petrol. The road passes through anyway.',
    color: '#cf9f68',
  },
  {
    id: 'pass',
    index: 2,
    name: 'Mountain Pass',
    short: 'Mountain Pass',
    z: 2990,
    kicker: 'Mile 02',
    description: 'The air turns thin and cold. For a little while, the whole world is stone and sky.',
    color: '#9ca6a2',
  },
  {
    id: 'lakeside',
    index: 3,
    name: 'Lakeside',
    short: 'Lakeside',
    z: 4380,
    kicker: 'Mile 03',
    description: 'Still water, a dock that no longer creaks, and a place to leave the engine running.',
    color: '#8fa9aa',
  },
  {
    id: 'eden',
    index: 4,
    name: 'Eden',
    short: 'Eden',
    z: 5460,
    kicker: 'Mile 04',
    description: 'A small settlement that kept the lights on. The end of the road, for now.',
    color: '#c7c389',
  },
];

const PALETTES = {
  day: {
    top: '#557b9e',
    horizon: '#ddcfb6',
    ground: '#8f978b',
    sun: '#ffe2af',
    cloudLight: '#fff1d7',
    cloudShadow: '#8f9c9d',
    fog: '#a9b2a5',
  },
  golden: {
    top: '#43677f',
    horizon: '#e8a568',
    ground: '#7d715e',
    sun: '#ffc47a',
    cloudLight: '#ffd19f',
    cloudShadow: '#7e7179',
    fog: '#aa8e73',
  },
  dusk: {
    top: '#28334e',
    horizon: '#bc7664',
    ground: '#565a5a',
    sun: '#ff8f5d',
    cloudLight: '#dba68f',
    cloudShadow: '#5e5c68',
    fog: '#706b73',
  },
  night: {
    top: '#060b17',
    horizon: '#1b293b',
    ground: '#20272d',
    sun: '#d7e3ff',
    cloudLight: '#394451',
    cloudShadow: '#151c25',
    fog: '#161d28',
  },
};

function clampColor(color, target) {
  return new THREE.Color(color).lerp(new THREE.Color(target), 1).getHex();
}

function mixColor(a, b, t) {
  return new THREE.Color(a).lerp(new THREE.Color(b), t);
}

function makeWaterNormal() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const image = ctx.createImageData(w, h);
    const height = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n =
          Math.sin(x * 0.12 + Math.sin(y * 0.03) * 2.4) * 0.35 +
          Math.sin(y * 0.18 + Math.cos(x * 0.045) * 2.1) * 0.28 +
          Math.sin((x + y) * 0.07) * 0.16 +
          (Math.random() - 0.5) * 0.02;
        height[y * w + x] = n;
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const xm = (x - 1 + w) % w;
        const xp = (x + 1) % w;
        const ym = (y - 1 + h) % h;
        const yp = (y + 1) % h;
        const dx = height[y * w + xp] - height[y * w + xm];
        const dy = height[yp * w + x] - height[ym * w + x];
        const nx = -dx * 3.2;
        const ny = -dy * 3.2;
        const nz = 1;
        const inv = 1 / Math.hypot(nx, ny, nz);
        const i = (y * w + x) * 4;
        image.data[i] = (nx * inv * 0.5 + 0.5) * 255;
        image.data[i + 1] = (ny * inv * 0.5 + 0.5) * 255;
        image.data[i + 2] = (nz * inv * 0.5 + 0.5) * 255;
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }, { repeat: [1, 1], srgb: false });
}

export class World {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.group = new THREE.Group();
    this.group.name = 'AFTERMILES_WORLD';
    scene.add(this.group);

    this.materials = null;
    this.textures = null;
    this.models = {};
    this.templates = {};
    this.vehicleTemplates = {};
    this.windUniforms = [];
    this.mistSprites = [];
    this.birds = [];
    this.lampMaterials = [];
    this.windowMaterials = [];
    this.headlightZones = [];
    this.colliders = [];
    this.cloudSprites = [];
    this.puddle = null;
    this.rainPoints = null;
    this.motes = null;
    this.fireflies = null;

    this.time = 17.48;
    this.timeSpeed = 0.0024;
    this.night = 0;
    this.sunElevation = 0.3;
    this.weather = 'clear';
    this.weatherMode = 'auto';
    this.wetness = 0;
    this.weatherTimer = 90;
    this.rainStrength = 0;
    this._lastZone = 0;

    this.pads = [];
    this._makePads();
    this._lake = {
      z: 4380,
      x: this.roadX(4380) - 150,
      level: this.roadY(4380) - 3.2,
      rx: 130,
      rz: 360,
    };
    this._bridge = { z: 2100, half: 55 };
    this._tunnel = { start: 3160, end: 3250 };

    this._tmpColor = new THREE.Color();
    this._tmpVec = new THREE.Vector3();
    this._tmpVec2 = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpMat = new THREE.Matrix4();
  }

  _makePads() {
    const pad = (x, z, rx, rz, h = null) => ({
      x,
      z,
      rx,
      rz,
      y: h == null ? this.roadY(z) - 0.7 : h,
    });
    const vx = this.roadX(1510);
    const sx = this.roadX(100);
    const mx = this.roadX(2860);
    const lx = this.roadX(4380);
    const ex = this.roadX(5460);
    this.pads = [
      pad(sx - 22, 95, 34, 38),
      pad(vx - 27, 1450, 34, 50),
      pad(vx + 26, 1510, 34, 48),
      pad(vx + 20, 1590, 34, 35),
      pad(mx - 22, 2850, 30, 35),
      pad(lx + 22, 4380, 34, 40),
      pad(ex - 24, 5420, 36, 48),
      pad(ex + 23, 5480, 36, 48),
      pad(ex, 5530, 30, 32),
    ];
  }

  async init(onProgress = () => {}) {
    onProgress(0.03, 'Waking the road');
    this.textures = await loadTextures(this.renderer, (p) => onProgress(0.03 + p * 0.22, 'Gathering textures'));
    this.materials = createMaterials(this.renderer, this.textures);
    onProgress(0.27, 'Loading the last light of day');
    await this._loadEnvironment();
    onProgress(0.35, 'Growing the forest');
    this.models = await loadModels((p) => onProgress(0.35 + p * 0.38, 'Growing the forest'));

    onProgress(0.75, 'Shaping the land');
    await this._yield();
    this._buildTemplates();
    this._buildSky();
    this._buildLights();
    this._buildTerrain();
    this._buildDistantMountains();
    this._buildRoad();
    this._buildBridge();
    this._buildTunnel();
    this._buildVegetation();
    this._buildForestDetails();
    this._buildCamp();
    this._buildVillage();
    this._buildMountainPass();
    this._buildLakeside();
    this._buildEden();
    this._buildRoadside();
    this._buildWeather();
    this._buildSkyDetails();
    this._buildBirds();
    this._setTime(this.time);
    this._updateWater(0);
    onProgress(1, 'Ready');
  }

  async _yield() {
    await new Promise((resolve) => setTimeout(resolve, 20));
  }

  async _loadEnvironment() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    try {
      const hdr = await new RGBELoader().setDataType(THREE.FloatType).loadAsync(assetUrl('hdri/dusk.hdr'));
      const env = pmrem.fromEquirectangular(hdr);
      this.scene.environment = env.texture;
      this.scene.environmentIntensity = 0.82;
      this.envRT = env;
      hdr.dispose();
    } catch (error) {
      console.warn('HDRI unavailable, using procedural ambience', error);
    }
    pmrem.dispose();
  }

  // -------------------------------------------------------------- route math

  roadX(z) {
    return (
      22 * Math.sin(z * 0.00105 + 0.4) +
      39 * Math.sin(z * 0.00052 + 1.62) +
      8 * Math.sin(z * 0.0024 + 2.1)
    );
  }

  roadY(z) {
    return (
      10 +
      2.4 * Math.sin(z * 0.0013 + 0.6) +
      3.6 * Math.sin(z * 0.00047 + 2.2) +
      52 * gaussian(z, 2950, 720) +
      5 * gaussian(z, 5380, 220)
    );
  }

  roadFrame(z, offset = 0) {
    const e = 0.6;
    const dx = (this.roadX(z + e) - this.roadX(z - e)) / (2 * e);
    const inv = 1 / Math.hypot(dx, 1);
    const tx = dx * inv;
    const tz = 1 * inv;
    const lx = tz;
    const lz = -tx;
    return {
      x: this.roadX(z) + lx * offset,
      y: this.roadY(z),
      z: z + lz * offset,
      tx,
      tz,
      lx,
      lz,
    };
  }

  roadHeading(z) {
    const e = 0.5;
    const dx = this.roadX(z + e) - this.roadX(z - e);
    return Math.atan2(dx, 2 * e);
  }

  terrainHeight(x, z) {
    const rx = this.roadX(z);
    const ry = this.roadY(z);
    const d = Math.abs(x - rx);
    const side = x < rx ? -1 : 1;

    const n1 = fbm(x * 0.0062 + 4.1, z * 0.0062 + 8.7, 5, 5) - 0.5;
    const n2 = fbm(x * 0.022 + 1.7, z * 0.022 + 2.2, 4, 9) - 0.5;
    const n3 = fbm(x * 0.074 + 8.2, z * 0.074 + 4.4, 3, 10) - 0.5;
    const hill = smoothstep(9, 98, d);
    const ridge = smoothstep(70, 320, d);
    const mountainPass = gaussian(z, 2950, 860);

    let h = ry - 0.55;
    h += hill * (7 + n1 * 43 + n2 * 9);
    h += ridge * (26 + Math.max(0, n1) * 125 + n2 * 22);
    h += mountainPass * smoothstep(20, 190, d) * (18 + Math.max(0, n1) * 82 + Math.max(0, n3) * 26);
    if (side < 0) h += ridge * 19 + hill * 2.8;
    h += n3 * smoothstep(14, 90, d) * 4.2;

    // A long, low valley in the middle of the drive.
    h -= gaussian(z, 940, 520) * smoothstep(22, 140, d) * 5.5;

    // The road corridor sits calmly on the landscape.
    const corridor = smoothstep(8, 27, d);
    h = lerp(ry - 0.6, h, corridor);

    // Lake basin.
    const lake = this._lake;
    const lq = Math.hypot((x - lake.x) / lake.rx, (z - lake.z) / lake.rz);
    if (lq < 1.5) {
      const mask = (1 - smoothstep(0.85, 1.48, lq)) * smoothstep(15, 38, d);
      h = lerp(h, lake.level - 2.4 + lq * 3.4, mask * 0.95);
    }

    // The river cuts a ravine beneath the old bridge.
    const river = gaussian(z, this._bridge.z, 32);
    if (river > 0.01) {
      const riverMask = smoothstep(9, 38, d);
      h -= river * (15 + 2.4 * Math.sin(x * 0.08)) * riverMask;
    }

    // Flatten the handmade places so buildings can breathe.
    for (const p of this.pads) {
      const pd = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz);
      if (pd < 1.3) {
        const mask = 1 - smoothstep(0.72, 1.28, pd);
        h = lerp(h, p.y, mask);
      }
    }

    return h;
  }

  driveHeightAt(x, z) {
    const rx = this.roadX(z);
    const d = Math.abs(x - rx);
    const bridge = Math.abs(z - this._bridge.z) < this._bridge.half;
    const tunnel = z > this._tunnel.start && z < this._tunnel.end;
    if (d < ROAD_HALF + 0.8 || bridge || tunnel) return this.roadY(z) + 0.06;
    if (d < ROAD_HALF + 4.8) {
      return lerp(this.roadY(z) + 0.04, this.terrainHeight(x, z), smoothstep(ROAD_HALF, ROAD_HALF + 4.8, d));
    }
    return this.terrainHeight(x, z);
  }

  surfaceAt(x, z) {
    const d = Math.abs(x - this.roadX(z));
    if (z > this._tunnel.start && z < this._tunnel.end) return 'tunnel';
    if (d < ROAD_HALF - 0.4) return 'asphalt';
    if (d < ROAD_HALF + 3.2) return 'gravel';
    if (this.isWater(x, z)) return 'water';
    return 'grass';
  }

  isWater(x, z) {
    const lake = this._lake;
    const lq = Math.hypot((x - lake.x) / lake.rx, (z - lake.z) / lake.rz);
    if (lq < 1.1 && this.terrainHeight(x, z) < lake.level + 0.15) return true;
    if (Math.abs(z - this._bridge.z) < 38 && Math.abs(x - this.roadX(z)) > 12) return true;
    return false;
  }

  zoneAt(z) {
    if (z < 1080) return 0;
    if (z < 2110) return 1;
    if (z < 3780) return 2;
    if (z < 4920) return 3;
    return 4;
  }

  distanceToRoad(x, z) {
    return Math.abs(x - this.roadX(z));
  }

  addCollider(x, z, radius, name = '') {
    this.colliders.push({ x, z, radius, name });
  }

  resolveCollision(position, radius = 1.5) {
    let hit = false;
    const p = position;
    for (const c of this.colliders) {
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      const min = c.radius + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < min * min) {
        const d = Math.sqrt(d2) || 0.001;
        p.x += (dx / d) * (min - d);
        p.z += (dz / d) * (min - d);
        hit = true;
      }
    }
    return hit;
  }

  // -------------------------------------------------------------- templates

  _buildTemplates() {
    const instanced = [
      'pine_a',
      'pine_b',
      'pine_c',
      'pine_snow',
      'pine_autumn',
      'birch_tree',
      'tree_oak',
      'dead_tree',
      'tree_a',
      'tree_large',
      'tree_fall',
      'bush',
      'bush_flowers',
      'fern',
      'tall_grass',
      'grass_wispy',
      'rock_large',
      'rock_medium',
      'rock_small',
      'wood_log',
    ];
    for (const name of instanced) {
      if (this.models[name]) {
        this.templates[name] = makeInstancedTemplate(this.models[name], name);
      }
    }
    for (const name of ['pickup_truck', 'broken_car', 'sedan', 'suv']) {
      if (this.models[name]) {
        this.vehicleTemplates[name] = makeVehicleTemplate(this.models[name]);
      }
    }
  }

  // -------------------------------------------------------------- sky

  _buildSky() {
    this.skyUniforms = {
      uTop: { value: new THREE.Color(PALETTES.golden.top) },
      uHorizon: { value: new THREE.Color(PALETTES.golden.horizon) },
      uGround: { value: new THREE.Color(PALETTES.golden.ground) },
      uSunColor: { value: new THREE.Color(PALETTES.golden.sun) },
      uCloudLight: { value: new THREE.Color(PALETTES.golden.cloudLight) },
      uCloudShadow: { value: new THREE.Color(PALETTES.golden.cloudShadow) },
      uSunDir: { value: new THREE.Vector3(0.3, 0.18, -0.5) },
      uMoonDir: { value: new THREE.Vector3(-0.4, 0.5, 0.3) },
      uTime: { value: 0 },
      uNight: { value: 0 },
      uCloudCover: { value: 0.7 },
      uCloudShift: { value: 0 },
    };

    const geometry = new THREE.SphereGeometry(820, 32, 20);
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: this.skyUniforms,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uCloudLight;
        uniform vec3 uCloudShadow;
        uniform vec3 uSunDir;
        uniform vec3 uMoonDir;
        uniform float uTime;
        uniform float uNight;
        uniform float uCloudCover;
        uniform float uCloudShift;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float amp = 0.5;
          for (int i = 0; i < 5; i++) {
            v += noise(p) * amp;
            p = p * 2.03 + vec2(13.7, 9.2);
            amp *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vDir);
          float h = dir.y;
          float horizon = smoothstep(-0.1, 0.03, h);
          float upper = smoothstep(0.0, 0.58, h);
          vec3 sky = mix(uHorizon, uTop, upper);
          sky = mix(uGround, sky, horizon);

          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 10.0) * 0.23;
          float glow = pow(sunDot, 120.0) * 0.55;
          float disc = smoothstep(0.9978, 0.99955, sunDot) * 2.4;
          sky += uSunColor * (halo + glow + disc) * smoothstep(-0.03, 0.08, h + 0.04);

          // Moon disc.
          float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
          float moon = smoothstep(0.99915, 0.99965, moonDot);
          sky += vec3(0.76, 0.84, 0.95) * moon * (0.35 + uNight * 1.3);
          sky += vec3(0.45, 0.55, 0.64) * pow(moonDot, 90.0) * 0.12 * uNight;

          // Layered procedural clouds. Two scales, moving at different speeds.
          vec2 cloudUV = vec2(atan(dir.z, dir.x) * 1.45, h * 4.0) + vec2(uCloudShift, 0.0);
          float c1 = fbm(cloudUV * vec2(1.8, 2.8) + vec2(0.0, uTime * 0.006));
          float c2 = fbm(cloudUV * vec2(3.2, 5.6) + vec2(uTime * 0.012, 2.6));
          float clouds = smoothstep(0.47, 0.68, c1 * 0.72 + c2 * 0.28);
          float cloudHeight = smoothstep(0.015, 0.25, h) * (1.0 - smoothstep(0.7, 0.95, h));
          clouds *= cloudHeight * uCloudCover;
          vec3 cloudCol = mix(uCloudShadow, uCloudLight, smoothstep(0.35, 0.8, c1));
          cloudCol = mix(cloudCol, uSunColor, pow(sunDot, 5.0) * 0.3);
          sky = mix(sky, cloudCol, clouds * 0.75);

          // Soft atmospheric band at the horizon.
          sky += uHorizon * pow(1.0 - abs(h), 8.0) * 0.04;

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });
    this.sky = new THREE.Mesh(geometry, material);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    this.group.add(this.sky);

    this.sunGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.materials.mist.map,
        color: 0xffc98b,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      })
    );
    this.sunGlow.scale.set(100, 100, 1);
    this.group.add(this.sunGlow);
  }

  _buildLights() {
    this.hemi = new THREE.HemisphereLight(0xdfe5d5, 0x30352b, 1.05);
    this.scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x6c7468, 0.3);
    this.scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight(0xffe1b0, 2.7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -58;
    this.sun.shadow.camera.right = 58;
    this.sun.shadow.camera.top = 58;
    this.sun.shadow.camera.bottom = -58;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 260;
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    this.moon = new THREE.DirectionalLight(0x8099ba, 0);
    this.moon.castShadow = false;
    this.scene.add(this.moon);
    this.scene.add(this.moon.target);

    this.scene.fog = new THREE.FogExp2(0xb2aa9b, 0.0033);
  }

  _buildSkyDetails() {
    const starGeo = new THREE.BufferGeometry();
    const positions = [];
    const sizes = [];
    const rng = mulberry32(777);
    for (let i = 0; i < 1600; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(0.02 + rng() * 0.98);
      const r = 760;
      positions.push(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.cos(phi) * r,
        Math.sin(phi) * Math.sin(theta) * r
      );
      sizes.push(0.5 + rng() * 1.8);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    starGeo.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));
    this.stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        color: 0xdfe8ef,
        size: 1.2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        sizeAttenuation: true,
        toneMapped: false,
        fog: false,
      })
    );
    const starMap = canvasTexture(32, 32, (ctx, w, h) => {
      const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 15);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,.85)');
      g.addColorStop(0.6, 'rgba(255,255,255,.2)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }, { repeat: [1, 1], srgb: true });
    this.stars.material.map = starMap;
    this.stars.material.alphaTest = 0.03;
    this.stars.material.needsUpdate = true;
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);

    const moonMat = new THREE.SpriteMaterial({
      map: this.materials.mist.map,
      color: 0xdbe7ff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    this.moonSprite = new THREE.Sprite(moonMat);
    this.moonSprite.scale.set(36, 36, 1);
    this.scene.add(this.moonSprite);
  }

  _setTime(hour) {
    this.time = ((hour % 24) + 24) % 24;
    const dayPhase = ((this.time - 6) / 12) * Math.PI;
    const elev = Math.sin(dayPhase);
    this.sunElevation = elev;
    this.night = smoothstep(0.08, -0.17, elev);
    const azimuth = (this.time / 24) * Math.PI * 2 + 0.3;
    this.sunDir = new THREE.Vector3(
      Math.cos(azimuth) * Math.cos(dayPhase),
      Math.sin(dayPhase),
      Math.sin(azimuth) * Math.cos(dayPhase)
    ).normalize();
    this.moonDir = this.sunDir.clone().multiplyScalar(-1);
    this.moonDir.x = -this.moonDir.x * 0.8;
    this.moonDir.z = this.moonDir.z * 0.8;
    this.moonDir.normalize();

    const golden = smoothstep(-0.2, 0.22, elev);
    const day = smoothstep(0.36, 0.74, elev);
    const dusk = 1 - smoothstep(-0.22, 0.13, elev);
    const night = this.night;

    let top = mixColor(PALETTES.dusk.top, PALETTES.golden.top, golden);
    top = mixColor(top, PALETTES.day.top, day);
    top = mixColor(top, PALETTES.night.top, night);
    let horizon = mixColor(PALETTES.dusk.horizon, PALETTES.golden.horizon, golden);
    horizon = mixColor(horizon, PALETTES.day.horizon, day);
    horizon = mixColor(horizon, PALETTES.night.horizon, night);
    let ground = mixColor(PALETTES.dusk.ground, PALETTES.golden.ground, golden);
    ground = mixColor(ground, PALETTES.day.ground, day);
    ground = mixColor(ground, PALETTES.night.ground, night);
    let sunColor = mixColor(PALETTES.dusk.sun, PALETTES.golden.sun, golden);
    sunColor = mixColor(sunColor, PALETTES.day.sun, day);
    sunColor = mixColor(sunColor, PALETTES.night.sun, night);
    let fogColor = mixColor(PALETTES.dusk.fog, PALETTES.golden.fog, golden);
    fogColor = mixColor(fogColor, PALETTES.day.fog, day);
    fogColor = mixColor(fogColor, PALETTES.night.fog, night);
    let cloudLight = mixColor(PALETTES.dusk.cloudLight, PALETTES.golden.cloudLight, golden);
    cloudLight = mixColor(cloudLight, PALETTES.day.cloudLight, day);
    cloudLight = mixColor(cloudLight, PALETTES.night.cloudLight, night);
    let cloudShadow = mixColor(PALETTES.dusk.cloudShadow, PALETTES.golden.cloudShadow, golden);
    cloudShadow = mixColor(cloudShadow, PALETTES.day.cloudShadow, day);
    cloudShadow = mixColor(cloudShadow, PALETTES.night.cloudShadow, night);

    this.skyUniforms.uTop.value.copy(top);
    this.skyUniforms.uHorizon.value.copy(horizon);
    this.skyUniforms.uGround.value.copy(ground);
    this.skyUniforms.uSunColor.value.copy(sunColor);
    this.skyUniforms.uCloudLight.value.copy(cloudLight);
    this.skyUniforms.uCloudShadow.value.copy(cloudShadow);
    this.skyUniforms.uSunDir.value.copy(this.sunDir);
    this.skyUniforms.uMoonDir.value.copy(this.moonDir);
    this.skyUniforms.uNight.value = night;

    const sunLight = clamp(1.05 + Math.max(0, elev) * 5.6, 0.4, 4.8);
    this.sun.intensity = sunLight;
    this.sun.color.copy(sunColor);
    this.hemi.intensity = 0.16 + (1 - night) * 1.22;
    this.hemi.color.copy(mixColor(0x52636a, 0xd9e1cf, 1 - night));
    this.hemi.groundColor.copy(mixColor(0x22251f, 0x404b35, 1 - night));
    this.ambient.intensity = 0.065 + (1 - night) * 0.47;
    this.moon.intensity = night * 0.55;
    this.sunGlow.material.color.copy(sunColor);
    this.sunGlow.material.opacity = 0.26 + Math.max(0, elev) * 0.7;
    this.scene.fog.color.copy(fogColor);
    this.scene.fog.density = lerp(0.0026, 0.0046, night) + this.rainStrength * 0.0028;

    this.stars.material.opacity = night * (0.55 + 0.35 * (1 - this.rainStrength));
    this.moonSprite.material.opacity = night * 0.8;
    this.moon.color.setHex(0x9eb4d4);

    // Interiors, windows and street lights lean into the evening.
    for (const mat of this.windowMaterials) {
      mat.emissiveIntensity = lerp(0.03, 2.4, smoothstep(0.16, 0.72, night));
    }
    for (const lamp of this.lampMaterials) {
      lamp.emissiveIntensity = lerp(0.02, 3.2, smoothstep(0.2, 0.8, night));
    }
    if (this.lampLights) {
      for (const light of this.lampLights) {
        light.intensity = night * 2.2;
      }
    }
    if (this.headlightZone) this.headlightZone.visible = true;
  }

  update(dt, elapsed, camera) {
    this.time += dt * this.timeSpeed;
    if (this.time > 24) this.time -= 24;
    this._setTime(this.time);
    this.wetness += ((this.weather === 'rain' ? 1 : 0) - this.wetness) * Math.min(1, dt * 0.22);
    this.rainStrength += ((this.weather === 'rain' ? 1 : 0) - this.rainStrength) * Math.min(1, dt * 0.4);
    if (this.rainStrength > 0.01) {
      this.sun.intensity *= 1 - this.rainStrength * 0.62;
      this.hemi.intensity *= 1 - this.rainStrength * 0.3;
    }
    if (this.materials) {
      this.materials.road.roughness = lerp(0.94, 0.38, this.wetness);
      this.materials.road.color.setRGB(
        lerp(0.72, 0.53, this.wetness),
        lerp(0.72, 0.59, this.wetness),
        lerp(0.70, 0.59, this.wetness)
      );
      this.materials.puddle.opacity = lerp(0.34, 0.72, this.wetness);
    }
    if (this.weatherMode === 'auto') {
      this.weatherTimer -= dt;
      if (this.weatherTimer <= 0) {
        this.weatherTimer = 72 + Math.random() * 95;
        const choices = this.zoneAt(camera.position.z) === 3 ? ['mist', 'clear', 'rain'] : ['clear', 'clear', 'mist', 'rain'];
        this.weather = choices[Math.floor(Math.random() * choices.length)];
      }
    }

    // Wind and sky.
    updateWind(this.windUniforms, elapsed);
    this.skyUniforms.uTime.value = elapsed;
    this.skyUniforms.uCloudShift.value = elapsed * 0.004;
    this.skyUniforms.uCloudCover.value = this.weather === 'rain' ? 1.0 : this.weather === 'mist' ? 0.86 : 0.70;
    this.skyUniforms.uCloudShadow.value.lerp(new THREE.Color(0x555560), this.rainStrength * 0.4);

    this.sky.position.copy(camera.position);
    this.stars.position.copy(camera.position);
    this.stars.rotation.y = elapsed * 0.0015;
    this.sun.position.copy(camera.position).addScaledVector(this.sunDir, 130);
    this.sun.target.position.copy(camera.position).addScaledVector(this.sunDir, -5);
    this.sun.target.updateMatrixWorld();
    this.moon.position.copy(camera.position).addScaledVector(this.moonDir, 160);
    this.moon.target.position.copy(camera.position);
    this.moon.target.updateMatrixWorld();
    this.sunGlow.position.copy(camera.position).addScaledVector(this.sunDir, 610);
    this.moonSprite.position.copy(camera.position).addScaledVector(this.moonDir, 585);

    this.scene.fog.density = lerp(0.0026, 0.0046, this.night) + this.rainStrength * 0.0028 + (this.weather === 'mist' ? 0.0018 : 0);

    this._updateWater(dt);
    this._updateParticles(dt, elapsed, camera);
  }

  // -------------------------------------------------------------- terrain

  _buildTerrain() {
    const width = 1200;
    const depth = 6200;
    const centerZ = 2825;
    const segX = 170;
    const segZ = 760;
    const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const color = new THREE.Color();
    const green = new THREE.Color(0x556449);
    const greenLight = new THREE.Color(0x6f7952);
    const brown = new THREE.Color(0x7f7358);
    const rock = new THREE.Color(0x6a6b62);
    const snow = new THREE.Color(0xb8bfba);
    const shore = new THREE.Color(0x8d8164);
    const lush = new THREE.Color(0x4e6a43);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const localZ = pos.getZ(i);
      const z = localZ + centerZ;
      const y = this.terrainHeight(x, z);
      pos.setY(i, y);

      const n = fbm(x * 0.061 + 2, z * 0.061 + 9, 2, 7);
      const n2 = fbm(x * 0.012 + 9, z * 0.012 + 1, 3, 4);
      const zone = this.zoneAt(z);
      color.copy(green);
      if (zone === 1) color.lerp(brown, 0.18 + n * 0.16);
      if (zone === 3) color.lerp(shore, 0.08 + n2 * 0.25);
      if (zone === 4) color.lerp(lush, 0.45);
      color.lerp(greenLight, n * 0.5);
      const high = smoothstep(67, 125, y + n2 * 10);
      color.lerp(rock, high * 0.76);
      color.lerp(snow, smoothstep(118, 165, y + n * 12) * 0.85);
      const nearLake = Math.hypot((x - this._lake.x) / this._lake.rx, (z - this._lake.z) / this._lake.rz);
      if (nearLake < 1.22) color.lerp(shore, (1 - smoothstep(0.8, 1.2, nearLake)) * 0.62);
      color.offsetHSL(0, 0, (n - 0.5) * 0.045);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const terrain = new THREE.Mesh(geo, this.materials.terrain);
    terrain.position.z = centerZ;
    terrain.receiveShadow = true;
    terrain.castShadow = false;
    this.group.add(terrain);
    this.terrain = terrain;

    // A darker, lower ground skirt hides the edge of the finite map.
    const skirtGeo = new THREE.RingGeometry(760, 1400, 64);
    skirtGeo.rotateX(-Math.PI / 2);
    const skirt = new THREE.Mesh(
      skirtGeo,
      new THREE.MeshStandardMaterial({ color: 0x344039, roughness: 1 })
    );
    skirt.position.set(0, -4, centerZ);
    this.group.add(skirt);
  }

  _createMountain(x, z, radius, height, seed) {
    const rng = mulberry32(seed);
    const geo = new THREE.ConeGeometry(radius, height, 8, 6, false);
    geo.translate(0, height / 2, 0);
    const pos = geo.attributes.position;
    const colors = [];
    const base = new THREE.Color(0x545d5a);
    const dark = new THREE.Color(0x3f4948);
    const snow = new THREE.Color(0xc7cdca);
    const color = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const factor = py / height;
      const wobble = (rng() - 0.5) * radius * 0.18 * (1 - factor * 0.5);
      pos.setX(i, px + wobble);
      pos.setZ(i, pz + (rng() - 0.5) * radius * 0.18);
      pos.setY(i, py + (rng() - 0.5) * height * 0.045);
      color.copy(base).lerp(dark, rng() * 0.5);
      color.lerp(snow, smoothstep(0.68, 0.93, factor) * 0.9);
      colors.push(color.r, color.g, color.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      flatShading: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, this.terrainHeight(x, z) - 7, z);
    mesh.rotation.y = rng() * Math.PI * 2;
    this.group.add(mesh);
    return mesh;
  }

  _buildDistantMountains() {
    const peaks = [
      [-650, 470, 190, 240],
      [-760, 980, 240, 320],
      [-720, 1620, 190, 290],
      [-680, 2320, 260, 410],
      [-760, 3040, 310, 500],
      [-730, 3660, 230, 340],
      [-780, 4300, 260, 380],
      [-680, 5000, 200, 300],
      [700, 380, 200, 280],
      [790, 940, 250, 390],
      [720, 1540, 210, 300],
      [760, 2200, 280, 420],
      [820, 2910, 300, 470],
      [700, 3550, 230, 350],
      [780, 4200, 260, 380],
      [740, 4900, 230, 320],
    ];
    peaks.forEach(([x, z, r, h], i) => this._createMountain(x, z, r, h, 400 + i * 31));

    // Broad horizon forms at both ends of the valley.
    for (let i = 0; i < 7; i++) {
      this._createMountain(-520 + i * 180, 5890, 130 + (i % 3) * 55, 220 + (i % 4) * 70, 900 + i);
    }
    for (let i = 0; i < 5; i++) {
      this._createMountain(-420 + i * 220, -340, 150 + (i % 2) * 70, 160 + (i % 3) * 80, 960 + i);
    }
  }

  // -------------------------------------------------------------- road

  _buildRibbon(offsetA, offsetB, lift, material, vScale, step = 4, start = ROUTE_START, end = ROUTE_END) {
    const segments = Math.ceil((end - start) / step);
    const positions = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= segments; i++) {
      const z = start + (i / segments) * (end - start);
      const a = this.roadFrame(z, offsetA);
      const b = this.roadFrame(z, offsetB);
      positions.push(a.x, a.y + lift, a.z, b.x, b.y + lift, b.z);
      const v = z / vScale;
      uvs.push(0, v, 1, v);
      if (i < segments) {
        const n = i * 2;
        indices.push(n, n + 2, n + 1, n + 2, n + 3, n + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    mesh.receiveShadow = true;
    return mesh;
  }

  _buildRoad() {
    const shoulder = this._buildRibbon(-6.8, 6.8, 0.025, this.materials.shoulder, 5);
    shoulder.receiveShadow = true;
    this.group.add(shoulder);
    this.shoulder = shoulder;

    const road = this._buildRibbon(-ROAD_HALF, ROAD_HALF, 0.055, this.materials.road, 7.2);
    road.receiveShadow = true;
    this.group.add(road);
    this.road = road;

    // Edge lines.
    const edgeL = this._buildRibbon(-ROAD_HALF + 0.65, -ROAD_HALF + 0.75, 0.075, this.materials.roadedge, 5);
    const edgeR = this._buildRibbon(ROAD_HALF - 0.75, ROAD_HALF - 0.65, 0.075, this.materials.roadedge, 5);
    this.group.add(edgeL, edgeR);

    // Dashed centre line.
    const segments = [];
    for (let z = ROUTE_START + 4; z < ROUTE_END - 4; z += 11) {
      segments.push(z);
    }
    const dashGeo = new THREE.PlaneGeometry(0.14, 3.2);
    dashGeo.rotateX(-Math.PI / 2);
    const dashes = new THREE.InstancedMesh(dashGeo, this.materials.roadline, segments.length);
    dashes.receiveShadow = true;
    const matrix = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    const pos = new THREE.Vector3();
    segments.forEach((z, i) => {
      const f = this.roadFrame(z, 0);
      pos.set(f.x, f.y + 0.08, f.z);
      q.setFromEuler(new THREE.Euler(0, Math.atan2(f.tx, f.tz), 0));
      matrix.compose(pos, q, scale);
      dashes.setMatrixAt(i, matrix);
    });
    dashes.instanceMatrix.needsUpdate = true;
    this.group.add(dashes);

    // A darker pair of tire-worn ribbons.
    const tireMat = new THREE.MeshBasicMaterial({
      color: 0x262824,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    this.group.add(this._buildRibbon(-2.4, -1.35, 0.072, tireMat, 8));
    this.group.add(this._buildRibbon(1.35, 2.4, 0.072, tireMat, 8));

    // Puddles and patched repairs.
    const rng = mulberry32(1244);
    const puddleGeo = new THREE.CircleGeometry(1, 20);
    puddleGeo.rotateX(-Math.PI / 2);
    const puddles = new THREE.InstancedMesh(puddleGeo, this.materials.puddle, 74);
    const puddlePos = new THREE.Vector3();
    const puddleScale = new THREE.Vector3();
    for (let i = 0; i < 74; i++) {
      const z = 90 + rng() * 5200;
      const offset = (rng() - 0.5) * 7.0;
      const f = this.roadFrame(z, offset);
      puddlePos.set(f.x, f.y + 0.072, f.z);
      puddleScale.set(0.4 + rng() * 2.5, 1, 0.22 + rng() * 1.1);
      q.setFromEuler(new THREE.Euler(0, Math.atan2(f.tx, f.tz) + (rng() - 0.5) * 0.4, 0));
      matrix.compose(puddlePos, q, puddleScale);
      puddles.setMatrixAt(i, matrix);
    }
    puddles.instanceMatrix.needsUpdate = true;
    puddles.receiveShadow = true;
    this.group.add(puddles);
    this.puddleMesh = puddles;

    const patchMat = new THREE.MeshBasicMaterial({
      color: 0x1f211e,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
    });
    const patchGeo = new THREE.PlaneGeometry(1, 1);
    patchGeo.rotateX(-Math.PI / 2);
    const patches = new THREE.InstancedMesh(patchGeo, patchMat, 52);
    for (let i = 0; i < 52; i++) {
      const z = 50 + rng() * 5300;
      const f = this.roadFrame(z, (rng() - 0.5) * 6);
      puddlePos.set(f.x, f.y + 0.069, f.z);
      puddleScale.set(0.5 + rng() * 2.8, 1, 1.4 + rng() * 7);
      q.setFromEuler(new THREE.Euler(0, Math.atan2(f.tx, f.tz) + (rng() - 0.5) * 0.9, 0));
      matrix.compose(puddlePos, q, puddleScale);
      patches.setMatrixAt(i, matrix);
    }
    patches.instanceMatrix.needsUpdate = true;
    this.group.add(patches);

    // Water is added after the road so reflections land over the bridge ravine.
    this._buildWater();
  }

  _buildWater() {
    const waterNormal = makeWaterNormal();
    waterNormal.repeat.set(10, 20);
    const mat = this.materials.water;
    mat.normalMap = waterNormal;
    mat.normalScale = new THREE.Vector2(0.38, 0.38);
    mat.needsUpdate = true;
    this.waterMaterial = mat;
    this.waterNormal = waterNormal;

    const lakeGeo = new THREE.PlaneGeometry(250, 720, 1, 1);
    lakeGeo.rotateX(-Math.PI / 2);
    const lake = new THREE.Mesh(lakeGeo, mat);
    lake.position.set(this._lake.x, this._lake.level, this._lake.z);
    lake.receiveShadow = false;
    this.group.add(lake);
    this.lakeMesh = lake;

    const riverGeo = new THREE.PlaneGeometry(1050, 95, 1, 1);
    riverGeo.rotateX(-Math.PI / 2);
    const river = new THREE.Mesh(riverGeo, mat);
    river.position.set(this.roadX(this._bridge.z), this.roadY(this._bridge.z) - 12, this._bridge.z);
    river.receiveShadow = false;
    this.group.add(river);
    this.riverMesh = river;
  }

  _updateWater(dt) {
    if (!this.waterNormal) return;
    this.waterNormal.offset.x += dt * 0.004;
    this.waterNormal.offset.y += dt * 0.006;
    if (this.waterMaterial) {
      this.waterMaterial.color.setHex(this.night > 0.5 ? 0x344c51 : 0x506e6d);
    }
  }

  _buildBridge() {
    const z0 = this._bridge.z - this._bridge.half;
    const z1 = this._bridge.z + this._bridge.half;
    const railMat = this.materials.darkMetal;
    const concrete = this.materials.concreteDark;

    // Deck underside and cross beams.
    for (let z = z0; z <= z1; z += 10) {
      const f = this.roadFrame(z, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(13, 0.65, 1.1), concrete);
      beam.position.set(f.x, f.y - 0.45, f.z);
      beam.rotation.y = Math.atan2(f.tx, f.tz);
      beam.castShadow = true;
      beam.receiveShadow = true;
      this.group.add(beam);
    }

    // Side railings.
    for (const side of [-1, 1]) {
      const railCurve = [];
      for (let z = z0; z <= z1; z += 4) {
        const f = this.roadFrame(z, side * 6.25);
        railCurve.push(new THREE.Vector3(f.x, f.y + 1.15, f.z));
      }
      const curve = new THREE.CatmullRomCurve3(railCurve);
      const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.055, 7, false), railMat);
      rail.castShadow = true;
      this.group.add(rail);
      const lower = railCurve.map((p) => new THREE.Vector3(p.x, p.y - 0.45, p.z));
      const lowerCurve = new THREE.CatmullRomCurve3(lower);
      this.group.add(new THREE.Mesh(new THREE.TubeGeometry(lowerCurve, 40, 0.045, 6, false), railMat));

      for (let z = z0 + 3; z <= z1; z += 7.5) {
        const f = this.roadFrame(z, side * 6.25);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.25, 0.13), railMat);
        post.position.set(f.x, f.y + 0.55, f.z);
        post.castShadow = true;
        this.group.add(post);
      }
    }

    // Rusted supports reaching into the ravine.
    for (const z of [this._bridge.z - 27, this._bridge.z + 27]) {
      const f = this.roadFrame(z, 0);
      for (const side of [-1, 1]) {
        const p = this.roadFrame(z, side * 4.9);
        const ground = this.terrainHeight(p.x, p.z);
        const height = Math.max(4, f.y - ground);
        const support = new THREE.Mesh(
          new THREE.CylinderGeometry(0.55, 0.8, height + 1, 8),
          concrete
        );
        support.position.set(p.x, f.y - height / 2 - 0.1, p.z);
        support.castShadow = true;
        this.group.add(support);
      }
    }

    // Warning sign before the bridge.
    this._addRoadSign(this._bridge.z - 130, 9.5, 'OLD BRIDGE', 'ONE LANE · RESTORED 1961', {
      bg: '#5f5a3b',
      fg: '#e2d3a7',
      width: 3.2,
      height: 1.1,
    });
  }

  _buildTunnel() {
    const z0 = this._tunnel.start;
    const z1 = this._tunnel.end;
    const inner = 6.3;
    const wallHeight = 2.5;
    const archSegments = 10;
    const step = 3;

    const positions = [];
    const indices = [];
    const ringCount = Math.floor((z1 - z0) / step) + 1;
    const ringPoints = 2 + archSegments + 1; // left wall bottom/top + arch + right wall

    const buildRing = (z) => {
      const f = this.roadFrame(z, 0);
      const pts = [];
      const push = (lat, y) => {
        pts.push(new THREE.Vector3(f.x + f.lx * lat, f.y + y, f.z + f.lz * lat));
      };
      push(-inner, 0);
      push(-inner, wallHeight);
      for (let i = 1; i < archSegments; i++) {
        const t = Math.PI - (i / archSegments) * Math.PI;
        push(Math.cos(t) * inner, wallHeight + Math.sin(t) * inner);
      }
      push(inner, wallHeight);
      push(inner, 0);
      return pts;
    };

    for (let r = 0; r < ringCount; r++) {
      const z = z0 + r * step;
      const ring = buildRing(z);
      for (const p of ring) positions.push(p.x, p.y, p.z);
      if (r < ringCount - 1) {
        const base = r * ringPoints;
        const next = (r + 1) * ringPoints;
        for (let i = 0; i < ringPoints - 1; i++) {
          indices.push(base + i, next + i, base + i + 1, next + i, next + i + 1, base + i + 1);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const tunnelMat = new THREE.MeshStandardMaterial({
      color: 0x393c38,
      roughness: 0.98,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const tunnel = new THREE.Mesh(geo, tunnelMat);
    tunnel.receiveShadow = true;
    this.group.add(tunnel);

    // Portal facades made of stone blocks.
    for (const z of [z0 - 0.4, z1 + 0.4]) {
      const f = this.roadFrame(z, 0);
      const heading = Math.atan2(f.tx, f.tz);
      const portal = new THREE.Group();
      portal.position.set(f.x, f.y, f.z);
      portal.rotation.y = heading;
      for (let i = 0; i < 12; i++) {
        const a = Math.PI - (i / 11) * Math.PI;
        const block = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.75, 0.65), this.materials.concreteDark);
        const r = inner + 0.95;
        block.position.set(Math.cos(a) * r, wallHeight + Math.sin(a) * r + 0.4, 0);
        block.rotation.z = a - Math.PI / 2;
        portal.add(block);
      }
      for (const side of [-1, 1]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5.8, 0.8), this.materials.concreteDark);
        pillar.position.set(side * (inner + 0.5), 2.7, 0);
        portal.add(pillar);
      }
      portal.traverse((n) => {
        if (n.isMesh) {
          n.castShadow = true;
          n.receiveShadow = true;
        }
      });
      this.group.add(portal);
    }

    // Lights inside the tunnel.
    for (let z = z0 + 10; z < z1; z += 24) {
      const f = this.roadFrame(z, 0);
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.08, 0.24),
        new THREE.MeshStandardMaterial({
          color: 0x413118,
          emissive: 0xffb65f,
          emissiveIntensity: 1.6,
          toneMapped: false,
        })
      );
      lamp.position.set(f.x - f.lx * 5.2, f.y + wallHeight + 2.7, f.z - f.lz * 5.2);
      this.group.add(lamp);
    }
    const tunnelLight = new THREE.PointLight(0xffb36a, 2.4, 30, 2);
    const tf = this.roadFrame((z0 + z1) / 2, 0);
    tunnelLight.position.set(tf.x, tf.y + 4.0, tf.z);
    this.group.add(tunnelLight);
    this.tunnelLight = tunnelLight;

    // Rock mass around the tunnel mouth.
    const rng = mulberry32(4021);
    for (let i = 0; i < 16; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const z = z0 - 18 + rng() * (z1 - z0 + 36);
      const f = this.roadFrame(z, side * (14 + rng() * 25));
      const scale = 2.2 + rng() * 8.5;
      this._addInstancedSingle('rock_large', f.x, this.terrainHeight(f.x, f.z), f.z, rng() * Math.PI * 2, scale, true);
    }

    this.headlightZone = { visible: true };
    this.tunnelSign = this._addRoadSign(z0 - 75, 9.5, 'MOUNTAIN PASS TUNNEL', 'LIGHTS ON · 1.2 KM', {
      bg: '#364841',
      fg: '#e4d6b0',
      width: 3.5,
      height: 1.1,
    });
  }

  // -------------------------------------------------------------- vegetation

  _buildVegetation() {
    const rng = mulberry32(9017);
    const pineTypes = ['pine_a', 'pine_b', 'pine_c'];
    const lowTypes = ['tree_a', 'tree_large', 'tree_fall'];
    const highPine = [[], [], []];
    const lowPine = [[], [], []];
    const birch = [];
    const oak = [];
    const snow = [];
    const autumn = [];
    const dead = [];

    for (let i = 0; i < 1680; i++) {
      const z = 30 + rng() * 5470;
      const side = rng() > 0.5 ? 1 : -1;
      const distance = 12 + Math.pow(rng(), 0.68) * 152;
      const rx = this.roadX(z);
      const x = rx + side * distance;
      if (!this._canPlaceTree(x, z, 10)) continue;
      const zone = this.zoneAt(z);
      const p = { x, z, scale: 0.72 + rng() * 0.72, rot: rng() * Math.PI * 2 };
      if (distance < 43) {
        if (zone === 2 && rng() < 0.4) snow.push(p);
        else highPine[i % 3].push(p);
      } else {
        lowPine[i % 3].push(p);
      }
    }

    for (let i = 0; i < 560; i++) {
      const z = 420 + rng() * 5050;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (11 + Math.pow(rng(), 0.75) * 78);
      if (!this._canPlaceTree(x, z, 9)) continue;
      const p = { x, z, scale: 0.7 + rng() * 0.6, rot: rng() * Math.PI * 2 };
      const zone = this.zoneAt(z);
      if (zone === 1 && rng() < 0.4) autumn.push(p);
      else if (zone === 2 && rng() < 0.22) dead.push(p);
      else if (rng() < 0.48) birch.push(p);
      else oak.push(p);
    }

    for (let i = 0; i < 90; i++) {
      const z = 870 + rng() * 760;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (14 + rng() * 70);
      if (!this._canPlaceTree(x, z, 9)) continue;
      autumn.push({ x, z, scale: 0.64 + rng() * 0.55, rot: rng() * Math.PI * 2 });
    }
    for (let i = 0; i < 110; i++) {
      const z = 2450 + rng() * 1250;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (13 + rng() * 90);
      if (!this._canPlaceTree(x, z, 9)) continue;
      if (rng() < 0.5) snow.push({ x, z, scale: 0.58 + rng() * 0.48, rot: rng() * Math.PI * 2 });
      else dead.push({ x, z, scale: 0.56 + rng() * 0.55, rot: rng() * Math.PI * 2 });
    }

    // A few trees around the lake and Eden deliberately break the symmetry.
    for (let i = 0; i < 80; i++) {
      const z = 4030 + rng() * 420;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (12 + rng() * 50);
      if (!this._canPlaceTree(x, z, 8)) continue;
      if (rng() < 0.6) birch.push({ x, z, scale: 0.7 + rng() * 0.5, rot: rng() * Math.PI * 2 });
      else oak.push({ x, z, scale: 0.7 + rng() * 0.48, rot: rng() * Math.PI * 2 });
    }
    for (let i = 0; i < 90; i++) {
      const z = 5120 + rng() * 390;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (12 + rng() * 48);
      if (!this._canPlaceTree(x, z, 7)) continue;
      oak.push({ x, z, scale: 0.74 + rng() * 0.58, rot: rng() * Math.PI * 2 });
    }

    pineTypes.forEach((name, i) => this._instantiate(name, highPine[i], { wind: true, heightRange: [9, 18] }));
    lowTypes.forEach((name, i) => this._instantiate(name, lowPine[i], { wind: true, heightRange: [7, 16], far: true }));
    this._instantiate('birch_tree', birch, { wind: true, heightRange: [7, 12] });
    this._instantiate('tree_oak', oak, { wind: true, heightRange: [8, 15] });
    this._instantiate('pine_snow', snow, { wind: true, heightRange: [7, 12] });
    this._instantiate('pine_autumn', autumn, { wind: true, heightRange: [8, 14] });
    this._instantiate('dead_tree', dead, { wind: true, heightRange: [5, 10], strength: 0.3 });

    // Bushes and ferns.
    const bushes = [];
    const flowers = [];
    const ferns = [];
    const grass = [];
    const logs = [];
    for (let i = 0; i < 900; i++) {
      const z = 60 + rng() * 5440;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (7 + rng() * 55);
      if (this._onPad(x, z, 1) || this.isWater(x, z)) continue;
      const p = { x, z, scale: 0.6 + rng() * 1.1, rot: rng() * Math.PI * 2 };
      if (i % 11 === 0) flowers.push(p);
      else if (i % 5 === 0) ferns.push(p);
      else bushes.push(p);
    }
    for (let i = 0; i < 3100; i++) {
      const z = 30 + rng() * 5480;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (4.9 + Math.pow(rng(), 1.8) * 28);
      if (this._onPad(x, z, 1) || this.isWater(x, z)) continue;
      grass.push({ x, z, scale: 0.55 + rng() * 1.2, rot: rng() * Math.PI * 2 });
    }
    for (let i = 0; i < 36; i++) {
      const z = 180 + rng() * 5200;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (9 + rng() * 22);
      logs.push({ x, z, scale: 0.7 + rng() * 1.3, rot: rng() * Math.PI * 2 });
    }
    this._instantiate('bush', bushes, { wind: true, heightRange: [0.8, 2.4], strength: 0.25, castShadow: false });
    this._instantiate('bush_flowers', flowers, { wind: true, heightRange: [0.8, 2.2], strength: 0.3, castShadow: false });
    this._instantiate('fern', ferns, { wind: true, heightRange: [0.45, 1.2], strength: 0.25, castShadow: false });
    this._instantiate('tall_grass', grass, { wind: true, heightRange: [0.45, 1.6], strength: 0.2, castShadow: false });
    this._instantiate('wood_log', logs, { wind: false, heightRange: [0.3, 1.1], castShadow: true });
  }

  _canPlaceTree(x, z, roadClearance) {
    if (this.distanceToRoad(x, z) < roadClearance) return false;
    if (this._onPad(x, z, 3)) return false;
    if (this.isWater(x, z)) return false;
    if (z > this._tunnel.start - 20 && z < this._tunnel.end + 20 && this.distanceToRoad(x, z) < 18) return false;
    return true;
  }

  _onPad(x, z, margin = 0) {
    for (const p of this.pads) {
      const d = Math.hypot((x - p.x) / (p.rx + margin), (z - p.z) / (p.rz + margin));
      if (d < 1) return true;
    }
    return false;
  }

  _instantiate(name, placements, options = {}) {
    if (!placements.length) return;
    const template = this.templates[name];
    if (!template) return;
    const {
      wind = false,
      heightRange = [template.height, template.height],
      strength = null,
      castShadow = false,
      far = false,
    } = options;
    const rng = mulberry32(name.length * 455 + placements.length);
    const matrix = new THREE.Matrix4();
    const windMultiplier = strength == null ? (far ? 0.55 : 1.0) : strength;

    // Each tree is split into trunk and leaf parts. All parts need exactly
    // the same per-instance transform or the canopy drifts off the trunk.
    const transforms = placements.map((p) => {
      const h = heightRange[0] + rng() * (heightRange[1] - heightRange[0]);
      const heightScale = h / Math.max(0.5, template.height);
      const widthJitter = 0.83 + rng() * 0.36;
      return {
        pos: new THREE.Vector3(p.x, this.terrainHeight(p.x, p.z) - 0.05, p.z),
        quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, p.rot, 0)),
        scale: new THREE.Vector3(heightScale * widthJitter, heightScale, heightScale * widthJitter),
      };
    });

    for (const part of template.parts) {
      const isLeaf =
        /leaf|foliage|grass|flower|pine|bush|fern|orange|green/i.test(part.material.name || '') &&
        !/bark|wood|trunk/i.test(part.material.name || '');
      const material = part.material.clone();
      material.envMapIntensity = 0.55;
      if (name === 'tree_a' || name === 'tree_large') {
        if (material.name === 'foliage') material.color.setHex(0x3f6138);
        if (material.name === 'wood') material.color.setHex(0x65462d);
      }
      if (name === 'tree_fall') {
        if (material.name === 'foliageFall') material.color.setHex(0x9a5a2f);
        if (material.name === 'rock') material.color.setHex(0x6b5b3f);
      }
      if (isLeaf && wind) {
        const uniforms = enableWind(material, {
          height: template.height,
          strength: template.height * 0.009 * windMultiplier,
        });
        this.windUniforms.push(uniforms);
      }
      const mesh = new THREE.InstancedMesh(part.geometry, material, placements.length);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      transforms.forEach((t, i) => {
        matrix.compose(t.pos, t.quat, t.scale);
        mesh.setMatrixAt(i, matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      this.group.add(mesh);
    }
  }

  _addInstancedSingle(name, x, y, z, rot, scale, castShadow = true) {
    const template = this.templates[name];
    if (!template) return;
    const group = new THREE.Group();
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rot, 0));
    for (const part of template.parts) {
      const mesh = new THREE.Mesh(part.geometry, part.material);
      mesh.position.set(x, y, z);
      mesh.quaternion.copy(quat);
      mesh.scale.setScalar(scale);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    this.group.add(group);
    return group;
  }

  _buildForestDetails() {
    const rng = mulberry32(6113);
    const rocks = [];
    const medium = [];
    const small = [];
    for (let i = 0; i < 260; i++) {
      const z = 120 + rng() * 5350;
      const side = rng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (12 + Math.pow(rng(), 0.8) * 130);
      if (this._onPad(x, z, 2) || this.isWater(x, z)) continue;
      const p = { x, z, scale: 0.5 + rng() * 2.4, rot: rng() * Math.PI * 2 };
      if (i % 3 === 0) rocks.push(p);
      else if (i % 3 === 1) medium.push(p);
      else small.push(p);
    }
    this._instantiate('rock_large', rocks, { wind: false, heightRange: [1.2, 5.5], castShadow: true });
    this._instantiate('rock_medium', medium, { wind: false, heightRange: [0.7, 3.0], castShadow: true });
    this._instantiate('rock_small', small, { wind: false, heightRange: [0.35, 1.4], castShadow: false });
  }

  // -------------------------------------------------------------- building blocks

  _box(w, h, d, material, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  _addWindow(group, x, y, z, rotY = 0, lit = false, w = 0.92, h = 1.12) {
    const win = new THREE.Group();
    win.position.set(x, y, z);
    win.rotation.y = rotY;
    const glassMat = lit ? this.materials.windowLit.clone() : this.materials.windowDark;
    if (lit) {
      glassMat.emissiveIntensity = 0.04;
      this.windowMaterials.push(glassMat);
    }
    const glass = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.045), glassMat);
    glass.position.z = 0.01;
    win.add(glass);
    const frameMat = this.materials.darkWood;
    const frameSize = 0.07;
    win.add(this._box(frameSize, h + 0.12, 0.08, frameMat, -w / 2, 0, 0.03));
    win.add(this._box(frameSize, h + 0.12, 0.08, frameMat, w / 2, 0, 0.03));
    win.add(this._box(w + 0.12, frameSize, 0.08, frameMat, 0, h / 2, 0.03));
    win.add(this._box(w + 0.12, frameSize, 0.08, frameMat, 0, -h / 2, 0.03));
    win.add(this._box(0.045, h, 0.05, frameMat, 0, 0, 0.035));
    group.add(win);
    return win;
  }

  _addHouse(x, z, rotation = 0, opts = {}) {
    const {
      width = 8.4,
      depth = 10,
      height = 3.4,
      style = 'plaster',
      lit = false,
      damage = 0,
      porch = true,
      name = 'house',
    } = opts;
    const group = new THREE.Group();
    const ground = this.terrainHeight(x, z) - 0.06;
    group.position.set(x, ground, z);
    group.rotation.y = rotation;
    const wallMat = style === 'wood' ? this.materials.wood : style === 'dark' ? this.materials.plasterDark : this.materials.plaster;
    const roofMat = damage > 0.5 ? this.materials.roofDark : this.materials.roof;

    group.add(this._box(width + 0.7, 0.45, depth + 0.7, this.materials.concreteDark, 0, 0.22, 0));
    group.add(this._box(width, height, depth, wallMat, 0, height / 2 + 0.42, 0));

    const roofAngle = 0.52;
    const roofRise = (width / 4) * Math.tan(roofAngle);
    const leftRoof = this._box(width / 2 + 0.65, 0.17, depth + 0.9, roofMat, -width / 4, height + 0.42 + roofRise / 2, 0);
    leftRoof.rotation.z = roofAngle;
    const rightRoof = this._box(width / 2 + 0.65, 0.17, depth + 0.9, roofMat, width / 4, height + 0.42 + roofRise / 2, 0);
    rightRoof.rotation.z = -roofAngle;
    group.add(leftRoof, rightRoof);

    // Triangular gable ends.
    const triangle = new THREE.Shape();
    triangle.moveTo(-width / 2, 0);
    triangle.lineTo(width / 2, 0);
    triangle.lineTo(0, roofRise * 2);
    triangle.closePath();
    const gableGeo = new THREE.ShapeGeometry(triangle);
    for (const side of [-1, 1]) {
      const gable = new THREE.Mesh(gableGeo, wallMat);
      gable.position.set(0, height + 0.42, side * depth / 2 + side * 0.01);
      gable.rotation.y = side < 0 ? Math.PI : 0;
      gable.castShadow = true;
      gable.receiveShadow = true;
      group.add(gable);
    }

    if (damage > 0.35) {
      rightRoof.visible = false;
      for (let i = 0; i < 4; i++) {
        const beam = this._box(0.15, 0.15, depth * (0.45 + i * 0.1), this.materials.darkWood, width * 0.22, height + 0.6 + i * 0.16, 0);
        beam.rotation.z = -0.4;
        group.add(beam);
      }
    }

    // Front windows and door (front is +z).
    const litCount = lit ? 2 : 0;
    this._addWindow(group, -width * 0.26, height * 0.57 + 0.4, depth / 2 + 0.03, 0, litCount > 0, 1.0, 1.15);
    this._addWindow(group, width * 0.26, height * 0.57 + 0.4, depth / 2 + 0.03, 0, litCount > 1, 1.0, 1.15);
    const door = this._box(1.0, 2.15, 0.11, damage > 0.4 ? this.materials.darkWood : this.materials.darkWood, 0, 1.48, depth / 2 + 0.04);
    group.add(door);
    group.add(this._box(0.2, 0.2, 0.2, this.materials.metal, 0.27, 1.48, depth / 2 + 0.11));

    // Side windows.
    this._addWindow(group, -width / 2 - 0.03, height * 0.63, -depth * 0.18, -Math.PI / 2, false, 0.85, 1);
    this._addWindow(group, width / 2 + 0.03, height * 0.63, depth * 0.12, Math.PI / 2, false, 0.85, 1);

    if (porch) {
      const porchDepth = 2.2;
      const porchX = width * 0.12;
      const deck = this._box(width * 0.55, 0.16, porchDepth, this.materials.darkWood, porchX, 0.52, depth / 2 + porchDepth / 2);
      group.add(deck);
      for (const px of [-width * 0.18, width * 0.18]) {
        const post = this._box(0.16, 2.8, 0.16, this.materials.darkWood, porchX + px, 1.9, depth / 2 + porchDepth - 0.2);
        group.add(post);
      }
      const porchRoof = this._box(width * 0.62, 0.14, porchDepth + 0.25, roofMat, porchX, 3.25, depth / 2 + porchDepth / 2);
      porchRoof.rotation.x = 0.08;
      group.add(porchRoof);
    }

    const chimney = this._box(0.75, 2.0, 0.75, this.materials.concreteDark, -width * 0.28, height + roofRise + 0.2, -depth * 0.28);
    group.add(chimney);

    // A few boarded windows / fallen shingles for the abandoned feeling.
    if (damage > 0.25) {
      const boardMat = this.materials.darkWood;
      for (let i = 0; i < 3; i++) {
        const board = this._box(1.4, 0.12, 0.05, boardMat, -width * 0.26, height * 0.52 + i * 0.26, depth / 2 + 0.11);
        board.rotation.z = (i - 1) * 0.28;
        group.add(board);
      }
    }
    if (damage > 0.55) {
      for (let i = 0; i < 7; i++) {
        const debris = this._box(0.18 + Math.random() * 0.5, 0.12, 0.12 + Math.random() * 0.5, this.materials.darkWood, (Math.random() - 0.5) * width, 0.12, (Math.random() - 0.5) * depth);
        debris.rotation.z = Math.random() * 0.8;
        group.add(debris);
      }
    }

    // A small spill of warm light inside, if inhabited.
    if (lit) {
      const light = new THREE.PointLight(0xffb56d, 0, 8, 2);
      light.position.set(0, 2.1, 0.5);
      group.add(light);
      this.lampLights = this.lampLights || [];
      this.lampLights.push(light);
    }

    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.addCollider(x, z, Math.max(width, depth) * 0.52, name);
    return group;
  }

  _addBarn(x, z, rotation = 0, opts = {}) {
    const group = new THREE.Group();
    const ground = this.terrainHeight(x, z) - 0.06;
    group.position.set(x, ground, z);
    group.rotation.y = rotation;
    const w = opts.width || 9;
    const d = opts.depth || 13;
    const h = opts.height || 4.2;
    group.add(this._box(w + 0.4, 0.4, d + 0.4, this.materials.concreteDark, 0, 0.2, 0));
    group.add(this._box(w, h, d, this.materials.darkWood, 0, h / 2 + 0.4, 0));
    const angle = 0.7;
    const rise = (w / 4) * Math.tan(angle);
    const l = this._box(w / 2 + 0.4, 0.17, d + 0.6, this.materials.roofDark, -w / 4, h + 0.4 + rise / 2, 0);
    l.rotation.z = angle;
    const r = this._box(w / 2 + 0.4, 0.17, d + 0.6, this.materials.roofDark, w / 4, h + 0.4 + rise / 2, 0);
    r.rotation.z = -angle;
    group.add(l, r);
    const door = this._box(3.1, 3.1, 0.18, this.materials.rust, 0, 1.9, d / 2 + 0.1);
    group.add(door);
    for (let i = 0; i < 5; i++) {
      group.add(this._box(3.2, 0.1, 0.12, this.materials.darkWood, 0, 0.8 + i * 0.55, d / 2 + 0.23));
    }
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.addCollider(x, z, Math.max(w, d) * 0.53, 'barn');
    return group;
  }

  _addGasStation(x, z, rotation = 0) {
    const group = new THREE.Group();
    const ground = this.terrainHeight(x, z) - 0.04;
    group.position.set(x, ground, z);
    group.rotation.y = rotation;

    const pad = this._box(26, 0.12, 18, this.materials.concrete, 0, 0.06, 0);
    pad.receiveShadow = true;
    group.add(pad);

    // Shop.
    const shop = this._addHouse(0, 6.4, 0, {
      width: 7.8,
      depth: 5.4,
      height: 3.0,
      style: 'wood',
      porch: false,
      damage: 0.4,
      name: 'gas shop',
    });
    shop.position.set(x, ground, z);
    shop.rotation.y = rotation;
    // Remove from parent and group locally so the whole station rotates together.
    this.group.remove(shop);
    if (this.colliders.length && this.colliders[this.colliders.length - 1].name === 'gas shop') {
      this.colliders.pop();
    }
    shop.position.set(0, 0, 6.8);
    shop.rotation.y = 0;
    group.add(shop);

    // Canopy.
    const canopy = this._box(16, 0.35, 9.2, this.materials.concreteDark, 0, 5.1, -1.8);
    group.add(canopy);
    const trim = this._box(16.4, 0.12, 9.5, this.materials.metal, 0, 5.34, -1.8);
    group.add(trim);
    for (const cx of [-6.3, 6.3]) {
      for (const cz of [-5.4, 1.8]) {
        const column = this._box(0.34, 4.9, 0.34, this.materials.darkMetal, cx, 2.55, cz);
        group.add(column);
      }
    }

    // Pumps.
    for (const px of [-3.2, 3.2]) {
      const pump = new THREE.Group();
      pump.position.set(px, 0.1, -1.8);
      const body = this._box(0.75, 1.7, 0.62, this.materials.rust, 0, 0.85, 0);
      pump.add(body);
      const head = this._box(0.82, 0.28, 0.7, this.materials.darkMetal, 0, 1.82, 0);
      pump.add(head);
      const display = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.35),
        new THREE.MeshBasicMaterial({ map: this._signTexture('00.0', '', { bg: '#26302b', fg: '#d1c18a', width: 256, height: 200 }) })
      );
      display.position.set(0, 1.35, 0.32);
      pump.add(display);
      const hose = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 5, 12, Math.PI * 1.1), this.materials.black);
      hose.position.set(0.48, 1.0, 0);
      hose.rotation.z = -0.5;
      pump.add(hose);
      pump.traverse((n) => {
        if (n.isMesh) {
          n.castShadow = true;
          n.receiveShadow = true;
        }
      });
      group.add(pump);
    }

    // Tall, tattered fuel sign.
    const pole = this._box(0.23, 9.5, 0.23, this.materials.darkMetal, -8.6, 4.75, -6.8);
    group.add(pole);
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 2.5),
      new THREE.MeshStandardMaterial({
        map: makeTextTexture('HARLOW', 'FUEL & REST', {
          width: 640,
          height: 300,
          bg: '#4c4b3a',
          fg: '#e1d2a6',
          font: '700 100px Georgia, serif',
          subFont: '500 34px Arial, sans-serif',
        }),
        roughness: 0.8,
        metalness: 0.05,
        side: THREE.DoubleSide,
      })
    );
    sign.position.set(-8.6, 8.4, -6.8);
    sign.rotation.y = Math.PI;
    group.add(sign);
    sign.lookAt(new THREE.Vector3(0, 8.4, -6.8));

    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.addCollider(x, z, 12, 'petrol station');
    return group;
  }

  _signTexture(main, sub = '', opts = {}) {
    const width = opts.width || 512;
    const height = opts.height || 220;
    return makeTextTexture(main, sub, {
      width,
      height,
      bg: opts.bg || '#314238',
      fg: opts.fg || '#e2d5b4',
      border: true,
      font: opts.font || '600 72px Georgia, serif',
      subFont: opts.subFont || '500 25px Arial, sans-serif',
    });
  }

  _addRoadSign(z, offset, main, sub = '', opts = {}) {
    const f = this.roadFrame(z, offset);
    const group = new THREE.Group();
    const ground = this.terrainHeight(f.x, f.z);
    group.position.set(f.x, ground, f.z);
    group.rotation.y = Math.atan2(f.tx, f.tz) + Math.PI;
    const postMat = this.materials.darkMetal;
    const w = opts.width || 3;
    const h = opts.height || 1.1;
    const signMat = new THREE.MeshStandardMaterial({
      map: this._signTexture(main, sub, opts),
      roughness: 0.78,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(w, h), signMat);
    sign.position.set(0, 2.4 + h / 2, 0);
    group.add(sign);
    for (const x of [-w * 0.32, w * 0.32]) {
      const post = this._box(0.09, 2.8, 0.09, postMat, x, 1.4, -0.04);
      group.add(post);
    }
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    return group;
  }

  _addOverheadSign(z, main, sub, side = 'right') {
    const f = this.roadFrame(z, 0);
    const group = new THREE.Group();
    group.position.set(f.x, f.y, f.z);
    group.rotation.y = Math.atan2(f.tx, f.tz);
    const span = 13;
    const postMat = this.materials.darkMetal;
    for (const sx of [-span / 2, span / 2]) {
      const post = this._box(0.22, 7.1, 0.22, postMat, sx, 3.55, 0);
      group.add(post);
    }
    group.add(this._box(span, 0.2, 0.2, postMat, 0, 7.0, 0));
    const signMat = new THREE.MeshStandardMaterial({
      map: makeTextTexture(main, sub, {
        width: 900,
        height: 260,
        bg: '#2f4739',
        fg: '#e2dac1',
        font: '600 96px Arial, sans-serif',
        subFont: '500 31px Arial, sans-serif',
      }),
      roughness: 0.7,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.3, 2.4), signMat);
    sign.position.set(side === 'right' ? 1.8 : -1.8, 5.6, -0.14);
    sign.rotation.y = Math.PI;
    group.add(sign);
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
  }

  _addCar(model, x, z, rotation = 0, scale = 1, yLift = 0, name = 'wreck') {
    const template = this.vehicleTemplates[model];
    if (!template) return null;
    const car = template.clone(true);
    car.position.set(x, this.terrainHeight(x, z) + 0.03 + yLift, z);
    car.rotation.y = rotation;
    const size = template.userData.size || new THREE.Vector3(4, 1.7, 2);
    car.scale.setScalar(scale);
    // A little random wear in the form of a subtle lean and sun-bleached paint.
    car.rotation.z = (Math.random() - 0.5) * 0.025;
    car.traverse((node) => {
      if (!node.isMesh || !node.material) return;
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      const next = mats.map((source) => {
        const material = source.clone();
        if (/window|glass|light/i.test(source.name || '')) return material;
        if (material.color) {
          material.color.lerp(new THREE.Color(0x7c705f), 0.42);
          material.color.offsetHSL(0, -0.14, -0.03);
        }
        material.roughness = Math.min(1, (material.roughness ?? 0.7) + 0.16);
        material.metalness = Math.max(0.05, (material.metalness ?? 0.1) * 0.7);
        return material;
      });
      node.material = Array.isArray(node.material) ? next : next[0];
    });
    this.group.add(car);
    this.addCollider(x, z, Math.max(size.x, size.z) * 0.5 * scale, name);
    return car;
  }

  _addTent(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const tentMat = this.materials.tent;
    const left = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.5), tentMat);
    left.rotation.set(0, 0, -0.95);
    left.position.set(-0.76, 1.04, 0);
    left.geometry.attributes.uv.needsUpdate = true;
    left.castShadow = true;
    const right = left.clone();
    right.rotation.z = 0.95;
    right.position.x = 0.76;
    right.scale.x = -1;
    group.add(left, right);
    const backGeo = new THREE.BufferGeometry();
    backGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      -1.4, 0, -1.7, 1.4, 0, -1.7, 0, 1.75, -1.7,
    ], 3));
    backGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
    backGeo.computeVertexNormals();
    const back = new THREE.Mesh(backGeo, this.materials.tent);
    back.material.side = THREE.DoubleSide;
    group.add(back);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.6, 6), this.materials.metal);
    pole.position.set(0, 1.3, -0.05);
    group.add(pole);
    const sleeping = this._box(1.0, 0.12, 1.8, this.materials.cloth, 0.4, 0.12, 0.1);
    group.add(sleeping);
    for (let i = 0; i < 5; i++) {
      const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 5), this.materials.darkMetal);
      peg.rotation.z = Math.PI / 2;
      peg.position.set(-1.55 + (i % 2) * 3.1, 0.2, -1.75 + Math.floor(i / 2) * 3.4);
      group.add(peg);
    }
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.addCollider(x, z, 2.2, 'tent');
    return group;
  }

  _addCampfire(x, z) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z) + 0.03, z);
    for (let i = 0; i < 8; i++) {
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + Math.random() * 0.12, 0), this.materials.concreteDark);
      const angle = (i / 8) * Math.PI * 2;
      stone.position.set(Math.cos(angle) * 0.65, 0.12, Math.sin(angle) * 0.65);
      stone.scale.y = 0.65;
      stone.rotation.set(Math.random(), Math.random(), Math.random());
      stone.castShadow = true;
      group.add(stone);
    }
    for (let i = 0; i < 4; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.9, 6), this.materials.darkWood);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = (i / 4) * Math.PI;
      log.position.set(0, 0.18, 0);
      group.add(log);
    }
    const ember = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 5),
      new THREE.MeshStandardMaterial({ color: 0x301e12, emissive: 0xff6b2a, emissiveIntensity: 1.4, roughness: 0.8 })
    );
    ember.position.y = 0.13;
    group.add(ember);
    this.group.add(group);
    return group;
  }

  _addBench(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    group.add(this._box(2.2, 0.12, 0.45, this.materials.wood, 0, 0.55, 0));
    group.add(this._box(2.2, 0.55, 0.1, this.materials.wood, 0, 0.9, -0.22));
    for (const sx of [-0.82, 0.82]) {
      group.add(this._box(0.12, 0.62, 0.38, this.materials.darkMetal, sx, 0.28, 0));
    }
    group.traverse((n) => {
      if (n.isMesh) n.castShadow = true;
    });
    this.group.add(group);
    return group;
  }

  _addPicnicTable(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    group.add(this._box(2.4, 0.12, 0.85, this.materials.wood, 0, 0.82, 0));
    for (const side of [-1, 1]) {
      group.add(this._box(2.5, 0.1, 0.3, this.materials.wood, 0, 0.48, side * 0.9));
      group.add(this._box(0.14, 0.8, 0.7, this.materials.darkWood, side * 0.8, 0.4, 0));
    }
    group.traverse((n) => {
      if (n.isMesh) n.castShadow = true;
    });
    this.group.add(group);
    return group;
  }

  _addTelephonePole(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.23, 9.5, 7), this.materials.darkWood);
    pole.position.y = 4.75;
    pole.castShadow = true;
    group.add(pole);
    group.add(this._box(2.3, 0.16, 0.16, this.materials.darkWood, 0, 8.4, 0));
    for (const px of [-0.85, 0.85]) {
      const insulator = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.2, 6), this.materials.metal);
      insulator.position.set(px, 8.56, 0);
      group.add(insulator);
    }
    this.group.add(group);
    return group;
  }

  _addTelephoneLine(points) {
    const mat = new THREE.LineBasicMaterial({ color: 0x1e211e, transparent: true, opacity: 0.64 });
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const positions = [];
      for (let j = 0; j <= 12; j++) {
        const t = j / 12;
        const x = lerp(a.x, b.x, t);
        const z = lerp(a.z, b.z, t);
        const y = lerp(a.y, b.y, t) - Math.sin(t * Math.PI) * 0.85;
        positions.push(x, y, z);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      this.group.add(new THREE.Line(geo, mat));
    }
  }

  _addStreetlamp(x, z, rotation = 0, working = false) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 5.5, 7), this.materials.darkMetal);
    pole.position.y = 2.75;
    group.add(pole);
    const arm = this._box(1.2, 0.1, 0.1, this.materials.darkMetal, 0.48, 5.43, 0);
    arm.rotation.z = 0.12;
    group.add(arm);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.2, 8), this.materials.darkMetal);
    shade.position.set(1.05, 5.28, 0);
    shade.rotation.z = 0.1;
    group.add(shade);
    const bulbMat = (working ? this.materials.lamp : this.materials.darkMetal).clone();
    if (working) this.lampMaterials.push(bulbMat);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), bulbMat);
    bulb.position.set(1.05, 5.12, 0);
    group.add(bulb);
    if (working) {
      const light = new THREE.PointLight(0xffb877, 0, 10, 2);
      light.position.set(1.05, 5.0, 0);
      group.add(light);
      this.lampLights = this.lampLights || [];
      this.lampLights.push(light);
    }
    group.traverse((n) => {
      if (n.isMesh) n.castShadow = true;
    });
    this.group.add(group);
    return group;
  }

  _addFence(x, z, length, rotation = 0, material = this.materials.wood) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const posts = Math.max(2, Math.floor(length / 2.2));
    for (let i = 0; i <= posts; i++) {
      const px = -length / 2 + (i / posts) * length;
      const post = this._box(0.1, 1.2, 0.1, material, px, 0.6, 0);
      group.add(post);
    }
    group.add(this._box(length, 0.08, 0.07, material, 0, 0.88, 0));
    group.add(this._box(length, 0.07, 0.07, material, 0, 0.5, 0));
    group.traverse((n) => {
      if (n.isMesh) n.castShadow = true;
    });
    this.group.add(group);
    return group;
  }

  _addStringLights(points) {
    const bulbs = [];
    const mat = new THREE.MeshStandardMaterial({
      color: 0x3a2b18,
      emissive: 0xffc36c,
      emissiveIntensity: 2.2,
      toneMapped: false,
    });
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      for (let j = 1; j < 7; j++) {
        const t = j / 7;
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 5), mat);
        const sag = Math.sin(t * Math.PI) * 0.35;
        bulb.position.set(lerp(a.x, b.x, t), lerp(a.y, b.y, t) - sag, lerp(a.z, b.z, t));
        this.group.add(bulb);
        bulbs.push(bulb);
      }
    }
    this.lampMaterials.push(mat);
    return bulbs;
  }

  _addGarden(x, z, w, d, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    group.add(this._box(w, 0.18, d, this.materials.darkWood, 0, 0.1, 0));
    const rows = Math.max(3, Math.floor(d / 1.1));
    const cropMat = new THREE.MeshStandardMaterial({ color: 0x3f5a33, roughness: 0.9 });
    for (let i = 0; i < rows; i++) {
      const row = this._box(w * 0.82, 0.1, 0.45, cropMat, 0, 0.25, -d / 2 + 0.5 + i * (d / rows));
      group.add(row);
    }
    for (let i = 0; i < 12; i++) {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.18 + Math.random() * 0.12, 6, 4), cropMat);
      bush.position.set((Math.random() - 0.5) * w * 0.75, 0.42, (Math.random() - 0.5) * d * 0.8);
      bush.scale.y = 0.8;
      group.add(bush);
    }
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    return group;
  }

  _addGreenhouse(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const frameMat = this.materials.darkMetal;
    const glass = this.materials.glass.clone();
    glass.opacity = 0.2;
    const w = 5.2, d = 7.2, h = 3.0;
    group.add(this._box(w + 0.3, 0.22, d + 0.3, this.materials.concrete, 0, 0.11, 0));
    const roof = this._box(w, 0.08, d, glass, 0, h, 0);
    roof.rotation.x = 0;
    group.add(roof);
    for (const sx of [-w / 2, w / 2]) {
      for (const sz of [-d / 2, d / 2]) {
        const post = this._box(0.1, h, 0.1, frameMat, sx, h / 2, sz);
        group.add(post);
      }
    }
    for (const sz of [-d / 2, d / 2]) {
      group.add(this._box(w, 0.08, 0.08, frameMat, 0, h, sz));
    }
    for (const sx of [-w / 2, w / 2]) {
      group.add(this._box(0.08, 0.08, d, frameMat, sx, h, 0));
    }
    const glassWall = this._box(w, h, 0.04, glass, 0, h / 2, d / 2);
    group.add(glassWall);
    group.add(this._box(0.04, h, d, glass, -w / 2, h / 2, 0));
    group.add(this._box(0.04, h, d, glass, w / 2, h / 2, 0));
    // Plant benches inside.
    for (const sx of [-1.4, 1.4]) {
      group.add(this._box(1.1, 0.15, d - 1.0, this.materials.wood, sx, 0.75, 0));
      for (let i = 0; i < 5; i++) {
        const plant = new THREE.Mesh(new THREE.SphereGeometry(0.22, 5, 4), new THREE.MeshStandardMaterial({ color: 0x4f7a47, roughness: 0.9 }));
        plant.position.set(sx + (Math.random() - 0.5) * 0.6, 1.0, -d / 2 + 1 + i * 1.1);
        plant.scale.y = 1.4;
        group.add(plant);
      }
    }
    group.traverse((n) => {
      if (n.isMesh) {
        n.castShadow = true;
        n.receiveShadow = true;
      }
    });
    this.group.add(group);
    this.addCollider(x, z, 3.8, 'glasshouse');
    return group;
  }

  _addDock(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z), z);
    group.rotation.y = rotation;
    const length = 16;
    group.add(this._box(3.0, 0.18, length, this.materials.wood, 0, 0.5, length / 2));
    for (const sx of [-1.35, 1.35]) {
      for (let i = 0; i < 6; i++) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 3.8, 7), this.materials.darkWood);
        post.position.set(sx, -1.2, 1 + i * 2.9);
        group.add(post);
      }
    }
    group.traverse((n) => {
      if (n.isMesh) n.castShadow = true;
    });
    this.group.add(group);
    return group;
  }

  _addBoat(x, z, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, this.terrainHeight(x, z) + 0.3, z);
    group.rotation.y = rotation;
    const hullMat = this.materials.rust.clone();
    hullMat.color = new THREE.Color(0x6c7465);
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.35, 3.4, 5, 1, true, 0, Math.PI * 2), hullMat);
    hull.rotation.x = Math.PI / 2;
    hull.rotation.z = Math.PI / 2;
    hull.position.y = 0.5;
    hull.scale.z = 0.52;
    hull.castShadow = true;
    group.add(hull);
    for (const sz of [-1.2, 1.2]) {
      const seat = this._box(1.2, 0.08, 0.35, this.materials.darkWood, 0, 0.52, sz);
      group.add(seat);
    }
    this.group.add(group);
    return group;
  }

  _addPumpSign(x, z, rotation = 0) {
    const mat = new THREE.MeshStandardMaterial({
      map: this._signTexture('EDEN', 'WELCOME HOME', {
        width: 700,
        height: 250,
        bg: '#4d5b42',
        fg: '#f2e3b3',
        font: '600 110px Georgia, serif',
      }),
      roughness: 0.75,
      side: THREE.DoubleSide,
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.9), mat);
    sign.position.set(x, this.terrainHeight(x, z) + 3.4, z);
    sign.rotation.y = rotation;
    sign.castShadow = true;
    this.group.add(sign);
    for (const dx of [-1.9, 1.9]) {
      const post = this._box(0.18, 3.5, 0.18, this.materials.darkWood, x + Math.cos(rotation) * dx, this.terrainHeight(x, z) + 1.75, z + Math.sin(rotation) * dx);
      this.group.add(post);
    }
    return sign;
  }

  // -------------------------------------------------------------- camp

  _buildCamp() {
    const z = 106;
    const x = this.roadX(z) - 21;
    this._addTent(x, z - 8, 0.4);
    this._addCampfire(x + 3.8, z + 1.4);
    this._addPicnicTable(x + 1.3, z + 7, 0.2);
    this._addBench(x - 5.2, z + 2.2, Math.PI * 0.55);
    this._addStreetlamp(this.roadX(z) + 7.6, z + 18, Math.PI, false);
    this._addFence(x - 7, z + 8, 9, 0.08);
    this._addCar('pickup_truck', x - 7.4, z + 14.5, 0.2 + Math.PI, 0.92, 0, 'old pickup');

    // A string of tired festival bulbs still hangs between two poles.
    this._addStringLights([
      new THREE.Vector3(x - 5, this.terrainHeight(x - 5, z - 3) + 3.1, z - 3),
      new THREE.Vector3(x + 5, this.terrainHeight(x + 5, z - 5) + 3.4, z - 5),
    ]);

    this._addRoadSign(34, 8.1, 'FORGOTTEN COUNTRYSIDE', 'CAMP · MILE 00', {
      bg: '#40503b',
      fg: '#e4d7b2',
      width: 4.2,
      height: 1.4,
    });

    const campPath = new THREE.Mesh(new THREE.PlaneGeometry(8, 22), this.materials.gravel);
    campPath.rotation.x = -Math.PI / 2;
    campPath.position.set(x + 9.5, this.terrainHeight(x + 9.5, z) + 0.015, z + 4);
    campPath.rotation.z = -0.2;
    this.group.add(campPath);
  }

  // -------------------------------------------------------------- village

  _buildVillage() {
    const vx = this.roadX(1510);
    const z = 1510;

    this._addHouse(vx - 25, 1438, 0.32, {
      width: 8.2, depth: 10.5, height: 3.3, style: 'plaster', damage: 0.65, porch: true, name: 'village house',
    });
    this._addHouse(vx - 35, 1492, -0.2, {
      width: 7.0, depth: 9.0, height: 3.0, style: 'wood', damage: 0.35, porch: true, name: 'village house',
    });
    this._addHouse(vx - 24, 1558, 0.55, {
      width: 9.4, depth: 8.5, height: 3.7, style: 'dark', damage: 0.75, porch: false, name: 'collapsed house',
    });
    this._addHouse(vx + 25, 1452, -0.48, {
      width: 8.8, depth: 9.6, height: 3.4, style: 'plaster', damage: 0.18, porch: true, name: 'village house',
    });
    this._addHouse(vx + 37, 1510, -0.12, {
      width: 6.8, depth: 8.2, height: 3.0, style: 'wood', damage: 0.54, porch: false, name: 'village house',
    });
    this._addBarn(vx - 39, 1618, 0.1, { width: 10, depth: 15, height: 4.4 });
    this._addGasStation(vx + 20, 1585, -0.12);

    this._addCar('broken_car', vx - 13, 1470, 0.25, 0.9, 0, 'abandoned car');
    this._addCar('sedan', vx + 11, 1538, -1.3, 0.94, 0, 'abandoned car');
    this._addCar('suv', vx + 19, 1648, 2.1, 0.9, 0, 'abandoned suv');

    this._addFence(vx - 16, 1405, 16, 0.15);
    this._addFence(vx + 16, 1408, 13, -0.1);
    this._addStreetlamp(vx - 10.5, 1444, -Math.PI * 0.5, false);
    this._addStreetlamp(vx + 11.5, 1560, Math.PI * 0.5, false);
    this._addStreetlamp(vx - 11, 1602, -Math.PI * 0.5, false);

    const poles = [];
    for (let i = 0; i < 9; i++) {
      const pz = 1320 + i * 46;
      const px = this.roadX(pz) - 12.8;
      const y = this.terrainHeight(px, pz);
      this._addTelephonePole(px, pz, 0.2);
      poles.push(new THREE.Vector3(px, y + 8.4, pz));
    }
    this._addTelephoneLine(poles);

    this._addOverheadSign(1215, 'OLD VILLAGE', 'MOUNTAIN PASS · 1.8 KM', 'right');
    this._addRoadSign(1385, 8.4, 'OLD VILLAGE', 'A PLACE THAT STAYED', {
      bg: '#4b4835', fg: '#ded0a6', width: 3.8, height: 1.3,
    });

    const grassRng = mulberry32(4421);
    for (let i = 0; i < 25; i++) {
      const gz = z - 95 + grassRng() * 190;
      const side = grassRng() > 0.5 ? 1 : -1;
      const gx = this.roadX(gz) + side * (ROAD_HALF - 0.25 + grassRng() * 1.1);
      this._addInstancedSingle('tall_grass', gx, this.terrainHeight(gx, gz), gz, grassRng() * 6.28, 0.8 + grassRng() * 0.9, false);
    }
  }

  // -------------------------------------------------------------- mountain pass

  _buildGuardrail(z0, z1, side) {
    const railMat = this.materials.metal;
    const points = [];
    for (let z = z0; z <= z1; z += 5.5) {
      const f = this.roadFrame(z, side * (ROAD_HALF + 2.0));
      points.push(new THREE.Vector3(f.x, f.y + 0.78, f.z));
      const post = this._box(0.09, 0.85, 0.09, this.materials.darkMetal, 0, 0, 0);
      post.position.set(f.x, f.y + 0.38, f.z);
      this.group.add(post);
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(12, points.length * 2), 0.06, 5, false), railMat);
    this.group.add(rail);
    const lowerCurve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, p.y - 0.3, p.z)));
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(lowerCurve, Math.max(12, points.length * 2), 0.035, 5, false), railMat));
  }

  _buildMountainPass() {
    const z = 2990;
    const vx = this.roadX(z);
    this._buildGuardrail(2360, 2890, 1);
    this._buildGuardrail(2380, 2820, -1);
    this._buildGuardrail(3380, 3780, -1);
    this._buildGuardrail(3420, 3720, 1);

    this._addOverheadSign(2255, 'MOUNTAIN PASS', 'ELEVATION 1,640 M · CAUTION', 'left');
    this._addRoadSign(2670, 8.4, 'MOUNTAIN PASS', 'STEEP CURVES · 4 KM', {
      bg: '#4e4f45', fg: '#e2d6b4', width: 3.7, height: 1.25,
    });

    const mx = vx - 23;
    this._addBench(mx - 3, 2850, Math.PI);
    this._addPicnicTable(mx + 4, 2862, 0);
    this._addFence(mx - 3, 2834, 8.5, 0.03);
    this._addRoadSign(2818, -12, 'SILVER VIEW', 'PULL OUT · 200 M', {
      bg: '#454d46', fg: '#e0d7bc', width: 3.2, height: 1.1,
    });

    const tGroup = new THREE.Group();
    tGroup.position.set(mx + 8, this.terrainHeight(mx + 8, 2840), 2840);
    tGroup.rotation.y = 0.35;
    const tri = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 1.6, 6), this.materials.darkMetal);
    tri.position.y = 0.8;
    tGroup.add(tri);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 1.2, 8), this.materials.darkMetal);
    scope.rotation.z = Math.PI / 2;
    scope.rotation.y = -0.4;
    scope.position.set(0.35, 1.45, 0);
    tGroup.add(scope);
    tGroup.traverse((n) => { if (n.isMesh) n.castShadow = true; });
    this.group.add(tGroup);

    this._addCar('broken_car', vx + 14, 2710, 1.7, 0.9, 0, 'mountain wreck');
    this._addStreetlamp(vx - 10.2, 2895, Math.PI * 0.5, false);

    const rng = mulberry32(9004);
    for (let i = 0; i < 28; i++) {
      const rz = 2280 + rng() * 1720;
      const side = rng() > 0.5 ? 1 : -1;
      const rx = this.roadX(rz) + side * (28 + rng() * 85);
      const scale = 1.4 + rng() * 4.2;
      this._addInstancedSingle('rock_large', rx, this.terrainHeight(rx, rz), rz, rng() * 6.28, scale, true);
    }

    const snowMat = new THREE.MeshStandardMaterial({ color: 0xd5d8d0, roughness: 0.86 });
    const snowGeo = new THREE.CircleGeometry(1, 9);
    snowGeo.rotateX(-Math.PI / 2);
    const snow = new THREE.InstancedMesh(snowGeo, snowMat, 36);
    const matrix = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3();
    for (let i = 0; i < 36; i++) {
      const sz = 2650 + rng() * 900;
      const side = rng() > 0.5 ? 1 : -1;
      const sx = this.roadX(sz) + side * (5.4 + rng() * 16);
      pos.set(sx, this.terrainHeight(sx, sz) + 0.04, sz);
      q.setFromEuler(new THREE.Euler(0, rng() * 6.28, 0));
      sc.set(0.5 + rng() * 2.4, 1, 0.35 + rng() * 1.7);
      matrix.compose(pos, q, sc);
      snow.setMatrixAt(i, matrix);
    }
    snow.instanceMatrix.needsUpdate = true;
    this.group.add(snow);
  }

  // -------------------------------------------------------------- lakeside

  _buildLakeside() {
    const z = 4380;
    const rx = this.roadX(z);
    const lx = rx + 22;

    this._addHouse(lx + 1, z + 6, -0.25, {
      width: 6.2, depth: 7.4, height: 2.9, style: 'wood', damage: 0.12, porch: true, lit: true, name: 'rest cabin',
    });
    this._addBench(rx - 8.2, z + 34, Math.PI * 0.5);
    this._addPicnicTable(lx + 5.5, z + 18, 0.15);
    this._addStreetlamp(rx + 8.2, z + 42, Math.PI * 0.5, true);
    this._addFence(rx + 13.2, z + 8, 20, Math.PI * 0.5);

    this._addRoadSign(z - 170, 8.4, 'LAKESIDE', 'REST STOP · 300 M', {
      bg: '#40514c', fg: '#e2ddc2', width: 3.4, height: 1.1,
    });

    const shoreX = this._lake.x + this._lake.rx * 0.82;
    const shoreZ = this._lake.z + 45;
    const dock = this._addDock(shoreX, shoreZ, -Math.PI / 2);
    dock.position.y = this._lake.level + 0.15;
    this._addBoat(shoreX - 16, shoreZ + 3, -1.2);
    this._addBoat(shoreX - 11, shoreZ - 8, -1.1);

    const rng = mulberry32(8833);
    const reeds = [];
    for (let i = 0; i < 160; i++) {
      const angle = Math.PI * (1.25 + rng() * 0.28);
      const x = this._lake.x + Math.cos(angle) * this._lake.rx * (0.74 + rng() * 0.25);
      const zz = this._lake.z + Math.sin(angle) * this._lake.rz * (0.76 + rng() * 0.23);
      if (!this.isWater(x, zz)) {
        reeds.push({ x, z: zz, scale: 0.5 + rng() * 1.1, rot: rng() * 6.28 });
      }
    }
    this._instantiate('tall_grass', reeds, { wind: true, heightRange: [0.6, 2.0], strength: 0.3, castShadow: false });

    for (let i = 0; i < 14; i++) {
      const mat = this.materials.mist.clone();
      mat.opacity = 0.12 + rng() * 0.1;
      const sprite = new THREE.Sprite(mat);
      const x = this._lake.x - 100 + rng() * 260;
      const zz = this._lake.z - 280 + rng() * 560;
      sprite.position.set(x, this._lake.level + 1.2 + rng() * 3.5, zz);
      sprite.scale.set(70 + rng() * 100, 18 + rng() * 22, 1);
      sprite.userData.baseX = x;
      sprite.userData.speed = 0.6 + rng() * 1.0;
      sprite.userData.phase = rng() * Math.PI * 2;
      this.group.add(sprite);
      this.mistSprites.push(sprite);
    }
  }

  // -------------------------------------------------------------- Eden

  _buildEden() {
    const z = 5460;
    const ex = this.roadX(z);

    const arch = new THREE.Group();
    arch.position.set(this.roadX(5340), this.terrainHeight(this.roadX(5340), 5340), 5340);
    arch.rotation.y = Math.atan2(this.roadX(5341) - this.roadX(5339), 2);
    for (const side of [-1, 1]) {
      arch.add(this._box(0.45, 5.2, 0.45, this.materials.darkWood, side * 5.5, 2.6, 0));
    }
    arch.add(this._box(11.5, 0.45, 0.5, this.materials.darkWood, 0, 5.0, 0));
    const edenSign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 1.5),
      new THREE.MeshStandardMaterial({
        map: makeTextTexture('EDEN', 'WELCOME HOME', {
          width: 700, height: 200, bg: '#384636', fg: '#f2e4b8', font: '600 105px Georgia, serif', subFont: '500 27px Arial, sans-serif',
        }),
        roughness: 0.8, side: THREE.DoubleSide,
      })
    );
    edenSign.position.set(0, 4.45, 0.12);
    edenSign.rotation.y = Math.PI;
    arch.add(edenSign);
    arch.traverse((n) => { if (n.isMesh) n.castShadow = true; });
    this.group.add(arch);

    this._addHouse(ex - 25, 5420, 0.15, {
      width: 8.0, depth: 9.4, height: 3.4, style: 'plaster', damage: 0, porch: true, lit: true, name: 'eden house',
    });
    this._addHouse(ex + 25, 5465, -0.15, {
      width: 7.2, depth: 8.8, height: 3.1, style: 'wood', damage: 0, porch: true, lit: true, name: 'eden house',
    });
    this._addHouse(ex + 31, 5535, -0.45, {
      width: 9.2, depth: 9.8, height: 3.5, style: 'plaster', damage: 0, porch: true, lit: true, name: 'eden house',
    });
    this._addHouse(ex - 31, 5505, 0.5, {
      width: 6.4, depth: 7.2, height: 2.8, style: 'wood', damage: 0, porch: false, lit: true, name: 'eden cabin',
    });
    this._addBarn(ex + 42, 5480, 0.2, { width: 8, depth: 12, height: 3.8 });
    this._addGreenhouse(ex - 8, 5522, 0.2);
    this._addGarden(ex - 11, 5448, 7, 11, 0.2);
    this._addGarden(ex + 9, 5508, 6, 8, -0.1);
    this._addFence(ex - 36, 5420, 18, 0.15);
    this._addFence(ex + 16, 5398, 15, -0.1);

    this._addStreetlamp(ex - 7, 5388, Math.PI * 0.5, true);
    this._addStreetlamp(ex + 7.5, 5499, -Math.PI * 0.5, true);
    this._addStreetlamp(ex - 7.5, 5520, Math.PI * 0.5, true);

    this._addCar('sedan', ex + 17, 5412, 0.9, 0.94, 0, 'eden car');
    this._addCar('pickup_truck', ex - 18, 5560, -2.2, 0.9, 0, 'eden pickup');

    this._addStringLights([
      new THREE.Vector3(ex - 17, this.terrainHeight(ex - 17, 5437) + 3.7, 5437),
      new THREE.Vector3(ex - 7, this.terrainHeight(ex - 7, 5458) + 4.2, 5458),
      new THREE.Vector3(ex + 8, this.terrainHeight(ex + 8, 5482) + 4.0, 5482),
      new THREE.Vector3(ex + 18, this.terrainHeight(ex + 18, 5500) + 3.6, 5500),
    ]);

    this._addPumpSign(ex, 5378, Math.PI * 0.5);

    const marker = new THREE.Group();
    marker.position.set(ex, this.terrainHeight(ex, 5570), 5570);
    marker.add(this._box(5.6, 1.0, 0.7, this.materials.concreteDark, 0, 0.5, 0));
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.72),
      new THREE.MeshStandardMaterial({
        map: makeTextTexture('YOU MADE IT', 'KEEP THE RADIO ON', {
          width: 700, height: 180, bg: '#4e4d3d', fg: '#e7d8b2', font: '600 72px Georgia, serif', subFont: '400 24px Arial, sans-serif',
        }),
        roughness: 0.8, side: THREE.DoubleSide,
      })
    );
    plate.position.set(0, 0.78, 0.37);
    marker.add(plate);
    this.group.add(marker);

    const rng = mulberry32(7711);
    const flowers = [];
    for (let i = 0; i < 200; i++) {
      const fx = ex - 50 + rng() * 100;
      const fz = 5330 + rng() * 240;
      if (this._onPad(fx, fz, 1) || this.distanceToRoad(fx, fz) < 6) continue;
      flowers.push({ x: fx, z: fz, scale: 0.5 + rng() * 1.0, rot: rng() * 6.28 });
    }
    this._instantiate('bush_flowers', flowers.slice(0, 100), { wind: true, heightRange: [0.5, 1.7], strength: 0.3, castShadow: false });
    this._instantiate('tall_grass', flowers.slice(100), { wind: true, heightRange: [0.5, 1.8], strength: 0.25, castShadow: false });
  }

  // -------------------------------------------------------------- roadside details

  _buildRoadside() {
    const approaches = [
      { z: 1400, title: 'OLD VILLAGE', sub: '2.4 KM · A PLACE THAT STAYED' },
      { z: 2830, title: 'MOUNTAIN PASS', sub: 'ELEVATION 1,640 M' },
      { z: 4230, title: 'LAKESIDE', sub: 'REST STOP · STILL WATER' },
      { z: 5330, title: 'EDEN', sub: 'WELCOME HOME' },
    ];
    approaches.forEach((a, i) => {
      this._addRoadSign(a.z, i % 2 === 0 ? 8.4 : -8.4, a.title, a.sub, {
        bg: i === 3 ? '#42513c' : '#3e4b3e', fg: '#e5d8b9', width: 3.8, height: 1.25,
      });
    });

    this._addOverheadSign(1260, 'OLD VILLAGE', 'MOUNTAIN PASS · 1.8 KM', 'right');

    const cars = [
      ['broken_car', 126, -11.2, 0.2],
      ['sedan', 478, 9.4, 2.4],
      ['broken_car', 760, 10.5, -0.3],
      ['pickup_truck', 1890, -12.2, 1.2],
      ['suv', 2330, 9.6, 2.2],
      ['sedan', 3710, -10.8, 0.8],
      ['broken_car', 4110, 11.0, 1.9],
      ['sedan', 4840, -10.1, 0.4],
    ];
    for (const [model, z, off, rot] of cars) {
      const f = this.roadFrame(z, off);
      this._addCar(model, f.x, f.z, this.roadHeading(z) + rot, 0.9, 0, 'roadside car');
    }

    for (const [z0, z1, offset] of [[260, 980, -12], [1780, 2140, 12.6], [4560, 5310, -12.5]]) {
      const poles = [];
      for (let z = z0; z < z1; z += 56) {
        const f = this.roadFrame(z, offset);
        const y = this.terrainHeight(f.x, f.z);
        this._addTelephonePole(f.x, f.z, this.roadHeading(z));
        poles.push(new THREE.Vector3(f.x, y + 8.4, f.z));
      }
      this._addTelephoneLine(poles);
    }

    for (let i = 0; i < 12; i++) {
      const z = 260 + i * 430;
      const f = this.roadFrame(z, 7.4);
      const post = this._box(0.1, 1.0, 0.1, this.materials.darkMetal, f.x, this.terrainHeight(f.x, f.z) + 0.5, f.z);
      this.group.add(post);
      const cap = this._box(0.38, 0.2, 0.06, this.materials.line, f.x, this.terrainHeight(f.x, f.z) + 0.94, f.z);
      this.group.add(cap);
    }
  }

  // -------------------------------------------------------------- weather & particles

  _buildWeather() {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    this.rainSpeeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 1] = Math.random() * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 70;
      this.rainSpeeds[i] = 22 + Math.random() * 24;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xaab8b7, size: 0.08, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true, fog: false,
    });
    this.rainPoints = new THREE.Points(geo, mat);
    this.rainPoints.frustumCulled = false;
    this.group.add(this.rainPoints);

    const motesPositions = new Float32Array(250 * 3);
    for (let i = 0; i < 250; i++) {
      motesPositions[i * 3] = (Math.random() - 0.5) * 32;
      motesPositions[i * 3 + 1] = 0.5 + Math.random() * 8;
      motesPositions[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    const motesGeo = new THREE.BufferGeometry();
    motesGeo.setAttribute('position', new THREE.BufferAttribute(motesPositions, 3));
    this.motes = new THREE.Points(
      motesGeo,
      new THREE.PointsMaterial({
        color: 0xd2c39a, size: 0.055, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      })
    );
    this.motes.frustumCulled = false;
    this.group.add(this.motes);

    const firePositions = new Float32Array(160 * 3);
    const rng = mulberry32(5202);
    this.fireflySeeds = [];
    for (let i = 0; i < 160; i++) {
      const x = this.roadX(5460) - 45 + rng() * 90;
      const z = 5350 + rng() * 240;
      const y = this.terrainHeight(x, z) + 0.6 + rng() * 3;
      firePositions[i * 3] = x;
      firePositions[i * 3 + 1] = y;
      firePositions[i * 3 + 2] = z;
      this.fireflySeeds.push({ x, y, z, phase: rng() * 10, speed: 0.5 + rng() * 0.9 });
    }
    const fireGeo = new THREE.BufferGeometry();
    fireGeo.setAttribute('position', new THREE.BufferAttribute(firePositions, 3));
    this.fireflies = new THREE.Points(fireGeo, this.materials.firefly);
    this.fireflies.frustumCulled = false;
    this.group.add(this.fireflies);

    // Low valley mist hanging just above the grass.
    const mistRng = mulberry32(6331);
    for (let i = 0; i < 20; i++) {
      const z = 320 + mistRng() * 5050;
      const side = mistRng() > 0.5 ? 1 : -1;
      const x = this.roadX(z) + side * (18 + mistRng() * 95);
      const mat = this.materials.mist.clone();
      mat.opacity = 0.035 + mistRng() * 0.045;
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(x, this.terrainHeight(x, z) + 1.3 + mistRng() * 2.8, z);
      sprite.scale.set(34 + mistRng() * 78, 9 + mistRng() * 18, 1);
      sprite.userData.baseX = x;
      sprite.userData.speed = 0.3 + mistRng() * 0.6;
      sprite.userData.phase = mistRng() * 6.28;
      this.group.add(sprite);
      this.mistSprites.push(sprite);
    }
  }

  _buildBirds() {
    this.birdFlocks = [
      { center: new THREE.Vector3(this.roadX(760) - 95, 46, 760), radius: 58, speed: 0.035, phase: 0.4, count: 7 },
      { center: new THREE.Vector3(this.roadX(2760) + 110, 74, 2760), radius: 42, speed: 0.028, phase: 2.2, count: 5 },
      { center: new THREE.Vector3(this.roadX(5240) - 72, 34, 5240), radius: 48, speed: 0.04, phase: 4.1, count: 6 },
    ];
    const total = this.birdFlocks.reduce((n, f) => n + f.count, 0);
    const positions = new Float32Array(total * 4 * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0x2a302c, transparent: true, opacity: 0.66 });
    this.birdLines = new THREE.LineSegments(geo, mat);
    this.birdLines.frustumCulled = false;
    this.group.add(this.birdLines);
  }

  _updateBirds(elapsed) {
    if (!this.birdLines) return;
    const pos = this.birdLines.geometry.attributes.position;
    let idx = 0;
    for (const flock of this.birdFlocks) {
      for (let i = 0; i < flock.count; i++) {
        const phase = flock.phase + (i / flock.count) * Math.PI * 2;
        const angle = elapsed * flock.speed + phase;
        const radius = flock.radius * (0.7 + (i % 3) * 0.16);
        const cx = flock.center.x + Math.cos(angle) * radius;
        const cz = flock.center.z + Math.sin(angle) * radius;
        const cy = flock.center.y + Math.sin(angle * 0.7 + i) * 3.5;
        const flap = Math.sin(elapsed * 5.2 + phase * 2) * 0.75;
        const dir = angle + Math.PI / 2;
        const wing = 1.0 + (i % 3) * 0.16;
        const wingX = Math.cos(dir + Math.PI / 2) * wing;
        const wingZ = Math.sin(dir + Math.PI / 2) * wing;
        // Body centre to left wing.
        pos.setXYZ(idx++, cx, cy, cz);
        pos.setXYZ(idx++, cx + wingX, cy + flap, cz + wingZ);
        // Body centre to right wing.
        pos.setXYZ(idx++, cx, cy, cz);
        pos.setXYZ(idx++, cx - wingX, cy + flap, cz - wingZ);
      }
    }
    pos.needsUpdate = true;
  }

  _updateParticles(dt, elapsed, camera) {
    if (this.rainPoints) {
      this.rainPoints.material.opacity = this.rainStrength * 0.62;
      this.rainPoints.visible = this.rainStrength > 0.02;
      const pos = this.rainPoints.geometry.attributes.position;
      if (this.rainPoints.visible) {
        this.rainPoints.position.set(camera.position.x, camera.position.y - 4, camera.position.z);
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - this.rainSpeeds[i] * dt;
          let x = pos.getX(i) + dt * 1.3;
          let z = pos.getZ(i) + dt * 0.4;
          if (y < -4) {
            y = 20 + Math.random() * 8;
            x = (Math.random() - 0.5) * 70;
            z = (Math.random() - 0.5) * 70;
          }
          pos.setXYZ(i, x, y, z);
        }
        pos.needsUpdate = true;
      }
    }

    if (this.motes) {
      this.motes.position.set(camera.position.x, 0, camera.position.z);
      this.motes.rotation.y = elapsed * 0.006;
      const pos = this.motes.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += 5) {
        pos.setY(i, 0.4 + ((pos.getY(i) + dt * 0.09) % 8));
      }
      pos.needsUpdate = true;
    }

    if (this.fireflies) {
      const night = smoothstep(0.1, 0.6, this.night);
      this.fireflies.material.opacity = night * 0.9;
      this.fireflies.visible = night > 0.05;
      if (this.fireflies.visible) {
        const pos = this.fireflies.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const s = this.fireflySeeds[i];
          pos.setXYZ(
            i,
            s.x + Math.sin(elapsed * s.speed * 0.7 + s.phase) * 1.6,
            s.y + Math.sin(elapsed * s.speed + s.phase) * 0.42,
            s.z + Math.cos(elapsed * s.speed * 0.55 + s.phase) * 1.5
          );
        }
        pos.needsUpdate = true;
      }
    }

    if (this.mistSprites.length) {
      for (const sprite of this.mistSprites) {
        sprite.position.x = sprite.userData.baseX + Math.sin(elapsed * 0.02 * sprite.userData.speed + sprite.userData.phase) * 12;
        sprite.material.opacity = (0.1 + this.rainStrength * 0.05) * (0.75 + Math.sin(elapsed * 0.04 + sprite.userData.phase) * 0.25);
      }
    }

    if (this.tunnelLight) {
      const inTunnel = camera.position.z > this._tunnel.start - 30 && camera.position.z < this._tunnel.end + 10;
      this.tunnelLight.intensity = inTunnel ? 2.4 : 1.1;
    }

    this._updateBirds(elapsed);
  }
}
