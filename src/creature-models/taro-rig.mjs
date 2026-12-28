import {gardenShell,turtleHead} from './taro.mjs?v=76c2e791dff4&wp-media=1a43c378362dc870';

// Local +Z faces the player. Each scene may bake the parts into its own
// backdrop, instance buffer or moving head without depending on Three.js.
export function placeParts(parts,x,y,z,sx,sy=sx,sz=sx) {
  return parts.map(([color,a,b,c,w,h,d,roll=0]) =>
    [color,x+a*sx,y+b*sy,z+c*sz,w*sx,h*sy,d*sz,roll]);
}

export function keeperHead(x,y,z,width,spectacles=false) {
  const face=turtleHead();
  if(spectacles) {
    for(const s of [-1,1]) {
      face.push([0xffba25,s*.269,.085,.459,.428,.35,.057],
        [0x213449,s*.269,.085,.493,.322,.235,.031],
        [0xb3f5fa,s*.269-.06,.135,.515,.071,.074,.022]);
    }
    face.push([0xf09821,0,.104,.47,.152,.061,.046]);
  }
  return placeParts(face,x,y,z,width);
}

// Fit the lowest shell layer to the leg contacts. Preserve the flag and
// stepped stream, including for the small seated tractor driver.
export function keeperShell(x,base,z,width,height,depth) {
  const sy=height/1.7015;
  return placeParts(gardenShell(),x,base-.489*sy,z,width/1.89,sy,depth/1.668);
}

// Visitors in the museum and park use their venue's costume and foot rig.
export function guestHead(fur,ears='round') {
  const parts=[[fur,0,0,0,.394,.318,.317],[0xffe8b5,0,-.075,.167,.229,.122,.102],
    [0x432a35,0,-.042,.22,.076,.05,.029],[0x9a403b,0,-.104,.22,.057,.018,.016]];
  for(const side of [-1,1]){
    parts.push([0x17263b,side*.108,.035,.165,.061,.078,.027],
      [0xffffff,side*.108-.01,.05,.181,.02,.023,.009],
      [0xff9a68,side*.148,-.022,.165,.057,.028,.019]);
    if(ears==='cap')continue;
    const height=ears==='long'?.285:ears==='point'?.179:.116;
    const width=ears==='round'?.134:.097;
    parts.push([fur,side*.139,.133+height*.4,-.019,width,height,.114,-side*.13],
      [0xf59684,side*.139,.149+height*.4,.042,width*.55,height*.56,.022,-side*.13]);
  }
  return parts;
}

// The scene owns the unit cube. Only rigid sections are instanced here.
export function keeperBatch(T,unit){
  const material=new T.MeshStandardMaterial({roughness:.72,metalness:.035});
  const groups=[];
  const transform=new T.Object3D(), tint=new T.Color();
  function mount(parent,parts){
    const group=new T.InstancedMesh(unit,material,parts.length);
    parts.forEach(([color,x,y,z,w,h,d,roll=0],i)=>{
      transform.position.set(x,y,z);
      transform.scale.set(w,h,d);
      transform.rotation.z=roll;
      transform.updateMatrix();
      group.setMatrixAt(i,transform.matrix);
      group.setColorAt(i,tint.setHex(color));
    });
    group.castShadow=group.receiveShadow=true;
    parent.add(group);
    groups.push(group);
    return group;
  }
  function dispose(){
    for(const group of groups)group.dispose();
    groups.length=0;
    material.dispose();
  }
  return {mount,dispose};
}
