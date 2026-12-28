import {turtleHead} from '../../src/creature-models/taro.mjs?v=76c2e791dff4&wp-media=1a43c378362dc870';
import {wardenMask,packArmor} from '../../src/creature-models/warden.mjs?v=efa13fdc7fbb&wp-media=cf9d269c09b1e9fd';
import * as THREE from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';


const troopColors = { s: 0xc35de0, r: 0xe37844, m: 0x719ef3, g: 0x9da2cc, b: 0xbe4a79 };
const look = new THREE.Vector3(0, 0.12, 0);
const clamped = p => Math.max(0, Math.min(p, 1));

export function mountScene(host, stage, gilded) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.append(renderer.domElement);

  const night = stage.chapter === 2;
  const ground = night ? [0x182951, 0x284483, 0x4d4b9d, 0x238f9c] : [0x175249, 0x21765e, 0x4baf62, 0x8acf55];
  const water = night ? [0x16527c, 0x1877af, 0x70eaff] : [0x087e9d, 0x1cbcc4, 0xabfff0];
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x172b35);
  scene.fog = new THREE.Fog(night ? 0x3b4069 : 0x82cab2, 19.8, 32);
  const camera = new THREE.OrthographicCamera(-7, 7, 6, -6, 0.1, 130);
  camera.position.set(5.2, 13, 12.8);
  camera.lookAt(look);
  const sun = new THREE.DirectionalLight(night ? 0xb3d6ff : 0xffe9c4, 3.7);
  sun.position.set(-5, 9, 3);
  const bounce = new THREE.DirectionalLight(night ? 0x9d82ff : 0x87dfca, 1.48);
  bounce.position.set(5, 3, -4);
  scene.add(sun, bounce, new THREE.HemisphereLight(0xd7f5ff, 0x453965, 1.85));
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const gem = new THREE.OctahedronGeometry(1, 0);
  const materials = new Map();
  function material(color, glow = false) {
    const key = color + ':' + glow;
    if (!materials.has(key)) {
      materials.set(key, new THREE.MeshStandardMaterial({
        color, roughness: glow ? 0.45 : 0.78,
        emissive: glow ? color : 0, emissiveIntensity: glow ? 0.66 : 0,
      }));
    }
    return materials.get(key);
  }
  function box(parent, color, xyz, size, glow = false, shape = unit) {
    const mesh = new THREE.Mesh(shape, material(color, glow));
    mesh.position.set(...xyz);
    mesh.scale.set(...size);
    parent.add(mesh);
    return mesh;
  }
  const batches = new Map();
  const dummy = new THREE.Object3D();
  function terrain(color, xyz, size, rotation = 0) {
    if (!batches.has(color)) batches.set(color, []);
    batches.get(color).push([xyz, size, rotation]);
  }

  let seed = 9137 + stage.id * 419;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  terrain(ground[0], [0, -0.76, 0], [65, 0.85, 65]);
  terrain(water[0], [0, -0.39, 0], [9.3, 0.16, 8.8], -0.13);
  terrain(water[1], [0.02, -0.29, 0.1], [6.7, 0.09, 6.25], -0.13);
  for (let i = 0; i < 88; i++) {
    const x = random() * 8.7 - 4.4;
    const z = random() * 8.4 - 4.2;
    if (Math.hypot(x, z) < 2.9) terrain(i % 4 ? water[2] : 0xbbffff, [x, -0.23, z], [random() * 0.5 + 0.13, 0.02, 0.04]);
  }
  // Small lily rafts sit below the walking surface.
  for (let i = 0; i < 12; i++) {
    const x = Math.cos(i * 2.4) * (0.8 + random() * 1.36);
    const z = Math.sin(i * 2.4) * (0.8 + random() * 1.36);
    terrain(night ? 0x438dba : 0x82be45, [x, -0.2, z], [0.42, 0.06, 0.32], i);
    if (i % 3 !== 1) {
      terrain(night ? 0xc492fb : 0xff88a5, [x, -0.14, z], [0.17, 0.09, 0.19], i);
      terrain(0xffe39e, [x, -0.07, z], [0.08, 0.07, 0.09]);
    }
  }
  for (let i = 0; i < 112; i++) {
    const angle = i * 2.39996 + random() * 0.18;
    const radius = 5.5 + random() * 4.6;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const h = 0.17 + random() * 0.28;
    terrain(ground[i % ground.length], [x, -0.23, z], [0.9 + random(), h, 0.8 + random()], angle);
    // Never put a canopy on the camera side of a fighting pad.
    if (i % 3 === 0 && (z < -4.55 || x < -5.8) && radius > 6.2) {
      const y = 1.25 + random() * 1.5;
      terrain(0x51412d, [x, y / 2 - 0.12, z], [0.26, y, 0.26], angle);
      terrain(ground[2], [x - 0.1, y + 0.22, z], [1.12, 0.75, 0.97], angle);
      terrain(ground[3], [x + 0.18, y + 0.71, z], [0.7, 0.53, 0.73], angle);
      terrain(night ? 0x59cedb : 0xc3dc66, [x + 0.24, y + 1.01, z], [0.4, 0.21, 0.39], angle);
    } else if (i % 4 === 0) {
      for (let j = 0; j < 3; j++) {
        const head = 0.22 + random() * 0.38;
        terrain(ground[3], [x + j * 0.17, 0, z], [0.07, head * 2, 0.07]);
        terrain(night ? 0xb894ff : i % 8 ? 0xff965c : 0xffcf64,
          [x + j * 0.17, head, z], [0.16, 0.18, 0.19], angle);
      }
    } else {
      for (let j = 0; j < 3; j++) {
        terrain(j === 2 && i % 7 === 0 ? 0xffcd6d : ground[(i + j) % 4], [x + j * 0.16, -0.01 + j * 0.06, z - j * 0.1], [0.24, 0.22, 0.2], angle);
      }
    }
  }

  const siteCount = stage.sites.length;
  const shapeCount = Math.max(4, siteCount + 1);
  const positions = Array.from({ length: shapeCount }, (_, i) => {
    const angle = Math.PI / 2 + i * Math.PI * 2 / shapeCount;
    return new THREE.Vector3(Math.cos(angle) * 3.42, 0.21, Math.sin(angle) * 3.42);
  });
  positions.forEach((p, i) => {
    const q = positions[(i + 1) % positions.length];
    const yaw = Math.atan2(q.x - p.x, q.z - p.z);
    const distance = p.distanceTo(q);
    const steps = Math.ceil(distance / 0.39);
    const middle = p.clone().lerp(q, 0.5);
    terrain(0x492e2c,[middle.x, -0.08, middle.z], [0.75, 0.34, distance], yaw);
    for (let j = 1; j < steps; j++) {
      const t = p.clone().lerp(q, j / steps);
      terrain(j % 2 ? 0xbc7945 : 0xcf9656, [t.x, 0.13, t.z], [0.87, 0.19, distance / steps * 0.9], yaw);
      for (const side of [-1, 1]) {
        terrain(0x674d3d, [t.x + Math.cos(yaw)*0.32*side, 0.228, t.z - Math.sin(yaw)*0.32*side],
          [0.06, 0.025, 0.06], yaw);
      }
    }
    const record = stage.sites[i - 1];
    const low = record?.terrain === 'h';
    const tide = record?.terrain === 't';
    const color = i === 0 ? 0xc7742b : tide ? 0x24579e : low ? 0x993c3d : night ? 0x397eb4 : 0x4d9c58;
    terrain(0x304740, [p.x, -0.17, p.z], [1.75, 0.43, 1.75]);
    terrain(color, [p.x, low ? 0.03 : 0.11, p.z], [1.55, low ? 0.28 : 0.38, 1.55]);
    terrain(tide ? 0x71e7ff : low ? 0xe28e62 : i === 0 ? 0xe8b657 : night ? 0x83c3d5 : 0xbad477, [p.x, low ? 0.18 : 0.3, p.z], [1.38, 0.025, 1.38]);
    if (tide || low) {
      for (let j = -1; j <= 1; j++) terrain(color, [p.x + j * 0.35, 0.325, p.z], [0.125, 0.04, 0.9], tide ? 0.1 : 0.45);
    }
    for (const side of [-1, 1]) {
      const x = p.x + side * 0.73;
      terrain(0x684237,[x,0.2,p.z-0.7],[0.14,0.65,0.14]);
      terrain(low ? 0xff764d : tide ? 0x6ae1ff : 0xffdc76,[x,0.56,p.z-0.7],[0.2,0.14,0.2]);
      if (!low && !tide) {
        terrain(ground[3],[x,0.32,p.z+0.52],[0.15,0.24,0.14],i);
        terrain(0xffeb87,[x,0.47,p.z+0.52],[0.12,0.09,0.11]);
      }
    }
    // Decorative bridge bends are not extra landing sites.
    if (i && !record) {
      for (const side of [-1, 1]) {
        terrain(0x85582b, [p.x + side * .37, .48, p.z], [.18, .33, .18]);
        terrain(night ? 0x64c4c4 : 0x4a9943, [p.x + side * .37, .77, p.z], [.56, .48, .54]);
        terrain(night ? 0xaebafa : 0xbcdb53, [p.x + side * .37, 1.05, p.z], [.4,.19,.37]);
      }
    }
  });

  // The two-stop route returns directly along the diameter, unlike longer loops.
  if (siteCount === 2) {
    const from = positions[2], to = positions[0];
    const yaw = Math.atan2(to.x - from.x, to.z - from.z);
    terrain(0x492e2c, [0,-0.08,0], [0.75,0.34,from.distanceTo(to)], yaw);
    for (let i=2;i<17;i++) {
      const point=from.clone().lerp(to,i/18);
      terrain(i%2 ? 0xbc7945 : 0xcf9656, [point.x,.13,point.z], [.87,.19,.34], yaw);
    }
  }
  for (const [color, placements] of batches) {
    const pile = new THREE.InstancedMesh(unit, material(color), placements.length);
    for (const [i, [xyz, scale, yaw]] of placements.entries()) {
      dummy.position.set(...xyz);
      dummy.scale.set(...scale);
      dummy.rotation.set(0, yaw, 0);
      dummy.updateMatrix();
      pile.setMatrixAt(i, dummy.matrix);
    }
    pile.computeBoundingSphere();
    scene.add(pile);
  }

  const home = new THREE.Group();
  home.position.copy(positions[0]);
  home.position.x += 0.82;
  home.position.z -= 0.29;
  box(home, 0x816739, [0, 0.11, 0], [0.78, 0.16, 0.6]);
  box(home, 0xc77d49, [0, 0.56, 0], [0.57, 0.68, 0.55]);
  box(home, 0xfbb65d, [0, 0.91, 0], [0.76, 0.16, 0.71]);
  box(home, 0xffcc71, [0, 0.58, 0.29], [0.21, 0.23, 0.06], true);
  box(home,0x99382d,[0,1.04,0],[0.55,0.13,0.6]);
  box(home,0xf7964f,[0,1.16,0],[0.36,0.14,0.54]);
  box(home,0xffecab,[0,1.28,0],[0.18,0.16,0.18],true,gem);
  scene.add(home);

  const turtle = new THREE.Group();
  const body = new THREE.Group();
  turtle.add(body);
  const neck = new THREE.Group();
  neck.position.set(0,.57,.39);
  body.add(neck);
  const head = new THREE.Group();
  head.position.copy(neck.position).multiplyScalar(-1);
  neck.add(head);
  box(body, 0xbbad55, [0, 0.42, 0.01], [0.93, 0.46, 1.11]);
  box(body, 0x144f48, [0, 0.71, -0.08], [1.08, 0.38, 1]);
  box(body, 0x258267, [0, 0.94, -0.13], [0.91, 0.26, 0.86]);
  box(body, 0x70bb47, [0, 1.15, -0.23], [0.63, 0.24, 0.64]);
  box(body, 0x7f8861, [0.16, 1.28, -0.21], [0.29, 0.31, 0.32]);
  box(body, 0xa3c44d, [-0.14, 1.31, -0.21], [0.24, 0.22, 0.31]);
  box(body, 0xc19a5e, [-0.15, 1.53, -0.2], [0.06, 0.45, 0.06]);
  box(body, 0x6bad4d, [0.012, 1.62, -0.2], [0.28, 0.18, 0.07]);
  for(const [color,x,y,z,w,h,d,roll=0] of turtleHead()){
    box(head,color,[x*.74,.67+y*.72,.59+z*.7],[w*.74,h*.72,d*.7]).rotation.z=roll;
  }
  box(body, 0xa56e42, [-0.53, 0.54, 0.22], [0.22, 0.24, 0.36]);
  const legs = [];
  for (const side of [-1, 1]) for (const depth of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.38, 0.38, depth * 0.35);
    box(leg, 0x6b9c43, [0, -0.135, 0], [0.23, 0.32, 0.24]);
    const foot = box(leg, 0xb9bf76, [0, -0.275, 0.09], [0.26, 0.12, 0.29]);
    turtle.add(leg);
    legs.push({ leg, foot, side, depth });
  }
  // Two-tone shell binding, travel scarf and the little lamp on the pack.
  box(body,0xffc55c,[0,0.56,-0.06],[1.13,0.1,1.08]);
  box(body,0xf05131,[0,0.56,0.55],[0.75,0.155,0.42]);
  const scarf = box(body,0xf76437,[-0.5,0.63,0.33],[0.22,0.14,0.6]);
  box(body,0xf89a41,[-0.52,0.75,-0.18],[0.24,0.31,0.26]);
  box(body,0xffde74,[-0.53,0.91,-0.18],[0.17,0.2,0.18],true,gem);
  box(body,0x52aa70,[0.18,1.65,-0.2],[0.29,0.14,0.12]).rotation.z=0.48;
  packArmor(THREE,head,unit,material(0xffffff));
  packArmor(THREE,body,unit,material(0xffffff),[scarf]);
  scene.add(turtle);

  const enemyRoot = new THREE.Group();
  scene.add(enemyRoot);
  const enemyModels = new Map();
  for (const [id, color] of Object.entries(troopColors)) {
    const model = new THREE.Group();
    const hands = [];
    for(const side of [-1,1]) {
      const joint = new THREE.Group(), hand = new THREE.Group();
      joint.position.set(side*.36,.58,0);
      hand.position.copy(joint.position).multiplyScalar(-1);
      joint.add(hand);
      model.add(joint);
      hands.push({ joint, side, hand });
    }
    model.userData.hands = hands;
    const profile=({g:'guard',s:'wing',b:'chief'})[id];
    for(const [c,x,y,z,w,h,d,roll=0] of wardenMask(color,id==='g'?0x677789:0xeeb17b,0xffef89,profile)){
      box(model,c,[x*.69,.465+y*.73,z*.69],[w*.69,h*.73,d*.69]).rotation.z=roll;
    }
    box(model, color, [0, 0.73, 0.03], [0.53, 0.29, 0.47]);
    box(model, id === 'b' ? 0xeea592 : 0xd7aee9, [0, 0.95, 0.01], [0.24, 0.23, 0.22]);
    for (const side of [-1, 1]) {
      box(model, 0x422a4e, [side * 0.31, 0.13, 0], [0.22, 0.26, 0.34]);
      box(hands[side<0?0:1].hand,color, [side * 0.39, 0.42, -0.04], [0.22, 0.28, 0.29]);
      if (id !== 's') box(model, id === 'g' ? 0x677789 : 0xd99870, [side * 0.28, 0.77, 0.13], [0.14, 0.24, 0.19]);
    }
    if (id === 's') {
      for (let i = -1; i <= 1; i++) {
        box(model,0xffa8cf,[i*0.26,0.99,0],[0.12,0.27,0.15],false,gem).rotation.z=-i*0.52;
      }
    } else if (id === 'm') {
      box(model,0x89edff,[0,1.2,0],[0.12,0.22,0.12],true,gem);
    } else if (id === 'b') {
      box(model,0xdf7e2e,[0,0.94,0],[0.91,0.17,0.67]);
      box(model,0xff5062,[0,1.16,0.21],[0.16,0.32,0.15],true,gem);
      box(model,0xffe195,[0,0.4,0.33],[0.12,0.16,0.09],true,gem);
    }
    for (const side of [-1,1]) {
      if (id === 'r' || id === 'b') {
        box(model,id === 'b' ? 0xffda66 : 0xffe1ab,[side*0.41,0.96,0.16],
          [0.18,0.47,0.18]).rotation.z = side * -0.44;
        box(model,0xffefc8,[side*0.53,1.23,0.17],[0.11,0.18,0.13]);
      } else if (id === 'g') {
        box(hands[side<0?0:1].hand,0x495767,[side*0.48,0.59,0.21],[0.27,0.86,0.44]);
        box(hands[side<0?0:1].hand,0x98faff,[side*0.48,0.64,0.45],[0.08,0.29,0.06],true);
        box(model,0x629b65,[side*0.28,0.998,0.01],[0.33,0.14,0.55]);
      } else if (id === 'm') {
        box(hands[side<0?0:1].hand,0x76ddff,[side*0.51,0.51,-0.05],[0.17,0.3,0.11],true,gem).rotation.z = -side * 0.62;
      }
    }
    model.scale.setScalar(id === 'b' ? 1.44 : id === 's' ? 0.95 : 1.18);
    packArmor(THREE,model,unit,material(0xffffff));
    for(const {hand} of hands)packArmor(THREE,hand,unit,material(0xffffff));
    enemyModels.set(id, model);
    enemyRoot.add(model);
  }
  const landmarks = stage.sites.map((_, i) => {
    const group = new THREE.Group();
    group.position.copy(positions[i + 1]);
    group.position.x -= .62;
    group.position.z += .25;
    group.position.y = .33;
    const camp = new THREE.Group();
    box(camp, 0xba6744, [0, 0.26, 0], [0.46, 0.5, 0.52]);
    box(camp, 0xeaa75a, [0, 0.53, 0], [0.66, 0.12, 0.66]);
    box(camp, 0xffdf9a, [0, 0.26, 0.273], [0.15, 0.24, 0.04]);
    const lantern = new THREE.Group();
    box(lantern, 0x8b694d, [0, 0.25, 0], [0.095, 0.5, 0.1]);
    box(lantern, gilded ? 0xff6f21 : 0xffca65, [0, 0.53, 0], [0.26, 0.26, 0.24], true);
    box(lantern, 0xbc8d58, [0, 0.695, 0], [0.34, 0.08, 0.33]);
    const lure = new THREE.Group();
    box(lure, 0xa87ec2, [0, 0.29, 0], [0.3, 0.42, 0.28], true, gem);
    box(lure, 0x594667, [0, 0.056, 0], [0.34, 0.11, 0.34]);
    const plank = new THREE.Group();
    for (let n = -1; n <= 1; n++) box(plank, n === 0 ? 0xae8860 : 0x7e5d45, [n * 0.15, 0.045, 0], [0.14, 0.10, 0.65]);
    group.add(camp, lantern, lure, plank);
    scene.add(group);
    return { group, props: { camp, lantern, lure, plank } };
  });
  const nextMarker = new THREE.Group();
  for (const side of [-1, 1]) {
    box(nextMarker, 0xe2d783, [side * 0.67, 0.1, 0], [0.075, 0.045, 1.25], true);
    box(nextMarker, 0xe2d783, [0, 0.1, side * 0.67], [1.4, 0.045, 0.077], true);
  }
  const markerGem = box(nextMarker,0xffd555,[0,0.83,0],[0.18,0.32,0.18],true,gem);
  box(nextMarker,0xffee94,[0,0.48,0],[0.06,0.13,0.06],true);
  scene.add(nextMarker);
  // The arrow and the stepping stones belong to a destination, never a prop.
  const pennant = new THREE.Group();
  nextMarker.add(pennant);
  for (let j = 0; j < 3; j++) {
    box(pennant, 0x084553, [0, j*.13, -.015], [.33 + .3*j, .185, .22]);
    box(pennant, j ? 0xffc227 : 0xfff1a1, [0,j*.13,.035], [.21 + .3*j, .14,.254],true);
  }
  pennant.rotation.y=.39;
  const guides = Array.from({length:5}, () => box(scene,0xffe976,[0,0,0],[.2,.06,.17],true));
  const slashes = Array.from({length:7}, () => box(scene,0xffda83,[0,0,0],[.1,.1,.1],true));
  const motes = new THREE.InstancedMesh(gem,material(night ? 0x8affff : 0xffdc78,true),24);
  const drift = Array.from({length:motes.count}, () => [random()*13-6.5,random()*12-6]);
  motes.frustumCulled=false;
  scene.add(motes);
  const shield = new THREE.Group();
  for (let i=0;i<8;i++) {
    const angle = i*Math.PI/4;
    box(shield,0x55deff,[0.16*Math.cos(angle),0.44*Math.sin(angle),0.42*Math.cos(angle)],
      [0.064,0.09,0.067],true,gem);
  }
  scene.add(shield);
  const shade = new THREE.MeshBasicMaterial({ color:0x09273a, transparent:true, opacity:0.46, depthWrite:false });
  const shadows = [0,1].map(() => {
    const mesh = new THREE.Mesh(unit,shade);
    mesh.scale.set(0.96,0.018,0.72);
    scene.add(mesh);
    return mesh;
  });
  const enemyPad = box(scene,0x455563,[0,0,0],[1.33,.22,1.17]);
  const ease = value => {
    const p = clamped(value);
    return p*p*(3-2*p);
  };
  const toward = (from, to, t) => from + Math.atan2(Math.sin(to-from), Math.cos(to-from))*t;
  const duelYaw = Math.atan2(1.72,-.46);
  let currentIntent = '', fromYaw = .69, actionIntent = '', blocked = false, skipped = false;
  let age = 0;
  let struck = false;
  let vanquished = false;
  let particles = '';
  const flashes = Array.from({ length: 13 }, (_, i) => box(scene, i >= 5 ? 0x7aeac7 : 0xffd070, [0, 0, 0], [0.13, 0.13, 0.13], true, gem));
  let previous = positions[0];
  let destination = positions[0];
  let animation = '';
  let time = 1;
  let heldEnemy = null;
  const focus = new THREE.Vector3();
  const cameraOrigin = camera.position.clone();
  const contact = new THREE.Vector3();

  function play(run, before, effects) {
    time = 0;
    fromYaw = turtle.rotation.y;
    actionIntent = before.intent;
    currentIntent = before.nextIntent;
    skipped = before.bypass;
    blocked = effects.some(effect => effect.kind === 'block');
    previous = positions[before.site + 1];
    destination = positions[run.site + 1];
    heldEnemy = before.foe || run.foe?.code;
    const has = type => effects.some(event => event.kind === type);
    struck = has('hurt');
    vanquished = has('defeat');
    animation = effects.find(event => ['move','strike','counter','burst','block','placed','recalled'].includes(event.kind))?.kind || '';
    particles = ['heal','hurt','saved','washed','burst','block','counter','interrupted','strike','placed','recalled'].find(has);
    const color = {heal:0x5effa0, hurt:0xff603c, saved:0x82eafa, washed:0x3cb3ff, burst:0xff8638,
      block:0x72eeff, counter:0xffd044, interrupted:0x83ffbe, strike:0xffdc88, placed:0xbbfc71, recalled:0x9dcdf6}[particles];
    if (color) flashes.forEach((spark,i) => { spark.material = material(i%4===0 ? 0xfff8da : color,true); });
  }

  function draw(run, dt, reduced) {
    time = Math.min(1.1, time + dt);
    const progress = reduced ? 1 : clamped(time / 0.34);
    if (!reduced) age += dt;
    const beat = reduced ? 0 : Math.sin(progress * Math.PI);
    const moving = animation === 'move';
    const burst = animation === 'burst';
    const playGuide = animation === 'counter';
    const striking = animation === 'strike' || playGuide || burst;
    const guarding = animation === 'block';
    const position = positions[run.site + 1];
    const contactTime = clamped((progress - 0.33) / 0.67);
    const recoil = reduced ? 0 : Math.sin(contactTime * Math.PI);
    const attack = progress < 0.16 ? -progress * 0.72 : progress < 0.36 ?
      THREE.MathUtils.lerp(-0.115,1,(progress-0.16)/0.2) : Math.pow((1-progress)/0.64,2);
    const foe = run.foe?.code || (striking && progress < 1 ? heldEnemy : null);
    const arrival = moving ? ease((progress-.56)/.44) : 1;
    const exit = vanquished && striking ? ease((progress-.51)/.49) : 0;
    const ended = run.result ? ease((progress-.53)/.47) : 0;
    const win = run.result === 'win' ? ended : 0;
    const lost = run.result === 'loss' ? ended : 0;
    const walking = moving && progress < 1;
    const travel = moving ? Math.atan2(destination.x-previous.x,destination.z-previous.z) : fromYaw;
    const approach = moving ? toward(fromYaw,travel,ease(progress/.19)) : fromYaw;
    const dueling = foe || vanquished && striking;
    const settle = dueling ? duelYaw : win ? .39 : travel;
    turtle.rotation.y = toward(approach, settle, moving ? ease((progress-.68)/.32) : ease(progress/.25));

    // Keep the front and rear pairs diagonally opposed. The short planted
    // interval tracks actual bridge distance; the other foot lifts and returns.
    const distance = previous.distanceTo(destination);
    const path = clamped((progress-.07)/.82);
    const pace = walking && !skipped ? Math.min(1, path*10, (1-path)*8) : 0;
    const phase = distance*path/1.68;
    const stride = pace*Math.sin(phase*2*Math.PI);
    const leap = moving && skipped ? Math.sin(path*Math.PI) : 0;
    const brace = guarding ? beat : 0;
    const blow = striking ? attack : 0;
    const hurt = struck ? recoil : 0;
    const groundY = stage.sites[run.site]?.terrain === 'h' ? .19 : .313;
    const oldY = stage.sites[positions.indexOf(previous)-1]?.terrain === 'h' ? .19 : .313;
    const floor = walking ? THREE.MathUtils.lerp(oldY,.23,ease(path*5)) + (groundY-.23)*ease((path-.8)*5) : groundY;
    turtle.position.copy(previous).lerp(destination, moving ? path : 1);
    turtle.position.y = floor-.045+leap*.91;
    turtle.position.x += blow*(burst ? .58 : playGuide ? .51 : .4)-hurt*.16;
    turtle.position.z -= blow*.12;

    const breathing = reduced ? 0 : Math.sin(age*3.6)*.022;
    body.position.y = breathing + Math.abs(stride)*.065 - .11*brace + .11*win-.16*lost + (burst ? beat*.17 : 0);
    body.rotation.x = -.2*brace + .18*blow - .16*win + .3*lost + .23*leap;
    body.rotation.z = hurt*.25 + stride*.093 + .12*blow*(playGuide ? -1 : 1) + .32*lost;
    neck.position.z = .39-.2*brace+.21*blow-.1*lost;
    neck.rotation.x = -.19*blow-.36*win+.29*lost-.32*brace+breathing;
    neck.rotation.y = stride*.12 - (dueling ? .25*arrival*(1-blow) : 0);
    scarf.rotation.x = -.15 - Math.sin(age*5)*.09 - beat*.55;
    for (const {leg,foot,side,depth} of legs) {
      const t = (phase + (side===depth ? 0 : .5)) % 1;
      const swing = clamped((t-.32)/.68);
      const reach = pace * (t<.32 ? .269-1.68*t : -.269*Math.cos(Math.PI*swing));
      const lift = pace*.14*Math.sin(Math.PI*swing);
      const front = depth===1;
      const offset = reach + (front ? .16*blow-.08*brace+.1*win : -.11*blow) - .19*leap;
      leg.rotation.x = -Math.atan2(offset,.32);
      leg.position.y = .38+lift+.275*(Math.cos(leg.rotation.x)-1)+.09*Math.sin(leg.rotation.x)
        + (front ? .14*win + (burst ? .13*beat : 0) : 0) + .14*leap;
      leg.position.x = side*(.38+.09*(brace+lost));
      foot.rotation.x = -leg.rotation.x + .32*lift;
    }

    // Pose the telegraphed action until the next committed event takes over.
    const cue = progress<.35 && actionIntent ? actionIntent : run.foe && !run.result ? currentIntent : '';
    const response = (struck || blocked) && actionIntent ? Math.sin(Math.PI*clamped((progress-.22)/.74)) : 0;
    const heavy = cue==='heavy' ? 1 : 0;
    const open = cue==='opening' ? 1 : 0;
    const armor = cue==='armor' ? 1 : 0;
    const evade = actionIntent==='evade' && striking && !burst && !vanquished ? recoil : 0;
    enemyRoot.visible = Boolean(foe) && arrival > 0;
    enemyRoot.position.copy(position);
    enemyRoot.position.x += 1.72 + (striking ? recoil*.27 + exit*.32 : 0) - response*.32;
    enemyRoot.position.z -= .46 + evade*.32;
    enemyRoot.position.y = .339 + exit*.43 + (foe==='m' ? .24+.115*Math.sin(age*4)+evade*.2 : 0);
    // Open the stance slightly toward the isometric camera so the face and
    // telegraphed arm are visible. Square up at impact.
    enemyRoot.rotation.y = duelYaw - Math.PI + .47*(1-response) - exit*.65 + evade*.58;
    enemyRoot.rotation.z = striking ? -recoil*(playGuide || burst ? .48 : .26) : 0;
    const horn = foe==='r' || foe==='b';
    enemyRoot.rotation.x = -.21*heavy + .19*open + (horn ? .48 : .23)*response + exit*.58;
    enemyRoot.position.z += response*.14;
    enemyRoot.scale.setScalar(arrival*(1-exit));
    enemyPad.visible = enemyRoot.visible;
    enemyPad.position.copy(position);
    enemyPad.position.x += 1.72;
    enemyPad.position.z -= .46;
    enemyPad.position.y = .22;
    enemyPad.scale.set(1.42*arrival*(1-exit),.22,1.3*arrival*(1-exit));
    for (const [id,enemy] of enemyModels) {
      enemy.visible = id === foe;
      if(!enemy.visible)continue;
      for(const {joint,side} of enemy.userData.hands) {
        const wing = id==='m' ? .49+.34*Math.sin(age*9) : 0;
        joint.rotation.z = side*(.15+wing+(id==='b' ? 1.15 : .67)*heavy+.45*response+.5*exit-.22*open-.36*armor);
        joint.rotation.x = -.12-.73*armor-.54*heavy-(id==='s'&&side<0 ? 1.45 : .91)*response+.4*open+.21*recoil;
        joint.position.z = .13*armor+.17*response;
      }
    }
    shadows[0].position.copy(turtle.position);
    shadows[0].position.y = floor+.012;
    shadows[1].position.copy(enemyRoot.position);
    shadows[1].position.y = .343;
    shadows[1].visible = enemyRoot.visible && exit < 0.3;
    shield.visible = run.ward || blocked && progress<1;
    shield.position.copy(turtle.position);
    shield.position.x+=.88;
    shield.position.z-=.25;
    shield.position.y+=0.66;
    shield.scale.setScalar(guarding ? 1 + beat * 0.42 : 0.79);
    drift.forEach(([x,z],i) => {
      dummy.position.set(x+Math.sin(age*0.67+i)*0.26,0.55+Math.cos(age+i)*0.29,z);
      dummy.scale.setScalar(0.027+0.018*Math.cos(age*1.72+i));
      dummy.updateMatrix();
      motes.setMatrixAt(i,dummy.matrix);
    });
    motes.instanceMatrix.needsUpdate=true;
    landmarks.forEach(({ group, props }, index) => {
      const marker = run.marks[index];
      group.visible = Boolean(marker);
      const isNext = run.site + 1 === index;
      const here = run.site === index;
      group.scale.setScalar(here ? .75 : isNext ? 1.36 + (animation==='placed' ? beat*.38 : 0) : 1);
      group.position.x = positions[index+1].x - (here ? .84 : .58);
      group.position.z = positions[index+1].z + (here ? .12 : .25);
      for (const [id, prop] of Object.entries(props)) prop.visible = id === marker;
    });
    nextMarker.visible = !foe && !run.result && !walking;
    const homeward = run.site + 1 >= stage.sites.length;
    const to = positions[homeward ? 0 : run.site + 2];
    const tide = !homeward && stage.sites[run.site + 1].terrain === 't';
    const danger = !homeward && stage.sites[run.site + 1].terrain === 'h';
    pennant.position.y = 1.61 + Math.sin(age*4)*.1;
    markerGem.material = material(danger ? 0xff583b : tide ? 0x63fbff : 0xffd555,true);
    guides.forEach((stone,i) => {
      stone.visible = nextMarker.visible;
      if (!stone.visible) return;
      const u = .24 + i*.127;
      stone.position.copy(position).lerp(to,u);
      stone.position.y = .43 + (reduced ? 0 : .04*Math.cos(age*6-i));
      stone.rotation.y = Math.atan2(to.x-position.x,to.z-position.z);
      stone.scale.set(.21,.07,.14).multiplyScalar(reduced ? 1 : 1+.34*Math.sin(age*6-i));
    });
    // Contact time follows the same strike beat as recoil and the reward sound.
    slashes.forEach((ray,i) => {
      ray.visible = striking && !reduced && contactTime > 0 && contactTime < .86;
      if (!ray.visible) return;
      const u = contactTime/.86, angle = (i-3)*.37 + u*.85;
      const radius = (burst ? .96 : playGuide ? .78 : .57) * (.53 + .47*u);
      ray.position.copy(position);
      ray.position.x += 1.18 + Math.sin(angle)*radius;
      ray.position.y += .92 + (Math.cos(angle)-.72)*radius;
      ray.position.z -= .22;
      ray.rotation.z = -angle;
      ray.material = material(i === 3 ? 0xffffff : burst ? 0xff7424 : playGuide ? 0x57e3ff : 0xffdc67, true);
      ray.scale.set(radius*.35, (.058 + (burst ? .12 : .06)) * Math.sin(Math.PI*u), .086);
    });
    markerGem.position.y = 0.88 + Math.sin(age*4)*0.1;
    markerGem.rotation.y = age*1.7;
    nextMarker.scale.setScalar(reduced ? 1 : 1 + .06*Math.sin(age*4));
    nextMarker.position.copy(to);
    flashes.forEach((spark, i) => {
      const t = moving ? clamped((progress - 0.61) / 0.39) : contactTime;
      spark.visible = !!particles && t > 0 && t < 1;
      if (!spark.visible) return;
      const mark = animation === 'placed' || animation === 'recalled';
      spark.position.copy(mark ? nextMarker.position : position);
      const radius = (0.16 + t) * (playGuide || burst ? 1.13 : 0.76);
      const angle = i * 2.4 + t * 0.3;
      const height = particles === 'heal' ? t*1.4 : Math.sin(t*Math.PI)*0.49;
      spark.position.x += (moving || mark ? 0 : 0.86) + Math.sin(angle)*radius;
      spark.position.z += Math.cos(angle)*radius - (moving || mark ? 0 : .22);
      spark.position.y += 0.38 + i%3 * 0.17 + height;
      spark.rotation.z = -angle;
      spark.scale.set(0.073*(1-t),0.24*(1-t),0.095*(1-t));
    });
    const framing = foe ? arrival : 0;
    const focusTarget = look.clone().lerp(position.clone().add(new THREE.Vector3(.82,.5,-.2)),framing);
    const smoothing = reduced ? 1 : 1 - Math.exp(-12 * dt);
    focus.lerp(focusTarget, smoothing);
    camera.position.copy(cameraOrigin).add(focus);
    camera.position.y -= Math.max(camera.zoom-1,0) * 4.1;
    camera.lookAt(focus);
    const zoom = THREE.MathUtils.lerp(camera.zoom, 1.055+framing*1.195, smoothing);
    if (Math.abs(zoom - camera.zoom) > 0.001) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
    renderer.render(scene, camera);
  }

  function rewardPoint() {
    const bounds = renderer.domElement.getBoundingClientRect();
    contact.copy(enemyRoot.position);
    contact.y += 0.4;
    contact.project(camera);
    return [bounds.left + (contact.x + 1) * bounds.width / 2, bounds.top + (1 - contact.y) * bounds.height / 2];
  }

  function resize() {
    const width = Math.max(host.clientWidth, 1);
    const height = Math.max(host.clientHeight, 1);
    const ratio = width / height;
    const view = Math.max(5.05, 5.25 / ratio);
    camera.left = -view * ratio;
    camera.right = view * ratio;
    camera.top = view;
    camera.bottom = -view;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function dispose() {
    for (const mat of materials.values()) mat.dispose();
    scene.traverse(child => { if (child.isInstancedMesh) child.dispose(); });
    shade.dispose();
    unit.dispose();
    gem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  }

  return { canvas: renderer.domElement, play, draw, resize, dispose, rewardPoint, info: renderer.info };
}
