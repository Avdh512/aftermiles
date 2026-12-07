import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createMaterials, loadTextures } from './materials.js';
import { loadGameAssets } from './assets.js';
import { createWorld } from './world.js';
import { Vehicle } from './vehicle.js';
import { installTruckCabin } from './truck-cabin.js';
import { installWeather } from './weather.js';
import { installArrivals } from './arrivals.js';
import { createAtmosphere } from './atmosphere-extras.js';
import { installGameplayExtras } from './gameplay-extras.js';
import { addWorldExtras } from './world-extra.js';
import { Player } from './player.js';
import { Inventory } from './inventory.js';
import { GameUI } from './ui.js';
import { GameAudio } from './audio-compat.js';
import { Soundtrack } from './soundtrack.js';
import { Milo } from './milo.js';
import { ITEMS, JOURNAL, OBJECTIVES } from './content.js';
import { clamp, damp, lerp, smoothstep, distance2D } from './utils.js';

const SAVE_KEY = 'aftermiles-web-save-v1';
const DAY_LENGTH_SECONDS = 36 * 60;

class Game {
  constructor() {
    this.keys = { forward: false, back: false, left: false, right: false, sprint: false, crouch: false, jump: false, brake: false };
    this.started = false;
    this.paused = false;
    this.uiOpen = false;
    this.miloOpen = false;
    this.day = 1;
    this.hour = 9.5;
    this.night = 0;
    this.health = 86; this.food = 72; this.water = 64;
    this.flags = {};
    this.unlocked = new Set();
    this.radioOn = false;
    this.saveAvailable = !!localStorage.getItem(SAVE_KEY);
    this.objectiveTimer = 0;
    this.uiTimer = 0;
    this.hudTimer = 0;
    this.elapsed = 0;
    this.lastDust = 0;
    this.menuTime = 0;
    this.vehicleStarted = false;
    this.photoTaken = false;
    this.settingsFromPause = false;
    this.init();
  }

  async init() {
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.0));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById('canvas-wrap').appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x9aa39a, 0.005);
    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.045, 620);
    this.scene.add(this.camera);

    await new Promise((r) => setTimeout(r, 30));

    const [textureSets, assets] = await Promise.all([
      loadTextures(this.renderer),
      loadGameAssets(this.renderer),
    ]);
    this.materials = createMaterials(this.renderer, textureSets);
    this.assets = assets;
    if (this.assets.env) { this.scene.environment = this.assets.env; this.scene.environmentIntensity = 0.45; }
    this.world = createWorld(this.scene, this.renderer, this.materials, this.assets);
    this.worldExtras = addWorldExtras(this.scene, this.assets, this.world.heightAt, this.materials);
    this.weather = installWeather(this);
    this.audio = new GameAudio();
    this.soundtrack = new Soundtrack(this.audio);
    this.soundtrack.onChange = (state) => {
      this.soundtrackState = state;
      if (this.ui) this.ui.renderSoundtrack(state);
      if (this.ui) this.ui.setNowPlaying(state.track, state.playing);
      if (this.ui) this.ui.setRadioLabel(state.playing, state.track?.title);
    };
    this.soundtrack.onProgress = (p) => this.ui?.setTrackProgress(p);
    this.soundtrack.load();
    this.inventory = new Inventory(() => this.onInventoryChange());
    this.vehicle = new Vehicle(this.scene, this.materials, this.world, this.audio);
    this.vehicle.setup(this.materials);
    this.player = new Player(this.camera, this.world, this.audio, {
      onPrompt: (text, target) => this.onPrompt(text, target),
      onModeChange: (mode) => this.onModeChange(mode),
      onToast: (text) => this.toast(text),
    });
    this.milo = new Milo({ camera: this.camera, audio: this.audio, onState: (open, milo, message) => {
      if (message) this.toast(message, true);
      if (open) this.ui.setMiloStatus(milo.statusText());
    } });
    this.scene.add(this.camera);

    this.ui = new GameUI(this.uiHandlers());
    this.cabin = installTruckCabin(this);
    this.arrivals = installArrivals(this);
    this.extras = installGameplayExtras(this);
    this.setupTruckInteractable();
    this.setupWorldActions();
    this.player.setInteractables(this.world.interactables);
    this.player.teleport(this.world.spawn.x, this.world.spawn.z, this.world.spawn.yaw);

    this.setupLights();
    this.setupSky();
    this.setupWeatherDecor();
    this.setupComposer();
    this.setupDust();
    this.atmosphere = createAtmosphere(this.scene, this.camera, this.renderer);
    this.setupEvents();
    this.resetObjective();
    this.applyTimeAndSky(0, true);
    this.ui.hideLoading();
    this.ui.showMenu(this.saveAvailable);
    this.ui.setVitals(this.health, this.food, this.water);
    this.ui.setClock(this.day, this.hour);
    this.ui.updateSaveButton(this.saveAvailable);
    this.animate();
  }

  setupLights() {
    this.hemi = new THREE.HemisphereLight(0xc2cec4, 0x3d4a31, 1.12);
    this.scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x68745e, 0.42);
    this.scene.add(this.ambient);
    this.sun = new THREE.DirectionalLight(0xffe2b0, 3.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.left = -40;
    this.sun.shadow.camera.right = 40;
    this.sun.shadow.camera.top = 40;
    this.sun.shadow.camera.bottom = -40;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 180;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.moon = new THREE.DirectionalLight(0x9db8c8, 0.0);
    this.scene.add(this.moon, this.moon.target);
  }

  setupSky() {
    const uniforms = {
      topColor: { value: new THREE.Color('#6f8ca4') },
      bottomColor: { value: new THREE.Color('#d4cbb5') },
      sunColor: { value: new THREE.Color('#ffe7b8') },
      sunDirection: { value: new THREE.Vector3(0.3, 0.7, 0.2) },
      offset: { value: 0 },
      exponent: { value: 0.72 },
    };
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(430, 32, 18),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, uniforms,
        vertexShader: `varying vec3 vWorldPosition; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorldPosition = wp.xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vWorldPosition; uniform vec3 topColor; uniform vec3 bottomColor; uniform vec3 sunColor; uniform vec3 sunDirection; uniform float offset; uniform float exponent;
          void main(){ vec3 dir = normalize(vWorldPosition - cameraPosition); float h = clamp(dir.y, -1.0, 1.0); vec3 sky = mix(bottomColor, topColor, pow(max(h,0.0), exponent));
          float sunDot = max(dot(dir, normalize(sunDirection)), 0.0); float disc = pow(sunDot, 900.0); float halo = pow(sunDot, 12.0);
          sky += sunColor * (disc * 1.4 + halo * 0.10) * smoothstep(-0.08, 0.12, sunDirection.y);
          gl_FragColor = vec4(sky, 1.0); }`,
      })
    );
    this.sky = sky;
    this.scene.add(sky);

    // stars
    const starGeo = new THREE.BufferGeometry();
    const pts = [];
    for (let i = 0; i < 900; i++) {
      const phi = Math.acos(rand(-0.1, 1));
      const theta = rand(0, Math.PI * 2);
      const r = 390;
      pts.push(Math.sin(phi) * Math.cos(theta) * r, Math.cos(phi) * r, Math.sin(phi) * Math.sin(theta) * r);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdde8e7, size: 1.4, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true }));
    this.scene.add(this.stars);
  }

  setupComposer() {
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2), 0.28, 0.4, 1.0);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new SMAAPass(window.innerWidth, window.innerHeight));
    this.composer.addPass(new OutputPass());
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.bloom.setSize(window.innerWidth / 2, window.innerHeight / 2);
  }

  setupWeatherDecor() {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 256);
    for (let i = 0; i < 22; i++) {
      const x = rand(40, 470), y = rand(50, 210), rw = rand(40, 130), rh = rand(16, 42);
      const g = ctx.createRadialGradient(x, y, 2, x, y, rw);
      g.addColorStop(0, 'rgba(235,232,218,.35)');
      g.addColorStop(0.55, 'rgba(220,218,205,.18)');
      g.addColorStop(1, 'rgba(210,210,200,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(x, y, rw, rh, rand(-0.2, 0.2), 0, Math.PI * 2); ctx.fill();
    }
    const cloudTex = new THREE.CanvasTexture(canvas);
    cloudTex.colorSpace = THREE.SRGBColorSpace;
    this.clouds = [];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: .16, depthWrite: false, color: 0xe9e4d8 });
      const sp = new THREE.Sprite(mat);
      sp.position.set(rand(-140, 140), rand(65, 95), rand(20, 260));
      sp.scale.set(rand(60, 100), rand(20, 34), 1);
      this.scene.add(sp); this.clouds.push(sp);
    }
    const sunCanvas = document.createElement('canvas'); sunCanvas.width = 256; sunCanvas.height = 256;
    const sctx = sunCanvas.getContext('2d');
    const grad = sctx.createRadialGradient(128, 128, 2, 128, 128, 128);
    grad.addColorStop(0, 'rgba(255,245,210,1)'); grad.addColorStop(.18, 'rgba(255,222,150,.85)');
    grad.addColorStop(.45, 'rgba(255,196,110,.22)'); grad.addColorStop(1, 'rgba(255,180,80,0)');
    sctx.fillStyle = grad; sctx.fillRect(0, 0, 256, 256);
    const sunTex = new THREE.CanvasTexture(sunCanvas); sunTex.colorSpace = THREE.SRGBColorSpace;
    this.sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .9 }));
    this.sunSprite.scale.set(46, 46, 1);
    this.scene.add(this.sunSprite);
  }

  setupDust() {
    const count = 320;
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = rand(-16, 16); arr[i * 3 + 1] = rand(-3, 7); arr[i * 3 + 2] = rand(-16, 16);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    this.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffecc8, size: 0.035, transparent: true, opacity: 0.28, depthWrite: false, sizeAttenuation: true }));
    this.scene.add(this.dust);
  }

  setupEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('mousemove', (e) => {
      if (!this.started || this.paused || this.uiOpen || this.miloOpen) return;
      if (document.pointerLockElement === this.renderer.domElement) {
        this.player.handleMouse(e.movementX, e.movementY);
      } else if (this.draggingLook) {
        this.player.handleMouse(e.clientX - this.lastDragX, e.clientY - this.lastDragY);
        this.lastDragX = e.clientX; this.lastDragY = e.clientY;
      }
    });
    window.addEventListener('pointerup', () => { this.draggingLook = false; });
    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      if (!this.started || this.paused || this.uiOpen || this.miloOpen) return;
      this.draggingLook = true;
      this.lastDragX = e.clientX; this.lastDragY = e.clientY;
    });
    this.renderer.domElement.addEventListener('click', () => {
      if (!this.started || this.paused || this.uiOpen || this.miloOpen) return;
      if (document.pointerLockElement !== this.renderer.domElement) this.requestPointerLock();
    });
    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.renderer.domElement;
      if (this.started && !this.paused && !this.uiOpen && !this.miloOpen) {
        this.ui.setPointerLockHint(!locked);
      }
    });
    const halo = document.querySelector('.vignette');
    if (halo) halo.style.pointerEvents = 'none';
  }

  requestPointerLock() {
    try {
      const promise = this.renderer.domElement.requestPointerLock({ unadjustedMovement: true });
      if (promise && promise.catch) promise.catch(() => {
        try {
          const retry = this.renderer.domElement.requestPointerLock();
          if (retry && retry.catch) retry.catch(() => {});
        } catch (e) {}
      });
    } catch (err) {
      try { this.renderer.domElement.requestPointerLock(); } catch (e) {}
    }
  }

  setupTruckInteractable() {
    this.truckEntry = {
      id: 'truck', object: this.vehicle.group, prompt: 'GET IN THE PICKUP', range: 3.8, kind: 'truck',
      action: () => this.enterTruck(),
    };
    this.vehicle.group.userData.interactable = this.truckEntry;
    this.world.interactables.push(this.truckEntry);
  }

  setupWorldActions() {
    for (const entry of this.world.interactables) {
      if (entry.id === 'truck') continue;
      if (entry.kind === 'pickup') entry.action = () => this.takePickup(entry.pickup);
      else if (entry.kind === 'note') entry.action = () => this.readJournal(entry.entry);
      else if (entry.kind === 'sleep') entry.action = () => this.sleep();
      else if (entry.kind === 'campfire') entry.action = () => this.warmUp();
      else if (entry.kind === 'radio') entry.action = () => this.toggleRadio(entry);
    }
  }

  uiHandlers() {
    return {
      newGame: () => this.newGame(),
      continueGame: () => this.continueGame(),
      resume: () => this.resumeGame(),
      save: () => this.saveGame(true),
      load: () => this.loadFromPause(),
      openSettings: () => this.openSettings(),
      quit: () => this.quitToMenu(),
      useItem: (i) => this.useItem(i),
      dropItem: (i) => this.dropItem(i),
      selectItem: () => {},
      closePanel: () => this.closePanel(),
      installBattery: () => this.installBattery(),
      addFuel: () => this.addFuel(),
      startEngine: () => this.tryStartEngine(),
      setHeadBob: (v) => { this.player.headBob = v; },
      setSensitivity: (v) => { this.player.sensitivity = v; },
      setAudio: (v) => this.audio.setVolume(v),
      setMusic: (v) => { this.audio.setMusicVolume(v); this.soundtrack.setVolume(v); },
      setScale: (v) => this.setRenderScale(v),
      setPreset: (v) => this.applyGraphicsPreset(v),
      toggleFullscreen: () => this.toggleFullscreen(),
      openMap: () => this.openMap(),
      truckRadio: () => this.toggleTruckRadio(),
      openSoundtrack: () => this.openSoundtrack(),
      soundtrackNext: () => { this.audio.ensure(); this.soundtrack.next(); },
      soundtrackPrev: () => { this.audio.ensure(); this.soundtrack.prev(); },
      soundtrackToggle: () => { this.audio.ensure(); this.soundtrack.toggle(); this.audio.uiClick(); },
      soundtrackShuffle: () => {
        this.audio.ensure(); this.audio.uiClick();
        this.soundtrack.shuffle = !this.soundtrack.shuffle;
        this.soundtrack.emit();
      },
      soundtrackRepeat: () => {
        this.audio.ensure(); this.audio.uiClick();
        this.soundtrack.repeat = !this.soundtrack.repeat;
        this.soundtrack.emit();
      },
      addMusicFiles: (files) => {
        this.audio.ensure();
        const n = this.soundtrack.addFiles(files);
        this.toast(n ? `${n} local track${n === 1 ? '' : 's'} added.` : 'No audio files found.', !!n);
      },
      playTrack: (i) => { this.audio.ensure(); this.audio.uiClick(); this.soundtrack.play(i); },
      miloDrag: (dx, dy) => this.milo.drag(dx, dy),
    };
  }

  // ------------------------------------------------------------------ starting
  resetState() {
    this.day = 1; this.hour = 9.5; this.night = 0;
    this.health = 86; this.food = 72; this.water = 64;
    this.flags = {}; this.unlocked.clear();
    this.vehicleStarted = false; this.photoTaken = false;
    this.radioOn = false;
    this.audio.radio(false);
    this.inventory.clear();
    this.inventory.add('milo', 1, true);
    this.inventory.add('food', 1, true);
    this.milo.battery = 78; this.milo.broken = false; this.milo.setOpen(false);
    this.vehicle.condition.battery = 0;
    this.vehicle.condition.fuel = 0;
    this.vehicle.condition.engine = 0.76;
    this.vehicle.condition.tyres = 0.66;
    this.vehicle.condition.body = 0.52;
    this.vehicle.engineOn = false;
    this.vehicle.batteryInstalled = false;
    this.vehicle.setHeadlights(false);
    this.vehicle.group.position.set(this.world.truckSpawn.x, this.world.heightAt(this.world.truckSpawn.x, this.world.truckSpawn.z) + 0.02, this.world.truckSpawn.z);
    this.vehicle.group.rotation.y = this.world.truckSpawn.yaw;
    this.vehicle.speed = 0;
    this.player.teleport(this.world.spawn.x, this.world.spawn.z, this.world.spawn.yaw);
    this.player.enabled = true;
    this.player.mode = 'walk';
    for (const p of this.world.pickups) {
      p.taken = false;
      if (p.object) p.object.visible = true;
      if (p.beacon) p.beacon.visible = true;
      if (p.glow) p.glow.visible = true;
    }
    if (this.world.garageMarker) this.world.garageMarker.visible = true;
    localStorage.removeItem(SAVE_KEY);
    this.saveAvailable = false;
    this.ui.updateSaveButton(false);
    this.ui.setVitals(this.health, this.food, this.water);
    this.ui.setClock(this.day, this.hour);
    this.ui.setMiloStatus(this.milo.statusText());
  }

  newGame() {
    this.resetState();
    this.enterGame(false);
  }

  continueGame() {
    if (!localStorage.getItem(SAVE_KEY)) { this.ui.toast('No journey saved yet.'); return; }
    if (!this.loadState()) return;
    this.enterGame(true);
  }

  enterGame(loaded) {
    this.audio.ensure();
    this.audio.loadSamples();
    this.soundtrack.play(this.soundtrack.index, { restart: false });
    this.audio.setMusicVolume(0.7);
    this.audio.ensure();
    this.started = true;
    this.paused = false;
    this.uiOpen = false;
    this.miloOpen = false;
    this.ui.hideMenu();
    this.ui.startPlaying();
    this.ui.clearToasts();
    this.ui.setHudVisible(true);
    this.ui.setObjective(OBJECTIVES.start, this.objectiveMeta());
    this.player.enabled = true;
    this.player.setMode('walk');
    this.player.updateCamera(0, true);
    this.requestPointerLock();
    if (!loaded) {
      this.toast('Day 1. The road north still runs.', true);
      this.toast('The pickup is dead. The Harlow garage is 100 m north — follow the gold marker.');
      this.toast('WASD move · E interact · TAB pack · V inspect the pickup');
    }
    this.updateObjective();
  }

  // ------------------------------------------------------------------ input
  onKeyDown(e) {
    if (['Tab', 'Space'].includes(e.code)) e.preventDefault();
    const k = this.keys;
    switch (e.code) {
      case 'KeyW': k.forward = true; break;
      case 'KeyS': k.back = true; break;
      case 'KeyA': k.left = true; break;
      case 'KeyD': k.right = true; break;
      case 'ShiftLeft': case 'ShiftRight': k.sprint = true; break;
      case 'ControlLeft': case 'ControlRight': k.crouch = true; break;
      case 'Space': k.jump = true; k.brake = true; break;
    }
    if (!this.started) return;
    if (e.code === 'F3') {
      e.preventDefault();
      const mem = this.renderer.info.memory;
      const ren = this.renderer.info.render;
      console.log('[AFTERMILES] memory', mem, 'render', ren);
      this.ui?.toast(`TEX ${mem.textures} · GEO ${mem.geometries} · CALLS ${ren.calls}`);
      return;
    }
    if (e.code === 'Escape') {
      e.preventDefault();
      if (this.miloOpen) { this.closeMilo(); return; }
      if (this.settingsFromPause && this.ui.panel === 'settings') { this.ui.closePanel(); this.ui.openPause(); return; }
      if (this.uiOpen) { this.closePanel(); return; }
      if (this.paused) { this.resumeGame(); return; }
      this.openPause();
      return;
    }
    if (this.miloOpen) {
      if (e.code === 'KeyE') this.closeMilo();
      else if (e.code === 'Digit1') this.milo.press(1);
      else if (e.code === 'Digit2') this.milo.press(2);
      else if (e.code === 'Digit3') this.milo.press(3);
      return;
    }
    if (this.paused) return;
    if (this.uiOpen) {
      if (e.code === 'Tab' || e.code === 'KeyI' || e.code === 'KeyJ' || e.code === 'KeyV' || e.code === 'KeyC') this.closePanel();
      return;
    }
    if (e.code === 'Tab' || e.code === 'KeyI') { e.preventDefault(); this.openPack(); return; }
    if (e.code === 'KeyJ') { this.openJournal(); return; }
    if (e.code === 'KeyV') { this.openVehiclePanel(); return; }
    if (e.code === 'KeyC') { this.openMap(); return; }
    if (e.code === 'KeyT') {
      const mode = this.player.toggleCamera();
      this.toast(mode === 'third' ? 'Third-person camera.' : 'First-person camera.');
      this.player.updateCamera(0, true);
      return;
    }
    if (e.code === 'KeyM') { this.openMilo(); return; }
    if (e.code === 'KeyN' && this.started && !this.uiOpen && !this.paused) { this.soundtrack.next(); return; }
    if (e.code === 'KeyP' && this.started && !this.uiOpen && !this.paused) { this.soundtrack.prev(); return; }
    if (e.code === 'KeyF') { this.player.toggleFlashlight(); return; }
    if (e.code === 'KeyE') {
      e.preventDefault();
      if (this.player.mode === 'vehicle' && this.vehicle.occupied) { this.exitTruck(); return; }
      this.player.interact();
      return;
    }
    if (e.code === 'KeyR') { this.tryStartEngine(); return; }
    if (e.code === 'KeyL') {
      if (this.player.mode === 'vehicle') {
        this.vehicle.setHeadlights(!this.vehicle.headlightsOn);
        this.toast(this.vehicle.headlightsOn ? 'Headlights on.' : 'Headlights off.');
      }
      return;
    }
  }

  onKeyUp(e) {
    const k = this.keys;
    switch (e.code) {
      case 'KeyW': k.forward = false; break;
      case 'KeyS': k.back = false; break;
      case 'KeyA': k.left = false; break;
      case 'KeyD': k.right = false; break;
      case 'ShiftLeft': case 'ShiftRight': k.sprint = false; break;
      case 'ControlLeft': case 'ControlRight': k.crouch = false; break;
      case 'Space': k.jump = false; k.brake = false; break;
    }
  }

  // ------------------------------------------------------------------ panels
  pauseWorldForUI() {
    this.arrivals?.hide(true);
    this.uiOpen = true;
    this.player.setEnabled(false);
    this.ui.setPointerLockHint(false);
    if (document.pointerLockElement) document.exitPointerLock();
  }

  closePanel() {
    this.ui.closePanel();
    this.uiOpen = false;
    this.player.setEnabled(true);
    if (this.started && !this.paused && !this.miloOpen) this.requestPointerLock();
  }

  openPack() {
    this.audio.ensure();
    this.audio.uiClick();
    this.ui.openPack(this.inventory);
    this.pauseWorldForUI();
  }

  openJournal(entryId = null) {
    this.audio.ensure();
    this.audio.paper();
    if (entryId) this.unlockJournal(entryId, false);
    this.ui.openJournal(this.getJournalEntries(), entryId);
    this.pauseWorldForUI();
  }

  openVehiclePanel() {
    const near = this.player.mode === 'vehicle' || distance2D(this.player.position, this.vehicle.group.position) < 6.5;
    if (!near) { this.toast('Walk closer to the pickup.'); return; }
    this.audio.ensure();
    this.audio.uiClick();
    this.ui.openVehicle(this.vehicle, this.inventory);
    this.ui.setRadioLabel(this.soundtrack.playing, this.soundtrack.current()?.title);
    this.pauseWorldForUI();
  }

  openPause() {
    this.audio.ensure();
    this.audio.uiClick();
    this.arrivals?.hide(true);
    this.paused = true;
    this.uiOpen = true;
    this.player.setEnabled(false);
    this.ui.openPause();
    if (document.pointerLockElement) document.exitPointerLock();
  }

  resumeGame() {
    this.paused = false;
    this.uiOpen = false;
    this.settingsFromPause = false;
    this.ui.closePause();
    this.player.setEnabled(true);
    this.ui.setHudVisible(true);
    this.requestPointerLock();
  }

  openSettings() {
    this.settingsFromPause = this.paused;
    this.ui.openSettings();
    if (!this.uiOpen) { this.uiOpen = true; this.player.setEnabled(false); }
    if (document.pointerLockElement) document.exitPointerLock();
  }

  openSoundtrack() {
    this.audio.ensure();
    this.audio.uiClick();
    const s = this.soundtrack;
    this.ui.openSoundtrack({
      tracks: s.tracks,
      index: s.index,
      track: s.current(),
      playing: s.playing,
      shuffle: s.shuffle,
      repeat: s.repeat,
      progress: s.progress,
    });
    if (this.started) this.pauseWorldForUI();
    else { this.uiOpen = true; this.player.setEnabled(false); }
    if (document.pointerLockElement) document.exitPointerLock();
  }

  mapData() {
    const headingNorth = this.flags.engineStarted || this.vehicleStarted || this.vehicle.engineOn;
    const objective = headingNorth
      ? { x: -20.5, z: 222, label: 'FARMHOUSE' }
      : { x: 14.5, z: 102, label: 'HARLOW GARAGE' };
    return {
      bounds: { minX: -70, maxX: 70, minZ: -30, maxZ: 310 },
      player: { x: this.player.position.x, z: this.player.position.z, yaw: this.player.yaw },
      truck: { x: this.vehicle.group.position.x, z: this.vehicle.group.position.z },
      objective,
      points: [
        { x: 8.6, z: -7.5, label: 'CAMP', kind: 'camp' },
        { x: 14.5, z: 102, label: 'HARLOW GARAGE', kind: 'garage' },
        { x: 30, z: 98, label: 'WATER TOWER', kind: 'tower' },
        { x: -38, z: 252, label: 'BARN', kind: 'barn' },
        { x: 8.8, z: 188, label: 'HUNTER CAMP', kind: 'camp' },
        { x: -20.5, z: 222, label: 'FARMHOUSE', kind: 'home' },
        { x: -38, z: 207, label: 'WINDMILL', kind: 'field' },
      ],
      notes: headingNorth
        ? 'The pickup is running. The farmhouse sits west of the road, past the old barn.'
        : 'The battery and fuel are in the Harlow garage. Follow the highway north and take the gravel drive.',
    };
  }

  openMap() {
    this.audio.ensure();
    this.audio.uiClick();
    this.ui.openMap(this.mapData());
    this.pauseWorldForUI();
  }

  toggleTruckRadio() {
    this.audio.ensure();
    this.soundtrack.toggle();
    const track = this.soundtrack.current();
    this.ui.setRadioLabel(this.soundtrack.playing, track?.title);
    if (this.soundtrack.playing) this.toast(`Radio: ${track?.title || 'The Road North'}`);
    else this.toast('Radio off.');
  }

  quitToMenu() {
    this.started = false;
    this.paused = false;
    this.uiOpen = false;
    this.miloOpen = false;
    this.player.setEnabled(false);
    this.ui.closePause();
    this.ui.closeMilo();
    this.ui.closeAllPanels();
    this.ui.showMenu(!!localStorage.getItem(SAVE_KEY));
    if (document.pointerLockElement) document.exitPointerLock();
  }

  // ------------------------------------------------------------------ interactions
  onInventoryChange() {
    if (!this.ui) return;
    if (this.ui.panel === 'pack') this.ui.renderPack(this.inventory);
    if (this.ui.panel === 'vehicle') this.ui.refreshVehicle(this.vehicle, this.inventory);
    this.updateObjective();
  }

  onPrompt(text) {
    if (this.ui) this.ui.setPrompt(text);
  }

  onModeChange(mode) {
    if (this.ui) {
      this.ui.setVehicleHud(mode === 'vehicle' && !!this.vehicle, this.vehicle.condition, this.vehicle.speed);
      this.ui.setPrompt('');
    }
  }

  toast(text, gold = false) { if (this.ui) this.ui.toast(text, gold); }

  readJournal(entryId) {
    this.audio.ensure();
    this.unlockJournal(entryId, false);
    this.openJournal(entryId);
  }

  unlockJournal(id, announce = true) {
    if (!JOURNAL[id] || this.unlocked.has(id)) return;
    this.unlocked.add(id);
    if (announce) this.toast('Journal updated: ' + JOURNAL[id].title, true);
  }

  getJournalEntries() {
    return [...this.unlocked].map((id) => ({ id, ...JOURNAL[id] }));
  }

  toggleRadio(entry) {
    this.radioOn = !this.radioOn;
    this.audio.ensure();
    this.audio.radio(this.radioOn);
    this.unlockJournal(entry.entry, false);
    this.toast(this.radioOn ? 'The old radio hisses. A voice is buried under the static.' : 'The radio falls silent.');
    if (this.radioOn) this.openJournal(entry.entry);
  }

  takePickup(p) {
    if (p.taken) return;
    this.audio.ensure();
    this.audio.pickup(p.type);
    if (p.type === 'photo') {
      this.inventory.add('photo', 1);
      this.unlockJournal('photo_lake', false);
      this.photoTaken = true;
      this.flags.photoTaken = true;
      this.toast('You take the photograph.', true);
      this.toast('Journal updated: Photograph — the lake.', true);
      this.updateObjective();
    } else {
      const id = p.type === 'repair' ? 'repair' : p.type;
      if (!this.inventory.add(id, 1)) { this.toast('Your pack is full.'); return; }
      const label = ITEMS[id]?.name || p.label;
      this.toast(`Picked up ${label}.`);
    }
    if (p.type === 'battery' || p.type === 'fuel') {
      this.flags[p.type === 'battery' ? 'hasBattery' : 'hasFuel'] = true;
      this.toast(p.type === 'battery' ? 'Battery. The pickup panel (V) can install it.' : 'Fuel can. Use it from the pickup panel (V).', true);
    }
    const keepsake = { cassette: 'cassette_note', letter: 'letter_note', old_map: 'map_note' }[p.type];
    if (keepsake) {
      this.unlockJournal(keepsake, false);
      this.toast('A memory for the journal.', true);
    }
    p.taken = true;
    if (p.object) p.object.visible = false;
    if (p.beacon) p.beacon.visible = false;
    if (p.glow) p.glow.visible = false;
    if (this.inventory.count('battery') > 0 || this.flags.batteryInstalled) {
      if (this.inventory.count('fuel') > 0 || this.flags.fuelAdded) {
        if (this.world.garageMarker) this.world.garageMarker.visible = false;
      }
    }
    this.updateObjective();
  }

  useItem(index) {
    const entry = this.inventory.entries()[index];
    if (!entry) return;
    if (entry.id === 'milo') { this.closePanel(); this.openMilo(); return; }
    if (entry.id === 'water' || entry.id === 'food') {
      this.audio.ensure();
      if (entry.id === 'water') { this.audio.drink(); this.water = clamp(this.water + 35, 0, 100); this.toast('You drink. The water tastes of steel.'); }
      else { this.audio.eat(); this.food = clamp(this.food + 40, 0, 100); this.toast('You eat. It is enough.'); }
      this.inventory.remove(entry.id, 1);
      this.ui.setVitals(this.health, this.food, this.water);
      this.ui.renderPack(this.inventory);
      return;
    }
    if (entry.id === 'photo') { this.closePanel(); this.openJournal('photo_lake'); return; }
    const keepsake = { cassette: 'cassette_note', letter: 'letter_note', old_map: 'map_note' }[entry.id];
    if (keepsake) { this.closePanel(); this.openJournal(keepsake); return; }
    if (entry.id === 'battery' || entry.id === 'fuel') {
      this.closePanel();
      this.openVehiclePanel();
      return;
    }
    this.toast(entry.id === 'repair' || entry.id === 'scrap' || entry.id === 'rubber'
      ? 'The pickup does not need that yet. Keep it.' : 'Nothing useful happens.');
  }

  dropItem(index) {
    const entry = this.inventory.entries()[index];
    if (!entry) return;
    if (entry.id === 'milo') { this.toast('MILO stays in your pack.'); return; }
    this.inventory.remove(entry.id, 1);
    this.toast('Left behind.');
    this.ui.renderPack(this.inventory);
  }

  installBattery() {
    if (!this.inventory.has('battery')) { this.toast('You need a truck battery.'); return; }
    this.inventory.remove('battery', 1);
    this.vehicle.installBattery();
    this.flags.batteryInstalled = true;
    this.toast('Battery installed. It turns over slowly, but it turns.', true);
    this.ui.refreshVehicle(this.vehicle, this.inventory);
    this.updateObjective();
    this.saveGame(false);
  }

  addFuel() {
    if (!this.inventory.has('fuel')) { this.toast('You need a fuel can.'); return; }
    this.inventory.remove('fuel', 1);
    this.vehicle.addFuel();
    this.flags.fuelAdded = true;
    this.toast('Fuel in. The gauge climbs.', true);
    this.ui.refreshVehicle(this.vehicle, this.inventory);
    this.updateObjective();
    this.saveGame(false);
  }

  tryStartEngine() {
    if (!this.vehicle.occupied) {
      if (distance2D(this.player.position, this.vehicle.group.position) > 6) { this.toast('Get in first.'); return; }
    }
    const result = this.vehicle.startEngine();
    this.toast(result.message, result.ok);
    if (result.ok) {
      this.vehicleStarted = true;
      this.flags.engineStarted = true;
      this.updateObjective();
      this.saveGame(false);
    }
    if (this.ui.panel === 'vehicle') this.ui.refreshVehicle(this.vehicle, this.inventory);
    this.ui.setVehicleHud(this.player.mode === 'vehicle', this.vehicle.condition, this.vehicle.speed);
  }

  enterTruck() {
    if (this.vehicle.occupied) return;
    this.audio.ensure();
    this.audio.door();
    this.soundtrack.setDucked(true);
    this.player.enterVehicle(this.vehicle);
    this.ui.setVehicleHud(true, this.vehicle.condition, this.vehicle.speed);
    this.toast('You get in. The seat is cracked. The key is in the ignition.');
    if (this.vehicle.condition.battery <= 0.05) this.toast('The battery is flat. The spare is in the Harlow garage — follow the gold marker.', true);
    else if (this.vehicle.condition.fuel <= 0.01) this.toast('The tank is dry. There is a fuel can in the Harlow garage.', true);
    else this.toast('Press R to start the engine, V to inspect.', true);
    this.onPrompt('E — EXIT VEHICLE    R — START ENGINE    L — LIGHTS');
  }

  exitTruck() {
    if (!this.vehicle.occupied) return;
    this.audio.door();
    this.soundtrack.setDucked(false);
    this.player.exitVehicle();
    this.ui.setVehicleHud(false);
    this.toast('You step back onto the road.');
    this.updateObjective();
  }

  sleep() {
    this.audio.ensure();
    this.day += 1;
    this.hour = 6.5;
    this.health = clamp(this.health + 18, 0, 100);
    this.food = clamp(this.food + 8, 0, 100);
    this.water = clamp(this.water + 6, 0, 100);
    this.milo.newDay();
    this.ui.setVitals(this.health, this.food, this.water);
    this.ui.setClock(this.day, this.hour);
    this.toast(`Day ${this.day}. You wake to grey light and a cold tent.`, true);
    this.saveGame(false);
    this.updateObjective();
  }

  warmUp() {
    this.audio.ensure();
    this.audio.campfire?.(0.6);
    setTimeout(() => this.audio.campfire?.(0), 6000);
    const sameDay = this.flags.lastWarmDay === this.day;
    const since = sameDay ? this.hour - (this.flags.lastWarm ?? -99) : 99;
    if (since < 1.5) { this.toast('You are already warm.'); return; }
    this.health = clamp(this.health + 9, 0, 100);
    this.hour += 0.75;
    if (this.hour >= 24) { this.hour -= 24; this.day += 1; }
    this.flags.lastWarm = this.hour;
    this.flags.lastWarmDay = this.day;
    this.ui.setVitals(this.health, this.food, this.water);
    this.ui.setClock(this.day, this.hour);
    this.applyTimeAndSky(0, true);
    this.audio.chime?.();
    this.toast('You sit by the fire. The cold loosens its grip.', true);
    this.saveGame(false);
  }

  openMilo() {
    if (!this.inventory.has('milo')) return;
    this.ui.closeAllPanels();
    this.miloOpen = true;
    this.uiOpen = true;
    this.paused = false;
    this.player.setEnabled(false);
    this.milo.setOpen(true);
    this.ui.openMilo(this.milo);
    this.audio.ensure();
    this.ui.setMiloStatus(this.milo.statusText());
    if (document.pointerLockElement) document.exitPointerLock();
  }

  closeMilo() {
    this.milo.setOpen(false);
    this.ui.closeMilo();
    this.miloOpen = false;
    this.uiOpen = false;
    this.player.setEnabled(true);
    if (this.started && !this.paused) this.requestPointerLock();
  }

  // ------------------------------------------------------------------ objective
  getObjectiveTarget() {
    const installed = this.vehicle.condition.battery > 0.5;
    const fueled = this.vehicle.condition.fuel > 0.5;
    if (!installed || !fueled) {
      if ((this.flags.batteryInstalled || this.vehicle.condition.battery > .5) && (this.flags.fuelAdded || this.vehicle.condition.fuel > .01)) {
        return { point: this.vehicle.group.position, label: 'THE PICKUP', dist: distance2D(this.player.position, this.vehicle.group.position) };
      }
      return { point: this.world.garagePoint, label: 'HARLOW GARAGE', dist: distance2D(this.player.position, this.world.garagePoint) };
    }
    if (!this.vehicleStarted) return { point: this.vehicle.group.position, label: 'THE PICKUP', dist: distance2D(this.player.position, this.vehicle.group.position) };
    if (!this.photoTaken) return { point: this.world.farmhousePoint, label: 'FARMHOUSE', dist: distance2D(this.player.position, this.world.farmhousePoint) };
    return { point: new THREE.Vector3(0, 0, 318), label: 'NORTH', dist: 318 - this.player.position.z };
  }

  objectiveMeta() {
    const t = this.getObjectiveTarget();
    return `${t.label}  ·  ${Math.round(Math.max(0, t.dist))} M`;
  }

  resetObjective() {
    this.ui.setObjective(OBJECTIVES.start, this.objectiveMeta());
  }

  updateObjective() {
    if (!this.ui) return;
    let text;
    const batteryInPack = this.inventory.has('battery');
    const fuelInPack = this.inventory.has('fuel');
    if (this.vehicleStarted) {
      text = this.photoTaken ? OBJECTIVES.photo : (this.flags.reachedFarmhouse ? OBJECTIVES.farmhouse : OBJECTIVES.drive);
    } else if (this.vehicle.condition.battery > .5 && this.vehicle.condition.fuel > .5) {
      text = OBJECTIVES.startEngine;
    } else if (batteryInPack && fuelInPack) {
      text = OBJECTIVES.return;
    } else if (batteryInPack || fuelInPack) {
      text = batteryInPack ? 'Battery secured. Find a fuel can in the garage, then return to the pickup.' : 'Fuel secured. Find a truck battery in the garage, then return to the pickup.';
    } else {
      text = OBJECTIVES.start;
    }
    if (this.photoTaken) text = OBJECTIVES.photo;
    this.ui.setObjective(text, this.objectiveMeta());
  }

  updateCompass() {
    if (!this.started) return;
    const t = this.getObjectiveTarget();
    const dx = t.point.x - this.player.position.x;
    const dz = t.point.z - this.player.position.z;
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    const camAngle = Math.atan2(dir.x, dir.z);
    const targetAngle = Math.atan2(dx, dz);
    let rel = targetAngle - camAngle;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    this.ui.setCompass(rel, t.dist, t.label);
  }

  // ------------------------------------------------------------------ text / time / render
  updateTime(dt) {
    this.hour += dt * 24 / DAY_LENGTH_SECONDS;
    if (this.hour >= 24) {
      this.hour -= 24;
      this.day++;
      this.milo.newDay();
      this.toast(`Day ${this.day}. The road is still there.`, true);
      this.saveGame(false);
    }
    this.applyTimeAndSky(dt);
    this.ui.setClock(this.day, this.hour);
  }

  applyTimeAndSky(dt, snap = false) {
    const theta = (this.hour - 6) / 24 * Math.PI * 2;
    const sunDir = new THREE.Vector3(Math.cos(theta), Math.sin(theta), 0.34).normalize();
    const day = smoothstep(-0.06, 0.22, sunDir.y);
    this.night = 1 - smoothstep(-0.10, 0.20, sunDir.y);
    const cameraPos = this.camera.position;
    this.sun.position.set(cameraPos.x + sunDir.x * 80, cameraPos.y + sunDir.y * 80, cameraPos.z + sunDir.z * 80);
    this.sun.target.position.set(cameraPos.x, 0, cameraPos.z);
    this.sun.intensity = lerp(0.03, 2.6, day);
    this.sun.color.lerpColors(new THREE.Color('#ff9a5c'), new THREE.Color('#ffe8c4'), day);
    this.moon.position.set(cameraPos.x - sunDir.x * 60, cameraPos.y + Math.abs(sunDir.y) * 60, cameraPos.z - sunDir.z * 60);
    this.moon.intensity = this.night * 0.12;
    this.hemi.intensity = lerp(0.22, 0.9, day);
    this.hemi.color.set(lerpColor(new THREE.Color('#1b2838'), new THREE.Color('#c5d0c7'), day));
    this.hemi.groundColor.set(lerpColor(new THREE.Color('#0b0d09'), new THREE.Color('#445038'), day));

    const topDay = new THREE.Color('#5b88b4'), bottomDay = new THREE.Color('#d9cbae');
    const topDusk = new THREE.Color('#7a6374'), bottomDusk = new THREE.Color('#e09a66');
    const topNight = new THREE.Color('#08101c'), bottomNight = new THREE.Color('#18222b');
    const dusk = 1 - Math.abs(day - 0.5) * 2;
    let top = topDay.clone().lerp(topDusk, clamp(dusk * 0.55, 0, 1));
    let bottom = bottomDay.clone().lerp(bottomDusk, clamp(dusk * 0.75, 0, 1));
    top.lerp(topNight, this.night); bottom.lerp(bottomNight, this.night);
    this.sky.material.uniforms.topColor.value.copy(top);
    this.sky.material.uniforms.bottomColor.value.copy(bottom);
    this.sky.material.uniforms.sunDirection.value.copy(sunDir);
    this.sky.material.uniforms.sunColor.value.copy(this.sun.color).lerp(new THREE.Color('#ffcf8a'), 0.3);
    this.stars.material.opacity = this.night * 0.9;
    this.scene.fog.color.copy(bottom).lerp(top, 0.18);
    this.scene.fog.density = lerp(0.0026, 0.0052, this.night);
    this.world.update(snap ? 0 : (dt || 0), this.elapsed, this.night);
    this.world.night = this.night;
    this.sky.position.copy(this.camera.position);
    this.stars.position.copy(this.camera.position);
    this.sunSprite.position.copy(this.camera.position).addScaledVector(sunDir, 330);
    this.sunSprite.material.opacity = day * .9;
    if (this.clouds) {
      for (const cloud of this.clouds) cloud.material.color.set(lerpColor(new THREE.Color('#202937'), new THREE.Color('#e9e4d8'), day));
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    const raw = this.clock ? this.clock.getDelta() : 0.016;
    this.clock = this.clock || new THREE.Clock();
    const dt = Math.min(raw, 0.05);
    this.elapsed += raw;
    if (!this.started) {
      this.menuTime += raw;
      const angle = this.menuTime * 0.035;
      this.camera.position.set(16 + Math.sin(angle) * 2.2, 2.9 + Math.sin(this.menuTime * 0.17) * 0.18, -12 + Math.cos(angle) * 1.5);
      this.camera.lookAt(1.5, 1.25, 6.5);
      this.applyTimeAndSky(dt);
    } else if (!this.paused && !this.uiOpen && !this.miloOpen) {
      const input = this.keys;
      if (this.player.mode === 'vehicle' && this.vehicle.occupied) {
        this.vehicle.wetness = this.weather?.wetness || 0;
        this.vehicle.update(dt, input, this.player, this.night);
      }
      this.player.update(dt, input, this.night);
      this.updateTime(dt);
      this.updateVitals(dt);
      if (this.player.mode === 'vehicle') {
        this.ui.setVehicleHud(true, this.vehicle.condition, this.vehicle.speed);
      }
    } else {
      this.applyTimeAndSky(dt * 0.2);
    }

    // environment animation continues even in menus / panels
    this.cabin?.update(dt);
    this.weather?.update(dt);
    this.atmosphere?.update(dt, this.night, 'clear');
    this.arrivals?.update(dt);
    this.extras?.update?.(dt);
    this.audio.update?.(dt, { night: this.night, weather: this.weather?.raining ? 'rain' : 'clear' });
    this.audio.crickets?.(this.night > 0.55 && !this.weather?.raining ? 0.4 : 0);
    this.world.update(dt * (this.started ? 1 : 0.8), this.elapsed, this.night);
    this.milo.update(raw, this.elapsed);
    if (this.dust) {
      this.dust.position.copy(this.camera.position);
      const pos = this.dust.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        pos.array[i * 3 + 1] += Math.sin(this.elapsed * 0.4 + i) * 0.0009;
      }
      pos.needsUpdate = true;
    }
    if (this.started) {
      this.uiTimer += raw;
      if (this.uiTimer > 0.2) {
        this.uiTimer = 0;
        this.updateCompass();
        this.updateObjective();
        if (this.ui.panel === 'vehicle') this.ui.refreshVehicle(this.vehicle, this.inventory);
      }
      if (this.world.garageMarker?.userData.label) {
        this.world.garageMarker.userData.label.visible = distance2D(this.player.position, { x: 11.4, z: 102 }) > 28;
      }
      for (const p of this.world.pickups) {
        if (p.quest && p.beacon?.userData.tag) {
          p.beacon.userData.tag.visible = distance2D(this.player.position, p.position) > 15;
        }
      }
      this.checkLocationTriggers();
    }
    this.composer.render();
  }

  updateVitals(dt) {
    this.food = clamp(this.food - dt * 0.012, 0, 100);
    this.water = clamp(this.water - dt * 0.018, 0, 100);
    if (this.food <= 0 || this.water <= 0) this.health = clamp(this.health - dt * 0.11, 0, 100);
    if (this.health <= 0) this.die();
    this.ui.setVitals(this.health, this.food, this.water);
  }

  die() {
    this.health = 45; this.food = 35; this.water = 30;
    this.player.teleport(this.world.spawn.x, this.world.spawn.z, this.world.spawn.yaw);
    this.player.setMode('walk');
    this.vehicle.occupied = false;
    this.ui.setVehicleHud(false);
    this.toast('You black out. When you wake, the road is still here.', true);
  }

  checkLocationTriggers() {
    if (!this.flags.reachedGarage && distance2D(this.player.position, { x: 13, z: 102 }) < 24) {
      this.flags.reachedGarage = true;
      this.toast('Harlow. The garage is the open door on the right.', true);
    }
    if (!this.flags.reachedFarmhouse && distance2D(this.player.position, { x: -20, z: 218 }) < 20) {
      this.flags.reachedFarmhouse = true;
      this.toast('The farmhouse. Someone kept this place standing.', true);
      this.updateObjective();
    }
  }

  // ------------------------------------------------------------------ save / load
  captureState() {
    return {
      version: 1,
      player: { x: this.player.position.x, z: this.player.position.z, yaw: this.player.yaw },
      inventory: this.inventory.toSave(),
      vitals: { health: this.health, food: this.food, water: this.water },
      day: this.day, hour: this.hour,
      flags: { ...this.flags },
      journal: [...this.unlocked],
      vehicle: {
        x: this.vehicle.group.position.x, z: this.vehicle.group.position.z,
        yaw: this.vehicle.group.rotation.y,
        condition: { ...this.vehicle.condition },
        engineStarted: this.vehicleStarted,
      },
      milo: { battery: this.milo.battery, broken: this.milo.broken },
      taken: this.world.pickups.filter((p) => p.taken).map((p) => p.id),
      photoTaken: this.photoTaken,
    };
  }

  saveGame(announce = false) {
    if (!this.started) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.captureState()));
      this.saveAvailable = true;
      this.ui.updateSaveButton(true);
      if (announce) this.toast('Journey saved.');
    } catch (e) {
      if (announce) this.toast('Could not save this journey.');
    }
  }

  loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data || data.version !== 1) return false;
      this.applyState(data);
      return true;
    } catch (e) { return false; }
  }

  applyState(data) {
    this.inventory.load(data.inventory);
    this.health = data.vitals?.health ?? 86;
    this.food = data.vitals?.food ?? 72;
    this.water = data.vitals?.water ?? 64;
    this.day = data.day ?? 1;
    this.hour = data.hour ?? 9.5;
    this.flags = data.flags || {};
    this.unlocked = new Set(data.journal || []);
    this.photoTaken = !!data.photoTaken;
    this.vehicleStarted = !!data.vehicle?.engineStarted;
    this.player.teleport(data.player?.x ?? this.world.spawn.x, data.player?.z ?? this.world.spawn.z, data.player?.yaw ?? this.world.spawn.yaw);
    this.player.setMode('walk');
    this.vehicle.condition = { battery: 0, fuel: 0, engine: 0.76, tyres: 0.66, body: 0.52, ...(data.vehicle?.condition || {}) };
    this.vehicle.group.position.set(data.vehicle?.x ?? this.world.truckSpawn.x, this.world.heightAt(data.vehicle?.x ?? this.world.truckSpawn.x, data.vehicle?.z ?? this.world.truckSpawn.z) + 0.02, data.vehicle?.z ?? this.world.truckSpawn.z);
    this.vehicle.group.rotation.y = data.vehicle?.yaw ?? this.world.truckSpawn.yaw;
    this.vehicle.engineOn = false;
    this.vehicle.batteryInstalled = this.vehicle.condition.battery > 0.05;
    this.vehicle.setHeadlights(false);
    this.milo.battery = data.milo?.battery ?? 78;
    this.milo.broken = !!data.milo?.broken;
    this.milo.drawFace();
    const taken = new Set(data.taken || []);
    for (const p of this.world.pickups) {
      p.taken = taken.has(p.id);
      if (p.object) p.object.visible = !p.taken;
      if (p.beacon) p.beacon.visible = !p.taken;
      if (p.glow) p.glow.visible = !p.taken;
    }
    if (this.world.garageMarker) this.world.garageMarker.visible = !(taken.has('battery') && taken.has('fuel'));
    this.ui.setVitals(this.health, this.food, this.water);
    this.ui.setClock(this.day, this.hour);
    this.ui.setMiloStatus(this.milo.statusText());
    this.updateObjective();
    this.saveAvailable = true;
    this.ui.updateSaveButton(true);
    this.applyTimeAndSky(0, true);
    this.ui.setHudVisible(true);
  }

  loadFromPause() {
    if (!this.loadState()) { this.toast('No journey saved yet.'); return; }
    this.paused = false; this.uiOpen = false;
    this.ui.closePause();
    this.ui.closeAllPanels();
    this.player.setEnabled(true);
    this.ui.setHudVisible(true);
    this.toast('Journey loaded.');
    this.updateObjective();
    this.requestPointerLock();
  }

  setRenderScale(v) {
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25) * v);
    this.composer.setSize(window.innerWidth, window.innerHeight);
  }

  applyGraphicsPreset(name) {
    const presets = {
      low: { scale: 0.7, pixel: 1, shadows: false, bloom: 0.16, map: 512 },
      medium: { scale: 1, pixel: 1.0, shadows: true, bloom: 0.28, map: 1024 },
      high: { scale: 1.05, pixel: 1.25, shadows: true, bloom: 0.34, map: 1024 },
    };
    const p = presets[name] || presets.medium;
    this.renderer.shadowMap.enabled = p.shadows;
    this.sun.castShadow = p.shadows;
    if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    this.sun.shadow.mapSize.set(p.map, p.map);
    this.bloom.strength = p.bloom;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, p.pixel) * p.scale);
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.bloom?.setSize(window.innerWidth / 2, window.innerHeight / 2);
    try { localStorage.setItem('aftermiles-graphics', name); } catch (error) { /* ignore */ }
    this.toast(`Graphics: ${name}.`);
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => this.toast('Fullscreen was blocked.'));
    } else {
      document.exitFullscreen?.();
    }
  }

  resize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.bloom?.setSize(window.innerWidth / 2, window.innerHeight / 2);
  }
}

function lerpColor(a, b, t) { return a.clone().lerp(b, t); }
function rand(a, b) { return a + Math.random() * (b - a); }

const game = new Game();
if (new URLSearchParams(location.search).has('demo')) {
  import('./demo.js')
    .then(({ runDemo }) => runDemo(game))
    .catch((error) => console.error('[AFTERMILES] demo failed', error));
}
window.aftermiles = {
  game,
  get player() { return game.player; },
  teleport: (x, z, yaw) => { game.player.teleport(x, z, yaw); },
  startAtGarage: () => { game.player.teleport(7, 96, 0); },
  enterTruck: () => game.enterTruck(),
  startEngine: () => game.tryStartEngine(),
  takeBattery: () => { const p = game.world.pickups.find((p) => p.id === 'battery'); if (p) game.takePickup(p); },
  takeFuel: () => { const p = game.world.pickups.find((p) => p.id === 'fuel'); if (p) game.takePickup(p); },
  give: (id, n = 1) => game.inventory.add(id, n),
  openMilo: () => game.openMilo(),
};
