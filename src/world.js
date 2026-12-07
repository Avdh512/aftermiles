import * as THREE from 'three';
import {
  clamp, lerp, smoothstep, rand, randInt, pick, mulberry32, fbm,
  canvasTexture, makeTextSprite
} from './utils.js';

export const ROAD_HALF = 3.7;

export function createWorld(scene, renderer, M, assets = null) {
  const group = new THREE.Group();
  group.name = 'AFTERMILES_WORLD';
  scene.add(group);

  const colliders = [];
  const interactables = [];
  const pickups = [];
  const campfires = [];
  const markerAnims = [];
  const birds = [];
  const lights = [];
  const rng = mulberry32(1977);
  let markerTime = 0;

  const world = {
    group, colliders, interactables, pickups,
    spawn: { x: 8.6, z: -7.5, yaw: Math.PI - 0.21 },
    truckSpawn: { x: -3.1, z: 7.0, yaw: 0.17 },
    garagePoint: new THREE.Vector3(14.5, 0, 102),
    farmhousePoint: new THREE.Vector3(-20.5, 0, 222),
    heightAt, addInteractable,
    hasPowerCell: false, night: 0,
  };

  // ------------------------------------------------------------------ terrain
  const terrainWidth = 520, terrainDepth = 560, centerZ = 135;
  const pads = [
    [8.8, -2, 12], [12, 78, 13], [-14, 94, 12], [15, 102, 14], [-12, 58, 9],
    [-22, 222, 20], [-37, 252, 17], [28, 100, 10], [4, 162, 8], [-8, 140, 8],
  ];

  world.isBlocked = (x, z, r = 0.34) => {
    for (const c of colliders) {
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) return true;
    }
    return false;
  };

  function heightAt(x, z) {
    const side = smoothstep(34, 105, Math.abs(x));
    const n = fbm(x * 0.012 + 9, z * 0.012 + 3, 4, 6);
    const d = fbm(x * 0.045 + 1, z * 0.045 + 7, 3, 8);
    let h = side * (2.6 + n * 7.5 + d * 1.4);
    h += smoothstep(360, 460, Math.abs(z - 150)) * 4;
    let padMask = 1;
    for (const [px, pz, pr] of pads) {
      const dist = Math.hypot(x - px, z - pz);
      padMask = Math.min(padMask, smoothstep(pr, pr + 15, dist));
    }
    return h * padMask;
  }

  function terrain() {
    const geo = new THREE.PlaneGeometry(terrainWidth, terrainDepth, 128, 138);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = [];
    const cGrass = new THREE.Color('#cfd8b4');
    const cGrass2 = new THREE.Color('#b9c3a4');
    const cDirt = new THREE.Color('#d6c19a');
    const cRock = new THREE.Color('#b7b3a4');
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i) + centerZ;
      const y = heightAt(x, z);
      pos.setY(i, y);
      pos.setZ(i, z);
      const n = fbm(x * 0.06 + 5, z * 0.06 + 2, 2, 9);
      const n2 = fbm(x * 0.015, z * 0.015, 3, 5);
      c.copy(cGrass).lerp(cGrass2, n * 0.55 + n2 * 0.35);
      if (n2 > 0.58 && y < 2.5) c.lerp(cDirt, 0.35);
      if (y > 4.8) c.lerp(cRock, clamp((y - 4.8) / 6, 0, 0.55));
      colors.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, M.ground);
    mesh.receiveShadow = true;
    mesh.position.z = 0;
    group.add(mesh);
  }

  // ------------------------------------------------------------------ road
  function addRoad() {
    const shoulder = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 420), M.shoulder);
    shoulder.rotation.x = -Math.PI / 2;
    shoulder.position.set(0, 0.035, 155);
    shoulder.receiveShadow = true;
    group.add(shoulder);

    const road = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 420), M.road);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.06, 155);
    road.receiveShadow = true;
    group.add(road);

    const dashGeo = new THREE.BoxGeometry(0.13, 0.012, 2.3);
    const dashes = new THREE.InstancedMesh(dashGeo, M.roadLine, 52);
    const m = new THREE.Matrix4();
    let n = 0;
    for (let z = -35; z < 345; z += 9) {
      if (((z + 35) / 9 | 0) % 4 === 0) continue;
      m.setPosition(0, 0.082, z);
      dashes.setMatrixAt(n++, m);
    }
    dashes.count = n;
    dashes.receiveShadow = false;
    group.add(dashes);

    // road patches and cracks
    for (let i = 0; i < 34; i++) {
      const z = rand(-20, 335);
      const patch = new THREE.Mesh(
        new THREE.PlaneGeometry(rand(0.5, 2.4), rand(0.6, 3.2)),
        new THREE.MeshBasicMaterial({ color: 0x101210, transparent: true, opacity: rand(0.25, 0.6), depthWrite: false })
      );
      patch.rotation.x = -Math.PI / 2;
      patch.rotation.z = rand(0, Math.PI);
      patch.position.set(rand(-3.2, 3.2), 0.072, z);
      group.add(patch);
    }

    // gravel driveway to farmhouse
    const drive = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 25), M.gravel);
    drive.rotation.x = -Math.PI / 2;
    drive.rotation.z = Math.PI / 2;
    drive.position.set(-12.5, 0.045, 219);
    drive.receiveShadow = true;
    group.add(drive);

    // faded side lines
    for (const x of [-3.25, 3.25]) {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 390), new THREE.MeshBasicMaterial({ color: 0xa7a08e, transparent: true, opacity: 0.22 }));
      line.rotation.x = -Math.PI / 2;
      line.position.set(x, 0.073, 150);
      group.add(line);
    }
  }

  // ------------------------------------------------------------------ primitive helpers
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  function box(parent, w, h, d, x, y, z, mat, opts = {}) {
    const mesh = new THREE.Mesh(unitBox, mat);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    if (opts.rot) mesh.rotation.set(opts.rot[0] || 0, opts.rot[1] || 0, opts.rot[2] || 0);
    mesh.castShadow = opts.cast !== false;
    mesh.receiveShadow = opts.receive !== false;
    parent.add(mesh);
    return mesh;
  }

  function col(x, z, w, d, pad = 0) {
    colliders.push({ minX: x - w / 2 - pad, maxX: x + w / 2 + pad, minZ: z - d / 2 - pad, maxZ: z + d / 2 + pad });
  }

  function wall(parent, x, y, z, w, h, d, mat, doCol = true) {
    box(parent, w, h, d, x, y, z, mat);
    if (doCol) {
      const wx = (parent.position?.x || 0) + x;
      const wz = (parent.position?.z || 0) + z;
      col(wx, wz, w, d, 0.1);
    }
  }

  function glassPane(parent, x, y, z, w, h, axis, mat) {
    if (axis === 'x') box(parent, 0.04, h, w, x, y, z, mat, { cast: false });
    else box(parent, w, h, 0.04, x, y, z, mat, { cast: false });
  }

  // ------------------------------------------------------------------ structures
  function house({ x, z, w, d, h, side = -1, style = 'wood', lightInterior = true, name = 'House' }) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.name = name;
    group.add(g);
    const wallMat = style === 'farm' ? M.plaster : (style === 'village' ? M.plaster : M.wood);
    const floorMat = M.darkWood;
    const roofMat = M.roof;

    box(g, w + 0.5, 0.12, d + 0.5, 0, 0.07, 0, M.concrete, { receive: true });
    box(g, w - 0.1, 0.05, d - 0.1, 0, 0.15, 0, floorMat, { cast: false });
    box(g, w, 0.08, d, 0, h, 0, M.darkWood, { cast: false });

    // front wall (door faces road: side -1 = -X, +1 = +X)
    const doorW = 1.25, doorH = 2.15;
    const sideWallW = (w - doorW) / 2;
    const fx = side * w / 2;
    wall(g, fx, h / 2 + 0.15, -(doorW / 2 + sideWallW / 2), 0.22, h, sideWallW, wallMat);
    wall(g, fx, h / 2 + 0.15, (doorW / 2 + sideWallW / 2), 0.22, h, sideWallW, wallMat);
    wall(g, fx, doorH + (h - doorH) / 2 + 0.15, 0, 0.22, h - doorH, doorW, wallMat);

    // back and side walls
    wall(g, -fx, h / 2 + 0.15, 0, 0.22, h, d, wallMat);
    wall(g, 0, h / 2 + 0.15, -d / 2, w, h, 0.22, wallMat);
    wall(g, 0, h / 2 + 0.15, d / 2, w, h, 0.22, wallMat);

    // window panes
    const win = style === 'farm' && lightInterior ? M.windowLit : M.window;
    glassPane(g, fx + (side * -0.02), 1.7, -d * 0.27, 1.2, 0.9, 'x', win);
    glassPane(g, fx + (side * -0.02), 1.7, d * 0.27, 1.2, 0.9, 'x', win);
    glassPane(g, -w * 0.27, 1.7, -d / 2 - 0.02, 1.15, 0.9, 'z', win);
    glassPane(g, w * 0.27, 1.7, -d / 2 - 0.02, 1.15, 0.9, 'z', win);
    box(g, 1.35, 0.09, 0.14, fx + (side * -0.02), 1.22, -d * 0.27, M.darkWood, { cast: false });
    box(g, 1.35, 0.09, 0.14, fx + (side * -0.02), 1.22, d * 0.27, M.darkWood, { cast: false });
    box(g, 0.08, 2.1, 0.12, fx + (side * -0.03), 1.05, -doorW / 2, M.darkWood, { cast: false });
    box(g, 0.08, 2.1, 0.12, fx + (side * -0.03), 1.05, doorW / 2, M.darkWood, { cast: false });

    // gable roof (ridge along Z)
    const roofY = h + 0.55;
    const roofA = box(g, w * 0.64, 0.12, d + 0.85, -w * 0.22, roofY, 0, roofMat, { rot: [0, 0, -0.48] });
    const roofB = box(g, w * 0.64, 0.12, d + 0.85, w * 0.22, roofY, 0, roofMat, { rot: [0, 0, 0.48] });
    roofA.castShadow = roofB.castShadow = true;
    box(g, w + 0.8, 0.12, 0.24, 0, roofY + 0.5, 0, M.black, { cast: false });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) box(g, 0.2, 0.3, d * (1 - i * 0.2), s * w / 2, h + 0.22 + i * 0.28, 0, wallMat, { cast: false });
    }
    if (style === 'farm' || style === 'village') box(g, 0.6, 2, 0.6, w * 0.3, h + 1, -d * 0.2, M.concrete);

    // porch for the farmhouse
    if (style === 'farm') {
      box(g, 2.5, 0.18, 4.2, fx + 1.2, 0.12, 0, M.wood, { cast: true });
      box(g, 0.18, 2.3, 0.18, fx + 2.4, 1.2, -1.55, M.wood);
      box(g, 0.18, 2.3, 0.18, fx + 2.4, 1.2, 1.55, M.wood);
      box(g, 3.2, 0.1, 4.6, fx + 1.2, 2.42, 0, M.roof, { rot: [0, 0, 0.08] });
    }

    if (lightInterior) {
      const lamp = new THREE.PointLight(0xffb35c, style === 'farm' ? 12 : 7, 12, 2);
      lamp.position.set(0, h - 0.35, 0);
      g.add(lamp);
      lights.push(lamp);
    }

    // furniture
    if (style === 'farm') furnishFarm(g, w, d, h, side);
    else if (style === 'village') furnishHouse(g, w, d, style);
    else if (style === 'radio') furnishRadio(g, w, d);
    return g;
  }

  function table(g, x, z, w = 2, d = 1.1, h = 0.76) {
    box(g, w, 0.08, d, x, h, z, M.wood);
    for (const sx of [-1, 1]) for (const sz of [-1, 1])
      box(g, 0.08, h, 0.08, x + sx * (w * 0.42), h / 2, z + sz * (d * 0.38), M.darkWood, { cast: false });
  }

  function chair(g, x, z, rot = 0) {
    const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = rot; g.add(c);
    box(c, 0.46, 0.06, 0.44, 0, 0.45, 0, M.wood);
    box(c, 0.46, 0.62, 0.05, 0, 0.78, 0.2, M.wood);
    box(c, 0.38, 0.45, 0.36, 0, 0.22, 0, M.darkWood, { cast: false });
  }

  function plate(g, x, z, y = 0.79) {
    box(g, 0.26, 0.018, 0.26, x, y, z, M.white, { cast: false });
  }

  function bed(g, x, z, rot = 0) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = rot; g.add(b);
    box(b, 1.4, 0.3, 2.1, 0, 0.3, 0, M.darkWood);
    box(b, 1.3, 0.18, 2, 0, 0.5, 0, M.canvas, { cast: false });
    box(b, 1.22, 0.06, 1.2, 0, 0.61, -0.2, M.cloth, { cast: false });
    box(b, 0.6, 0.12, 0.35, 0, 0.62, 0.75, M.white, { cast: false });
    box(b, 1.45, 0.7, 0.08, 0, 0.82, 1.05, M.darkWood);
  }

  function furnishHouse(g, w, d, style) {
    table(g, w * 0.18, 0.1, 1.8, 1.0);
    plate(g, w * 0.12, 0.1); plate(g, w * 0.24, 0.1);
    chair(g, w * 0.05, 0.14, 1.4); chair(g, w * 0.31, 0.12, -1.4);
    bed(g, -w * 0.2, d * 0.22);
    box(g, 1.6, 0.8, 0.5, -w * 0.25, 0.5, -d * 0.28, M.darkWood);
    box(g, 1.3, 0.02, 0.4, -w * 0.25, 1.13, -d * 0.28, M.concrete, { cast: false });
    box(g, 0.6, 0.5, 0.5, w * 0.3, 0.3, d * 0.27, M.canvas);
  }

  function furnishFarm(g, w, d, h, side) {
    table(g, w * 0.18, -d * 0.06, 2.2, 1.2);
    plate(g, w * 0.1, -d * 0.06); plate(g, w * 0.27, -d * 0.06);
    box(g, 0.08, 0.17, 0.08, w * 0.14, 0.92, -d * 0.06, M.white, { cast: false });
    chair(g, w * 0.02, -d * 0.03, 1.35); chair(g, w * 0.36, -d * 0.03, -1.35);

    // fridge with a child drawing
    box(g, 0.85, 1.9, 0.75, -w * 0.36, 1.0, -d * 0.16, M.white);
    box(g, 0.87, 0.02, 0.77, -w * 0.36, 1.66, -d * 0.16, M.black, { cast: false });
    const drawing = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.55), makeDrawingMaterial(renderer));
    drawing.position.set(-w * 0.36 + side * 0.44, 1.24, -d * 0.16);
    drawing.rotation.y = side * Math.PI / 2;
    g.add(drawing);

    // living room
    box(g, 2.4, 0.5, 0.9, w * 0.05, 0.48, d * 0.24, M.cloth);
    box(g, 2.4, 0.7, 0.18, w * 0.05, 0.9, d * 0.3, M.cloth);
    box(g, 0.7, 1.5, 1.6, -w * 0.4, 0.75, d * 0.2, M.concrete);
    box(g, 0.3, 0.7, 0.9, -w * 0.4 + 0.4, 0.55, d * 0.2, M.black, { cast: false });
    box(g, 2.6, 0.015, 1.4, 0, 0.17, d * 0.12, M.canvas, { cast: false });

    // bedroom partition and child's room
    box(g, 0.16, 2.9, 4.2, w * 0.12, 1.6, d * 0.16, M.wallpaper);
    bed(g, -w * 0.28, d * 0.28);
    box(g, 1.2, 0.35, 1.8, w * 0.31, 0.35, d * 0.3, M.wood);
    box(g, 1.15, 0.16, 1.7, w * 0.31, 0.58, d * 0.3, M.canvas, { cast: false });
    box(g, 0.5, 0.1, 0.3, w * 0.31, 0.68, d * 0.12, M.white, { cast: false });
    box(g, 0.3, 0.2, 0.3, w * 0.2, 0.2, d * 0.4, M.amber);
    box(g, 1.25, 1.9, 0.55, w * 0.4, 1.0, d * 0.4, M.darkWood);
    box(g, 0.03, 0.6, 0.03, w * 0.18, 0.6, -d * 0.1, M.black, { cast: false });
  }

  function furnishRadio(g, w, d) {
    table(g, w * 0.18, -d * 0.05, 2.0, 1.0);
    box(g, 0.52, 0.3, 0.3, w * 0.33, 0.96, -d * 0.05, M.darkWood);
    box(g, 0.25, 0.1, 0.01, w * 0.33, 0.99, -d * 0.05 - 0.155, M.emissive, { cast: false });
    box(g, 0.13, 0.18, 0.01, w * 0.36, 0.96, -d * 0.05 - 0.155, M.black, { cast: false });
    box(g, 1.4, 2.4, 0.4, -w * 0.25, 1.2, -d * 0.3, M.darkWood);
    box(g, 0.6, 0.5, 0.6, w * 0.18, 0.3, d * 0.25, M.canvas);
  }

  // ------------------------------------------------------------------ garage / shed
  function garage() {
    const x = 15, z = 102, w = 10, d = 8, h = 3.4;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.name = 'Harlow Garage'; group.add(g);

    box(g, w + 0.5, 0.12, d + 0.5, 0, 0.06, 0, M.concrete);
    box(g, w, 0.04, d, 0, 0.13, 0, M.concrete, { cast: false });
    wall(g, w / 2, h / 2 + 0.15, 0, 0.22, h, d, M.plaster); // back
    wall(g, 0, h / 2 + 0.15, -d / 2, w, h, 0.22, M.plaster);
    wall(g, 0, h / 2 + 0.15, d / 2, w, h, 0.22, M.plaster);
    // open front header
    box(g, w, 0.4, 0.3, 0, h - 0.2, -d / 2, M.rust);
    box(g, 0.3, h, 0.3, -w / 2, h / 2, -d / 2, M.rust);
    col(x - w / 2, z - d / 2, 0.3, 0.3);
    box(g, w + 0.4, 0.1, d + 0.6, 0, h + 0.2, 0, M.roof, { rot: [0.03, 0, 0] });
    for (let i = 0; i < 9; i++) box(g, w - 0.5, 0.02, 0.05, 0, h - 0.22 + i * 0.045, -d / 2 - 0.2, M.black, { cast: false });

    // interior light and workbench
    const lamp = new THREE.PointLight(0xffb45c, 28, 18, 2);
    lamp.position.set(0, h - 0.3, 0); g.add(lamp); lights.push(lamp);
    box(g, 6.2, 0.12, 1.0, 0, 0.65, d / 2 - 0.7, M.wood);
    box(g, 0.12, 0.6, 0.9, -2.7, 0.32, d / 2 - 0.7, M.darkWood);
    box(g, 0.12, 0.6, 0.9, 2.7, 0.32, d / 2 - 0.7, M.darkWood);
    box(g, 5.6, 1.6, 0.1, 0, 1.65, d / 2 - 0.2, M.darkWood);
    for (let i = 0; i < 9; i++) box(g, 0.05, rand(0.25, 0.55), 0.04, -2.4 + i * 0.6, 1.55, d / 2 - 0.15, M.metal, { cast: false, rot: [0, 0, rand(-0.12, 0.12)] });

    // tyres, hoist, covered shape
    for (let i = 0; i < 4; i++) {
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.14, 7, 12), M.tyre);
      tire.rotation.x = Math.PI / 2; tire.position.set(-3.6, 0.18 + i * 0.17, -1.7); tire.castShadow = true; g.add(tire);
    }
    box(g, 0.14, 3.1, 0.14, -2.9, 1.6, -1.8, M.rust);
    box(g, 0.14, 3.1, 0.14, 2.9, 1.6, -1.8, M.rust);
    box(g, 5.9, 0.16, 0.16, 0, 3.1, -1.8, M.rust);
    box(g, 1.8, 1.1, 2.6, 3.2, 0.6, 0.4, M.tarp, { rot: [0, 0.1, 0] });
    // oil stains
    for (let i = 0; i < 4; i++) {
      const stain = new THREE.Mesh(new THREE.CircleGeometry(rand(0.3, 0.8), 12), new THREE.MeshBasicMaterial({ color: 0x090a09, transparent: true, opacity: 0.45 }));
      stain.rotation.x = -Math.PI / 2; stain.position.set(rand(-3, 3), 0.145, rand(-2, 2)); g.add(stain);
    }

    // THE BATTERY + FUEL CAN — visually marked
    const battery = createPickupVisual('battery');
    battery.position.set(-1.7, 1.0, d / 2 - 0.7);
    g.add(battery);
    addPickup('battery', 'battery', battery, new THREE.Vector3(x - 1.7, 1.0, z + d / 2 - 0.7), { quest: true });

    const fuel = createPickupVisual('fuel');
    fuel.position.set(1.4, 1.0, d / 2 - 0.7);
    g.add(fuel);
    addPickup('fuel', 'fuel', fuel, new THREE.Vector3(x + 1.4, 1.0, z + d / 2 - 0.7), { quest: true });

    const kit = createPickupVisual('repair');
    kit.position.set(3.2, 0.8, d / 2 - 0.7); g.add(kit);
    addPickup('repair_kit_garage', 'repair', kit, new THREE.Vector3(x + 3.2, 0.8, z + d / 2 - 0.7), {});

    const scrap = createPickupVisual('scrap');
    scrap.position.set(-3.5, 0.2, 0.3); g.add(scrap);
    addPickup('scrap_garage', 'scrap', scrap, new THREE.Vector3(x - 3.5, 0.2, z + 0.3), {});

    addNote(new THREE.Vector3(x + 2.1, 1.7, z + d / 2 - 0.15), 'Mechanic\'s note', 'garage_note');
    return g;
  }

  function shed() {
    const x = -13, z = 58, w = 4.6, d = 3.6, h = 2.4;
    const g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    box(g, w, 0.1, d, 0, 0.1, 0, M.concrete);
    wall(g, 0, h / 2, -d / 2, w, h, 0.16, M.wood);
    wall(g, w / 2, h / 2, 0, 0.16, h, d, M.wood);
    wall(g, -w / 2, h / 2, 0, 0.16, h, d, M.wood);
    box(g, w, 0.1, d, 0, h, 0, M.roof, { rot: [0.08, 0, 0] });
    box(g, 0.9, 2.2, 0.06, w * 0.15, 1.1, d / 2 + 0.03, M.darkWood, { rot: [0, 0.3, 0.1] });
    for (let i = 0; i < 3; i++) {
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.12, 7, 12), M.tyre);
      tire.rotation.x = Math.PI / 2; tire.position.set(-1.2, 0.18 + i * 0.16, -0.9); g.add(tire);
    }
    const rubber = createPickupVisual('rubber');
    rubber.position.set(1.1, 0.45, 0.8); g.add(rubber);
    addPickup('rubber_shed', 'rubber', rubber, new THREE.Vector3(x + 1.1, 0.45, z + 0.8), {});
    for (let i = 0; i < 12; i++) {
      const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.06, 4), M.bush);
      leaf.rotation.x = -Math.PI / 2; leaf.position.set(rand(-2, 2), 0.06, rand(-1.5, 1.5)); g.add(leaf);
    }
  }

  function barn() {
    const x = -38, z = 252, w = 11, d = 15, h = 6;
    const g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
    box(g, w, 0.1, d, 0, 0.08, 0, M.concrete);
    wall(g, 0, h / 2, d / 2, w, h, 0.2, M.wood);
    wall(g, -w / 2, h / 2, 0, 0.2, h, d, M.wood);
    wall(g, w / 2, h / 2, 0, 0.2, h, d, M.wood);
    box(g, w, 0.6, 0.2, 0, h - 0.3, -d / 2, M.wood);
    box(g, w * 0.55, h, 0.2, -w * 0.24, h / 2, -d / 2, M.wood);
    box(g, w * 0.55, h, 0.2, w * 0.24, h / 2, -d / 2, M.wood);
    box(g, w * 0.6, 0.12, d * 1.05, -w * 0.28, h + 0.5, 0, M.roof, { rot: [0, 0, 0.32] });
    box(g, w * 0.6, 0.12, d * 0.95, w * 0.3, h + 0.2, 0.5, M.roof, { rot: [0.1, 0, -0.65] });
    for (let i = 0; i < 6; i++) box(g, 1.5, 0.85, 1, -2.5 + (i % 3) * 1.8, 0.55 + (i / 3 | 0) * 0.9, 3.8, M.canvas);
    box(g, 0.3, 0.3, 4.2, -2.6, 0.7, -1.5, M.darkWood, { rot: [0.08, 0.4, 0] });
    box(g, 0.1, 2.6, 0.1, 4.2, 1.3, 2.4, M.wood);
    box(g, 0.1, 2.6, 0.1, 4.9, 1.3, 2.4, M.wood);
    for (let i = 0; i < 6; i++) box(g, 0.8, 0.05, 0.05, 4.55, 0.4 + i * 0.4, 2.4, M.wood, { cast: false });
  }

  function waterTower() {
    const g = new THREE.Group(); g.position.set(30, 0, 98); group.add(g);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.6;
      const leg = box(g, 0.2, 9, 0.2, Math.cos(a) * 2.4, 4.5, Math.sin(a) * 2.4, M.rust, { rot: [Math.sin(a) * 0.05, 0, Math.cos(a) * 0.05] });
      leg.castShadow = true;
    }
    for (let i = 0; i < 3; i++) {
      box(g, 4.6 - i * 0.7, 0.08, 0.08, 0, 2.5 + i * 2.1, 0, M.rust, { rot: [0, Math.PI / 4, 0], cast: false });
      box(g, 4.6 - i * 0.7, 0.08, 0.08, 0, 2.5 + i * 2.1, 0, M.rust, { rot: [0, -Math.PI / 4, 0], cast: false });
    }
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.1, 3.4, 16), M.rust);
    tank.position.y = 10.2; tank.castShadow = true; g.add(tank);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.3, 16), M.roof);
    roof.position.y = 12.3; g.add(roof);
  }

  function windmill() {
    const g = new THREE.Group(); g.position.set(-38, 0, 207); group.add(g);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.5;
      box(g, 0.12, 6.5, 0.12, Math.cos(a) * 0.9, 3.2, Math.sin(a) * 0.9, M.rust, { rot: [Math.cos(a) * 0.08, 0, -Math.sin(a) * 0.08] });
    }
    box(g, 0.4, 0.4, 1.2, 0, 6.3, 0, M.rust);
    const blades = new THREE.Group(); blades.position.set(0, 6.4, -0.5); g.add(blades);
    for (let i = 0; i < 12; i++) {
      const b = box(blades, 0.18, 2.1, 0.04, 0, 1.0, 0, M.rust, { cast: false });
      b.rotation.z = i * Math.PI / 6;
      b.position.set(Math.sin(i * Math.PI / 6) * 1.05, Math.cos(i * Math.PI / 6) * 1.05, 0);
    }
    blades.userData.spin = true; markerAnims.push(blades);
  }

  // ------------------------------------------------------------------ camp
  function camp() {
    const g = new THREE.Group(); g.name = 'Campsite'; group.add(g);

    // tent
    const tarpA = box(g, 1.8, 0.04, 3.0, 10.25, 0.85, 1.7, M.tarp, { rot: [0, 0, 0.85] });
    const tarpB = box(g, 1.8, 0.04, 3.0, 11.75, 0.85, 1.7, M.tarp, { rot: [0, 0, -0.85] });
    box(g, 2.2, 1.15, 0.04, 11, 0.6, 3.18, M.tarp);
    box(g, 0.07, 2.0, 3.2, 11, 1.0, 1.7, M.darkWood, { cast: false });
    box(g, 2.1, 0.03, 2.8, 11, 0.06, 1.7, M.cloth, { cast: false });
    box(g, 0.85, 0.14, 1.9, 11.1, 0.18, 1.55, M.cloth);
    box(g, 0.55, 0.12, 0.33, 11.1, 0.28, 2.35, M.canvas, { cast: false });
    box(g, 2.5, 0.02, 2.8, 11, 0.025, 1.7, M.dirt, { cast: false });

    // campfire
    const fire = new THREE.Group(); fire.position.set(7.4, 0, 3.6); g.add(fire);
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.1, 0.18), 0), M.rock);
      stone.position.set(Math.cos(a) * 0.9, 0.1, Math.sin(a) * 0.9); stone.castShadow = true; fire.add(stone);
    }
    for (let i = 0; i < 4; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.2, 6), M.bark);
      log.position.y = 0.16 + i * 0.03; log.rotation.z = Math.PI / 2; log.rotation.y = i * 1.3; log.castShadow = true; fire.add(log);
    }
    const embers = new THREE.Mesh(new THREE.CircleGeometry(0.6, 10), new THREE.MeshBasicMaterial({ color: 0x2a1608 }));
    embers.rotation.x = -Math.PI / 2; embers.position.y = 0.08; fire.add(embers);
    const flameGroup = new THREE.Group(); flameGroup.position.y = 0.22; fire.add(flameGroup);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
    const flames = [];
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(rand(0.18, 0.35), rand(0.5, 0.9), 5), flameMat);
      f.position.set(rand(-0.15, 0.15), 0.4 + i * 0.12, rand(-0.15, 0.15)); flameGroup.add(f); flames.push(f);
    }
    const fireLight = new THREE.PointLight(0xff8a3d, 8, 13, 2); fireLight.position.set(0, 0.8, 0); fire.add(fireLight);
    lights.push(fireLight);
    campfires.push({ fire, flames, light: fireLight, phase: rand(0, 10) });
    addInteractable('campfire_warm', fire, 'WARM YOURSELF BY THE FIRE', 3.1, { kind: 'campfire' });

    // logs, pot, chair
    for (const [x, z, rot] of [[5.8, 2.4, 0.4], [8.9, 2.0, -0.2], [5.9, 5.3, 0.2]]) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 2.0, 7), M.bark);
      log.rotation.z = Math.PI / 2; log.rotation.y = rot; log.position.set(x, 0.22, z); log.castShadow = true; g.add(log);
    }
    box(g, 0.4, 0.2, 0.4, 8.1, 0.45, 4.8, M.black);
    box(g, 0.3, 0.4, 0.3, 5.9, 0.28, 4.8, M.darkWood);

    // backpack + first note
    const pack = new THREE.Group(); pack.position.set(10.3, 0.25, -5.4); g.add(pack);
    box(pack, 0.46, 0.6, 0.3, 0, 0, 0, M.tarp);
    box(pack, 0.5, 0.16, 0.34, 0, 0.27, -0.03, M.cloth, { cast: false });
    box(pack, 0.06, 0.5, 0.05, -0.18, 0, -0.17, M.cloth, { cast: false });
    box(pack, 0.06, 0.5, 0.05, 0.18, 0, -0.17, M.cloth, { cast: false });
    addInteractable('camp_note', pack, 'READ THE TORN PAGE', 2.8, { kind: 'note', entry: 'note_camp' });

    const water = createPickupVisual('water'); water.position.set(9.5, 0.32, -6.2); g.add(water);
    addPickup('water_camp', 'water', water, new THREE.Vector3(9.5, 0.32, -6.2), {});

    // small radio by the tent? no, radio is in Harlow house

    // campsite sign
    sign('EDEN', '1 000 KM', 13.4, -10.6, 0.15, M.signEden, 3.4, 1.25);
    // sleeping bag interaction
    const bag = new THREE.Group(); bag.position.set(11.1, 0.2, 1.2); g.add(bag);
    box(bag, 0.8, 0.12, 1.8, 0, 0, 0, M.cloth);
    addInteractable('sleep', bag, 'SLEEP UNTIL MORNING', 2.8, { kind: 'sleep' });

    // firewood
    for (let i = 0; i < 5; i++) box(g, 0.6, 0.2, 0.2, 9.5 + i * 0.25, 0.1, -1.3, M.bark, { rot: [0, i * 0.2, 0] });
  }

  // ------------------------------------------------------------------ items / interaction
  function addInteractable(id, object, prompt, range, data = {}) {
    const entry = { id, object, prompt, range, ...data };
    object.userData.interactable = entry;
    interactables.push(entry);
    return entry;
  }

  function addPickup(id, type, object, position, opts = {}) {
    const p = {
      id, type, object, position, taken: false, quest: opts.quest || false,
      baseY: position.y, phase: rand(0, 10),
      label: pickupLabel(type),
    };
    pickups.push(p);
    addInteractable(id, object, `TAKE ${p.label.toUpperCase()}`, 3.2, { kind: 'pickup', pickup: p });
    if (p.quest) {
      const beacon = createBeacon();
      beacon.position.copy(position).add(new THREE.Vector3(0, 0, 0));
      group.add(beacon);
      p.beacon = beacon;
      markerAnims.push(beacon);
      object.userData.beacon = beacon;
      if (p.quest) {
        const tag = makeTextSprite(pickupLabel(type), { color: '#f0d77d', size: 44 });
        tag.position.set(0, 3.2, 0);
        tag.scale.set(3.2, 0.9, 1);
        beacon.add(tag);
        beacon.userData.tag = tag;
      }
    } else {
      const glow = new THREE.Mesh(
        new THREE.RingGeometry(0.28, 0.4, 18),
        new THREE.MeshBasicMaterial({ color: 0xe8d9a0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      glow.rotation.x = -Math.PI / 2; glow.position.copy(position); glow.position.y = 0.03; gadd(glow);
      p.glow = glow;
    }
    return p;
  }

  function gadd(obj) { group.add(obj); }

  function pickupLabel(type) {
    return ({ battery: 'TRUCK BATTERY', fuel: 'FUEL CAN', water: 'WATER BOTTLE', food: 'CANNED FOOD', scrap: 'SCRAP METAL', rubber: 'RUBBER', repair: 'REPAIR KIT', photo: 'PHOTOGRAPH', note: 'NOTE' }[type] || type);
  }

  function createPickupVisual(type) {
    const g = new THREE.Group();
    if (type === 'battery') {
      box(g, 0.38, 0.26, 0.24, 0, 0, 0, M.black);
      box(g, 0.3, 0.03, 0.05, 0, 0.15, 0, M.amber, { cast: false });
      for (const s of [-1, 1]) {
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 7), M.metal);
        t.position.set(s * 0.11, 0.16, 0); g.add(t);
      }
    } else if (type === 'fuel') {
      box(g, 0.28, 0.42, 0.18, 0, 0, 0, M.red);
      box(g, 0.2, 0.04, 0.05, 0, 0.24, 0, M.darkMetal, { cast: false });
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 7), M.black);
      cap.position.set(0.09, 0.24, 0); g.add(cap);
    } else if (type === 'water') {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.3, 9), M.metal);
      b.castShadow = true; g.add(b);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 8), M.black);
      cap.position.y = 0.17; g.add(cap);
    } else if (type === 'food') {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 9), M.rust);
      c.castShadow = true; g.add(c);
      const label = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.08, 9), M.canvas);
      g.add(label);
    } else if (type === 'scrap') {
      box(g, 0.38, 0.03, 0.24, 0, 0, 0, M.rust, { rot: [0.12, 0.35, 0.05] });
      box(g, 0.28, 0.03, 0.18, 0.04, 0.04, 0, M.metal, { rot: [-0.1, 0.9, -0.06] });
    } else if (type === 'rubber') {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.07, 6, 12), M.tyre);
      r.rotation.x = Math.PI / 2; g.add(r);
    } else if (type === 'repair') {
      box(g, 0.4, 0.25, 0.28, 0, 0, 0, M.red);
      box(g, 0.2, 0.01, 0.05, 0, 0.13, 0, M.white, { cast: false });
      box(g, 0.05, 0.01, 0.18, 0, 0.13, 0, M.white, { cast: false });
      box(g, 0.18, 0.03, 0.03, 0, 0.28, 0, M.black, { cast: false });
    } else if (type === 'photo') {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.27), makePhotoMaterial(renderer));
      p.rotation.x = -Math.PI / 2; p.position.y = 0.01; g.add(p);
    } else if (type === 'note') {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.34), M.paper);
      p.rotation.x = -Math.PI / 2; p.position.y = 0.01; g.add(p);
    } else if (type === 'cassette') {
      box(g, 0.26, 0.16, 0.045, 0, 0, 0, M.black);
      box(g, 0.2, 0.1, 0.05, 0, 0.01, 0.001, M.canvas, { cast: false });
      for (const sx of [-0.06, 0.06]) {
        const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.052, 10), M.white);
        reel.rotation.x = Math.PI / 2; reel.position.set(sx, 0.01, 0); g.add(reel);
      }
    } else if (type === 'letter') {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.2), M.paper);
      p.rotation.x = -Math.PI / 2; p.position.y = 0.01; g.add(p);
      const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.08), M.canvas);
      flap.rotation.x = -Math.PI / 2; flap.position.set(0, 0.014, -0.055); g.add(flap);
    } else if (type === 'old_map') {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), M.paper);
      p.rotation.x = -Math.PI / 2; p.position.y = 0.01; g.add(p);
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.24), M.rust);
      line.rotation.x = -Math.PI / 2; line.position.set(0.02, 0.014, 0.01); line.rotation.z = -0.2; g.add(line);
    }
    return g;
  }

  function createBeacon() {
    const g = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 8.5, 6, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xe7c45a, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide })
    );
    beam.position.y = 4.2; g.add(beam);
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshBasicMaterial({ color: 0xf2cf68 }));
    diamond.position.y = 6.8; g.add(diamond); g.userData.diamond = diamond;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.4, 20),
      new THREE.MeshBasicMaterial({ color: 0xe7c45a, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; g.add(ring);
    return g;
  }

  function addNote(position, title, entry, parent = group) {
    const g = new THREE.Group(); g.position.copy(position); parent.add(g);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), M.paper);
    paper.rotation.y = Math.PI / 2; g.add(paper);
    addInteractable('note_' + entry, g, 'READ THE NOTE', 2.8, { kind: 'note', entry });
    return g;
  }

  // ------------------------------------------------------------------ signs and roadside
  function sign(label, sub, x, z, rotY, mat, w, h) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; group.add(g);
    box(g, 0.08, 2.2, 0.08, -w * 0.35, 1.1, 0, M.rust);
    box(g, 0.08, 2.2, 0.08, w * 0.35, 1.1, 0, M.rust);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    face.position.y = 2.1; g.add(face);
    face.castShadow = true;
  }

  function powerLines() {
    const poles = [];
    for (let i = 0; i < 8; i++) {
      const z = -20 + i * 46;
      const pole = new THREE.Group(); pole.position.set(8.5, 0, z); group.add(pole);
      box(pole, 0.12, 8, 0.12, 0, 4, 0, M.rust);
      box(pole, 0.08, 0.08, 2.2, 0, 7.3, 0, M.rust, { cast: false });
      poles.push(new THREE.Vector3(8.5, 7.4, z));
      // insulators
      for (const s of [-1, 1]) {
        const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.16, 6), M.white);
        ins.position.set(8.5, 7.5, z + s * 0.9); group.add(ins);
      }
    }
    const wireMat = new THREE.LineBasicMaterial({ color: 0x161714, transparent: true, opacity: 0.9 });
    for (let i = 0; i < poles.length - 1; i++) {
      for (const off of [-0.9, 0, 0.9]) {
        const pts = [];
        const a = poles[i], b = poles[i + 1];
        for (let k = 0; k <= 12; k++) {
          const t = k / 12;
          pts.push(new THREE.Vector3(a.x, a.y - Math.sin(t * Math.PI) * 0.7, lerp(a.z + off, b.z + off, t)));
        }
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat);
        group.add(line);
      }
    }
  }

  function fences() {
    for (const [x, z0, z1] of [[-7.5, 25, 55], [8.5, 45, 70], [-8.5, 185, 205]]) {
      for (let z = z0; z < z1; z += 2.6) {
        box(group, 0.1, 1.1, 0.1, x, 0.55, z, M.wood, { cast: true });
        box(group, 0.06, 0.08, 2.6, x, 0.8, z + 1.3, M.wood, { cast: false });
        box(group, 0.06, 0.06, 2.6, x, 0.45, z + 1.3, M.wood, { cast: false });
      }
    }
  }

  function abandonedCar() {
    const g = new THREE.Group(); g.position.set(4.6, 0.1, 160); g.rotation.y = 0.35; group.add(g);
    box(g, 1.8, 0.45, 3.8, 0, 0.55, 0, M.rust);
    box(g, 1.6, 0.6, 1.8, 0, 1.0, 0.1, M.rust);
    box(g, 1.45, 0.36, 0.03, 0, 1.05, 1.02, M.window, { cast: false, rot: [-0.2, 0, 0] });
    for (const s of [-1, 1]) box(g, 0.03, 0.36, 1.35, s * 0.81, 1.05, 0.1, M.window, { cast: false });
    box(g, 0.6, 0.35, 0.24, 1.3, 0.2, -1.8, M.seat, { rot: [0, 0.5, 0] });
    for (const [x, z] of [[-0.85, 1.25], [0.85, -1.25]]) {
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.12, 6, 10), M.tyre);
      tire.rotation.x = Math.PI / 2; tire.position.set(x, 0.28, z); g.add(tire);
    }
    // luggage
    box(g, 0.6, 0.35, 0.28, -1.4, 0.2, -1.3, M.canvas, { rot: [0, 0.4, 0] });
    addNote(new THREE.Vector3(4.6, 0.75, 158.7), 'Old suitcases', 'suitcase_note');
  }

  function fuelStation() {
    const g = new THREE.Group(); g.position.set(10.5, 0, 140); group.add(g);
    box(g, 3.2, 0.08, 2.6, 0, 0.04, 0, M.concrete);
    box(g, 0.6, 1.7, 0.45, 0, 0.9, 0, M.rust);
    box(g, 0.42, 0.5, 0.02, 0, 1.25, -0.24, M.black, { cast: false });
    const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.4, 6), M.black);
    hose.rotation.z = 0.15; hose.position.set(0.45, 0.8, 0); g.add(hose);
    box(g, 3.6, 0.1, 2.8, 0, 2.5, 0, M.rust, { rot: [-0.07, 0, 0] });
  }

  function shrine() {
    const g = new THREE.Group(); g.position.set(-8.4, 0.02, 185); group.add(g);
    box(g, 0.08, 1.8, 0.08, 0, 0.9, 0, M.darkWood, { rot: [0.03, 0.1, 0] });
    box(g, 0.8, 0.08, 0.08, 0, 1.3, 0, M.darkWood, { rot: [0, 0, 0.08] });
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.08, 0.16), 0), M.rock);
      s.position.set(rand(-0.4, 0.4), 0.1, rand(-0.25, 0.25)); s.castShadow = true; g.add(s);
    }
    for (let i = 0; i < 4; i++) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, rand(0.2, 0.35), 4), M.pine);
      stem.position.set(rand(-0.2, 0.2), 0.25, rand(-0.15, 0.15)); stem.rotation.z = rand(-0.3, 0.3); g.add(stem);
    }
    box(g, 0.16, 0.2, 0.02, 0.2, 0.8, 0, M.paper, { cast: false, rot: [0, 0.3, 0.05] });
    addNote(new THREE.Vector3(-8.4, 0.6, 184.8), 'Folded note', 'shrine_note');
  }

  // ------------------------------------------------------------------ vegetation
  function vegetation() {
    // trees
    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.2, 2.4, 5);
    trunkGeo.translate(0, 1.2, 0);
    const coneGeo = new THREE.ConeGeometry(1.35, 4.2, 7);
    coneGeo.translate(0, 3.1, 0);
    const count = 330;
    const trunks = new THREE.InstancedMesh(trunkGeo, M.bark, count);
    const cones = new THREE.InstancedMesh(coneGeo, M.pine, count);
    trunks.castShadow = cones.castShadow = true;
    trunks.receiveShadow = cones.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let placed = 0;
    for (let attempt = 0; attempt < count * 8 && placed < count; attempt++) {
      const z = rand(-45, 330);
      const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(32, 190);
      if (Math.abs(x) < 34) continue;
      if (nearPad(x, z, 12)) continue;
      const s = rand(0.65, 1.65);
      const y = heightAt(x, z);
      dummy.position.set(x, y, z);
      dummy.rotation.y = rand(0, Math.PI * 2);
      dummy.scale.set(s, s * rand(0.85, 1.25), s);
      dummy.updateMatrix();
      trunks.setMatrixAt(placed, dummy.matrix);
      cones.setMatrixAt(placed, dummy.matrix);
      const tint = new THREE.Color().setHSL(rand(0.23, 0.31), rand(0.25, 0.45), rand(0.18, 0.32));
      cones.setColorAt(placed, tint);
      placed++;
    }
    trunks.count = cones.count = placed;
    group.add(trunks, cones);

    // near tree line frames the valley and keeps the camp from feeling empty
    const nearCount = 90;
    const nearTrunks = new THREE.InstancedMesh(trunkGeo, M.bark, nearCount);
    const nearCones = new THREE.InstancedMesh(coneGeo, M.pineLight, nearCount);
    nearTrunks.castShadow = nearCones.castShadow = true;
    nearTrunks.receiveShadow = nearCones.receiveShadow = true;
    let nearPlaced = 0;
    for (let attempt = 0; attempt < nearCount * 8 && nearPlaced < nearCount; attempt++) {
      const z = rand(-35, 300);
      const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(19, 52);
      if (nearPad(x, z, 10)) continue;
      if (Math.abs(x) < 17) continue;
      const s = rand(0.5, 1.15);
      const y = heightAt(x, z);
      dummy.position.set(x, y, z);
      dummy.rotation.y = rand(0, 6);
      dummy.scale.set(s, s * rand(0.8, 1.2), s);
      dummy.updateMatrix();
      nearTrunks.setMatrixAt(nearPlaced, dummy.matrix);
      nearCones.setMatrixAt(nearPlaced, dummy.matrix);
      nearCones.setColorAt(nearPlaced, new THREE.Color().setHSL(rand(0.23, 0.3), rand(0.28, 0.5), rand(0.2, 0.36)));
      nearPlaced++;
    }
    nearTrunks.count = nearCones.count = nearPlaced;
    group.add(nearTrunks, nearCones);

    // bushes and rocks
    const bushGeo = new THREE.IcosahedronGeometry(0.7, 0);
    const bushCount = 130;
    const bushes = new THREE.InstancedMesh(bushGeo, M.bush, bushCount);
    bushes.castShadow = true; bushes.receiveShadow = true;
    for (let i = 0; i < bushCount; i++) {
      const z = rand(-30, 300); const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(12, 60);
      dummy.position.set(x, heightAt(x, z) + 0.4, z);
      dummy.rotation.set(rand(0, 1), rand(0, 6), rand(0, 1));
      dummy.scale.setScalar(rand(0.5, 1.6));
      dummy.updateMatrix(); bushes.setMatrixAt(i, dummy.matrix);
    }
    group.add(bushes);

    const rockGeo = new THREE.DodecahedronGeometry(0.55, 0);
    const rockCount = 65;
    const rocks = new THREE.InstancedMesh(rockGeo, M.rock, rockCount);
    rocks.castShadow = true; rocks.receiveShadow = true;
    for (let i = 0; i < rockCount; i++) {
      const z = rand(-20, 300); const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(14, 100);
      dummy.position.set(x, heightAt(x, z) + 0.15, z);
      dummy.rotation.set(rand(0, 3), rand(0, 6), rand(0, 3));
      dummy.scale.set(rand(0.4, 1.8), rand(0.3, 1.1), rand(0.4, 1.8));
      dummy.updateMatrix(); rocks.setMatrixAt(i, dummy.matrix);
    }
    group.add(rocks);

    // grass tufts
    const bladeGeo = new THREE.ConeGeometry(0.06, 0.55, 3);
    bladeGeo.translate(0, 0.275, 0);
    const bladeCount = 1900;
    const grass = new THREE.InstancedMesh(bladeGeo, M.pineLight, bladeCount);
    grass.receiveShadow = true;
    for (let i = 0; i < bladeCount; i++) {
      const z = rand(-30, 300); const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(4.5, 45);
      dummy.position.set(x, heightAt(x, z), z);
      dummy.rotation.y = rand(0, 6);
      dummy.scale.set(rand(0.5, 1.4), rand(0.5, 1.6), rand(0.5, 1.4));
      dummy.updateMatrix(); grass.setMatrixAt(i, dummy.matrix);
    }
    group.add(grass);

    // distant mountains
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      const r = 235 + rand(-20, 45);
      const x = Math.cos(a) * r, z = 135 + Math.sin(a) * r;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(rand(55, 105), rand(35, 75), 5), new THREE.MeshStandardMaterial({ color: 0x3f4a42, roughness: 1, flatShading: true }));
      cone.position.set(x, -7, z); cone.rotation.y = rand(0, 6); group.add(cone);
    }

    // birds
    for (let i = 0; i < 7; i++) {
      const bird = new THREE.Group();
      const wing = new THREE.BufferGeometry();
      wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.6, 0.12, 0, 0, 0, 0.3], 3));
      const mat = new THREE.MeshBasicMaterial({ color: 0x202521, side: THREE.DoubleSide });
      const m1 = new THREE.Mesh(wing, mat); const m2 = new THREE.Mesh(wing, mat);
      m2.scale.x = -1; bird.add(m1, m2);
      bird.userData = { radius: rand(30, 90), speed: rand(0.02, 0.06), phase: rand(0, 6), y: rand(18, 42) };
      group.add(bird); birds.push(bird);
    }
  }

  function nearPad(x, z, extra = 0) {
    for (const [px, pz, pr] of pads) if (Math.hypot(x - px, z - pz) < pr + extra) return true;
    return false;
  }

  function buildPhysProps() {
    // a few non-interactable details
    for (let i = 0; i < 18; i++) {
      const z = rand(-20, 300); const side = Math.random() < 0.5 ? -1 : 1;
      const x = side * rand(8, 20);
      box(group, rand(0.2, 0.8), rand(0.1, 0.4), rand(0.2, 0.6), x, heightAt(x, z) + 0.2, z, M.rust, { rot: [rand(0, .4), rand(0, 6), rand(0, .3)], cast: true });
    }
  }

  // ------------------------------------------------------------------ quest markers / update
  // ------------------------------------------------------------------ downloaded CC0 model dressing
  function addAssetDetails() {
    if (!assets || !assets.models) return;
    const rng2 = mulberry32(4242);
    const box3 = new THREE.Box3();
    const flatPalette = {
      fence: 0x5b4a38, fence_gate: 0x5b4a38, fence_strong: 0x4f4233,
      fence_planks: 0x5e4d3a, fence_simple: 0x5b4a38, sign_single: 0x6b5138,
      planks: 0x7a5f42, firewood: 0x6b5138, log_pile: 0x5f4732, log_stack: 0x67503a,
      stone_pile: 0x878b84, bucket: 0x3f4a49, bottle: 0x3d5a4a, stump: 0x5a4632,
      mushrooms: 0x9a4a3a, bush_detailed: 0x3f5c3d, trail_sign: 0x6b5138,
      campfire_stand: 0x3a3c37,
    };
    const place = (name, x, z, opts = {}) => {
      const source = assets.models[name];
      if (!source) return null;
      if (!opts.flatColor && flatPalette[name]) opts.flatColor = flatPalette[name];
      if (!opts.leafColor && (name === 'tree_cone' || name === 'tree_detailed' || name === 'grass_tuft')) opts.leafColor = 0x54703f;
      const obj = source.clone(true);
      let scale = opts.scale || 1;
      if (opts.height || opts.length) {
        box3.setFromObject(obj);
        const size = box3.getSize(new THREE.Vector3());
        if (opts.length) scale = opts.length / Math.max(size.x, size.z, 0.001);
        else if (opts.height) scale = opts.height / Math.max(size.y, 0.001);
      }
      obj.scale.setScalar(scale);
      obj.rotation.y = opts.rotY ?? 0;
      obj.updateMatrixWorld(true);
      box3.setFromObject(obj);
      const center = box3.getCenter(new THREE.Vector3());
      obj.position.set(x - center.x, heightAt(x, z) - box3.min.y + (opts.yOffset || 0), z - center.z);
      obj.traverse((child) => {
        if (!child.isMesh) return;
        child.castShadow = true;
        child.receiveShadow = true;
        if (opts.leafColor) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          const mapped = mats.map((m) => {
            if (m && /leaf|grass|green/i.test(m.name || '')) {
              return new THREE.MeshStandardMaterial({ color: opts.leafColor, roughness: 0.95, metalness: 0 });
            }
            return m;
          });
          child.material = mapped.length === 1 ? mapped[0] : mapped;
        }
        if (opts.flatColor) {
          child.material = new THREE.MeshStandardMaterial({
            color: opts.flatColor,
            roughness: opts.roughness ?? 0.84,
            metalness: opts.metalness ?? 0.18,
          });
          return;
        }
        if (opts.tint) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          child.material = mats.map((m) => {
            if (!m) return m;
            const c = m.clone();
            if (c.color) c.color.multiply(new THREE.Color(opts.tint));
            c.roughness = Math.min(1, (c.roughness ?? 0.7) + 0.15);
            return c;
          });
          if (child.material.length === 1) child.material = child.material[0];
        }
      });
      group.add(obj);
      return obj;
    };

    // close tree line, using real CC0 low-poly trees
    const treeNames = ['tree_tall', 'tree_detailed', 'tree_cone', 'tree_autumn'];
    let placed = 0;
    for (let attempt = 0; attempt < 300 && placed < 34; attempt++) {
      const z = rand(-25, 295);
      const side = rng2() < 0.5 ? -1 : 1;
      const x = side * rand(15, 36);
      if (nearPad(x, z, 8)) continue;
      const h = rand(5.2, 10.5);
      place(treeNames[placed % treeNames.length], x, z, { height: h, rotY: rng2() * Math.PI * 2 });
      placed++;
    }
    // a couple of hero silhouettes framing the spawn
    place('tree_tall', 17.5, -11, { height: 9.5, rotY: 1.2 });
    place('tree_detailed', -16.5, 12, { height: 8.2, rotY: 2.3 });
    place('tree_autumn', 22, 32, { height: 7.6, rotY: 0.4 });

    // rocks
    for (let i = 0; i < 14; i++) {
      const z = rand(-10, 290); const side = rng2() < 0.5 ? -1 : 1;
      const x = side * rand(9, 40);
      place(rng2() < 0.5 ? 'rock_large' : 'rock_a', x, z, { height: rand(0.45, 1.8), rotY: rng2() * 6 });
    }

    // campsite dressing
    place('barrel', 13.7, -3.9, { height: 1.05, rotY: 0.4 });
    place('crate', 9.9, -4.4, { height: 0.55, rotY: 0.2 });
    place('bedroll', 12.0, 1.4, { height: 0.16, rotY: 0.1 });
    place('chest', 18.6, 55.4, { height: 0.7, rotY: 1.1, tint: 0x8a7f6f });

    // garage clutter
    place('barrel', 18.5, 98.7, { height: 1.05, rotY: 0.5 });
    place('barrel', 18.0, 97.9, { height: 1.05, rotY: 1.2 });
    place('crate', 11.0, 99.2, { height: 0.6, rotY: 0.3 });
    place('workbench', 18.7, 104.0, { height: 1.05, rotY: -1.4 });
    place('signpost', 7.2, 52, { height: 2.5, rotY: 0.15 });

    // second hunter camp in the fields
    place('tent', 8.8, 188, { height: 2.2, rotY: 0.35 });
    place('bedroll', 8.4, 187.4, { height: 0.16, rotY: 0.3 });
    place('campfire_pit', 10.6, 189.2, { height: 0.36, rotY: 0 });
    place('barrel', 7.0, 189.5, { height: 1.0, rotY: 1.4 });

    // farmhouse porch clutter
    place('crate', -14.0, 224.0, { height: 0.55, rotY: 0.2 });
    place('barrel', -14.8, 225.2, { height: 1.0, rotY: 0.8 });
    place('signpost', -7.4, 203, { height: 2.4, rotY: -0.2 });

    // a rusted second pickup out in the field, purely scenery
    place('pickup_truck', -10.5, 174, {
      length: 4.5, rotY: 2.2, tint: 0x6b5d48, yOffset: -0.08,
    });

    // ---------------------------------------------------------- extra set dressing
    // camp perimeter, firewood and small things you would actually leave behind
    place('fence', 4.2, -3.4, { height: 1.05, rotY: Math.PI / 2 });
    place('fence', 4.2, 0.4, { height: 1.05, rotY: Math.PI / 2 });
    place('fence_gate', 4.2, 4.2, { height: 1.1, rotY: Math.PI / 2 });
    place('fence_simple', 15.9, 2.8, { height: 0.95, rotY: 0.1 });
    place('firewood', 13.2, 2.6, { height: 0.4, rotY: 0.5 });
    place('firewood', 13.6, 3.4, { height: 0.36, rotY: 1.2 });
    place('bucket', 10.4, 0.2, { height: 0.34, rotY: 0.4 });
    place('bottle', 10.1, -4.0, { height: 0.28, rotY: 0.9 });
    place('log_pile', 9.2, 6.4, { height: 0.55, rotY: 0.2 });

    // garage: a working lifetime of junk
    place('tire', 18.3, 96.4, { height: 0.66, rotY: 0.2, flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02 });
    place('tire', 18.1, 96.4, { height: 0.52, rotY: 1.1, yOffset: 0.34, flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02 });
    place('tire', 17.9, 96.4, { height: 0.4, rotY: 2.1, yOffset: 0.62, flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02 });
    place('bumper', 19.4, 100.2, { length: 1.8, rotY: 0.1, flatColor: 0x74695a, roughness: 0.7, metalness: 0.35 });
    place('car_door', 19.1, 101.4, { height: 1.1, rotY: -0.4, flatColor: 0x7d7362, roughness: 0.72, metalness: 0.3 });
    place('planks', 11.7, 101.0, { length: 2.0, rotY: 1.35 });
    place('stone_pile', 20.0, 103.4, { height: 0.36, rotY: 0.7 });
    place('fence_strong', 8.0, 106.0, { height: 1.15, rotY: Math.PI / 2 });
    place('sign_single', 7.6, 96.0, { height: 2.3, rotY: 0.2 });

    // farmhouse yard: fences, stumps, mushrooms, a trail sign
    place('fence_planks', -30.5, 214.0, { height: 1.1, rotY: Math.PI / 2 });
    place('fence_planks', -30.5, 218.0, { height: 1.1, rotY: Math.PI / 2 });
    place('fence_planks', -30.5, 226.0, { height: 1.1, rotY: Math.PI / 2 });
    place('stump', -25.6, 235.0, { height: 0.62, rotY: 0.4 });
    place('stump', -27.2, 236.2, { height: 0.42, rotY: 1.8 });
    place('mushrooms', -26.0, 237.0, { height: 0.24, rotY: 0.6 });
    place('log_stack', -32.0, 244.0, { length: 2.2, rotY: 0.3 });
    place('trail_sign', -8.4, 208.0, { height: 2.2, rotY: -0.4 });

    // hunter camp in the fields
    place('campfire_stand', 9.8, 190.0, { height: 0.4, rotY: 0.3 });
    place('log_pile', 6.4, 190.6, { height: 0.5, rotY: 1.4 });
    place('bucket', 7.4, 186.2, { height: 0.32, rotY: 0.2 });

    // roadside details
    place('tire', 5.9, 140.0, { height: 0.62, rotY: 0.9, flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02 });
    place('trail_sign', 6.2, 160.0, { height: 2.1, rotY: 0.2 });
    place('fence_simple', 7.0, 148.0, { height: 0.9, rotY: 0.1 });
    place('fence_simple', 7.0, 153.0, { height: 0.9, rotY: 0.1 });

    // scattered forest floor life
    for (let i = 0; i < 18; i++) {
      const z = rand(20, 230);
      const side = rng2() < 0.5 ? -1 : 1;
      const x = side * rand(11, 30);
      place(rng2() < 0.6 ? 'stump' : 'mushrooms', x, z, { height: rand(0.18, 0.5), rotY: rng2() * 6 });
    }
    for (let i = 0; i < 14; i++) {
      const z = rand(10, 240);
      const side = rng2() < 0.5 ? -1 : 1;
      const x = side * rand(12, 34);
      place('bush_detailed', x, z, { height: rand(0.8, 1.6), rotY: rng2() * 6 });
    }

    // a little grounded grass detail
    for (let i = 0; i < 28; i++) {
      const z = rand(-20, 230); const side = rng2() < 0.5 ? -1 : 1;
      const x = side * rand(5.5, 15);
      place('grass_tuft', x, z, { height: rand(0.3, 0.65), rotY: rng2() * 6 });
    }
  }

  function createQuestMarkers() {    // garage entrance marker so the player can find it from the road
    const marker = createBeacon();
    marker.position.set(11.4, 0.05, 102);
    marker.scale.setScalar(1.5);
    group.add(marker);
    markerAnims.push(marker);
    marker.userData.dial = true;
    const label = makeTextSprite('HARLOW GARAGE', { color: '#e8cf77', size: 54 });
    label.position.set(11.4, 5.0, 102);
    label.scale.set(3.6, 0.9, 1);
    group.add(label);
    marker.userData.label = label;
    world.garageMarker = marker;
  }

  terrain();
  addRoad();
  camp();
  house({ x: 13.6, z: 75, w: 9, d: 7, h: 2.8, side: -1, style: 'village', name: 'House A' });
  house({ x: -13.8, z: 91, w: 8, d: 6.5, h: 2.7, side: 1, style: 'village', name: 'House B' });
  garage();
  shed();
  house({ x: -21, z: 222, w: 13, d: 9, h: 3.0, side: 1, style: 'farm', name: 'Farmhouse' });
  barn();
  waterTower();
  windmill();
  abandonedCar();
  fuelStation();
  shrine();
  fences();
  powerLines();
  vegetation();
  buildPhysProps();
  addAssetDetails();

  // additional pickups / story things
  const houseA = new THREE.Group(); // pickups parented to world for simplicity
  const photo = createPickupVisual('photo');
  photo.position.set(-18.66, 0.88, 221.5); photo.rotation.y = 0.15; group.add(photo);
  addPickup('photo_farm', 'photo', photo, new THREE.Vector3(-18.66, 0.88, 221.5), { quest: true });
  const kit = createPickupVisual('repair');
  kit.position.set(-14.4, 0.8, 89.3); group.add(kit);
  addPickup('repair_houseB', 'repair', kit, new THREE.Vector3(-14.4, 0.8, 89.3), {});
  const food = createPickupVisual('food');
  food.position.set(12.7, 0.8, 77.1); group.add(food);
  addPickup('food_houseA', 'food', food, new THREE.Vector3(12.7, 0.8, 77.1), {});
  const rubber = createPickupVisual('rubber');
  rubber.position.set(-12.4, 0.3, 60.5); group.add(rubber);
  addPickup('rubber_shed2', 'rubber', rubber, new THREE.Vector3(-12.4, 0.3, 60.5), {});
  const scrap = createPickupVisual('scrap');
  scrap.position.set(-14, 0.3, 92.4); group.add(scrap);
  addPickup('scrap_houseB', 'scrap', scrap, new THREE.Vector3(-14, 0.3, 92.4), {});
  const water2 = createPickupVisual('water');
  water2.position.set(12.7, 0.8, 76.2); group.add(water2);
  addPickup('water_houseA', 'water', water2, new THREE.Vector3(12.7, 0.8, 76.2), {});

  const cassette = createPickupVisual('cassette');
  cassette.position.set(-16.1, 0.9, 220.4); cassette.rotation.y = -0.4; group.add(cassette);
  addPickup('cassette_farm', 'cassette', cassette, new THREE.Vector3(-16.1, 0.9, 220.4), {});
  const letter = createPickupVisual('letter');
  letter.position.set(-36.4, 0.82, 249.4); letter.rotation.y = 0.5; group.add(letter);
  addPickup('letter_barn', 'letter', letter, new THREE.Vector3(-36.4, 0.82, 249.4), {});
  const oldMap = createPickupVisual('old_map');
  oldMap.position.set(8.6, 0.34, 187.1); oldMap.rotation.y = 0.8; group.add(oldMap);
  addPickup('map_hunter', 'old_map', oldMap, new THREE.Vector3(8.6, 0.34, 187.1), {});

  const radio = new THREE.Group(); radio.position.set(14.7, 0.95, 74.9); group.add(radio);
  box(radio, 0.52, 0.3, 0.3, 0, 0, 0, M.darkWood);
  box(radio, 0.25, 0.1, 0.01, 0, 0.02, 0.16, M.emissive, { cast: false });
  box(radio, 0.13, 0.18, 0.01, 0.03, 0.0, 0.16, M.black, { cast: false });
  addInteractable('radio', radio, 'TURN ON THE OLD RADIO', 2.8, { kind: 'radio', entry: 'eden_radio' });

  const campBag = new THREE.Group(); // note on fridge is inside farmhouse; created through a plane
  const drawing = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.55), makeDrawingMaterial(renderer));
  drawing.position.set(-25.22, 1.24, 220.56); drawing.rotation.y = Math.PI / 2; group.add(drawing);
  addInteractable('drawing', drawing, 'LOOK AT THE DRAWING', 2.8, { kind: 'note', entry: 'drawing_child' });

  // a radio note? separate journal notes
  const wallNote = new THREE.Group(); wallNote.position.set(-18.7, 1.5, 222.8); group.add(wallNote);
  const wn = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), M.paper); wn.rotation.y = Math.PI / 2; wallNote.add(wn);
  addInteractable('wall_note_farm', wallNote, 'READ THE NOTE ON THE WALL', 2.8, { kind: 'note', entry: 'farm_note' });

  createQuestMarkers();
  markerAnims.push(world.garageMarker);
  world.garageMarker.position.set(11.4, 0.05, 102);

  // road barrier
  box(group, 7, 0.18, 0.18, 0, 1.0, 326, M.white);
  box(group, 0.12, 1.1, 0.5, -3, 0.55, 326, M.white);
  box(group, 0.12, 1.1, 0.5, 3, 0.55, 326, M.white);

  // mount markers to parent? cleanup unused
  world.update = (dt, elapsed, night) => {
    markerTime += dt;
    for (const f of campfires) {
      f.light.intensity = 7 + Math.sin(markerTime * 9 + f.phase) * 1.8 + Math.sin(markerTime * 23 + f.phase) * 0.6;
      for (let i = 0; i < f.flames.length; i++) {
        const s = 0.8 + Math.sin(markerTime * 11 + i * 2.4) * 0.2;
        f.flames[i].scale.set(1, s * 1.2, 1);
        f.flames[i].position.y = 0.35 + i * 0.1 + Math.sin(markerTime * 7 + i) * 0.06;
      }
    }
    for (const a of markerAnims) {
      if (a.userData.diamond) {
        a.userData.diamond.rotation.y += dt * 1.5;
        a.userData.diamond.position.y = 6.8 + Math.sin(markerTime * 2) * 0.14;
      }
      if (a.userData.spin) a.rotation.z += dt * 0.3;
    }
    for (const p of pickups) {
      if (p.taken || !p.object) continue;
      p.object.position.y = p.baseY + Math.sin(markerTime * 1.8 + p.phase) * 0.035;
      if (p.object.children[0]) p.object.rotation.y += dt * 0.35;
      if (p.beacon) p.beacon.position.y = 0.03 + Math.sin(markerTime * 1.5) * 0.02;
    }
    for (const b of birds) {
      const u = b.userData;
      b.position.set(Math.cos(markerTime * u.speed + u.phase) * u.radius, u.y + Math.sin(markerTime * 0.4 + u.phase) * 1.5, 100 + Math.sin(markerTime * u.speed + u.phase) * u.radius);
      b.rotation.y = -markerTime * u.speed + u.phase + Math.PI / 2;
    }
    // window glow at night
    const win = M.windowLit;
    win.emissiveIntensity = night * 1.1;
    world.night = night;
  };

  return world;
}

// ------------------------------------------------------------------ shared textures for props
function makePhotoMaterial(renderer) {
  const tex = canvasTexture(320, 240, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
    sky.addColorStop(0, '#817d6d'); sky.addColorStop(1, '#b4aa8e');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#566159'; ctx.beginPath(); ctx.moveTo(0, h * 0.58); ctx.lineTo(w * 0.3, h * 0.42); ctx.lineTo(w * 0.55, h * 0.58); ctx.fill();
    ctx.fillStyle = '#3f4b44'; ctx.fillRect(0, h * 0.58, w, h * 0.42);
    ctx.strokeStyle = 'rgba(220,215,195,.3)';
    for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(0, h * 0.62 + i * 8); ctx.lineTo(w, h * 0.62 + i * 8 + rand(-3, 3)); ctx.stroke(); }
    ctx.fillStyle = '#2d2a24'; ctx.beginPath(); ctx.arc(145, 105, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(132, 118, 26, 70);
    ctx.fillStyle = '#75674d'; ctx.beginPath(); ctx.arc(190, 145, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(182, 154, 17, 37);
    ctx.fillStyle = '#d8d2c4'; ctx.fillRect(182, 148, 15, 10);
    ctx.fillStyle = '#d8d2c4'; ctx.fillRect(0, 0, w, 12); ctx.fillRect(0, h - 12, w, 12); ctx.fillRect(0, 0, 12, h); ctx.fillRect(w - 12, 0, 12, h);
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(40, 225); ctx.lineTo(290, 20); ctx.stroke();
  }, { repeat: [1, 1] });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, side: THREE.DoubleSide });
}

function makeDrawingMaterial(renderer) {
  const tex = canvasTexture(320, 240, (ctx, w, h) => {
    ctx.fillStyle = '#d8d1b9'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#535a3a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(10, h - 50); ctx.lineTo(w - 10, h - 55); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const x = 70 + i * 45, y = h - 90;
      ctx.strokeStyle = i === 0 ? '#40576e' : i === 1 ? '#7a4138' : '#4b6a3f';
      ctx.beginPath(); ctx.arc(x, y - 50, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y - 36); ctx.lineTo(x, y); ctx.lineTo(x - 15, y + 25); ctx.moveTo(x, y); ctx.lineTo(x + 18, y + 28); ctx.stroke();
    }
    ctx.strokeStyle = '#7a4138'; ctx.lineWidth = 5; ctx.strokeRect(170, 115, 90, 36);
    ctx.strokeRect(170, 90, 30, 20);
    ctx.fillStyle = '#242a1d'; ctx.font = 'bold 18px Arial'; ctx.fillText('MILO', 220, 80);
    ctx.fillStyle = '#c59d2e'; ctx.beginPath(); ctx.arc(270, 60, 22, 0, Math.PI * 2); ctx.stroke();
  }, { repeat: [1, 1] });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide });
}
