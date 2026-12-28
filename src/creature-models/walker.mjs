import {noriHead} from './nori.mjs?v=5be2cc5d6053&wp-media=546ff85e4371d14b';
import {coloredBlocks} from './colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';

// Five opaque batches per walker. Unit box and white material belong to the
// scene. Sizes are local to the maze (one tile) or the railway (one pixel).
export function walker(T,box,material,kind){
  const snow=kind==='drifter', goat=kind==='goat', rescue=kind==='nori', maze=snow||rescue;
  const root=new T.Group(),arms=[],feet=[];
  const ink=0x162739,ivory=0xfff1ca,teal=0x078c98,gold=0xffb72a,coral=0xff5842;
  const coat=snow?0x489bc2:goat?0xc46b29:teal,boot=snow?0x206091:goat?0x47364b:0x17394a;
  const mitten=snow?0x98efff:goat?0xffdfad:0xbb6a33;
  function pivot(x,y,z,build){
    const batch=coloredBlocks(T,box,material);
    build(batch.cube);
    const node=batch.finish();
    node.position.set(x,y,z);
    node.children[0].castShadow=node.children[0].receiveShadow=maze;
    root.add(node);
    return node;
  }
  pivot(0,0,0,b=>{
    if(snow){
      // A split ice crown reads from overhead even when the sentry turns away.
      b(coat,0,.46,0,.62,.53,.55);
      b(0xbdefff,0,.42,.255,.41,.37,.085);
      b(0xf3ffff,0,.848,0,.69,.5,.55);
      b(boot,0,.875,.275,.59,.25,.066);
      b(0x62c6e1,0,.739,.331,.32,.125,.126);
      b(ink,0,.79,.393,.12,.068,.04);
      b(0x186488,0,.61,0,.72,.11,.61);
      b(coral,0,.605,0,.75,.077,.624);
      b(0x1393bd,0,1.15,-.08,.18,.306,.22);
      b(0x90ffff,0,1.28,-.08,.142,.084,.186);
      for(const s of [-1,1]){
        b(0x51bbde,s*.241,1.083,.005,.172,.216,.212,0,0,-s*.21);
        b(0xc9ffff,s*.264,1.186,.005,.138,.07,.17,0,0,-s*.21);
        b(0xffbe47,s*.176,.884,.314,.097,.114,.036);
        b(0xe23a35,s*.187,.967,.331,.218,.062,.045,0,0,s*.21);
        b(0x337d9e,s*.248,.87,-.264,.102,.22,.053);
      }
      return;
    }
    const u=maze ? .016:1;
    const row=(color,x,y,z,w,h,d,r=0)=>b(color,x*u,y*u,z*u,w*u,h*u,d*u,0,0,r);
    row(coat,0,28,0,29,29,25);
    row(boot,0,18,0,30,5,26);
    row(ivory,0,28,13,15,19,3);
    row(goat?teal:gold,0,36,0,33,6,29);
    row(goat?teal:coral,-4,28,16,5,13,4);
    row(gold,-4,29,18,9,4,3);
    if(goat){
      row(0xe3a04b,0,27,-15,35,28,6);
      row(0xffdd76,0,15,-16,37,5,7);
      row(0xffefc8,0,53,0,37,31,29);
      row(0xf6c699,0,46,16,22,12,8);
      row(boot,0,42,20,7,2,2);
      row(ivory,0,38,15,7,7,5);
      for(const s of [-1,1]){
        row(0xf6c699,s*21,55,0,12,9,10,s*.24);
        row(0xbd6554,s*22,55,5,7,4,2,s*.24);
        row(boot,s*11,72,-4,9,14,9,-s*.18);
        row(0xb17a54,s*13,77,-6,9,4,10);
        row(boot,s*14,81,-9,7,7,10);
        row(ink,s*10,55,15,6,8,3);
        row(0xffffff,s*10-1,57,17,2,3,1);
        row(boot,s*4,48,20,3,2,2);
        row(0xc9783c,s*11,61,15,9,3,2,s*.13);
      }
    }else{
      const h=maze?35:38;
      for(const [c,x,y,z,w,a,d] of noriHead())row(c,x*h,53+y*h,z*h,w*h,a*h,d*h);
      row(0x653a32,0,29,-15,19,20,8);
      row(0xde8831,0,34,-19,21,8,4);
      row(gold,0,30,-22,6,6,3);
      if(rescue){
        row(coral,0,28,17,14,14,2);
        row(ivory,0,28,19,10,4,3);
        row(ivory,0,28,19,4,10,3);
        row(0x74432d,0,12,-17,13,9,18);
      }else for(let j=0;j<3;j++)row(0x74432d,0,12-j*2,-21-j*8,12-j*2,12-j*2,13);
    }
  });
  for(const s of [-1,1]){
    arms.push(pivot(s*(snow ? .405:rescue ? .319:19),snow ? .66:rescue ? .58:35,0,b=>{
      const u=maze ? .016:1;
      b(coat,0,-5*u,0,11*u,17*u,13*u);
      b(goat?teal:snow?boot:gold,0,-10*u,0,12*u,4*u,14*u);
      b(mitten,0,-16*u,2*u,11*u,9*u,14*u);
    }));
    feet.push(pivot(s*(snow ? .20:rescue ? .17:10),snow ? .16:rescue ? .15:15,maze?(snow ? .05:.07):0,b=>{
      const u=maze ? .016:1;
      b(coat,0,maze?4*u:-5,0,12*u,13*u,13*u);
      b(boot,0,maze?-4*u:-11,3*u,14*u,8*u,20*u);
      b(snow?0x81e8ff:goat?0xc58c5c:gold,0,maze?-6*u:-13,12*u,12*u,3*u,3*u);
    }));
  }
  return {root,arms,feet};
}

export function releaseWalker(root){
  root.traverse(node=>{if(node.isInstancedMesh)node.dispose()});
}
