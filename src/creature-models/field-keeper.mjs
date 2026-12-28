import {keeperShell,keeperHead,placeParts} from './taro-rig.mjs?v=970d5c128ed6&wp-media=f41215346373648c';

// Y up, +Z forward. The head has its own pivot for following falling objects.
// Keep the shell below the workshop's drop lane and behind the garden clues.
export function fieldKeeper(role){
  const atelier=role==='atelier',snow=role==='snow';
  if(role==='passenger')return {
    face:keeperHead(0,0,0,.96),pivot:[0,1.14,0],
    body:keeperShell(0,.56,.327,.755,.892,.389)
  };
  if(!atelier&&!snow&&role!=='garden')throw new RangeError(role);
  const pivot=atelier?[0,1.27,.21]:snow?[0,1.18,1.07]:[0,.72,.68];
  const face=keeperHead(0,0,0,snow?1.07:.96);
  const body=atelier?keeperShell(-.09,.27,-.49,1.32,1.43,.74):
    snow?keeperShell(0,.86,-.095,1.84,1.88,1.86):
    keeperShell(0,.36,-.19,1.39,1.54,1.22);
  const lime=0x9dbd47,leaf=0x608b35,cream=0xffdf91,brass=0xffb42a;
  if(atelier){
    body.push([leaf,0,.546,.012,1.06,.81,.886],[cream,0,.478,.466,.731,.646,.126],
      [0x078986,0,.544,.539,.595,.464,.051],[0xfcc453,0,.615,.579,.21,.21,.045,.785],
      [0x875427,0,.365,.578,.474,.121,.031]);
    for(const s of [-1,1])body.push([lime,s*.413,.16,.283,.336,.317,.494],
      [cream,s*.413,.062,.525,.312,.121,.137],[lime,s*.587,.636,.222,.27,.484,.315,s*.17],
      [0x08aca0,s*.59,.507,.262,.279,.109,.329,s*.17]);
  }else{
    const stance=[];
    stance.push([leaf,0,.405,-.036,1.24,.531,1.135],[cream,0,.322,.457,1.013,.225,.429]);
    for(const s of [-1,1])for(const z of [-.405,.386]){
      stance.push([lime,s*.452,.181,z,.34,.353,.41]);
      for(const shift of [-.084,.084])stance.push([cream,s*.452+shift,.068,z+.212,.128,.117,.094]);
    }
    if(snow){
      const legs=placeParts(stance,0,0,0,1.36,1.77,1.48);
      body.push(...legs,[0x0c786e,0,.735,1.021,1.084,.146,.876],
        [0x97522a,.936,.867,.393,.391,.571,.534],[brass,1.143,.898,.394,.062,.163,.188],
        [0xddeff3,-.17,2.197,-.296,.501,.058,.364]);
    }else{
      body.push(...stance,[0xb17239,.446,1.402,-.253,.052,.597,.056],[brass,.586,1.621,-.255,.258,.156,.049]);
    }
  }
  return {body,face,pivot};
}

export function standingKeeper(role){
  const {body,face,pivot}=fieldKeeper(role);
  return body.concat(placeParts(face,...pivot,1));
}
