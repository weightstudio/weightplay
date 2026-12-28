import {keeperHead,keeperShell} from './taro-rig.mjs?v=970d5c128ed6&wp-media=f41215346373648c';
import {wardenMask} from './warden.mjs?v=efa13fdc7fbb&wp-media=cf9d269c09b1e9fd';

// Fits a 32-unit chamber icon. Stagger face and tower so both are legible.
export function mossKeeper(){
  const p=keeperShell(-4,-12,1,29,31,21);
  p.push([0x4d8040,0,-7,4,23,13,16]);
  for(const x of [-10,8]){
    p.push([0x94bf46,x,-13,6.5,8,9,12],[0xffe293,x,-16,11,8,3,4]);
  }
  return p.concat(keeperHead(5,-3,16,19));
}

export function shadowWisp(){
  const p=wardenMask(0x513584,0x9873ee,0xffb2fc,'wing');
  for(const s of [-1,1]){
    p.push([0x7142ae,s*.33,-.39,-.04,.24,.28,.43,-s*.29],
      [0xb689ff,s*.403,-.532,-.103,.147,.102,.178],
      [0x8846c2,s*.29,.412,-.092,.211,.229,.197,s*.39]);
  }
  p.push([0x372159,0,-.43,.03,.304,.371,.42],[0xdeb3ff,0,.294,.461,.159,.159,.067,.785]);
  return p.map(([c,x,y,z,w,h,d,r])=>[c,x*25,y*25,8+z*25,w*25,h*25,d*25,r??0]);
}
