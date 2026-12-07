const list = await (await fetch('http://127.0.0.1:9224/json')).json();
const t = list.find(x => x.type === 'page' && x.url.includes('5173'));
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const p = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && p.has(m.id)) { p.get(m.id)(m); p.delete(m.id); } });
const send = (method, params={}) => new Promise(res => { const i=++id; p.set(i,res); ws.send(JSON.stringify({id:i,method,params})); });
await send('Page.enable');
await send('Page.navigate',{url:'http://127.0.0.1:5173/'});
await new Promise(r=>setTimeout(r,20000));
const expr = `(() => {
  const g = window.aftermiles.game;
  const r = g.renderer.info;
  const mem = performance.memory || {};
  let objects = 0, meshes = 0;
  const tex = new Map();
  g.scene.traverse(o => {
    objects++; if (o.isMesh) meshes++;
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      if (!m) continue;
      for (const k of ['map','normalMap','roughnessMap','emissiveMap','alphaMap']) {
        const t = m[k];
        if (t) tex.set(t.uuid, (t.image?.width || 0) + 'x' + (t.image?.height || 0));
      }
    }
  });
  const sizes = {};
  for (const v of tex.values()) sizes[v] = (sizes[v] || 0) + 1;
  return {
    textures: r.memory.textures,
    materialTextures: tex.size,
    textureSizes: sizes,
    geometries: r.memory.geometries,
    calls: r.render.calls,
    triangles: r.render.triangles,
    objects, meshes,
    jsUsedMB: +(mem.usedJSHeapSize/1048576).toFixed(1),
    jsTotalMB: +(mem.totalJSHeapSize/1048576).toFixed(1),
    pixelRatio: g.renderer.getPixelRatio(),
    shadow: g.sun.shadow.mapSize.toArray(),
    sceneChildren: g.scene.children.length,
  };
})()`;
const res = await send('Runtime.evaluate',{expression:expr,returnByValue:true});
if (res.result?.exceptionDetails) console.log('EX', res.result.exceptionDetails.text, res.result.exceptionDetails.exception?.description);
console.log(JSON.stringify(res.result.result?.value,null,2));
ws.close();
