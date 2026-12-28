import {rabbitFace, rabbitEar} from '/src/creature-models/mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';
import {noriHead} from '/src/creature-models/nori.mjs?v=5be2cc5d6053&wp-media=546ff85e4371d14b';
import {coloredBlocks} from '/src/creature-models/colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';
import {football} from '/src/creature-models/football.mjs?v=f1d4a5e8e39c&wp-media=b6985e0db40f7ba3';
import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import {closedWing, current, landing, location, TRACK_Z} from './model.mjs?wp-media=3e5777e5991f8b5e';

export function createPitch(host, reduced) {
  const renderer = new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(1.6,devicePixelRatio || 1));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  host.append(renderer.domElement);
  const root = new T.Scene();
  root.background = new T.Color('#172744');
  const scene = new T.Group();
  root.add(scene);
  const camera = new T.OrthographicCamera();
  camera.position.set(0,16.5,12.9);
  camera.lookAt(0,.02,-1);
  root.add(new T.HemisphereLight('#c0e6ff','#39402d',1.92));
  function lamp(colour, power, x, y, z) {
    const light = new T.DirectionalLight(colour,power);
    light.position.set(x,y,z);
    root.add(light);
  }
  lamp('#ffcf9b',3,-4,7,4);
  lamp('#7fbcff',1.85,6,3,-6);

  const geometry = new Set();
  const materials = new Set();
  function ownGeometry(value) { geometry.add(value); return value; }
  function material(color, roughness=.82, metalness=.06) {
    const value = new T.MeshStandardMaterial({color,roughness,metalness});
    materials.add(value);
    return value;
  }
  function flat(color) {
    const value = new T.MeshBasicMaterial({color});
    materials.add(value);
    return value;
  }
  function node(parent,x=0,y=0,z=0) {
    const group = new T.Group();
    group.position.set(x,y,z);
    parent.add(group);
    return group;
  }
  const cube = ownGeometry(new T.BoxGeometry());
  function mesh(parent,shape,surface,x,y,z,sx=1,sy=1,sz=1) {
    const part = new T.Mesh(shape,surface);
    part.scale.set(sx,sy,sz);
    part.position.set(x,y,z);
    parent.add(part);
    return part;
  }
  function box(parent,surface,x,y,z,w,h,d) {
    return mesh(parent,cube,surface,x,y,z,w,h,d);
  }
  function repeatBoxes(surface,positions,w,h,d) {
    const batch = new T.InstancedMesh(cube,surface,positions.length);
    const transform = new T.Object3D();
    transform.scale.set(w,h,d);
    positions.forEach(([x,y,z],index) => {
      transform.position.set(x,y,z);
      transform.updateMatrix();
      batch.setMatrixAt(index,transform.matrix);
    });
    scene.add(batch);
    return batch;
  }
  const grass = [material('#238366'), material('#206b57')];
  const white = flat('#d3f4e4');
  const slate = material('#283858');
  const aisle = material('#3d5373',.66,.24);
  const gold = material('#ffc677',.48,.34);
  const wall = material('#293957');
  const lit = flat('#ffd39c');
  const turfWidth = 12.4;
  const endLights = [], sideLights = [], trackDashes = [];
  for (let i=0;i<10;i++) box(scene,grass[i%2],0,-.08,-6.55+1.31*i,turfWidth,.15,1.31);
  box(scene,slate,0,-.24,-.5,34,.15,30);
  for (const side of [-1,1]) {
    for (let tier=0;tier<3;tier++) {
      const z = side*(7.0+tier*.48);
      box(scene,tier%2 ? wall : aisle,0,.31+tier*.23,z,15.5,.25,.45);
      for (let i=-6;i<=6;i+=2) endLights.push([i,.48+tier*.23,z]);
    }
  }
  for (const side of [-1,1]) {
    box(scene,slate,side*6.71,-.15,-.65,1,.3,14);
    box(scene,white,side*5.78,.006,-.65,.038,.012,12.25);
    for (let tier=0;tier<3;tier++) {
      box(scene,tier%2 ? wall : aisle,side*(6.54+.42*tier),.24+tier*.32,-1, .52,.48,12.7);
    }
    for (let i=0;i<14;i++) sideLights.push([side*6.98,.91,-7.02+i*.85]);
    box(scene,white,side*4.28,.006,2.44,.044,.012,3.22);
    box(scene,white,side*2.72,.006,3.12,.04,.012,1.95);
  }
  for (const [z,w] of [[4.02,11.57],[.83,8.58],[2.13,5.46],[-6.55,11.57]]) {
    box(scene,white,0,.006,z,w,.012,.039);
  }
  const guideLine = flat('#90d9c5');
  for (let x=-4.2;x<=4.21;x+=.56) trackDashes.push([x,.016,TRACK_Z]);
  const batches = [repeatBoxes(lit,endLights,.23,.055,.066),
    repeatBoxes(lit,sideLights,.10,.067,.29),repeatBoxes(guideLine,trackDashes,.34,.015,.035)];

  const frame = material('#e1f3e7',.49,.12);
  const goal = node(scene,0,0,4.09);
  box(goal,frame,0,1.62,0,7.5,.104,.104);
  for (const side of [-1,1]) {
    box(goal,frame,side*3.7,.81,0,.104,1.62,.104);
    box(goal,frame,side*3.7,1.6,.53,.075,.08,1.04);
    box(goal,frame,side*3.7,.74,1.045,.067,1.48,.07);
  }
  // The turf, seats and goal frame are rigid. Batch by original surface
  // before adding gameplay indicators that swap materials during play.
  for(const parent of [scene,goal]){
    const rigid=new Map();
    for(const m of parent.children){
      if(!m.isMesh||m.isInstancedMesh||m.geometry!==cube)continue;
      if(!rigid.has(m.material))rigid.set(m.material,[]);
      rigid.get(m.material).push(m);
    }
    for(const [surface,parts] of rigid){
      if(parts.length<2)continue;
      const batch=new T.InstancedMesh(cube,surface,parts.length);
      parts.forEach((part,index)=>{
        part.updateMatrix();
        batch.setMatrixAt(index,part.matrix);
        parent.remove(part);
      });
      parent.add(batch);
      batches.push(batch);
    }
  }
  const grid = [];
  for (let x=-3.69;x<=3.7;x+=.37) {
    grid.push(x,.04,1.05,x,1.57,1.05,x,1.57,1.05,x,1.60,0);
  }
  for (let y=.12;y<1.61;y+=.27) grid.push(-3.7,y,1.05,3.7,y,1.05);
  const netGeometry = ownGeometry(new T.BufferGeometry());
  netGeometry.setAttribute('position',new T.Float32BufferAttribute(grid,3));
  const netMaterial = new T.LineBasicMaterial({color:'#abcfe9',transparent:true,opacity:.52});
  materials.add(netMaterial);
  const net = new T.LineSegments(netGeometry,netMaterial);
  goal.add(net);

  const open = flat('#78ffd5');
  const selected = flat('#fff0a7');
  const danger = flat('#ffb372');
  const flags = new Map();
  for (const side of [-1,1]) {
    const flag = node(scene,side*4.8,0,-5.5);
    box(flag,frame,0,.6,0,.045,1.2,.045);
    const pennant = box(flag,gold,-side*.19,1.04,0,.39,.22,.045);
    const gate = node(scene,side*5.05,0,-.75);
    const arms = [-1,1].map(sign => box(gate,open,0,.060,sign*.19,.66,.042,.085));
    const base = box(gate,open,0,.030,0,1.26,.028,.91);
    base.material = grass[1];
    flags.set(side,{pennant,arms});
  }

  const dark = material('#142433');
  const warm = material('#bb7347',.82);
  const kit = material('#13677f',.66);
  const gloves = material('#53c5c2',.64);
  const uniform = material(0xffffff,.68);
  function kitParts(parent,parts,scale=1){
    const group=coloredBlocks(T,cube,uniform);
    for(const [color,x,y,z,w,h,d,roll=0] of parts) group.cube(color,x,y,z,w,h,d,0,0,roll);
    const joint=group.finish();
    batches.push(...joint.children);
    joint.scale.setScalar(scale);
    parent.add(joint);
    return joint;
  }
  const coral = material('#f77b63');
  const copper = material('#ce8a53',.52,.33);
  const violet = material('#6953a3',.74);
  const shadow = new T.MeshBasicMaterial({color:'#081f22',transparent:true,opacity:.34,depthWrite:false});
  materials.add(shadow);
  const circle = ownGeometry(new T.CircleGeometry(1,30).rotateX(-Math.PI/2));
  const playerShadow = mesh(scene,circle,shadow,0,.026,TRACK_Z,.54,1,.31);
  const keeper = node(scene,0,0,TRACK_Z);
  box(keeper,kit,0,.72,.03,.66,.59,.41);
  box(keeper,gloves,0,.74,.245,.16,.48,.035);
  const badge = box(keeper,coral,0,.82,.277,.153,.055,.028);
  box(keeper,coral,0,.82,.277,.055,.155,.028);
  const trim = box(keeper,gold,0,.47,.04,.68,.064,.43);
  const head = node(keeper,0,1.31,.015);
  // Tilt toward the overhead camera without rotating the keeper's contact plane.
  const face=kitParts(head,noriHead(),.75);
  face.rotation.x=-.66;
  const shirt=[];
  const arms = [], feet = [];
  for (const side of [-1,1]) {
    shirt.push([0x22dac7,side*.263,.75,.245,.075,.46,.044],
      [0xff7045,side*.26,.94,.27,.126,.091,.044]);
    const arm = node(keeper,side*.32,.9,.013);
    const sleeve=[
      [0x13677f,side*.142,-.11,0,.29,.226,.25],
      [0xff7956,side*.274,-.113,0,.086,.26,.277],
      [0x0b4852,side*.39,-.109,.023,.214,.314,.324],
      [0x44ddcd,side*.41,-.093,.044,.208,.291,.33],
      [0xffefb2,side*.352,-.15,.195,.162,.133,.11]
    ];
    for(const z of [-.085,.018,.121])sleeve.push([0xfdf5cb,side*.481,.038,z,.145,.106,.078]);
    kitParts(arm,sleeve);
    arms.push(arm);
    const leg = node(keeper,side*.19,.46,0);
    kitParts(leg,[
      [0x89482a,0,-.16,0,.23,.29,.27],
      [0x11acac,0,-.263,.006,.238,.131,.278],
      [0x132136,0,-.38,.047,.26,.118,.38],
      [0xff8243,0,-.39,.211,.248,.092,.087]
    ]);
    feet.push(leg);
  }
  kitParts(keeper,shirt);
  const tail = node(keeper,.12,.33,-.21);
  box(tail,warm,.17,-.02,-.155,.40,.23,.32);
  box(tail,gloves,.40,.048,-.23,.23,.17,.26);

  const rival = node(scene,0,0,-.75);
  const blocker=rabbitFace();
  for(const side of [-1,1]){
    for(const [t,x,y,z,w,h,d] of rabbitEar(side,.54)){
      blocker.push([t,x+side*.24,y+.37,z-.04,w,h,d]);
    }
    box(rival,dark,side*.14,.21,0,.17,.32,.21);
  }
  const rivalHead=kitParts(rival,blocker,.54);
  rivalHead.position.y=1.05;
  rivalHead.rotation.x=-.54;
  box(rival,violet,0,.58,0,.55,.47,.35);
  box(rival,gold,0,.55,.186,.51,.072,.046);
  const soccer = node(scene);
  const leather=material(0xffffff,.78);
  leather.vertexColors=true;
  const ball=mesh(soccer,ownGeometry(football(T,.254)),leather,0,0,0);
  const ballShape=ownGeometry(new T.IcosahedronGeometry(.254,0));
  const trail = Array.from({length:9},(_,i) =>
    mesh(scene,ballShape,i<4 ? white : open,0,0,0,.48-i*.036,.48-i*.036,.48-i*.036));
  const trailPoints = [];
  let trailTime = -1, lastPhase = '';
  const ballShadow = mesh(scene,circle,shadow,0,.025,0,.27,1,.20);
  const ringShape = ownGeometry(new T.TorusGeometry(.64,.034,8,34).rotateX(-Math.PI/2));
  const dropRing = mesh(scene,ringShape,white,0,.052,TRACK_Z);
  const impactRing = mesh(scene,ringShape,open,0,.073,TRACK_Z);
  const burst = Array.from({length:8},() => box(scene,open,0,0,0,.12,.12,.12));

  const projection = new T.Vector3();
  const project = (x,y,z) => {
    projection.set(x * scene.scale.x,y,z * scene.scale.z).project(camera);
    return {x:(projection.x+1)/2,y:(1-projection.y)/2};
  };
  let span = 12.65;
  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    const aspect = width/height;
    span = Math.max(12.6,10.1*aspect);
    scene.scale.x = 1 + Math.min(1.04,Math.max(0,(aspect-1.3)*.49));
    scene.scale.z = 1 + Math.min(.63,Math.max(0,(1.12-aspect)*1.3));
    keeper.scale.x = rival.scale.x = 1 / Math.sqrt(scene.scale.x);
    soccer.scale.set(1/scene.scale.x,1,1/scene.scale.z);
    camera.left = -span/2;
    camera.right = span/2;
    camera.top = span/2/aspect;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
  }
  function draw(run,brass) {
    const point = location(run);
    const mark = landing(run);
    const closed = closedWing(run);
    keeper.position.x = playerShadow.position.x = run.x;
    const motion = Math.min(1,Math.abs(run.targetX-run.x));
    const lean = Math.sign(run.targetX-run.x) * motion;
    keeper.rotation.z = -lean * .17;
    const caught = run.phase === 'hold' || run.effect === 'release' && run.pulse > .3;
    head.rotation.y = (point ? Math.sign(point.x-run.x) : 0) * .21;
    arms.forEach((arm,i) => { arm.rotation.z = (i ? 1 : -1)*(caught ? .77 : .22+motion*.25); });
    feet.forEach((leg,i) => { leg.rotation.x = reduced.matches ? 0 : Math.sin(run.elapsed*16+i*Math.PI)*motion*.42; });
    tail.rotation.y = lean*.38;
    trim.material = brass ? copper : gold;
    badge.material = brass ? gold : coral;
    for (const [side,{arms,pennant}] of flags) {
      const blocked = closed === side;
      arms.forEach((bar,i) => {
        bar.material = blocked ? danger : run.side === side || (run.phase === 'out' && run.outgoing === side) ? selected : open;
        bar.position.z = blocked ? 0 : (i ? 1 : -1)*.175;
        bar.rotation.y = blocked ? (i ? -.82 : .82) : (i ? .57 : -.57)*side;
      });
      pennant.rotation.y = reduced.matches ? 0 : Math.sin(run.elapsed*4+side)*.18;
    }
    rival.visible = Boolean(closed);
    rival.position.x = closed*4.68;
    rival.position.y = reduced.matches ? 0 : .024*Math.sin(run.elapsed*10);
    if (trailTime > run.elapsed || lastPhase !== run.phase && ['flight','rebound','out'].includes(run.phase)) {
      trailPoints.length = 0;
    }
    lastPhase = run.phase;
    soccer.visible = ballShadow.visible = Boolean(point);
    if (point) {
      soccer.position.set(point.x,point.y,point.z);
      ball.rotation.set(run.elapsed*4.7,run.elapsed*2.7,run.elapsed*3.1);
      ballShadow.position.x = point.x;
      ballShadow.position.z = point.z;
      if (run.elapsed-trailTime > .025 || trailTime > run.elapsed) {
        trailPoints.unshift(point);
        trailPoints.length = Math.min(10,trailPoints.length);
        trailTime = run.elapsed;
      }
    }
    trail.forEach((dot,index) => {
      const crumb = trailPoints[index+1];
      dot.visible = Boolean(crumb && point && !reduced.matches && ['flight','out','rebound'].includes(run.phase));
      if (dot.visible) dot.position.set(crumb.x,crumb.y,crumb.z);
    });
    dropRing.visible = ['lesson','cue','flight','rebound'].includes(run.phase);
    dropRing.position.x = mark;
    dropRing.material = run.second ? danger : white;
    netMaterial.opacity = run.effect === 'miss' && run.pulse > 0 ? .52 + run.pulse*.3 : .52;
    impactRing.visible = run.pulse > .05 && ['catch','release','clear','miss','rebound'].includes(run.effect);
    impactRing.material = ['miss','rebound'].includes(run.effect) ? danger : open;
    impactRing.position.x = run.effect === 'clear' ? run.outgoing*5.22 : run.effect === 'miss' ? mark : run.contactX;
    impactRing.position.z = run.effect === 'clear' ? -.75 : TRACK_Z;
    impactRing.scale.setScalar(reduced.matches ? 1.13 : 1.09+(1-run.pulse)*.8);
    burst.forEach((chip,i) => {
      chip.visible = impactRing.visible && !reduced.matches && run.pulse > .18;
      chip.material = impactRing.material;
      const angle = i*Math.PI/4, spread = 1.25-run.pulse*.78;
      chip.position.set(impactRing.position.x+Math.cos(angle)*spread,.12+run.pulse*.36,impactRing.position.z+Math.sin(angle)*spread);
      chip.rotation.set(angle,angle+run.elapsed,angle);
    });
    renderer.render(root,camera);
  }
  return {
    canvas:renderer.domElement, project, resize, draw,
    xAt:ratio => (ratio-.5)*span/scene.scale.x,
    dispose() {
      for (const batch of batches) batch.dispose();
      for (const entry of geometry) entry.dispose();
      for (const entry of materials) entry.dispose();
      renderer.dispose();
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
