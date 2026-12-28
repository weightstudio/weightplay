import {band as effectBand} from '../../src/effects/world.mjs?v=8047d08c859e&wp-media=becd3d29df92c3cc';
import {workshop} from '../../src/creature-models/rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';
import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import {angleDifference, blocked, waves} from './model.mjs?wp-media=3f75b0e3b4653149';

const range = 3.72;
const palette = [0x61ffd7, 0xffcd70, 0xd882ff];
const pairs = 104;

export function makeStation(host, reducedMotion) {
  const renderer = new T.WebGLRenderer({antialias: true, powerPreference: 'low-power'});
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio || 1));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.42;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const scene = new T.Scene();
  scene.background = new T.Color(0x0a1c2e);
  const camera = new T.OrthographicCamera();
  camera.position.set(0, 10.2, 7.7);
  camera.lookAt(0, 0, -.24);
  scene.add(new T.HemisphereLight(0xccf7ff, 0x1e2945, 2.2));
  const key = new T.DirectionalLight(0xffdfb6, 3.3);
  key.position.set(-3, 9, 4);
  const rim = new T.DirectionalLight(0x4fbdff, 2.45);
  rim.position.set(5, 3, -6);
  scene.add(key, rim);
  const boxGeometry = new T.BoxGeometry();
  const standards = new Map();
  const surface = (color, metalness = .18, roughness = .48) => {
    const id = [color, metalness, roughness].join(',');
    if (!standards.has(id)) standards.set(id, new T.MeshStandardMaterial({color, metalness, roughness}));
    return standards.get(id);
  };
  const cube = (parent, dx, dy, dz, x, y, z, material) => {
    const mesh = new T.Mesh(boxGeometry, material);
    mesh.scale.set(dx, dy, dz);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const deck = surface(0x263c59), wrap = surface(0x132f4c), dark = surface(0x132334);
  const bronze = surface(0xcc7f27, .65, .31), gold = surface(0xffca66, .52, .3);
  const white = surface(0xe0f1e4, .28), teal = surface(0x047d82, .34);
  const light = new T.MeshBasicMaterial({color: palette[0]});
  const dim = new T.MeshBasicMaterial({color: 0x38709a});
  const shadow = new T.MeshBasicMaterial({color: 0x060f20, transparent: true, opacity: .55, depthWrite: false});
  cube(scene, 7.85, .48, 7.85, 0, -.42, 0, wrap);
  cube(scene, 7.55, .25, 7.55, 0, -.13, 0, deck);
  cube(scene, 7.81, .13, .095, 0, -.02, 3.77, gold);
  cube(scene, 7.81, .13, .095, 0, -.02, -3.77, gold);
  cube(scene, .095, .13, 7.81, -3.77, -.02, 0, gold);
  cube(scene, .095, .13, 7.81, 3.77, -.02, 0, gold);
  for (const x of [-3.69, 3.69]) for (const z of [-3.69, 3.69]) {
    cube(scene, .34, .23, .34, x, .03, z, bronze);
    cube(scene, .1, .028, .1, x, .16, z, light);
  }
  const grid = new T.GridHelper(7.4, 12, 0x477994, 0x2f5268);
  grid.position.y = .008;
  scene.add(grid);
  for (let i = 0; i < 8; i++) {
    const x = -3.38 + i * .97;
    cube(scene, .32, .022, .062, x, .079, 3.79, i % 2 ? dim : light);
  }
  for (const side of [-1, 1]) {
    cube(scene, .25, .23, 1.86, side * 4.15, -.16, -.56, wrap);
    cube(scene, .06, .05, 1.69, side * 4.15, -.02, -.56, dim);
  }
  const sea = surface(0x143b58, .28, .34);
  const slate = surface(0x3f5d71, .3, .47);
  cube(scene, 18, .14, 19, 0, -.92, .25, sea);
  const swell = surface(0x1e566f, .29, .46);
  for (let i = 0; i < 13; i++) {
    const band = cube(scene, 8.4 + .64 * (i % 4), .02, .032, Math.sin(i * 2) * 1.8,
      -.837, -8.4 + i * 1.38, swell);
    band.rotation.y = -.11 + .022 * (i % 6);
  }
  cube(scene, 8.0, .2, 1.82, 0, -.37, -4.58, dark);
  cube(scene, 7.9, .03, .13, 0, -.245, -5.3, bronze);
  for (let i = 0; i < 7; i++) {
    const x = -3.6 + i * 1.2;
    cube(scene, 1.12, .12, 1.68, x, -.23, -4.58, slate);
    cube(scene, .22, .035, .07, x, -.15, -5.19, dim);
  }
  for (const x of [-5.2, 5.2]) {
    for (const z of [-6.2,-4.3,4.7]) {
      const height = 1.2 + .35 * Math.cos(z);
      cube(scene, 2.6, height, 1.9, x, -.8 + height / 2, z, wrap);
      cube(scene, 1.86, .17, 1.45, x - .2, -.71 + height, z, teal);
    }
  }
  const consoleBase = new T.Group();
  consoleBase.position.set(2.85, -.1, -4.64);
  scene.add(consoleBase);
  cube(consoleBase, 1.23, .61, .7, 0, .31, 0, dark);
  cube(consoleBase, 1.4, .1, .78, 0, .637, 0, bronze);
  cube(consoleBase, .83, .032, .38, -.12, .7, 0, teal);
  for (let i = 0; i < 4; i++) {
    cube(consoleBase, .105, .022, .1 + i * .063, -.42 + i * .18, .729, 0, light);
  }
  const probe = new T.Group();
  scene.add(probe);
  cube(probe, .66, .015, .58, 0, .02, 0, shadow);
  const housing = cube(probe, .47, .32, .43, 0, .25, 0, white);
  cube(probe, .49, .095, .49, 0, .12, 0, bronze);
  cube(probe, .26, .1, .27, 0, .46, .025, gold);
  const lens = cube(probe, .13, .08, .15, 0, .515, .03, light);
  for (const x of [-.19, .19]) cube(probe, .08, .105, .24, x, .23, .221, dark);
  cube(probe, .2, .105, .13, 0, .29, .24, teal);
  const marker = new T.Group();
  scene.add(marker);
  for (const sign of [-1, 1]) {
    cube(marker, .74, .012, .042, 0, .027, sign * .38, light);
    cube(marker, .042, .012, .74, sign * .38, .027, 0, light);
  }
  const sources = Array.from({length: 2}, (_, index) => {
    const anchor = new T.Group();
    scene.add(anchor);
    const crystalColor = new T.MeshBasicMaterial({color: palette[index]});
    cube(anchor, .48, .1, .48, 0, .08, 0, dark);
    cube(anchor, .32, .11, .32, 0, .17, 0, index ? bronze : teal);
    const crystal = cube(anchor, .18, .22, .18, 0, .29, 0, crystalColor);
    crystal.rotation.y = Math.PI / 4;
    return {anchor, crystal};
  });

  // The operator's body, goggles, gear horn and backpack are authored cuboids.
  const operator = new T.Group();
  const platform = cube(scene, 1.55, .24, 1.37, -4.57, -.13, -1.15, bronze);
  const sideDeck = cube(scene, 1.47, .06, 1.29, -4.57, .012, -1.15, slate);
  operator.rotation.y = .42;
  scene.add(operator);
  const fur = surface(0x888d9e), leather = surface(0x77423b), apron = surface(0x164b62);
  cube(operator, .89, .67, .59, 0, .66, 0, apron);
  cube(operator, .86, .14, .64, 0, .47, .015, leather);
  cube(operator, .15, .14, .05, .17, .47, .36, gold);
  cube(operator, .56, .62, .31, 0, .73, -.36, bronze);
  cube(operator, .21, .28, .24, -.11, 1.03, -.37, gold);
  for (const x of [-.29, .29]) {
    cube(operator, .32, .31, .40, x, .22, .05, fur);
    cube(operator, .32, .11, .45, x, .08, .11, dark);
  }
  const head = new T.Group();
  head.position.set(0, 1.12, .025);
  operator.add(head);
  const bench = workshop(T, boxGeometry);
  bench.head(head, 0, .15, 0, .787, {hide:0x888d9e});
  const arms = [-.6, .6].map(x => cube(operator, .28, .47, .34, x, .63, .08, fur));
  cube(operator, .34, .08, .16, .55, .53, .34, gold);

  const signal = opacity => palette.map(color => new T.MeshBasicMaterial({
    color, transparent:true, opacity, toneMapped:false, depthWrite:false, side:T.DoubleSide,
  }));
  const waveMaterials = signal(.92);
  const mutedMaterials = signal(.29);
  const bearingMaterials = signal(.28);
  const lensMaterials = palette.map(color => new T.MeshBasicMaterial({color,toneMapped:false}));
  const readingsMaterial = new T.LineBasicMaterial({color: 0xffe8aa, transparent: true, opacity: .9});
  const lines = Array.from({length: 24}, () => {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(pairs * 18), 3).setUsage(T.DynamicDrawUsage));
    const line = new T.Mesh(geometry, waveMaterials[0]);
    line.frustumCulled = false;
    scene.add(line);
    return line;
  });
  const readings = new T.BufferGeometry();
  readings.setAttribute('position', new T.BufferAttribute(new Float32Array(36), 3));
  const readingLine = new T.LineSegments(readings, readingsMaterial);
  readingLine.frustumCulled = false;
  scene.add(readingLine);
  const samplePins = Array.from({length:6}, () => {
    const pin = cube(scene,.17,.075,.17,0,.073,0,gold);
    pin.rotation.y = Math.PI / 4;
    return pin;
  });
  const pulseMaterial = new T.MeshBasicMaterial({transparent: true, opacity: 0, color: 0x7affd6, depthWrite: false, side: T.DoubleSide});
  const pulseGeometry = effectBand(T,.52, .62, 40);
  const pulse = new T.Mesh(pulseGeometry, pulseMaterial);
  pulse.rotation.x = -Math.PI / 2;
  scene.add(pulse);
  const bridgeHalo = new T.Mesh(pulseGeometry,new T.MeshBasicMaterial({
    color:0x83fbff, transparent:true, opacity:.52, depthWrite:false, side:T.DoubleSide,
  }));
  bridgeHalo.rotation.x = -Math.PI / 2;
  scene.add(bridgeHalo);
  const pointer = new T.Vector2();
  const raycaster = new T.Raycaster();
  const intersection = new T.Vector3();
  const plane = new T.Plane(new T.Vector3(0, 1, 0), 0);

  function resize() {
    const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
    const aspect = width / height;
    // Reserve a side station when the tutorial occupies the rear deck.
    const side = aspect > .69;
    const half = Math.max((side ? 5.45 : 4.02) / aspect, 3.84);
    platform.visible = sideDeck.visible = side;
    operator.position.set(side ? -4.57 : -2.96, side ? .04 : 0, side ? -1.15 : -4.12);
    operator.scale.setScalar(side ? .85 : 1);
    camera.top = half;
    camera.bottom = -half;
    camera.left = -half * aspect;
    camera.right = half * aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function point(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set((clientX - rect.left) * 2 / rect.width - 1, 1 - (clientY - rect.top) * 2 / rect.height);
    raycaster.setFromCamera(pointer, camera);
    return raycaster.ray.intersectPlane(plane, intersection) ? {x: intersection.x, z: intersection.z} : null;
  }

  function screenPoint(x, z) {
    const v = new T.Vector3(x, 0, z).project(camera);
    const rect = renderer.domElement.getBoundingClientRect();
    return {x: rect.left + (1 + v.x) * rect.width / 2, y: rect.top + (1 - v.y) * rect.height / 2};
  }

  function draw(run, elapsed) {
    for (const [index, source] of sources.entries()) {
      const state = run.stage.sources[index];
      source.anchor.visible = !!state;
      if (state) {
        source.anchor.position.set(state.x, 0, state.z);
        source.crystal.rotation.y = Math.PI / 4 + (reducedMotion() ? 0 : run.t * .7);
      }
    }
    const rings = waves(run).flatMap(wave => !wave.echo && run.read[wave.src].length &&
      run.read[wave.src].length < run.stage.goal ? [wave,{...wave,restricted:true}] : [wave]);
    for (const [index, line] of lines.entries()) {
      const wave = rings[index];
      line.visible = !!wave;
      if (!wave) continue;
      const filtered = run.bridgeUntil <= run.t && run.filter !== 'wide' &&
        (wave.echo || (wave.src ? 'b' : 'a') !== run.filter);
      line.material = (filtered ? mutedMaterials : wave.restricted ? bearingMaterials : waveMaterials)[wave.echo ? 2 : wave.src];
      const positions = line.geometry.attributes.position;
      const samples = run.read[wave.src];
      const guideBearing = !wave.echo && samples.length > 0 && samples.length < run.stage.goal;
      let count = 0;
      for (let j = 0; j < pairs; j++) {
        const a = j * Math.PI * 2 / pairs, b = (j + 1) * Math.PI * 2 / pairs;
        if ((wave.echo || wave.src === 1) && j % 4 > 1) continue;
        if (!wave.echo && blocked(run.stage, a, wave.age)) continue;
        if (guideBearing) {
          const alreadyMeasured = samples.some(sample => angleDifference(a,sample.heading) < run.stage.bearing);
          if (Boolean(wave.restricted) !== alreadyMeasured) continue;
        }
        const width = wave.restricted ? .019 : .032;
        const point = (angle, r) => [wave.x + Math.cos(angle) * r, wave.z + Math.sin(angle) * r];
        const ai = point(a,wave.r-width), ao = point(a,wave.r+width);
        const bi = point(b,wave.r-width), bo = point(b,wave.r+width);
        if ([...ai,...ao,...bi,...bo].some(n => Math.abs(n) > range)) continue;
        for (const [x,z] of [ai,ao,bi,ao,bo,bi]) positions.setXYZ(count++,x,.042,z);
      }
      positions.needsUpdate = true;
      line.geometry.setDrawRange(0, count);
    }
    let vertices = 0;
    let pins = 0;
    const buffer = readings.attributes.position;
    run.read.forEach((samples, index) => samples.forEach(sample => {
      buffer.setXYZ(vertices++, sample.x, .12, sample.z);
      buffer.setXYZ(vertices++, run.stage.sources[index].x, .12, run.stage.sources[index].z);
      const pin = samplePins[pins++];
      pin.position.x = sample.x;
      pin.position.z = sample.z;
      pin.visible = true;
    }));
    samplePins.slice(pins).forEach(pin => { pin.visible = false; });
    readings.setDrawRange(0, vertices);
    buffer.needsUpdate = true;
    probe.position.set(run.probe.x, 0, run.probe.z);
    const travel = Math.hypot(run.probe.x - run.target.x, run.probe.z - run.target.z);
    if (travel > .03) probe.rotation.y = Math.atan2(run.target.x - run.probe.x, run.target.z - run.probe.z);
    housing.material = run.brass ? gold : white;
    lens.material = lensMaterials[run.filter === 'b' ? 1 : run.filter === 'a' ? 0 : 2];
    bridgeHalo.visible = run.bridgeUntil > run.t;
    bridgeHalo.position.set(run.probe.x,.065,run.probe.z);
    bridgeHalo.scale.setScalar(1.6);
    marker.position.set(run.target.x, 0, run.target.z);
    marker.visible = travel > .12;
    let markAge = run.mark ? run.t - run.mark.t : Infinity;
    if (run.status === 'won') markAge += elapsed;
    pulse.visible = markAge < .58;
    if (pulse.visible) {
      pulse.position.set(run.mark.x, .09, run.mark.z);
      pulse.scale.setScalar(reducedMotion() ? 1 : .9 + markAge * 1.8);
      pulseMaterial.opacity = Math.max(.2, 1 - markAge / .58);
      pulseMaterial.color.setHex(run.mark.type === 'noise' ? palette[2] : run.mark.type === 'same' ? 0xffce77 : palette[0]);
    }
    head.rotation.x = reducedMotion() ? 0 : pulse.visible ? -.26 : -.12;
    arms[1].rotation.x = reducedMotion() ? 0 : travel > .1 ? -.25 : .04;
    renderer.render(scene, camera);
  }

  function dispose() {
    const geometries = new Set();
    const materials = new Set();
    scene.traverse(node => {
      if (node.geometry) geometries.add(node.geometry);
      if (node.material) materials.add(node.material);
    });
    geometries.forEach(geometry => geometry.dispose());
    [...standards.values(), ...waveMaterials, ...mutedMaterials, ...bearingMaterials, ...lensMaterials]
      .forEach(material => materials.add(material));
    materials.forEach(material => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  }
  return {canvas: renderer.domElement, resize, point, screenPoint, draw, dispose, info: renderer.info};
}
