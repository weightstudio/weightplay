import {otterHead} from './otter.mjs?v=0aa088cbc77a&wp-media=35fe474aac7c8617';

const fur=0xa46039,shade=0x6a392d,cream=0xffe1ae,nose=0x281823,iris=0x14213a;
const metal=0xffb42b,glass=0x00c1eb,coat=0x078c98,trim=0x7af3df,coral=0xff6044;

export function noriHead(){
  const parts=otterHead({fur,shade,cream,nose,iris,metal,glass});
  for(const s of [-1,1]){
    parts.push([cream,s*.226,.053,.399,.209,.245,.044],
      [0x0787b9,s*.228,-.022,.461,.09,.052,.022],
      [0xfffcef,s*.285,-.197,.501,.05,.026,.018],
      [0xfffcef,s*.212,-.23,.501,.042,.027,.018]);
  }
  parts.push([shade,0,-.352,.481,.19,.092,.052],[0xff7664,0,-.377,.506,.116,.04,.021]);
  return parts;
}

// Bubble tools deliberately float outside the paws. Separate them for rig tests.
export function noriPose(root,frame,bubble){
  const wind=frame===1,cast=frame===2;
  for(const side of [-1,1]){
    const leg=root.child(side*.193,.377,side*.046,cast?side*.22:0);
    leg.box(0,-.109,0,.26,.32,.255,fur);
    leg.box(0,-.29,.046,.285,.14,.39,shade);
    for(const x of [-.085,0,.085])leg.box(x,-.289,.214,.074,.117,.093,fur);
  }
  const body=root.child(0,.385,0,cast?.13:wind?-.1:0,wind?.18:cast?-.15:0);
  body.box(0,.287,0,.639,.66,.49,coat);
  body.box(0,.235,.225,.32,.53,.09,cream);
  body.box(0,.585,.03,.69,.14,.51,trim);
  body.box(0,.639,.042,.705,.092,.52,coat);
  for(const s of [-1,1]){
    body.box(s*.194,.265,.274,.048,.529,.063,trim);
    body.box(s*.245,.04,.178,.169,.145,.224,0x146270);
  }
  body.box(0,.323,.314,.074,.753,.067,shade,0,0,.62);
  body.box(-.081,.433,.361,.145,.145,.06,metal,0,0,.785);
  body.box(-.081,.433,.395,.081,.081,.025,shade,0,0,.785);
  body.box(.137,.19,.356,.044,.246,.065,coral);
  body.box(.138,.201,.36,.165,.042,.061,coral);
  body.box(.206,.218,.36,.04,.109,.059,coral);
  const head=body.child(0,1.011,.009,-.095,.084,cast?-.11:wind?.116:-.075);
  for(const [c,x,y,z,w,h,d] of noriHead())head.box(x,y,z,w,h,d,c);
  for(let i=0;i<5;i++){
    body.box(.219+i*.137,.019+i*i*.023,-.24-i*.115,.219,.218,.222,i===4?trim:i===3?coat:fur);
  }
  for(const s of [-1,1]){
    const arm=body.child(s*.322,.403,0,-.12,-s*(cast?.56:wind?.25:.29),s*(cast?-.06:wind?.42:s<0?.13:-.24));
    const b=(x,...values)=>arm.box(s*x,...values);
    b(.125,0,0,.32,.24,.266,coat);
    b(.226,0,0,.122,.309,.328,0x0e7386);
    b(.271,0,0,.055,.321,.34,trim);
    b(.379,.014,0,.186,.156,.201,fur);
    b(.36,.062,.091,.11,.092,.081,shade);
    const tool=arm.child(s*(cast?.59:.47),cast?.29:.214,.031,0,.21,.13);
    bubble(tool,.155);
    bubble(tool.child(s*.129,.138,.011),.066);
  }
}

// Geometry and material belong to the host. Dispose the instance buffers with it.
export function explorerHead(T,geometry,material){
  const parts=noriHead();
  const face=new T.InstancedMesh(geometry,material,parts.length);
  const matrix=new T.Matrix4();
  parts.forEach(([tint,x,y,z,w,h,d],index)=>{
    face.setMatrixAt(index,matrix.makeScale(w,h,d).setPosition(x,y,z));
    face.setColorAt(index,new T.Color(tint));
  });
  face.receiveShadow=true;
  face.computeBoundingSphere();
  return face;
}
