import {raiderFace} from './raiders.mjs?v=b85a21954abc&wp-media=b8017b9486190a58';

export function lynxHead(){
  const fur=0xed8738,dark=0x4c2631,cream=0xffefd0;
  const p=raiderFace('lynx',fur,{light:cream,iris:0x13969d,stern:true});
  p.push([dark,0,.287,0,.98,.148,.724],[0xeb993b,0,.308,.387,.145,.081,.065]);
  for(const s of [-1,1]){
    p.push([fur,s*.328,.479,-.057,.22,.336,.27,-s*.17],
      [cream,s*.328,.485,.083,.114,.204,.039,-s*.17],
      [dark,s*.362,.645,-.057,.153,.128,.226,-s*.17],
      [0xb86731,s*.384,.727,-.058,.073,.095,.151,-s*.28],
      [cream,s*.245,.305,.39,.368,.226,.114],
      [0x115466,s*.245,.305,.458,.287,.169,.046],
      [0x13cdcb,s*.245,.297,.483,.229,.107,.025],
      [0xe4ffff,s*.293,.323,.498,.084,.051,.015],
      [dark,s*.46,-.053,.16,.071,.056,.255,-s*.19],
      [cream,s*.447,-.213,.15,.115,.147,.266,-s*.35]);
  }
  return p;
}
