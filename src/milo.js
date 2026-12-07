import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canvas2D, clamp } from './utils.js';

export class MiloModel {
  constructor({ scale = 1, onBeep = null } = {}) {
    this.root = new THREE.Group();
    this.root.scale.setScalar(scale);
    this.onBeep = onBeep;
    this.mode = 0;
    this.modeTimer = 0;
    this.time = 0;
    this.blink = 0;
    this.blinkTimer = 2.8;
    this.yaw = 0;
    this.pitch = 0;
    this.pressed = [0, 0, 0];
    this.screenCanvas = canvas2D(128, 88);
    this.screenCtx = this.screenCanvas.getContext('2d');
    this.screenCtx.imageSmoothingEnabled = false;
    this.screenTexture = new THREE.CanvasTexture(this.screenCanvas);
    this.screenTexture.colorSpace = THREE.SRGBColorSpace;
    this.screenTexture.magFilter = THREE.NearestFilter;
    this.screenTexture.minFilter = THREE.NearestFilter;
    this.screenTexture.generateMipmaps = false;
    this.build();
    this.drawScreen();
  }

  build() {
    const shell = new THREE.MeshStandardMaterial({
      color: 0xc9bfa5,
      roughness: 0.82,
      metalness: 0.02,
    });
    const shellBack = new THREE.MeshStandardMaterial({
      color: 0x4f6b60,
      roughness: 0.88,
      metalness: 0.02,
    });
    const shellShade = new THREE.MeshStandardMaterial({
      color: 0x9b937c,
      roughness: 0.92,
    });
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x1a201e,
      roughness: 0.64,
      metalness: 0.05,
    });
    const buttonMat = new THREE.MeshStandardMaterial({
      color: 0x865e45,
      roughness: 0.82,
      metalness: 0.06,
    });
    const buttonLight = new THREE.MeshStandardMaterial({
      color: 0xb78250,
      emissive: 0x4d2108,
      emissiveIntensity: 0.25,
      roughness: 0.72,
    });
    const stickerRed = new THREE.MeshStandardMaterial({
      color: 0xa34f3c,
      roughness: 0.86,
    });
    const stickerGold = new THREE.MeshStandardMaterial({
      color: 0xc4a85d,
      roughness: 0.86,
    });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2b2e29, roughness: 0.8 });

    const body = new THREE.Mesh(new RoundedBoxGeometry(0.94, 0.68, 0.3, 4, 0.07), shell);
    body.castShadow = true;
    body.receiveShadow = true;
    this.root.add(body);

    const back = new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.71, 0.25, 4, 0.065), shellBack);
    back.position.z = -0.055;
    back.castShadow = true;
    this.root.add(back);

    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.022, 0.315), shellShade);
    seam.position.set(0, 0.17, 0);
    this.root.add(seam);

    const bezel = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.46, 0.05, 3, 0.035), bezelMat);
    bezel.position.set(0.045, 0.06, 0.165);
    this.root.add(bezel);

    const screenMat = new THREE.MeshBasicMaterial({
      map: this.screenTexture,
      toneMapped: false,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.38), screenMat);
    screen.position.set(0.045, 0.06, 0.193);
    this.root.add(screen);
    this.screen = screen;

    // Deep scratch across the glass.
    const crackMat = new THREE.MeshBasicMaterial({
      color: 0x0b100e,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const crack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.006, 0.0015), crackMat);
    crack.position.set(0.06, 0.08, 0.196);
    crack.rotation.z = 0.26;
    this.root.add(crack);
    const crack2 = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.004, 0.0015), crackMat);
    crack2.position.set(-0.04, 0.004, 0.197);
    crack2.rotation.z = -0.68;
    this.root.add(crack2);

    // Three chunky old buttons.
    this.buttonMeshes = [];
    for (let i = 0; i < 3; i++) {
      const holder = new THREE.Group();
      holder.position.set(-0.24 + i * 0.15, -0.235, 0.174);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.053, 0.042, 14), buttonMat);
      b.rotation.x = Math.PI / 2;
      b.castShadow = true;
      holder.add(b);
      const top = new THREE.Mesh(new THREE.CircleGeometry(0.03, 14), i === 1 ? buttonLight : buttonMat);
      top.position.z = 0.024;
      holder.add(top);
      this.root.add(holder);
      this.buttonMeshes.push({ holder, button: b, top });
    }

    // Speaker grille.
    for (let i = 0; i < 5; i++) {
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.009, 7), dark);
      hole.rotation.x = Math.PI / 2;
      hole.position.set(0.36, 0.16 - i * 0.036, 0.166);
      this.root.add(hole);
    }

    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.095), stickerRed);
    sticker.position.set(-0.34, 0.205, 0.166);
    sticker.rotation.z = -0.14;
    this.root.add(sticker);
    const stickerB = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.15), stickerGold);
    stickerB.position.set(0.43, -0.105, 0.158);
    stickerB.rotation.z = 0.34;
    this.root.add(stickerB);

    // Dings and worn corners.
    const wearMat = new THREE.MeshBasicMaterial({ color: 0x675e4c });
    for (let i = 0; i < 8; i++) {
      const mark = new THREE.Mesh(
        new THREE.BoxGeometry(0.02 + Math.random() * 0.075, 0.004, 0.002),
        wearMat
      );
      mark.position.set(
        -0.46 + Math.random() * 0.24,
        -0.32 + Math.random() * 0.62,
        0.16 + Math.random() * 0.005
      );
      mark.rotation.z = Math.random() * Math.PI;
      this.root.add(mark);
    }

    const screwMat = new THREE.MeshStandardMaterial({ color: 0x504f47, roughness: 0.5, metalness: 0.6 });
    for (const [x, y] of [[-0.42, -0.28], [0.42, -0.28], [0.42, 0.27], [-0.42, 0.27]]) {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.008, 8), screwMat);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(x, y, 0.163);
      this.root.add(screw);
    }

    // A tiny wrist strap loop.
    const strap = new THREE.Mesh(
      new THREE.TorusGeometry(0.07, 0.016, 6, 16, Math.PI * 1.55),
      new THREE.MeshStandardMaterial({ color: 0x4c4334, roughness: 1 })
    );
    strap.position.set(0.43, 0.35, -0.02);
    strap.rotation.set(0.2, 0.2, -0.6);
    this.root.add(strap);
  }

  drawScreen() {
    const c = this.screenCtx;
    const w = 128;
    const h = 88;
    c.fillStyle = '#07110c';
    c.fillRect(0, 0, w, h);

    // Faint LCD pixel grid.
    c.fillStyle = 'rgba(77,138,100,.08)';
    for (let y = 0; y < h; y += 2) c.fillRect(0, y, w, 1);
    for (let x = 0; x < w; x += 3) c.fillRect(x, 0, 1, h);

    // Power indicator and battery.
    c.fillStyle = this.mode === 3 ? 'rgba(166,180,145,.28)' : 'rgba(155,223,155,.65)';
    c.fillRect(6, 7, 3, 3);
    c.fillRect(w - 22, 7, 12, 5);
    c.fillRect(w - 9, 8, 2, 3);
    c.fillRect(w - 21, 8, 8, 3);

    if (this.mode === 3) {
      // A little dreaming face, eyes closed.
      c.fillStyle = 'rgba(160,224,162,.72)';
      c.fillRect(42, 35, 11, 3);
      c.fillRect(75, 35, 11, 3);
      c.fillRect(54, 56, 20, 3);
      c.fillStyle = 'rgba(134,192,139,.5)';
      c.fillRect(61, 20, 6, 6);
      c.fillRect(58, 26, 12, 3);
      this.screenTexture.needsUpdate = true;
      return;
    }

    const active = this.modeTimer > 0 ? this.mode : 0;
    const bounce = active === 1 ? Math.abs(Math.sin(this.time * 7.5)) * 4 : Math.sin(this.time * 1.6) * 1.1;
    const baseY = 22 - bounce;
    const eyeBlink = this.blink > 0.45;
    const ink = 'rgba(157,232,169,.94)';
    const dim = 'rgba(110,187,130,.56)';

    // Pixel buddy: two ears, rounded body, little feet.
    c.fillStyle = dim;
    c.fillRect(38, baseY + 4, 6, 8);
    c.fillRect(76, baseY + 4, 6, 8);
    c.fillRect(44, baseY + 28, 32, 18);
    c.fillRect(40, baseY + 36, 40, 17);
    c.fillStyle = ink;
    c.fillRect(45, baseY + 13, 30, 25);
    c.fillRect(49, baseY + 8, 22, 33);
    c.fillRect(42, baseY + 22, 36, 12);
    c.fillRect(48, baseY + 45, 8, 4);
    c.fillRect(64, baseY + 45, 8, 4);

    // Eyes.
    if (eyeBlink) {
      c.fillRect(51, baseY + 22, 7, 3);
      c.fillRect(63, baseY + 22, 7, 3);
    } else {
      c.fillRect(51, baseY + 19, 6, 9);
      c.fillRect(64, baseY + 19, 6, 9);
    }

    // Mouth / mood.
    if (active === 1) {
      c.fillRect(53, baseY + 32, 4, 3);
      c.fillRect(57, baseY + 35, 6, 3);
      c.fillRect(63, baseY + 35, 4, 3);
      c.fillRect(67, baseY + 32, 4, 3);
      this.drawHearts(c);
    } else if (active === 2) {
      c.fillRect(51, baseY + 33, 18, 3);
      c.fillRect(54, baseY + 36, 12, 2);
    } else {
      c.fillRect(55, baseY + 32, 10, 3);
      c.fillRect(53, baseY + 35, 14, 2);
    }

    // Tiny antenna with a spark.
    c.fillStyle = dim;
    c.fillRect(72, 6, 2, 12);
    c.fillRect(70, 5, 6, 2);
    if (Math.floor(this.time * 2.5) % 2 === 0) {
      c.fillStyle = 'rgba(245,224,148,.85)';
      c.fillRect(69, 2, 3, 3);
    }

    // Ground line / animation frame.
    c.fillStyle = 'rgba(112,185,129,.34)';
    c.fillRect(24, 71, 80, 2);
    c.fillRect(18, 76, 18, 1);
    c.fillRect(88, 76, 20, 1);

    // A pixel heart in the corner after a button press.
    if (active === 1) {
      c.fillStyle = 'rgba(218,160,124,.75)';
      c.fillRect(103, 55, 4, 3);
      c.fillRect(109, 55, 4, 3);
      c.fillRect(101, 58, 14, 4);
      c.fillRect(103, 62, 10, 3);
      c.fillRect(106, 65, 4, 2);
    }

    this.screenTexture.needsUpdate = true;
  }

  drawHearts(c) {
    c.fillStyle = 'rgba(181,208,143,.6)';
    const t = Math.floor(this.time * 4) % 3;
    c.fillRect(15, 48 - t * 5, 4, 3);
    c.fillRect(20, 48 - t * 5, 4, 3);
    c.fillRect(13, 51 - t * 5, 13, 3);
    c.fillRect(16, 54 - t * 5, 7, 2);
  }

  press(index, playSound = true) {
    this.mode = index + 1;
    this.modeTimer = index === 2 ? 4.2 : 2.7;
    this.pressed[index] = 1;
    if (playSound && this.onBeep) this.onBeep(index);
    this.drawScreen();
  }

  update(dt, elapsed) {
    this.time += dt;
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      this.blinkTimer = 3 + Math.random() * 4;
      this.blink = 1;
    }
    if (this.blink > 0) this.blink -= dt * 6;
    if (this.modeTimer > 0) {
      this.modeTimer -= dt;
      if (this.modeTimer <= 0) this.mode = 0;
    }

    for (let i = 0; i < 3; i++) {
      const press = this.pressed[i];
      if (press > 0) {
        this.pressed[i] = Math.max(0, press - dt * 6);
      }
      const b = this.buttonMeshes[i]?.button;
      if (b) {
        b.scale.z = 1 - this.pressed[i] * 0.35;
        b.position.z = -this.pressed[i] * 0.008;
      }
    }

    if (Math.floor(this.time * 10) !== Math.floor((this.time - dt) * 10)) {
      this.drawScreen();
    }
  }

  setRotationFromDrag(dx, dy) {
    this.yaw = clamp(this.yaw + dx * 0.008, -1.6, 1.6);
    this.pitch = clamp(this.pitch + dy * 0.006, -1.1, 1.1);
    this.root.rotation.set(this.pitch, this.yaw, 0);
  }

  resetRotation() {
    this.yaw = 0;
    this.pitch = 0;
    this.root.rotation.set(0, 0, 0);
  }
}

// Compatibility manager used by the game: keeps MILO's state (battery, mood,
// open/closed) and renders the little model into the inspect overlay.
export class Milo {
  constructor({ audio = null, onState = null } = {}) {
    this.audio = audio;
    this.onState = onState;
    this.battery = 78;
    this.broken = false;
    this.open = false;
    this.time = 0;
    this.dragging = false;

    this.model = new MiloModel({
      scale: 1,
      onBeep: (index) => {
        const freqs = [660, 880, 520];
        this.audio?.beep?.(freqs[index] || 740, 0.09, 0.03, 'square');
      },
    });
    this.model.yaw = 0.12;
    this.model.root.rotation.y = 0.12;
    this.model.root.position.set(0, 0, 0);

    this.scene = new THREE.Scene();
    this.pivot = new THREE.Group();
    this.scene.add(this.pivot);
    this.pivot.add(this.model.root);

    const hemi = new THREE.HemisphereLight(0xd8e2d2, 0x2c241a, 1.6);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffe6bd, 2.6);
    key.position.set(-2.2, 3.2, 4.0);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x8fb7c8, 1.1);
    rim.position.set(3.0, 1.2, -2.0);
    this.scene.add(rim);
    const warm = new THREE.PointLight(0xffb86a, 8, 6, 2);
    warm.position.set(1.8, -0.6, 2.2);
    this.scene.add(warm);

    this.camera = new THREE.PerspectiveCamera(33, 1, 0.01, 20);
    this.camera.position.set(0, 0.03, 2.15);
    this.camera.lookAt(0, -0.02, 0);

    this.wrap = document.getElementById('milo-canvas-wrap');
    this.renderer = null;
    window.addEventListener('resize', () => this.resize());
  }

  ensureRenderer() {
    if (this.renderer || !this.wrap) return;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    this.wrap.appendChild(renderer.domElement);
    this.renderer = renderer;
    this.resize();
  }

  resize() {
    if (!this.wrap) return;
    const w = Math.max(1, this.wrap.clientWidth);
    const h = Math.max(1, this.wrap.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.renderer) this.renderer.setSize(w, h, false);
  }

  statusText() {
    if (this.broken) return 'BATTERY DEAD · THE SCREEN IS DARK';
    return `BATTERY ${Math.max(0, Math.round(this.battery))}%`;
  }

  setOpen(open) {
    const changed = this.open !== open;
    this.open = !!open;
    if (open) {
      this.ensureRenderer();
      this.resize();
      this.model.resetRotation();
      this.model.yaw = 0.12;
      this.model.root.rotation.y = 0.12;
    }
    if (changed && this.onState) this.onState(this.open, this, null);
  }

  drag(dx, dy) {
    this.model.setRotationFromDrag(dx, dy);
  }

  press(button) {
    if (this.broken) return;
    const index = Math.max(0, Math.min(2, (button || 1) - 1));
    this.model.press(index);
    this.battery = Math.max(0, this.battery - 0.12);
    if (this.battery <= 0) {
      this.broken = true;
      this.model.mode = 3;
      this.model.drawScreen();
      this.onState?.(this.open, this, 'MILO\'s screen dims. The battery is gone.');
    }
  }

  newDay() {
    this.battery = Math.max(0, this.battery - 1.8);
    this.model.press(2, false);
    this.model.mode = 3;
    this.model.drawScreen();
    if (this.battery <= 0) this.broken = true;
  }

  drawFace() {
    this.model.drawScreen();
  }

  update(dt, elapsed = 0) {
    this.time = elapsed;
    this.model.update(dt, elapsed);
    // Low battery: the little screen stutters and dims.
    if (this.battery <= 22 && !this.broken) {
      const flicker = 0.72 + Math.sin(elapsed * 21.7) * 0.12 + (Math.random() < 0.02 ? -0.35 : 0);
      this.model.screen.material.transparent = true;
      this.model.screen.material.opacity = Math.max(0.25, flicker);
    } else {
      this.model.screen.material.transparent = false;
      this.model.screen.material.opacity = 1;
    }
    // Every so often it changes expression on its own, like a toy with a tired brain.
    this.autoMood = (this.autoMood || 0) - dt;
    if (this.autoMood <= 0 && !this.broken) {
      this.autoMood = 14 + Math.random() * 20;
      if (this.open && Math.random() < 0.55) this.model.press(Math.floor(Math.random() * 3), false);
    }
    if (this.open) {
      this.ensureRenderer();
      if (!this.renderer) return;
      const w = this.wrap ? Math.max(1, this.wrap.clientWidth) : 1;
      const h = this.wrap ? Math.max(1, this.wrap.clientHeight) : 1;
      const size = this.renderer.getSize(new THREE.Vector2());
      if (Math.abs(size.x - w) > 1 || Math.abs(size.y - h) > 1) this.resize();
      this.renderer.render(this.scene, this.camera);
    }
  }
}
