import {coloredBlocks} from './colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';

// One local pivot per independently animated part. Its owner releases the
// instance buffers when replacing the board. Geometry and material are shared.
export function groveMesh(T,box,white,paint,shadow=true){
  const batch=coloredBlocks(T,box,white);
  paint(batch.cube);
  const mesh=batch.finish().children[0];
  mesh.castShadow=mesh.receiveShadow=shadow;
  return mesh;
}

// Unit crown centered on the trunk. Leave the lower front edge clear for fruit.
export function foliage(b,x,y,z,w,h,d,leaf,mid,tip){
  const tuft=(c,a,t,f,u,v,r)=>b(c,x+a*w,y+t*h,z+f*d,u*w,v*h,r*d);
  tuft(leaf,0,-.09,0,.86,.61,.76);
  tuft(mid,-.32,-.14,.09,.36,.48,.62);
  tuft(leaf,.31,-.18,-.14,.38,.48,.58);
  tuft(mid,.16,.016,.3,.49,.4,.32);
  tuft(tip,-.09,.296,-.051,.56,.38,.56);
  tuft(mid,.273,.221,-.071,.324,.27,.43);
  tuft(tip,-.287,.108,.234,.303,.187,.26);
}

export function blossom(b,x,y,z,size,color,center){
  for(const s of [-1,1]){
    b(color,x+s*size*.306,y,z,size*.38,size*.37,size*.50);
    b(color,x,y,z+s*size*.306,size*.50,size*.37,size*.38);
  }
  b(center,x,y+size*.13,z,size*.43,size*.39,size*.43);
}

export function sapling(b,kind,p){
  if(kind===0){
    b(0x815b3c,0,.16,0,.11,.32,.12);
    foliage(b,0,.372,0,.67,.49,.62,p.leaf,p.grass,p.tip);
  }else if(kind===1){
    b(p.leaf,-.13,.067,.09,.405,.07,.29);
    b(p.tip,.099,.088,-.11,.37,.08,.32);
    blossom(b,.075,.19,-.07,.313,p.flower,0xfff2b0);
    b(p.flower,-.218,.14,.16,.113,.11,.125);
  }else{
    for(const s of [-1,0,1]){
      const x=s*.213,y=s===0?.39:.27,z=s===0?-.11:.11;
      b(p.leaf,x,y/2,z,.051,y,.055);
      b(p.grass,x+.05,.152,z,.14,.06,.106,0,0,.38);
      if(s===0)blossom(b,x,y,z,.26,p.flower,0xfff2af);
      else b(p.tip,x,y,z,.153,.147,.16);
    }
  }
}
