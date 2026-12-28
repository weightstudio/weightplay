import {foxHead} from '../../src/creature-models/fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';
import {raiderFace} from '../../src/creature-models/raiders.mjs?v=b85a21954abc&wp-media=b8017b9486190a58';
import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';

const {sin,cos,PI,abs,min,max,hypot} = Math;
const clamp = (v,a,b)=>min(b,max(a,v));
const mix = (a,b,t)=>a+(b-a)*t;
const V = T.Vector3;
const ice = 0xfff4d4, ink = 0x24243d, gold = 0xffb82b;
const frames = [0xff352d,0x16e8ff,0xaffe36,0xcb67ff,0xff47ae,0x7869fb];
const rainbow = [0xff4a42,0xffbd18,0xffef6e,0x63f278,0x13e4eb,0x377ffd,0xb553ff,0xff47ae];

// Planar chamfers leave a fine sunlit edge even on the far player's ears.
function cutBlock() {
  const pos = [];
  function facet(a,b,c,d) {
    const n = new V().subVectors(b,a).cross(new V().subVectors(c,a));
    if(n.dot(a)<0) [b,c]=[c,b];
    pos.push(...a,...b,...c);
    if(d) facet(d,b,c);
  }
  const v=(p,k)=>new V(...p.map((s,i)=>s*(i===k?.5:.455)));
  for(const i of [0,1,2]){
    const j=(i+1)%3,k=(i+2)%3;
    for(const a of [-1,1]){
      const side=(b,c)=>{const p=[]; p[i]=a;p[j]=b;p[k]=c;return p;};
      facet(...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([b,c])=>v(side(b,c),i)));
      for(const b of [-1,1]){
        const l=side(b,-1),r=side(b,1);
        facet(v(l,i),v(l,j),v(r,i),v(r,j));
        if(i===0) for(const p of [l,r]) facet(v(p,i),v(p,j),v(p,k));
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  const tint=[];
  for(let i=1;i<pos.length;i+=3){
    const k=.84+pos[i]*.32;
    tint.push(k,k,min(1,k+.045));
  }
  g.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  g.computeVertexNormals();
  return g;
}

// A feathered contact patch uses vertex alpha; no texture or extra pass.
function contactDisk(){
  const g=new T.RingGeometry(.001,1,26,5);
  const p=g.attributes.position,alpha=[];
  for(let i=0;i<p.count;i++){
    const r=hypot(p.getX(i),p.getY(i));
    alpha.push(1,1,1,1-T.MathUtils.smoothstep(r,.46,1));
  }
  g.setAttribute('color',new T.Float32BufferAttribute(alpha,4));
  return g;
}

function add(parent,object,x=0,y=0,z=0) {
  parent.add(object);
  object.position.set(x,y,z);
  return object;
}

// One instanced draw per moving joint or scenery family. No external textures.
function blocks(parent,geometry,material,paint) {
  const items=[];
  const block=(color,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
    items.push([color,x,y,z,w,h,d,rx,ry,rz]);
  };
  paint(block);
  const mesh=add(parent,new T.InstancedMesh(geometry,material,items.length));
  const temp=new T.Object3D(),tint=new T.Color();
  items.forEach(([color,x,y,z,w,h,d,rx,ry,rz],i)=>{
    temp.position.set(x,y,z);
    temp.rotation.set(rx,ry,rz);
    temp.scale.set(w,h,d);
    temp.updateMatrix();
    mesh.setMatrixAt(i,temp.matrix);
    mesh.setColorAt(i,tint.set(color));
  });
  return mesh;
}

function buildPark(scene,box,mat) {
  let seed=7461;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const wood=0xb56b3d, darkWood=0x733f30, honey=0xe7a757;
  const grove=blocks(scene,box,mat,b=>{
    b(0x446f66,0,-6.5,0,80,1,78);
    for(let i=0;i<150;i++){
      const x=rand()*50-25,z=rand()*44-22;
      if(abs(x)<7&&abs(z)<13) continue;
      const y=rand()*3-4.8,w=2.5+rand()*4;
      b(0x26755e,x,y,z,w,2,w,.03,rand()*.3);
      b(i%2?0x439259:0x58ad5a,x,y+1,z,w*.78,1.5,w*.79,0,.22);
      b(i%2?0x75ba55:0x96cb52,x,y+1.9,z,w*.47,.6,w*.51,0,.1);
    }
    for(const side of [-1,1]){
      for(let i=0;i<8;i++){
        const x=side*(10.8+rand()*4),z=-16+i*4+rand();
        b(darkWood,x,-1,z,1.7,11,1.7,0,.21);
        b(wood,x-.65,-1,z+.8,.38,10,.4);
        for(let j=0;j<6;j++){
          const u=x+side*(rand()*4-1.4),v=z+rand()*4-2,h=1.3+rand()*3;
          b(0x226153,u,h,v,3.6,2.4,3.2,0,j*.18);
          b(j%2?0x4d9951:0x72aa45,u,h+1.22,v,3,.94,2.7,0,j*.18);
          b(j%2?0x7cbf50:0xa0c84a,u-.2,h+1.86,v,1.86,.45,1.7,0,j*.18);
        }
      }
      // Elevated clubhouse with copper shingles, striped awnings and a balcony.
      const x=side*5.3;
      b(darkWood,x,-1.6,-14.5,2.2,10,2);
      b(wood,x,1.3,-14.3,4.5,2.9,3);
      b(honey,x,.14,-13.5,5.7,.32,4.1);
      for(let i=-1;i<=1;i++){
        b(darkWood,x+1.38*i,1.47,-12.74,1.1,1.8,.18);
        b(0xffcb72,x+1.38*i,1.58,-12.61,.85,1.34,.07);
        b(wood,x+1.38*i,1.58,-12.56,.1,1.44,.09);
      }
      for(let i=0;i<9;i++) b(i%2?ice:0xf56343,x+(i-4)*.54,2.43,-12.39,.54,.18,1.16,.28);
      for(let i=0;i<5;i++) b(i%2?0xb4492e:0xd65f32,x,2.91+i*.34,-14.3,5.7-i*.74,.38,4.25-i*.66);
      b(gold,x,4.6,-14.3,2.75,.19,1.6);
      // Overhanging vines frame the trees around each balcony.
      for(let j=0;j<6;j++){
        const u=x+side*(1.56+.16*j),n=3+Math.floor(rand()*4);
        for(let k=0;k<n;k++){
          b(k%2?0x519d37:0x99cc4a,u+.06*(k%2),2.66-k*.214,-12.02,.2,.28,.163);
        }
      }
    }
  });
  blocks(scene,box,mat,b=>{
    b(darkWood,0,-.74,0,15.4,1,25.3);
    for(let i=-25;i<=25;i++) b([0xd79149,0xe3a359,0xefae62,0xe4a155][(i+25)%4],0,-.153,i*.5,15.3,.24,.481);
    // Fine plank borders, rails and lanterns stay outside the ball lanes.
    for(const side of [-1,1]){
      for(let i=-6;i<=6;i++){
        b(darkWood,side*7.41,.44,i*2,.24,1.08,.24);
        b(honey,side*7.41,.98,i*2,.34,.12,.34);
        if(i%3===0){
          b(0xffdb80,side*7.41,1.29,i*2,.29,.54,.29);
          b(0x36415c,side*7.41,1.6,i*2,.45,.13,.45);
        }
      }
      for(const h of [.36,.82]) b(wood,side*7.4,h,0,.17,.12,24);
      for(let i=-6;i<=6;i++){
        b(darkWood,i*1.15,.23,side*12.27,.18,.7,.2);
        b(honey,i*1.15,.6,side*12.27,.3,.08,.3);
      }
      b(wood,0,.46,side*12.27,14,.15,.18);
      for(let i=-3;i<=3;i++){
        const z=i*3.42, x=side*6.48;
        b(darkWood,x,.16,z,.79,.4,2.84);
        b(0x226b52,x,.45,z,.84,.39,2.9);
        for(let j=-3;j<=3;j++){
          b(j%2?0x6cad41:0x85c24a,x,.68+rand()*.08,z+j*.4,.72,.26,.39);
          b(j%3===0?0xff754e:ice,x-.11,.85,z+j*.4,.21,.14,.22);
        }
      }
    }
  });
  const crown=blocks(scene,box,mat,b=>{
    for(const side of [-1,1]){
      for(let i=0;i<10;i++){
        const x=side*(8.25+rand()*2),z=i*2.65-12;
        b(0xbb5b2e,x,.78,z,2.2,1.5,3.2);
        b(0xec922f,x,1.64,z,2.4,.92,2.7);
        b(0xffc549,x-.25,2.24,z,1.58,.47,1.9);
      }
      for(const z of [-10,0,10]){
        b(wood,side*6.25,1.42,z,.12,3,.12);
        b(gold,side*6.25,2.93,z,.23,.26,.23);
        b(0xffb322,side*6.68,2.47,z,.83,.62,.1);
        b(ice,side*6.61,2.47,z+.07,.25,.25,.08,0,0,.785);
      }
      // Stepped gold medallions on the grandstand and net posts.
      for(const z of [-8.4,-4.4,4.4,8.4]){
        b(0x54375e,side*6.9,1.17,z,.69,1.57,.21);
        b(gold,side*6.9,1.8,z+.12,.75,.11,.11);
        b(gold,side*6.9,1.22,z+.13,.37,.37,.09,0,0,.785);
        b(0xf57636,side*6.9,1.22,z+.19,.181,.181,.04,0,0,.785);
      }
      b(gold,side*5.54,.62,0,.23,.23,.263);
      b(gold,side*5.54,1.39,0,.205,.205,.205,0,0,.785);
    }
  });
  const crowd=blocks(scene,box,mat,b=>{
    for(let row=0;row<2;row++){
      const z=-12.1-row*.91,h=.66+row*.78;
      b(darkWood,0,h-.44,z,6.2,.72,1.2);
      b(honey,0,h-.1,z,6.3,.13,1.2);
      for(let i=-3;i<=3;i++){
        const x=i*.88+(row?-.15:.1),fur=[0xf39a4a,0xf6e4be,0x948785,0xb9764c][Math.floor(rand()*4)];
        b([0x3787b9,0xec6447,0x338675,0xf4af34][(i+4+row)%4],x,h+.19,z,.56,.46,.49);
        b(fur,x,h+.59,z,.69,.56,.56);
        for(const s of [-1,1]){
          b(fur,x+s*.24,h+.92,z,.2,.2,.23);
          b(ink,x+s*.15,h+.62,z+.288,.078,.09,.05);
        }
        b(ice,x,h+.49,z+.32,.25,.13,.1);
      }
    }
  });
  // Court slabs have low-contrast, alternating maintenance stripes.
  const court=blocks(scene,box,mat,b=>{
    b(0x328859,0,-.03,0,12.08,.055,22.8);
    for(let i=0;i<10;i++) b(i%2?0x237bac:0x2276a5,0,-.012,2*i-9,10,.026,2);
    for(const s of [-1,1]){
      b(ice,0,.011,s*10,10.1,.016,.1);
      b(ice,s*5,.011,0,.1,.016,20);
      b(ice,0,.011,s*5.46,10,.016,.08);
      b(ice,0,.012,s*9.82,.093,.016,.38);
    }
    b(ice,0,.011,0,.083,.016,10.94);
  });
  blocks(scene,box,mat,b=>{
    for(const side of [-1,1]){
      b(0x203351,side*5.54,.56,0,.19,1.15,.23);
      b(0xffb634,side*5.54,1.15,0,.23,.13,.28);
      b(0x23435b,side*5.54,.1,0,.39,.19,.41);
    }
    for(let i=-30;i<=30;i++) b(0x203849,i*.181,.53,0,.018,.91,.02);
    for(let i=0;i<6;i++) b(0x203849,0,.064+.17*i,0,11.06,.023,.02);
    b(ice,0,1,0,11.15,.095,.103);
  });
  // Broken canopy shadow, limited to the margins. These small polygons
  // never obscure markers or create an interactive-looking second boundary.
  const shadeMat=new T.MeshBasicMaterial({color:0x153557,transparent:true,opacity:.115,depthWrite:false});
  blocks(scene,box,shadeMat,b=>{
    for(const sign of [-1,1]){
      for(const edge of [-1,1]){
        for(let i=0;i<12;i++){
          const x=sign*(4.04+rand()*1.66), z=edge*(6.04+rand()*4.92);
          for(let j=0;j<6;j++) b(0xffffff,x+rand()*1.42-.71,.005,z+rand()-.5,.31+rand()*.78,.002,.21+rand()*.46,0,.19+rand()*.42);
        }
      }
    }
    b(0xffffff,.12,.005,.29,11,.002,.07);
    for(let i=-27;i<=27;i++) b(0xffffff,i*.2,.005,.14,.018,.002,.32,0,.5);
  });
  blocks(scene,box,mat,b=>{
    // A rope of stepped pennants in the opening above the two grandstands.
    for(let i=-8;i<=8;i++){
      const x=i*.52, y=2.71+.0125*i*i;
      b(0x6e4936,x,y,-13.32,.56,.04,.036,0,0,i*.047);
      const c=[0xffbd26,0xf34529,0x27bfe3,ice][(8+i)%4];
      for(let j=0;j<4;j++) b(c,x,y-.057-j*.104,-13.31,.43-j*.103,.119,.06);
    }
  });
  const championship=blocks(scene,box,mat,b=>{
    for(const s of [-1,1]){
      // Laurels sit in the runoff, beyond the playable white singles lines.
      for(const end of [-1,1]){
        for(let i=0;i<5;i++){
          const x=s*(2.08+i*.39),z=end*(10.64-.022*i*i);
          b(0xffd178,x,.012,z,.42,.013,.104,0,-end*s*(.52+i*.06));
          b(0xf3b04f,x,.012,z+end*.212,.38,.013,.097,0,end*s*.26);
        }
      }
      b(0x422862,s*3.32,1.52,-12.29,.57,2.66,.18);
      b(gold,s*3.32,2.8,-12.29,.72,.16,.23);
      b(gold,s*3.32,1.78,-12.14,.36,.36,.15,0,0,PI/4);
    }
  });
  const courtSets=[
    [0x328859,0x237bac,0x2276a5], [0x258358,0x137f98,0x137a94],
    [0x35855d,0x276ea0,0x24699b], [0x367664,0x3470ac,0x306ba5],
    [0x246c60,0x265c92,0x295f96], [0x396e70,0x415d9b,0x3e5995]
  ];
  let previous=-1;
  const tint=new T.Color();
  return stage=>{
    if(stage===previous)return;
    previous=stage;
    const colors=courtSets[clamp(Math.floor((stage-1)/10),0,5)];
    for(let i=0;i<=10;i++) court.setColorAt(i,tint.set(i?colors[1+(i-1)%2]:colors[0]));
    court.instanceColor.needsUpdate=true;
    crown.visible=stage>30;
    championship.visible=stage===30||stage>=55;
    // The extra row of spectators rises behind the first in the title rounds.
    crowd.count=stage>=30?crowd.instanceMatrix.count:crowd.instanceMatrix.count/2;
    grove.position.y=stage>30?.15:0;
  };
}

const up = new V(0,1,0), axis = new V();
function bone(part,a,b) {
  axis.subVectors(b,a);
  part.position.lerpVectors(a,b,.5);
  part.scale.y=max(.001,axis.length());
  part.quaternion.setFromUnitVectors(up,axis.normalize());
}

function makeRacket(root,piece,fox) {
  const racket=add(root,new T.Group());
  const hoop=new T.TorusGeometry(.32,.058,6,32);
  const paint=new T.BufferAttribute(new Float32Array(hoop.attributes.position.count*3),3);
  hoop.setAttribute('color',paint);
  const rim=add(racket,new T.Mesh(hoop,new T.MeshStandardMaterial({vertexColors:true,roughness:.32})));
  rim.scale.y=1.19;
  piece(racket,b=>{
    b(ink,0,-.667,0,.093,.418,.094);
    b(ice,0,-.86,0,.138,.077,.14);
    for(const sign of [-1,1]) b(fox?0xf4522c:0x3362cd,sign*.081,-.452,0,.072,.264,.077,0,0,-sign*.52);
  });
  const strings=piece(racket,b=>{
    for(let i=-3;i<=3;i++){
      const n=i*.079,l=2*Math.sqrt(.32*.32-n*n);
      b(ice,n,0,0,.019,l*1.19,.022);
      b(ice,0,n*1.19,0,l,.019,.022);
    }
  });
  const tint=new T.Color();
  let kitId=-1;
  function equip(id){
    if(id===kitId)return;
    kitId=id;
    const accent=[0xffaa29,0xf4faff,0x16526b,0xffb7f8,0xffffff,0x13b7ff];
    for(let i=0;i<paint.count;i++){
      const u=hoop.attributes.uv.getX(i);
      const stripe=(u*(id===1?6:3)+.05)%1<.19;
      const color=id===4?rainbow[Math.floor(u*8)%8]:stripe?accent[id]:frames[id];
      tint.set(color);
      paint.setXYZ(i,tint.r,tint.g,tint.b);
    }
    paint.needsUpdate=true;
    strings.scale.set(id===2?1.17:id===1?.91:1,id===1?1.12:1,1);
    strings.rotation.z=id===3?.54:0;
    rim.scale.set(strings.scale.x,1.19*strings.scale.y,1);
  }
  return {racket,rim,equip};
}

function releaseArt(scene){
  const resources=new Set();
  scene.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.geometry)resources.add(o.geometry);
    if(o.material)resources.add(o.material);
  });
  for(const resource of resources)resource.dispose();
  scene.clear();
}

// The five equipment thumbnails are rendered from the same mesh as the
// match. Only the bounded set of transparent images survives closing the kit.
let previewImages;
export function racketPreviews(){
  if(previewImages)return previewImages;
  const scene=new T.Scene();
  let renderer;
  try{
    const canvas=document.createElement('canvas');
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setSize(184,240,false);
    const camera=new T.OrthographicCamera(-.594,.594,.775,-.775,.1,10);
    camera.position.z=3;
    scene.add(new T.HemisphereLight(0xffffff,0xd4e2ff,1.75));
    add(scene,new T.DirectionalLight(0xffecce,2.56),-2,4,6);
    const metal=new T.MeshStandardMaterial({roughness:.46,vertexColors:true});
    const geo=cutBlock();
    const {racket,equip}=makeRacket(scene,(root,paint)=>blocks(root,geo,metal,paint),true);
    racket.position.set(.096,.174,0);
    racket.rotation.set(.06,-.19,-.47);
    const images=[];
    for(let i=0;i<5;i++){
      equip(i);
      renderer.render(scene,camera);
      const png=canvas.toDataURL('image/png');
      if(!png.startsWith('data:image/png;')||renderer.getContext().isContextLost())return [];
      images.push(png);
    }
    previewImages=Object.freeze(images);
    return previewImages;
  }catch(error){
    console.warn('Racket preview unavailable',error);
    return [];
  }finally{
    releaseArt(scene);
    renderer?.dispose();
    renderer?.forceContextLoss();
  }
}

function athlete(scene,geo,mat,fox,shadow) {
  // The rig looks along local +Z. Both players are right-handed.
  const root=add(scene,new T.Group()),dir=fox?-1:1;
  root.rotation.y=fox?PI:0;
  const size=fox?1.075:1.17;
  root.scale.setScalar(size);
  const piece=(parent,paint)=>blocks(parent,geo,mat,paint);
  const fur=fox?0xff771a:0x9796a4,tip=fox?0x4f2826:0x313045;
  const shirt=fox?0x05acc3:0xef4630,scarf=fox?0x1554e5:0x353477;
  const body=piece(root,b=>{
    b(shirt,0,.26,0,.64,.61,.48);
    b(ice,0,.015,0,.66,.19,.48);
    b(scarf,0,.55,0,.78,.18,.61);
    for(const s of [-1,1]) b(ice,s*.3,.27,0,.06,.46,.49,0,0,-s*.14);
    b(gold,0,.57,.32,.17,.17,.07,0,0,.78);
    b(ice,0,.25,.25,.18,.17,.04);
    b(scarf,0,.491,-.311,.226,.201,.102,0,0,.38);
    b(ice,0,.23,-.249,.279,.222,.038);
    b(shirt,0,.23,-.274,.069,.164,.021,0,0,-.09);
  });
  const head=piece(body,b=>{
    const parts=fox?foxHead():raiderFace('raccoon',fur,{light:ice,iris:0x149db7,stern:true});
    for(const [color,x,y,z,w,h,d,roll=0] of parts)
      b(color,x,y+.06,z,w,h,d,0,0,roll);
    for(const sign of [-1,1]){
      if(!fox){
        b(fur,sign*.421,.469,0,.276,.326,.301,0,0,-sign*.22);
        b(tip,sign*.439,.486,.152,.166,.167,.055,0,0,-sign*.22);
        b(tip,sign*.395,.121,.362,.19,.226,.082,0,0,-sign*.24);
        b(ice,sign*.304,.271,.368,.24,.059,.042,0,0,sign*.19);
      }
      // The near player faces away during rallies. Keep the ear markings
      // and the scarf knot visible from behind the baseline.
      b(fox?0xea520c:tip,sign*.392,.407,-.194,.179,.174,.103,0,0,-sign*.22);
    }
    if(fox){
      b(0xf75f10,0,.135,-.425,.918,.155,.042);
      b(0xffb531,-.045,.162,-.458,.096,.195,.03,0,0,-.49);
      b(gold,.019,.078,-.459,.131,.061,.033);
      b(gold,.046,.01,-.46,.066,.119,.033,0,0,-.46);
    }
  });
  head.position.y=1.035;
  const tail=piece(body,b=>{
    for(let i=0;i<5;i++){
      const w=fox?[.27,.37,.43,.37,.27][i]:.34;
      b(fox?(i===4?ice:fur):(i%2?tip:fur),0,i*.112,-.12-i*.166,w,w,.258,.42);
    }
  });
  tail.position.set(.11,.054,-.17);
  const streamer=piece(body,b=>{
    for(let i=0;i<4;i++) b(i%2?0x0469fb:scarf,.16+i*.2,.018*sin(i*2),-.1-i*.11,.28,.18,.26,0,.39,-.18*cos(i));
    b(gold,.88,.02,-.49,.235,.24,.123,0,0,PI*.25);
    b(gold,.88,.02,-.49,.16,.25,.18);
  });
  streamer.position.set(.17,.54,-.24);
  streamer.visible=fox;
  const feet=[-1,1].map(sign=>({
    sign,hip:new V(),knee:new V(),ankle:new V(),
    upper:piece(root,b=>b(fur,0,0,0,.234,1.04,.251)),
    lower:piece(root,b=>b(tip,0,0,0,.214,1,.221)),
    shoe:piece(root,b=>{
      b(ice,0,.129,.055,.312,.201,.449);
      b(shirt,0,.059,.054,.32,.079,.46);
      b(ice,0,.029,.054,.325,.051,.469);
      b(scarf,0,.143,-.162,.261,.082,.054);
      for(const z of [.088,.168])b(shirt,0,.239,z,.18,.024,.029);
    })
  }));
  const arms=[-1,1].map(sign=>({
    sign,shoulder:new V(),elbow:new V(),hand:new V(),
    upper:piece(root,b=>{
      b(fur,0,0,0,.204,1.06,.205);
      b(shirt,0,-.25,0,.287,.6,.277);
      b(ice,0,.056,0,.276,.116,.272);
    }),
    lower:piece(root,b=>{
      b(fur,0,0,0,.216,1.06,.22);
      b(fox?gold:scarf,0,.27,0,.279,.46,.284);
    }),
    paw:piece(root,b=>{
      b(fox?0xec7214:tip,0,0,0,.256,.257,.251);
      for(const x of [-.076,.076])b(fox?gold:ice,x,.029,-.122,.104,.154,.067);
      b(fox?0xffc920:ice,.075,.07,.08,.153,.177,.135);
    })
  }));
  const {racket,rim,equip}=makeRacket(root,piece,fox);
  const shade=shadow(.77,.48,.32),feetShadow=shadow(.47,.28,.25);
  const hit=new V(),target=new V(),dirVec=new V(),grip=new V();
  const view=new V(),inverse=new T.Quaternion();
  let stride=0,lastX,lastZ,lean=0,velocityX=0,velocityZ=0;
  return (s,p,dt,spacing)=>{
    const swing=p.swing??99;
    const dx=p.x-(lastX??p.x),dz=(p.z-(lastZ??p.z))*spacing;
    const distance=hypot(dx,dz);
    // One gait cycle follows 1.65 world units. A support foot subtracts
    // the body's travel during stance, then eases forward on the lifted leg.
    const cycle=1.65;
    if(dt===0&&distance>0 || distance>2 || s.phase==='serve'){
      stride=lean=velocityX=velocityZ=0;
    }else{
      stride=(stride+distance/cycle)%1;
      const acceleration=1-Math.exp(-dt*27);
      velocityX=mix(velocityX,p.vx||0,acceleration);
      velocityZ=mix(velocityZ,(p.vz||0)*spacing,acceleration);
    }
    lastX=p.x; lastZ=p.z;
    const vx=velocityX*dir,vz=velocityZ*dir;
    const speed=hypot(vx,vz),run=min(1,speed*.32);
    const t=s.reduced?0:s.time;
    const wave=sin(stride*2*PI)*run;
    const finish=s.phase==='point'||s.phase==='end';
    const won=finish&&s.winner===(fox?'player':'opponent');
    const receive=s.phase==='flight'&&s.flight.player!==fox;
    const wind=receive?clamp(1-hypot(p.x-s.ball.x,p.z-s.ball.z)/3.7,0,1):0;
    const follow=swing<.36?sin(Math.pow(max(0,swing-.024)/.336,.78)*PI):0;
    const reach=1-T.MathUtils.smoothstep(swing,.03,.33);
    const effort=s.reduced?.34:1;
    const settle=finish?T.MathUtils.smoothstep(s.clock??1,0,.34):0;
    const bounce=won&&!s.reduced?max(0,sin((s.clock??0)*9))*.29:0;
    lean=mix(lean,clamp(vx*.051,-.32,.32),min(1,dt*16));
    root.position.set(p.x,bounce,p.z*spacing);
    root.rotation.y=(fox?PI:0)+(won&&fox?2.62*settle*effort:0);
    shade.position.set(p.x+.19,.03,p.z*spacing+.2);
    feetShadow.position.set(p.x,.035,p.z*spacing);
    const lift=(run*.064*abs(cos(stride*2*PI))+.021*sin(t*4.4))*effort;
    body.position.set(wave*.046,.552+lift-.091*wind,.02+follow*.12);
    body.rotation.set(.11+run*.16+(finish&&!won?.21*settle:0),lean+effort*(follow*.82-wind*.52),-lean*.57-wave*.056);
    head.rotation.set((fox?.045:-.41)-body.rotation.x*.74+(finish&&!won?.31:0),clamp((s.ball.x-p.x)*dir*.083,-.51,.51)-body.rotation.y*.8,.027*sin(t*3));
    tail.rotation.set(-.12+.1*sin(t*5),-.77+.24*wave+.13*sin(t*3.7),.13);
    streamer.rotation.set(.33+run*.51,.19+.21*sin(t*5)-lean,.05+.15*sin(t*7)+follow*.38);
    for(const f of feet){
      const sign=f.sign,phase=(stride+(sign>0?.5:0))%1;
      const travel=clamp((phase-.45)/.55,0,1);
      const step=(phase<.45?.225-phase:.45*T.MathUtils.smoothstep(travel,0,1)-.225)*cycle*run/size;
      const raised=sin(travel*PI)*run*.215;
      f.shoe.position.set(sign*(.237+wind*.052)+step*vx/max(speed,1)*.72,raised,step*vz/max(speed,1)+sign*follow*.098);
      f.shoe.rotation.y=lean+sign*.19;
      f.shoe.rotation.x=raised*.95;
      f.hip.set(body.position.x+sign*.181,body.position.y+.034,body.position.z);
      f.ankle.copy(f.shoe.position);f.ankle.y+=.16;
      f.knee.lerpVectors(f.hip,f.ankle,.5);f.knee.z+=.105+raised*.6+wind*.09;
      bone(f.upper,f.hip,f.knee);bone(f.lower,f.knee,f.ankle);
    }
    equip(fox?s.racket||0:5);
    rim.material.emissive.setRGB(1,.72,.2).multiplyScalar(max(0,1-swing/.14)*.71);
    const lifted=s.flight?.p.lift&&s.flight.player===fox;
    const volley=abs(p.z)<4.9;
    target.set(-1.03+.96*follow*effort,1.43+(lifted?.93:.42)*follow+.25*wind+.14*wave,.52-wind*.65+(volley?.93:.56)*follow);
    if(fox&&s.phase==='serve') target.set(-1.33,1.65,-.14);
    if(finish){
      target.set(-.98,mix(1.32,won?2.21:.55,settle),won?.12:.63);
    }else if(wind>0&&s.held){
      target.set(-1.16,1.27,.12);
    }
    if(reach>0){
      const c=p.contact||s.ball;
      hit.set((c.x-p.x)*dir,c.y,(c.z-p.z)*dir*spacing).divideScalar(size);
      target.lerp(hit,reach);
      target.x+=follow*.47*effort;
    }
    // Wrist follows the racket throat. Elbows flex between their actual sockets.
    dirVec.set(target.x+.45,target.y-.83,target.z-.21).normalize();
    grip.copy(target).addScaledVector(dirVec,-.714);
    racket.position.copy(target);
    racket.quaternion.setFromUnitVectors(up,dirVec);
    // Rotate the face around its grip at rest; during a stroke the string bed
    // turns through the contact plane without moving the wrist socket.
    view.set(0,.71,.704*dir).applyQuaternion(inverse.copy(racket.quaternion).invert());
    const openFace=Math.atan2(view.x,view.z);
    racket.rotateY(mix(openFace,.18+.24*follow,reach)+.16);
    for(const arm of arms){
      const sign=arm.sign;
      arm.shoulder.set(sign*.349,.383,0).applyQuaternion(body.quaternion).add(body.position);
      if(sign===-1) arm.hand.copy(grip);
      else arm.hand.set(.62+wind*.14,.807+.24*wave+.3*wind+(won?.93:0),.27-wave*.26-follow*.53);
      arm.elbow.lerpVectors(arm.shoulder,arm.hand,.5);
      arm.elbow.x+=sign*.122;
      arm.elbow.y-=.106;
      arm.elbow.z-=.131;
      bone(arm.upper,arm.shoulder,arm.elbow);
      bone(arm.lower,arm.elbow,arm.hand);
      arm.paw.position.copy(arm.hand);
    }
  };
}

// All cues belong to the supplied match clock. They do not schedule their
// own actions, reserve a hit, or infer the rival's next decision.
function courtCues(scene,camera,box){
  function glyph(parent,paint,color=0xffffff){
    const mat=new T.MeshBasicMaterial({color,transparent:true,depthWrite:false});
    return blocks(parent,box,mat,paint);
  }
  function arrow(){
    const root=add(scene,new T.Group());
    const track=glyph(root,b=>{
      for(let i=0;i<5;i++){
        const y=.3*i,w=.104+.012*i;
        b(0x134265,0,y,-.023,w+.08,.24,.02);
        b(ice,0,y,0,w,.17,.023);
      }
    });
    const tip=glyph(root,b=>{
      for(const sign of [-1,1]){
        b(0x124262,sign*.199,-.183,-.03,.237,.72,.051,0,0,sign*.78);
        b(0xffde60,sign*.199,-.183,.02,.143,.605,.047,0,0,sign*.78);
      }
    });
    return {root,track,tip};
  }
  const gestures=[arrow(),arrow()];
  const shifted=glyph(scene,b=>{
    for(const sign of [-1,1]){
      b(0x123146,sign*.19,0,.12,.24,.022,.62,0,-sign*.91);
      b(0xffd562,sign*.19,.017,.12,.127,.025,.55,0,-sign*.91);
    }
  });
  const volley=glyph(scene,b=>{
    for(const sign of [-1,1]){
      b(0x6df8ff,sign*.7,0,-.51,.44,.021,.083,0,-sign*.52);
      b(ice,sign*.24,0,-.66,.418,.021,.081,0,-sign*.12);
    }
  });
  const high=glyph(scene,b=>{
    for(const sign of [-1,1])for(let row=0;row<=1;row++){
      b(0x13335c,sign*.16,row*.27,-.018,.18,.53,.035,0,0,sign*.94);
      b(row?0xffda49:ice,sign*.16,row*.27,.021,.098,.43,.036,0,0,sign*.94);
    }
  });
  const opposing=new V();
  return (s,spacing)=>{
    const time=s.reduced?0:s.time;
    const returning=s.tutorialStep===2&&s.phase==='flight'&&!s.flight.player;
    for(let i=0;i<gestures.length;i++){
      const {root,tip,track}=gestures[i];
      root.visible=!s.aim&&((s.tutorialStep===1&&i===0)||returning);
      if(!root.visible)continue;
      const sign=i===0?-1:1;
      const phase=s.reduced?.5:(time*1.27)%1;
      root.position.set(returning?s.player.x+sign*.41:s.ball.x,1.56,(s.player.z-1.44)*spacing);
      root.quaternion.copy(camera.quaternion);
      if(returning)root.rotateZ(-sign*.69);
      root.scale.setScalar(returning?1.06:1.3);
      tip.position.y=1.74+phase*.56;
      tip.material.opacity=track.material.opacity=s.reduced?.98:.74+.25*sin(phase*PI);
    }
    const a=s.opponent;
    const pace=hypot(a.vx,a.vz);
    shifted.visible=!s.tutorialStep&&s.phase==='flight'&&!s.flight.player&&pace>.45;
    if(shifted.visible){
      // A small chevron traces *actual* pre-positioning, never an AI prediction.
      opposing.set(a.vx,0,a.vz*spacing).normalize();
      shifted.position.set(a.x,.09,a.z*spacing).addScaledVector(opposing,1.1);
      shifted.rotation.y=Math.atan2(-opposing.x,-opposing.z);
      shifted.material.opacity=.84+.14*sin(time*10);
    }
    volley.visible=s.phase==='flight'&&s.player.z<4.9;
    if(volley.visible){
      volley.position.set(s.player.x,.078,s.player.z*spacing-.41);
      volley.scale.x=s.racket===2?1.25:1;
    }
    const lifting=s.aim?.lift?s.aim:s.phase==='flight'&&s.landing?.lift&&!s.flight.bounced?s.landing:null;
    high.visible=!!lifting;
    if(high.visible){
      high.position.set(lifting.x,.79+.11*sin(time*7),lifting.z*spacing+.14);
      high.quaternion.copy(camera.quaternion);
    }
  };
}

function ballEffects(scene,camera,box,shadow) {
  const bright=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false});
  const ring=(parent,color,size,width,opacity=1)=>{
    const m=add(parent,new T.Mesh(new T.RingGeometry(size-width,size,40),bright(color,opacity)));
    m.rotation.x=-PI/2;
    return m;
  };
  const indicator=add(scene,new T.Group());
  ring(indicator,0x053b51,.63,.161,.9);
  ring(indicator,0xffec52,.58,.087);
  ring(indicator,0xffffff,.19,.105);
  const aim=add(scene,new T.Group());
  const cursor=blocks(aim,box,bright(0xffffff),b=>{
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
      b(0xffdfa3,i*.57,0,j*.43,.09,.045,.35);
      b(0xffdfa3,i*.43,0,j*.57,.35,.045,.09);
    }
    b(0xffefc5,0,0,0,.36,.05,.076); b(0xffefc5,0,0,0,.076,.05,.36);
  });
  const move=ring(scene,0x9affff,.406,.077);
  const halo=ring(scene,0x76faff,.84,.069);
  const ball=add(scene,new T.Group());
  const shell=add(ball,new T.Mesh(new T.SphereGeometry(.216,20,14),new T.MeshStandardMaterial({
    color:0xe3ff20,emissive:0x7e8b03,roughness:.9
  })));
  const border=add(ball,new T.Mesh(shell.geometry,new T.MeshBasicMaterial({color:0x152c47,side:T.BackSide})));
  border.scale.setScalar(1.35);
  const trim=add(ball,new T.Mesh(shell.geometry,new T.MeshBasicMaterial({color:0xffffff,side:T.BackSide})));
  trim.scale.setScalar(1.17);
  const seamPoints=Array.from({length:32},(_,i)=>{
    const a=i*PI/16,h=sin(a*2)*.67;
    return new V(.217*cos(a)*cos(h),.217*sin(h),.217*sin(a)*cos(h));
  });
  add(ball,new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(seamPoints,true),48,.019,4,true),
    new T.MeshBasicMaterial({color:0xffffeb})));
  // Preserve the ball silhouette when it passes behind the near player's
  // head. Back faces first, then the yellow surface and the stitched seam.
  ball.renderOrder=10;
  [border,trim,shell,ball.children[3]].forEach((part,i)=>{
    part.renderOrder=10+i;
    part.material.depthFunc=i<3?T.AlwaysDepth:T.LessEqualDepth;
    part.material.depthWrite=i===2;
  });
  const shade=shadow(.286,.246,.82);
  const vertical=add(scene,new T.InstancedMesh(box,bright(0xe9fcfe,.69),7));
  vertical.frustumCulled=false;
  const winner=ring(scene,0xffc747,1.04,.114);
  const history=Array.from({length:10},()=>new V());
  const tails=[0xffff90,0xffcc36,0xff8649,0xff4b5d,0xfc51cb,0xa181ff,0x38bdff,0x48fddd,0x8aff53];
  const trail=new T.InstancedMesh(new T.SphereGeometry(1,7,4),bright(0xffffff,.53),tails.length);
  scene.add(trail);trail.frustumCulled=false;
  const temp=new T.Object3D(),tint=new T.Color();
  const pulse=ring(scene,0xfff8ad,.76,.081);
  const burst=add(scene,new T.InstancedMesh(box,bright(0xffef8c),10));
  burst.frustumCulled=false;
  let lastFlight;
  const offscreen=add(scene,new T.Mesh(new T.ConeGeometry(.195,.45,4),bright(0xfff983)));
  offscreen.material.depthTest=false;
  offscreen.renderOrder=3;
  const screenPoint=new V();
  return (s,dt,spacing)=>{
    const b=s.ball,flight=s.flight;
    const time=s.reduced?0:s.time;
    const m=s.reason==='net'?null:s.landing;
    indicator.visible=!!m;
    if(m){
      indicator.position.set(m.x,.055,m.z*spacing);
      const remaining=flight?clamp(1-flight.t/flight.duration,0,1):0;
      indicator.scale.setScalar(s.reduced?1:1+remaining*.41+.052*sin(time*8));
      indicator.children[1].material.color.set(abs(m.x)>5?0xff6347:0xffec52);
    }
    aim.visible=!!s.aim;
    if(s.aim){
      aim.position.set(s.aim.x,.08,s.aim.z*spacing);
      cursor.material.color.set(abs(s.aim.x)>5?0xff795b:0xffffff);
      cursor.rotation.y=s.aim.lift?PI/4:0;
    }
    move.visible=!!s.move&&s.phase==='flight';
    if(s.move)move.position.set(s.move.x,.048,s.move.z*spacing);
    halo.position.set(s.player.x,.045,s.player.z*spacing);
    halo.material.opacity=s.held?.98:.48;
    ball.position.set(b.x,max(.216,b.y),b.z*spacing);
    screenPoint.copy(ball.position).project(camera);
    offscreen.visible=abs(screenPoint.x)>.971||abs(screenPoint.y)>.975;
    if(offscreen.visible){
      const x=clamp(screenPoint.x,-.935,.935),y=clamp(screenPoint.y,-.95,.95);
      offscreen.position.set(x,y,screenPoint.z).unproject(camera);
      offscreen.quaternion.copy(camera.quaternion);
      offscreen.rotateZ(Math.atan2(y-screenPoint.y,x-screenPoint.x)+PI/2);
    }
    ball.rotation.set(2*time,4*time,6*time);
    const scale=1+min(.36,b.y*.055);
    ball.scale.setScalar(scale);
    shade.position.set(b.x,.041,b.z*spacing);
    const spread=1+min(.58,b.y*.12);
    shade.scale.set(.286*spread,.246*spread,1);
    shade.material.opacity=.84-min(.22,b.y*.043);
    vertical.visible=b.y>2.5&&s.phase==='flight'&&!!flight?.p.lift;
    if(vertical.visible){
      for(let i=0;i<vertical.count;i++){
        temp.position.set(b.x,.22+i*(b.y-.53)/7,b.z*spacing);
        temp.rotation.set(0,0,0);
        temp.scale.set(.057,.124,.057);
        temp.updateMatrix();
        vertical.setMatrixAt(i,temp.matrix);
      }
      vertical.instanceMatrix.needsUpdate=true;
    }
    winner.visible=!!s.winner&&(s.phase==='point'||s.phase==='end');
    if(winner.visible){
      const who=s[s.winner];
      winner.position.set(who.x,.077,who.z*spacing);
      winner.scale.setScalar(s.reduced?1:.79+.31*T.MathUtils.smoothstep(s.clock||0,0,.32));
    }
    if(!flight||flight!==lastFlight) for(const v of history)v.copy(ball.position);
    lastFlight=flight;
    trail.visible=!s.reduced&&s.phase==='flight'&&!s.held;
    if(trail.visible&&dt>0){
      history.unshift(history.pop().copy(ball.position));
      for(let i=0;i<tails.length;i++){
        const a=history[i],b=history[i+1],r=.145*(1-i*.106);
        temp.position.lerpVectors(a,b,.5);
        temp.scale.set(r,max(.001,a.distanceTo(b)*.78),r);
        temp.quaternion.setFromUnitVectors(up,axis.subVectors(a,b).normalize());
        temp.updateMatrix();
        trail.setMatrixAt(i,temp.matrix);
        trail.setColorAt(i,tint.set(s.racket===4&&flight.player?tails[i]:flight.p.lift?0xffd243:0xf4ff6d));
      }
      trail.instanceMatrix.needsUpdate=true;
      trail.instanceColor.needsUpdate=true;
    }
    const hitter=s.player.swing<s.opponent.swing?s.player:s.opponent;
    const age=hitter.swing,point=hitter.contact;
    const bounce=flight?.bounced?flight.t-flight.duration:99;
    const stroke=point&&age<.26&&age<bounce;
    pulse.visible=!!stroke||!!m&&bounce<.26;
    burst.visible=!!stroke&&!s.reduced;
    if(pulse.visible){
      const a=(stroke?age:bounce)/.26;
      if(stroke){
        pulse.position.set(point.x,point.y,point.z*spacing);
        pulse.quaternion.copy(camera.quaternion);
      }else{
        pulse.position.set(m.x,.065,m.z*spacing);
        pulse.rotation.set(-PI/2,0,0);
      }
      pulse.material.opacity=1-a;
      pulse.scale.setScalar(s.reduced?.61:.33+a);
      if(burst.visible){
        burst.material.opacity=1-a;
        for(let i=0;i<10;i++){
          const rad=i*PI/5,r=(.31+a*.72)*(i%2?1:.84);
          temp.position.set(r*cos(rad),r*sin(rad),0).applyQuaternion(camera.quaternion).add(pulse.position);
          temp.scale.set(.224*(1-a),.067,.068);
          temp.quaternion.copy(camera.quaternion);
          temp.rotateZ(rad); temp.updateMatrix();
          burst.setMatrixAt(i,temp.matrix);
        }
        burst.instanceMatrix.needsUpdate=true;
      }
    }
  };
}

export function createScene(canvas) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
  renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene();
  scene.background=new T.Color(0xa1dbdf);
  const camera=new T.PerspectiveCamera(30,1,.5,155);
  const box=new T.BoxGeometry(),bevel=cutBlock();
  const matte=new T.MeshStandardMaterial({roughness:.83});
  const cloth=new T.MeshStandardMaterial({roughness:.79,vertexColors:true});
  const disk=contactDisk();
  const shadow=(w,d,opacity)=>{
    const shade=add(scene,new T.Mesh(disk,new T.MeshBasicMaterial({color:0x06243d,vertexColors:true,transparent:true,opacity,depthWrite:false})));
    shade.rotation.x=-PI/2;
    shade.scale.set(w,d,1);
    return shade;
  };
  scene.add(new T.HemisphereLight(0xfff9ed,0x93c7ed,1.82));
  const sun=add(scene,new T.DirectionalLight(0xffedce,2.42),-8,14,-5);
  add(scene,new T.DirectionalLight(0xd5f3ff,.97),3,4,8);
  const deck=add(scene,new T.Group());
  const park=buildPark(deck,box,matte);
  const player=athlete(scene,bevel,cloth,true,shadow);
  const opponent=athlete(scene,bevel,cloth,false,shadow);
  const cues=courtCues(scene,camera,box);
  const effects=ballEffects(scene,camera,box,shadow);
  let width=0,height=0,dpr=0,lastTime=0,disposed=false,lost=false;
  const onLost=e=>{e.preventDefault();lost=true;};
  const onRestored=()=>{lost=false;width=0;};
  canvas.addEventListener('webglcontextlost',onLost);
  canvas.addEventListener('webglcontextrestored',onRestored);

  function fit(rect) {
    const ratio=min(2,window.devicePixelRatio||1);
    if(!rect.width||!rect.height)return false;
    if(width===rect.width&&height===rect.height&&ratio===dpr)return true;
    width=rect.width; height=rect.height; dpr=ratio;
    renderer.setDrawingBufferSize(Math.round(width),Math.round(height),ratio);
    const aspect=width/height;
    // Use greater spacing between court markings in tall layouts. This is a
    // world-space pitch parameter, shared with picking and every moving pivot.
    // Neither lens pixels nor character proportions are scaled asymmetrically.
    const pitch=clamp(.445/aspect,.445,.69);
    const depth=Math.sqrt(1-pitch*pitch);
    const spacing=deck.scale.z=clamp(.836*6.04*1.185/(10*pitch*aspect),1,2.08);
    const distance=spacing*depth*10/.185;
    const h=max(6.04/aspect/.815,10*spacing*pitch/.815+1.52*clamp((aspect-.55)*3.6,0,1));
    camera.aspect=aspect;
    camera.fov=Math.atan(h/distance)*360/PI;
    camera.position.set(0,pitch*distance,depth*distance);
    camera.lookAt(0,0,0);
    // Keep the near baseline and both feet in frame with a shifted lens.
    const offset=10*spacing*pitch/(h*.815)-.914;
    camera.setViewOffset(width,height,0,offset*height*.5,width,height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    return true;
  }
  const ray=new T.Raycaster(),ground=new T.Plane(new V(0,1,0),0),where=new V();
  function pick(x,y){
    const rect=canvas.getBoundingClientRect();
    if(disposed||lost||!fit(rect))return null;
    ray.setFromCamera({x:2*(x-rect.left)/width-1,y:1-2*(y-rect.top)/height},camera);
    ray.ray.intersectPlane(ground,where);
    return {x:where.x,z:where.z/deck.scale.z};
  }
  function draw(s){
    if(disposed||lost||!fit(canvas.getBoundingClientRect()))return;
    const dt=clamp(s.time-lastTime,0,.1);
    lastTime=s.time;
    park(s.stage);
    sun.color.set(s.stage>=31?0xffdfb3:0xfff1dc);
    player(s,s.player,dt,deck.scale.z);
    opponent(s,s.opponent,dt,deck.scale.z);
    cues(s,deck.scale.z);
    effects(s,dt,deck.scale.z);
    renderer.render(scene,camera);
  }
  function stats(){
    const {render,memory}=renderer.info;
    return {revision:T.REVISION,calls:render.calls,triangles:render.triangles,
      geometries:memory.geometries,textures:memory.textures,width,height,dpr,lost,disposed};
  }
  function dispose(){
    if(disposed)return;
    disposed=true;
    canvas.removeEventListener('webglcontextlost',onLost);
    canvas.removeEventListener('webglcontextrestored',onRestored);
    releaseArt(scene);
    renderer.dispose();
  }
  return {draw,pick,stats,dispose};
}
