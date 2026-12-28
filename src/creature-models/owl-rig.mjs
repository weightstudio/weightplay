// +Y up, +Z forward. Keep joint offsets in each board's own units so
// inventory, markers, shadows and step lengths need no parent scaling.
import { owlHead } from './orla.mjs?v=89422d509f32&wp-media=136bdf31551c6ca0';
import { blockMesh } from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

const ink=0x20172e, ivory=0xfff3d4, gold=0xffb62a, slate=0x557197, navy=0x19345b;
const sides=[-1,1];

function librarianHead() {
  const parts=[
    [slate,0,0,0,1.23,.9,.86], [ivory,0,-.073,.398,1.16,.668,.192],
    [gold,0,.04,.56,.159,.075,.05], [0xd8792c,0,-.147,.555,.172,.17,.174],
    [gold,0,-.11,.579,.204,.108,.153]
  ];
  for(const s of sides) {
    parts.push([slate,s*.44,.47,-.04,.326,.209,.531],
      [0x7d9fc1,s*.512,.617,-.073,.211,.135,.438],
      [0xf2a03b,s*.291,.039,.509,.487,.429,.105],
      [ivory,s*.291,.039,.557,.374,.309,.055],
      [ink,s*.26,.035,.594,.174,.23,.045],
      [0xffffff,s*.26-.036,.091,.623,.066,.072,.025],
      [0xe09467,s*.453,-.227,.489,.127,.065,.053]);
  }
  return parts;
}

export function createOwlRig(THREE, {scale=1, librarian=false, tilt=0, shadows=false}={}) {
  const owl=new THREE.Group();
  const unit=new THREE.BoxGeometry(1,1,1);
  const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62});
  const resources=[];
  function joint(name, parts, x,y,z) {
    const geometry=blockMesh(THREE,unit,parts.map(([t,a,b,c,w,h,d,r])=>
      [t,a*scale,b*scale,c*scale,w*scale,h*scale,d*scale,r]));
    resources.push(geometry);
    const mesh=new THREE.Mesh(geometry,material);
    mesh.name=name;
    mesh.position.set(x*scale,y*scale,z*scale);
    mesh.castShadow=mesh.receiveShadow=shadows;
    owl.add(mesh);
    return mesh;
  }
  const blue=librarian?navy:0x2635ab;
  const body=[
    [blue,0,.68,0,.925,.96,.719], [0x171959,0,.988,0,1,.184,.77],
    [gold,0,.901,0,1.011,.05,.789], [gold,0,.263,0,.94,.068,.743],
    [gold,0,.824,.389,.229,.229,.088,.785],
    [librarian?0xef713b:0x61f1ff,0,.824,.445,.134,.134,.046,.785]
  ];
  if(librarian) {
    body.push([gold,0,.591,.376,.102,.266,.045],
      [0xd56831,0,.588,.403,.048,.194,.024]);
    for(const s of sides)body.push([gold,s*.291,.49,.37,.198,.114,.05]);
  } else {
    body.push([0x974628,.239,.493,.36,.334,.298,.194],
      [0xc47b3e,.239,.546,.452,.348,.127,.064],
      [gold,.239,.491,.487,.066,.089,.035],
      [gold,-.193,.522,.365,.077,.25,.053],[0xffe15c,-.193,.522,.371,.207,.075,.055]);
  }
  joint('vest',body,0,0,0);
  const crown=librarian?librarianHead():owlHead();
  if(!librarian) {
    // In overhead travel views the brim hides the small front crescent.
    crown.push([0x6542ba,0,.733,0,1.235,.023,.80]);
    for(const [x,z,w,d] of [[-.26,0,.14,.38],[-.145,.199,.19,.142],
      [-.145,-.199,.19,.142],[.035,.261,.183,.094],[.035,-.261,.183,.094]])
      crown.push([0xffdb57,x,.753,z,w,.032,d]);
    crown.push([ivory,.255,.757,.017,.139,.038,.129]);
  }
  const head=joint('head',crown,0,1.453,.045);
  head.rotation.x=tilt;
  function pair(right) {
    const left=right.clone();
    left.position.x=-right.position.x;
    left.scale.x=-1;
    owl.add(left);
    return [left,right];
  }
  const wings=pair(makeWing());
  function makeWing(){
    const parts=[[blue,.106,-.209,.006,.342,.511,.471],
      [gold,.109,-.338,.008,.371,.059,.483],
      [gold,.115,-.15,.256,.159,.063,.042]];
    for(let j=0;j<3;j++)parts.push([librarian?(j===1?navy:slate):[0x6438b5,0xc06b41,ivory][j],
      .078+j*.055,-.401-j*.106,-.016-j*.035,.327-j*.036,.189,.389-j*.02,.096]);
    return joint('wing',parts,.444,.922,0);
  }
  const feet=pair(joint('foot',[
    [0xc98039,0,.111,-.046,.221,.239,.212],
    [0xff931a,0,0,0,.32,.17,.412],
    [gold,0,.013,.149,.339,.1,.132]
  ],.258,.085,.073));
  unit.dispose();
  let disposed=false;
  return {owl,head,wings,feet,dispose(){
    if(disposed)return;
    disposed=true;
    owl.removeFromParent();
    for(const geometry of resources)geometry.dispose();
    material.dispose();
  }};
}
