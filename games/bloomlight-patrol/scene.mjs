import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import { WIDTH, DEPTH } from './stages.mjs?wp-media=fffc7c8e8edac948';
import { gateState } from './model.mjs?wp-media=855b920664529333';

const STONE = 0x222d43;
const GOLD = 0xf3a85c;
const MINT = 0x7be6c0;
const COPPER = 0xa96043;
const NIGHT = 0x0d222b;

export function openGarden(host, stage, reduced) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.setClearColor(NIGHT, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.replaceChildren(canvas);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-8, 8, 10, -10, .1, 110);
  camera.position.set(0, 20, 12);
  camera.lookAt(0, 0, 0);
  scene.add(new T.HemisphereLight(0xcaf0e6, 0x716458, 1.15));
  const key = new T.DirectionalLight(0xffdbb2, 2.45);
  key.position.set(-7, 9, 7);
  scene.add(key);

  const box = new T.BoxGeometry(1, 1, 1);
  const oct = new T.OctahedronGeometry(1);
  const pool = new Map();
  const materials = new Set();
  const geometries = new Set([box, oct]);
  const color = (value, emission = 0) => {
    const k = value + ':' + emission;
    if (!pool.has(k)) {
      const material = new T.MeshStandardMaterial({ color: value, roughness: .76,
        emissive: value, emissiveIntensity: emission, metalness: .08 });
      pool.set(k, material);
      materials.add(material);
    }
    return pool.get(k);
  };
  function mesh(parent, material, x, y, z, w, h, d, geometry = box) {
    const object = new T.Mesh(geometry, material);
    object.position.set(x, y, z);
    object.scale.set(w, h, d);
    parent.add(object);
    return object;
  }
  // Stagger the blue slate slabs, with an inset top and a separate lit bevel.
  mesh(scene, color(STONE), 0, -.23, 0, WIDTH, .4, DEPTH);
  const slab = new T.BufferGeometry();
  const corners = [[-.44,-.5],[-.5,-.41],[-.5,.41],[-.44,.5],[.44,.5],[.5,.41],[.5,-.41],[.44,-.5]];
  const vertices = [], faces = [];
  for (const [x,z] of corners) vertices.push(x*.94, .048, z*.92);
  for (const [x,z] of corners) vertices.push(x, -.019, z);
  for (let i = 1; i < 7; i++) faces.push(0, i, i+1);
  for (let i = 0; i < 8; i++) {
    const j = (i+1)%8;
    faces.push(i, i+8, j, j, i+8, j+8);
  }
  slab.setAttribute('position', new T.Float32BufferAttribute(faces.flatMap(i => vertices.slice(i*3, i*3+3)), 3));
  slab.computeVertexNormals();
  geometries.add(slab);
  const paving = new T.InstancedMesh(slab, color(0xffffff), 17 * 8);
  const m = new T.Object3D();
  const put = (batch, index, x, y, z, w, h, d, angle, paint) => {
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.y = angle;
    m.updateMatrix();
    batch.setMatrixAt(index, m.matrix);
    if (paint !== undefined) batch.setColorAt(index, new T.Color(paint));
  };
  const dusk = stage.night ? 0x28295a : 0x243e66;
  const moon = stage.night ? 0x4d599b : 0x568bb8;
  let stone = 0;
  for (let row = 0; row < 17; row++) {
    const z = (row - 8) * DEPTH / 17;
    const count = 7 + row % 2;
    let edge = -WIDTH / 2;
    for (let col = 0; col < count; col++) {
      const next = col === count - 1 ? WIDTH / 2 :
        -WIDTH / 2 + (col + 1 - row % 2 * .5) * WIDTH / 7 + .22 * Math.sin(43*row + 19*col);
      const x = (edge + next) / 2;
      const shade = Math.exp(-.085 * (x - .95*Math.sin(z*.64))**2);
      const tone = new T.Color(dusk).lerp(new T.Color(moon), shade * (.66 + .14*Math.sin(stone * 83)))
        .lerp(new T.Color(0xc48667), .095 * (1+Math.sin(z*.77+x*.68)) * (1-shade));
      put(paving, stone++, x, 0, z, next-edge-.016, 1, DEPTH/17-.02, 0, tone);
      edge = next;
    }
  }
  paving.count = stone;
  scene.add(paving);

  // A gilded chrysanthemum mosaic in the slate. All facets sit under the
  // shelter, gate markers, moving light trails and the lantern radius.
  const inlayPetals = new T.InstancedMesh(oct, color(0xffffff), 16 * 3 + 10 * 9);
  const inlayCores = new T.InstancedMesh(oct, color(0xad8164,.08), 16);
  let petal = 0;
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8 + Math.PI / 16;
    const radial = (batch, index, radius, w, d, angle, tint) =>
      put(batch, index, Math.sin(angle)*radius, .06, Math.cos(angle)*radius, w, .01, d, angle, tint);
    radial(inlayPetals, petal++, 1.87, .31, i%2 ? .62 : .96, a, i%2 ? 0x497b93 : 0x365d85);
    radial(inlayPetals, petal++, 1.07, .215, .62, a+.196, i%2 ? 0xa9748c : 0xb18469);
    radial(inlayPetals, petal++, .39, .077, .21, a, 0xd59f60);
    radial(inlayCores, i, i%2 ? 2.74 : 3.1, .075, .18, a);
  }
  for (let i = 0; i < 10; i++) {
    const side = i%2 ? -1 : 1;
    const z = (Math.floor(i/2)-2) * 3.53 + side*.39;
    for (let n = 0; n < 9; n++) {
      const t = n / 8;
      const x = side * (5.75 - 2.37*t);
      put(inlayPetals, petal++, x, .06, z+side*Math.sin(t*2.4),
        .14, .01, .34, side*(n%2 ? .51 : 1.8) + t*.63, n%2 ? 0x428984 : 0x36697e);
    }
  }
  scene.add(inlayPetals, inlayCores);

  // Layered low hedges and lanterns frame the playable area on all sides.
  const hedge = new T.InstancedMesh(box, color(0xffffff), 90);
  const petals = new T.InstancedMesh(oct, color(0xffffff), 24*16 + 90*2);
  for (let i = 0; i < hedge.count; i++) {
    const side = i % 2 ? -1 : 1;
    const along = i < 54;
    const x = along ? side * (6.48 + (i % 5) * .12) : (((i-54) >> 1) - 8.5)*.73;
    const z = along ? (i >> 1) * .7 - 9.1 : side * 9.68;
    put(hedge, i, x, .04, z, 1.12, .58 + (i%7)*.085, 1.02, (i%3)*.24,
      [0x224758,0x25565a,0x173942,0x274263,0x346461][i%5]);
    for (let j=0; j<2; j++) {
      put(petals, 24*16 + i*2+j, x+.26*Math.cos(i+j), .47, z+.24*Math.sin(i+j),
        .24, .18, .49, i*2.4 + j*1.1, j ? 0x267669 : 0x214962);
    }
  }
  for (let i = 0; i < 24; i++) {
    const side = i%2 ? -1 : 1;
    const x = i < 16 ? side*6.19 : (((i-16) >> 1)-1.5)*3.12;
    const z = i < 16 ? (i >> 1)*2.28 - 8 : side*9.52;
    const tone = [0xde6645,0xba3767,0xa64686,0xf49951,0xdc3465][i%5];
    for (let j = 0; j < 16; j++) {
      const angle = j*Math.PI/4 + (j < 8 ? 0 : Math.PI/8);
      const r = j < 8 ? .37 : .2;
      put(petals, i*16+j, x+r*Math.sin(angle), j<8 ? .61 : .77, z+r*Math.cos(angle),
        .17, .15, r, angle, new T.Color(tone).multiplyScalar(j<8 ? .72 : 1.42));
    }
  }
  scene.add(hedge, petals);
  const paths = new T.InstancedMesh(box, color(0xb88354,.14), 4 + 8*3);
  for (const side of [-1,1]) {
    put(paths, side<0 ? 0 : 1, side*5.93, .061, 0, .08, .02, DEPTH, 0);
    put(paths, side<0 ? 2 : 3, 0, .061, side*8.94, WIDTH, .02, .08, 0);
  }
  const windows = new T.InstancedMesh(box, color(0xffb45a,1.4), 8);
  for (let i = 0; i < 8; i++) {
    const x = (i%2 ? -1 : 1)*6.18, z = (i>>1)*4.56-6.84;
    put(paths, 4+3*i, x, .33, z, .6, .62, .58, 0, 0x67546a);
    put(windows, i, x, 1.01, z, .48, .73, .51, 0);
    put(paths, 5+3*i, x, 1.41, z, .68, .13, .68, 0, 0x4f4066);
    put(paths, 6+3*i, x, 1.54, z, .4, .14, .4, 0);
  }
  scene.add(paths, windows);

  // Vertex colour fades the reflected light to black at its edge. No
  // textures, extra light sources or shadow passes are needed.
  const wash = new T.CircleGeometry(1,24);
  const tint = new Float32Array(wash.attributes.position.count*4);
  tint.fill(1,0,4);
  wash.setAttribute('color',new T.BufferAttribute(tint,4));
  geometries.add(wash);
  const reflection = (x,z,r,hue,opacity) => {
    const mat = new T.MeshBasicMaterial({color:hue, vertexColors:true, transparent:true,
      blending:T.AdditiveBlending, depthWrite:false, opacity});
    materials.add(mat);
    const pool = mesh(scene,mat,x,.072,z,r,r,1,wash);
    pool.rotation.x = -Math.PI/2;
    return pool;
  };
  const sconces = Array.from({length:8},(_,i) =>
    reflection((i%2 ? -1 : 1)*6.18,(i>>1)*4.56-6.84,2.65,0xff8836,.4));
  if (stage.shelter) {
    const fabric = color(0x386d66);
    mesh(scene, fabric, -4.65, .07, 0, 2.1, .07, 2.4);
    mesh(scene, fabric, 4.65, .07, 0, 2.1, .07, 2.4);
  }
  const gates = stage.gates.map(gate => {
    const bronze = color(0xa37055);
    const leftEdge = gate.side ? -4.52 : -6;
    const rightEdge = -leftEdge;
    const left = gate.center - 1.66;
    const right = gate.center + 1.66;
    mesh(scene, color(0x315552), (leftEdge + left) / 2, .31, gate.z, left - leftEdge, .59, .18);
    mesh(scene, color(0x315552), (rightEdge + right) / 2, .31, gate.z, rightEdge - right, .59, .18);
    for (const x of [left, right]) {
      mesh(scene, bronze, x, .55, gate.z, .24, 1.0, .32);
      mesh(scene, color(GOLD,.24), x, 1.12, gate.z, .36,.16,.36);
    }
    const wing = color(0xb36745);
    const a = mesh(scene, wing, gate.center - .8, .34, gate.z, 1.65, .56, .21);
    const b = mesh(scene, wing, gate.center + .8, .34, gate.z, 1.65, .56, .21);
    const markers = [-.34, .34].map(offset =>
      mesh(scene, color(GOLD,.5), gate.center, .09, gate.z + offset, 3.2, .035, .055));
    return { a, b, gate, markers };
  });

  const player = new T.Group();
  scene.add(player);
  const lanternGlow = new T.PointLight(0xffbd7a, 21, 5.2, 2);
  scene.add(lanternGlow);
  const lamp = new T.Group();
  player.add(lamp);
  const charcoal = color(0x232e33);
  const darkBrass = color(0x7c4935);
  const warmGlass = color(0xffd49a, 1.08);
  const lantern = mesh(lamp, darkBrass, 0, .19, -.28, 1.07,.28,.87);
  mesh(lamp, warmGlass, 0,.59,-.28,.62,.63,.57);
  mesh(lamp, darkBrass, 0,.95,-.28,.86,.14,.77);
  mesh(lamp, color(COPPER), 0,1.083,-.28,.57,.16,.51);
  for (const x of [-.49,.49]) mesh(lamp, charcoal,x,.17,-.28,.19,.37,.6);
  const raccoon = new T.Group();
  player.add(raccoon);
  const fur = color(0xaf7855);
  const lightFur = color(0xe9c69d);
  const mask = color(0x384648);
  mesh(raccoon, fur, 0,.56,.55,.66,.68,.55);
  mesh(raccoon, color(0x247f77), 0,.89,.54,.74,.19,.60);
  mesh(raccoon, color(MINT), .22,.73,.24,.15,.27,.095);
  mesh(raccoon, fur, 0,1.11,.53,.84,.66,.68);
  mesh(raccoon, lightFur, 0,1.03,.15,.5,.28,.28);
  mesh(raccoon, mask, 0,1.11,.001,.18,.11,.08);
  for (const x of [-.27,.27]) {
    mesh(raccoon, mask,x,1.24,.182,.265,.22,.08);
    mesh(raccoon, color(0xf8ead3), x,1.25,.136,.095,.105,.035);
    mesh(raccoon, charcoal, x,1.55,.59,.257,.23,.27);
  }
  const paws = [-.23,.23].map(x => mesh(raccoon, charcoal, x,.19,.55,.26,.37,.26));
  mesh(raccoon, fur, 0,.34,1.02,.34,.32,.54);
  mesh(raccoon, mask, 0,.49,1.32,.32,.29,.22);
  mesh(raccoon, fur, 0,.59,1.47,.27,.24,.2);

  const auraGeometry = new T.RingGeometry(.96, 1, 64);
  geometries.add(auraGeometry);
  const shadows = new T.CircleGeometry(1, 28);
  geometries.add(shadows);
  const shadowMat = new T.MeshBasicMaterial({color:0x161d25, opacity:.49, transparent:true, depthWrite:false});
  materials.add(shadowMat);
  const shadow = mesh(scene, shadowMat,0,.09,0,.72,1.15,1,shadows);
  shadow.rotation.x = -Math.PI / 2;
  const auraMat = new T.MeshBasicMaterial({ color: MINT, transparent: true, opacity: .62, side: T.DoubleSide, depthWrite: false });
  materials.add(auraMat);
  const aura = mesh(scene, auraMat, 0, .08, 0, 3, 3, 3, auraGeometry);
  aura.rotation.x = -Math.PI / 2;

  const lightNodes = Array.from({ length: stage.total }, () => {
    const group = new T.Group();
    scene.add(group);
    const spark = mesh(group, color(0xffe7b0, 1.2), 0, 0, 0, .36,.34,.36);
    const rim = mesh(group, color(GOLD,.8), 0, 0, 0, .32,.065,.32);
    const tail = mesh(scene,color(MINT,.75),0,.092,0,.06,.02,1);
    return { group, spark, rim, tail };
  });
  const stands = [];
  for (const [i,lane] of stage.lanes.entries()) {
    const shared = stands.find(stand => stand.x===lane.end.x && stand.z===lane.end.z);
    if (shared) {
      shared.lanes.push(i);
      continue;
    }
    const group = new T.Group();
    group.position.set(lane.end.x,.08,lane.end.z);
    scene.add(group);
    const hot = lane.shape ? 0xf288cc : 0xffc866;
    const base = color(lane.shape ? 0x875186 : 0x9a754c);
    const seat = mesh(group, base, 0,.09,0, 1.56,.18,1.56);
    if (lane.shape) seat.rotation.y = Math.PI / 4;
    const crown = Array.from({length:lane.shape ? 4 : 6}, (_, k) => {
      const angle = k * Math.PI * 2 / (lane.shape ? 4 : 6);
      const petal = mesh(group, color(hot,.2), Math.sin(angle) * .70,.28, Math.cos(angle) * .70, .33,.23,.51, oct);
      petal.rotation.y = angle;
      return petal;
    });
    const core = mesh(group,color(hot,.8),0,.27,0,.37,.19,.37,oct);
    const glow = reflection(lane.end.x,lane.end.z,2.3,hot,.23);
    stands.push({ crown,core,glow,color:hot,x:lane.end.x,z:lane.end.z,lanes:[i] });
  }

  const cursor = new T.Vector3(), pointer = new T.Vector2();
  const ray = new T.Raycaster();
  const ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
  let last = null;
  let yaw = 0;
  let clock = 0;
  let turned = false;
  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    const ratio = width / height;
    turned = height < 420 && ratio > 1.4;
    camera.position.set(turned ? 12 : 0, 20, turned ? 0 : 12);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const visibleDepth = turned ? Math.max(6.45, 9.7 / ratio) : Math.max(9.5, 6.55 / ratio);
    camera.top = visibleDepth;
    camera.bottom = -visibleDepth;
    camera.left = -visibleDepth * ratio;
    camera.right = visibleDepth * ratio;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function pick(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.set((clientX - rect.left) * 2 / rect.width - 1, 1 - (clientY - rect.top) * 2 / rect.height);
    ray.setFromCamera(pointer, camera);
    return ray.ray.intersectPlane(ground, cursor) ? { x: cursor.x, z: cursor.z } : null;
  }

  function project(x,z,elevation=.45,logical=false) {
    const rect = logical ? {width:canvas.clientWidth,height:canvas.clientHeight} : canvas.getBoundingClientRect();
    cursor.set(x, elevation, z).project(camera);
    return { x: (cursor.x + 1) * rect.width / 2, y: (1 - cursor.y) * rect.height / 2 };
  }

  function draw(run, dt, brass = false) {
    clock += reduced.matches ? 0 : dt;
    const gone = last && Math.hypot(run.lamp.x - last.x, run.lamp.z - last.z);
    if (gone > .006) {
      const angle = Math.atan2(last.x - run.lamp.x,last.z - run.lamp.z);
      const delta = Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw));
      yaw += delta * .2;
    }
    last = { ...run.lamp };
    player.position.set(run.lamp.x, .08, run.lamp.z);
    lanternGlow.position.set(run.lamp.x, 1.35, run.lamp.z);
    lanternGlow.intensity = 21 + (reduced.matches ? 0 : Math.sin(clock * 3) * 2);
    sconces.forEach((lamp,i) => {
      lamp.material.opacity = reduced.matches ? .32 : .32 + .035*Math.sin(clock * 2.3 + i);
    });
    shadow.position.set(run.lamp.x,.105,run.lamp.z + .22);
    player.rotation.y = yaw;
    paws.forEach((paw,i) => {
      paw.rotation.x = gone > .006 && !reduced.matches ? Math.sin(clock * 19 + i * Math.PI) * .42 : 0;
    });
    lantern.material = brass ? color(GOLD, .25) : darkBrass;
    aura.position.set(run.lamp.x,.13,run.lamp.z);
    const boosted = run.ability > 0;
    aura.scale.setScalar(run.kit.radius + (boosted && run.kit.id !== 'wind' ? .65 : 0));
    const tint = run.filter ? (run.focus ? 0xf39ed9 : GOLD) : MINT;
    auraMat.color.setHex(boosted ? (run.kit.id === 'wind' ? 0x9ef5ff : 0xffedbf) : tint);
    auraMat.opacity = run.ability > 0 ? .9 : run.following ? .67 : .38;
    const nearestGate = gates.filter(item => Math.abs(item.gate.z-run.lamp.z)<3)
      .sort((a,b) => Math.abs(a.gate.z-run.lamp.z)-Math.abs(b.gate.z-run.lamp.z))[0];
    for (const item of gates) {
      const state = gateState(item.gate,run.elapsed);
      item.markers.forEach(marker => { marker.visible = item === nearestGate; });
      item.a.position.x = item.gate.center - (state.open ? 1.97 : .81);
      item.b.position.x = item.gate.center + (state.open ? 1.97 : .81);
      item.a.material = item.b.material = color(state.warning ? GOLD : state.open ? MINT : COPPER,.2);
    }
    for (const stand of stands) {
      const arrivals = stand.lanes.reduce((n,i)=>n+run.stands[i].count,0);
      const flare = Math.max(...stand.lanes.map(i=>run.stands[i].flare));
      const energy = reduced.matches ? 0 : flare;
      stand.glow.scale.setScalar(2.3 + .9 * energy);
      stand.glow.material.opacity = .23 + Math.min(.18, arrivals*.04) + flare*.42;
      stand.core.scale.setScalar(.19 + arrivals * .1 + flare * .18);
      stand.crown.forEach(petal => {
        petal.position.y = .27 + arrivals * .074 + flare * (reduced.matches ? .05 : .24);
        petal.rotation.x = arrivals * .19;
        petal.material = color(stand.color,arrivals ? .52 : .16);
      });
    }
    // At rest several gathered lights can occupy the same point under the
    // cart. Raise the visible sparks into a small row above it, keeping
    // trail anchors and the actual capture/delivery coordinates unchanged.
    const tucked = light => light.caught && !light.seated &&
      Math.hypot(run.lamp.x-light.x,run.lamp.z-light.z) < .82;
    const carried = run.lights.reduce((n,light) => n + Number(tucked(light)), 0);
    let slot = 0;
    lightNodes.forEach(({ group, spark, rim, tail },i) => {
      const light = run.lights[i];
      group.visible = Boolean(light && !light.seated);
      tail.visible = Boolean(group.visible && light.caught);
      if (!group.visible) return;
      group.position.set(light.x,.55 + Math.sin(clock * 3.3 + i) * .14,light.z);
      const packed = tucked(light);
      const lift = packed ? 1 : 0;
      const shift = packed ? (slot++ - (carried-1)/2)*.29 : 0;
      const blend = reduced.matches ? 1 : 1 - Math.exp(-dt*19);
      group.userData.lift = (group.userData.lift || 0) * (1-blend) + lift*blend;
      group.userData.shift = (group.userData.shift || 0) * (1-blend) + shift*blend;
      const raised = group.userData.lift;
      group.position.lerp(cursor.set(run.lamp.x, group.position.y, run.lamp.z), raised);
      group.position.y += raised * 2.21;
      if (turned) group.position.z -= group.userData.shift;
      else group.position.x += group.userData.shift;
      group.scale.setScalar(1 - .44*raised);
      spark.rotation.y = clock * 2.4 + i;
      const shape = run.stands[light.group].shape;
      spark.material = color(shape ? 0xf5a6ec : 0xffe1a1,light.caught ? 1.30 : .57);
      rim.rotation.y = shape ? Math.PI/4 : 0;
      rim.visible = light.caught || light.held || light.sheltered > 0;
      rim.material = color(light.held ? 0xedbaff : light.sheltered > 0 ? MINT : GOLD,.8);
      if (tail.visible) {
        const dx = run.lamp.x - light.x, dz = run.lamp.z - light.z;
        tail.position.set(light.x + dx * .2,.123,light.z + dz * .2);
        tail.rotation.y = Math.atan2(dx,dz);
        tail.scale.z = Math.hypot(dx,dz) * .39;
      }
    });
    renderer.render(scene,camera);
  }

  function dispose() {
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    hedge.dispose();
    paving.dispose();
    petals.dispose();
    paths.dispose();
    windows.dispose();
    inlayPetals.dispose();
    inlayCores.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }
  return { canvas, draw, pick, project, resize, dispose, turned: () => turned,
    stats: () => [renderer.info.render.calls,renderer.info.render.triangles,renderer.info.memory.geometries,renderer.info.memory.textures] };
}
