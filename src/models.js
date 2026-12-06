import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { assetUrl } from './materials.js';

export const MODEL_LIST = [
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
  'pickup_truck',
  'broken_car',
  'sedan',
  'suv',
];

export async function loadModels(onProgress = () => {}) {
  const loader = new GLTFLoader();
  const models = {};
  let done = 0;

  const tasks = MODEL_LIST.map(async (name) => {
    try {
      const gltf = await loader.loadAsync(assetUrl(`models/${name}.glb`));
      models[name] = gltf.scene;
    } catch (error) {
      console.warn(`Could not load model ${name}`, error);
      models[name] = null;
    }
    done += 1;
    onProgress(done / MODEL_LIST.length);
  });

  await Promise.all(tasks);
  return models;
}

function cleanGeometry(geometry) {
  let g = geometry.clone();
  if (g.index) g = g.toNonIndexed();
  for (const name of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'uv', 'color'].includes(name)) {
      g.deleteAttribute(name);
    }
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    const count = g.attributes.position.count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  if (!g.attributes.color) {
    const count = g.attributes.position.count;
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
  }
  return g;
}

/**
 * Converts a loaded glTF into a set of merged, origin-centred geometries,
 * one per material, ready to be drawn with InstancedMesh.
 */
export function makeInstancedTemplate(scene, name = 'model') {
  if (!scene) return null;
  scene.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(scene);
  if (bounds.isEmpty()) return null;
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  bounds.getSize(size);
  bounds.getCenter(center);
  const height = Math.max(0.1, size.y);

  const groups = new Map();
  scene.traverse((node) => {
    if (!node.isMesh || !node.visible || !node.geometry) return;
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    if (materials.length !== 1) {
      // glTF primitives are normally split already; fall back to the first.
    }
    const source = materials[0];
    if (!source) return;
    const key = source.uuid + ':' + (source.name || '');
    if (!groups.has(key)) {
      const material = source.clone();
      material.name = source.name || 'material';
      if (material.transparent && material.alphaTest === 0) {
        material.transparent = false;
        material.alphaTest = 0.4;
        material.depthWrite = true;
        material.side = THREE.DoubleSide;
      }
      material.shadowSide = THREE.DoubleSide;
      groups.set(key, { material, geometries: [] });
    }
    const g = cleanGeometry(node.geometry);
    g.applyMatrix4(node.matrixWorld);
    groups.get(key).geometries.push(g);
  });

  const parts = [];
  for (const { material, geometries } of groups.values()) {
    if (!geometries.length) continue;
    const merged = mergeGeometries(geometries, false);
    if (!merged) continue;
    merged.translate(-center.x, -bounds.min.y, -center.z);
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    parts.push({ geometry: merged, material });
  }

  return { name, parts, height, radius: Math.max(size.x, size.z) * 0.5, size };
}

export function makeVehicleTemplate(scene) {
  if (!scene) return null;
  const root = scene.clone(true);
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(root);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  bounds.getCenter(center);
  bounds.getSize(size);
  const pivot = new THREE.Group();
  root.position.x -= center.x;
  root.position.z -= center.z;
  root.position.y -= bounds.min.y;
  pivot.add(root);
  pivot.userData.size = size;
  root.traverse((node) => {
    if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = true;
      node.frustumCulled = true;
    }
  });
  return pivot;
}

export function enableWind(material, { height = 8, strength = 0.12 } = {}) {
  const uniformTime = { value: 0 };
  const uniformHeight = { value: Math.max(0.3, height * 0.82) };
  const uniformStrength = { value: strength };
  const uniforms = {
    uWindTime: uniformTime,
    uWindHeight: uniformHeight,
    uWindStrength: uniformStrength,
  };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = uniformTime;
    shader.uniforms.uWindHeight = uniformHeight;
    shader.uniforms.uWindStrength = uniformStrength;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uWindTime;
        uniform float uWindHeight;
        uniform float uWindStrength;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 windOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #else
          vec3 windOrigin = vec3(0.0);
        #endif
        float windBend = smoothstep(0.0, uWindHeight, position.y);
        float windA = sin(uWindTime * 1.05 + windOrigin.x * 0.17 + windOrigin.z * 0.115 + position.y * 0.07);
        float windB = sin(uWindTime * 2.31 + windOrigin.z * 0.31 + windOrigin.x * 0.08) * 0.35;
        transformed.x += (windA + windB) * uWindStrength * windBend;
        transformed.z += (windA * 0.62 - windB * 0.2) * uWindStrength * windBend;`
      );
    material.userData.shader = shader;
  };
  material.customProgramCacheKey = () => 'aftermiles-wind-v1';
  material.userData.windUniforms = uniforms;
  material.userData.windBaseMaterial = material;
  return uniforms;
}

export function updateWind(materials, time) {
  for (const uniforms of materials) uniforms.uWindTime.value = time;
}
