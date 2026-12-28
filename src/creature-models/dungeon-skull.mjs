// +Z forward. A single skull silhouette for foot soldiers, archers and guardians.
// The face inlays are front quads on an opaque ivory plate. The luminous
// pupils stay separate so the arena's existing emissive lighting still applies.
import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';
export function skullBlocks(){
  const ivory=0xffefcc,shade=0xd1a974,ink=0x17142a;
  const solid=[
    [ivory,0,1.167,-.006,.724,.54,.571],
    [shade,0,.905,.047,.622,.143,.434],
    [ivory,0,.865,.181,.476,.149,.274],
    [0xfff6e2,0,1.443,-.017,.56,.049,.473]
  ];
  const face=[
    [ink,0,.921,.324,.284,.059,.012],
    [ink,0,1.003,.29,.061,.076,.014],
    [shade,0,1.334,.286,.056,.114,.009,-.43]
  ];
  for(const side of [-1,1]){
    face.push([ink,side*.166,1.135,.29,.218,.218,.02],
      [0x967957,side*.169,1.264,.289,.253,.044,.017,side*.16],
      [ivory,side*.245,.998,.294,.147,.067,.017]);
  }
  for(const x of [-.097,0,.097])face.push([ivory,x,.937,.339,.064,.06,.009]);
  return {solid,face};
}
export function dungeonSkull(THREE,box){
  const {solid,face}=skullBlocks();
  const geometry=blockMesh(THREE,box,[...solid,...face]);
  // The inlays have no visible back or side faces at game scale.
  const indices=geometry.index.array;
  const normal=geometry.getAttribute('normal');
  const keep=[];
  for(let i=0;i<indices.length;i+=3){
    if(i<solid.length*box.index.count||normal.getZ(indices[i])>.99)
      keep.push(indices[i],indices[i+1],indices[i+2]);
  }
  geometry.setIndex(keep);
  return geometry;
}
