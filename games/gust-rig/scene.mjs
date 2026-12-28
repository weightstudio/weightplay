import { satchel as satchelParts } from '../../src/creature-models/air-kit.mjs?v=f031e7aef539&wp-media=e2d2bd812934941f';
import * as THREE from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';

const palette = {
  dusk: 0x193d62, depth: 0x2e5271, roof: 0x152638, water: 0x235873, stone: 0xae9574,
  edge: 0x67503c, bronze: 0x9b6540, glow: 0xffcc78, coral: 0xb62939,
  plum: 0x651c33, butter: 0xffdb72, pine: 0x163c50, slate: 0x405d7b,
  copper: 0xcf793b, night: 0x252349, ruby: 0xec5235, foam: 0x487d9f,
  cloth: 0xffffff,
  shell: 0xd74b37, saffron: 0xf6a532, ivory: 0xffdeb0, ink: 0x2d1c25,
  mint: 0x8ce9b6, teal: 0x25877e, bark: 0x794421, latte: 0xc89460
};

function dimensions(height, tilt) {
  return [tilt * 0.28, 1.9 + height * 0.36];
}

export function mountRig(container, { onLoss, onRestore, harbor = false, routeVariant = 0 }) {
  const scene = new THREE.Scene();
  const festival = harbor && routeVariant === 3;
  const sky = festival ? 0x59417d : harbor ? 0x454365 : 0x33598c;
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, 14.5, 26);
  const camera = new THREE.OrthographicCamera();
  camera.position.set(2.2, 6.1, 13);
  camera.lookAt(0, 2.28, -0.4);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  container.replaceChildren(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xf3e8ff, 0x334768, 1.65));
  const key = new THREE.DirectionalLight(harbor ? 0xffa97b : 0xffcf9a, 2.8);
  key.position.set(-3.2, 7, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 0.5, far: 20 });
  key.shadow.normalBias = 0.04;
  scene.add(key);

  const cube = new THREE.BoxGeometry(1, 1, 1);
  const face = new THREE.Shape();
  face.moveTo(-0.43, -0.43);
  face.lineTo(0.43, -0.43);
  face.lineTo(0.43, 0.43);
  face.lineTo(-0.43, 0.43);
  face.closePath();
  const quilted = new THREE.ExtrudeGeometry(face, {
    depth: 0.86, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 1, steps: 1
  }).translate(0, 0, -0.43);
  const spool = new THREE.CylinderGeometry(1, 1, 1, 12);
  const materials = Object.fromEntries(Object.entries(palette).map(([name, color]) =>
    [name, name === 'bronze' ? new THREE.MeshStandardMaterial({ color, roughness: 0.38 }) :
      new THREE.MeshLambertMaterial({ color })]));
  if (harbor) {
    materials.water.color.setHex(0x244570);
    materials.stone.color.setHex(0x935f52);
    materials.depth.color.setHex(0x484071);
  }
  materials.glow.emissive.setHex(0xff9f45);
  materials.glow.emissiveIntensity = 0.5;
  function put(parent, color, x, y, z, width, height, depth, geometry = cube) {
    const mesh = new THREE.Mesh(geometry, materials[color]);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    parent.add(mesh);
    return mesh;
  }

  // Batch rigid parts per joint. Everything in a batch shares geometry and
  // surface response, while each piece keeps its own linear vertex tint.
  // A dusk-to-river gradient replaces a flat background without textures.
  const horizon = new THREE.PlaneGeometry(42, 11);
  const zenith = new THREE.Color(festival ? 0x211937 : harbor ? 0x223258 : 0x13265f);
  const sunset = new THREE.Color(festival ? 0xa95677 : harbor ? 0x8e7194 : 0x75afdc);
  horizon.setAttribute('color', new THREE.Float32BufferAttribute([
    ...zenith, ...zenith, ...sunset, ...sunset
  ], 3));
  const gradient = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false });
  const vista = new THREE.Mesh(horizon, gradient);
  vista.position.set(0, 1.2, -11);
  scene.add(vista);

  const roofs = new THREE.CylinderGeometry(0.1, 0.72, 1, 4).rotateY(Math.PI / 4);
  const dial = new THREE.CylinderGeometry(1, 1, 1, 24).rotateX(Math.PI / 2);
  const owned = new Set([horizon, cube, quilted, spool, roofs, dial]);
  function assemble(parent, shadows = false) {
    const groups = new Map();
    for (const mesh of parent.children) {
      if (!mesh.isMesh || mesh.isInstancedMesh) continue;
      const material = mesh.material === materials.glow ? materials.glow :
        mesh.material === materials.bronze ? materials.bronze : materials.cloth;
      const key = mesh.geometry.id + ':' + material.id;
      if (!groups.has(key)) groups.set(key, { geometry: mesh.geometry, material, pieces: [] });
      groups.get(key).pieces.push(mesh);
    }
    for (const { geometry, material, pieces } of groups.values()) {
      const batch = new THREE.InstancedMesh(geometry, material, pieces.length);
      batch.castShadow = shadows && geometry !== cube;
      batch.receiveShadow = parent === plaza;
      pieces.forEach((piece, i) => {
        piece.updateMatrix();
        batch.setMatrixAt(i, piece.matrix);
        if (material === materials.cloth) batch.setColorAt(i, piece.material.color);
        parent.remove(piece);
      });
      parent.add(batch);
    }
  }
  function pivot(parent, x, y, z) {
    const joint = new THREE.Group();
    joint.position.set(x, y, z);
    parent.add(joint);
    return joint;
  }
  function beam(parent, color, x, y, z, dx, dy, thickness, depth = thickness) {
    const part = put(parent, color, x + dx / 2, y + dy / 2, z, Math.hypot(dx, dy), thickness, depth);
    part.rotation.z = Math.atan2(dy, dx);
    return part;
  }

  // The camera sees the canal through the gate. Keep the centre dim and put
  // high-contrast architectural profiles outside the normal flight path.
  const plaza = pivot(scene, 0, 0, 0);
  const city = pivot(scene, 0, 0, 0);
  const mills = [];
  const glints = pivot(scene, 0, 0, 0);
  const streamers = [];
  const gold = festival ? 'copper' : 'bronze';
  const roofColor = harbor ? 'night' : 'pine';
  const lampColor = harbor ? 'butter' : 'ivory';
  put(city, 'water', 0, -0.19, -1, 38, 0.18, 23);
  put(plaza, 'edge', 0, -0.08, 3.8, 9.85, 0.27, 10);
  for (let i = 0; i < 12; i++) {
    for (let row = 0; row < 9; row++) {
      put(plaza, 'stone', (i - 5.5) * 0.82, 0.081, -0.75 + row * 0.97, 0.807, 0.12, 0.951);
    }
  }
  for (const s of [-1, 1]) {
    put(plaza, 'bronze', s * 4.83, 0.143, 3.12, 0.19, 0.064, 8.65);
    put(plaza, 'teal', s * 4.62, 0.151, 3.12, 0.15, 0.027, 8.65);
  }
  assemble(plaza);
  for (const x of [-3.94, -2.25, -0.72, 0.72, 2.25, 3.94]) {
    put(city, 'edge', x, 0.27, -1.29, 0.32, 0.67, 0.33);
    put(city, gold, x, 0.62, -1.29, 0.44, 0.1, 0.42);
    put(city, 'teal', x, 0.37, -1.11, 0.18, 0.21, 0.04);
    put(city, 'butter', x, 0.37, -1.08, 0.088, 0.11, 0.04);
  }
  put(city, 'bronze', 0, 0.23, -1.34, 8.1, 0.07, 0.08);
  for (let i = 0; i < 36; i++) {
    const x = (i % 9 - 4) * 1.15 + Math.sin(i * 3) * 0.16;
    const z = -1.68 - Math.floor(i / 9) * 0.43 - (i % 3) * 0.18;
    put(glints, i % 5 ? 'foam' : 'ivory', x, -0.084, z, 0.12 + (i % 4) * 0.09, 0.016, 0.064);
  }
  assemble(glints);
  // A shallow stone bridge spans the water between the two banks.
  for (let i = -10; i <= 10; i++) {
    const y = 0.78 - 0.007 * i * i;
    const x = (i - 2) * 0.31;
    put(city, 'slate', x, y, -4.2, 0.32, 0.34, 0.83).rotation.z = -i * 0.045;
    put(city, 'depth', x, y + 0.22, -3.83, 0.33, 0.09, 0.15).rotation.z = -i * 0.045;
    if (i % 3 === 0) put(city, 'copper', x, y + 0.3, -3.83, 0.11, 0.14, 0.11);
  }
  function lantern(x, y, z, scale) {
    put(city, 'glow', x, y, z, 0.24 * scale, 0.34 * scale, 0.24 * scale, quilted);
    for (const s of [-1, 1]) {
      put(city, gold, x, y + s * 0.19 * scale, z, 0.34 * scale, 0.06 * scale, 0.31 * scale);
    }
  }
  function clock(x, y, z, size) {
    put(city, 'copper', x, y, z, size, size, 0.14, dial);
    put(city, 'glow', x, y, z + 0.08, size * 0.82, size * 0.82, 0.045, dial);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      put(city, 'bronze', x + Math.sin(a) * size * 0.67, y + Math.cos(a) * size * 0.67,
        z + 0.11, 0.036, 0.065, 0.032).rotation.z = -a;
    }
    beam(city, 'night', x, y, z + 0.13, -size * 0.38, size * 0.37, 0.055);
    beam(city, 'night', x, y, z + 0.13, size * 0.28, size * 0.55, 0.055);
  }
  for (const side of [-1, 1]) {
    // Distant skyline, with a deep open sky above the active frame.
    for (let i = 0; i < 12; i++) {
      const x = side * (0.6 + i * 0.92) - 1.35;
      const h = 0.36 + ((i * 5 + side + 1) % 7) * 0.19;
      put(city, 'depth', x, h / 2, -8.5, 0.94, h, 1.15);
      put(city, roofColor, x, h, -8.5, 1.04, 0.15, 1.29);
      if (i % 3) put(city, 'ivory', x, h - 0.25, -7.91, 0.15, 0.22, 0.05);
    }
    const x = side * 4.43 - 0.13;
    const y = 3.25 + side * 0.32;
    const z = -0.68;
    // Stepped riverside shops, cloth awnings and timber-framed windows.
    for (let i = 0; i < 4; i++) {
      const a = x + side * (1.62 + i * 1.58);
      const h = 2.26 + ((i + side + 1) % 3) * 0.72;
      const b = z - (i % 2) * 0.79;
      put(city, i % 2 ? 'depth' : 'slate', a, h / 2, b, 1.58, h, 1.71);
      put(city, roofColor, a, h + 0.36, b, 1.85, 0.8, 1.99, roofs);
      put(city, gold, a, h, b, 1.8, 0.1, 1.86);
      put(city, roofColor, a, h - 1.22, b + 0.83, 1.46, 0.12, 0.3);
      for (let p = -2; p <= 2; p++) {
        put(city, p % 2 ? 'teal' : 'pine', a + p * 0.22, h - 1.17, b + 1.02, 0.24, 0.21, 0.22, quilted);
        put(city, p % 2 ? 'ruby' : 'saffron', a + p * 0.22, h - 1.065, b + 1.08, 0.1, 0.12, 0.11);
      }
      for (const s of [-1, 1]) {
        put(city, 'roof', a + s * 0.36, h - 0.65, b + 0.88, 0.52, 0.88, 0.08);
        put(city, lampColor, a + s * 0.36, h - 0.65, b + 0.94, 0.39, 0.69, 0.05);
        put(city, 'edge', a + s * 0.36, h - 0.55, b + 0.99, 0.41, 0.068, 0.04);
      }
    }
    put(city, 'depth', x, y / 2, z, 1.47, y, 1.58);
    for (const s of [-1, 1]) {
      put(city, roofColor, x + s * 0.69, y / 2, z + 0.78, 0.135, y, 0.12);
      put(city, lampColor, x + s * 0.27, 0.89, z + 0.81, 0.3, 0.69, 0.06);
      put(city, 'edge', x + s * 0.27, 0.97, z + 0.85, 0.34, 0.052, 0.04);
    }
    put(city, gold, x, 1.53, z, 1.65, 0.11, 1.7);
    if (routeVariant === 0) {
      put(city, roofColor, x, y + 0.32, z, 1.87, 0.8, 1.92, roofs);
      for (let k = -3; k <= 3; k++) {
        put(city, k % 2 ? 'ivory' : 'coral', x + k * 0.215, 1.64, z + 1, 0.22, 0.12, 0.59).rotation.x = 0.48;
      }
      for (const s of [-1, 1]) {
        put(city, 'glow', x + s * 0.24, y - 0.64, z + 0.81, 0.32, 0.61, 0.05);
        put(city, 'bronze', x + s * 0.24, y - 0.56, z + 0.85, 0.34, 0.06, 0.04);
      }
      put(city, 'bronze', x - side * 0.91, y + 0.05, z, 0.85, 0.1, 0.12);
      put(city, 'bronze', x - side * 1.24, y - 0.16, z, 0.055, 0.42, 0.055);
      lantern(x - side * 1.24, y - 0.5, z, 1.15);
    } else if (routeVariant === 1) {
      put(city, 'pine', x, y + 0.4, z, 1.75, 1, 1.8, roofs);
      const mill = pivot(scene, x, y - 0.28, z + 0.93);
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2;
        beam(mill, 'edge', 0, 0, 0, Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0.075);
        put(mill, 'ivory', Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0.06, 0.68, 0.25, 0.08).rotation.z = a;
      }
      put(mill, 'copper', 0, 0, 0.1, 0.24, 0.24, 0.18, quilted);
      assemble(mill);
      mills.push(mill);
    } else if (routeVariant === 2) {
      for (let j = 0; j < 3; j++) {
        const a = x + (j - 1) * 0.76;
        const h = y + [0.03, 0.89, -0.42][j];
        put(city, 'bark', a, h - 0.89, z, 0.23, 1.94, 0.25);
        for (let k = 0; k < 3; k++) {
          const width = 1.49 - k * 0.34;
          put(city, ['pine', 'teal', 'mint'][k], a, h + k * 0.37, z, width, 0.68, width, quilted);
        }
        lantern(a, h - 0.4, z + 0.6, 0.81);
      }
    } else {
      // A pair of tiered copper belfries bookends the moonlit district.
      const height = y + (side < 0 ? 0.55 : 0.13);
      put(city, 'night', x, height - 0.94, z, 1.46, 2.04, 1.6);
      for (let level = 0; level < 2; level++) {
        const size = 2.06 - level * 0.75;
        const base = height + level * 0.67;
        put(city, 'copper', x, base, z, size, 0.083, size);
        put(city, 'pine', x, base + 0.32, z, size, 0.59, size, roofs);
        put(city, 'bronze', x, base + 0.58, z, 0.16, 0.45, 0.16);
      }
      put(city, 'butter', x, height + 1.41, z, 0.21, 0.21, 0.21).rotation.z = Math.PI / 4;
      clock(x, height - 0.85, z + 0.81, 0.53);
      for (const s of [-1, 1]) {
        put(city, 'copper', x + s * 0.61, height - 0.92, z + 0.83, 0.064, 1.47, 0.062);
        put(city, 'teal', x + s * 0.57, 1.19, z + 0.91, 0.19, 0.69, 0.059);
        put(city, 'butter', x + s * 0.57, 1.01, z + 0.96, 0.092, 0.092, 0.035).rotation.z = Math.PI / 4;
      }
    }
  }
  // Suspended festival line with forked flags, well behind the gate.
  for (let i = 0; i < 18; i++) {
    const x = i * 0.5 - 4.98;
    const y = 4.18 + 0.035 * (i - 9) ** 2;
    const next = 4.18 + 0.035 * (i - 8) ** 2;
    beam(city, 'bronze', x, y, -2.95, 0.5, next - y, 0.035);
    if (i % 3 === 0) lantern(x, y - 0.25, -2.95, 0.86);
    else {
      const flag = pivot(scene, x, y, -2.95);
      const color = i % 2 ? 'teal' : 'copper';
      put(flag, color, 0, -0.15, 0, 0.26, 0.3, 0.038);
      put(flag, color, 0, -0.3, 0, 0.184, 0.184, 0.036).rotation.z = Math.PI / 4;
      put(flag, 'ivory', 0, -0.21, 0.022, 0.255, 0.038, 0.02);
      assemble(flag);
      streamers.push(flag);
    }
  }
  if (festival) {
    // A raised crescent, with a stepped crown of stars, above the canal.
    const crescent = new THREE.Shape();
    crescent.absarc(0, 0, 0.76, 0.34, 4.37, false);
    crescent.absarc(0.18, -0.28, 0.744, 4.08, 0.795, true);
    crescent.closePath();
    const moon = new THREE.ExtrudeGeometry(crescent, { depth: 0.06, bevelEnabled: false });
    owned.add(moon);
    const lunar = new THREE.Mesh(moon, materials.glow);
    lunar.position.set(-3.59, 2.75, -7.15);
    lunar.rotation.z = 0.34;
    lunar.scale.setScalar(0.78);
    scene.add(lunar);
    for (let i = 0; i < 33; i++) {
      const size = i % 5 ? 0.062 : 0.104;
      put(city, 'ivory', Math.sin(i * 13) * 5 - 1, 2.9 + Math.cos(i * 31) * 1.32, -7.45, size, size, size).rotation.z = 0.785;
    }
  }
  assemble(city);

  const gateMaterial = new THREE.MeshStandardMaterial({ color: 0x78c8ea, emissive: 0x143848, roughness: 0.35 });
  const gateRig = new THREE.Group();
  scene.add(gateRig);
  const bars = Array.from({ length: 4 }, () => {
    const mesh = new THREE.Mesh(cube, gateMaterial);
    gateRig.add(mesh);
    return mesh;
  });
  const banners = [-1, 1].map(side => put(gateRig, 'mint', side, 0, 0.04, 0.28, 0.42, 0.08));
  const lamp = put(gateRig, 'glow', 0, 0.96, 0.09, 0.19, 0.19, 0.13);
  // A contrasting compass marker stays readable when the selected position
  // lies inside a wing. Only this overlay ignores the depth buffer.
  const guide = pivot(scene, 0, 0, 0);
  const outline = new THREE.MeshBasicMaterial({ color: 0x0a2138, depthTest: false, depthWrite: false });
  const cursor = new THREE.MeshBasicMaterial({ color: 0x98ffdb, depthTest: false, depthWrite: false });
  for (const horizontal of [false, true]) {
    for (const mat of [outline, cursor]) {
      const cross = new THREE.Mesh(cube, mat);
      const border = mat === outline ? 0.058 : 0;
      cross.scale.set((horizontal ? 0.39 : 0.069) + border, (horizontal ? 0.069 : 0.39) + border, 0.038);
      cross.renderOrder = mat === outline ? 4 : 5;
      guide.add(cross);
    }
  }
  const corners = [];
  const sparks = [];
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const joint = pivot(gateRig, 0, 0, 0);
    put(joint, 'bronze', 0, 0, 0, 0.22, 0.22, 0.14, quilted);
    put(joint, 'glow', 0, 0, 0.08, 0.105, 0.105, 0.062).rotation.z = Math.PI / 4;
    corners.push({ joint, sx, sy });
    const flash = put(joint, 'glow', 0, 0, 0.12, 0.127, 0.127, 0.14);
    flash.visible = false;
    sparks.push({ flash, sx, sy });
  }

  // Raised cloth gores follow the poster silhouette. Build one set of
  // extrusions and mirror the entire hinge, including the rope attachment.
  const moth = pivot(scene, 0, 0, 0);
  moth.scale.setScalar(1.13);
  const head = pivot(moth, 0, 0.23, 0.24);
  put(head, 'ruby', 0, 0, 0, 0.78, 0.59, 0.53, quilted);
  put(head, 'plum', 0, -0.26, 0.02, 0.67, 0.095, 0.47, quilted);
  const body = pivot(moth, 0, 0.02, 0.05);
  for (let i = 0; i < 4; i++) {
    const width = 0.63 - 0.107 * i;
    const y = -0.146 - 0.219 * i;
    put(body, i % 2 ? 'copper' : 'saffron', 0, y, 0, width, 0.28, width * 0.84, quilted);
    put(body, 'butter', 0, y - 0.087, width * 0.425, width * 0.83, 0.031, 0.02);
  }

  const cloth = new Map();
  function panel(parent, name, color, outline, z, depth) {
    if (!cloth.has(name)) {
      const face = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
      const shell = new THREE.ExtrudeGeometry(face, {
        depth, bevelEnabled: true, bevelSize: 0.019, bevelThickness: 0.019, bevelSegments: 1
      });
      owned.add(shell);
      cloth.set(name, shell);
    }
    put(parent, color, 0, 0, z, 1, 1, 1, cloth.get(name));
  }
  put(head, 'plum', 0, .203, .267, .175, .175, .037).rotation.z = Math.PI/4;
  put(head, 'butter', 0, .203, .294, .113, .113, .03).rotation.z = Math.PI/4;
  const wings = [];
  for (const side of [-1, 1]) {
    put(head, 'ink', side * 0.207, 0.016, 0.279, 0.186, 0.236, 0.052);
    put(head, 'ivory', side * 0.207 - 0.021, 0.065, 0.312, 0.086, 0.09, 0.021);
    put(head, 'ivory', side*.251, -.146, .268, .123, .033, .027).rotation.z = side*.21;
    put(head, 'plum', side*.042, -.105, .273, .094, .026, .024).rotation.z = side*.32;
    const antenna = pivot(head, side * 0.183, 0.257, -0.02);
    beam(antenna, 'copper', 0, 0, 0, side * 0.072, 0.21, 0.073);
    beam(antenna, 'copper', side * 0.055, 0.19, 0, side * 0.183, 0.105, 0.078);
    put(antenna, 'saffron', side * 0.256, 0.309, 0, 0.164, 0.166, 0.145).rotation.z = side * 0.33;
    put(antenna, 'butter', side*.27, .342, .074, .086, .064, .023).rotation.z = side*.33;
    assemble(antenna, true);
    const root = pivot(moth, side * 0.19, 0.09, 0);
    root.scale.x = side;
    const upper = pivot(root, 0, 0, 0);
    const lower = pivot(root, 0, 0, -0.12);
    panel(upper, 'fore', 'coral', [[0,0.23],[0.75,0.54],[1.39,0.65],[1.51,0.47],
      [1.48,0.03],[1.19,-0.25],[0.42,-0.18],[0,-0.09]], -0.19, 0.32);
    panel(upper, 'sun', 'saffron', [[0.55,0.417],[0.8,0.531],[1.32,0.116],[1.10,0.109]], 0.143, 0.041);
    panel(upper, 'hem', 'saffron', [[0.04,0.014],[0.39,0.045],[0.71,-0.19],[0.36,-0.17]], 0.145, 0.045);
    for (const [color, width, z] of [['plum',0.402,0.156],['mint',0.344,0.19],['saffron',0.169,0.223]]) {
      put(upper, color, 0.686, 0.182, z, width, width, 0.045, quilted).rotation.z = 0.134;
    }
    for (let k = 0; k < 12; k++) {
      const x = 0.19 + k * 0.105;
      const y = x < 0.75 ? 0.172 + x * 0.414 : 0.48 + (x - 0.75) * 0.17;
      put(upper, 'ivory', x, y, 0.228, 0.058, 0.024, 0.025).rotation.z = x < 0.75 ? 0.386 : 0.168;
    }
    put(upper, 'plum', 1.09, -0.115, 0.16, 0.262, 0.216, 0.11, quilted);
    put(upper, 'bronze', 1.09, -0.115, 0.224, 0.196, 0.164, 0.08, quilted);
    put(upper, 'glow', 1.09, -0.115, 0.279, 0.086, 0.092, 0.053);
    panel(lower, 'hind', 'ruby', [[0,0],[1.01,-0.04],[0.88,-0.59],[0.63,-0.73],
      [0.33,-0.67],[0.12,-0.45]], -0.17, 0.26);
    panel(lower, 'ivory', 'ivory', [[0.05,0.01],[0.49,-0.01],[0.32,-0.52],[0.13,-0.43]], 0.108, 0.046);
    put(lower, 'saffron', 0.65, -0.434, 0.119, 0.35, 0.32, 0.058, quilted).rotation.z = -0.21;
    put(lower, 'mint', 0.65, -0.434, 0.157, 0.154, 0.155, 0.047).rotation.z = -0.21;
    for (let j=0;j<4;j++) {
      put(upper, 'ivory', 1.405, .094+j*.094, .151, .041, .056, .028).rotation.z = .54;
      put(lower, 'ivory', .4+j*.109, -.605-Math.sin(j)*.046, .113, .067, .028, .023).rotation.z = (j-1.5)*.32;
    }
    put(upper, 'butter', 1.395, .482, .16, .122, .122, .04).rotation.z = Math.PI/4;
    assemble(upper, true);
    assemble(lower, true);
    wings.push({ upper, lower, antenna });
  }
  assemble(head, true);
  assemble(body, true);
  const stripe = put(body, 'mint', 0, -0.323, 0.254, 0.513, 0.104, 0.076);
  const clasp = put(body, 'bronze', 0, -0.323, 0.295, 0.202, 0.19, 0.075);
  const claspGem = put(body, 'mint', 0, -0.323, 0.34, 0.096, 0.096, 0.032);

  const reels = [];
  const ropes = [];
  const endpoints = [];
  for (const side of [-1, 1]) {
    const x = side * 3;
    put(scene, 'edge', x, 0.24, 1.4, 0.78, 0.2, 0.82);
    for (const flange of [-1, 1]) put(scene, 'bronze', x + flange * 0.28, 0.53, 1.4, 0.16, 0.42, 0.58);
    const reel = new THREE.Group();
    reel.position.set(x, 0.54, 1.4);
    scene.add(reel);
    const core = put(reel, 'bronze', 0, 0, 0, 0.23, 0.53, 0.23, spool);
    core.rotation.z = Math.PI / 2;
    for (let loop = -2; loop <= 2; loop += 1) {
      const loopMesh = put(reel, 'glow', loop * 0.087, 0, 0, 0.237, 0.038, 0.237, spool);
      loopMesh.rotation.z = Math.PI / 2;
    }
    put(reel, 'glow', 0, 0.21, 0.11, 0.50, 0.035, 0.035);
    reels.push(reel);
    endpoints.push(new THREE.Vector3(x, 0.76, 1.4));
    ropes.push(put(scene, 'glow', x, 0.76, 1.4, 0.025, 1, 0.025, spool));
  }
  // Jue leans from the hips. The paws and handle crank together while the
  // feet stay planted on the dock, independent of the idle tail motion.
  const handler = pivot(scene, 3.62, 0.145, 1.74);
  handler.rotation.y = -0.62;
  const torso = pivot(handler, 0, 0.252, 0);
  const lookout = pivot(torso, 0, 0.517, 0);
  put(torso, 'teal', 0, 0.207, 0, 0.44, 0.464, 0.365, quilted);
  put(torso, 'edge', 0, 0.127, 0, 0.47, 0.088, 0.374);
  put(torso, 'saffron', 0, 0.127, 0.193, 0.151, 0.112, 0.035);
  put(torso, 'mint', 0, 0.376, 0, 0.51, 0.091, 0.44);
  put(lookout, 'bark', 0, 0.122, 0, 0.55, 0.492, 0.475, quilted);
  put(lookout, 'ivory', 0, 0.039, 0.255, 0.41, 0.197, 0.18, quilted);
  put(lookout, 'ink', 0, 0.127, 0.36, 0.134, 0.09, 0.067);
  for (const [color,x,y,z,w,h,d] of satchelParts(['bark','copper','edge','butter','ink'])) {
    put(torso, color, .247+z*.82, .121+y*.82, -.115-x*.82, d*.82, h*.82, w*.82);
  }
  const arms = pivot(torso, 0, 0.303, 0.04);
  for (const s of [-1, 1]) {
    const x = s * 0.17;
    put(lookout, 'bark', x, 0.397, -0.029, 0.194, 0.197, 0.167, quilted);
    put(lookout, 'latte', x, 0.401, 0.061, 0.108, 0.111, 0.032);
    put(lookout, 'ink', x, 0.192, 0.25, 0.112, 0.134, 0.036);
    put(lookout, 'ivory', x, 0.222, 0.272, 0.056, 0.062, 0.02);
    put(handler, 'bark', x, 0.142, s * 0.048, 0.179, 0.292, 0.2).rotation.z = s * 0.26;
    put(handler, 'ink', x, 0.066, 0.045 + s * 0.048, 0.192, 0.132, 0.297);
    put(lookout, 'ivory', s*.041, -.061, .335, .07, .089, .04);
    put(arms, 'saffron', s*.227, 0, .271, .191, .19, .067);
    put(arms, 'teal', s * 0.227, 0, 0.155, 0.177, 0.183, 0.353, quilted);
    put(arms, 'bark', s * 0.227, 0, 0.367, 0.164, 0.166, 0.162, quilted);
  }
  put(arms, 'copper', 0, 0, 0.342, 0.721, 0.089, 0.078);
  const tail = pivot(torso, 0, 0.074, -0.15);
  put(tail, 'bark', 0.125, 0.12, -0.15, 0.243, 0.25, 0.439, quilted);
  put(tail, 'ink', 0.24, 0.326, -0.318, 0.24, 0.385, 0.233, quilted);
  put(tail, 'latte', 0.24, 0.539, -0.318, 0.24, 0.112, 0.233, quilted);
  for (const joint of [handler, torso, lookout, arms, tail, ...reels]) assemble(joint, true);

  const up = new THREE.Vector3(0, 1, 0);
  const anchor = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const moving = { x: 0, y: 2.6, z: 0.6, lean: 0, left: 1, right: 1 };
  let code = 0;
  let stopped = false;
  let lost = false;
  let activeAnimation = null;
  let fitWidth = 0;
  let fitHeight = 0;

  // The idle clock is presentation-only and advances solely in live play.
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const popup = document.getElementById('popup');
  const result = document.getElementById('resultPanel');
  const paused = () => document.hidden || popup?.open || result?.hidden === false;
  let wind = 0;
  let age = 0;
  let idleCode = 0;
  let lastIdle = 0;
  function articulate(thrust = 0, recoil = 0, still = preference.matches) {
    const breathing = still ? 0 : Math.sin(age * 2.9);
    const lift = still ? 0 : Math.sin(age * 3.4);
    for (const [index, { upper, lower, antenna }] of wings.entries()) {
      const side = index * 2 - 1;
      upper.rotation.z = 0.048 * lift + 0.22 * thrust - 0.18 * recoil;
      upper.rotation.y = 0.13 + 0.09 * breathing + 0.6 * thrust;
      lower.rotation.z = -0.04 + 0.069 * breathing - 0.26 * thrust + 0.12 * recoil;
      lower.rotation.y = 0.14 + 0.24 * thrust;
      antenna.rotation.z = side * (0.082 * breathing - 0.36 * thrust) + 0.13 * recoil;
    }
    body.rotation.z = 0.043 * breathing + thrust * moving.lean * 0.043;
    body.rotation.x = 0.26 * thrust - 0.19 * recoil;
    head.rotation.x = 0.034 * lift - 0.21 * thrust + 0.27 * recoil;
    tail.rotation.x = 0.18 * lift - 0.41 * thrust;
    lookout.rotation.x = -0.22 + 0.08 * breathing - 0.26 * thrust + 0.37 * recoil;
    torso.rotation.x = 0.07 + 0.03 * breathing + 0.25 * thrust;
    arms.rotation.x = 0.12 + 0.03 * breathing + 0.81 * thrust;
    mills.forEach((mill, index) => { mill.rotation.z = 0.56 + index * 0.53 - age * 0.49; });
    glints.position.x = 0.18 * breathing;
    streamers.forEach((flag, i) => {
      flag.rotation.z = wind * 0.14 + (still ? 0 : 0.18 * Math.sin(age * 3.6 - i * 0.59));
    });
  }
  function idle(now) {
    idleCode = 0;
    if (stopped || lost || activeAnimation || preference.matches || paused()) return;
    // On a congested renderer, let ambient motion rest until the next
    // interaction. Never queue decorative frames ahead of a winch input.
    if (now - lastIdle > 180) return;
    if (now - lastIdle >= 78) {
      age += Math.min(0.08, (now - lastIdle) / 1000);
      lastIdle = now;
      articulate();
      draw(false);
    }
    idleCode = requestAnimationFrame(idle);
  }
  function syncIdle() {
    cancelAnimationFrame(idleCode);
    idleCode = 0;
    if (stopped || lost || activeAnimation || paused()) return;
    articulate();
    draw();
    lastIdle = performance.now();
    if (!preference.matches) idleCode = requestAnimationFrame(idle);
  }

  function draw(refreshShadow = true) {
    if (stopped || lost) return;
    moth.position.set(moving.x, moving.y, moving.z);
    moth.rotation.z = -moving.lean * 0.105;
    moth.updateMatrixWorld(true);
    for (let i = 0; i < ropes.length; i += 1) {
      anchor.set(1.09, -0.115, 0.284);
      wings[i].upper.localToWorld(anchor);
      direction.subVectors(anchor, endpoints[i]);
      ropes[i].position.copy(endpoints[i]).addScaledVector(direction, 0.5);
      ropes[i].scale.y = direction.length();
      ropes[i].quaternion.setFromUnitVectors(up, direction.normalize());
    }
    reels[0].rotation.x = moving.left * 1.55;
    reels[1].rotation.x = moving.right * 1.55;
    renderer.shadowMap.needsUpdate = refreshShadow;
    renderer.render(scene, camera);
    container.dataset.draws = String(renderer.info.render.calls);
    container.dataset.triangles = String(renderer.info.render.triangles);
  }

  function layout() {
    const { clientWidth: width, clientHeight: height } = container;
    if (stopped || !width || !height || (fitWidth === width && fitHeight === height)) return;
    fitWidth = width;
    fitHeight = height;
    const aspect = width / height;
    const span = Math.max(3.28, 4.05 / aspect);
    camera.left = -span * aspect;
    camera.right = span * aspect;
    camera.top = span;
    camera.bottom = -span;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }

  function showGate(gate) {
    if (!gate) return;
    const [x, y] = dimensions((gate.high + gate.low) / 2, (gate.minTilt + gate.maxTilt) / 2);
    gateRig.position.set(x, y, -0.26);
    const halfWidth = 2.05 + Math.min(0.84, (gate.maxTilt - gate.minTilt) * 0.105);
    const halfHeight = 0.84 + 0.17 * (gate.high - gate.low);
    bars[0].position.set(-halfWidth, 0, 0);
    bars[1].position.set(halfWidth, 0, 0);
    bars[2].position.set(0, halfHeight, 0);
    bars[3].position.set(0, -halfHeight, 0);
    bars[0].scale.set(0.085, halfHeight * 2, 0.1);
    bars[1].scale.copy(bars[0].scale);
    bars[2].scale.set(halfWidth * 2, 0.085, 0.1);
    bars[3].scale.copy(bars[2].scale);
    wind = gate.wind;
    for (const { joint, sx, sy } of corners) joint.position.set(sx * halfWidth, sy * halfHeight, 0.04);
    lamp.position.y = halfHeight + 0.13;
    banners.forEach((banner, index) => {
      banner.visible = Boolean(gate.link);
      banner.position.set((index * 2 - 1) * halfWidth, halfHeight - 0.27, 0.081);
    });
  }

  function show(pose, gate, bronze, preview) {
    if (activeAnimation) activeAnimation();
    const [x, y] = dimensions(pose.left + pose.right, pose.tilt);
    Object.assign(moving, { x, y, z: 0.6, lean: pose.tilt, left: pose.left, right: pose.right });
    stripe.material = bronze ? materials.bronze : materials.mint;
    clasp.visible = bronze;
    claspGem.visible = bronze;
    showGate(gate);
    gateMaterial.emissive.setHex(0x143848);
    guide.visible = Boolean(preview?.legal);
    if (guide.visible) {
      const [goalX, goalY] = dimensions(preview.height, preview.tilt);
      cursor.color.setHex(preview.match ? 0x98ffdb : 0xffbd65);
      guide.position.set(goalX, goalY + 0.52, 1.02);
      guide.rotation.z = -preview.tilt * 0.105;
    }
    gateMaterial.color.setHex(!guide.visible ? 0x78c8ea : preview.match ? 0x86f0b5 : 0xf5a65b);
    syncIdle();
  }

  function animate(pose, passed, reducedMotion) {
    if (activeAnimation) activeAnimation();
    if (stopped || lost) return Promise.resolve();
    cancelAnimationFrame(idleCode);
    idleCode = 0;
    guide.visible = false;
    gateMaterial.color.setHex(passed ? 0x8dffc0 : 0xfa9368);
    const original = { ...moving };
    const fields = Object.keys(original);
    const [x, y] = dimensions(pose.left + pose.right, pose.tilt);
    const target = { x, y, z: passed ? -0.76 : 0.6, lean: pose.tilt, left: pose.left, right: pose.right };
    const motionDuration = reducedMotion ? 1 : 360;
    const holdDuration = reducedMotion ? 165 : 160;
    let elapsed = 0;
    let previousFrame = performance.now();
    return new Promise(resolve => {
      function finish() {
        cancelAnimationFrame(code);
        code = 0;
        activeAnimation = null;
        sparks.forEach(({ flash }) => { flash.visible = false; });
        articulate();
        resolve();
      }
      activeAnimation = finish;
      function frame(now) {
        if (stopped || lost) return finish();
        if (paused()) {
          previousFrame = now;
          code = requestAnimationFrame(frame);
          return;
        }
        elapsed += Math.max(0, Math.min(now - previousFrame, 45));
        previousFrame = now;
        const time = Math.min(1, elapsed / motionDuration);
        const eased = 1 - Math.pow(1 - time, 3);
        for (const field of fields) moving[field] = THREE.MathUtils.lerp(original[field], target[field], eased);
        const thrust = reducedMotion ? 0 : Math.sin(time * Math.PI);
        const recoil = !passed && time > 0.36 && !reducedMotion
          ? Math.sin((time - 0.36) / 0.64 * Math.PI) : 0;
        if (!passed) moving.z -= thrust * 0.252;
        articulate(thrust, recoil, reducedMotion);
        const contact = Math.min(1, Math.max(0, (time - 0.3) / 0.7));
        gateMaterial.emissive.setHex(contact ? (passed ? 0x26805b : 0x912f14) : 0x143848);
        for (const { flash, sx, sy } of sparks) {
          flash.visible = passed && !reducedMotion && contact > 0 && contact < 1;
          flash.position.set(sx * contact * 0.39, sy * contact * 0.46, 0.14);
          flash.rotation.z = contact * Math.PI;
          flash.scale.setScalar(0.19 * Math.sin(contact * Math.PI));
        }
        draw();
        if (elapsed < motionDuration + holdDuration) code = requestAnimationFrame(frame);
        else finish();
      }
      code = requestAnimationFrame(frame);
    });
  }

  const observer = new ResizeObserver(layout);
  observer.observe(container);
  const lossEvent = event => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(idleCode);
    if (activeAnimation) activeAnimation();
    onLoss();
  };
  const restoreEvent = () => {
    lost = false;
    draw();
    onRestore();
  };
  renderer.domElement.addEventListener('webglcontextlost', lossEvent);
  renderer.domElement.addEventListener('webglcontextrestored', restoreEvent);
  const pauseObserver = new MutationObserver(syncIdle);
  if (popup) pauseObserver.observe(popup, { attributes: true, attributeFilter: ['open'] });
  if (result) pauseObserver.observe(result, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', syncIdle);
  preference.addEventListener('change', syncIdle);
  layout();

  return {
    show, animate,
    dispose() {
      if (stopped) return;
      stopped = true;
      if (activeAnimation) activeAnimation();
      cancelAnimationFrame(idleCode);
      pauseObserver.disconnect();
      document.removeEventListener('visibilitychange', syncIdle);
      preference.removeEventListener('change', syncIdle);
      observer.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', lossEvent);
      renderer.domElement.removeEventListener('webglcontextrestored', restoreEvent);
      for (const geometry of owned) geometry.dispose();
      outline.dispose();
      gradient.dispose();
      cursor.dispose();
      key.shadow.dispose();
      gateMaterial.dispose();
      scene.traverse(object => { if (object.isInstancedMesh) object.dispose(); });
      for (const material of Object.values(materials)) material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    }
  };
}
