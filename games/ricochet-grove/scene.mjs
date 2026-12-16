import * as T from '/src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=80c5ab7d5511007f';

const palette = { peg: 0xe19752, dew: 0x65e6ce, wind: 0xffd366, hinge: 0x78a5ee, lock: 0x8a9da4 };
const plant = [0xf4a569, 0xf0d57b, 0xe589bf, 0x9bd8fc, 0xe2a681];

export function mountGrove(host, stage, finish, { onLost, position, paused, motion }) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  const canvas = renderer.domElement;
  host.prepend(canvas);
  const scene = new T.Scene();
  const moon = stage.id > 30;
  scene.background = new T.Color(moon ? 0x183b5d : 0x7cd4cf);
  const camera = new T.OrthographicCamera(-3, 3, 3, -3, .1, 80);
  camera.position.set(.76, .8, 12);
  camera.lookAt(0, -.08, 0);
  const key = new T.DirectionalLight(moon ? 0xc3dcff : 0xffe8c5, 2.58);
  key.position.set(-3, 5, 8);
  const rim = new T.DirectionalLight(0x92e7ff, 1.04);
  rim.position.set(4, -1, 5);
  scene.add(new T.HemisphereLight(moon ? 0xc5dcff : 0xfffaee, 0x536592, 1.96), key, rim);
  const materials = new Map();
  const geo = { box: new T.BoxGeometry(), ball: new T.IcosahedronGeometry(1, 1),
    gem: new T.OctahedronGeometry(1), ring: new T.TorusGeometry(1, .09, 6, 28) };
  function material(color, emissive = 0) {
    const key = color + ':' + emissive;
    if (!materials.has(key)) materials.set(key, new T.MeshStandardMaterial({
      color, emissive, emissiveIntensity: emissive ? .42 : 0, roughness: .66, metalness: .08,
    }));
    return materials.get(key);
  }
  function mesh(kind, col, x, y, z, w, h, d, parent = scene, glow = 0) {
    const m = new T.Mesh(geo[kind], material(col, glow));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    parent.add(m);
    return m;
  }
  const box = (...args) => mesh('box', ...args);
  const wood = finish === 'amber' ? 0x714029 : finish === 'moon' || moon ? 0x244055 : 0x4e3828;
  const plank = moon ? 0x183c5d : 0x23645b;
  const scenery = [];
  function tile(color, x, y, z, w, h, d, angle = 0) {
    scenery.push({ color, x, y, z, w, h, d, angle });
  }
  // The conservatory has actual glass panes, mullions and planting blocks.
  tile(moon ? 0x1d4261 : 0x489e93, 0, .5, -3, 15, 13, .2);
  for (let c = -5; c <= 5; c++) {
    tile(moon ? 0x315b85 : 0x8dd9d6, c * 1.5, 2, -2.8, 1.41, 4.85, .055);
    tile(moon ? 0x224b67 : 0x4d9991, c * 1.5, -2.8, -2.82, 1.42, 3.9, .06);
    tile(0x448079, c * 1.5 - .76, 1, -2.72, .072, 8, .17);
    tile(moon ? 0x537eaf : 0xd2f4dd, c * 1.5 - .4, 2.04, -2.69, .037, 3.88, .02, -.19);
    const x = c * 1.31 + .21;
    tile(0x244b43, x, -3.05 - (c & 1) * .12, -.97, 1.21, .36, .55);
    tile(moon ? 0x4d8f80 : 0x6eac78, x, -2.79 - (c & 1) * .12, -.91, 1.02, .18, .42);
    tile(moon ? 0x7e9bc2 : 0xd7b075, x + .25, -2.63 - (c & 1) * .12, -.85, .14, .15, .14);
  }
  for (const y of [-2.8, 1.1, 3.65]) tile(0x48786d, 0, y, -2.66, 18, .105, .17);
  for (const sign of [-1, 1]) {
    tile(0x283b42, sign*3.03, -2.02, -.31, .3, .61, .43);
    tile(0xaa744f, sign*3.03, -1.69, -.23, .42, .12, .53);
    tile(moon ? 0x87d8f7 : 0xffcb70, sign*3.03, -1.44, -.22, .27, .38, .3);
    tile(0xb88150, sign*3.03, -1.22, -.22, .39, .085, .43);
  }
  // Small orchard caretaker at the board's foot: cuboid muzzle, copper clasp,
  // layered moss shell and gardening cap retain Taro's silhouette.
  const mascot = [
    [0x355e4d,-.19,.11,-.12,.48,.34,.32],
    [0x54965b,-.27,.25,-.17,.45,.21,.35],
    [0x83af5d,-.26,.39,-.18,.34,.13,.26],
    [0xaacf6c,-.24,.49,-.18,.25,.09,.18],
    [0x64875a,-.14,.06,.12,.41,.18,.21],
    [0x8aa05b,.04,.26,.07,.27,.24,.25],
    [0xacbd6d,.06,.39,.1,.33,.31,.27],
    [0xd1cc76,.13,.30,.24,.24,.11,.19],
    [0xfbfae2,.02,.42,.25,.068,.095,.02],
    [0xfbfae2,.18,.42,.25,.068,.095,.02],
    [0x303734,.03,.41,.27,.033,.057,.02],
    [0x303734,.19,.41,.27,.033,.057,.02],
    [0x8b6040,.06,.58,.12,.40,.08,.30],
    [0xc19456,.07,.64,.12,.28,.08,.24],
    [0xddd4a0,.02,.18,.23,.26,.13,.025],
    [0xc79854,.02,.24,.249,.075,.057,.025],
    [0x8f9f55,-.28,.04,.18,.13,.13,.17],
    [0xa4ac62,.16,.04,.15,.13,.13,.17],
  ];
  for (const [color,x,y,z,w,h,d] of mascot) tile(color,-2.71+x*.91,-2.92+y*.91,.2+z,w*.91,h*.91,d*.91);
  // Vines stay behind the frame. All small greenhouse details share one draw.
  for(let i=-7;i<=7;i++){
    const px=i*.56, py=3.24+.46*Math.cos(i*.39);
    tile(moon?0x487d97:0xba813d,px,py,-1.08,.62,.082,.07,-.32*Math.sin(i*.39));
    const sign=i%2 ? -1 : 1;
    tile(0x31835f,px-.13,py+.09,-.91,.33,.16,.2,-.47);
    tile(0x83bd54,px+.09,py+.12,-.89,.21,.17,.18,.63);
    if(i%3===0) {
      tile(0x7c532f,px,py-.16,-1,.032,.3,.05);
      tile(moon?0x93ebff:0xffc555,px,py-.35,-.93,.18,.23,.16,.1);
    }
    for(let j=0;j<3;j++){
      const y=-3.34-j*.29+(i%3)*.055;
      tile([0x276554,0x297e63,0x449659][j],px,y,-.73+j*.2,.63,.42,.42);
      tile(j===1?0x84b84d:0x63a656,px-.19,y+.18,-.36+j*.2,.31,.13,.18,sign*.45);
      if((i+j)%3===0)tile(plant[(i+j+10)%5],px+.14,y+.21,-.24+j*.2,.14,.16,.15,.26);
    }
  }
  const backdrop = new T.InstancedMesh(geo.box, material(0xffffff), scenery.length);
  const transform = new T.Object3D();
  scenery.forEach(({color,x,y,z,w,h,d,angle},i) => {
    transform.position.set(x,y,z); transform.scale.set(w,h,d); transform.rotation.z = angle;
    transform.updateMatrix(); backdrop.setMatrixAt(i,transform.matrix); backdrop.setColorAt(i,new T.Color(color));
  });
  scene.add(backdrop);
  box(wood, 0, 0, -.44, 5.52, 5.48, .5);
  box(plank, 0, 0, -.16, 5.26, 5.23, .15);
  for (let c = 0; c < 5; c++) {
    box(c % 2 ? (moon ? 0x204b65 : 0x28665f) : (moon ? 0x1d425f : 0x225b55), (c-2) * 1.01, .07, -.048, .91, 4.68, .04);
  }
  for (const sign of [-1, 1]) {
    box(0xb57647, sign * 2.66, 0, .03, .17, 5.4, .35);
    box(0x684b3e, sign * 2.78, 0, -.06, .13, 5.55, .3);
    for (const y of [-2.55, 2.55]) mesh('gem', 0xf9b86c, sign * 2.67, y, .27, .075, .075, .06);
  }
  box(0xab764e, 0, 2.67, -.08, 5.7, .14, .43);
  box(0x906349, 0, -2.68, -.04, 5.7, .14, .52);
  // Tiered planting blocks soften the frame without covering the active board.
  for (const s of [-1, 1]) {
    box(0x243b3a, s*2.86, -2.58, .17, .42, .29, .62);
    box(0x498364, s*2.89, -2.37, .15, .28, .17, .39);
    box(0x6b9b66, s*2.83, -2.22, .15, .19, .13, .29);
    box(0x2b6052, s*2.9, -1.93, -.28, .31, 1.11, .35);
    mesh('gem', moon ? 0x8dceff : 0xffc672, s * 2.87, -1.27, -.1, .15, .21, .15, scene, moon ? 0x8dceff : 0xffc672);
  }
  function at(row, col, z = .48) {
    // Reserve the final gap for the flower head. Interpolate the final wind
    // step in that gap so a rebound cannot dip below the destination.
    const lastRow=stage.rows-1;
    const y = row >= lastRow ? -1.37-(row-lastRow)*1.01 : 2.44-(row+1)*3.81/stage.rows;
    return new T.Vector3((col - 2) * .99, y, z);
  }
  const pegs = stage.pegs.map(({ kind }, i) => {
    const p = at(Math.floor(i / 5), i % 5);
    const g = new T.Group();
    scene.add(g);
    g.position.copy(p);
    const base = box(kind === 'lock' ? 0x546773 : 0x755443, 0, 0, -.25, .53, .32, .18, g);
    const lever = new T.Group(); g.add(lever);
    box(palette[kind], .064, .026, -.035, .49, .12, .18, lever);
    mesh('gem', palette[kind], .28, .027, -.012, .123, .101, .09, lever, kind === 'dew' ? palette.dew : 0);
    mesh('gem', 0xf3c07d, -.11, .005, .085, .088, .088, .055, g);
    return { g, base, lever, kind, angle: 0, flash: 0 };
  });
  const seeds = stage.beds.map((c, i) => {
    const p = at(stage.rows, c);
    const pot = new T.Group(); pot.position.copy(p); scene.add(pot);
    box(0xbe7c60, 0, -.09, -.09, .54, .32, .43, pot);
    box(0xe0ae87, 0, .1, -.1, .68, .13, .53, pot);
    box(0x382b29, 0, .176, -.1, .52, .033, .39, pot);
    const flower = new T.Group(); flower.position.y = .18; pot.add(flower);
    box(0x66b876, 0, .24, -.08, .08, .45, .095, flower);
    box(0x4eac73, .12, .15, -.08, .22, .13, .11, flower).rotation.z = .5;
    for (const [x,y] of [[-.14,.42],[.14,.42],[0,.28],[0,.56]]) {
      box(plant[c], x, y, -.04, .155, .16, .14, flower);
    }
    box(0xffda83, 0, .422, .07, .15, .16, .11, flower);
    return { c, i, flower, grow: 0 };
  });
  const mouths = stage.mouths.map(col => {
    const p = at(-1, col);
    return mesh('ring', 0xb98c66, p.x, p.y, .18, .227, .227, .227);
  });
  // Batch fixed woodwork and planters, leaving the levers and bulbs movable.
  const trimParts=scene.children.filter(o=>o.geometry===geo.box && !o.isInstancedMesh);
  const trim=new T.InstancedMesh(geo.box,material(0xffffff),trimParts.length);
  trimParts.forEach((part,i)=>{
    part.updateMatrix();
    trim.setMatrixAt(i,part.matrix);
    trim.setColorAt(i,part.material.color);
    scene.remove(part);
  });
  scene.add(trim);
  const seed = mesh('ball', 0xffb638, 0, 0, 0, .173, .173, .173, scene, 0xf47812);
  box(0xfff2b2,-.27,.32,.85,.46,.34,.12,seed);
  const bloomRing=mesh('ring',0xffe398,0,0,.7,.38,.38,.38,scene,0xe3b143);
  bloomRing.visible=false;
  const sparks=Array.from({length:6},()=>mesh('gem',0xffeca0,0,0,0,.05,.05,.05,scene,0xffb23a));
  for(const s of sparks)s.visible=false;
  let impact=null;
  function pulse(point,color,final=false) {
    if(motion())return;
    impact={point,color,age:0,final};
    for(const spark of sparks)spark.material=material(color,color);
  }
  const traceMaterial = new T.LineBasicMaterial({ color: 0x9aeacf, transparent: true, opacity: .82 });
  const traceGeom = new T.BufferGeometry();
  const tracePoints = new Float32Array(20 * 3);
  traceGeom.setAttribute('position', new T.BufferAttribute(tracePoints, 3));
  const playGuide=Array.from({length:20},()=>box(0xffdc80,0,0,0,.10,.10,.08,scene,0x955113));
  // A single instanced ribbon gives the preview width on mobile WebGL.
  const ribbon=new T.InstancedMesh(geo.box,material(0xafffed,0x53cfc0),19);
  ribbon.frustumCulled=false;
  scene.add(ribbon);
  const trace = new T.Line(traceGeom, traceMaterial);
  trace.frustumCulled = false;
  scene.add(trace);
  let running = true, raf, age = 0, last = 0, path = [], lastFocus, animated = false, nextFrame;
  let perf = [], dirty=true, settling=0, draws=0;
  function updateProjection() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    dirty=true;
    const header=w/h>.8 && w/h<=1.6?50:0;
    const factor = Math.max(5.96 / Math.max(1,h-header), 6.35 / w);
    camera.left = -w * factor / 2; camera.right = w * factor / 2;
    camera.top = (h+header)*factor/2; camera.bottom = -(h-header)*factor/2;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    renderer.setSize(w, h, false);
    position((r, c) => {
      const p = at(r, c, .54).project(camera);
      return [(p.x + 1) * 50, (1 - p.y) * 50];
    });
  }
  const ro = new ResizeObserver(updateProjection);
  ro.observe(host);
  function contextLoss(e) { e.preventDefault(); onLost(); }
  canvas.addEventListener('webglcontextlost', contextLoss);
  function pose(current, preview, turn, mouth) {
    dirty=true; settling=380;
    lastFocus = mouth;
    const target=stage.beds[current.blooms];
    bloomRing.visible=target!=null;
    if(bloomRing.visible)bloomRing.position.copy(at(stage.rows,target,.62));
    pegs.forEach((peg, i) => {
      const { lever, base, kind } = peg;
      const d = stage.pegs[i].d * (((current.turned & 1 << i) !== 0) !== (turn === i) ? -1 : 1);
      peg.angle = d * -.39;
      lever.children[1].position.x=d*.28;
      lever.children[0].position.x=d*.064;
      lever.scale.setScalar(i === turn ? 1.18 : 1);
      base.material = material(turn===i ? 0x54daad : kind==='lock' ? 0x43566c : 0x824c2a);
      if(kind==='dew'){
        // A spent spring still deflects the seed.
        const used=Boolean(current.wet & 1 << i);
        lever.children[0].material=material(used?palette.peg:palette.dew);
        lever.children[1].material=material(used?palette.peg:palette.dew,used?0:palette.dew);
      }
    });
    seeds.forEach(({ i, flower }) => { flower.visible = current.blooms > i; });
    mouths.forEach((m, i) => { m.material = material(stage.mouths[i] === mouth ? 0xfbd384 : 0xb98c66); });
    ribbon.visible = trace.visible = Boolean(preview);
    playGuide.forEach((bead,i)=>{
      const p=preview?.path[i];
      bead.visible=Boolean(p && i>0);
      if(!bead.visible)return;
      bead.position.copy(at(p.row,p.col,.68));
      bead.rotation.z=Math.PI/4;
      bead.scale.setScalar(p.kind==='wall'?.15:.095);
    });
    if (preview) {
      preview.path.forEach(({ row, col }, i) => at(row, col, .34).toArray(tracePoints, i * 3));
      ribbon.material=preview.matched?material(0x9effe1,0x3ba798):material(0xffb460,0xe07328);
      ribbon.count=preview.path.length-1;
      for(let i=0;i<ribbon.count;i++){
        const a=preview.path[i],b=preview.path[i+1];
        const from=at(a.row,a.col,.62),to=at(b.row,b.col,.62);
        transform.position.lerpVectors(from,to,.5);
        transform.scale.set(from.distanceTo(to),.045,.016);
        transform.rotation.z=Math.atan2(to.y-from.y,to.x-from.x);
        transform.updateMatrix();
        ribbon.setMatrixAt(i,transform.matrix);
      }
      ribbon.instanceMatrix.needsUpdate=true;
      traceGeom.setDrawRange(0, preview.path.length);
      traceGeom.attributes.position.needsUpdate = true;
      traceMaterial.color.setHex(preview.matched ? 0x9af6da : 0xffb985);
    }
  }
  function fly(shot, onContact, done) {
    path = shot.path.map(p => at(p.row, p.col));
    age = 0; animated = true;
    seed.visible = true;
    seed.position.copy(path[0]);
    seed.rotation.set(0, 0, 0);
    ribbon.visible = trace.visible = false;
    playGuide.forEach(p=>{p.visible=false;});
    let index = 0;
    const period = motion() ? 70 : 152;
    nextFrame = dt => {
      age += dt;
      const next = Math.min(path.length - 1, Math.floor(age / period));
      while (index < next) {
        index++;
        const contact = shot.path[index];
        if (contact.index !== undefined) pegs[contact.index].flash = 1;
        if(contact.kind==='bed')pulse(path[index],shot.matched?0xffe970:0xff8453,true);
        else if(contact.kind!=='windStep')pulse(path[index],palette[contact.kind]??0xffdd91);
        onContact(contact);
      }
      if (index >= path.length - 1) {
        seed.position.copy(path.at(-1));
        nextFrame = undefined;
        animated = false;
        done();
        return;
      }
      const frac = (age % period) / period;
      seed.position.lerpVectors(path[index], path[index + 1], frac);
      seed.position.z += .28 + Math.sin(frac * Math.PI) * (motion() ? .04 : .23);
      const stretch=motion()?0:.13*Math.cos(Math.PI*frac*2);
      seed.rotation.y=stretch;
      if(!motion()){
        seed.rotation.x += .003 * dt;
        seed.rotation.z -= .004 * dt;
      }
    };
  }
  seed.visible = false;
  updateProjection();
  function frame(now) {
    if (!running) return;
    // Still boards keep their last frame. Keep the lightweight timebase alive
    // so a resumed shot never consumes the interval spent in the menu.
    if(paused() || (!dirty && !animated && !impact && settling<=0)){
      last=0;
      raf=requestAnimationFrame(frame);
      return;
    }
    const dt = last ? Math.min(now - last, 50) : 0;
    dirty=false;
    settling=Math.max(0,settling-dt);
    if (last && !paused()) {
      perf.push(now - last);
      if (perf.length > 180) perf.shift();
    }
    last = now;
    if (!paused()) {
      if (animated) nextFrame(dt);
      if(impact){
        const f=Math.min(1,(impact.age+=dt)/(impact.final?330:132));
        sparks.forEach((s,i)=>{
          const angle=i*Math.PI/3+.24;
          const radius=(.15+f*(impact.final ? .49 : .22));
          s.visible=f<1;
          s.position.copy(impact.point);
          s.position.x+=Math.cos(angle)*radius;
          s.position.y+=Math.sin(angle)*radius;
          s.position.z=.91;
          s.scale.setScalar((impact.final ? .09 : .06)*(1-f));
        });
        if(f===1)impact=null;
      }
      pegs.forEach(peg => {
        peg.lever.rotation.z += (peg.angle - peg.lever.rotation.z) * (motion() ? 1 : Math.min(1, dt / 70));
        peg.flash = Math.max(0, peg.flash - dt / 140);
        peg.g.position.z = .48 + peg.flash * (motion() ? 0 : .13);
        peg.g.scale.y=motion()?1:1-.26*peg.flash;
      });
      seeds.forEach(item => {
        if (!item.flower.visible) { item.grow = 0; return; }
        item.grow = Math.min(1, item.grow + dt / (motion() ? 70 : 260));
        item.flower.rotation.z=motion()?0:Math.sin(item.grow*Math.PI)*.25;
        item.flower.scale.setScalar(.25 + .75 * Math.sin(item.grow * Math.PI / 2));
      });
    }
    renderer.render(scene, camera);
    draws++;
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return {
    pose, fly, hideSeed() { seed.visible = false; }, stats: () => ({
      revision: T.REVISION, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, dpr: renderer.getPixelRatio(),
      draws, frames:perf.length, p50:[...perf].sort((a,b)=>a-b)[Math.floor(perf.length*.5)]??0,
      p95: [...perf].sort((a,b) => a-b)[Math.floor(perf.length * .95)] ?? null, mouth: lastFocus,
    }),
    dispose() {
      running = false; cancelAnimationFrame(raf); ro.disconnect();
      canvas.removeEventListener('webglcontextlost', contextLoss);
      Object.values(geo).forEach(g => g.dispose());
      materials.forEach(m => m.dispose()); backdrop.dispose(); trim.dispose(); ribbon.dispose(); traceGeom.dispose(); traceMaterial.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    },
  };
}
