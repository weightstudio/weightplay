import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import {band} from './model.mjs?wp-media=c6348df026a5ee7c';

export function createBench(host, reducedMotion) {
  const renderer = new T.WebGLRenderer({antialias: true, powerPreference: 'low-power'});
  renderer.setPixelRatio(Math.min(1.75, devicePixelRatio || 1));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.38;
  host.append(renderer.domElement);
  const scene = new T.Scene();
  scene.background = new T.Color('#142933');
  scene.fog = new T.FogExp2('#142933', 0.029);
  const camera = new T.OrthographicCamera();
  camera.position.set(7, 6.3, 10.3);
  camera.lookAt(0, 1.35, 0.05);

  const fill = new T.HemisphereLight('#d9f7ff', '#27202d', 1.35);
  scene.add(fill);
  function lamp(color, power, x, y, z) {
    const light = new T.DirectionalLight(color, power);
    light.position.set(x, y, z);
    scene.add(light);
  }
  lamp('#ffe3ba', 4.5, -4, 7, 5);
  lamp('#75eaff', 2.1, 2, 3, -5);
  const taskLight = new T.PointLight('#ffac52', 17, 6.7, 1.9);
  taskLight.position.set(-.9, 3.1, .6);
  scene.add(taskLight);

  const geometries = new Set();
  const materials = new Set();
  function geometry(g) {
    geometries.add(g);
    return g;
  }
  function material(color, metalness = 0.08, roughness = 0.65) {
    const m = new T.MeshStandardMaterial({color, metalness, roughness});
    materials.add(m);
    return m;
  }
  function lightMaterial(color, opacity = 1) {
    const m = new T.MeshBasicMaterial({color, transparent: opacity < 1, opacity});
    materials.add(m);
    return m;
  }
  const ink = material('#1c2832', .45);
  const steel = material('#759aa4', .62, .42);
  const teal = material('#167978', .40, .38);
  const amber = material('#f4a541', .3, .38);
  const brass = material('#b1723a', .5, .35);
  const black = material('#182029', .02, .86);
  const rubber = material('#26353a', .02, .94);
  const face = material('#ebdec4');
  const skin = material('#b2b5bd');
  const sleeve = material('#24616a');
  const visor = material('#ffb557', .35, .3);
  const light = lightMaterial('#8affb4');
  const danger = lightMaterial('#ffa64c');
  const cyan = lightMaterial('#40cde6', .54);
  const haze = lightMaterial('#253643', .47);
  const ground = material('#252f3a', .35, .60);
  const wall = material('#202e38', .26);
  const panel = material('#293e47', .32);
  const glass = lightMaterial('#2b616d');
  const workLight = lightMaterial('#ffe39d');
  const cube = geometry(new T.BoxGeometry());
  function mesh(parent, shape, surface, x, y, z) {
    const object = new T.Mesh(shape, surface);
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  function box(parent, x, y, z, sx, sy, sz, surface) {
    const object = mesh(parent, cube, surface, x, y, z);
    object.scale.set(sx, sy, sz);
    return object;
  }
  function group(parent, x, y, z) {
    const object = new T.Group();
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  const shaftGeom = geometry(new T.CylinderGeometry(1, 1, 1, 36));
  function shaft(parent, x, y, z, radius, length, surface) {
    const object = mesh(parent, shaftGeom, surface, x, y, z);
    object.rotation.z = Math.PI / 2;
    object.scale.set(radius, length, radius);
    return object;
  }
  box(scene, 0, -.19, 0, 27, .3, 24, ground);
  box(scene, 0, 3.5, -4.8, 23, 7, .32, wall);
  for (let i = -3; i <= 3; i++) {
    const position = i * 2.8;
    box(scene, position, 3.4, -4.55, .17, 7, .21, steel);
    box(scene, position + .93, 4.7, -4.53, 1.67, 1.71, .105, ink);
    box(scene, position + .93, 4.7, -4.46, 1.51, 1.53, .07, glass);
    box(scene, position + .93, 4.98, -4.4, 1.5, .07, .07, steel);
    box(scene, position + .93, 1.27, -4.51, 1.88, 1.88, .13, panel);
    box(scene, position + .92, .03, .5, .028, .017, 11.3, ink);
  }
  for (let i = 0; i < 10; i++) {
    box(scene, (i - 4.5) * .55, .015, 2.36, .32, .016, .085, amber);
  }
  for (const x of [-3.9,0,3.9]) {
    box(scene, x, 3.14, -4.37, .27, .48, .24, ink);
    box(scene, x, 2.18, -4.36, .98, .21, .31, ink);
    box(scene, x, 2.14, -4.16, .76, .08, .1, workLight);
  }
  shaft(scene, 0, 3.15, -4.26, .11, 20, brass);

  const contactCanvas = document.createElement('canvas');
  contactCanvas.width = contactCanvas.height = 64;
  const inkCanvas = contactCanvas.getContext('2d');
  const gradient = inkCanvas.createRadialGradient(32,32,10,32,32,32);
  gradient.addColorStop(0,'rgba(2,8,12,.81)');
  gradient.addColorStop(.62,'rgba(2,8,12,.55)');
  gradient.addColorStop(1,'rgba(2,8,12,0)');
  inkCanvas.fillStyle = gradient;
  inkCanvas.fillRect(0,0,64,64);
  const contactTexture = new T.CanvasTexture(contactCanvas);
  const contactMaterial = new T.MeshBasicMaterial({map:contactTexture,transparent:true,depthWrite:false});
  materials.add(contactMaterial);
  const floorPlane = geometry(new T.PlaneGeometry());
  const contact = mesh(scene,floorPlane,contactMaterial,.03,-.021,.1);
  contact.rotation.x = -Math.PI/2;
  contact.scale.set(7.0,4.65,1);
  const rabbitShadow = mesh(scene,floorPlane,contactMaterial,2.65,.006,.77);
  rabbitShadow.rotation.x = -Math.PI/2;
  rabbitShadow.scale.set(1.55,1.31,1);
  box(scene, 0, .16, 0, 5.15, .4, 3.18, ink);
  const base = box(scene, 0, .43, 0, 4.95, .19, 3.04, teal);
  box(scene, 0, .56, 1.38, 4.86, .07, .12, steel);
  box(scene, 0, .52, -1.3, 4.9, .17, .12, brass);
  const trackMarks = new T.InstancedMesh(cube, amber, 14);
  scene.add(trackMarks);
  const decal = new T.Object3D();
  for (let i = 0; i < trackMarks.count; i++) {
    decal.position.set((i-6.5)*.322,.305,1.596);
    decal.rotation.z = -.43;
    decal.scale.set(.073,.19,.015);
    decal.updateMatrix();
    trackMarks.setMatrixAt(i,decal.matrix);
  }
  trackMarks.instanceMatrix.needsUpdate = true;
  const rollers = [];
  for (const z of [-.72, .69]) {
    const cylinder = group(scene, -.2, .74, z);
    shaft(cylinder, 0, 0, 0, .34, 2.35, steel);
    for (const x of [-.93,-.69,-.45,-.21,.03,.27,.51,.75,.99]) {
      shaft(cylinder, x, 0, 0, .358, .045, ink);
    }
    box(cylinder, 0, .352, 0, 2.18, .025, .065, amber);
    rollers.push(cylinder);
  }
  const tyre = group(scene, -.22, 1.55, .03);
  const rubberRing = geometry(new T.TorusGeometry(.62, .235, 14, 50));
  const rim = mesh(tyre, rubberRing, rubber, 0, 0, 0);
  rim.rotation.y = Math.PI / 2;
  shaft(tyre, 0, 0, 0, .435, .46, ink);
  shaft(tyre, .24, 0, 0, .365, .09, brass);
  shaft(tyre, .3, 0, 0, .22, .07, steel);
  shaft(tyre, .345, 0, 0, .101, .067, amber);
  const rimBolts = new T.InstancedMesh(cube, amber, 5);
  for (let i = 0; i < rimBolts.count; i++) {
    const angle = i * Math.PI * 2 / rimBolts.count;
    decal.position.set(.356,Math.cos(angle)*.274,Math.sin(angle)*.274);
    decal.rotation.set(angle,0,0);
    decal.scale.set(.062,.075,.083);
    decal.updateMatrix();
    rimBolts.setMatrixAt(i,decal.matrix);
  }
  rimBolts.instanceMatrix.needsUpdate = true;
  tyre.add(rimBolts);
  const tread = new T.InstancedMesh(cube, black, 42);
  const transform = new T.Object3D();
  for (let i = 0; i < 42; i++) {
    const angle = Math.floor(i / 3) * Math.PI / 7;
    const lane = i % 3 - 1;
    transform.position.set(lane * .14, Math.cos(angle + lane * .085) * .823, Math.sin(angle + lane * .085) * .823);
    transform.rotation.set(angle, 0, lane * .27);
    transform.scale.set(.132, .054, .19);
    transform.updateMatrix();
    tread.setMatrixAt(i, transform.matrix);
  }
  tyre.add(tread);
  const clampArm = group(scene, 1.37, .53, -.62);
  box(clampArm, 0, .62, 0, .29, 1.2, .29, ink);
  box(clampArm, -.29, 1.12, 0, .83, .18, .3, steel);
  box(clampArm, -.65, .95, .04, .27, .36, .37, amber);

  const fan = group(scene, -1.78, 1.84, -.23);
  shaft(fan, -.1, 0, 0, .37, .31, ink);
  shaft(fan, .04, 0, 0, .31, .08, teal);
  const blades = group(fan, .14, 0, 0);
  for (let i = 0; i < 3; i++) {
    const blade = group(blades, 0, 0, 0);
    blade.rotation.x = i * Math.PI * 2 / 3;
    box(blade, 0, .143, .03, .032, .247, .085, steel);
  }
  shaft(blades, .05, 0, 0, .085, .09, brass);
  box(scene, -1.88, 1.06, -.34, .19, 1.03, .2, steel);
  const wind = new T.InstancedMesh(cube, cyan, 18);
  scene.add(wind);
  const spark = new T.InstancedMesh(cube, danger, 10);
  scene.add(spark);

  const screenStand = group(scene, 1.79, .6, -1.48);
  box(screenStand, 0, .98, 0, .13, 1.98, .17, steel);
  box(screenStand, 0, 1.9, 0, 1.48, .79, .21, ink);
  box(screenStand, 0, 1.9, .116, 1.34, .65, .028, teal);
  const lamps = [];
  for (let i = 0; i < 7; i++) {
    lamps.push(box(screenStand, (i - 3) * .16, 1.9, .15, .092, .12 + i * .034, .028, haze));
  }
  const dialNeedles = [];
  const dialFace = geometry(new T.CylinderGeometry(1, 1, 1, 32));
  for (const x of [-1.38, 0, 1.38]) {
    const dial = group(scene, x, 2.62, -4.22);
    const rim = mesh(dial, dialFace, brass, 0, 0, 0);
    rim.rotation.x = Math.PI / 2; rim.scale.set(.36, .11, .36);
    const faceplate = mesh(dial, dialFace, ink, 0, 0, .068);
    faceplate.rotation.x = Math.PI / 2; faceplate.scale.set(.29, .045, .29);
    for (let tick = 0; tick < 7; tick++) {
      const angle = -.9 + tick * .3;
      const mark = box(dial, Math.sin(angle) * .23, Math.cos(angle) * .23, .102, .028, .064, .018, workLight);
      mark.rotation.z = -angle;
    }
    const needle = group(dial, 0, 0, .119);
    box(needle, 0, .095, 0, .035, .22, .026, danger);
    dialNeedles.push(needle);
  }
  const wetSurface = box(scene, -.09, .53, .12, 2.32, .015, 2.15, cyan);
  const roughSurface = group(scene, -.15, .524, -.06);
  for (let i = 0; i < 9; i++) box(roughSurface, 0, .017, (i - 4) * .24, 2.51, .041, .04, brass);
  const fanShield = box(scene, -1.23, 1.64, .14, .07, .83, 1.55, haze);

  const tech = group(scene, 2.58, .045, .69);
  tech.rotation.y = .32;
  const ankle = [box(tech, -.21, .17, .12, .35, .37, .46, ink), box(tech, .21, .17, .12, .35, .37, .46, ink)];
  box(tech, 0, .66, 0, .75, .82, .58, sleeve);
  box(tech, 0, .54, .3, .74, .147, .044, brass);
  box(tech, .05, .81, -.3, .42, .43, .21, teal);
  box(tech, 0, .87, .307, .29, .25, .05, amber);
  const arm = group(tech, -.46, .95, 0);
  box(arm, 0, -.18, .02, .28, .54, .35, sleeve);
  box(arm, 0, -.44, .04, .29, .22, .34, skin);
  box(tech, .46, .73, .05, .26, .6, .36, sleeve);
  box(tech, .46, .41, .07, .28, .21, .36, skin);
  const head = group(tech, 0, 1.41, .043);
  box(head, 0, 0, 0, .89, .7, .71, skin);
  box(head, 0, -.15, .368, .49, .3, .25, face);
  box(head, 0, -.081, .504, .16, .105, .041, ink);
  box(head, 0, -.215, .502, .184, .062, .033, ink);
  box(head, -.052, -.2, .523, .065, .054, .025, face);
  box(head, .052, -.2, .523, .065, .054, .025, face);
  box(head, 0, .105, .367, .866, .258, .07, amber);
  for (const x of [-.219,.219]) {
    box(head, x, .107, .41, .307, .192, .035, visor);
    box(head, x + .032, .108, .435, .066, .095, .019, ink);
    box(head, x - .022, .154, .446, .036, .043, .014, face);
  }
  for (const side of [-1, 1]) {
    const ear = group(head, side * .275, .38, -.05);
    ear.rotation.z = side * -.115;
    box(ear, 0, .342, 0, .26, .73, .25, skin);
    box(ear, 0, .36, .133, .202, .55, .032, teal);
    box(ear, 0, .755, 0, .237, .155, .246, amber);
  }
  const lever = group(scene, 1.82, .85, 1.55);
  box(lever, 0, .175, 0, .095, .41, .094, steel);
  box(lever, 0, .399, 0, .31, .138, .178, amber);

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const aspect = width / height;
    const displayRatio = host.getBoundingClientRect().width / width;
    renderer.setPixelRatio(Math.min(1.75, (devicePixelRatio || 1) * Math.max(1,displayRatio)));
    const view = Math.max(3.85, 4.15 / aspect);
    camera.left = -view * aspect;
    camera.right = view * aspect;
    camera.top = view;
    camera.bottom = -view;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  function draw(run, fitted) {
    const phase = band(run) ?? band(run, run.stage.route.length - 1, 0);
    const reduced = reducedMotion.matches;
    const fanning = run.fan && run.air > .035 && !run.outcome;
    base.material = fitted ? brass : teal;
    tyre.rotation.x = run.spin;
    rollers.forEach(roller => { roller.rotation.x = -run.spin * 1.8; });
    tyre.position.z = run.sliding && !reduced ? Math.sin(run.spin * 17) * .025 : .03;
    rubber.color.set(run.heat > 76 ? '#593338' : '#26353a');
    rubber.emissive.set(run.sliding ? '#5d2514' : '#1e0905');
    rubber.emissiveIntensity = Math.max(0, (run.heat-47)/40);
    taskLight.intensity = run.sliding ? 24 : 17;
    [run.load / 100, run.heat / 100, run.air / run.kit.capacity].forEach((value,i) => {
      dialNeedles[i].rotation.z = .9 - Math.max(0, Math.min(1, value)) * 1.8;
    });
    blades.rotation.x = -run.fanSpin;
    lever.rotation.x = 0.55 - run.load * .014;
    arm.rotation.x = -.88 + run.load * .0047;
    arm.rotation.z = -.28;
    head.rotation.z = run.sliding ? .12 : -.035;
    ankle[0].rotation.x = run.sliding && !reduced ? -.07 : 0;
    fanShield.visible = phase?.code === 'E';
    wetSurface.visible = Boolean(phase?.water >= 20 || run.mist);
    roughSurface.visible = phase?.code === 'R';
    const phaseIndex = Math.min(run.section, run.samples.length - 1);
    const meters = run.tutorial ? run.lessonProgress / .38 : run.samples[phaseIndex] / (phase.duration * run.stage.required);
    lamps.forEach((meter,i) => {
      meter.material = run.sliding ? danger : meters * lamps.length >= i + 1 ? light : haze;
    });
    wind.visible = (fanning || run.mist > 0) && !reduced;
    spark.visible = run.sliding && !reduced;
    for (const [instances, active, isWind] of [[wind, wind.visible, true], [spark, spark.visible, false]]) {
      if (!active) continue;
      for (let i = 0; i < instances.count; i++) {
        const u = (i * .17 + run.spin * .12) % 1;
        transform.position.set(isWind ? -1.5 + 1.9 * u : -.23 + u * .74,
          isWind ? 1.55 + (i % 5) * .1 : .94 + .83 * u,
          isWind ? -.42 + (i % 4) * .21 : .74 + (i % 3) * u * .17);
        transform.rotation.set(0, 0, isWind ? -.08 : .83);
        transform.scale.set(isWind ? .13 : .06, .026, .026);
        transform.updateMatrix();
        instances.setMatrixAt(i, transform.matrix);
      }
      instances.instanceMatrix.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }
  return {
    canvas: renderer.domElement, resize, draw,
    dispose() {
      for (const item of materials) item.dispose();
      for (const item of geometries) item.dispose();
      spark.dispose();
      wind.dispose();
      tread.dispose();
      trackMarks.dispose();
      rimBolts.dispose();
      contactTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
