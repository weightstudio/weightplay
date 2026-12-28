// The belt courier and the airborne Fia share a lightning mark and a
// gold-set collar stone. Keep the rounded flight model's fur and eyelids.
import {foxHead} from './fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';
import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

const gold=0xffb625,sky=0x27e9ff,navy=0x17306b;
function inset(x,y,z,size){
  return [[navy,x,y,z,size*1.23,size*1.23,.04,.785],
    [gold,x,y,z+.023,size,size,.032,.785],
    [sky,x,y,z+.044,size*.64,size*.64,.026,.785]];
}

export function flightTrim(){
  // Follow the curved forehead. The outer tiles are recessed from the
  // middle one to stay attached as the head leans into the landing.
  const bolt=foxHead().filter(([tint])=>tint===0xffdc38);
  return bolt.map(([c,x,y,,w,h,,r])=>
    [c,x*.42,.346+y*.412,.011+.26*Math.sqrt(1-((.096+y*.412)/.30)**2),
      w*.42,h*.412,.047,r]).concat(inset(0,-.046,.234,.093));
}

export function courierBody(){
  const parts=[
    [0xe86115,0,.63,0,.62,.48,.68],[0xffefce,0,.64,.36,.43,.3,.04],
    [navy,0,.81,.023,.653,.103,.739],[0x23accd,0,.845,.028,.662,.043,.746],
    ...inset(0,.763,.393,.142)
  ];
  for(const [c,x,y,z,w,h,d,r] of foxHead())
    parts.push([c,x*.65,1.14+y*.63,.147+z*.76,w*.65,h*.63,d*.76,r]);
  for(const s of [-1,1]){
    parts.push([0x592f24,s*.261,.648,-.03,.094,.547,.61],
      [gold,s*.261,.636,.286,.103,.095,.038]);
  }
  for(const y of [.58,1.13])parts.push([0x637b84,0,y,-.46,.512,.068,.32]);
  return parts;
}

// The owning renderer releases each geometry and material once. Cloning a
// courier reuses both while leaving paint, nozzle, legs and label independent.
export function buildSparkMesh(T,box,parts,own){
  const material=own(new T.MeshStandardMaterial({vertexColors:true,roughness:.61}));
  return new T.Mesh(own(blockMesh(T,box,parts)),material);
}
