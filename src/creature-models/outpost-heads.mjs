import {axle,ruxHead} from './rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';
import {rabbitFace,rabbitEar} from './mimi.mjs?v=971fd5462560&wp-media=1e9415f018ba5ca1';
import {machineParts} from './clockwork.mjs?v=200588fdb1c5&wp-media=09f8ec3b5abd9efc';

// One unit across the cheeks, local +Z forward. Low crests fit a single cell.
export function outpostHead(kind){
  if(kind==='scout'){
    const {face,gear}=ruxHead({hide:0x97c6dc,muzzle:0xcde8ef,shadow:0x205980});
    for(const [c,x,y,z,...size] of gear)face.push([c,x+axle[0],y+axle[1],z+axle[2],...size]);
    face.push([0x0e8399,0,.436,-.053,.59,.066,.414],[0x85ffec,0,.48,-.053,.125,.046,.362]);
    return face;
  }
  if(kind==='crossbow'){
    const face=rabbitFace();
    for(const s of [-1,1])for(const [c,x,y,z,w,h,d] of rabbitEar(s,.8)){
      face.push([c,s*.235+x,.345+y*.68,z-.11,w,h*.68,d]);
    }
    face.push([0x225fb8,0,.29,0,1.042,.106,.824],[0xffb731,0,.29,.422,.19,.151,.069]);
    return face;
  }
  const profiles={
    sentry:['guard',0xa84322,0xff9c48],
    runner:['wing',0xc44731,0xffbe71],
    shield:['shield',0x85362b,0xffbd75],
    archer:['tracker',0x98433c,0xff865e],
    raider:['kiln',0x9c2a20,0xff973a],
    chief:['chief',0x942724,0xffc532],
  };
  const [profile,shell,rim]=profiles[kind];
  const p=machineParts(profile,shell,rim,0xff6043);
  const brass=0xffcb64;
  for(const side of [-1,1]){
    p.push([0x6e3023,side*.374,.334,-.16,.145,.212,.31],
      [rim,side*.374,.456,-.16,.094,.05,.203]);
    if(kind==='shield')p.push([brass,side*.399,-.19,.456,.098,.236,.157]);
    if(kind==='runner')p.push([brass,side*.45,.253,-.357,.13,.086,.39]);
    if(kind==='archer')p.push([0xffe9aa,side*.25,.421,-.074,.081,.193,.121,-side*.32]);
  }
  if(kind==='chief'){
    p.push([brass,0,.38,.095,.784,.134,.286]);
    for(const x of [-.29,0,.29])p.push([0xffe369,x,.507,.105,.147,x?.199:.295,.173]);
  }
  return p;
}
