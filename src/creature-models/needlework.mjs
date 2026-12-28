import {coloredBlocks} from './colored-blocks.mjs?v=463f58466f1a&wp-media=147161af67a014ad';

// One movable panel per batch. Caller shares the unit box and white material,
// and owns the returned instance buffer for the lifetime of that panel.
export function needlework(T, box, material) {
  const {cube,finish}=coloredBlocks(T,box,material);
  function seam(color,from,to,width,count=1,fill=1,depth=width) {
    const start=new T.Vector3(...from), delta=new T.Vector3(...to).sub(start);
    const length=delta.length()/count;
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),delta.clone().normalize());
    const {x:rx,y:ry,z:rz}=new T.Euler().setFromQuaternion(q);
    for(let i=0;i<count;i++){
      const p=start.clone().addScaledVector(delta,(i+.5)/count);
      cube(color,p.x,p.y,p.z,length*fill,width,depth,rx,ry,rz);
    }
  }
  return {cube,seam,mesh:()=>finish().children[0]};
}
