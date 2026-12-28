import {noriHead} from './nori.mjs?v=5be2cc5d6053&wp-media=546ff85e4371d14b';
import {turtleHead} from './taro.mjs?v=76c2e791dff4&wp-media=1a43c378362dc870';

// Head origin at eye height. The high camera sees the brow, crown and nape.
export function sportsHead(id,ice=false){
  if(id!=='taro'&&id!=='nori')throw new RangeError(id);
  const turtle=id==='taro';
  const parts=turtle?turtleHead(ice):noriHead();
  if(!ice){
    if(turtle)parts.push([0x74b630,0,.572,0,.49,.079,.38],
      [0xdfef94,-.07,.62,.012,.12,.032,.27,.27],
      [0x5c8630,0,.35,-.405,.6,.161,.05]);
    else parts.push([0x065164,0,.28,-.411,1.014,.151,.049],
      [0xffba37,0,.28,-.452,.25,.17,.054]);
    return parts;
  }
  // Substitute a padded shell for the scout cap, retaining Nori's goggles.
  const head=turtle?parts.filter(([, ,y])=>y<.39):parts;
  const team=turtle?0xff713e:0x125ae9,trim=turtle?0xffc053:0x49eafa;
  head.push([team,0,.413,-.057,1.034,.179,.776],
    [team,0,.523,-.072,.855,.09,.627],
    [trim,0,.344,-.451,1.036,.178,.075],
    [0xfff2d6,0,.581,-.061,.144,.038,.618],
    [0xfff2d6,0,.491,-.397,.144,.167,.045],
    [0x183557,0,.338,-.493,.306,.128,.035],
    [trim,0,.343,-.517,.161,.055,.023]);
  for(const s of [-1,1]){
    head.push([team,s*.514,.155,-.19,.11,.277,.359],
      [trim,s*.568,.15,-.18,.04,.135,.2],
      [trim,s*.238,.578,.08,.183,.028,.132]);
  }
  return head;
}
