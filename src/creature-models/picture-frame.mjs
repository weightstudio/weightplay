// Square mitered moulding. Each row is [half-width, depth, color of the next band].
// Faces look along +Z. Split edges keep the facets crisp under a directional light.
export function squareProfile(T, profile) {
  const positions=[],colors=[];
  const ring=([r,z])=>[[-r,-r,z],[r,-r,z],[r,r,z],[-r,r,z]];
  const tint=new T.Color();
  function triangle(a,b,c){
    positions.push(...a,...b,...c);
    for(let k=0;k<3;k++)colors.push(tint.r,tint.g,tint.b);
  }
  for(let i=1;i<profile.length;i++){
    const outer=ring(profile[i-1]), inner=ring(profile[i]);
    tint.setHex(profile[i-1][2]);
    for(let j=0;j<4;j++){
      const k=(j+1)%4;
      triangle(outer[j],outer[k],inner[j]);
      triangle(inner[j],outer[k],inner[k]);
    }
  }
  const last=profile.at(-1);
  if(last[2]!==undefined){
    const [a,b,c,d]=ring(last);
    tint.setHex(last[2]);
    triangle(a,b,c);triangle(a,c,d);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  return g;
}

// Solid backing stays visible when the picture flips through zero width.
export function cardRim(T){
  return squareProfile(T,[
    [.49,-.025,0x996446],[.49,.061,0xd39154],[.484,.085,0xffdfaa],
    [.476,.103,0xfff1cf],[.467,.103,0xf6e3c5],
  ]);
}
export function galleryRail(T,r,wood,trim){
  return squareProfile(T,[
    [r+.05,-.08,wood],[r+.05,.077,trim],[r+.042,.116,wood],
    [r+.032,.129,wood],[r+.014,.129,trim],[r+.004,.14,trim],
    [r-.005,.14,wood],[r-.01,.077],
  ]);
}
