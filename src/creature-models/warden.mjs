// One +Z-facing mask for sentries on foot and in flight. The raised brow
// and contrasting crown stripe remain visible from overhead. Leave moving
// shields, weapons, rotors, health lights and hit reactions on their pivots.
export function wardenMask(shell, rim, lens, profile='scout'){
  const ink=0x211c3a;
  const parts=[
    [shell,0,0,0,1,.7,.84],
    [ink,0,-.007,.404,.89,.347,.134],
    [rim,0,-.21,.411,.63,.083,.102],
    [rim,0,.326,-.033,.185,.103,.766],
    [shell,0,.257,.401,.75,.164,.148],
  ];
  for(const s of [-1,1]){
    parts.push([lens,s*.216,-.013,.481,.214,.111,.045,s*.18],
      [rim,s*.23,.109,.476,.339,.064,.058,s*.19],
      [rim,s*.474,-.037,.305,.122,.379,.247]);
    if(profile==='wing')parts.push([shell,s*.43,.36,-.153,.171,.185,.554,-s*.32]);
    if(profile==='guard')parts.push([rim,s*.318,.303,.019,.126,.164,.719]);
    if(profile==='chief')parts.push([rim,s*.328,.385,.24,.158,.21,.144,-s*.25]);
  }
  return parts;
}

// Instance only the fixed, opaque cubes of one animation pivot. The scene
// owns the shared cube and white material, and disposes instances on teardown.
export function packArmor(T,parent,unit,white,keep=[]){
  const fixed=parent.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&p.geometry===unit&&
    p.material.isMeshStandardMaterial&&!p.material.emissive?.getHex()&&!p.material.transparent&&
    !p.children.length&&!keep.includes(p));
  if(fixed.length<2)return;
  const batch=new T.InstancedMesh(unit,white,fixed.length);
  fixed.forEach((p,i)=>{
    p.updateMatrix();
    batch.setColorAt(i,p.material.color);
    batch.setMatrixAt(i,p.matrix);
  });
  parent.remove(...fixed);
  parent.add(batch);
  return batch;
}
