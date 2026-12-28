import { foxHead } from './fia.mjs?v=07371b136e42&wp-media=5d8bab186779c104';

// Each rig owns its instance buffers. The scene owns the unit geometry and material.
export function paintParts(T, parent, unit, material, parts) {
  const mesh = new T.InstancedMesh(unit, material, parts.length);
  const pose = new T.Object3D();
  parts.forEach(([tint,x,y,z,w,h,d,roll=0], i) => {
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    pose.rotation.z = roll;
    pose.updateMatrix();
    mesh.setMatrixAt(i, pose.matrix);
    mesh.setColorAt(i, new T.Color(tint));
  });
  parent.add(mesh);
  return mesh;
}

export function sparkFace(T, parent, unit, material, width, {y=0,z=0,yaw=0,depth=width}={}) {
  const mesh = paintParts(T, parent, unit, material, foxHead());
  mesh.position.set(0,y,z);
  mesh.scale.set(width,width,depth);
  mesh.rotation.y = yaw;
  return mesh;
}
