// Bake a rigid group once, without attaching a renderer or keeping a global
// GPU cache. The receiving scene owns the returned geometry and its disposal.
export function blockMesh(THREE, unit, parts) {
  const source = unit.getAttribute('position');
  const normals = unit.getAttribute('normal');
  const count = source.count * parts.length;
  const position = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  const color = new Float32Array(count * 3);
  const index = [];
  const v = new THREE.Vector3(), tint = new THREE.Color();
  const axis = new THREE.Vector3(0, 0, 1);
  for (const [i, [hex, x, y, z, w, h, d, roll = 0]] of parts.entries()) {
    const base = source.count * i;
    tint.setHex(hex);
    const scale = new THREE.Vector3(w, h, d);
    for (let j = 0; j < source.count; j++) {
      const offset = (base + j) * 3;
      v.fromBufferAttribute(source, j).multiply(scale).applyAxisAngle(axis, roll);
      v.set(v.x + x, v.y + y, v.z + z).toArray(position, offset);
      v.fromBufferAttribute(normals, j).divide(scale).normalize().applyAxisAngle(axis, roll).toArray(normal, offset);
      tint.toArray(color, offset);
    }
    if (unit.index) for (const n of unit.index.array) index.push(base + n);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  if (index.length) geometry.setIndex(index);
  geometry.computeBoundingSphere();
  return geometry;
}
