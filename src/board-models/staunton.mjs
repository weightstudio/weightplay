import * as T from '../vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';

// Bake static decorations once per rank. Each square still owns its transform,
// raycast ancestry and animation. The two sides share the same GPU buffers.
function combine(shapes) {
  const positions=[], normals=[], indices=[];
  for(const g of shapes){
    const offset=positions.length/3;
    positions.push(...g.attributes.position.array);
    normals.push(...g.attributes.normal.array);
    if(g.index)for(const i of g.index.array)indices.push(offset+i);
    else for(let i=0;i<g.attributes.position.count;i++)indices.push(offset+i);
    g.dispose();
  }
  const result=new T.BufferGeometry();
  result.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  result.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  result.setIndex(indices);
  return result;
}

function turned(points,segments=28){
  return new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),segments);
}
function ring(radius,y,tube=.012){
  return new T.TorusGeometry(radius,tube,6,28).rotateX(Math.PI/2).translate(0,y,0);
}
function bead(radius,x,y,z){
  return new T.SphereGeometry(radius,12,8).translate(x,y,z);
}
function carve(shape,depth,bevel){
  return new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,curveSegments:6,
    bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:bevel,bevelThickness:bevel})
    .translate(0,0,-depth/2+bevel);
}
function block(w,h,d){
  const x=w/2-.009,y=h/2-.009,s=new T.Shape();
  s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);s.closePath();
  return carve(s,d,.009);
}
function steed(body,gold){
  const s=new T.Shape();
  s.moveTo(-.205,.005);
  s.bezierCurveTo(-.24,.25,-.20,.49,-.124,.62);
  s.quadraticCurveTo(-.08,.71,-.11,.841);
  s.quadraticCurveTo(-.01,.83,.036,.72);
  s.quadraticCurveTo(.15,.71,.195,.62);
  s.bezierCurveTo(.23,.56,.31,.515,.31,.43);
  s.quadraticCurveTo(.30,.36,.22,.37);
  s.quadraticCurveTo(.16,.40,.105,.47);
  s.quadraticCurveTo(.05,.38,.071,.29);
  s.bezierCurveTo(.075,.18,.15,.10,.19,.005);s.closePath();
  const head=carve(s,.33,.04),p=head.attributes.position;
  for(let i=0;i<p.count;i++){
    const cheek=.04*Math.exp(-((p.getX(i)-.07)**2/.012+(p.getY(i)-.54)**2/.025));
    p.setZ(i,p.getZ(i)+Math.sign(p.getZ(i))*cheek);
  }
  head.computeVertexNormals();body.push(head.translate(0,.337,0));
  for(const side of [-1,1]){
    gold.push(bead(.032,.136,.982,side*.176));
    const line=new T.CatmullRomCurve3([
      new T.Vector3(-.107,1.03,side*.15),new T.Vector3(-.159,.86,side*.167),
      new T.Vector3(-.19,.66,side*.16),new T.Vector3(-.19,.487,side*.167)]);
    gold.push(new T.TubeGeometry(line,10,.014,6,false));
  }
  for(let i=0;i<5;i++)body.push(new T.SphereGeometry(.088,10,6)
    .scale(1,1.34,1.22).translate(-.164-.038*i+.004*i*i,.962-.107*i,0));
}

function sculpt(type){
  const collar={p:.452,n:.36,b:.826,r:.706,q:.856,k:.934}[type];
  const profile=[[0,0],[.296,0],[.327,.021],[.337,.065],[.327,.105],
    [.297,.137],[.245,.167],[.222,.193],[.214,.225]];
  if(type==='n')profile.push([.188,.274],[.244,.31],[.245,.354],[.217,.381],[0,.381]);
  else{
    const waist=type==='r'?.159:.115;
    profile.push([.175,.268],[waist+.015,.27+(collar-.27)*.42],
      [waist,collar-.094],[.131,collar-.061],[.188,collar-.033],
      [.198,collar],[.177,collar+.029],[0,collar+.029]);
  }
  const body=[turned(profile)],gold=[ring(.314,.126,.014)];
  if(type==='p')body.push(new T.SphereGeometry(.184,20,12).translate(0,.597,0));
  if(type==='n')steed(body,gold);
  if(type==='b'){
    body.push(new T.SphereGeometry(.192,24,16).scale(.94,1.49,1).translate(0,.97,0));
    const seam=[];
    for(let i=0;i<=12;i++){
      const a=-.24+i*.119;
      seam.push(new T.Vector3(.18*.62*Math.sin(a),.97+.286*.785*Math.sin(a),.192*Math.cos(a)));
    }
    gold.push(new T.TubeGeometry(new T.CatmullRomCurve3(seam),12,.017,6,false),bead(.054,0,1.269,0));
  }
  if(type==='r'){
    body.push(turned([[0,.66],[.205,.66],[.244,.712],[.269,.815],[.269,.86],[.158,.86],[.158,.796],[0,.796]]));
    for(let i=0;i<6;i++)body.push(block(.144,.149,.11).translate(0,.911,.201).rotateY(i*Math.PI/3));
    gold.push(ring(.253,.746));
  }
  if(type==='q'){
    body.push(turned([[0,.85],[.15,.85],[.181,.946],[.247,1.044],[.236,1.072],[0,1.072]]));
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4;
      body.push(new T.ConeGeometry(.078,.178,8).rotateX(.33).translate(0,1.114,.187).rotateY(angle));
      gold.push(bead(.036,0,1.188,.213).rotateY(angle));
    }
    gold.push(ring(.189,.955),bead(.093,0,1.119,0));
  }
  if(type==='k'){
    body.push(turned([[0,.93],[.155,.93],[.216,1.059],[.231,1.1],[.213,1.13],[.109,1.151],[0,1.151]]),
      block(.087,.322,.091).translate(0,1.286,0),block(.286,.089,.091).translate(0,1.341,0));
    gold.push(ring(.172,1.14,.012),ring(.219,1.063,.017),bead(.038,0,1.341,.043),bead(.038,0,1.341,-.043));
  }
  return [combine(body),combine(gold)];
}

export function stauntonPiece(cache,materials,type,color){
  const keys=['body-'+type,'inlay-'+type];
  if(!cache.has(keys[0])){
    sculpt(type).forEach((geometry,i)=>cache.set(keys[i],geometry));
  }
  const group=new T.Group();
  for(const [i,material] of [color==='w'?materials.ivory:materials.dark,materials.gold].entries()){
    const mesh=new T.Mesh(cache.get(keys[i]),material);
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  if(type==='n'&&color==='b')group.rotation.y=Math.PI;
  return group;
}
