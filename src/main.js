import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { World, DESTINATIONS } from './world.js';
import { Truck } from './truck.js';
import { AudioDirector, TRACKS } from './audio.js';
import { GameUI } from './ui.js';
import { MiloInspector } from './milo-inspector.js';
import { clamp, damp, lerp, formatDistance } from './utils.js';

const ZONE_INFO = [
  { kicker: 'MILE 00 · A QUIET PLACE', title: 'Forgotten Countryside' },
  { kicker: 'MILE 01 · A PLACE THAT STAYED', title: 'Old Village' },
  { kicker: 'MILE 02 · STONE AND SKY', title: 'Mountain Pass' },
  { kicker: 'MILE 03 · STILL WATER', title: 'Lakeside' },
  { kicker: 'MILE 04 · HOME, FINALLY', title: 'Eden' },
];

const ZONE_NOTES = {
  village: 'A place that stayed',
  pass: 'Above the clouds',
  lakeside: 'Still water, no hurry',
  eden: 'Home, finally',
};

const TIME_PRESETS = {
  golden: 16.75,
  dusk: 18.35,
  night: 21.6,
  day: 14.2,
};

const QUALITY = {
  high: { pixel: 1.5, bloom: true, shadows: true, shadowSize: 2048 },
  balanced: { pixel: 1.2, bloom: true, shadows: true, shadowSize: 1024 },
  low: { pixel: 1.0, bloom: false, shadows: false, shadowSize: 1024 },
};

class Game {
  constructor() {
    this.state = 'loading';
    this.elapsed = 0;
    this.worldTime = 0;
    this.hudTimer = 0;
    this.menuTimer = 0;
    this.introTime = 0;
    this.started = false;
    this.returnState = 'menu';
    this.settingsReturnState = 'menu';
    this.quitReturnState = 'menu';
    this.radioReturnState = 'menu';
    this.arrivalReturnState = 'driving';
    this.music = null;
    this.musicSetup = false;
    this.lastZone = -1;
    this.lastWeatherUi = null;
    this.journey = {
      nextIndex: 1,
      currentIndex: 0,
      arrivedIndex: null,
      finished: false,
    };
    this.input = {
      forward: false,
      back: false,
      left: false,
      right: false,
      brake: false,
    };
    this.zeroInput = {
      forward: false,
      back: false,
      left: false,
      right: false,
      brake: false,
    };
    this.settings = {
      master: 0.82,
      music: 0.72,
      engine: 0.7,
      ambient: 0.7,
      time: 'golden',
      weather: 'auto',
      quality: 'high',
      shake: true,
    };
    this.cameraTarget = new THREE.Vector3();
    this.cameraLook = new THREE.Vector3();
    this.cameraInitialized = false;
    this._lastRain = false;

    this.ui = new GameUI(this._handlers());
    this.ui.setGrain(true);
    this.init();
  }

  _handlers() {
    return {
      onStart: () => this.startJourney(),
      onResume: () => this.resumeGame(),
      onOpenMusic: (from) => this.openMusic(from),
      onCloseRadio: () => this.closeRadio(),
      onOpenSettings: (from) => this.openSettings(from),
      onCloseSettings: () => this.closeSettings(),
      onOpenQuit: (from) => this.openQuit(from),
      onQuitReturn: () => this.closeQuit(),
      onContinueArrival: () => this.continueArrival(),
      onArrivalPause: () => this.pauseAtArrival(),
      onMiloButton: (index) => this.miloInspector?.press(index),
      onMiloReset: () => this.miloInspector?.reset(),
      onCloseMilo: () => this.closeMilo(),
      onPlayPause: () => this.toggleMusic(),
      onPrev: () => this.prevTrack(),
      onNext: () => this.nextTrack(),
      onShuffle: () => this.toggleShuffle(),
      onSelectTrack: (index) => this.selectTrack(index),
      onFiles: (files) => this.addMusicFiles(files),
      onMasterVolume: (value) => this.setMasterVolume(value),
      onMusicVolume: (value) => this.setMusicVolume(value),
      onEngineVolume: (value) => this.setEngineVolume(value),
      onAmbientVolume: (value) => this.setAmbientVolume(value),
      onTimeOfDay: (value) => this.setTimeOfDay(value),
      onWeather: (value) => this.setWeather(value),
      onQuality: (value) => this.setQuality(value),
      onCameraShake: (value) => this.setCameraShake(value),
    };
  }

  async init() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.27;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.domElement.tabIndex = 0;
      document.getElementById('canvas-wrap').appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.025, 1200);
      this.scene.add(this.camera);

      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.38,
        0.68,
        0.9
      );
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());

      this.world = new World(this.scene, this.renderer);
      this.ui.setLoading(0.02, 'Waking the road');
      await this.world.init((progress, message) => this.ui.setLoading(progress, message));

      this.ui.setLoading(0.985, 'Turning the key');
      this.truck = new Truck(this.scene, this.world.materials, this.world, null);
      this.audio = new AudioDirector();
      this.truck.audio = this.audio;

      this.miloInspector = new MiloInspector(
        document.getElementById('milo-canvas-wrap'),
        this.audio
      );

      this.audio.musicGain && (this.audio.musicGain.gain.value = this.settings.music);
      this.audio.engineGain && (this.audio.engineGain.gain.value = this.settings.engine);
      this.audio.ambienceGain && (this.audio.ambienceGain.gain.value = this.settings.ambient);
      this.audio.master && (this.audio.master.gain.value = this.settings.master);

      this.ui.renderPlaylist(TRACKS, 0, false, false);
      this.ui.updateNowPlaying(TRACKS[0], false, 0, 0, TRACKS[0].duration);
      this.ui.updateMini(TRACKS[0], false);
      this.ui.setMiloBattery('LOW, BUT HOLDING');

      this.bindEvents();
      this.setMenuCamera(true);
      this.resize();
      this.clock = new THREE.Clock();
      this.ui.setLoading(1, 'Ready');
      setTimeout(() => {
        this.ui.hideLoading();
        this.ui.showMenu();
        this.state = 'menu';
        this.flashMenuIntro();
      }, 420);
      this.animate();
      window.aftermiles = this;
      this.ready = true;
    } catch (error) {
      console.error('AFTERMILES failed to start:', error);
      this.ui.showLoadingError('The road could not be opened. Check the browser console.');
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('keydown', (event) => this.onKeyDown(event));
    window.addEventListener('keyup', (event) => this.onKeyUp(event));
    window.addEventListener('blur', () => this.clearInput());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearInput();
    });
    document.addEventListener(
      'pointerdown',
      () => {
        if (this.audio?.started) this.audio.click(0.25);
      },
      true
    );
    this.renderer.domElement.addEventListener('click', () => {
      if (this.audio?.ctx?.state === 'suspended') this.audio.ctx.resume();
    });
  }

  flashMenuIntro() {
    this.menuIntro = true;
    this.ui.setMenuClock(this.world.time);
  }

  resize() {
    if (!this.renderer || !this.camera) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    if (this.composer) this.composer.setSize(width, height);
    if (this.bloomPass) this.bloomPass.setSize(width, height);
  }

  onKeyDown(event) {
    const code = event.code;
    if (code === 'Escape') {
      event.preventDefault();
      this.handleEscape();
      return;
    }
    if (event.target && /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      event.preventDefault();
    }
    if (event.repeat && ['KeyC', 'KeyM', 'KeyE', 'Escape'].includes(code)) return;

    if (code === 'KeyM') {
      if (this.state === 'menu' || this.state === 'radio') this.toggleRadioFromState();
      else if (this.state === 'driving') this.openMusic('drive');
      else if (this.state === 'paused') this.openMusic('pause');
      return;
    }
    if (this.state === 'milo' && code === 'KeyE') {
      this.closeMilo();
      return;
    }
    if (this.state === 'menu') {
      if (code === 'Enter') this.startJourney();
      return;
    }
    if (this.state === 'radio') {
      if (code === 'Space') {
        event.preventDefault();
        this.toggleMusic();
      }
      return;
    }
    if (this.state === 'driving') {
      if (code === 'KeyC') {
        const mode = this.truck.cycleCamera();
        this.ui.toast(mode === 'cockpit' ? 'INSIDE THE CAB' : 'CHASE CAMERA', 1300);
        return;
      }
      if (code === 'KeyE') {
        this.openMilo();
        return;
      }
      if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = true;
      if (code === 'KeyS' || code === 'ArrowDown') this.input.back = true;
      if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = true;
      if (code === 'KeyD' || code === 'ArrowRight') this.input.right = true;
      if (code === 'Space') this.input.brake = true;
    }
  }

  onKeyUp(event) {
    const code = event.code;
    if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = false;
    if (code === 'KeyS' || code === 'ArrowDown') this.input.back = false;
    if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = false;
    if (code === 'KeyD' || code === 'ArrowRight') this.input.right = false;
    if (code === 'Space') this.input.brake = false;
  }

  makeEmptyInput() {
    return { forward: false, back: false, left: false, right: false, brake: false };
  }

  clearInput() {
    for (const key of Object.keys(this.input)) this.input[key] = false;
  }

  handleEscape() {
    switch (this.state) {
      case 'driving':
        this.pauseGame();
        break;
      case 'paused':
        this.resumeGame();
        break;
      case 'radio':
        this.closeRadio();
        break;
      case 'settings':
        this.closeSettings();
        break;
      case 'milo':
        this.closeMilo();
        break;
      case 'quit':
        this.closeQuit();
        break;
      case 'arrival':
        this.pauseAtArrival();
        break;
      default:
        break;
    }
  }

  toggleRadioFromState() {
    if (this.state === 'radio') this.closeRadio();
    else this.openMusic(this.state === 'menu' ? 'menu' : 'drive');
  }

  ensureAudio() {
    const ctx = this.audio.ensure();
    if (!ctx) return false;
    if (!this.musicSetup && this.audio.music) {
      this.music = this.audio.music;
      this.music.onChange = () => this.handleMusicChange();
      this.musicSetup = true;
      this.audio.setMasterVolume(this.settings.master);
      this.audio.setMusicVolume(this.settings.music);
      this.audio.setEngineVolume(this.settings.engine);
      this.audio.setAmbientVolume(this.settings.ambient);
      this.refreshMusicUI();
    }
    return true;
  }

  startJourney() {
    if (this.state !== 'menu' && this.state !== 'quit' && this.state !== 'settings' && this.state !== 'radio') return;
    if (!this.ensureAudio()) {
      this.ui.toast('Audio is unavailable in this browser.', 2600);
    }
    if (this.music && !this.music.playing && !this.music.filePlaying) {
      this.music.play(0);
    }
    this.audio.startEngine();
    this.truck.engineOn = true;
    this.input = this.makeEmptyInput();
    this.ui.hideMenu();
    this.ui.hideRadio();
    this.ui.hideSettings();
    this.ui.hideQuit();
    this.ui.showHUD();
    this.ui.setPrompt(null, null);
    this.ui.setArrivalButton?.('CONTINUE THE ROAD', true);
    this.ui.hideArrival();

    this.state = 'intro';
    this.introTime = 0;
    this.started = true;
    this.journey.nextIndex = 1;
    this.journey.currentIndex = 0;
    this.journey.arrivedIndex = null;
    this.journey.finished = false;
    this.lastZone = -1;
    this.truck.setCameraMode('cockpit');
    this.truck.cameraPosition.copy(this.camera.position);
    this.truck.cameraTarget.copy(this.cameraLook.lengthSq() ? this.cameraLook : this.truck.position.clone().add(new THREE.Vector3(0, 1.1, 2)));
    this.truck.cameraUp.copy(this.camera.up);
    this.truck._initCamera = true;
    this.truck.resetJourney();
    this.truck.cameraPosition.copy(this.camera.position);
    this.truck.cameraTarget.copy(this.cameraLook.lengthSq() ? this.cameraLook : this.truck.position.clone().add(new THREE.Vector3(0, 1.1, 2)));
    this.truck.cameraUp.copy(this.camera.up);
    this.truck._initCamera = true;
    this.truck.engineOn = true;
    this.audio.startEngine();
    this.audio.click();
    this.lastWeatherUi = null;
    this.ui.flashArrival();
    this.ui.setLoading?.(1, 'Ready');
    this.lastZone = -1;
    this.ui.setMenuClock(this.world.time);
    setTimeout(() => {
      if (this.state === 'intro') {
        this.state = 'driving';
        this.ui.toast('THE KEY TURNS. THE ENGINE CATCHES.', 2400);
      }
    }, 2600);
  }

  resumeGame() {
    if (this.state !== 'paused') return;
    this.state = 'driving';
    this.ui.hidePause();
    this.truck.engineOn = true;
    this.audio.startEngine();
    this.clearInput();
  }

  pauseGame() {
    if (this.state !== 'driving') return;
    this.state = 'paused';
    this.input = this.makeEmptyInput();
    this.ui.showPause();
    if (this.audio) this.audio.updateEngine(0, 0, false, false);
  }

  openMusic(from = 'drive') {
    if (this.state === 'arrival' || this.state === 'milo' || this.state === 'quit') return;
    const previous = this.state === 'paused' ? 'paused' : from === 'pause' ? 'paused' : from === 'menu' ? 'menu' : 'driving';
    this.radioReturnState = previous;
    this.ensureAudio();
    this.state = 'radio';
    this.input = this.makeEmptyInput();
    this.ui.showRadio();
    this.ui.hidePause();
    if (this.music && !this.music.playing && !this.music.filePlaying) {
      this.music.play(this.music.currentIndex || 0);
    }
    this.refreshMusicUI(true);
  }

  closeRadio() {
    if (this.state !== 'radio') return;
    this.ui.hideRadio();
    if (this.radioReturnState === 'paused') {
      this.state = 'paused';
      this.ui.showPause();
    } else if (this.radioReturnState === 'menu') {
      this.state = 'menu';
    } else {
      this.state = 'driving';
      this.truck.engineOn = true;
      this.audio.startEngine();
    }
    this.truck.engineOn = true;
    this.refreshMusicUI();
  }

  openSettings(from = 'drive') {
    if (this.state === 'arrival' || this.state === 'milo') return;
    this.settingsReturnState = this.state === 'paused' ? 'paused' : from === 'pause' ? 'paused' : from === 'menu' ? 'menu' : 'paused';
    this.state = 'settings';
    this.input = this.makeEmptyInput();
    this.ui.showSettings();
  }

  closeSettings() {
    if (this.state !== 'settings') return;
    this.ui.hideSettings();
    if (this.settingsReturnState === 'paused') {
      this.state = 'paused';
      this.ui.showPause();
    } else if (this.settingsReturnState === 'menu') {
      this.state = 'menu';
    } else {
      this.state = 'driving';
    }
  }

  openQuit(from = 'pause') {
    this.quitReturnState = this.state === 'paused' || from === 'pause' ? 'paused' : this.state === 'menu' ? 'menu' : 'paused';
    this.state = 'quit';
    this.ui.hidePause();
    this.ui.showQuit();
  }

  closeQuit() {
    if (this.state !== 'quit') return;
    this.ui.hideQuit();
    if (this.quitReturnState === 'paused') {
      this.state = 'paused';
      this.ui.showPause();
    } else {
      this.state = 'menu';
      this.ui.showMenu();
    }
  }

  openMilo() {
    if (this.state !== 'driving') return;
    if (!this.truck.isStopped()) {
      this.ui.toast('PULL OVER TO HOLD MILO', 2200);
      return;
    }
    this.state = 'milo';
    this.input = this.makeEmptyInput();
    this.ui.showMilo();
    this.miloInspector.start();
    this.audio.click();
    this.ui.setMiloBattery('LOW, BUT HOLDING');
  }

  closeMilo() {
    if (this.state !== 'milo') return;
    this.miloInspector.stop();
    this.ui.hideMilo();
    this.state = 'driving';
    this.truck.engineOn = true;
    this.audio.startEngine();
    this.audio.click();
  }

  // ------------------------------------------------------------ journey

  getNextDestination() {
    if (this.journey.finished) return null;
    return DESTINATIONS[this.journey.nextIndex] || null;
  }

  startArrival(index) {
    const destination = DESTINATIONS[index];
    if (!destination) return;
    this.state = 'arrival';
    this.arrivalReturnState = 'driving';
    this.journey.currentIndex = index;
    this.journey.arrivedIndex = index;
    this.truck.speed = 0;
    this.input = this.makeEmptyInput();
    if (this.audio) this.audio.chime();
    this.ui.flashArrival();
    const driven = Math.max(0, (this.truck.position.z - 120) / 1000);
    const stats = `${driven.toFixed(1)} KM DRIVEN · ${this.formatClockShort(this.world.time)}`;
    const last = index === DESTINATIONS.length - 1;
    this.ui.showArrival({
      kicker: `MILE ${String(index).padStart(2, '0')} / 04 · ARRIVAL`,
      name: destination.name,
      description: destination.description,
      stats: last ? `${stats} · THE ROAD ENDS WHERE IT WAS ALWAYS GOING` : stats,
    });
    this.ui.setArrivalButton?.(last ? 'KEEP DRIVING' : 'CONTINUE THE ROAD', !last);
    this.ui.setPrompt(null, null);
  }

  continueArrival() {
    if (this.state !== 'arrival') return;
    const arrived = this.journey.arrivedIndex;
    this.ui.hideArrival();
    if (arrived == null) return;
    if (arrived >= DESTINATIONS.length - 1) {
      this.journey.finished = true;
      this.journey.nextIndex = DESTINATIONS.length;
      this.state = 'driving';
      this.ui.showLocation('THE ROAD KEEPS GOING', 'Eden');
      this.ui.toast('THE ROAD KEEPS GOING. KEEP THE RADIO ON.', 3200);
      this.truck.engineOn = true;
      this.audio.startEngine();
      return;
    }
    this.journey.nextIndex = arrived + 1;
    this.state = 'driving';
    this.ui.showLocation(
      ZONE_INFO[this.world.zoneAt(this.truck.position.z)]?.kicker || 'THE ROAD CONTINUES',
      ZONE_INFO[this.world.zoneAt(this.truck.position.z)]?.title || DESTINATIONS[arrived].name
    );
    this.truck.engineOn = true;
    this.audio.startEngine();
    this.clearInput();
    setTimeout(() => {
      if (this.state === 'driving') {
        const next = this.getNextDestination();
        if (next) this.ui.toast(`NEXT · ${next.name.toUpperCase()}`, 2400);
      }
    }, 300);
  }

  pauseAtArrival() {
    if (this.state !== 'arrival') return;
    this.ui.hideArrival();
    const arrived = this.journey.arrivedIndex;
    if (arrived >= DESTINATIONS.length - 1) {
      this.journey.finished = true;
      this.journey.nextIndex = DESTINATIONS.length;
    } else {
      this.journey.nextIndex = arrived + 1;
    }
    this.state = 'paused';
    this.ui.showPause();
  }

  updateJourney() {
    const next = this.getNextDestination();
    if (!next) return;
    if (this.truck.position.z >= next.z - 15) {
      this.startArrival(next.index);
    }
  }

  updateZone(force = false) {
    const zone = this.world.zoneAt(this.truck.position.z);
    if (zone !== this.lastZone || force) {
      this.lastZone = zone;
      const info = ZONE_INFO[zone];
      if (info) this.ui.showLocation(info.kicker, info.title);
    }
  }

  // ------------------------------------------------------------ music

  refreshMusicUI(rebuildList = false) {
    if (!this.music) {
      this.ui.updateNowPlaying(TRACKS[0], false, 0, 0, TRACKS[0].duration);
      this.ui.updateMini(TRACKS[0], false);
      this.ui.renderPlaylist(TRACKS, 0, false, false);
      return;
    }
    const track = this.music.current;
    if (!track) return;
    const playing = this.music.playing || this.music.filePlaying;
    const progress = this.music.getProgress();
    if (rebuildList) {
      this.ui.renderPlaylist(this.music.tracks, this.music.currentIndex, playing, this.music.shuffle);
    }
    this.ui.updateNowPlaying(track, playing, progress.progress, progress.elapsed, progress.duration);
    this.ui.updateMini(track, playing);
    this.ui.setShuffle(this.music.shuffle);
    if (this.truck) this.truck.updateRadio(track, playing);
  }

  handleMusicChange() {
    this.refreshMusicUI(true);
  }

  toggleMusic() {
    if (!this.music) {
      this.ensureAudio();
      if (!this.music) return;
    }
    if (this.music.playing || this.music.filePlaying) this.music.pause();
    else this.music.resume();
    this.refreshMusicUI(true);
  }

  nextTrack() {
    if (!this.music) this.ensureAudio();
    this.music?.next();
    this.refreshMusicUI(true);
  }

  prevTrack() {
    if (!this.music) this.ensureAudio();
    this.music?.prev();
    this.refreshMusicUI(true);
  }

  toggleShuffle() {
    if (!this.music) this.ensureAudio();
    if (!this.music) return;
    this.music.shuffle = !this.music.shuffle;
    this.ui.setShuffle(this.music.shuffle);
    this.refreshMusicUI(true);
    this.ui.toast(this.music.shuffle ? 'SHUFFLE ON' : 'SHUFFLE OFF', 1400);
  }

  selectTrack(index) {
    if (!this.music) {
      this.ensureAudio();
      if (!this.music) return;
    }
    this.music.select(index);
    this.refreshMusicUI(true);
  }

  addMusicFiles(files) {
    if (!this.music) this.ensureAudio();
    if (!this.music) return;
    const added = this.music.addFiles(files);
    if (added.length) {
      this.ui.toast(`${added.length} TAPE${added.length > 1 ? 'S' : ''} ADDED TO THE RADIO`, 2400);
      this.refreshMusicUI(true);
    }
  }

  setMasterVolume(value) {
    this.settings.master = value;
    if (this.audio) this.audio.setMasterVolume(value);
    this.ui.setMasterVolume(value);
  }

  setMusicVolume(value) {
    this.settings.music = value;
    if (this.audio) this.audio.setMusicVolume(value);
    this.ui.setMusicVolume(value);
  }

  setEngineVolume(value) {
    this.settings.engine = value;
    if (this.audio) this.audio.setEngineVolume(value);
    if (this.ui.el['set-engine']) this.ui.el['set-engine'].value = String(value);
  }

  setAmbientVolume(value) {
    this.settings.ambient = value;
    if (this.audio) this.audio.setAmbientVolume(value);
    if (this.ui.el['set-ambient']) this.ui.el['set-ambient'].value = String(value);
  }

  setTimeOfDay(value) {
    const hour = TIME_PRESETS[value];
    if (hour == null) return;
    this.settings.time = value;
    this.world.time = hour;
    this.world._setTime(hour);
    this.ui.toast(`LIGHT · ${String(value).toUpperCase()}`, 1600);
  }

  setWeather(value) {
    this.settings.weather = value;
    this.world.weatherMode = value;
    if (value === 'auto') {
      this.world.weatherTimer = 3;
      this.world.weather = 'clear';
    } else {
      this.world.weather = value;
    }
    this.ui.toast(`WEATHER · ${value.toUpperCase()}`, 1600);
  }

  setQuality(value) {
    const q = QUALITY[value] || QUALITY.high;
    this.settings.quality = value;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio * q.pixel, 2.0));
    this.renderer.shadowMap.enabled = q.shadows;
    this.world.sun.castShadow = q.shadows;
    if (q.shadows) {
      if (this.world.sun.shadow.map) {
        this.world.sun.shadow.map.dispose();
        this.world.sun.shadow.map = null;
      }
      this.world.sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
    }
    this.bloomPass.enabled = q.bloom;
    this.resize();
    this.ui.toast(`GRAPHICS · ${value.toUpperCase()}`, 1500);
  }

  setCameraShake(value) {
    this.settings.shake = value;
    this.truck.cameraShake = value;
  }

  // ------------------------------------------------------------ camera / HUD

  setMenuCamera(instant = false) {
    if (!this.truck) return;
    const p = this.truck.position;
    const angle = -2.52 + Math.sin(this.elapsed * 0.035) * 0.1;
    const radius = 10.4;
    const desired = new THREE.Vector3(
      p.x + Math.cos(angle) * radius,
      p.y + 3.35 + Math.sin(this.elapsed * 0.12) * 0.12,
      p.z + Math.sin(angle) * radius
    );
    this.cameraLook.copy(p).add(new THREE.Vector3(0.1, 1.2, 2.0));
    if (instant || !this.cameraInitialized) {
      this.camera.position.copy(desired);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(this.cameraLook);
      this.cameraInitialized = true;
    } else {
      this.camera.position.lerp(desired, 0.035);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(this.cameraLook);
    }
    this.camera.fov = lerp(this.camera.fov, 52, 0.06);
    this.camera.updateProjectionMatrix();
  }

  updateHUD(dt, force = false) {
    this.hudTimer -= dt;
    if (!force && this.hudTimer > 0) return;
    this.hudTimer = 0.09;

    const next = this.getNextDestination();
    let destination = 'THE OPEN ROAD';
    let routeNumber = 'EDEN · JOURNEY COMPLETE';
    let distance = '—';
    let note = 'Wherever the next mile goes';
    let legIndex = 3;
    let completedLegs = 4;
    let compass = 0;

    if (next) {
      destination = next.name;
      routeNumber = `MILE ${String(next.index).padStart(2, '0')} / 04`;
      distance = formatDistance(Math.max(0, next.z - this.truck.position.z));
      note = ZONE_NOTES[next.id] || next.kicker;
      legIndex = Math.max(0, next.index - 1);
      completedLegs = Math.max(0, next.index - 1);
      const dx = this.world.roadX(next.z) - this.truck.position.x;
      const dz = next.z - this.truck.position.z;
      const targetYaw = Math.atan2(dx, dz);
      let rel = targetYaw - this.truck.yaw;
      rel = Math.atan2(Math.sin(rel), Math.cos(rel));
      compass = (rel * 180) / Math.PI;
    }

    const speed = this.truck.getSpeedKmh();
    const track = this.music?.current || TRACKS[0];
    const playing = !!(this.music?.playing || this.music?.filePlaying);
    let prompt = null;
    if (this.state === 'driving' && this.truck.isStopped()) {
      prompt = { key: 'E', text: 'INSPECT MILO' };
    }
    if (this.state === 'driving' && speed > 2 && !prompt) {
      prompt = null;
    }

    const temp = Math.round(18 - this.world.night * 6 - Math.max(0, this.truck.position.y - 25) * 0.05);
    this.ui.setHUD({
      destination,
      routeNumber,
      distance,
      note,
      legIndex,
      completedLegs,
      clock: this.world.time,
      weather: this.world.weather,
      temperature: `${temp}°`,
      miles: this.truck.position.z / 1609.34,
      compass,
      speed,
      gear: this.truck.getGear(),
      surface: this.truck.surface,
      track,
      playing,
      prompt,
      paused: !playing,
    });

    if (this.state !== 'menu') {
      this.ui.setMenuClock(this.world.time);
    }

    const rain = this.world.weather === 'rain';
    if (rain !== this._lastRain) {
      this._lastRain = rain;
      this.ui.setRain(rain);
    }
  }

  updateMusicUI(dt) {
    this.musicUITimer = (this.musicUITimer || 0) - dt;
    if (this.musicUITimer > 0) return;
    this.musicUITimer = 0.22;
    if (!this.music) return;
    const track = this.music.current;
    if (!track) return;
    const p = this.music.getProgress();
    const playing = this.music.playing || this.music.filePlaying;
    this.ui.updateNowPlaying(track, playing, p.progress, p.elapsed, p.duration);
    if (this.truck) this.truck.updateRadio(track, playing);
  }

  formatClockShort(hours) {
    const h = ((hours % 24) + 24) % 24;
    const hh = Math.floor(h);
    const mm = Math.floor((h - hh) * 60);
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  updateWorld(dt, camera) {
    this.worldTime += dt;
    this.world.update(dt, this.worldTime, camera);
    if (this.audio) {
      this.audio.update(dt, { weather: this.world.weather, night: this.world.night });
    }
    this.updateMusicUI(dt);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.ready) {
      if (this.renderer && this.scene && this.camera) this.renderer.render(this.scene, this.camera);
      return;
    }
    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;

    const state = this.state;
    let worldActive = false;
    let truckActive = false;
    let allowDrive = false;

    if (state === 'menu') {
      worldActive = true;
      truckActive = true;
      this.updateWorld(dt, this.camera);
      this.truck.engineOn = false;
      this.truck.update(dt, this.zeroInput, this.elapsed, false);
      this.setMenuCamera(false);
      this.truck.engineOn = false;
      if (this.menuTimer <= 0) {
        this.menuTimer = 0.8;
        this.ui.setMenuClock(this.world.time);
      }
      this.menuTimer -= dt;
    } else if (state === 'intro') {
      worldActive = true;
      truckActive = true;
      this.introTime += dt;
      this.updateWorld(dt, this.camera);
      this.truck.update(dt, this.zeroInput, this.elapsed, false);
      this.truck.updateCamera(this.camera, dt);
      this.camera.fov = damp(this.camera.fov, 68, 7, dt);
      this.camera.updateProjectionMatrix();
      this.updateHUD(dt);
      this.updateZone(false);
    } else if (state === 'driving') {
      worldActive = true;
      truckActive = true;
      allowDrive = true;
      this.updateWorld(dt, this.camera);
      this.truck.update(dt, this.input, this.elapsed, true);
      this.truck.updateCamera(this.camera, dt, null, true);
      this.camera.fov = damp(this.camera.fov, this.truck.cameraMode === 'chase' ? 63 : 68, 4, dt);
      this.camera.updateProjectionMatrix();
      this.updateJourney();
      this.updateZone(false);
      this.updateHUD(dt);
    } else if (state === 'radio') {
      worldActive = true;
      truckActive = true;
      this.updateWorld(dt, this.camera);
      this.truck.update(dt, this.zeroInput, this.elapsed, false);
      if (this.radioReturnState === 'driving') this.truck.updateCamera(this.camera, dt, null, true);
      this.updateHUD(dt);
    } else if (state === 'arrival') {
      worldActive = true;
      truckActive = true;
      this.updateWorld(dt, this.camera);
      this.truck.update(dt, this.zeroInput, this.elapsed, false);
      this.updateHUD(dt);
    } else if (state === 'paused' || state === 'settings' || state === 'milo' || state === 'quit') {
      worldActive = false;
      truckActive = false;
      if (this.audio) {
        this.audio.update(dt * 0.0, { weather: this.world.weather, night: this.world.night });
      }
      this.updateHUD(dt, true);
    }

    if (state === 'menu' || state === 'intro' || state === 'driving' || state === 'radio' || state === 'arrival') {
      this.ui.setRain(this.world.weather === 'rain');
    }

    this.bloomPass.enabled = QUALITY[this.settings.quality]?.bloom !== false;
    this.composer.render();
  }

  teleportTo(z) {
    if (!this.truck) return;
    this.truck.position.set(this.world.roadX(z), this.world.roadY(z), z);
    this.truck.yaw = this.world.roadHeading(z);
    this.truck.speed = 0;
    this.truck.root.position.copy(this.truck.position);
    this.truck.root.rotation.y = this.truck.yaw;
    this.truck._initCamera = false;
    this.worldTime += 0.1;
  }

  debugArrive() {
    const next = this.getNextDestination();
    if (next) this.teleportTo(next.z - 5);
  }
}

new Game();
