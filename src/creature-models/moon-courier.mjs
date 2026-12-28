import {owlHead} from './orla.mjs?v=89422d509f32&wp-media=136bdf31551c6ca0';
import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

const ink=0x162348,blue=0x28429e,gold=0xffb82b,light=0xffe181,
  cream=0xfff1ce,leather=0x984c26,teal=0x1edfe1;
const sides=[-1,1];
function offset(parts,x,y,z,scale=1){
  return parts.map(([c,a,b,d,w,h,l,r])=>[c,x+a*scale,y+b*scale,z+d*scale,w*scale,h*scale,l*scale,r]);
}

// Local units match the trail's foot contacts. Bake the same joints into
// a single rigid dock figure for the much smaller dispatch view.
export function courierParts(){
  const coat=[
    [ink,0,.53,-.118,.64,.64,.36],[blue,0,.53,.11,.514,.544,.31],
    [cream,0,.286,.137,.52,.117,.286],[gold,0,.339,.11,.535,.038,.334],
    [ink,0,.737,.103,.586,.127,.372],[gold,0,.684,.112,.59,.031,.378],
    [gold,0,.658,.313,.144,.144,.054,.785],[teal,0,.658,.35,.092,.092,.031,.785],
    [leather,-.269,.417,.212,.237,.254,.202],[0xe19343,-.269,.478,.313,.25,.117,.041],
    [light,-.269,.433,.349,.064,.073,.031],[gold,.102,.487,.273,.038,.13,.034],
    [light,.102,.487,.279,.112,.036,.035]
  ];
  const wings=sides.map(s=>[
    [blue,s*.076,-.166,0,.249,.391,.324],[gold,s*.076,-.285,0,.26,.054,.337],
    [light,s*.08,-.132,.174,.173,.039,.028],[light,s*.08,-.132,.175,.039,.174,.03],
    ...[-1,0,1].map(i=>[i?0xce8252:cream,s*(.108+i*.076),-.414-i*.045,.026,.081,.242,.249,s*i*.111])
  ]);
  const foot=[[0xfe9117,0,0,.02,.196,.14,.346],
    ...sides.map(s=>[light,s*.048,-.026,.173,.081,.067,.108])];
  return {coat,wings,foot,head:offset(owlHead(),0,0,0,.652)};
}

export function dockCourier(){
  const {coat,wings,foot,head}=courierParts();
  const all=coat.concat(offset(head,0,1.044,0));
  sides.forEach((s,i)=>all.push(...offset(wings[i],s*.33,.73,0),...offset(foot,s*.17,.12,.08)));
  return all;
}

export function courierMesh(T,box,material,parts){
  return new T.Mesh(blockMesh(T,box,parts),material);
}
