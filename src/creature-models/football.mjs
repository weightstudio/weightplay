// Cut each edge of an icosahedron at thirds. Each old face gives a hexagon,
// each old corner joins five triangles into a pentagon. No coplanar decals.
export function football(T,radius,leather=0xfffcdf,patch=0x102039){
  const ico=new T.IcosahedronGeometry(1,0);
  const points=ico.attributes.position;
  const positions=[],colors=[];
  const light=new T.Color(leather),dark=new T.Color(patch);
  function face(a,b,c,tint){
    for(const p of [a,b,c]){
      positions.push(p.x*radius,p.y*radius,p.z*radius);
      colors.push(tint.r,tint.g,tint.b);
    }
  }
  const cut=(a,b)=>a.clone().lerp(b,1/3).normalize();
  for(let i=0;i<points.count;i+=3){
    const corners=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(points,i+k));
    const center=corners.reduce((sum,p)=>sum.add(p),new T.Vector3()).normalize();
    for(let j=0;j<3;j++){
      const a=corners[j],b=corners[(j+1)%3],c=corners[(j+2)%3];
      const ab=cut(a,b),ac=cut(a,c);
      face(a,ab,ac,dark);
      face(center,ac,ab,light);
      face(center,ab,cut(b,a),light);
    }
  }
  ico.dispose();
  const shape=new T.BufferGeometry();
  shape.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  shape.computeVertexNormals();
  return shape;
}
