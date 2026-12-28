import {wardenMask} from './warden.mjs?v=efa13fdc7fbb&wp-media=cf9d269c09b1e9fd';

// Keep the chassis separate where the game flashes it on impact.
export function machineParts(kind,shell,rim,lens,detached=false){
  const profile=({B:'chief',foreman:'chief',G:'guard',shield:'guard',C:'wing',sweeper:'wing'})[kind];
  const p=wardenMask(shell,rim,lens,profile);
  if(detached)p.shift();
  for(const s of [-1,1]){
    p.push([0x513546,s*.506,-.045,-.053,.061,.279,.265],
      [rim,s*.541,-.04,-.051,.047,.152,.137],
      [0xfff6cf,s*.215-.034,.011,.507,.066,.043,.018]);
    if(kind==='kiln')p.push([0xd97438,s*.342,.003,-.398,.117,.581,.12],
      [rim,s*.374,.37,-.128,.178,.221,.286]);
    if(kind==='tracker'||kind==='S')p.push([lens,s*.301,.349,.16,.104,.044,.273]);
  }
  return p;
}

// Each pivot owns its instance buffer. Geometry and material belong to the scene.
export function rigidParts(T,geometry,white,parts){
  const mesh=new T.InstancedMesh(geometry,white,parts.length);
  const pose=new T.Object3D(),paint=new T.Color();
  parts.forEach(([c,x,y,z,w,h,d,roll=0],i)=>{
    pose.position.set(x,y,z);pose.scale.set(w,h,d);pose.rotation.z=roll;
    pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);
    mesh.setColorAt(i,paint.setHex(c));
  });
  mesh.computeBoundingSphere();
  return mesh;
}
