// A unit jewel along Y. Duplicate face vertices keep the cut edges sharp.
// Linear vertex tints multiply the caller's polarity or stone color.
export function cutCrystal(THREE) {
  const position=[], color=[];
  const point=(i,y,r)=>[r*Math.sin(i*Math.PI/3),y,r*Math.cos(i*Math.PI/3)];
  function face(a,b,c,light) {
    position.push(...a,...b,...c);
    for(let i=0;i<3;i++)color.push(light,light,light);
  }
  for(let i=0;i<6;i++){
    const a=point(i,-.21,.44), b=point(i+1,-.21,.44);
    const c=point(i,.22,.5), d=point(i+1,.22,.5);
    face([0,-.5,0],b,a,i%2?.18:.36);
    face(a,b,c,i%2?.55:.92);
    face(c,b,d,i%2?.36:.72);
    face(c,d,[0,.5,0],[1.4,.67,1.1,.56,1.35,2.4][i]);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(color,3));
  geometry.computeVertexNormals();
  return geometry;
}
