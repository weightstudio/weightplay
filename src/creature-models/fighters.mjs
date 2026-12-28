import {foxHead} from './fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';
import {turtleHead} from './taro.mjs?v=76c2e791dff4&wp-media=1a43c378362dc870';
import {owlHead} from './orla.mjs?v=89422d509f32&wp-media=136bdf31551c6ca0';
import {createLeoDesign} from '../../src/boom-mane-leo.mjs?v=0d8e5bafbd1e&wp-media=95bc1a1ab8caeff6';
// Shared +Z-facing character rigs. Gameplay owns pose timing and contacts.
// The offline portrait exporter uses the same hierarchy without a WebGL context.
export const bossKinds = Object.freeze({
  prowler:'scout', thornwood:'scout', basilisk:'raven', colossus:'boar',
  archowl:'raven', leviathan:'armored', emperor:'hunter'
});

export function buildFighter({Group,box,ring},kind,boss=false,variant=''){
  if (boss && bossKinds[variant] !== kind) throw new RangeError('Unknown boss rig: '+variant);
  // Local +Z is forward. Pivot torso at belt height and head at the neck.
  function joint(parent,x=0,y=0,z=0){
    const node=new Group();node.position.set(x,y,z);parent.add(node);return node;
  }
  const root=new Group(),hips=joint(root),spine=joint(hips),body=joint(spine,0,-10);
  const neck=joint(body,0,34),head=joint(neck,0,-34);
  const plume=joint(body,0,24,-10),back=joint(plume,0,-24,10);
  const hero=['leo','fia','orla','taro'].includes(kind);
  const skin={thornwood:'#466e48',prowler:'#40507e',basilisk:'#6074ac',colossus:'#763b31',archowl:'#6276a4',leviathan:'#599b86',emperor:'#d1a375'}[variant]||{leo:'#e7b253',fia:'#dc773f',orla:'#b8add6',taro:'#85ac62',scout:'#657c9a',raven:'#7973b6',boar:'#a66c6f',hunter:'#8b89b1',armored:'#6e9b9b'}[kind]||'#7970a7';
  const dark={leo:'#93542e',fia:'#713c48',orla:'#514875',taro:'#3d6858'}[kind]||'#34344f';
  const cloth=hero?'#267e7b':boss?({thornwood:'#273f31',prowler:'#2c2156',basilisk:'#352764',colossus:'#552c26',archowl:'#202e50',leviathan:'#184c49',emperor:'#4b215c'}[variant]):'#343d63';
  box(body,0,20,0,25,25,19,cloth);
  box(body,0,25,10,17,13,3,hero?'#e4c47a':'#8e79ae');
  box(body,0,7,0,24,5,20,dark);
  box(body,0,12,11,23,4,3,dark);box(body,0,12,14,6,6,3,'#d5b671');
  const legs=[],arms=[],hands=[],wings=[];
  for(const side of [-1,1]){
    const thigh=joint(hips,side*8),shin=joint(thigh,0,-10),foot=joint(shin,0,-10);
    box(thigh,0,-5,0,10,11,11,dark);
    box(shin,0,-4,0,9,10,10,dark);
    box(shin,0,-1,5,7,6,3,'#819ca0');
    box(foot,0,0,3,12,5,16,hero?'#334e59':'#252d46');
    legs.push({thigh,shin,foot});
    const arm=joint(body,side*18,30),elbow=joint(arm,0,-10);
    box(arm,0,-5,0,9,11,10,skin);
    box(arm,0,0,0,12,6,13,hero?'#b6cfc1':'#606b87');
    box(elbow,0,-4,0,9,10,10,skin);
    box(elbow,0,-9,1,10,7,12,dark);
    arms.push({arm,elbow});
    hands.push(joint(joint(elbow,0,-9,1),-side*18,-11,-1)); // Bind equipment in original model coordinates.
    const hinge=joint(body,side*16,30,-5);
    wings.push({hinge,feathers:joint(hinge,-side*16,-30,5)});
  }
  const [left,right]=hands;
  if(!hero){
    box(head,0,43,0,32,28,26,skin);
    box(head,0,35,13,22,11,10,hero?'#f1dbaf':'#a6a4bc');
    if(variant==='basilisk'){
      box(head,0,36,19,19,7,10,'#78b2da');
      box(head,0,33,24,12,2,3,'#1f2351');
      for(const side of [-1,1])box(head,side*6,35,24,3,7,3,'#eaffff');
    }else if(variant==='leviathan'){
      box(head,0,36,19,17,9,7,'#d7b877');
      box(head,0,32,20,12,5,5,'#9b7843');
    }else if(kind!=='raven')box(head,0,39,19,7,5,4,dark);
    // Deliberately faceted brow, inset expressive eyes and tiny catchlights.
    for(const side of [-1,1]){
      box(head,side*8,47,13.8,8,8,2,'#eef7e8');
      box(head,side*7,46,15.2,4,6,2,'#162635');
      box(head,side*6,48,16.4,1.6,1.6,1,'#ffffff');
      const brow=box(head,side*8,53,14,10,3,4,dark);brow.rotation.z=side*.12;
    }
  }
  // Brow, ear and boot details remain attached to their respective pivots.
  for(const side of [-1,1]){
    const boot=legs[side<0?0:1].foot;
    box(boot,0,1,10,10,3,4,hero?'#f6bd52':'#8498aa');
    if(hero || boss){
      if(!hero)box(head,side*12,36,12,6,6,5,hero?'#f7cf8a':skin);
      box(body,side*9,22,11,4,17,3,hero?'#edaf42':'#54436b').rotation.z=-side*.27;
    }
  }
  if(!hero){
    const sigil={basilisk:'#64efff',archowl:'#ffdd74',emperor:'#ef89ff',leviathan:'#77ffd7',
      colossus:'#ff752d',thornwood:'#aaf17f',prowler:'#35efdb'}[variant] ||
      {hunter:'#ff9281',boar:'#ffc45a',raven:'#bca0ff',armored:'#72efff',scout:'#63efe2'}[kind];
    box(body,0,23,13,9,9,4,dark).rotation.z=.785;
    box(body,0,23,16,6,6,3,sigil,.3).rotation.z=.785;
    for(const side of [-1,1]){
      box(head,side*8,52,16,11,3,3,sigil,.2).rotation.z=side*.25;
      if(kind==='scout'||kind==='hunter'){
        box(head,side*11,61,1,6,8,4,sigil);
        box(head,side*7,32,17,3,6,4,'#fff0c7');
      }
    }
  }
  const accent=hero?'#f6d781':boss?'#f2b370':'#9cb6e4';
  if(kind==='leo'){
    // Use the shared face in fighter coordinates. Keep the teal trial cape.
    for(const part of createLeoDesign().boxes){
      if(part.bone!==1)continue;
      const {x,y,z,w,h,d,color,rx,ry,rz}=part;
      box(head,x*28,44+(y-1.97)*28,z*28,w*28,h*28,d*28,color).rotation.set(rx,ry,rz);
    }
    box(back,0,16,-14,24,27,4,'#1f6d70');
    for(const side of [-1,1])box(back,side*11,17,-16,3,26,3,'#f7bf4a');
    box(back,0,15,-17,10,10,2,accent).rotation.z=Math.PI/4;
    box(back,0,4,-17,24,3,2,accent);
  }else if(kind==='fia'){
    for(const [color,x,y,z,w,h,d,roll=0] of foxHead())
      box(head,30*x,45+30*y,30*z,30*w,30*h,30*d,color).rotation.z=roll;
    for(const side of [-1,1])box(hands[side<0?0:1],side*17,13,7,4,4,2,'#f9dc72',.6);
    box(back,-8,21,-12,6,20,8,'#13bbc5').rotation.z=-.38;
    box(body,0,29,0,31,5,23,'#f7bd58');box(back,18,19,-13,8,23,5,'#eabb65');
    const tail=box(back,8,14,-22,12,14,28,skin);tail.rotation.x=-.5;box(back,8,20,-36,12,11,10,'#f3e3bc');
  }else if(kind==='orla'){
    for(const [color,x,y,z,w,h,d] of owlHead())
      box(head,28*x,44+28*y,28*z,28*w,28*h,28*d,color);
    for(const side of [-1,1])for(let i=0;i<3;i++)
      box(wings[side<0?0:1].feathers,side*(18+i*3),21-i*4,1,8,16-i*2,13,[0x2635ab,0x6634c5,0xffdf58][i]);
    box(right,24,25,4,4,44,4,'#ceb477');box(right,24,50,4,9,11,9,'#a5e1fb',.5);
  }else if(kind==='taro'){
    box(body,0,24,-12,35,27,19,'#557f64');box(body,0,35,-14,28,10,22,'#9da783');
    for(let i=-1;i<=1;i++){box(body,i*11,45,-17,8,14,9,'#b7c4a0');box(body,i*11,54,-17,9,5,10,'#75a97a');}
    for(const [color,x,y,z,w,h,d,roll=0] of turtleHead())
      box(head,32*x,45+32*y,32*z,32*w,32*h,32*d,color).rotation.z=roll;
    for(const side of [-1,1])box(body,side*10,24,-22,11,19,4,'#377369').rotation.z=side*.22;
    box(body,0,24,-22,12,12,4,'#dbbd69').rotation.z=.785;
    box(left,-20,22,10,6,28,23,'#6aaca0');box(left,-20,24,23,4,9,3,'#e9dc9a');
  }else{
    for(const side of [-1,1]){
      box(head,side*11,60,-3,9,13,10,dark);
      if(kind==='raven'&&variant!=='basilisk'){const wing=box(wings[side<0?0:1].feathers,side*27,27,-4,23,8,24,'#49456e');wing.rotation.z=side*.3;box(wings[side<0?0:1].feathers,side*36,23,-8,10,6,20,'#a698d0');}
      if(kind==='boar')box(head,side*11,34,21,5,12,6,'#efdcb1');
      if(kind==='armored'||boss){box(body,side*18,30,0,14,12,17,'#94b8b9');box(body,side*18,39,0,5,10,6,accent,.2);}
    }
    if(!boss)box(right,20,18,10,5,30,6,accent,.15);
    else if(variant!=='prowler'){
      const gem={thornwood:'#89de45',emperor:'#f388ff',basilisk:'#66faff',leviathan:'#7df9ca',colossus:'#ff943d',archowl:'#f5ba63'}[variant];
      for(const side of [-1,1]){
        const hand=hands[side<0?0:1];
        box(hand,side*18,11,3,12,11,13,cloth);
        box(hand,side*18,14,3,13,3,14,gem,.15);
        box(hand,side*18,10,10,6,6,3,gem,.15).rotation.z=.785;
      }
    }
    if(kind==='boar')box(head,0,35,22,22,13,18,'#a58a89');
    if(kind==='hunter'&&!boss){box(left,-21,12,8,8,4,14,'#925737');box(left,-24,29,14,3,35,4,'#c5a886');box(left,-22,46,14,9,4,4,'#c5a886');box(left,-22,12,14,9,4,4,'#c5a886');}
    if(variant==='leviathan')for(const side of [-1,1]){
      box(body,side*23,35,-16,15,25,23,'#29615e');
      box(body,side*27,50,-15,8,19,10,'#77deb6',.24);
    }
    if(kind==='raven'&&variant!=='basilisk'){
      box(head,0,38,21,11,7,8,'#e3a44e');
      box(head,0,35,25,7,5,5,'#f6c369');
    }
    if(kind==='hunter'&&!boss){
      box(back,0,31,-12,36,19,10,'#692344');
      box(head,0,56,2,36,7,31,'#a6446c');
    }
    if(kind==='armored'&&!boss){
      box(left,-19,20,12,19,27,6,'#284355');
      box(left,-19,20,16,9,9,3,'#8ad7f4',.25).rotation.z=.785;
    }
    if(variant==='emperor')box(head,0,59,0,42,8,29,'#c5a471');
    // Distinguish the bosses at camera distance by their silhouettes.
    if(variant==='thornwood'){
      for(const side of [-1,1]){
        box(head,side*13,64,-2,6,23,7,'#94613c').rotation.z=-side*.33;
        box(head,side*19,69,-2,13,5,7,'#c18441').rotation.z=side*.35;
        box(head,side*23,76,-2,5,12,6,'#e0bc69');
        box(head,side*15,48,3,11,23,19,'#2e5338').rotation.z=-side*.28;
        for(let i=0;i<3;i++)box(body,side*(13+i*4),36-i*4,6,10,12,13,i%2?'#559544':'#84bf58').rotation.z=-side*.47;
      }
      box(head,0,56,13,9,9,4,'#ffcb5e',.3).rotation.z=.785;
    }
    if(variant==='prowler'){
      for(const side of [-1,1]){
        box(head,side*10,64,1,6,21,8,'#32afa5',.25).rotation.z=-side*.22;
        box(head,side*14,58,-2,8,19,10,'#3a4162').rotation.z=-side*.37;
        box(head,side*7,33,19,4,10,4,'#fff4cb');
        box(head,side*14,44,3,11,18,20,'#4e358d').rotation.z=-side*.33;
        box(back,side*7,20,-17,13,28,14,'#40317a').rotation.z=-side*.42;
        box(back,side*13,31,-17,8,12,10,'#35dac9').rotation.z=-side*.42;
        for(let i=0;i<3;i++)box(hands[side<0?0:1],side*(14+4*i),10,11,2,6,13,'#a5ece3',.3);
      }
    }
    if(variant==='colossus'){
      for(let i=-1;i<=1;i++)box(head,i*8,59,-1,8,17-Math.abs(i)*5,13,i?'#ea4820':'#ffbe32',.25);
      for(const side of [-1,1])box(head,side*6,36,31,5,6,2,'#582d31');
      for(const side of [-1,1]){
        box(head,side*17,38,20,7,19,7,'#ffe7ac').rotation.z=-side*.31;
        box(body,side*19,35,5,16,11,17,'#813d36');
        box(head,side*10,64,-8,7,19,18,'#ef7338',.32).rotation.x=-.36;
        box(body,side*20,37,14,13,3,3,'#ff9552',.6);
      }
    }
    if(variant==='basilisk'){
      for(let i=-1;i<=1;i++){
        box(head,i*9,60,2,8,21-Math.abs(i)*6,10,i?'#9183fa':'#72faff',.2).rotation.z=-i*.23;
      }
      for(const side of [-1,1]){
        const fan=wings[side<0?0:1].feathers;
        for(let i=0;i<3;i++){
          const fin=box(fan,side*(17+i*5),39-i*4,-8,8,37-i*5,9,i%2?'#818cff':'#414780',.15);
          fin.rotation.z=-side*(.15+i*.13);
        }
        box(head,side*15,40,8,8,8,13,'#77dded');
      }
      box(back,0,18,-12,17,15,16,'#577787');
      for(let i=0;i<4;i++)box(back,(i%2?1:-1)*5,17-i*3,-23-i*11,17-i*2,15-i*2,18,'#577787');box(head,0,62,-8,6,19,9,'#a6e2d9',.4);}
    if(variant==='archowl'){
      for(const side of [-1,1]){
        for(let j=0;j<4;j++){
          const feather=box(wings[side<0?0:1].feathers,side*(20+j*6),28+j*5,-7,9,26,12,j%2?'#5961a4':'#8f91d5');
          feather.rotation.z=-side*.32;
        }
        box(head,side*8,47,13,13,13,1.4,'#f6cb67');
      }
      for(const side of [-1,1])box(head,side*14,63,7,6,24,8,'#bca574').rotation.z=-side*.55;box(head,0,59,0,38,7,31,'#7664a1');
      for(let j=-2;j<=2;j++){
        const n=Math.abs(j);
        box(head,j*6,63+n*n*1.5,14,6,7,6,'#f4cd75',.25);
      }}
    if(variant==='leviathan'){
      for(const side of [-1,1]){
        box(head,side*16,46,0,10,19,18,'#33787c');
        box(head,side*18,54,3,8,14,9,'#83eade').rotation.z=-side*.28;
        box(body,side*17,25,-30,12,25,4,'#d6c078');
      }
      box(body,0,30,-17,49,31,27,'#527f80');for(let i=-1;i<=1;i++)box(body,i*15,52,-17,12,16,17,'#a1b6a4');}
    if(variant==='emperor'){
      for(let i=0;i<13;i++){
        const a=i/13*2*Math.PI;
        const tuft=box(head,Math.cos(a)*21,43+Math.sin(a)*21,-4,11,12,20,i%2?'#714b97':'#502968',.13);
        tuft.rotation.z=a;
      }
      box(back,0,28,-12,24,10,12,'#bd8643');box(back,0,22,-17,37,46,5,'#703f66');for(let i=-2;i<=2;i++)box(head,i*9,71+Math.abs(i)*2,0,7,21,8,'#efc27c',.2);box(head,0,64,12,10,10,9,'#f1ca60').rotation.z=.785;
      box(head,0,64,17,7,7,4,'#ee9fa0',.6).rotation.z=.785;}
  }
  const aura=ring(root,hero?26:boss?42:25,hero?'#7de7cf':boss?'#e6a4dd':'#aeadd1');
  root.scale.setScalar(boss?1.85:hero?1.4:1.2);
  const tip=kind==='orla'?joint(right,24,50,4):kind==='taro'?joint(left,-20,24,23):
    kind==='fia'?joint(left,-18,11,7):joint(right,18,11,7);
  const hit=box(body,0,43,17,4,4,4,'#fff2ae',1);hit.visible=false;
  root.userData={tip,hips,spine,neck,plume,legs,arms,hands,wings,aura,hit,kind,variant};
  return root;
}

// Bind non-emissive blocks to their moving joints once. The mesh and its
// instance matrices belong to this rig. The caller owns geometry and paints.
export function batchFighter(THREE, root, unit, white) {
  const pieces = [];
  root.traverse(node => {
    if (node.geometry !== unit || node.material.emissiveIntensity || node === root.userData.hit) return;
    node.updateMatrix();
    pieces.push({joint:node.parent, local:node.matrix, color:node.material.color, node});
  });
  const mesh = new THREE.InstancedMesh(unit,white,pieces.length);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.castShadow = mesh.receiveShadow = true;
  // Animated limbs can extend beyond the rest pose. Actors are already
  // limited to this arena, so don't cull against a stale bounding sphere.
  mesh.frustumCulled = false;
  pieces.forEach((part,i) => {
    mesh.setColorAt(i,part.color);
    part.node.removeFromParent();
    delete part.node;
  });
  root.add(mesh);
  const inverse = new THREE.Matrix4(), transform = new THREE.Matrix4();
  function sync() {
    root.updateWorldMatrix(true,true);
    inverse.copy(root.matrixWorld).invert();
    for (let i=0; i<pieces.length; i++) {
      const {joint,local} = pieces[i];
      transform.multiplyMatrices(inverse,joint.matrixWorld).multiply(local);
      mesh.setMatrixAt(i,transform);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  sync();
  return {mesh, sync, dispose:()=>mesh.dispose()};
}

