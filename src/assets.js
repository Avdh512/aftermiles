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

export function makeTextureSet(loader, basePath, maps, srgbMap = 'diffuse') {
  const set = {};
  for (const [key, file] of Object.entries(maps)) {
    const texture = loader.load(`${basePath}/${file}`);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.colorSpace = key === srgbMap ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    texture.anisotropy = 8;
    set[key] = texture;
  }
  return set;
}

export function loadPbrTextures(renderer) {
  const loader = new THREE.TextureLoader();
  const base = '/assets/textures';
  const sets = {
    grass: makeTextureSet(loader, base, { diffuse: 'grass_medium_01_diffuse.jpg', normal: 'grass_medium_01_nor_gl.jpg', roughness: 'grass_medium_01_rough.jpg' }),
    asphalt: makeTextureSet(loader, base, { diffuse: 'asphalt_02_diffuse.jpg', normal: 'asphalt_02_nor_gl.jpg', roughness: 'asphalt_02_rough.jpg' }),
    wood: makeTextureSet(loader, base, { diffuse: 'dark_wooden_planks_diffuse.jpg', normal: 'dark_wooden_planks_nor_gl.jpg', roughness: 'dark_wooden_planks_rough.jpg' }),
    plaster: makeTextureSet(loader, base, { diffuse: 'plastered_wall_diffuse.jpg', normal: 'plastered_wall_nor_gl.jpg', roughness: 'plastered_wall_rough.jpg' }),
    roof: makeTextureSet(loader, base, { diffuse: 'clay_roof_tiles_02_diffuse.jpg', normal: 'clay_roof_tiles_02_nor_gl.jpg', roughness: 'clay_roof_tiles_02_rough.jpg' }),
    rust: makeTextureSet(loader, base, { diffuse: 'rusty_metal_02_diffuse.jpg', normal: 'rusty_metal_02_nor_gl.jpg', roughness: 'rusty_metal_02_rough.jpg' }),
    concrete: makeTextureSet(loader, base, { diffuse: 'concrete_wall_007_diffuse.jpg', normal: 'concrete_wall_007_nor_gl.jpg', roughness: 'concrete_wall_007_rough.jpg' }),
  };
  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  for (const set of Object.values(sets)) {
    for (const t of Object.values(set)) { t.anisotropy = maxAniso; t.needsUpdate = true; }
  }
  return sets;
}
