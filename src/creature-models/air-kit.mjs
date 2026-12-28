// Y up, clasp towards +Z. Callers supply their own material keys and scale.
export function satchel([hide, flap, belt, brass, lining]) {
  return [
    [hide,0,0,0,.27,.31,.17],
    [lining,0,.047,.005,.292,.064,.192],
    [flap,0,.107,.005,.30,.117,.201],
    [belt,0,.056,.109,.058,.226,.021],
    [brass,0,.011,.124,.10,.072,.018],
    [lining,0,.011,.135,.045,.026,.009],
    ...[-1,1].map(s=>[belt,s*.124,-.055,.082,.026,.19,.027]),
  ];
}

// Only batch solid cubes with identical lighting under one animated joint.
// The scene owns the returned instance buffer, unit box and white material.
export function batchRigid(T, joint, unit, white, moving=[]) {
  const parts=joint.children.filter(m=>m.isMesh && !m.isInstancedMesh &&
    m.geometry===unit && m.material.type===white.type && !moving.includes(m) &&
    !m.material.transparent && !m.material.map && !m.material.emissive?.getHex());
  if (parts.length<2) return null;
  const batch=new T.InstancedMesh(unit,white,parts.length);
  parts.forEach((m,i)=>{
    m.updateMatrix();
    batch.setMatrixAt(i,m.matrix);
    batch.setColorAt(i,m.material.color);
    joint.remove(m);
  });
  joint.add(batch);
  return batch;
}
