import {planter} from '../../src/creature-models/patio.mjs?v=660de6ad75f5&wp-media=42ff20bb24d9e7da';
// A miniature for the first journal entry. Project just once, without
// a GPU context, animation loop, external image or save dependency.
let tile;
function makeTile(){
  const canvas=document.createElement('canvas');
  canvas.width=288;
  canvas.height=216;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  ctx.translate(144,148);
  ctx.scale(114,114);
  const project=(x,y,z)=>[x*.96+y*.28,(x*.28-y*.96)*.40-z*.916];
  function box(color,x,y,z,w,d,h,yaw=0){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const points=[];
    for(const k of [-1,1])for(const j of [-1,1])for(const i of [-1,1]){
      const u=i*w/2,v=j*d/2;
      points.push(project(x+c*u-s*v,y+s*u+c*v,z+k*h/2));
    }
    function face(indices,light){
      ctx.beginPath();
      for(const i of indices)ctx.lineTo(...points[i]);
      ctx.closePath();
      const rgb=[16,8,0].map(n=>Math.min(255,Math.round((color>>n&255)*light)));
      ctx.fillStyle='rgb('+rgb.join(',')+')';
      ctx.fill();
    }
    face([1,3,7,5],.71);
    face([0,1,5,4],.9);
    face([4,5,7,6],1.12);
  }
  // Linen-bound album, layered pages and bookmark.
  box(0x205453,0,0,-.19,2.08,1.12,.09);
  box(0xf6d99e,0,0,-.09,1.98,1.06,.135);
  box(0x32726d,0,0,-.015,2.08,1.12,.063);
  box(0xe95336,.54,-.575,-.08,.18,.052,.241);
  for(const x of [-.88,.88])box(0xf6b545,x,-.577,-.09,.083,.048,.26);
  planter((surface,color,...part)=>box(color,...part),{
    wood:0x7c4236,woodDark:0x69352c,woodLight:0xce7e42,soil:0x453931,leaf:0x167164,
    leafLight:0x8db342,flower:0xff9858,white:0xffda88,gold:0xa84a24,metal:0xffdc81
  });
  return canvas;
}

export function birthKeepsake(){
  tile??=makeTile();
  if(!tile)return null;
  const copy=tile.cloneNode();
  copy.setAttribute('aria-hidden','true');
  copy.style.cssText='float:inline-end;width:min(29%,112px);height:auto;margin-inline-start:10px;pointer-events:none';
  copy.getContext('2d').drawImage(tile,0,0);
  return copy;
}
