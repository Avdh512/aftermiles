import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MiloModel } from './milo.js';
import { canvas2D, clamp, damp, lerp, smoothstep } from './utils.js';

const WHEEL_RADIUS = 0.46;
const WHEEL_BASE = 3.0;
const TRACK_WIDTH = 1.92;
const MAX_SPEED = 36.5;
const MAX_REVERSE = -9.5;

function roundedBox(w, h, d, r = 0.04, material = null) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function cylinder(rt, rb, h, seg, material) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export class Truck {
  constructor(scene, materials, world, audio) {
    this.scene = scene;
    this.materials = materials;
    this.world = world;
    this.audio = audio;

    this.root = new THREE.Group();
    this.root.name = 'player-pickup';
    this.root.rotation.order = 'YXZ';
    this.body = new THREE.Group();
    this.body.name = 'pickup-body';
    this.root.add(this.body);
    scene.add(this.root);

    this.speed = 0;
    this.steer = 0;
    this.steerTarget = 0;
    this.yaw = 0;
    this.wheelSpin = 0;
    this.throttle = 0;
    this.braking = 0;
    this.handbrake = 0;
    this.acceleration = 0;
    this.surface = 'asphalt';
    this.offroad = false;
    this.cameraMode = 'cockpit';
    this.cameraShake = true;
    this.night = 0;
    this.inTunnel = false;
    this.engineOn = false;
    this.lastGauge = 0;
    this.bobPhase = 0;
    this.collisionShake = 0;
    this.suspension = 0;
    this.bodyPitch = 0;
    this.bodyRoll = 0;
    this.headlightIntensity = 0;
    this.currentTrack = null;

    this.cameraPosition = new THREE.Vector3();
    this.cameraTarget = new THREE.Vector3();
    this.cameraUp = new THREE.Vector3(0, 1, 0);
    this._initCamera = false;

    this.buildMaterials();
    this.buildExterior();
    this.buildWheels();
    this.buildInterior();
    this.buildLights();
    this.buildDust();

    this.spawnZ = 120;
    this.position = new THREE.Vector3(
      world.roadX(this.spawnZ),
      world.roadY(this.spawnZ),
      this.spawnZ
    );
    this.yaw = world.roadHeading(this.spawnZ);
    this.targetYaw = this.yaw;
    this.groundPitch = 0;
    this.groundRoll = 0;
    this.root.position.copy(this.position);
    this.root.rotation.y = this.yaw;

    this.milo = new MiloModel({
      scale: 0.25,
      onBeep: (index) => {
        if (!this.audio) return;
        if (index === 0) {
          this.audio.beep(540, 0.12, 0.035, 'square');
          setTimeout(() => this.audio.beep(760, 0.16, 0.03, 'square'), 120);
        } else if (index === 1) {
          this.audio.beep(880, 0.1, 0.03, 'triangle');
          setTimeout(() => this.audio.beep(1050, 0.16, 0.028, 'triangle'), 100);
        } else {
          this.audio.beep(320, 0.18, 0.03, 'sine');
        }
      },
    });
    this.milo.root.position.set(-0.24, 1.295, 0.56);
    this.milo.root.rotation.set(-0.12, Math.PI + 0.07, 0.03);
    this.body.add(this.milo.root);

    this.drawGauges();
    this.drawRadio();
  }

  buildMaterials() {
    const m = this.materials;
    this.paint = m.truckPaint;
    this.paintDark = m.truckPaint.clone();
    this.paintDark.color = new THREE.Color(0x565d55);
    this.seat = m.leather;
    this.dash = m.dashboard;
    this.dashWood = m.dashWood;
    this.trim = m.darkMetal;
    this.chrome = m.metal;
    this.glass = new THREE.MeshPhysicalMaterial({
      color: 0x9aa9a5,
      roughness: 0.12,
      metalness: 0.02,
      transparent: true,
      opacity: 0.07,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 0.9,
    });
    this.windowTint = new THREE.MeshStandardMaterial({
      color: 0x0b1112,
      roughness: 0.14,
      metalness: 0.3,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.interiorGlass = this.glass;
    this.headlightMat = new THREE.MeshStandardMaterial({
      color: 0x3b2b18,
      emissive: 0xffd9a0,
      emissiveIntensity: 0.2,
      roughness: 0.25,
      metalness: 0.3,
    });
    this.brakeMat = new THREE.MeshStandardMaterial({
      color: 0x3a100d,
      emissive: 0xff3b24,
      emissiveIntensity: 0.2,
      roughness: 0.32,
    });
    this.reverseMat = new THREE.MeshStandardMaterial({
      color: 0x39352b,
      emissive: 0xfff1d1,
      emissiveIntensity: 0.12,
      roughness: 0.28,
    });
  }

  buildExterior() {
    const p = this.paint;
    const rust = this.materials.rust;
    const black = this.materials.black;

    // Chassis, axles and the low, heavy stance.
    this.body.add(box(1.72, 0.22, 4.5, black, 0, 0.48, -0.05));
    this.body.add(box(1.9, 0.34, 4.35, p, 0, 0.7, -0.03));

    // Hood and front end.
    const hood = roundedBox(1.78, 0.35, 1.38, 0.07, p);
    hood.position.set(0, 0.98, 1.52);
    this.body.add(hood);
    const nose = roundedBox(1.84, 0.56, 0.44, 0.04, p);
    nose.position.set(0, 0.9, 2.18);
    this.body.add(nose);
    this.body.add(box(1.58, 0.28, 0.08, this.trim, 0, 0.77, 2.405));
    for (let i = 0; i < 6; i++) {
      this.body.add(box(1.36, 0.027, 0.02, this.chrome, 0, 0.68 + i * 0.041, 2.452));
    }
    this.body.add(box(1.96, 0.16, 0.32, this.chrome, 0, 0.52, 2.36));
    this.body.add(box(1.9, 0.1, 0.22, this.trim, 0, 0.43, 2.34));

    // Front fenders, wheel arches and hood seams.
    for (const side of [-1, 1]) {
      const fender = roundedBox(0.22, 0.34, 1.26, 0.035, p);
      fender.position.set(side * 0.94, 0.88, 1.48);
      this.body.add(fender);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.075, 5, 18, Math.PI), p);
      arch.rotation.set(Math.PI / 2, 0, 0);
      arch.position.set(side * 1.0, 0.51, 1.48);
      this.body.add(arch);
      const rearArch = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.075, 5, 18, Math.PI), p);
      rearArch.rotation.set(Math.PI / 2, 0, 0);
      rearArch.position.set(side * 1.0, 0.51, -1.48);
      this.body.add(rearArch);
    }

    // Cab lower sides and doors.
    for (const side of [-1, 1]) {
      const door = roundedBox(0.11, 0.86, 1.83, 0.035, p);
      door.position.set(side * 0.955, 1.16, 0.05);
      this.body.add(door);
      this.body.add(box(0.12, 0.04, 0.3, this.chrome, side * 0.99, 1.58, 0.15));
      this.body.add(box(0.065, 0.11, 0.32, this.trim, side * 1.02, 1.11, 0.33));
      // Rust blisters near the sills.
      for (let i = 0; i < 3; i++) {
        const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.16 + Math.random() * 0.3, 0.06 + Math.random() * 0.2), rust);
        patch.position.set(side * 1.014, 0.82 + Math.random() * 0.25, -0.5 + Math.random() * 1.1);
        patch.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
        this.body.add(patch);
      }
    }

    // Windshield frame, rear wall and roof.
    const roof = roundedBox(1.86, 0.12, 1.62, 0.06, p);
    roof.position.set(0, 2.10, -0.02);
    this.body.add(roof);
    // Thin windshield header, not a solid panel: the view out matters.
    this.body.add(box(1.8, 0.07, 0.08, p, 0, 2.055, 0.79));
    this.body.add(box(1.75, 0.06, 0.08, p, 0, 1.30, 0.8));
    const rearWall = roundedBox(1.82, 1.17, 0.09, 0.03, p);
    rearWall.position.set(0, 1.35, -0.86);
    this.body.add(rearWall);
    this.body.add(this._window(1.36, 0.42, this.windowTint, 0, 1.70, -0.912, 0));
    for (const side of [-1, 1]) {
      const aPillar = box(0.06, 0.75, 0.09, p, side * 0.87, 1.74, 0.77);
      aPillar.rotation.x = -0.18;
      this.body.add(aPillar);
      // Side window glass (kept subtle so the interior reads clearly).
      const sideGlass = this._window(1.22, 0.52, this.windowTint, side * 0.913, 1.75, 0.02, Math.PI / 2);
      this.body.add(sideGlass);
    }
    // Windshield, slightly raked.
    const windshield = this._window(1.68, 0.64, this.glass, 0, 1.71, 0.795, 0);
    windshield.rotation.x = -0.16;
    this.body.add(windshield);
    // Wiper arms.
    for (const wx of [-0.45, 0.35]) {
      const arm = box(0.48, 0.012, 0.02, this.trim, wx, 1.38, 0.83);
      arm.rotation.z = -0.13;
      arm.visible = false;
      this.body.add(arm);
    }

    // Bed.
    const bedFloor = box(1.75, 0.1, 1.9, this.materials.darkWood, 0, 0.76, -1.78);
    this.body.add(bedFloor);
    for (const side of [-1, 1]) {
      const bedSide = roundedBox(0.11, 0.48, 1.94, 0.03, p);
      bedSide.position.set(side * 0.94, 0.91, -1.78);
      this.body.add(bedSide);
      this.body.add(box(0.08, 0.08, 1.94, this.trim, side * 0.98, 0.7, -1.78));
    }
    const tailgate = roundedBox(1.82, 0.52, 0.11, 0.03, p);
    tailgate.position.set(0, 0.91, -2.78);
    this.body.add(tailgate);
    const tailHandle = box(0.36, 0.05, 0.04, this.chrome, 0, 1.1, -2.845);
    this.body.add(tailHandle);
    this.body.add(box(1.92, 0.16, 0.24, this.chrome, 0, 0.52, -2.83));

    // A little cargo: an old wooden crate, a tarp and a jerry can.
    const crate = box(0.7, 0.48, 0.7, this.materials.wood, -0.36, 1.01, -1.72);
    crate.rotation.y = 0.16;
    this.body.add(crate);
    const tarp = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.22, 5), this.materials.cloth);
    tarp.position.set(0.44, 1.04, -1.95);
    tarp.rotation.y = 0.4;
    this.body.add(tarp);
    const jerry = box(0.24, 0.5, 0.32, this.materials.rust, 0.35, 1.03, -1.18);
    this.body.add(jerry);

    // Mirrors.
    for (const side of [-1, 1]) {
      const stem = box(0.28, 0.035, 0.035, this.trim, side * 1.1, 1.75, 0.66);
      this.body.add(stem);
      const mirror = roundedBox(0.27, 0.18, 0.04, 0.02, this.trim);
      mirror.position.set(side * 1.24, 1.75, 0.66);
      mirror.rotation.y = side > 0 ? -0.22 : 0.22;
      this.body.add(mirror);
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.13), this.materials.darkGlass);
      glass.position.set(side * 1.255, 1.75, 0.68);
      glass.rotation.y = side > 0 ? -0.22 : 0.22;
      this.body.add(glass);
    }

    // Aerial.
    const aerial = cylinder(0.008, 0.014, 1.1, 5, this.trim);
    aerial.position.set(0.82, 2.45, -0.45);
    aerial.rotation.z = -0.15;
    this.body.add(aerial);

    // License plate.
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xb7b09b, roughness: 0.7 })
    );
    plate.position.set(0, 0.56, -2.862);
    plate.rotation.y = Math.PI;
    this.body.add(plate);
  }

  _window(w, h, material, x, y, z, ry) {
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    glass.position.set(x, y, z);
    glass.rotation.y = ry;
    glass.renderOrder = 2;
    return glass;
  }

  buildWheels() {
    this.wheels = [];
    const tireMat = this.materials.rubber;
    const hubMat = this.materials.metal;
    const wheelPositions = [
      [-1.01, 0.48, 1.48, true],
      [1.01, 0.48, 1.48, true],
      [-1.01, 0.48, -1.48, false],
      [1.01, 0.48, -1.48, false],
    ];
    for (const [x, y, z, front] of wheelPositions) {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      const spin = new THREE.Group();
      const tire = cylinder(WHEEL_RADIUS, WHEEL_RADIUS, 0.32, 20, tireMat);
      tire.rotation.z = Math.PI / 2;
      spin.add(tire);
      const tread = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_RADIUS - 0.01, 0.035, 5, 22), tireMat);
      tread.rotation.y = Math.PI / 2;
      spin.add(tread);
      for (let i = 0; i < 12; i++) {
        const block = box(0.05, 0.1, 0.18, tireMat, 0.165, Math.cos((i / 12) * Math.PI * 2) * (WHEEL_RADIUS - 0.015), Math.sin((i / 12) * Math.PI * 2) * (WHEEL_RADIUS - 0.015));
        block.rotation.x = (i / 12) * Math.PI * 2;
        spin.add(block);
      }
      const hub = cylinder(0.23, 0.26, 0.345, 12, hubMat);
      hub.rotation.z = Math.PI / 2;
      spin.add(hub);
      const cap = cylinder(0.09, 0.11, 0.36, 10, this.materials.rust);
      cap.rotation.z = Math.PI / 2;
      spin.add(cap);
      for (let i = 0; i < 5; i++) {
        const bolt = cylinder(0.018, 0.018, 0.05, 5, this.materials.darkMetal);
        bolt.rotation.z = Math.PI / 2;
        bolt.position.set(x > 0 ? 0.175 : -0.175, Math.cos((i / 5) * Math.PI * 2) * 0.14, Math.sin((i / 5) * Math.PI * 2) * 0.14);
        spin.add(bolt);
      }
      pivot.add(spin);
      this.body.add(pivot);
      this.wheels.push({ pivot, spin, front });
    }
  }

  buildInterior() {
    const m = this.materials;
    const body = this.body;

    // Floor, toe board and firewall.
    body.add(box(1.72, 0.08, 1.58, m.darkWood, 0, 0.86, -0.02));
    body.add(box(1.72, 0.44, 0.08, this.paintDark, 0, 1.04, 0.77));

    // Bench seat.
    const seatBase = roundedBox(1.62, 0.24, 0.65, 0.07, this.seat);
    seatBase.position.set(0, 1.02, -0.33);
    body.add(seatBase);
    const seatBack = roundedBox(1.62, 0.74, 0.2, 0.07, this.seat);
    seatBack.position.set(0, 1.38, -0.68);
    seatBack.rotation.x = -0.12;
    body.add(seatBack);
    for (const sx of [-0.53, 0.53]) {
      const seam = box(0.025, 0.62, 0.21, m.darkWood, sx, 1.37, -0.675);
      body.add(seam);
    }
    const headrestL = roundedBox(0.55, 0.18, 0.14, 0.04, this.seat);
    headrestL.position.set(-0.44, 1.78, -0.72);
    body.add(headrestL);
    const headrestR = headrestL.clone();
    headrestR.position.x = 0.44;
    body.add(headrestR);

    // Steering wheel.
    this.steeringWheel = new THREE.Group();
    this.steeringWheel.position.set(0.47, 1.25, 0.48);
    this.steeringWheel.rotation.x = -0.25;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.024, 8, 28), m.black);
    rim.castShadow = true;
    this.steeringWheel.add(rim);
    for (let i = 0; i < 3; i++) {
      const spoke = box(0.03, 0.17, 0.018, this.trim, 0, 0, 0);
      spoke.rotation.z = (i / 3) * Math.PI * 2;
      spoke.position.set(Math.sin((i / 3) * Math.PI * 2) * 0.08, Math.cos((i / 3) * Math.PI * 2) * 0.08, 0);
      this.steeringWheel.add(spoke);
    }
    const wheelHub = cylinder(0.05, 0.06, 0.035, 10, this.trim);
    wheelHub.rotation.x = Math.PI / 2;
    this.steeringWheel.add(wheelHub);
    body.add(this.steeringWheel);
    const column = cylinder(0.045, 0.06, 0.55, 8, this.trim);
    column.rotation.x = Math.PI / 2;
    column.position.set(0.46, 1.19, 0.67);
    body.add(column);

    // Dashboard top, fascia, glovebox and vents.
    const dashTop = roundedBox(1.74, 0.13, 0.34, 0.04, this.dash);
    dashTop.position.set(0, 1.19, 0.57);
    dashTop.rotation.x = 0.04;
    body.add(dashTop);
    body.add(box(1.7, 0.34, 0.1, this.dash, 0, 1.01, 0.7));
    body.add(box(1.62, 0.025, 0.24, this.dashWood, 0, 1.13, 0.65));
    body.add(box(0.22, 0.17, 0.04, this.trim, -0.71, 1.01, 0.753));
    body.add(box(0.38, 0.2, 0.035, this.trim, 0.55, 1.00, 0.752));
    for (let i = 0; i < 3; i++) {
      const vent = box(0.07, 0.06, 0.012, this.materials.black, -0.17 + i * 0.1, 1.13, 0.78);
      body.add(vent);
    }
    const gloveLatch = box(0.09, 0.025, 0.02, this.chrome, 0.55, 0.98, 0.773);
    body.add(gloveLatch);

    // Instrument cluster and gauges.
    this.gaugeCanvas = canvas2D(256, 128);
    this.gaugeCtx = this.gaugeCanvas.getContext('2d');
    this.gaugeTexture = new THREE.CanvasTexture(this.gaugeCanvas);
    this.gaugeTexture.colorSpace = THREE.SRGBColorSpace;
    this.gaugeTexture.minFilter = THREE.LinearFilter;
    const gaugeMat = new THREE.MeshBasicMaterial({ map: this.gaugeTexture, toneMapped: false, side: THREE.DoubleSide });
    const gauges = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), gaugeMat);
    gauges.position.set(0.46, 1.35, 0.655);
    gauges.rotation.set(-0.24, Math.PI, 0);
    body.add(gauges);

    // A little radio, glowing in the dash.
    this.radioCanvas = canvas2D(256, 96);
    this.radioCtx = this.radioCanvas.getContext('2d');
    this.radioTexture = new THREE.CanvasTexture(this.radioCanvas);
    this.radioTexture.colorSpace = THREE.SRGBColorSpace;
    this.radioTexture.minFilter = THREE.LinearFilter;
    const radioMat = new THREE.MeshBasicMaterial({ map: this.radioTexture, toneMapped: false, side: THREE.DoubleSide });
    const radioGroup = new THREE.Group();
    radioGroup.position.set(-0.13, 1.315, 0.585);
    radioGroup.rotation.x = -0.18;
    const radioBody = roundedBox(0.58, 0.22, 0.055, 0.02, this.dash);
    radioBody.castShadow = false;
    radioGroup.add(radioBody);
    const radioGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 0.18),
      new THREE.MeshBasicMaterial({ color: 0x6b8a58, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    radioGlow.position.z = 0.028;
    radioGroup.add(radioGlow);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.155), radioMat);
    screen.position.z = 0.031;
    screen.position.y = 0.008;
    screen.rotation.y = Math.PI;
    radioGroup.add(screen);
    for (const kx of [-0.245, 0.245]) {
      const knob = cylinder(0.021, 0.022, 0.026, 10, this.chrome);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, -0.008, 0.035);
      radioGroup.add(knob);
    }
    body.add(radioGroup);
    this.radioGroup = radioGroup;

    // Rear-view mirror and a little cardboard pine.
    const mirrorArm = box(0.03, 0.17, 0.03, this.trim, 0, 2.02, 0.67);
    body.add(mirrorArm);
    const rearMirror = roundedBox(0.26, 0.09, 0.028, 0.012, this.trim);
    rearMirror.position.set(0, 1.99, 0.65);
    body.add(rearMirror);
    const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.062), this.materials.darkGlass);
    rearGlass.position.set(0, 1.99, 0.633);
    rearGlass.rotation.y = Math.PI;
    body.add(rearGlass);
    const pine = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 5), new THREE.MeshStandardMaterial({ color: 0x5f7b57, roughness: 0.9 }));
    pine.position.set(0.16, 1.92, 0.64);
    body.add(pine);
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.12, 4), this.trim);
    string.position.set(0.16, 1.97, 0.64);
    body.add(string);

    // Gear stick, parking brake and pedals.
    const gearBase = cylinder(0.07, 0.09, 0.08, 8, this.trim);
    gearBase.position.set(0, 0.94, -0.02);
    body.add(gearBase);
    const gearStick = cylinder(0.018, 0.025, 0.42, 6, this.chrome);
    gearStick.position.set(0.0, 1.12, 0.02);
    gearStick.rotation.z = 0.14;
    body.add(gearStick);
    const gearKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), this.materials.black);
    gearKnob.position.set(0.04, 1.34, 0.033);
    body.add(gearKnob);
    const brakeLever = box(0.035, 0.035, 0.5, this.trim, -0.14, 0.98, -0.05);
    brakeLever.rotation.x = -0.25;
    body.add(brakeLever);

    // Door cards with armrests and window cranks.
    for (const side of [-1, 1]) {
      const card = roundedBox(0.05, 0.72, 1.42, 0.02, this.dash);
      card.position.set(side * 0.875, 1.17, 0.0);
      body.add(card);
      const arm = roundedBox(0.16, 0.08, 0.5, 0.025, this.seat);
      arm.position.set(side * 0.77, 1.13, -0.2);
      body.add(arm);
      const crank = cylinder(0.035, 0.04, 0.04, 8, this.chrome);
      crank.rotation.z = Math.PI / 2;
      crank.position.set(side * 0.81, 1.34, 0.25);
      body.add(crank);
    }

    // Headliner and sun visors.
    body.add(box(1.65, 0.025, 1.38, this.materials.cloth, 0, 2.075, -0.03));
    for (const side of [-1, 1]) {
      const visor = box(0.55, 0.02, 0.3, this.materials.cloth, side * 0.48, 2.01, 0.54);
      visor.rotation.x = -0.1;
      body.add(visor);
    }

    // Pedals.
    for (const [px, py] of [[-0.25, 0.92], [-0.1, 0.92], [0.04, 0.92]]) {
      const pedal = box(0.12, 0.03, 0.22, this.trim, px, py, 0.72);
      pedal.rotation.x = -0.28;
      body.add(pedal);
    }

    // A tiny interior lamp for the dark hours.
    this.cabinLight = new THREE.PointLight(0xffc57d, 0.08, 2.1, 2);
    this.cabinLight.position.set(0, 1.8, -0.1);
    this.body.add(this.cabinLight);
  }

  buildLights() {
    this.headlights = [];
    this.lensMeshes = [];
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.17, 18), this.headlightMat);
      lens.position.set(side * 0.63, 0.97, 2.255);
      lens.rotation.y = 0;
      this.body.add(lens);
      this.lensMeshes.push(lens);
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 6, 18), this.chrome);
      bezel.position.set(side * 0.63, 0.97, 2.252);
      this.body.add(bezel);

      const spot = new THREE.SpotLight(0xffd7a0, 0, 78, 0.4, 0.62, 1.65);
      spot.position.set(side * 0.63, 0.98, 2.3);
      spot.target.position.set(side * 0.63, 0.05, 28);
      spot.castShadow = false;
      this.body.add(spot);
      this.body.add(spot.target);
      this.headlights.push(spot);
    }

    // Brake and reverse lamps.
    this.brakeLenses = [];
    for (const side of [-1, 1]) {
      const lamp = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.18), this.brakeMat);
      lamp.position.set(side * 0.61, 0.96, -2.861);
      lamp.rotation.y = Math.PI;
      this.body.add(lamp);
      this.brakeLenses.push(lamp);
    }
    this.reverseLens = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.10), this.reverseMat);
    this.reverseLens.position.set(0, 0.82, -2.862);
    this.reverseLens.rotation.y = Math.PI;
    this.body.add(this.reverseLens);

    // Distant fog glow from the headlamps at night.
    this.headlightHalo = new THREE.PointLight(0xffd39a, 0, 12, 2);
    this.headlightHalo.position.set(0, 0.9, 2.7);
    this.body.add(this.headlightHalo);

    // A pair of soft additive pools on the tarmac. Real spotlights alone
    // are too subtle on a low-roughness night road, and this keeps the
    // headlights readable without washing out the whole scene.
    this.headlightPools = [];
    const glowTex = (() => {
      const canvas = document.createElement('canvas');
      canvas.width = 128; canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const g = ctx.createRadialGradient(64, 128, 2, 64, 128, 128);
      g.addColorStop(0, 'rgba(255,231,183,.85)');
      g.addColorStop(0.32, 'rgba(255,211,147,.46)');
      g.addColorStop(0.72, 'rgba(255,194,125,.12)');
      g.addColorStop(1, 'rgba(255,190,120,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 256);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    })();
    for (const side of [-1, 1]) {
      const geo = new THREE.PlaneGeometry(5.5, 24);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        map: glowTex,
        color: 0xffcf95,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      });
      const pool = new THREE.Mesh(geo, mat);
      pool.position.set(side * 0.62, 0.075, 14.5);
      pool.renderOrder = 1;
      this.body.add(pool);
      this.headlightPools.push(pool);
    }
  }

  buildDust() {
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = -50;
      positions[i * 3 + 2] = 0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.dust = new THREE.Points(geo, this.materials.smoke.clone());
    this.dust.material.size = 0.8;
    this.dust.material.opacity = 0.28;
    this.dust.frustumCulled = false;
    this.scene.add(this.dust);
    this.dustParticles = Array.from({ length: count }, () => ({
      life: 0,
      maxLife: 1,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
    }));
    this.dustIndex = 0;
  }

  spawnDust(count = 2) {
    if (!this.dust) return;
    for (let i = 0; i < count; i++) {
      const p = this.dustParticles[this.dustIndex];
      this.dustIndex = (this.dustIndex + 1) % this.dustParticles.length;
      const side = Math.random() > 0.5 ? 1 : -1;
      p.life = 0.7 + Math.random() * 0.9;
      p.maxLife = p.life;
      const rear = new THREE.Vector3(-side * 1.0, 0.18, -1.55);
      this.body.localToWorld(rear);
      p.pos.copy(rear);
      p.pos.x += (Math.random() - 0.5) * 0.45;
      p.pos.z += (Math.random() - 0.5) * 0.45;
      p.vel.set((Math.random() - 0.5) * 0.7, 0.4 + Math.random() * 0.8, (Math.random() - 0.5) * 0.7);
    }
  }

  attachMiloBeep() {}

  setCameraMode(mode) {
    this.cameraMode = mode;
  }

  cycleCamera() {
    this.cameraMode = this.cameraMode === 'cockpit' ? 'chase' : 'cockpit';
    return this.cameraMode;
  }

  setNight(night, inTunnel = false) {
    this.night = night;
    this.inTunnel = inTunnel;
  }

  isStopped() {
    return Math.abs(this.speed) < 0.65;
  }

  update(dt, input, elapsed, allowDrive = true) {
    const forward = allowDrive ? (input.forward ? 1 : 0) : 0;
    const back = allowDrive ? (input.back ? 1 : 0) : 0;
    const left = allowDrive ? (input.left ? 1 : 0) : 0;
    const right = allowDrive ? (input.right ? 1 : 0) : 0;
    const handbrake = allowDrive ? (input.brake ? 1 : 0) : 0;

    const surface = this.world.surfaceAt(this.position.x, this.position.z);
    this.surface = surface;
    this.offroad = surface === 'grass' || surface === 'water';
    const onGravel = surface === 'gravel';
    const maxSpeed = this.offroad ? 17 : onGravel ? 25 : MAX_SPEED;
    const accelBase = this.offroad ? 2.9 : 4.4;
    const brakeDecel = handbrake ? 19 : 13.5;

    let drive = 0;
    if (forward) drive += 1;
    if (back) drive -= 1;
    this.throttle = Math.max(0, forward - back);

    let desired = 0;
    if (back && this.speed > 0.5) {
      desired = -brakeDecel;
    } else if (back) {
      desired = -3.5;
    } else if (forward) {
      desired = this.speed < 0 ? brakeDecel : accelBase * (1 - Math.pow(Math.max(0, this.speed) / maxSpeed, 1.55)) + 0.7;
    }

    if (handbrake) desired -= brakeDecel * 1.3;
    if (!forward && !back) {
      desired = -Math.sign(this.speed) * (0.7 + Math.abs(this.speed) * 0.03);
    }
    const drag = this.offroad ? 1.8 : 0.22;
    desired -= Math.sign(this.speed) * drag * (1 + Math.abs(this.speed) * 0.06);
    this.acceleration = lerp(this.acceleration, desired, 1 - Math.exp(-dt * 9));

    const oldSpeed = this.speed;
    this.speed += this.acceleration * dt;
    if (this.speed > maxSpeed) this.speed = damp(this.speed, maxSpeed, 3, dt);
    if (this.speed < MAX_REVERSE) this.speed = MAX_REVERSE;
    if (!forward && !back && Math.abs(this.speed) < 0.04) this.speed = 0;
    this.braking = handbrake || (back && oldSpeed > 0.5) ? 1 : 0;

    this.steerTarget = (right - left) * (0.55 - Math.min(0.36, Math.abs(this.speed) * 0.012));
    this.steer = damp(this.steer, this.steerTarget, 8.5, dt);

    const grip = handbrake ? 0.48 : this.offroad ? 0.72 : 1;
    if (Math.abs(this.speed) > 0.1) {
      const yawRate = (this.speed / WHEEL_BASE) * Math.tan(this.steer) * grip;
      this.yaw += yawRate * dt;
    }

    // A gentle road-following torque helps the truck feel heavy rather than twitchy.
    if (!left && !right && Math.abs(this.speed) > 5 && surface === 'asphalt') {
      const roadHeading = this.world.roadHeading(this.position.z);
      const diff = Math.atan2(Math.sin(roadHeading - this.yaw), Math.cos(roadHeading - this.yaw));
      this.yaw += diff * dt * 0.15;
    }

    const forwardV = new THREE.Vector2(Math.sin(this.yaw), Math.cos(this.yaw));
    const previousX = this.position.x;
    const previousZ = this.position.z;
    this.position.x += forwardV.x * this.speed * dt;
    this.position.z += forwardV.y * this.speed * dt;

    if (this.position.z < 6) {
      this.position.z = 6;
      this.speed *= -0.2;
    }
    if (this.position.z > 5572) {
      this.position.z = 5572;
      this.speed *= -0.2;
    }
    this.position.x = clamp(this.position.x, -350, 350);

    if (this.world.resolveCollision(this.position, 1.55)) {
      this.position.x = lerp(this.position.x, previousX, 0.62);
      this.position.z = lerp(this.position.z, previousZ, 0.62);
      this.speed *= -0.08;
      this.collisionShake = 1;
      if (this.audio) this.audio.thud(0.7);
    }

    // Ground following and body attitude.
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    const rightX = cos;
    const rightZ = -sin;
    const frontH = this.world.driveHeightAt(this.position.x + sin * 1.5, this.position.z + cos * 1.5);
    const backH = this.world.driveHeightAt(this.position.x - sin * 1.5, this.position.z - cos * 1.5);
    const leftH = this.world.driveHeightAt(this.position.x - rightX * 0.95, this.position.z - rightZ * 0.95);
    const rightH = this.world.driveHeightAt(this.position.x + rightX * 0.95, this.position.z + rightZ * 0.95);
    const ground = (frontH + backH + leftH + rightH) * 0.25;
    this.position.y = damp(this.position.y, ground, 18, dt);

    const targetPitch = -Math.atan2(frontH - backH, 3.0);
    const targetRoll = Math.atan2(rightH - leftH, TRACK_WIDTH);
    this.groundPitch = damp(this.groundPitch, targetPitch, 6.5, dt);
    this.groundRoll = damp(this.groundRoll, targetRoll, 6.5, dt);

    const speedFactor = clamp(Math.abs(this.speed) / 22, 0, 1);
    this.bobPhase += dt * (4.5 + Math.abs(this.speed) * 0.17);
    const bump = this.offroad ? 1 : onGravel ? 0.55 : 0.15;
    const roadNoise = autoNoise(elapsed * 17.3) * 0.018 * speedFactor * bump;
    const bob = Math.sin(this.bobPhase * 1.4) * 0.006 * speedFactor * bump + Math.sin(this.bobPhase * 3.03) * 0.003 * speedFactor;
    this.suspension = damp(this.suspension, roadNoise + bob, 10, dt);
    const accelPitch = clamp(-this.acceleration * 0.0034, -0.035, 0.045);
    this.bodyPitch = damp(this.bodyPitch, accelPitch, 7, dt);
    this.bodyRoll = damp(this.bodyRoll, -this.steer * speedFactor * 0.07, 5, dt);

    this.root.position.copy(this.position);
    this.root.rotation.y = this.yaw;
    this.root.rotation.x = this.groundPitch;
    this.root.rotation.z = this.groundRoll;
    this.body.position.y = this.suspension;
    this.body.rotation.x = this.bodyPitch;
    this.body.rotation.z = this.bodyRoll;

    this.collisionShake = damp(this.collisionShake, 0, 5, dt);

    // Wheels.
    this.wheelSpin += (this.speed / WHEEL_RADIUS) * dt;
    for (const wheel of this.wheels) {
      wheel.spin.rotation.x = this.wheelSpin;
      if (wheel.front) wheel.pivot.rotation.y = this.steer;
    }

    // Steering wheel turns a little more visibly than the wheels.
    if (this.steeringWheel) {
      this.steeringWheel.rotation.z = damp(this.steeringWheel.rotation.z, -this.steer * 1.8, 8, dt);
    }

    // Lights.
    const night = this.world?.night ?? this.night;
    const dark = smoothstep(0.18, 0.68, night);
    const inTunnel = this.surface === 'tunnel';
    const headlightOn = this.engineOn ? Math.max(dark, inTunnel ? 1 : 0) : 0;
    this.headlightIntensity = damp(this.headlightIntensity, headlightOn, 3, dt);
    for (const spot of this.headlights) {
      spot.intensity = this.headlightIntensity * 320.0;
    }
    this.headlightMat.emissiveIntensity = 0.12 + this.headlightIntensity * 3.8;
    this.headlightHalo.intensity = this.headlightIntensity * 1.4;
    if (this.headlightPools) {
      for (const pool of this.headlightPools) pool.material.opacity = this.headlightIntensity * 0.34;
    }
    this.brakeMat.emissiveIntensity = this.braking ? 4.8 : 0.18;
    this.reverseMat.emissiveIntensity = this.speed < -0.4 ? 2.2 : 0.08;
    this.cabinLight.intensity = 0.06 + dark * 0.2;

    // Milo and the dashboard.
    this.milo.update(dt, elapsed);
    this.milo.root.position.y = 1.335 + this.suspension * 0.7 + Math.sin(elapsed * 3.3) * 0.003;
    this.milo.root.rotation.z = 0.03 + this.groundRoll * 0.65;

    if (elapsed - this.lastGauge > 0.09) {
      this.lastGauge = elapsed;
      this.drawGauges();
    }

    // Dust kicked up by the rear tyres.
    if (this.offroad && Math.abs(this.speed) > 4.5) {
      if (!this._lastDust || elapsed - this._lastDust > 0.055) {
        this._lastDust = elapsed;
        this.spawnDust(2);
      }
    }
    this.updateDust(dt);

    if (this.audio) {
      this.audio.updateEngine(this.speed, this.throttle, this.offroad, this.engineOn);
    }
  }

  updateDust(dt) {
    if (!this.dust) return;
    const positions = this.dust.geometry.attributes.position;
    let any = false;
    for (let i = 0; i < this.dustParticles.length; i++) {
      const p = this.dustParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        p.pos.addScaledVector(p.vel, dt);
        p.vel.y -= dt * 0.4;
        p.vel.multiplyScalar(1 - dt * 0.8);
        positions.setXYZ(i, p.pos.x, p.pos.y, p.pos.z);
        any = true;
      } else {
        positions.setY(i, -50);
      }
    }
    if (any) positions.needsUpdate = true;
  }

  drawGauges() {
    if (!this.gaugeCtx) return;
    const c = this.gaugeCtx;
    const w = 256;
    const h = 128;
    c.clearRect(0, 0, w, h);
    c.fillStyle = 'rgba(10,12,10,.88)';
    c.fillRect(0, 0, w, h);
    const drawDial = (cx, cy, r, value, label, max, color) => {
      c.strokeStyle = 'rgba(206,197,169,.18)';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
      c.stroke();
      c.strokeStyle = color;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 0.78 + (Math.PI * 1.44 * clamp(value / max, 0, 1)));
      c.stroke();
      c.strokeStyle = 'rgba(222,213,186,.18)';
      c.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * (r - 9), cy + Math.sin(a) * (r - 9));
        c.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
        c.stroke();
      }
      const a = Math.PI * 0.78 + (Math.PI * 1.44 * clamp(value / max, 0, 1));
      c.strokeStyle = '#d9b47b';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * (r - 11), cy + Math.sin(a) * (r - 11));
      c.stroke();
      c.fillStyle = '#d8cfb4';
      c.font = '600 13px monospace';
      c.textAlign = 'center';
      c.fillText(label, cx, cy + r * 0.58);
    };
    const kmh = Math.abs(this.speed) * 3.6;
    const rpm = 0.2 + (kmh / 130) * 0.9;
    drawDial(79, 61, 45, kmh, 'KM/H', 140, 'rgba(199,125,84,.9)');
    drawDial(179, 61, 35, rpm, 'RPM', 1.2, 'rgba(151,165,126,.9)');
    c.fillStyle = 'rgba(220,211,184,.52)';
    c.font = '9px monospace';
    c.textAlign = 'left';
    c.fillText('AFTERMILES', 8, 117);
    c.textAlign = 'right';
    c.fillText(this.speed < -0.2 ? 'R' : 'D', 247, 117);
    c.fillStyle = this.engineOn ? 'rgba(130,184,120,.8)' : 'rgba(160,130,90,.6)';
    c.beginPath();
    c.arc(17, 14, 3, 0, Math.PI * 2);
    c.fill();
    this.gaugeTexture.needsUpdate = true;
  }

  drawRadio() {
    if (!this.radioCtx) return;
    const c = this.radioCtx;
    const w = 256;
    const h = 96;
    c.fillStyle = '#0b1710';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(166,210,126,.85)';
    c.lineWidth = 2;
    c.strokeRect(1, 1, w - 2, h - 2);
    c.fillStyle = 'rgba(98,160,100,.13)';
    for (let y = 4; y < h; y += 3) c.fillRect(2, y, w - 4, 1);
    c.fillStyle = '#a9d37d';
    c.font = '600 14px monospace';
    c.fillText('AFTERMILES FM', 12, 20);
    c.fillStyle = 'rgba(177,219,133,.72)';
    c.font = '10px monospace';
    c.fillText('87.9  /  LIVE FROM THE ROAD', 12, 34);
    c.strokeStyle = 'rgba(177,219,133,.34)';
    c.beginPath();
    c.moveTo(12, 41);
    c.lineTo(w - 12, 41);
    c.stroke();
    const title = this.currentTrack ? this.currentTrack.title : 'MILES OF DUST';
    const artist = this.currentTrack ? this.currentTrack.artist : 'AFTERMILES';
    c.fillStyle = '#e3f4bc';
    c.font = '600 19px Georgia, serif';
    c.fillText(title.slice(0, 25), 12, 62);
    c.fillStyle = 'rgba(186,218,149,.8)';
    c.font = '11px monospace';
    c.fillText(artist.toUpperCase().slice(0, 30), 12, 78);
    c.fillStyle = 'rgba(218,190,119,.9)';
    c.fillRect(12, 85, 74, 3);
    c.fillStyle = 'rgba(218,190,119,.28)';
    c.fillRect(86, 85, 72, 3);
    c.fillStyle = 'rgba(218,241,176,.9)';
    c.font = '10px monospace';
    c.textAlign = 'right';
    c.fillText(this.musicPlaying ? 'PLAY' : 'PAUSE', 246, 78);
    c.textAlign = 'left';
    this.radioTexture.needsUpdate = true;
  }

  updateRadio(track, playing) {
    this.currentTrack = track;
    this.musicPlaying = playing;
    this.drawRadio();
  }

  // Camera helper.
  updateCamera(camera, dt, forcedTarget = null, rigid = false) {
    const chase = this.cameraMode === 'chase';
    let targetPos;
    let targetLook;
    let targetUp;

    if (chase) {
      targetPos = this.body.localToWorld(new THREE.Vector3(0.35, 3.55, -8.3));
      targetLook = this.body.localToWorld(new THREE.Vector3(0, 1.1, 6.5));
      targetUp = new THREE.Vector3(0, 1, 0);
    } else {
      const speed = Math.abs(this.speed);
      const shake = this.cameraShake ? Math.min(1, speed / 30) * 0.005 + this.collisionShake * 0.028 : 0;
      const lookX = this.steer * 0.07 + Math.sin(this.bobPhase * 1.3) * shake;
      const lookY = 1.70 + this.suspension * 0.9 + Math.sin(this.bobPhase * 0.7) * 0.0025 * (speed / 10);
      const lookZ = -0.53;
      targetPos = this.body.localToWorld(new THREE.Vector3(0.46 + lookX, lookY, lookZ));
      targetLook = this.body.localToWorld(new THREE.Vector3(0.46 + lookX * 3.2, lookY - 0.07, 30));
      targetUp = this.body.localToWorld(new THREE.Vector3(0.46, 2.72, lookZ)).sub(targetPos).normalize();
      // A tiny high-frequency engine shiver.
      if (this.cameraShake) {
        const jitter = 0.0014 * Math.min(1, speed / 9) + 0.0012 * Math.max(0, this.throttle) + this.collisionShake * 0.02;
        targetPos.x += (Math.random() - 0.5) * jitter;
        targetPos.y += (Math.random() - 0.5) * jitter;
        targetLook.x += (Math.random() - 0.5) * jitter * 0.5;
      }
    }

    if (forcedTarget) {
      targetPos = forcedTarget.position;
      targetLook = forcedTarget.look;
      targetUp = forcedTarget.up || new THREE.Vector3(0, 1, 0);
    }

    if (!this._initCamera) {
      this.cameraPosition.copy(targetPos);
      this.cameraTarget.copy(targetLook);
      this.cameraUp.copy(targetUp);
      this._initCamera = true;
    } else if (rigid && !chase) {
      // A cockpit camera must move with the cab, not chase it through space.
      this.cameraPosition.copy(targetPos);
      this.cameraTarget.copy(targetLook);
      this.cameraUp.copy(targetUp);
    } else {
      const posLambda = chase ? 5.5 : 18;
      this.cameraPosition.lerp(targetPos, 1 - Math.exp(-posLambda * dt));
      this.cameraTarget.lerp(targetLook, 1 - Math.exp(-(chase ? 6 : 20) * dt));
      this.cameraUp.lerp(targetUp, 1 - Math.exp(-8 * dt));
    }

    camera.position.copy(this.cameraPosition);
    camera.up.copy(this.cameraUp);
    camera.lookAt(this.cameraTarget);
  }

  // Reset back to the first campsite for a new journey.
  resetJourney() {
    const z = 120;
    this.position.set(this.world.roadX(z), this.world.roadY(z), z);
    this.yaw = this.world.roadHeading(z);
    this.speed = 0;
    this.steer = 0;
    this.steerTarget = 0;
    this.cameraPosition.copy(this.position);
    this.cameraTarget.copy(this.position);
    this._initCamera = false;
    this.root.position.copy(this.position);
    this.root.rotation.set(0, this.yaw, 0);
  }

  getSpeedKmh() {
    return Math.round(Math.abs(this.speed) * 3.6);
  }

  getGear() {
    if (this.speed < -0.2) return 'R';
    if (Math.abs(this.speed) < 0.2) return 'N';
    return 'D';
  }

  getRpm() {
    const kmh = Math.abs(this.speed) * 3.6;
    return 800 + (kmh / 130) * 3000 + this.throttle * 240;
  }
}

function autoNoise(t) {
  return (
    Math.sin(t) * 0.55 +
    Math.sin(t * 2.17 + 1.3) * 0.3 +
    Math.sin(t * 4.53 + 0.7) * 0.15
  );
}
