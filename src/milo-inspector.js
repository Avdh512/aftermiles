import * as THREE from 'three';
import { MiloModel } from './milo.js';

export class MiloInspector {
  constructor(container, audio) {
    this.container = container;
    this.audio = audio;
    this.root = new THREE.Group();
    this.yaw = 0;
    this.pitch = 0;
    this.targetYaw = 0;
    this.targetPitch = 0;
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.open = false;
    this.frame = 0;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.domElement.style.cursor = 'grab';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.01, 30);
    this.camera.position.set(0.9, 0.42, 2.5);
    this.camera.lookAt(0, 0.05, 0);

    this.scene.add(new THREE.HemisphereLight(0xf0e3ca, 0x151b15, 1.3));
    const key = new THREE.SpotLight(0xffe0b2, 6.8, 10, 0.8, 0.6, 1.6);
    key.position.set(2.4, 3.0, 3.2);
    key.target.position.set(0, 0.1, 0);
    this.scene.add(key, key.target);
    const rim = new THREE.DirectionalLight(0x9db6ad, 2.4);
    rim.position.set(-3, 1.4, -2.2);
    this.scene.add(rim);
    const fill = new THREE.PointLight(0xcf9f68, 2.0, 5, 2);
    fill.position.set(-2.1, 0.6, 1.8);
    this.scene.add(fill);

    this.model = new MiloModel({
      scale: 1.32,
      onBeep: (index) => this.beep(index),
    });
    this.model.root.position.y = 0.03;
    this.root.add(this.model.root);
    this.scene.add(this.root);

    // A soft pedestal, suggesting it is resting in a palm / on a cloth.
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.76, 0.04, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e241d, roughness: 0.9, metalness: 0.08 })
    );
    pedestal.position.y = -0.38;
    pedestal.receiveShadow = true;
    this.scene.add(pedestal);

    // Floating dust.
    const positions = [];
    for (let i = 0; i < 60; i++) {
      positions.push((Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 2.1, (Math.random() - 0.5) * 1.8 - 0.4);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    this.dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xe0bd88,
        size: 0.015,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      })
    );
    this.scene.add(this.dust);

    this._bind();
    this.resize();
    this._loop = this._loop.bind(this);
  }

  _bind() {
    const canvas = this.renderer.domElement;
    canvas.addEventListener('pointerdown', (event) => {
      this.dragging = true;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener('pointermove', (event) => {
      if (!this.dragging) return;
      const dx = event.clientX - this.lastX;
      const dy = event.clientY - this.lastY;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.targetYaw += dx * 0.008;
      this.targetPitch = THREE.MathUtils.clamp(this.targetPitch + dy * 0.006, -0.9, 0.9);
    });
    canvas.addEventListener('pointerup', (event) => {
      this.dragging = false;
      canvas.style.cursor = 'grab';
      canvas.releasePointerCapture?.(event.pointerId);
    });
    canvas.addEventListener('pointerleave', () => {
      this.dragging = false;
      canvas.style.cursor = 'grab';
    });
    window.addEventListener('resize', () => {
      if (this.open) this.resize();
    });
  }

  beep(index) {
    if (!this.audio?.ctx) return;
    if (index === 0) {
      this.audio.beep(580, 0.12, 0.035, 'square');
      setTimeout(() => this.audio.beep(780, 0.16, 0.028, 'square'), 120);
    } else if (index === 1) {
      this.audio.beep(960, 0.1, 0.032, 'triangle');
      setTimeout(() => this.audio.beep(1130, 0.2, 0.026, 'triangle'), 110);
    } else {
      this.audio.beep(320, 0.24, 0.032, 'sine');
    }
  }

  press(index) {
    this.model.press(index);
    this.targetPitch = 0.05;
    this.targetYaw += (index - 1) * 0.18;
  }

  reset() {
    this.targetYaw = 0;
    this.targetPitch = 0;
    this.model.resetRotation();
  }

  resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  start() {
    if (this.open) return;
    this.open = true;
    this.resize();
    this.last = performance.now();
    this.model.press(1);
    this._loop();
  }

  stop() {
    this.open = false;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  _loop(now = performance.now()) {
    if (!this.open) return;
    this.frame = requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    const t = now * 0.001;

    this.yaw = THREE.MathUtils.damp(this.yaw, this.targetYaw, 7, dt);
    this.pitch = THREE.MathUtils.damp(this.pitch, this.targetPitch, 7, dt);
    this.model.root.rotation.y = this.yaw;
    this.model.root.rotation.x = this.pitch;
    this.root.position.y = Math.sin(t * 0.7) * 0.015;
    this.model.update(dt, t);

    const pos = this.dust.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) + dt * 0.018;
      if (y > 1.1) y = -1.1;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    this.dust.rotation.y = t * 0.02;

    this.renderer.render(this.scene, this.camera);
  }
}
