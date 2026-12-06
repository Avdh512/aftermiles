// Destination arrival cards. Quiet, non-blocking title screens the first time
// the player reaches each landmark.

export function installArrivals(game) {
  const zones = [
    {
      id: 'countryside', name: 'FORGOTTEN COUNTRYSIDE', kicker: 'MILE 00',
      x: 8, z: 2, r: 24,
      text: 'An old campsite at the edge of the pines. The keys are still in the truck.',
    },
    {
      id: 'village', name: 'HARLOW', kicker: 'MILE 01',
      x: 4, z: 100, r: 42,
      text: 'A village with no lights. A garage with one battery left on the shelf.',
    },
    {
      id: 'watertower', name: 'THE WATER TOWER', kicker: 'MILE 01 · EAST',
      x: 30, z: 98, r: 20,
      text: 'Someone painted a word on the tank. The paint has almost gone.',
    },
    {
      id: 'hunter', name: 'THE HUNTER CAMP', kicker: 'MILE 02',
      x: 8.8, z: 188, r: 22,
      text: 'A tent, a cold fire, and the feeling of being watched from the treeline.',
    },
    {
      id: 'farmhouse', name: 'THE FARMHOUSE', kicker: 'MILE 03',
      x: -21, z: 222, r: 30,
      text: 'The porch light is off. The door is unlocked. Somebody left in a hurry.',
    },
    {
      id: 'barn', name: 'THE BARN', kicker: 'MILE 03 · WEST',
      x: -38, z: 252, r: 28,
      text: 'Half the roof is gone. The other half is holding on out of habit.',
    },
  ];

  game.flags.visited = game.flags.visited || {};
  const getVisited = () => (game.flags.visited = game.flags.visited || {});

  const overlay = document.createElement('div');
  overlay.id = 'arrival-card';
  overlay.innerHTML = `
    <div class="arrival-inner">
      <div class="arrival-kicker" id="arrival-kicker">MILE 00</div>
      <h2 id="arrival-name">FORGOTTEN COUNTRYSIDE</h2>
      <p id="arrival-text"></p>
      <div class="arrival-rule"></div>
      <div class="arrival-hint">the road remembers</div>
    </div>
  `;
  document.body.appendChild(overlay);

  const style = document.createElement('style');
  style.textContent = `
    #arrival-card { position: fixed; inset: 0; z-index: 28; display: none; align-items: center; justify-content: center;
      background: radial-gradient(ellipse at center, rgba(4,6,4,.35), rgba(3,4,3,.86) 78%);
      opacity: 0; transition: opacity .6s ease; pointer-events: none; }
    #arrival-card.show { display: flex; }
    #arrival-card.visible { opacity: 1; }
    #arrival-card .arrival-inner { width: min(620px, 82vw); text-align: center; transform: translateY(8px); transition: transform .8s ease; }
    #arrival-card.visible .arrival-inner { transform: translateY(0); }
    #arrival-card .arrival-kicker { font-family: 'Courier New', monospace; font-size: 9px; letter-spacing: .38em; color: #c9a227; margin-bottom: 16px; }
    #arrival-card h2 { font-family: Georgia, serif; font-weight: 400; font-size: clamp(34px, 6vw, 64px); letter-spacing: .04em; line-height: 1.02; margin: 0 0 18px; color: #e6e0cf; }
    #arrival-card p { font-family: Georgia, serif; font-style: italic; font-size: clamp(14px, 1.6vw, 18px); line-height: 1.6; color: #a9a392; margin: 0 auto; max-width: 480px; }
    #arrival-card .arrival-rule { width: 54px; height: 1px; background: rgba(201,162,39,.6); margin: 24px auto 14px; }
    #arrival-card .arrival-hint { font-family: 'Courier New', monospace; font-size: 8px; letter-spacing: .28em; color: rgba(169,163,146,.5); }
    @media (max-width: 900px) { #arrival-card .arrival-inner { width: 84vw; } }
    body.arrival-open #hud { opacity: .12; transition: opacity .5s ease; }
  `;
  document.head.appendChild(style);

  let timer = 0;
  let showing = null;
  let grace = game.started ? 3.5 : 8;

  function show(zone) {
    showing = zone;
    timer = 4.6;
    document.getElementById('arrival-kicker').textContent = zone.kicker;
    document.getElementById('arrival-name').textContent = zone.name;
    document.getElementById('arrival-text').textContent = zone.text;
    overlay.classList.add('show');
    document.body.classList.add('arrival-open');
    requestAnimationFrame(() => overlay.classList.add('visible'));
    game.audio?.chime?.();
    game.saveGame?.(false);
  }

  function hide(immediate = false) {
    showing = null;
    overlay.classList.remove('visible');
    document.body.classList.remove('arrival-open');
    if (immediate) {
      overlay.classList.remove('show');
    } else {
      setTimeout(() => overlay.classList.remove('show'), 650);
    }
  }

  function update(dt) {
    if (showing) {
      timer -= dt;
      if (timer <= 0) hide();
      return;
    }
    if (!game.started || game.paused || game.uiOpen || game.miloOpen) return;
    if (grace > 0) { grace -= dt; return; }
    const p = game.player.position;
    const visited = getVisited();
    for (const zone of zones) {
      if (visited[zone.id]) continue;
      const d = Math.hypot(p.x - zone.x, p.z - zone.z);
      if (d < zone.r) {
        visited[zone.id] = true;
        show(zone);
        return;
      }
    }
  }

  function reset() {
    const visited = getVisited();
    for (const key of Object.keys(visited)) delete visited[key];
  }

  return { update, reset, hide, get showing() { return showing; } };
}
