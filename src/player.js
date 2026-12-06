import * as THREE from 'three';
import { clamp, damp, lerp } from './utils.js';

export class Player {
  constructor(camera, world, audio, options = {}) {
    this.camera = camera;
    this.world = world;
    this.audio = audio;
    this.position = new THREE.Vector3(world.spawn.x, 0, world.spawn.z);
    this.yaw = world.spawn.yaw;
    this.pitch = 0;
    this.mode = 'walk';
    this.enabled = false;
    this.headBob = true;
    this.sensitivity = 1;
    this.eyeHeight = 1.65;
    this.crouchEye = 1.02;
    this.radius = 0.34;
    this.bobPhase = 0;
    this.bobAmount = 0;
    this.jumpOffset = 0;
    this.jumpVelocity = 0;
    this.grounded = true;
    this.stepTimer = 0;
    this.currentPrompt = '';
    this.currentTarget = null;
    this.nearestTarget = null;
    this.interactables = [];
    this.onPrompt = options.onPrompt || (() => {});
    this.onModeChange = options.onModeChange || (() => {});
    this.onToast = options.onToast || (() => {});
    this.vehicle = null;
    this.vehicleLookYaw = 0;
    this.vehicleLookPitch = 0;
    this.cameraMode = 'first';
    this._camDesired = new THREE.Vector3();
    this._camTarget = new THREE.Vector3();
    this._camDir = new THREE.Vector3();
    this.buildFlashlight();
    this.buildBody();
  }

  buildBody() {
    const g = new THREE.Group();
    g.name = 'PlayerBody';
    const coat = new THREE.MeshStandardMaterial({ color: 0xd8d5ca, roughness: 0.78 });
    const coatDark = new THREE.MeshStandardMaterial({ color: 0x242522, roughness: 0.86 });
    const trousers = new THREE.MeshStandardMaterial({ color: 0x2b2b29, roughness: 0.95 });
    const skin = new THREE.MeshStandardMaterial({ color: 0x9c7a5e, roughness: 0.85 });
    const pack = new THREE.MeshStandardMaterial({ color: 0x3b3933, roughness: 0.95 });
    const boot = new THREE.MeshStandardMaterial({ color: 0xd7d4cc, roughness: 0.72 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1f1b18, roughness: 0.9 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.27), coat);
    torso.position.y = 1.12; g.add(torso);
    const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.5, 0.015), coatDark);
    zipper.position.set(0, 1.12, -0.137); g.add(zipper);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.18), coatDark);
    collar.position.set(0, 1.44, 0); g.add(collar);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.28), coatDark);
    chest.position.set(0, 1.33, 0); chest.visible = false; g.add(chest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 12, 10), skin);
    head.position.y = 1.63; g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), hairMat);
    hair.position.set(0, 1.66, 0.01); hair.scale.set(1, 0.72, 1); g.add(hair);
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.18), pack);
    backpack.position.set(0, 1.18, 0.2); g.add(backpack);

    const limb = (x, y, z, w, h, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * 0.9), mat);
      m.position.set(x, y, z);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m); return m;
    };
    const armL = limb(-0.3, 1.13, 0, 0.12, 0.56, coat);
    const armR = limb(0.3, 1.13, 0, 0.12, 0.56, coat);
    const legL = limb(-0.12, 0.52, 0, 0.15, 0.72, trousers);
    const legR = limb(0.12, 0.52, 0, 0.15, 0.72, trousers);
    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.12, 0.26), boot);
    bootL.position.set(-0.12, 0.14, -0.03); g.add(bootL);
    const bootR = bootL.clone(); bootR.position.x = 0.12; g.add(bootR);

    g.traverse((n) => { if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; } });
    g.visible = false;
    (this.camera.parent || this.camera).add(g);
    this.bodyGroup = g;
    this.bodyParts = { armL, armR, legL, legR, head, torso };
    this.bodyPhase = 0;
    this._lastBodyPos = this.position.clone();
  }

  updateBody(dt, visible) {
    const g = this.bodyGroup;
    if (!g) return;
    g.visible = !!visible;
    if (!visible) { this._lastBodyPos.copy(this.position); return; }
    g.position.set(this.position.x, this.position.y, this.position.z);
    g.rotation.y = this.yaw;
    const dx = this.position.x - this._lastBodyPos.x;
    const dz = this.position.z - this._lastBodyPos.z;
    const speed = dt > 0 ? Math.hypot(dx, dz) / dt : 0;
    this._lastBodyPos.copy(this.position);
    this.bodyPhase += speed * dt * 5.2;
    const swing = Math.min(0.75, speed * 0.13);
    const s = Math.sin(this.bodyPhase);
    this.bodyParts.legL.rotation.x = s * swing;
    this.bodyParts.legR.rotation.x = -s * swing;
    this.bodyParts.armL.rotation.x = -s * swing * 0.8;
    this.bodyParts.armR.rotation.x = s * swing * 0.8;
    this.bodyParts.head.rotation.y = Math.sin(this.bodyPhase * 0.25) * 0.08;
  }

  buildFlashlight() {
    this.flashlight = new THREE.SpotLight(0xffe0b0, 0, 28, Math.PI / 6, 0.45, 1.4);
    this.flashlight.position.set(0.08, -0.05, 0.1);
    this.flashlight.target.position.set(0, -0.05, 10);
    this.camera.add(this.flashlight);
    this.camera.add(this.flashlight.target);
    this.flashlightOn = false;
  }

  setInteractables(list) {
    this.interactables = list;
  }

  setEnabled(v) {
    this.enabled = v;
    if (!v) {
      this.currentPrompt = '';
      this.currentTarget = null;
      this.onPrompt('', null);
    }
  }

  setMode(mode) {
    this.mode = mode;
    this.onModeChange(mode);
  }

  toggleCamera() {
    this.cameraMode = this.cameraMode === 'first' ? 'third' : 'first';
    return this.cameraMode;
  }

  teleport(x, z, yaw = this.yaw) {
    this.position.set(x, 0, z);
    this.yaw = yaw;
    this.pitch = 0;
    this.jumpOffset = 0;
    this.jumpVelocity = 0;
    this.currentTarget = null;
    this.currentPrompt = '';
    this.updateCamera(0, true);
  }

  handleMouse(dx, dy) {
    if (!this.enabled) return;
    const s = 0.0021 * this.sensitivity;
    if (this.mode === 'vehicle') {
      this.vehicleLookYaw = clamp(this.vehicleLookYaw - dx * s, -1.35, 1.35);
      this.vehicleLookPitch = clamp(this.vehicleLookPitch - dy * s, -0.8, 0.55);
    } else if (this.mode === 'walk') {
      this.yaw -= dx * s;
      this.pitch = clamp(this.pitch - dy * s, -1.35, 1.35);
    }
  }

  toggleFlashlight() {
    this.flashlightOn = !this.flashlightOn;
    this.flashlight.intensity = this.flashlightOn ? 6 : 0;
    this.onToast(this.flashlightOn ? 'Torch on.' : 'Torch off.');
  }

  enterVehicle(vehicle) {
    this.vehicle = vehicle;
    vehicle.enter();
    this.setMode('vehicle');
    this.vehicleLookYaw = 0;
    this.vehicleLookPitch = 0;
    this.flashlight.intensity = 0;
    this.flashlightOn = false;
    this.onPrompt('E — EXIT VEHICLE    R — START ENGINE    L — LIGHTS', null);
  }

  exitVehicle() {
    if (!this.vehicle) return;
    const truckYaw = this.vehicle.group.rotation.y;
    const exit = this.vehicle.exit();
    const y = this.world.heightAt(exit.x, exit.z);
    this.position.set(exit.x, y, exit.z);
    this.vehicle = null;
    this.setMode('walk');
    this.yaw = truckYaw + Math.PI;
    this.onPrompt('', null);
  }

  update(dt, input, night) {
    if (!this.enabled) {
      this.updateCamera(dt, false);
      return;
    }
    if (this.mode === 'vehicle' && this.vehicle) {
      if (input.forward || input.back || input.left || input.right) {
        // vehicle handles motion
      }
      this.updateCamera(dt, false);
      return;
    }
    if (this.mode !== 'walk') return;

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    let move = new THREE.Vector3();
    if (input.forward) move.add(forward);
    if (input.back) move.addScaledVector(forward, -1);
    if (input.right) move.add(right);
    if (input.left) move.addScaledVector(right, -1);
    if (move.lengthSq() > 1) move.normalize();

    const crouch = !!input.crouch;
    const sprint = !!input.sprint && !crouch;
    const speed = crouch ? 1.55 : (sprint ? 5.8 : 3.25);
    const step = speed * dt;
    if (move.lengthSq() > 0.001) {
      const nx = this.position.x + move.x * step;
      const nz = this.position.z + move.z * step;
      if (!this.world.isBlocked(nx, this.position.z, this.radius)) this.position.x = nx;
      if (!this.world.isBlocked(this.position.x, nz, this.radius)) this.position.z = nz;
      this.bobPhase += dt * (sprint ? 11 : 8);
      this.bobAmount = damp(this.bobAmount, this.headBob ? (crouch ? 0.008 : 0.025) : 0, 7, dt);
      this.stepTimer += dt;
      const interval = sprint ? 0.36 : crouch ? 0.72 : 0.52;
      if (this.stepTimer >= interval) {
        this.stepTimer = 0;
        const surface = this.surfaceAt(this.position.x, this.position.z);
        this.audio.footstep(surface, sprint ? 0.9 : 0.62);
      }
    } else {
      this.bobAmount = damp(this.bobAmount, 0, 7, dt);
      this.stepTimer = 0;
    }

    // crouch / jump
    if (input.jump && this.grounded) {
      this.jumpVelocity = 4.1;
      this.grounded = false;
    }
    if (!this.grounded) {
      this.jumpVelocity -= 12 * dt;
      this.jumpOffset += this.jumpVelocity * dt;
      if (this.jumpOffset <= 0) {
        this.jumpOffset = 0; this.jumpVelocity = 0; this.grounded = true;
        this.audio.footstep(this.surfaceAt(this.position.x, this.position.z), 1);
      }
    }

    this.position.x = clamp(this.position.x, -170, 170);
    this.position.z = clamp(this.position.z, -40, 330);
    this.updateCamera(dt, false);
    this.updatePrompt();
  }

  surfaceAt(x, z) {
    if (Math.abs(x) < 3.7) return 'asphalt';
    if (Math.abs(x) < 6.2) return 'gravel';
    if ((x > 10 && x < 16 && z > 68 && z < 100) || (x < -9 && x > -17 && z > 84 && z < 110)) return 'wood';
    return 'grass';
  }

  updateCamera(dt, force) {
    this.updateBody(dt, this.cameraMode === 'third' && this.mode === 'walk');
    const eye = this.eyeHeight + this.jumpOffset - (this.headBob ? 0 : 0);
    const bobY = Math.sin(this.bobPhase * 2) * this.bobAmount;
    const bobX = Math.cos(this.bobPhase) * this.bobAmount * 0.45;
    if (this.mode === 'vehicle' && this.vehicle) {
      if (this.cameraMode === 'third') {
        const truck = this.vehicle.group;
        const yaw = truck.rotation.y + this.vehicleLookYaw;
        this._camDir.set(Math.sin(yaw), 0, Math.cos(yaw));
        const baseY = truck.position.y;
        this._camDesired.set(
          truck.position.x - this._camDir.x * 8.2,
          baseY + 3.5,
          truck.position.z - this._camDir.z * 8.2
        );
        const ground = this.world.heightAt(this._camDesired.x, this._camDesired.z) + 0.7;
        this._camDesired.y = Math.max(this._camDesired.y, ground);
        if (force) this.camera.position.copy(this._camDesired);
        else this.camera.position.lerp(this._camDesired, 1 - Math.exp(-6 * dt));
        this._camTarget.set(
          truck.position.x + this._camDir.x * 7.0,
          baseY + 1.25 + Math.sin(this.vehicleLookPitch) * 2.2,
          truck.position.z + this._camDir.z * 7.0
        );
        this.camera.lookAt(this._camTarget);
        this.position.set(truck.position.x, truck.position.y, truck.position.z);
        return;
      }
      const seat = this.vehicle.seatWorld;
      this.camera.position.copy(seat);
      this.position.set(this.vehicle.group.position.x, this.vehicle.group.position.y, this.vehicle.group.position.z);
      this.camera.position.y += Math.sin(this.bobPhase) * 0.003;
      const yaw = this.vehicle.group.rotation.y + Math.PI + this.vehicleLookYaw;
      this.camera.rotation.set(this.vehicleLookPitch, yaw, 0, 'YXZ');
    } else if (this.cameraMode === 'third') {
      const y = this.world.heightAt(this.position.x, this.position.z);
      this.position.y = y;
      this._camDir.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const rightX = Math.cos(this.yaw), rightZ = -Math.sin(this.yaw);
      this._camDesired.set(
        this.position.x - this._camDir.x * 6.0 + rightX * 0.7,
        y + 2.6,
        this.position.z - this._camDir.z * 6.0 + rightZ * 0.7
      );
      const ground = this.world.heightAt(this._camDesired.x, this._camDesired.z) + 0.55;
      this._camDesired.y = Math.max(this._camDesired.y, ground);
      if (force) this.camera.position.copy(this._camDesired);
      else this.camera.position.lerp(this._camDesired, 1 - Math.exp(-10 * dt));
      this._camTarget.set(
        this.position.x + this._camDir.x * 3.8 + rightX * 0.25,
        y + 1.45 + Math.sin(this.pitch) * 2.4,
        this.position.z + this._camDir.z * 3.8 + rightZ * 0.25
      );
      this.camera.lookAt(this._camTarget);
    } else {
      const y = this.world.heightAt(this.position.x, this.position.z);
      this.position.y = y;
      this.camera.position.set(this.position.x + bobX, y + eye + bobY, this.position.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }
  }

  updatePrompt() {
    if (this.mode === 'vehicle') return;
    const targets = this.findTargets();
    const hit = targets.rayTarget || targets.nearTarget;
    this.currentTarget = hit;
    const prompt = hit ? hit.prompt : '';
    if (prompt !== this.currentPrompt) {
      this.currentPrompt = prompt;
      this.onPrompt(prompt, hit);
    }
  }

  findTargets() {
    if (!this.interactables.length) return {};
    this.raycaster = this.raycaster || new THREE.Raycaster();
    this.raycaster.setFromCamera({ x: 0, y: 0 }, this.camera);
    this.raycaster.far = 3.7;
    const objects = this.interactables.map((i) => i.object).filter(Boolean);
    const hits = this.raycaster.intersectObjects(objects, true);
    let rayTarget = null;
    for (const hit of hits) {
      let o = hit.object;
      while (o) {
        if (o.userData && o.userData.interactable) {
          const entry = o.userData.interactable;
          if (!entry.object || !entry.object.visible) break;
          if (hit.distance <= (entry.range || 3.2)) { rayTarget = entry; break; }
        }
        o = o.parent;
      }
      if (rayTarget) break;
    }
    if (rayTarget) return { rayTarget, nearTarget: null };

    // forgiving fallback: nearest interactable in front of the player
    let nearTarget = null;
    let best = 3.0;
    const origin = this.camera.position;
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    for (const entry of this.interactables) {
      if (!entry.object || !entry.object.visible) continue;
      const p = new THREE.Vector3();
      entry.object.getWorldPosition(p);
      const d = p.distanceTo(origin);
      if (d > Math.min(2.9, entry.range || 3.2)) continue;
      const to = p.clone().sub(origin).normalize();
      if (to.dot(fwd) < 0.2) continue;
      if (d < best) { best = d; nearTarget = entry; }
    }
    return { rayTarget: null, nearTarget };
  }

  interact() {
    if (this.mode === 'vehicle') return false;
    const fresh = this.findTargets();
    const current = this.currentTarget;
    const currentValid = current && (!current.pickup || !current.pickup.taken);
    const target = currentValid ? current : (fresh.rayTarget || fresh.nearTarget);
    if (target && target.action) {
      target.action(target);
      this.currentTarget = null;
      return true;
    }
    this.onToast('Nothing to interact with here. Look directly at an object.');
    return false;
  }
}
