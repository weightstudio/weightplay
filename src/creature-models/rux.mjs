import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

// One unit across the cheeks, +Z forward. The toothed horn can spin on
// its own axle without rotating the muzzle, visor or eye highlights.
const brass=0xf3a82e, gold=0xffda60, dark=0x33283b, white=0xfff8e1;
export const axle=Object.freeze([0,.028,.697]);
export function ruxHead({hide=0x9a99a9, muzzle=0xc7c0bf, shadow=0x615668, glass=0x20b8b8}={}){
  const face=[
    [hide,0,0,0,1,.767,.708],
    [hide,0,.371,-.037,.793,.09,.55],
    [shadow,0,.291,.015,1.034,.129,.713],
    [brass,0,.303,.418,.239,.064,.061],
    [muzzle,0,-.19,.486,.716,.346,.341],
    [hide,0,-.347,.474,.553,.089,.307],
    [dark,0,-.292,.657,.307,.033,.022],
    [brass,0,-.021,.577,.231,.122,.198],
    [0x92552e,0,.014,.634,.163,.16,.116]
  ];
  for(const s of [-1,1])face.push(
    [hide,s*.456,.396,-.064,.225,.315,.209,-s*.23],
    [shadow,s*.467,.422,.041,.151,.216,.042,-s*.23],
    [0xf59f92,s*.474,.451,.065,.085,.125,.023,-s*.23],
    [shadow,s*.26,.065,.359,.233,.234,.058],
    [white,s*.26,.061,.389,.189,.196,.036],
    [dark,s*.245,.044,.414,.109,.166,.034],
    [white,s*.245-.019,.087,.434,.041,.049,.014],
    [shadow,s*.245,.186,.38,.215,.039,.066,-s*.1],
    [0x94502b,s*.256,.314,.378,.387,.254,.101],
    [gold,s*.256,.321,.409,.355,.232,.096],
    [0x124252,s*.256,.321,.457,.273,.163,.031],
    [glass,s*.256,.319,.475,.207,.118,.023],
    [0xb1ffff,s*.256-.053,.35,.488,.066,.029,.012],
    [brass,s*.52,.291,.11,.053,.094,.126],
    [shadow,s*.245,-.173,.655,.081,.099,.022],
    [0xe1dada,s*.242,-.103,.656,.108,.023,.018]
  );
  const gear=[[brass,0,0,0,.248,.245,.139],[gold,0,0,.062,.209,.201,.052],
    [0x74432c,0,0,.089,.091,.092,.018]];
  for(const s of [-1,1])gear.push(
    [gold,s*.133,0,0,.092,.103,.108],
    [gold,0,s*.135,0,.105,.09,.108]
  );
  return {face,gear};
}

// Local ownership also covers rigid costume pieces and vehicle fittings.
// Only the unit cube belongs to the caller.
export function workshop(T,unit){
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.07});
  const buffers=new Set();
  function mount(parent,parts,geometry=unit){
    const buffer=blockMesh(T,geometry,parts);
    buffers.add(buffer);
    const mesh=new T.Mesh(buffer,material);
    mesh.castShadow=mesh.receiveShadow=true;
    parent.add(mesh);
    return mesh;
  }
  function head(parent,x,y,z,width,{reverse=false,spin=false,...palette}={}){
    const {face,gear}=ruxHead(palette);
    const [a,b,c]=axle;
    if(!spin)for(const [color,dx,dy,dz,...dims] of gear)
      face.push([color,dx+a,dy+b,dz+c,...dims]);
    const skull=mount(parent,face);
    skull.position.set(x,y,z);
    skull.scale.setScalar(width);
    if(reverse)skull.rotation.y=Math.PI;
    const horn=spin?mount(skull,gear):null;
    if(horn)horn.position.fromArray(axle);
    return {skull,horn};
  }
  function dispose(){
    for(const buffer of buffers)buffer.dispose();
    buffers.clear();
    material.dispose();
  }
  return {mount,head,dispose};
}
