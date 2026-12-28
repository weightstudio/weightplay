// One opaque box batch per animation pivot. Callers own the shared unit box
// and white material. Dispose only the instance buffers when replacing a pivot.
export function coloredBlocks(THREE, box, material) {
  const rows=[];
  function cube(color,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    rows.push([color||'#b5a28a',x,y,z,w,h,d,rx,ry,rz]);
  }
  function finish() {
    const group=new THREE.Group();
    if(!rows.length)return group;
    const mesh=new THREE.InstancedMesh(box,material,rows.length);
    const part=new THREE.Object3D(),tint=new THREE.Color();
    rows.forEach(([color,x,y,z,w,h,d,rx,ry,rz],i)=>{
      part.position.set(x,y,z);
      part.scale.set(w,h,d);
      part.rotation.set(rx,ry,rz);
      part.updateMatrix();
      mesh.setMatrixAt(i,part.matrix);
      mesh.setColorAt(i,tint.set(color));
    });
    mesh.instanceMatrix.needsUpdate=true;
    mesh.instanceColor.needsUpdate=true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    return group;
  }
  return {cube,finish};
}
