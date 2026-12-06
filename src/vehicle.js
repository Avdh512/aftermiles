import * as THREE from 'three';
import { clamp, damp, lerp, rand } from './utils.js';

export class Vehicle {
  constructor(scene, M, world, audio) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.group = new THREE.Group();
    this.group.name = 'PickupTruck';
    this.group.position.set(world.truckSpawn.x, world.heightAt(world.truckSpawn.x, world.truckSpawn.z) + 0.02, world.truckSpawn.z);
    this.group.rotation.y = world.truckSpawn.yaw;
    this.group.userData.vehicle = this;
    scene.add(this.group);

    this.condition = { battery: 0, fuel: 0, engine: 0.76, tyres: 0.66, body: 0.52 };
    this.engineOn = false;
    this.headlightsOn = false;
    this.occupied = false;
    this.speed = 0;
    this.steer = 0;
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.fuelEfficiency = 0.00012;
    this.wheelBase = 2.9;
    this.maxSpeed = 23;
    this.wheelSpin = 0;
    this.lastEngineNotice = '';
    this.build();
  }

  build() {
    const M = this.M = this.group.userData.materials || null;
    // materials are passed through scene? we store via constructor below
  }

  // kept separate so materials can be supplied after constructor convenience
  setup(M) {
    this.M = M;
    const g = this.group;
    const body = new THREE.Group();
    this.body = body; g.add(body);

    const paint = new THREE.MeshStandardMaterial({ color: 0x35617f, roughness: 0.42, metalness: 0.34 });
    const paintDark = new THREE.MeshStandardMaterial({ color: 0x27485f, roughness: 0.5, metalness: 0.28 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xd9d3c0, roughness: 0.52, metalness: 0.2 });
    const seat = M.seat;
    const metal = M.metal;

    // frame + chassis
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.26, 4.55), M.darkMetal);
    frame.position.set(0, 0.56, 0); frame.castShadow = true; body.add(frame);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.38, 4.2), paintDark);
    lower.position.set(0, 0.82, -0.15); lower.castShadow = true; body.add(lower);

    // bed
    const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.07, 2.15), M.rust);
    bedFloor.position.set(0, 0.98, -1.5); body.add(bedFloor);
    this.addBox(body, 0.12, 0.42, 2.2, -0.92, 1.17, -1.5, paint);
    this.addBox(body, 0.12, 0.42, 2.2, 0.92, 1.17, -1.5, paint);
    this.addBox(body, 1.92, 0.42, 0.1, 0, 1.17, -2.58, paint);
    this.addBox(body, 1.82, 0.5, 0.1, 0, 1.26, -0.38, paintDark);
    // cargo
    this.addBox(body, 1.25, 0.3, 0.8, 0, 1.15, -1.85, M.tarp);
    const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 12), M.tyre);
    spare.rotation.z = Math.PI / 2; spare.position.set(0.45, 1.2, -2.1); body.add(spare);

    // cab
    this.addBox(body, 1.9, 0.12, 1.9, 0, 1.0, 0.25, M.rust, false);
    this.addBox(body, 0.1, 0.88, 1.9, -0.92, 1.42, 0.25, paint);
    this.addBox(body, 0.1, 0.88, 1.9, 0.92, 1.42, 0.25, paint);
    this.addBox(body, 1.88, 0.9, 0.12, 0, 1.5, -0.67, paint);
    this.addBox(body, 1.98, 0.12, 2.0, 0, 2.02, 0.25, cream);
    // two-tone side stripe
    this.addBox(body, 0.035, 0.2, 3.5, -0.965, 1.02, 0.15, cream, false);
    this.addBox(body, 0.035, 0.2, 3.5, 0.965, 1.02, 0.15, cream, false);
    // side steps
    this.addBox(body, 0.12, 0.08, 2.2, -1.03, 0.55, 0.1, metal);
    this.addBox(body, 0.12, 0.08, 2.2, 1.03, 0.55, 0.1, metal);
    // windshield and windows
    const glass = M.window;
    this.addBox(body, 1.7, 0.66, 0.035, 0, 1.6, 1.23, glass, false);
    this.addBox(body, 0.035, 0.48, 1.5, -0.98, 1.62, 0.3, glass, false);
    this.addBox(body, 0.035, 0.48, 1.5, 0.98, 1.62, 0.3, glass, false);
    this.addBox(body, 1.5, 0.46, 0.035, 0, 1.6, -0.72, glass, false);
    // pillars
    for (const s of [-1, 1]) {
      this.addBox(body, 0.09, 1.0, 0.1, s * 0.9, 1.55, 1.2, paint, false);
      this.addBox(body, 0.09, 1.0, 0.1, s * 0.9, 1.55, -0.64, paint, false);
    }

    // hood / front
    this.addBox(body, 1.9, 0.16, 1.45, 0, 1.02, 2.18, paint);
    // cream hood inset
    this.addBox(body, 1.3, 0.02, 1.05, 0, 1.11, 2.18, cream, false);
    this.addBox(body, 0.18, 0.4, 1.4, -0.9, 0.86, 1.95, paint);
    this.addBox(body, 0.18, 0.4, 1.4, 0.9, 0.86, 1.95, paint);
    this.addBox(body, 1.55, 0.34, 0.08, 0, 0.96, 2.92, metal, false);
    for (let i = 0; i < 4; i++) this.addBox(body, 1.42, 0.025, 0.03, 0, 0.85 + i * 0.06, 2.965, M.black, false);
    this.addBox(body, 1.98, 0.16, 0.16, 0, 0.64, 3.0, metal);
    this.addBox(body, 1.9, 0.14, 0.14, 0, 0.64, -2.7, M.rust);
    this.addBox(body, 0.5, 0.15, 0.03, 0, 0.68, 3.08, M.white, false);

    // headlights
    this.headlights = [];
    for (const s of [-1, 1]) {
      const lensMat = new THREE.MeshStandardMaterial({ color: 0xc8bfa0, emissive: 0xffb45e, emissiveIntensity: 0, roughness: 0.2 });
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.07, 12), lensMat);
      lens.rotation.x = Math.PI / 2; lens.position.set(s * 0.64, 0.98, 2.98); body.add(lens);
      const spot = new THREE.SpotLight(0xffc47a, 0, 40, Math.PI / 6, 0.45, 1.2);
      spot.position.set(s * 0.6, 1.0, 2.95);
      spot.target.position.set(s * 0.4, 0.1, 18);
      body.add(spot, spot.target);
      this.headlights.push({ spot, lensMat });
    }

    // roll bar behind the cab
    this.addBox(body, 0.09, 0.9, 0.09, -0.78, 1.55, -0.5, metal);
    this.addBox(body, 0.09, 0.9, 0.09, 0.78, 1.55, -0.5, metal);
    this.addBox(body, 1.65, 0.09, 0.09, 0, 1.97, -0.5, metal);
    this.addBox(body, 0.06, 0.06, 0.5, -0.78, 1.97, -0.28, metal, false);
    this.addBox(body, 0.06, 0.06, 0.5, 0.78, 1.97, -0.28, metal, false);

    // interior
    this.addBox(body, 1.7, 0.16, 0.62, 0.02, 1.18, -0.1, seat, false);
    this.addBox(body, 1.7, 0.56, 0.14, 0.02, 1.45, -0.42, seat, false);
    this.addBox(body, 1.8, 0.2, 0.38, 0, 1.24, 1.0, M.black, false);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 14), M.black);
    wheel.rotation.x = Math.PI / 2; wheel.position.set(-0.42, 1.42, 0.7); body.add(wheel);
    this.addBox(body, 0.06, 0.22, 0.06, -0.05, 1.2, 0.45, metal, false);
    // mirrors, wipers
    for (const s of [-1, 1]) {
      this.addBox(body, 0.2, 0.14, 0.04, s * 1.12, 1.68, 1.05, metal, false);
      this.addBox(body, 0.46, 0.02, 0.03, s * 0.35, 1.3, 1.22, M.black, false);
    }
    // rust patches
    for (let i = 0; i < 6; i++) {
      this.addBox(body, 0.02, rand(0.05, 0.3), rand(0.15, 0.45), (i % 2 ? 1 : -1) * 1.0, rand(0.8, 1.5), rand(-2.2, 1.8), M.rust, false);
    }

    // wheels
    this.wheels = [];
    const wheelPositions = [[-0.88, 0.43, 1.55], [0.88, 0.43, 1.55], [-0.88, 0.43, -1.45], [0.88, 0.43, -1.45]];
    for (let i = 0; i < 4; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(...wheelPositions[i]);
      g.add(pivot);
      const spin = new THREE.Group();
      pivot.add(spin);
      const tyre = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.28, 14), M.tyre);
      tyre.rotation.z = Math.PI / 2; tyre.castShadow = true; spin.add(tyre);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.29, 10), M.hub);
      hub.rotation.z = Math.PI / 2; spin.add(hub);
      this.wheels.push({ pivot, spin, front: i < 2 });
    }

    // collision-less ground shadow
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 5.2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.02; g.add(shadow);

    this.seatLocal = new THREE.Vector3(0.16, 1.62, 0.02);
    this.exitLocal = new THREE.Vector3(-1.9, 0.02, 0.2);
    this.group.traverse((o) => { if (o.isMesh) { o.castShadow = o.castShadow ?? true; o.receiveShadow = true; } });
  }

  addBox(parent, w, h, d, x, y, z, mat, cast = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
  }

  get seatWorld() {
    const yaw = this.group.rotation.y;
    const x = this.seatLocal.x * Math.cos(yaw) + this.seatLocal.z * Math.sin(yaw);
    const z = -this.seatLocal.x * Math.sin(yaw) + this.seatLocal.z * Math.cos(yaw);
    return this.group.position.clone().add(new THREE.Vector3(x, this.seatLocal.y, z));
  }

  get forward() { return new THREE.Vector3(Math.sin(this.group.rotation.y), 0, Math.cos(this.group.rotation.y)); }
  get position() { return this.group.position; }

  enter() { this.occupied = true; this.lookYaw = 0; this.lookPitch = 0; }

  exit() {
    this.occupied = false;
    this.speed = 0;
    this.engineOn = false;
    this.setHeadlights(false);
    this.audio.engine(false, 0);
    const yaw = this.group.rotation.y;
    const lx = this.exitLocal.x, lz = this.exitLocal.z;
    return this.group.position.clone().add(new THREE.Vector3(lx * Math.cos(yaw) + lz * Math.sin(yaw), this.exitLocal.y, -lx * Math.sin(yaw) + lz * Math.cos(yaw)));
  }

  installBattery() {
    this.condition.battery = 0.92;
    this.batteryInstalled = true;
  }

  addFuel() {
    this.condition.fuel = 1;
  }

  startEngine() {
    if (this.engineOn) return { ok: true, message: 'The engine is already running.' };
    if (this.condition.battery <= 0.05) {
      return { ok: false, message: 'The battery is flat. A replacement battery is in the Harlow garage — follow the gold marker.' };
    }
    if (this.condition.fuel <= 0.01) {
      return { ok: false, message: 'The tank is dry. Find a fuel can in the Harlow garage.' };
    }
    if (this.condition.engine <= 0.04) {
      return { ok: false, message: 'The engine is too far gone.' };
    }
    this.engineOn = true;
    this.setHeadlights(true);
    this.audio.engine(true, this.condition.engine);
    this.audio.start();
    return { ok: true, message: 'The old engine catches. Let her warm up.' };
  }

  setHeadlights(on) {
    this.headlightsOn = on;
    for (const h of this.headlights) {
      h.spot.intensity = on ? 9 : 0;
      h.lensMat.emissiveIntensity = on ? 1.2 : 0;
    }
  }

  update(dt, input, player, isNight) {
    const forward = this.forward;
    const right = new THREE.Vector3(forward.z, 0, -forward.x);
    let throttle = 0;
    if (this.occupied) {
      if (input.forward) throttle += 1;
      if (input.back) throttle -= 0.65;
      if (input.brake) {
        this.speed = damp(this.speed, 0, 8, dt);
        if (Math.abs(this.speed) > 5 && performance.now() - (this.lastSqueal || 0) > 1400) {
          this.lastSqueal = performance.now();
          this.audio.brakeSqueal?.();
        }
      }
      if (input.left) this.steer = damp(this.steer, -0.62, 7, dt);
      else if (input.right) this.steer = damp(this.steer, 0.62, 7, dt);
      else this.steer = damp(this.steer, 0, 8, dt);
    } else {
      this.steer = damp(this.steer, 0, 7, dt);
      throttle = 0;
    }

    if (this.occupied && this.engineOn) {
      const max = this.maxSpeed * (input.back ? 0.3 : 1);
      const accel = throttle > 0 ? 7.4 : (throttle < 0 ? 4.2 : -2.0);
      this.speed += throttle * accel * dt;
      this.speed -= this.speed * 0.8 * dt;
      this.speed = clamp(this.speed, -7, max);
      if (this.speed > 0.2 && this.condition.fuel > 0) {
        this.condition.fuel = clamp(this.condition.fuel - Math.abs(this.speed) * dt * this.fuelEfficiency, 0, 1);
      }
      if (this.condition.fuel <= 0.002) {
        this.condition.fuel = 0; this.engineOn = false; this.updateEngineSound();
      }
    } else {
      this.speed = damp(this.speed, 0, 5, dt);
    }

    if (Math.abs(this.speed) > 0.03) {
      const yawDelta = -(this.speed / this.wheelBase) * this.steer * dt;
      this.group.rotation.y += yawDelta;
      const oldX = this.group.position.x;
      const oldZ = this.group.position.z;
      this.group.position.addScaledVector(forward, this.speed * dt);
      this.group.position.x += right.x * this.speed * Math.sin(this.steer) * dt * 0.06;
      if (this.world.isBlocked && this.world.isBlocked(this.group.position.x, this.group.position.z, 1.0)) {
        this.group.position.x = oldX;
        this.group.position.z = oldZ;
        this.speed *= -0.16;
        this.bump = 1;
      }
      const wet = this.wetness || 0;
      if (wet > 0.2 && Math.abs(this.steer) > 0.35 && Math.abs(this.speed) > 6) {
        this.group.rotation.y += this.steer * wet * dt * 0.7;
        this.speed *= 1 - wet * 0.12 * dt;
      }
    }
    // ground follow + suspension
    const h = this.world.heightAt(this.group.position.x, this.group.position.z);
    const ahead = this.world.heightAt(
      this.group.position.x + forward.x * 1.4,
      this.group.position.z + forward.z * 1.4
    );
    const behind = this.world.heightAt(
      this.group.position.x - forward.x * 1.4,
      this.group.position.z - forward.z * 1.4
    );
    this.suspension = damp(this.suspension || 0, (ahead - behind) * 0.06, 6, dt);
    this.bump = Math.max(0, (this.bump || 0) - dt * 2.4);
    this.group.position.y = damp(this.group.position.y, h + 0.02, 9, dt);
    // keep inside bounds
    this.group.position.x = clamp(this.group.position.x, -120, 120);
    this.group.position.z = clamp(this.group.position.z, -50, 330);

    // visuals
    this.wheelSpin += this.speed * dt / 0.43;
    for (const w of this.wheels) {
      w.spin.rotation.x = this.wheelSpin;
      if (w.front) w.pivot.rotation.y = this.steer * 0.6;
    }
    const targetPitch = input.back ? 0.012 : -Math.min(0.025, Math.abs(this.speed) * 0.0018) - this.suspension;
    const targetRoll = -this.steer * Math.min(0.06, Math.abs(this.speed) * 0.004);
    this.body.rotation.x = damp(this.body.rotation.x, targetPitch, 5, dt);
    this.body.rotation.z = damp(this.body.rotation.z, targetRoll, 5, dt);
    this.body.position.y = Math.sin(this.wheelSpin * 0.6) * 0.004 * Math.min(1, Math.abs(this.speed) / 8) - this.bump * 0.04;

    if (this.occupied) {
      this.audio.engine(true, this.condition.engine, this.speed, throttle);
    } else {
      this.audio.engine(false, 0);
    }

    if (isNight && this.headlightsOn === false) {
      // leave manual; the player can use L
    }
  }

  updateEngineSound() {
    this.audio.engine(this.engineOn, this.condition.engine, this.speed, 0);
  }

  status() { return this.condition; }

  get canDrive() {
    return this.condition.battery > 0.05 && this.condition.fuel > 0.01 && this.condition.engine > 0.04;
  }
}
