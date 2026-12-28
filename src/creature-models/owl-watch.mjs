import {owlHead} from './orla.mjs?v=89422d509f32&wp-media=136bdf31551c6ca0';

// Match the four uniforms. Pitch only the face towards the board camera,
// leaving the game's original nod, wing and locomotion pivots independent.
const uniforms={
  listener:[0x765a78,0x3347a7,0x57ebd2,-.29],
  conductor:[0x905237,0x293c93,0x75e6ce,-.49],
  postmaster:[0x373365,0x3852ae,0xff7661,-.14],
  navigator:[0x60478b,0x42368b,0x8df6ff,-.39]
};
export function watchHead(T,geometry,material,role,size,y=0){
  const [feather,cap,stone,pitch]=uniforms[role];
  const tint=new Map([[0x814536,feather],[0x2635ab,cap],[0x61f1ff,stone]]);
  const parts=owlHead();
  const head=new T.InstancedMesh(geometry,material,parts.length);
  const pose=new T.Matrix4(),color=new T.Color();
  parts.forEach(([c,x,h,z,w,height,d],i)=>{
    head.setMatrixAt(i,pose.makeScale(w,height,d).setPosition(x,h,z));
    head.setColorAt(i,color.setHex(tint.get(c)??c));
  });
  head.scale.setScalar(size);
  head.position.y=y;
  head.rotation.x=pitch;
  head.computeBoundingSphere();
  return head;
}
