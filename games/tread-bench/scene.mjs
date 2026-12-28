import { enamelBoss, packJoint } from '../../src/creature-models/workshop-trim.mjs?v=98b7033acd6e&wp-media=c3c574aa5cc5a669';
import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import {band} from './model.mjs?wp-media=c6348df026a5ee7c';

export function createBench(host, reducedMotion) {
  const renderer = new T.WebGLRenderer({antialias: true, powerPreference: 'low-power'});
  renderer.setPixelRatio(Math.min(1.75, devicePixelRatio || 1));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.44;
  host.append(renderer.domElement);
  const scene = new T.Scene();
  scene.background = new T.Color('#142933');
  scene.fog = new T.FogExp2('#142933', 0.029);
  const camera = new T.OrthographicCamera();
  camera.position.set(7, 6.3, 10.3);
  camera.lookAt(0, 1.35, 0.05);

  const fill = new T.HemisphereLight('#d9f7ff', '#465271', 1.64);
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
  const steel = material('#90aebd', .52, .4);
  const teal = material('#167978', .40, .38);
  const amber = material('#f4a541', .3, .38);
  const brass = material('#b1723a', .5, .35);
  const black = material('#182029', .02, .86);
  const rubber = material('#3a4251', .02, .94);
  const face = material('#ebdec4');
  const skin = material('#d8d4cd');
  const sleeve = material('#11687a');
  const visor = material('#ffb557', .35, .3);
  const light = lightMaterial('#8affb4');
  const danger = lightMaterial('#ffa64c');
  const cyan = lightMaterial('#40cde6', .54);
  const haze = lightMaterial('#253643', .47);
  const ground = material('#374964', .25, .55);
  const wall = material('#202e38', .26);
  const panel = material('#293e47', .32);
  const glass = lightMaterial('#367e92');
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
  // Bake stationary details into one batch per geometry and finish. Parts
  // that move or change material keep their own pivots and draw calls.
  const batches = [];
  function batch(parts) {
    batches.push(...packJoint(T, parts));
  }

  const bay = group(scene, 0, 0, 0);
  const cobalt = material('#316baf', .29, .41);
  const enamel = material('#087c90', .19, .35);
  const pale = material('#b3c8c6', .37, .47);
  const seam = material('#102333', .23);
  const skylight = lightMaterial('#65b9ca');
  const pipe = material('#338486', .46, .38);
  const stripe = material('#de9347', .25, .56);
  const led = lightMaterial('#8ef5ee');
  const rose = material('#d67c70');
  const dialBack = material('#304e61', .28);
  box(bay, 0, -.19, 0, 32, .3, 31, ground);
  box(bay, 0, 4.3, -4.8, 28, 8.7, .32, wall);

  // Clerestory, trusses and service cabinets above and behind the rig.
  for (let i = -4; i <= 2; i++) {
    const x = 3.2 * i;
    box(bay, x, 4.95, -4.55, 2.93, 3.5, .16, ink);
    box(bay, x, 5.04, -4.45, 2.68, 3.16, .09, glass);
    box(bay, x, 5.79, -4.39, 2.65, 1.5, .045, skylight);
    for (const dx of [-.46,.46]) box(bay, x + dx, 5.04, -4.35, .08, 3.18, .11, panel);
    for (const y of [4.19, 5, 5.84]) box(bay, x, y, -4.34, 2.79, .09, .11, panel);
    const sill = i === 0 || i === 1 ? 3.26 : 0;
    box(bay, x - 1.59, (7 + sill) / 2, -4.41, .22, 7 - sill, .4, steel);
    box(bay, x - 1.59, (7 + sill) / 2, -4.15, .32, 7 - sill, .13, panel);
    box(bay, x - 1.59, .845, -4.01, .45, 1.69, .28, ink);
    box(bay, x, .81, -4.09, 2.5, 1.64, .92, dialBack);
    box(bay, x, 1.66, -4.05, 2.64, .12, 1.06, steel);
    for (let n = 0; n < 4; n++) {
      box(bay, x, .35 + n * .35, -3.59, 2.3, .31, .08, panel);
      box(bay, x, .41 + n * .35, -3.52, .99, .057, .06, steel);
    }
    if (i === 0) continue;
    box(bay, x, 2.64, -4.42, 2.5, 1.42, .18, panel);
    box(bay, x, 3.24, -4.06, 1.84, .16, .59, ink);
    box(bay, x, 3.15, -3.87, 1.52, .12, .19, workLight);
    for (let j = -2; j <= 2; j++) {
      const px = x + j * .36;
      box(bay, px, 2.52, -4.27, .09, .6 - j * .07, .11, steel);
      box(bay, px, 2.81, -4.25, .19, .15, .12, pale);
      box(bay, px, 2.23 + j * .035, -4.26, .14, .24, .14, j % 2 ? brass : pipe);
    }
  }
  shaft(bay, 0, 3.54, -4, .082, 24, brass);
  box(bay, 0, 2.62, -4.46, 4.26, 1.14, .22, ink);
  box(bay, 0, 2.62, -4.34, 4.11, 1, .055, dialBack);
  for (const x of [-1.38, 0, 1.38]) {
    box(bay, x, 1.968, -4.237, .1, .6, .095, brass);
    box(bay, x, 2.62, -4.3, .89, .89, .1, seam);
  }

  // Two recessed maintenance pits, grating and a piped manifold frame
  // the floor even on tall screens, where the foreground is fully visible.
  for (let i = -5; i <= 5; i++) {
    box(bay, i * 2, -.033, 2, .026, .01, 13, seam);
    box(bay, 0, -.031, i * 2, 24, .01, .033, seam);
  }
  for (const side of [-1,1]) {
    const x = side * 4.78;
    box(bay, x, .006, 1.35, 1, .085, 8.4, ink);
    for (let i = 0; i < 32; i++) box(bay, x, .052, -2.6 + i * .25, .88, .048, .128, panel);
    box(bay, x - side * .62, -.012, 1.35, .086, .036, 8.4, stripe);
    box(bay, x + side * .58, -.01, 1.35, .09, .04, 8.4, steel);
    for (let i = 0; i < 3; i++) {
      const post = x + side * .88;
      const z = .18 + i * 2.58;
      box(bay, post, .62, z, .14, 1.29, .15, stripe);
      box(bay, post, .13, z, .38, .3, .36, panel);
    }
    for (const y of [.63,1.22]) box(bay, x + side * .88, y, 2.77, .13, .13, 5.36, stripe);
  }
  for (const z of [2.65, 4.62]) {
    box(bay, 0, .01, z, 8.1, .07, .15, stripe);
    box(bay, 0, .025, z + .14, 8.1, .085, .05, panel);
  }
  box(bay, 0, .035, 3.63, 8.28, .14, 1.4, seam);
  for (let i = 0; i < 3; i++) shaft(bay, 0, .16, 3.19 + i * .43, .122, 8.2, i === 1 ? brass : pipe);
  for (const x of [-3.64,-1.85,0,1.85,3.64]) {
    box(bay, x, .24, 3.62, .32, .29, 1.52, panel);
    for (const z of [3.05,4.2]) box(bay, x, .4, z, .14, .054, .13, steel);
  }
  for (const x of [-3.85,3.85]) {
    box(bay, x, .08, -.93, 1.09, .23, 2.39, ink);
    for (let i = 0; i < 3; i++) {
      const y = .4 + i * .43;
      shaft(bay, x, y, -1.03, .2, .84, pipe);
      shaft(bay, x + .43, y, -1.03, .165, .065, brass);
    }
  }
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
  contact.scale.set(9.6,6.75,1);
  const rabbitShadow = mesh(scene,floorPlane,contactMaterial,3.49,.117,1.23);
  rabbitShadow.rotation.x = -Math.PI/2;
  rabbitShadow.scale.set(1.98,1.69,1);
  // Powder-coated plinth, service doors and the recessed sampling strip.
  box(bay, -.45, .16, 0, 6.52, .38, 3.85, ink);
  box(bay, -.45, .36, 0, 6.37, .34, 3.69, steel);
  const base = box(scene, -.45, .54, 0, 6.36, .18, 3.68, teal);
  box(bay, -.44, .63, 0, 4.1, .05, 2.88, seam);
  box(bay, -.44, .56, 1.84, 6.32, .078, .082, pale);
  box(bay, -.45, .32, 1.9, 6.26, .34, .16, ink);
  for (const side of [-1,1]) {
    for (let i = 0; i < 5; i++) {
      box(bay, -.45 + side * (1.32 + i * .34), .31, 1.997, .16, .26, .04, amber).rotation.z = -.41;
    }
    const x = -.46 + side * 1.61;
    for (const z of [-.91, .91]) {
      box(bay, x, .81, z, .35, .49, .88, steel);
      box(bay, x, 1.11, z, .34, .17, .65, pale);
      shaft(bay, x, .96, z, .265, .46, ink);
      shaft(bay, x + .25, .96, z, .19, .12, brass);
      shaft(bay, x + .327, .96, z, .075, .044, steel);
    }
    box(bay, -.45 + side * 2.88, .32, 1.98, .38, .43, .16, steel);
    box(bay, -.45 + side * 2.88, .33, 2.08, .16, .16, .08, brass);
  }
  const lamps = [];
  for (let i = 0; i < 7; i++) {
    lamps.push(box(scene, -.45 + (i - 3) * .278, .31, 2.01, .22, .181, .035, haze));
  }
  const rollers = [];
  for (const z of [-.91,.91]) {
    const cylinder = group(scene, -.46, .96, z);
    shaft(cylinder, 0, 0, 0, .41, 2.91, cobalt);
    for (let i = -7; i <= 7; i++) {
      shaft(cylinder, i * .175, 0, 0, .421, .027, i === 0 ? brass : ink);
    }
    for (const x of [-1.37,1.37]) shaft(cylinder, x, 0, 0, .42, .14, brass);
    box(cylinder, 0, .416, 0, 2.57, .022, .06, pale);
    batch(cylinder);
    rollers.push(cylinder);
  }

  // The rolling radius and axle height place the tread on both drums.
  const radius = 1.34;
  const axleY = .96 + Math.sqrt((radius + .42) ** 2 - .91 ** 2);
  const tyre = group(scene, -.46, axleY, 0);
  const rubberRing = geometry(new T.TorusGeometry(.985, .32, 16, 56));
  const rim = mesh(tyre, rubberRing, rubber, 0, 0, 0);
  rim.rotation.y = Math.PI / 2;
  rim.scale.z = 1.55;
  shaft(tyre, 0, 0, 0, 1.24, .76, black);
  shaft(tyre, .39, 0, 0, .81, .16, ink);
  shaft(tyre, .476, 0, 0, .707, .096, brass);
  shaft(tyre, .537, 0, 0, .58, .058, ink);
  shaft(tyre, .585, 0, 0, .296, .12, steel);
  shaft(tyre, .68, 0, 0, .19, .121, amber);
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3;
    const spoke = box(tyre, .57, .39 * Math.cos(angle), .39 * Math.sin(angle), .084, .43, .13, brass);
    spoke.rotation.x = angle;
    shaft(tyre, .64, .43 * Math.cos(angle), .43 * Math.sin(angle), .071, .086, amber);
  }
  // Lock plates rotate with the wheel, between the existing spokes.
  for (let i=0; i<6; i++) {
    const angle=(i+.5)*Math.PI/3;
    box(tyre,.568,.634*Math.cos(angle),.634*Math.sin(angle),.078,.097,.171,steel).rotation.x=angle;
    box(tyre,.63,.26*Math.cos(angle),.26*Math.sin(angle),.073,.108,.083,brass).rotation.x=angle;
  }
  const tread = new T.InstancedMesh(cube, rubber, 44);
  const transform = new T.Object3D();
  for (let i = 0; i < tread.count; i++) {
    const angle = Math.floor(i / 2) * Math.PI / 11;
    const lane = i % 2 ? 1 : -1;
    transform.position.set(lane * .219, Math.cos(angle) * 1.276, Math.sin(angle) * 1.276);
    transform.rotation.set(angle, lane * .31, 0, 'XYZ');
    transform.scale.set(.454, .126, .244);
    transform.updateMatrix();
    tread.setMatrixAt(i, transform.matrix);
  }
  tyre.add(tread);
  batch(tyre);

  // Axle support stays behind the wheel so the brass hub remains exposed.
  box(bay, -1.43, 1.51, -.2, .31, 1.78, .4, steel);
  box(bay, -1.43, 2.3, -.2, .49, .58, .49, ink);
  shaft(bay, -1.11, axleY, 0, .182, .81, brass);
  const fan = group(scene, -2.88, 2.05, .05);
  box(bay, -3.03, 1.18, .05, .29, 1.23, .39, steel);
  box(bay, -3.03, .76, .05, .66, .25, .94, ink);
  box(fan, -.16, 0, 0, .47, 1.58, 1.58, enamel);
  shaft(fan, .09, 0, 0, .735, .15, ink);
  shaft(fan, .165, 0, 0, .643, .055, teal);
  for (const y of [-.672,.672]) {
    for (const z of [-.672,.672]) shaft(fan, .09, y, z, .068, .11, amber);
  }
  const blades = group(fan, .23, 0, 0);
  for (let i = 0; i < 5; i++) {
    const angle = i * 2 * Math.PI / 5;
    box(blades, 0, .33 * Math.cos(angle), .33 * Math.sin(angle), .06, .46, .15, pale).rotation.x = angle + .36;
  }
  shaft(blades, .065, 0, 0, .172, .14, brass);
  batch(fan);
  batch(blades);
  const fanRing = mesh(fan, geometry(new T.TorusGeometry(.677, .038, 8, 40)), steel, .237, 0, 0);
  fanRing.rotation.y = Math.PI / 2;
  const wind = new T.InstancedMesh(cube, cyan, 18);
  scene.add(wind);
  const spark = new T.InstancedMesh(cube, danger, 10);
  scene.add(spark);

  const dial = group(scene, 0, 2.62, -4.22);
  const dialNeedles = [];
  const dialFace = geometry(new T.CylinderGeometry(1, 1, 1, 32));
  for (const x of [-1.38, 0, 1.38]) {
    const rim = mesh(dial, dialFace, brass, x, 0, 0);
    rim.rotation.x = Math.PI / 2; rim.scale.set(.36, .11, .36);
    const faceplate = mesh(dial, dialFace, ink, x, 0, .068);
    faceplate.rotation.x = Math.PI / 2; faceplate.scale.set(.29, .045, .29);
    for (let tick = 0; tick < 7; tick++) {
      const angle = -.9 + tick * .3;
      const mark = box(dial, x + Math.sin(angle) * .23, Math.cos(angle) * .23, .102, .028, .064, .018, workLight);
      mark.rotation.z = -angle;
    }
    const needle = group(dial, x, 0, .119);
    box(needle, 0, .095, 0, .035, .22, .026, danger);
    dialNeedles.push(needle);
  }
  batch(dial);
  const wetSurface = box(scene, -.46, .667, 0, 3.92, .017, 2.84, cyan);
  const roughSurface = group(scene, -.46, .675, 0);
  for (let i = 0; i < 9; i++) box(roughSurface, 0, 0, (i - 4) * .34, 3.92, .041, .08, brass);
  batch(roughSurface);
  const fanShield = box(scene, -2.18, 2.04, 0, .07, 1.45, 1.82, haze);
  // Mist comes from the brass nozzle on the opposite side of the rig.
  box(bay, 1.65, 1.53, -1.34, .33, 1.82, .39, ink);
  box(bay, 1.65, 1.55, -1.13, .151, 1.39, .063, pipe);
  box(bay, 1.65, 2.47, -1.34, .497, .41, .517, steel);
  shaft(bay, 1.123, 2.47, -1.34, .121, .741, pipe);
  shaft(bay, .78, 2.47, -1.34, .173, .253, brass);
  const nozzle = box(scene, 1.65, 2.47, -1.067, .229, .163, .044, steel);
  const spray = new T.InstancedMesh(cube, cyan, 12);
  scene.add(spray);

  // A grounded, wide stance on the operator's separate footplate. The
  // belt, wrench and two-tone ears carry the same cues as the cover.
  box(bay, 3.49, .025, 1.23, 1.84, .13, 1.89, panel);
  for (let i = 0; i < 9; i++) box(bay, 3.49, .09, .53 + i * .179, 1.75, .04, .08, steel);
  const tech = group(scene, 3.49, .112, 1.23);
  tech.scale.setScalar(1.26);
  const uniform = group(tech, 0, 0, 0);
  for (const side of [-1,1]) {
    const x = .275 * side;
    const z = -.079 * side;
    box(uniform, x, .118, z + .06, .392, .232, .526, ink);
    box(uniform, x, .041, z + .067, .407, .082, .55, black);
    box(uniform, x, .242, z, .32, .114, .375, amber);
    box(uniform, x * .87, .363, z, .361, .295, .396, sleeve).rotation.z = side * .21;
  }
  box(uniform, 0, .743, 0, .742, .595, .556, sleeve);
  box(uniform, 0, .565, 0, .798, .146, .601, ink);
  box(uniform, .021, .562, .309, .193, .122, .057, amber);
  box(uniform, .405, .567, .119, .226, .286, .341, brass);
  box(uniform, .484, .748, .268, .078, .27, .105, steel).rotation.z = -.24;
  box(uniform, .51, .847, .268, .16, .102, .097, pale);
  box(uniform, 0, .874, .288, .067, .406, .036, ink);
  box(uniform, -.228, .899, .291, .146, .06, .036, amber);
  box(uniform, 0, 1.032, .016, .65, .127, .535, enamel);
  box(uniform, .02, .756, -.321, .487, .488, .18, teal);
  box(uniform, .2, .474, -.35, .29, .249, .274, face);
  enamelBoss((surface,x,y,z,w,h,d,a) => {
    box(uniform, .223+x, .881+y, .293+z*.17, w*.17,h*.17,d*.17,surface).rotation.z=a;
  }, amber, ink, face);
  for (const side of [-1,1]) {
    box(uniform, side*.29, .941, .284, .071,.158,.049,ink).rotation.z=side*.22;
    box(uniform, side*.275, .139, .316-side*.079, .345,.082,.056,steel);
  }
  const freeArm = group(tech, .489, .957, -.025);
  box(freeArm, 0, -.146, 0, .27, .427, .353, sleeve);
  box(freeArm, 0, -.294, 0, .29, .102, .364, enamel);
  box(freeArm, 0, -.456, .032, .268, .227, .304, face);
  box(freeArm, 0, -.031, .178, .224, .077, .021, amber);
  for (const x of [-.052,.052]) box(freeArm,x,-.477,.191,.019,.129,.017,sleeve);
  batch(freeArm);
  const head = group(tech, 0, 1.432, .025);
  box(head, 0, 0, 0, .966, .733, .718, skin);
  box(head, 0, -.158, .369, .611, .321, .224, face);
  box(head, 0, -.201, .488, .224, .114, .032, ink);
  box(head, 0, -.087, .509, .156, .099, .052, rose);
  for (const side of [-1,1]) {
    box(head, side*.389, -.151, .383, .159,.152,.088,face);
    box(head, side*.394, -.121, .431, .116,.054,.027,rose);
    box(head, side*.312, .258, .443, .164,.044,.034,face);
    box(head, side*.456, .115, .39, .054,.182,.117,ink);
    const x = side * .22;
    box(head, side * .045, -.181, .511, .072, .059, .034, face);
    box(head, side * .49, .088, -.028, .068, .18, .657, ink);
    box(head, side * .505, .09, .213, .078, .136, .15, brass);
    box(head, x, .115, .386, .431, .316, .093, amber);
    box(head, x, .115, .438, .334, .234, .038, visor);
    box(head, x - .021, .106, .468, .089, .131, .021, ink);
    box(head, x - .042, .146, .481, .033, .043, .014, face);
    box(head, x - .018, .197, .471, .194, .034, .021, ink).rotation.z = side * .23;
  }
  const ears = [];
  for (const side of [-1,1]) {
    const ear = group(head, side * .236, .343, -.06);
    box(ear, 0, .323, 0, .278, .733, .231, enamel);
    box(ear, 0, .321, .109, .163, .538, .052, face);
    box(ear, 0, .71, 0, .281, .144, .236, amber);
    box(ear, 0, .343, .14, .089,.412,.031,rose);
    box(ear, 0, .807, 0, .205,.063,.188,enamel);
    batch(ear);
    ears.push(ear);
  }
  batch(head);
  const lever = group(tech, -.68, .526, .714);
  box(uniform, -.68, .248, .714, .474, .494, .596, ink);
  box(uniform, -.68, .148, .714, .563, .085, .68, steel);
  shaft(uniform, -.68, .488, .714, .179, .416, brass);
  box(lever, 0, .239, 0, .112, .485, .109, amber);
  box(lever, 0, .478, 0, .483, .161, .174, brass);
  box(lever, 0, .485, .018, .272, .224, .261, face);
  box(lever, .126, .47, .084, .099, .151, .125, skin);
  for (const side of [-1,1]) box(lever, side*.226,.478,0,.062,.184,.193,amber);
  batch(lever);
  const shoulder = new T.Vector3(-.437, .917, .073);
  const grip = new T.Vector3();
  const elbow = new T.Vector3();
  const forearm = box(tech, 0, 0, 0, .237, .26, 1, enamel);
  const upperArm = box(tech, 0, 0, 0, .284, .296, 1, sleeve);
  function sleeveBetween(segment, start, end) {
    segment.position.lerpVectors(start, end, .5);
    segment.scale.z = start.distanceTo(end) + .066;
    // Both points are local to the technician. The +Z axis points at the glove.
    segment.lookAt(tech.localToWorld(gripTarget.copy(end)));
  }
  const gripTarget = new T.Vector3();
  batch(uniform);
  batch(bay);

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
    const fanning = run.stage.id >= 6 && run.fan && run.air > .03 && !run.outcome;
    base.material = fitted ? brass : teal;
    tyre.rotation.x = run.spin;
    rollers.forEach(roller => { roller.rotation.x = -run.spin * radius / .42; });
    tyre.position.z = run.sliding && !reduced ? Math.sin(run.spin * 2) * .027 : 0;
    rubber.color.set(run.heat > 76 ? '#593338' : '#3a4251');
    rubber.emissive.set(run.sliding ? '#5d2514' : '#1e0905');
    rubber.emissiveIntensity = Math.max(0, (run.heat-47)/40);
    taskLight.intensity = run.sliding ? 24 : 17;
    [run.load / 100, run.heat / 100, run.air / run.kit.capacity].forEach((value,i) => {
      dialNeedles[i].rotation.z = .9 - Math.max(0, Math.min(1, value)) * 1.8;
    });
    blades.rotation.x = -run.fanSpin;
    const load = run.load / 100;
    const reaction = reduced ? 0 : Math.min(1, run.effect * 2);
    const lean = reduced ? 0 : Math.sin(run.spin * .51) * .017;
    lever.rotation.x = .5 - load * 1.08;
    grip.set(0, .485, .018).applyQuaternion(lever.quaternion).add(lever.position);
    elbow.lerpVectors(shoulder, grip, .51);
    elbow.x -= .106;
    elbow.y -= .162 + load * .078;
    sleeveBetween(upperArm, shoulder, elbow);
    sleeveBetween(forearm, elbow, grip);
    freeArm.rotation.x = -.6 + load * .29 - reaction * .34;
    freeArm.rotation.z = .196 + lean;
    head.rotation.set(-.085 + load * .113 - reaction * .125, .197 - load * .225,
      run.sliding ? .13 : -.039 + lean);
    ears.forEach((ear, i) => {
      ear.rotation.z = (i === 0 ? 1 : -1) * (.224 + reaction * .14 + lean);
      ear.rotation.x = -.072 - load * .167 - (run.sliding ? .24 : 0);
    });
    fanRing.material = fanning ? led : steel;
    nozzle.material = run.mist ? led : steel;
    fanShield.visible = phase?.code === 'E';
    wetSurface.visible = Boolean(phase?.water >= 20 || run.mist);
    roughSurface.visible = phase?.code === 'R';
    const phaseIndex = Math.min(run.section, run.samples.length - 1);
    const meters = run.tutorial ? run.lessonProgress / .38 : run.samples[phaseIndex] / (phase.duration * run.stage.required);
    lamps.forEach((meter,i) => {
      meter.material = run.sliding ? danger : meters * lamps.length >= i + 1 ? light : haze;
    });
    spray.visible = run.mist > 0 && !reduced;
    if (spray.visible) {
      for (let i = 0; i < spray.count; i++) {
        const t = (i * .19 + (1.7 - run.mist) * 2) % 1;
        transform.position.set(.645 - t * .86, 2.47 + (i % 4 - 1.5) * .175 * t, -1.34 + .47 * t);
        transform.rotation.set(0, .45, 0);
        transform.scale.set(.096, .048, .06);
        transform.updateMatrix();
        spray.setMatrixAt(i, transform.matrix);
      }
      spray.instanceMatrix.needsUpdate = true;
    }
    wind.visible = fanning && !reduced;
    spark.visible = run.sliding && !reduced;
    for (const [instances, active, isWind] of [[wind, wind.visible, true], [spark, spark.visible, false]]) {
      if (!active) continue;
      for (let i = 0; i < instances.count; i++) {
        const u = (i * .17 + run.spin * .12) % 1;
        transform.position.set(isWind ? -2.53 + 1.6 * u : -.46 + u * .88,
          isWind ? 1.71 + (i % 5) * .17 : 1.32 + .38 * u - .65 * u * u,
          isWind ? -.38 + (i % 4) * .28 : .69 + (.69 + (i % 3) * .32) * u);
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
      spray.dispose();
      tread.dispose();
      for (const meshes of batches) meshes.dispose();
      contactTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
