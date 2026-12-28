// Local-space bands: callers own world position, radius, timeline and disposal.
// The full outer radius is unchanged. Only the inside edge recedes into facets.
export function band(T,inner,outer,segments=32,start=0,sweep=Math.PI*2) {
  const arc=sweep<Math.PI*2-.001;
  const compact=globalThis.matchMedia?.('(pointer:coarse), (max-width:760px)')?.matches;
  const n=compact?Math.min(segments,arc?16:24):segments;
  const geo=new T.RingGeometry(inner,outer,n,1,start,sweep);
  const pos=geo.attributes.position;
  const facets=Math.max(3,Math.round(n/4));
  for(let i=0;i<=n;i++){
    const u=i/n, angle=start+sweep*u;
    const depth=arc ? .035+.965*Math.pow(Math.sin(Math.PI*u),.72)
      : .76+.24*Math.cos(u*facets*Math.PI*2);
    const r=outer-(outer-inner)*depth;
    pos.setXYZ(i,r*Math.cos(angle),r*Math.sin(angle),0);
  }
  return geo;
}

// Contact glints and restorative marks share the same unlit material pipeline.
export function contactGeometry(THREE,shape){
 const vertices=[],colors=[];
 function triangle(a,b,c,light){
  for(const [x,y] of [a,b,c]){vertices.push(x,y,0);colors.push(light,light,light);}
 }
 function splinter(x,y,angle,length,width){
  const dx=Math.cos(angle),dy=Math.sin(angle);
  const root=[x,y],end=[x+dx*length,y+dy*length],midX=x+dx*length*.32,midY=y+dy*length*.32;
  // The bright bevel and shaded edge keep a thin strike legible over fur and grass.
  const ridge=[midX-dy*width*.32,midY+dx*width*.32];
  triangle(root,[midX-dy*width,midY+dx*width],ridge,1);
  triangle(ridge,[midX-dy*width,midY+dx*width],end,1);
  triangle(root,ridge,end,3.4);
  triangle(root,end,[midX+dy*width,midY-dx*width],.19);
 }
 if(shape==='heal'){
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2,dx=Math.cos(a),dy=Math.sin(a);
   const point=(u,v)=>[dx*u-dy*v,dy*u+dx*v];
   const a0=point(.09,-.12),a1=point(.09,.12),b0=point(.45,-.12),b1=point(.45,.12);
   triangle(a0,b0,b1,.7);triangle(a0,b1,a1,1.4);
  }
  splinter(-.52,.27,.8,.24,.07);splinter(.27,-.56,.8,.24,.07);
 }else if(shape==='guard'){
  const outline=[[0,.48],[.43,.29],[.35,-.12],[0,-.46],[-.35,-.12],[-.43,.29]];
  outline.forEach((p,i)=>{
   const q=outline[(i+1)%outline.length],a=p.map(v=>v*.70),b=q.map(v=>v*.70);
   triangle(p,q,a,.55);triangle(a,q,b,1);
  });
 }else if(shape==='claws'){
  for(const offset of [-.22,0,.22])splinter(offset-.14,-.28,.96,.72,.063);
 }else if(shape==='fracture'){
  for(let i=0;i<6;i++){const a=i*Math.PI/3;splinter(.22*Math.cos(a),.22*Math.sin(a),a+.23,i%2?.39:.54,.13);}
 }else{
  const rays={
   slice:[[.38,1,.085],[2.96,.46,.06],[-.60,.54,.07],[.91,.42,.035],[-.97,.26,.04]],
   cleft:[[.40,.79,.20],[-.37,.83,.16],[2.85,.48,.11]],
   barb:[[0,1.02,.078],[2.60,.54,.095],[-2.60,.54,.095]],
   crystal:[[1.57,.66,.17],[0,.49,.13],[-1.57,.66,.17],[3.14,.49,.13]],
   chip:[[.55,.48,.12],[2.75,.35,.1],[-.75,.38,.09]],
   flare:[[.22,1.03,.13],[1.53,.74,.12],[2.95,.83,.12],[-1.61,.68,.11],[-.52,.61,.075]]
  }[shape];
  for(const [angle,length,width] of rays)splinter(0,0,angle,length,width);
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
 geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.computeBoundingSphere();
 return geometry;

}
