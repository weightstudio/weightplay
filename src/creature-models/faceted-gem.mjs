// A flat table, alternating crown facets and a straight girdle. Unit footprint,
// Y up. Pass a clockwise outline as seen on the X/Z plane. Caller owns disposal.
export function facetedGem(THREE, outline, table, palette) {
  const vertices = [], colors = [];
  const tint = new THREE.Color();
  function face(a, b, c, color) {
    vertices.push(...a, ...b, ...c);
    tint.setHex(color);
    for (let i = 0; i < 3; i++) colors.push(tint.r, tint.g, tint.b);
  }
  const ring = (scale, y) => outline.map(([x, z]) => [x * scale, y, z * scale]);
  const top = ring(table, .5), edge = ring(1, .23), base = ring(1, -.5);
  for (let i = 0; i < outline.length; i++) {
    const j = (i + 1) % outline.length;
    const [light, shade] = palette.sides[i % palette.sides.length];
    face([0,.5,0], top[j], top[i], palette.table);
    face(top[i], top[j], edge[i], light);
    face(edge[i], top[j], edge[j], shade);
    face(edge[i], edge[j], base[i], palette.wall);
    face(base[i], edge[j], base[j], palette.wall);
    face([0,-.5,0], base[i], base[j], palette.wall);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
