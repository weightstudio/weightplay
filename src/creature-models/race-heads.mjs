import {foxHead} from './fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';
import {noriHead} from './nori.mjs?v=5be2cc5d6053&wp-media=546ff85e4371d14b';
import {rabbitEar, rabbitFace} from './mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';

// Local +Z faces the bow. Reverse markings keep the racers identifiable in chase view.
export function raceHead(species){
  if(species==='fox'){
    const p=foxHead();
    p.push([0x913219,0,.14,-.421,1.045,.184,.044],
      [0xffdf2d,-.058,.228,-.451,.141,.233,.046,.36],
      [0xfffa9d,0,.128,-.457,.251,.079,.06],
      [0xffdf2d,.057,.033,-.451,.125,.209,.046,.38]);
    return p;
  }
  if(species==='otter'){
    return [...noriHead(),[0x064955,0,.287,-.411,1.017,.153,.053],
      [0xffb42b,0,.281,-.45,.273,.202,.053],[0x00d6e9,0,.281,-.486,.145,.101,.04]];
  }
  if(species!=='rabbit')throw new RangeError(species);
  const p=rabbitFace();
  for(const s of [-1,1]){
    const ear=rabbitEar(s,.36);
    for(const [c,x,y,z,w,h,d] of ear)p.push([c,x+s*.237,y+.382,z-.06,w,h,d]);
    for(const i of [3,7,11]){
      const [c,x,y,z]=ear[i];
      p.push([c,x+s*.237,y+.382,z-.26,.175,.104,.033]);
    }
  }
  return p;
}
