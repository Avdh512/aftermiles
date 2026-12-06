import * as THREE from 'three';

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();

/**
 * Small, hand-placed layer of roadside dressing used on top of the procedural
 * world. Coordinates are world-space metres; heightAt supplies the local
 * terrain height so every prop sits on the ground.
 *
 * @param {THREE.Scene} scene
 * @param {{models: Record<string, THREE.Object3D>}} assets
 * @param {(x:number, z:number) => number} heightAt
 * @param {Record<string, THREE.Material>} materials
 * @returns {THREE.Group}
 */
export function addWorldExtras(scene, assets, heightAt, materials) {
  const group = new THREE.Group();
  group.name = 'AFTERMILES_EXTRAS';
  scene.add(group);

  const models = (assets && assets.models) || {};
  const M = materials || {};
  const groundY = typeof heightAt === 'function' ? heightAt : () => 0;
  const fallback = new THREE.MeshStandardMaterial({
    color: 0x8b877b,
    roughness: 0.95,
    metalness: 0.04,
  });

  function styleMesh(mesh, opts) {
    if (!mesh.isMesh || !mesh.material) return;
    if (opts.flatColor !== undefined) {
      mesh.material = new THREE.MeshStandardMaterial({
        color: opts.flatColor,
        roughness: opts.roughness ?? 0.84,
        metalness: opts.metalness ?? 0.14,
        side: opts.side ?? THREE.DoubleSide,
      });
      return;
    }
    const touched = opts.tint !== undefined || opts.emissive !== undefined
      || opts.roughness !== undefined || opts.metalness !== undefined;
    if (!touched) return;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const next = mats.map((source) => {
      if (!source) return source;
      const material = source.clone();
      if (material.color && opts.tint !== undefined) {
        material.color.multiply(new THREE.Color(opts.tint));
      }
      if (material.emissive && opts.emissive !== undefined) {
        material.emissive = new THREE.Color(opts.emissive);
        material.emissiveIntensity = opts.emissiveIntensity ?? 1;
      }
      if (opts.roughness !== undefined) material.roughness = opts.roughness;
      if (opts.metalness !== undefined) material.metalness = opts.metalness;
      material.side = opts.side ?? THREE.DoubleSide;
      material.envMapIntensity = opts.envMapIntensity ?? 0.45;
      material.needsUpdate = true;
      return material;
    });
    mesh.material = next.length === 1 ? next[0] : next;
  }

  function place(name, x, z, opts = {}) {
    const source = models[name];
    if (!source) return null;

    const obj = source.clone(true);
    obj.name = name;
    let scale = opts.scale ?? 1;
    if (opts.height || opts.length) {
      obj.updateMatrixWorld(true);
      _box.setFromObject(obj);
      _box.getSize(_size);
      if (opts.length) {
        scale *= opts.length / Math.max(_size.x, _size.z, 0.001);
      } else {
        scale *= opts.height / Math.max(_size.y, 0.001);
      }
    }
    obj.scale.setScalar(scale);
    obj.rotation.set(opts.rotX ?? 0, opts.rotY ?? 0, opts.rotZ ?? 0);
    obj.updateMatrixWorld(true);
    _box.setFromObject(obj);
    _box.getCenter(_center);
    obj.position.set(
      x - _center.x,
      groundY(x, z) - _box.min.y + (opts.yOffset ?? 0),
      z - _center.z
    );
    obj.updateMatrixWorld(true);

    obj.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = opts.castShadow !== false;
      child.receiveShadow = opts.receiveShadow !== false;
      styleMesh(child, opts);
    });

    group.add(obj);
    return obj;
  }

  function pad(x, z, width, depth, rotY = 0) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.1, depth),
      M.concrete || fallback
    );
    mesh.position.set(x, groundY(x, z) + 0.045, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function streetGlow(obj, x, z) {
    if (!obj) return;
    _box.setFromObject(obj);
    const lampY = _box.max.y - 0.55;
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 8, 6),
      new THREE.MeshStandardMaterial({
        color: 0x332516,
        emissive: 0xffbd69,
        emissiveIntensity: 1.35,
        roughness: 0.45,
        metalness: 0,
      })
    );
    lamp.position.set(x, lampY, z);
    group.add(lamp);

    const light = new THREE.PointLight(0xffb877, 6.5, 8.5, 2);
    light.position.set(x, lampY, z);
    group.add(light);
  }

  // ------------------------------------------------------------------ camp
  // Muted picnic table on the east side of the clearing, clear of the tent,
  // fire ring and the spawn point.
  place('picnic_table', 16.4, -7.8, {
    height: 1.03, rotY: 0.35, tint: 0xc9bda7,
  });

  // Pallet and crate stack by the firewood, off the walking line.
  place('pallet', 14.7, 7.5, {
    height: 0.2, rotY: -0.2, tint: 0xb9a88c, roughness: 0.92, metalness: 0.04,
  });
  place('crate', 14.7, 7.5, {
    height: 0.5, rotY: 0.5, yOffset: 0.19, tint: 0xb4a58e,
  });

  // ------------------------------------------------------------------ Harlow Garage
  // Hero prop: the old gravity-fed pump on the west side of the garage pad.
  pad(7.4, 100.8, 1.3, 1.4);
  place('gas_pump', 7.4, 100.8, {
    rotY: -Math.PI / 2, yOffset: 0.095, tint: 0xd3c9b7, roughness: 0.8, metalness: 0.06,
  });

  // A small pull-off beside the garage: bench, streetlight and a faded stop sign.
  const streetlight = place('streetlight', 6.3, 99.2, {
    height: 5.1, tint: 0xb9b2a5, roughness: 0.82,
  });
  place('bench_street', 6.4, 92.6, {
    height: 0.95, rotY: -Math.PI / 2, tint: 0xb5a78f,
  });
  streetGlow(streetlight, 6.3, 99.2);

  place('road_sign_stop', 6.1, 89.4, {
    height: 2.35, rotY: Math.PI, tint: 0xc7bcae,
  });

  // Dropped tool by the open front, beside the existing crate.
  place('tool_axe', 9.4, 98.7, {
    height: 0.78, rotY: 0.35, rotZ: Math.PI / 2, tint: 0xaa9b85,
  });

  // ------------------------------------------------------------------ farmhouse
  // Hero prop: mailbox at the mouth of the gravel drive.
  place('mailbox', -9.2, 213.6, {
    height: 1.28, rotY: Math.PI / 2, tint: 0xc1b09a,
  });

  // A second place to sit, in the grass east of the porch.
  place('picnic_table', -8.8, 225.8, {
    height: 1.03, rotY: 0.3, tint: 0xc4b39b,
  });

  // Driveway name sign, kept outside the drive itself.
  place('road_sign_street', -8.9, 218.8, {
    height: 2.55, rotY: Math.PI / 2, tint: 0xbfb4a2,
  });

  place('tool_shovel', -9.8, 228.1, {
    height: 1.12, rotY: -0.4, rotZ: 1.12, tint: 0xa89880,
  });

  // ------------------------------------------------------------------ barn
  // Pallet/crate staging outside the east wall.
  place('pallet', -30.8, 247.0, {
    height: 0.2, rotY: 0.25, tint: 0xb6a58a, roughness: 0.92, metalness: 0.04,
  });
  place('pallet', -30.6, 247.0, {
    height: 0.2, rotY: -0.2, yOffset: 0.19, tint: 0xb1a084, roughness: 0.92, metalness: 0.04,
  });
  place('crate', -30.7, 247.0, {
    height: 0.55, rotY: 0.4, yOffset: 0.38, tint: 0xb7a78f,
  });

  place('barrel', -31.4, 251.6, { height: 1.04, rotY: 0.5, tint: 0x9d7a57 });
  place('crate', -31.2, 254.8, { height: 0.58, rotY: 1.1, tint: 0xac9b82 });

  // Discarded tyres, stacked the way they always are behind a barn.
  place('tire', -31.7, 257.6, {
    height: 0.64, rotY: 0.4, flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02,
  });
  place('tire', -31.7, 257.6, {
    height: 0.54, rotY: 1.3, yOffset: 0.31,
    flatColor: 0x1c1d1a, roughness: 0.96, metalness: 0.02,
  });

  return group;
}
