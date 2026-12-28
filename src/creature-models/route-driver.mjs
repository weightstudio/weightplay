import {axle,ruxHead} from './rux.mjs?v=05fd9cb252b8&wp-media=2b6e5b4a1e44b992';

// Front-facing cab insert. Keep the horn short enough to clear the windscreen.
export function driverHead(){
  const {face,gear}=ruxHead({hide:0x9aa8b6,muzzle:0xd2d7d5,shadow:0x425367,glass:0x129aaf});
  for(const [color,x,y,z,...dims] of gear){
    face.push([color,x+axle[0],y+axle[1],z+axle[2],...dims]);
  }
  face.push([0x08666b,0,.42,-.06,.746,.097,.5],[0xffb129,0,.479,-.079,.4,.031,.112]);
  return face;
}
