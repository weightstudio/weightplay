import {workshop} from './rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';

// +X points down the flight path, +Z toward the overhead camera.
// The caller supplies the transform, unit box, and lifetime of this workshop.
export function flightWorkshop(T,unit){
  const shop=workshop(T,unit);
  const navy=0x112844, gold=0xf4a127, ice=0x7fffff, ceramic=0xffedc4;
  function craft(parent,{dock=false,kit='standard',aurora=false}={}){
    const paint=aurora?0x5855d3:0x067e8d;
    const parts=[
      [navy,0,0,-2,41,28,10],[paint,0,0,2,39,26,9],
      [gold,-5,0,7,28,25,4],[navy,-5,0,9,26,23,3],
      [ceramic,17,0,4,12,19,8],[paint,17,0,9,9,10,3],
      [ice,18,0,11,5,6,2],[gold,-19,0,6,6,17,5]
    ];
    for(const s of [-1,1]){
      parts.push([paint,-4,18*s,-2,30,12,6,s*.29],
        [ceramic,2,18*s,2,17,7,4,s*.29],
        [navy,-12,21*s,2,18,9,9],[gold,-10,21*s,6,12,8,6],
        [navy,-11,21*s,10,3,8,2],[ice,-22,21*s,4,5,7,7],
        [paint,-12,25*s,3,20,3,5],[0xa19eb2,7,13*s,8,7,5,6]);
      if(dock)parts.push([gold,23,s*7,3,6,5,6],[ice,26,s*7,3,2,4,4]);
      if(kit==='vane')parts.push([gold,-7,s*29,2,13,9,3,s*.32]);
    }
    if(!dock)parts.push([navy,25,0,3,11,13,9],[ice,30,0,4,4,11,7]);
    if(kit==='sprint')parts.push([0x2954d8,-20,0,8,11,19,6],[ice,-26,0,8,3,14,4]);
    if(kit==='sink')for(let i=0;i<4;i++)parts.push([gold,-20,i*5-7.5,10,9,3,6]);
    shop.mount(parent,parts);
    const {skull}=shop.head(parent,-4,0,17,22,{glass:0x00aeda,hide:0x88819b});
    skull.rotation.set(0,-.20,-Math.PI/2);
  }
  return {...shop,craft};
}
