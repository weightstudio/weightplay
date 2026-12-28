import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

// One rigid mesh per joint. Callers retain the unit cube and white material.
export function rescueKit(T,unit,material){
  const shapes=new Set();
  function mount(parent,parts,x=0,y=0,z=0,size=1){
    const geometry=blockMesh(T,unit,parts);
    shapes.add(geometry);
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z);
    mesh.scale.setScalar(size);
    parent.add(mesh);
    return mesh;
  }
  function dispose(){
    for(const shape of shapes)shape.dispose();
    shapes.clear();
  }
  return {mount,dispose};
}

// Reflective shoulder strips, rear pack, webbing and front buckle.
// Local +Z faces forward. Keep the jacket open over the team's own suit.
export function lifeVest(trim=0xff8032){
  const parts=[[0x143451,0,.01,-.51,.77,.82,.26],
    [trim,0,.05,-.66,.62,.59,.13],
    [0xfff3c8,0,.1,-.735,.57,.105,.03],
    [0x112940,0,-.19,.53,1.05,.13,.09],
    [0xffd64e,0,-.19,.60,.22,.18,.08]];
  for(const s of [-1,1])parts.push(
    [trim,s*.34,.1,.49,.25,.77,.16],
    [0xfff3ca,s*.34,.25,.588,.245,.12,.045],
    [trim,s*.34,.47,0,.24,.11,.98]);
  return parts;
}
