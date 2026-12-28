// A stepped enamel boss, front towards +Z. The caller chooses the metal and insert.
export function enamelBoss(add, rim, inset, pin) {
  add(rim,0,0,0,.72,.72,.16,Math.PI/4);
  add(inset,0,0,.10,.48,.48,.10,Math.PI/4);
  add(pin,0,0,.177,.21,.21,.08,Math.PI/4);
}

// Batch only fixed siblings. Keep wood grain, bevels and metal finishes in
// separate draws. The scene owns the returned buffers and shared assets.
export function packJoint(T, joint, moving=[]) {
  const bins=new Map(), batches=[];
  for(const part of joint.children){
    if(!part.isMesh||part.isInstancedMesh||part.material.transparent||moving.includes(part))continue;
    const key=part.geometry.uuid+':'+part.material.uuid;
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(part);
  }
  for(const parts of bins.values()){
    if(parts.length<2)continue;
    const mesh=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length);
    parts.forEach((part,i)=>{
      part.updateMatrix();
      mesh.setMatrixAt(i,part.matrix);
      joint.remove(part);
    });
    joint.add(mesh);
    batches.push(mesh);
  }
  return batches;
}
