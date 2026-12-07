import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const MODELS = [
  'tent', 'campfire_pit', 'campfire_stand', 'barrel', 'crate', 'workbench', 'bedroll', 'signpost', 'sign_single', 'chest',
  'tree_tall', 'tree_autumn', 'tree_cone', 'tree_detailed', 'rock_large', 'rock_a', 'rock_b', 'grass_tuft', 'bush_detailed',
  'fence', 'fence_gate', 'fence_strong', 'fence_planks', 'fence_simple', 'planks', 'firewood', 'stone_pile', 'log_pile', 'log_stack',
  'bucket', 'bottle', 'stump', 'mushrooms', 'trail_sign', 'tire', 'bumper', 'car_door',
  'pickup_truck',
  // road / roadside dressing (see CREDITS.md)
  'gas_pump', 'bench_street', 'streetlight', 'mailbox', 'picnic_table',
  'road_sign_stop', 'road_sign_street', 'pallet', 'tool_axe', 'tool_shovel',
];

export async function loadGameAssets(renderer) {
  const asset = { models: {}, textures: {}, env: null, ok: false };
  const gltfLoader = new GLTFLoader();
  const modelPromises = MODELS.map(async (name) => {
    try {
      const gltf = await gltfLoader.loadAsync(`/models/${name}.glb`);
      const root = gltf.scene;
      root.traverse((object) => {
        if (!object.isMesh) return;
        object.castShadow = true;
        object.receiveShadow = true;
        const mats = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of mats) {
          if (!material) continue;
          material.envMapIntensity = 0.55;
          material.side = THREE.FrontSide;
        }
      });
      asset.models[name] = root;
    } catch (error) {
      console.warn(`[AFTERMILES] Could not load model ${name}`, error);
    }
  });

  await Promise.all(modelPromises);

  try {
    const hdr = await new RGBELoader().loadAsync('/assets/hdri/partly_cloudy_1k.hdr');
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    asset.env = pmrem.fromEquirectangular(hdr).texture;
    pmrem.dispose();
    hdr.dispose();
  } catch (error) {
    console.warn('[AFTERMILES] HDRI unavailable', error);
  }

  asset.ok = Object.keys(asset.models).length > 0;
  return asset;
}

