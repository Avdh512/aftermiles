// Lightweight weather: drifting rain, wet-road response and a HUD chip.
// Runs without postprocessing and without touching the world build.

import * as THREE from 'three';

export function installWeather(game) {
  const scene = game.scene;
  const camera = game.camera;
  const count = 2200;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 1] = Math.random() * 16;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    speeds[i] = 13 + Math.random() * 11;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xcfd9da,
    size: 0.07,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    sizeAttenuation: true,
    toneMapped: false,
  });
  const rain = new THREE.Points(geo, mat);
  rain.frustumCulled = false;
  scene.add(rain);

  // A few broad mist sheets that only appear in rain.
  const mistGroup = new THREE.Group();
  scene.add(mistGroup);
  const mistMat = new THREE.MeshBasicMaterial({
    color: 0xaeb7b4, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  });
  for (let i = 0; i < 5; i++) {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(60, 18), mistMat.clone());
    plane.position.set((Math.random() - 0.5) * 50, 6 + Math.random() * 5, (Math.random() - 0.5) * 60);
    plane.rotation.y = Math.random() * Math.PI;
    mistGroup.add(plane);
  }

  // HUD chip
  const chip = document.createElement('div');
  chip.id = 'weather-chip';
  chip.textContent = 'CLEAR';
  document.getElementById('map-readout')?.appendChild(chip);
  const style = document.createElement('style');
  style.textContent = `
    #weather-chip { margin-top: 6px; font-family: 'Courier New', monospace; font-size: 8px; letter-spacing: .18em;
      color: rgba(174,198,205,.75); text-align: right; opacity: .85; }
    #weather-chip.rain { color: #9fc4d6; text-shadow: 0 0 10px rgba(120,180,210,.45); }
    #weather-chip .drop { display: inline-block; margin-left: 5px; opacity: .7; }
    #rain-glass { position: fixed; inset: 0; z-index: 8; pointer-events: none; opacity: 0; transition: opacity .8s ease;
      background-image:
        radial-gradient(ellipse 9px 22px at 12% 18%, rgba(210,228,236,.34), transparent 70%),
        radial-gradient(ellipse 7px 18px at 28% 62%, rgba(210,228,236,.28), transparent 70%),
        radial-gradient(ellipse 11px 26px at 41% 29%, rgba(210,228,236,.3), transparent 70%),
        radial-gradient(ellipse 6px 16px at 56% 74%, rgba(210,228,236,.26), transparent 70%),
        radial-gradient(ellipse 10px 24px at 69% 38%, rgba(210,228,236,.3), transparent 70%),
        radial-gradient(ellipse 7px 19px at 81% 66%, rgba(210,228,236,.24), transparent 70%),
        radial-gradient(ellipse 8px 20px at 92% 22%, rgba(210,228,236,.26), transparent 70%);
      filter: blur(.4px);
    }
    body.in-vehicle #rain-glass.rain { opacity: .8; }
  `;
  document.head.appendChild(style);
  const glass = document.createElement('div');
  glass.id = 'rain-glass';
  document.body.appendChild(glass);

  let raining = false;
  let wetness = 0;
  let timer = 95 + Math.random() * 60;
  let auto = true;
  let announce = false;
  let intensity = 1;

  const roadBase = new THREE.Color(0xb7b8b2);
  const roadWet = new THREE.Color(0x7f8f8c);
  const shoulderBase = new THREE.Color(0xa7a28e);
  const shoulderWet = new THREE.Color(0x85867b);

  function setRain(on, { quiet = false } = {}) {
    raining = !!on;
    if (raining) timer = 150 + Math.random() * 180;
    else timer = 190 + Math.random() * 220;
    if (!quiet && game.started) {
      game.toast(raining ? 'Rain moves in across the fields.' : 'The rain thins and stops.', raining);
      if (raining) game.toast('K — wipers · drive slower on the wet asphalt.');
    }
  }

  function update(dt) {
    if (auto && game.started) {
      timer -= dt;
      if (timer <= 0) setRain(!raining);
    }
    wetness += ((raining ? 1 : 0) - wetness) * Math.min(1, dt * 0.22);
    intensity += ((raining ? 1 : 0) - intensity) * Math.min(1, dt * 0.6);

    const visible = wetness > 0.02;
    rain.visible = visible;
    mistGroup.visible = visible;
    mat.opacity = wetness * 0.7;
    glass.classList.toggle('rain', raining && (game.vehicle?.occupied || false));
    if (visible) {
      rain.position.set(camera.position.x, 0, camera.position.z);
      const attr = geo.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = attr.array[i * 3 + 1] - speeds[i] * dt * (0.5 + intensity * 0.8);
        if (y < -0.5) {
          y += 16.5;
          attr.array[i * 3] = (Math.random() - 0.5) * 34;
          attr.array[i * 3 + 2] = (Math.random() - 0.5) * 34;
        }
        attr.array[i * 3 + 1] = y;
      }
      attr.needsUpdate = true;
      for (const plane of mistGroup.children) {
        plane.material.opacity = wetness * 0.05;
        plane.position.x = camera.position.x + Math.sin(plane.id + performance.now() * 0.00002) * 24;
        plane.position.z = camera.position.z + Math.cos(plane.id * 0.7) * 24;
      }
    }

    // wet asphalt: darker, smoother, more reflective
    const M = game.materials;
    if (M?.road) {
      M.road.roughness = 0.94 + (0.34 - 0.94) * wetness;
      M.road.color.copy(roadBase).lerp(roadWet, wetness * 0.8);
      M.road.envMapIntensity = 0.2 + wetness * 1.1;
      M.road.needsUpdate = false;
    }
    if (M?.shoulder) {
      M.shoulder.color.copy(shoulderBase).lerp(shoulderWet, wetness * 0.7);
    }

    chip.classList.toggle('rain', raining);
    chip.innerHTML = raining ? `RAIN<span class="drop">////</span>` : 'CLEAR';
    if (raining && game.cabin?.setWipers && game.player?.mode === 'vehicle') {
      // Only suggest; leave the driver in control.
    }
  }

  function dispose() {
    scene.remove(rain);
    scene.remove(mistGroup);
    chip.remove();
    glass.remove();
    style.remove();
    geo.dispose();
    mat.dispose();
  }

  return {
    update,
    setRain,
    get raining() { return raining; },
    get wetness() { return wetness; },
    get auto() { return auto; },
    set auto(v) { auto = !!v; },
    dispose,
  };
}
