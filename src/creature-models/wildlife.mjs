// Y up, face +Z. Same box tuple as forestModel and blockMesh, roll in radians.
import {forestModel} from './forest.mjs?wp-media=e282900004d5edf7';
export const wildlife = Object.freeze([
  'rabbit','fox','penguin','koala','owl','panda','lion','giraffe','elephant',
  'chick','frog','whale','snake','cat','dog','bear','cow','zebra','hippo','monkey'
]);

export function wildlifeModel(name) {
  const id=wildlife.indexOf(name);
  if(id<0) throw new RangeError('Unknown animal '+name);
  if(id<9) {
    const parts=forestModel(name);
    if(name==='giraffe'){
      // Expose the neck at small quiz-card sizes, without changing the rig in Forest.
      for(const p of parts){
        if(p[2]>1.5) p[2]+=.8;
        else if(p[5]===1.25){p[2]+=.4;p[5]+=.8}
      }
      for(let i=0;i<3;i++)parts.push([0x98401b,i%2?.13:-.12,1.47+i*.316,.375,.225,.221,.053]);
    }
    return parts;
  }
  const parts=[],box=(...v)=>parts.push(v);
  const pair=fn=>{for(const s of [-1,1])fn(s)};
  const ink=0x241c31, milk=0xfffbec, peach=0xff9b87, honey=0xffb315;
  const chestnut=0x9f4922, cream=0xffe0a6, coffee=0x582936;
  function eyes(x,y,z,size=.225,cx=0){
    pair(s=>{
      box(ink,cx+x*s,y,z,size,size*1.25,.105);
      box(milk,cx+x*s-.03,y+.057,z+.052,size*.36,size*.39,.025);
    });
  }
  if(name==='whale'){
    const blue=0x1771cb,sky=0x38bafa;
    box(blue,0,.92,0,1.95,1.31,1.92);
    box(sky,0,1.56,0,1.59,.21,1.49);
    box(0xc4f6ff,0,.425,.035,1.96,.48,1.93);
    box(ink,0,.705,.963,.88,.067,.038);
    pair(s=>{
      box(0x3671b0,s*.51,.766,.965,.18,.09,.043,s*.32);
      box(blue,s*1.05,.735,-.063,.83,.26,.67,-s*.57);
      box(sky,s*1.316,.55,-.061,.3,.285,.66,-s*.57);
      box(blue,s*.403,1.458,-1.49,.92,.245,.638,s*.37);
      box(0x47ddff,s*.218,2.36,.069,.491,.144,.18,s*.26);
      box(0x70edff,s*.496,2.283,.069,.172,.21,.18);
    });
    box(blue,0,.907,-1.16,.82,.712,.67);
    box(blue,0,1.208,-1.401,.521,.5,.454);
    box(0x23bdee,0,1.977,.069,.165,.69,.17);
    eyes(.659,.942,.967);
    return parts;
  }
  if(name==='snake'){
    const lime=0x87ce27, green=0x15904d;
    box(green,0,.222,-.193,1.84,.428,1.377);
    box(lime,-.14,.516,-.21,1.518,.347,1.076);
    for(let i=0;i<4;i++){
      box(i%2?green:lime,.208+i*.287,.179+i*.035,.535-i*.068,.332,.31-i*.042,.325);
      box(cream,-.27,.682+i*.196,.352,.478,.181,.14);
    }
    box(green,-.27,1.078,.043,.666,1.032,.572);
    box(lime,-.27,1.71,.236,1.408,.789,1.019);
    box(cream,-.27,1.399,.518,1.192,.25,.744);
    box(lime,-.27,1.587,.787,.754,.259,.414);
    pair(s=>{
      box(green,-.27+s*.17,1.635,.992,.082,.053,.032);
      box(0xea3865,-.27+s*.086,1.448,1.17,.095,.052,.26);
    });
    box(0xea3865,-.27,1.448,.98,.255,.055,.225);
    for(let i=0;i<3;i++)box(green,-.27,2.12,.59-.33*i,.32,.064,.212);
    eyes(.474,1.79,.765,.225,-.27);
    return parts;
  }
  if(name==='chick'){
    box(0xffc520,0,.837,0,1.39,1.27,1.19);
    box(0xffeb79,0,1.41,.154,1.574,.859,1.195);
    box(0xfff1b2,0,.689,.6,.99,.739,.119);
    pair(s=>{
      box(0xef7412,s*.389,.14,.314,.48,.265,.738);
      box(honey,s*.795,.808,0,.376,.68,.728,s*.368);
      box(peach,s*.59,1.203,.759,.21,.105,.069);
    });
    box(0xf7860b,0,1.194,.86,.448,.216,.36);
    box(0xd85513,0,1.066,.814,.315,.113,.286);
    box(honey,-.062,1.937,.162,.253,.375,.279,.385);
    box(0xff8b0e,.097,1.873,.156,.202,.246,.242,-.39);
    eyes(.437,1.44,.776);
    return parts;
  }
  if(name==='frog'){
    const leaf=0x57c741,moss=0x16855d;
    box(moss,0,.548,-.171,1.39,.872,1.25);
    box(0xf6ffae,0,.535,.423,1.025,.738,.282);
    box(leaf,0,1.167,.129,1.875,.737,1.298);
    pair(s=>{
      box(moss,s*.805,.382,-.19,.575,.629,.874);
      box(leaf,s*.472,.481,.501,.34,.68,.345,s*.121);
      for(let j=0;j<3;j++)box(leaf,s*(.282+j*.189),.109,.645,.175,.209,.509-j*.046);
      box(leaf,s*.576,1.588,.355,.618,.641,.757);
      box(milk,s*.576,1.628,.725,.431,.443,.101);
      box(peach,s*.671,1.172,.784,.253,.122,.046);
      box(moss,s*.147,1.285,.788,.084,.064,.043);
      box(ink,s*.422,1.082,.793,.201,.06,.047,s*.278);
    });
    box(ink,0,1.054,.795,.69,.066,.044);
    eyes(.576,1.635,.794);
    return parts;
  }
  const cat=name==='cat',dog=name==='dog',hippo=name==='hippo';
  const zebra=name==='zebra',cow=name==='cow',monkey=name==='monkey';
  const coat={cat:0xfc9135,dog:0xe8a64b,bear:0x9f542d,cow:milk,zebra:milk,hippo:0x947cce,monkey:0xb9652e}[name];
  const hoof=zebra||cow, y=hoof?1.815:hippo?1.315:1.59;
  box(coat,0,.749,-.254,hippo?1.493:1.237,.988,1.472);
  box(hippo?0xc7a1eb:monkey?cream:milk,0,.755,.441,.774,.799,.235);
  pair(s=>{
    for(const z of [.346,-.799]){
      box(coat,s*.434,.431,z,.397,.627,.454);
      box(hoof?ink:hippo?0x655190:monkey?coffee:cream,s*.434,.143,z+.048,.43,.28,.556);
    }
    if(hoof){
      box(coat,s*.857,y+.409,.18,.58,.254,.354,s*.505);
      box(peach,s*.956,y+.466,.36,.246,.115,.057,s*.505);
    }else if(cat){
      for(let j=0;j<3;j++)box(coat,s*(.519+j*.051),y+.506+j*.144,.29,.489-j*.126,.186,.466);
      box(peach,s*.548,y+.603,.52,.206,.21,.041);
    }else if(dog){
      box(chestnut,s*.812,y+.171,.135,.396,.934,.733,s*.189);
      box(coffee,s*.876,y-.213,.147,.362,.232,.711,s*.189);
    }else{
      const ex=hippo?.647:monkey?.844:.625,ey=y+(hippo?.541:monkey?.101:.49);
      box(hippo?coat:coffee,s*ex,ey,.126,.46,.467,.409);
      box(monkey?cream:peach,s*ex,ey,.319,.258,.26,.078);
    }
  });
  box(coat,0,y,.139,1.554,1.048,1.29);
  if(hoof)box(coat,0,1.268,.031,.899,.8,.832);
  if(cat||dog||monkey){
    const track=monkey?[[.56,.53],[.86,.606],[1.108,.789],[1.246,1.061],[1.256,1.34],[1.066,1.54],[.849,1.45],[.814,1.21]]:
      [[.54,.597],[.786,.716],[.993,.924],[1.098,1.171],[1.153,1.421]];
    track.forEach(([x,h],j)=>box(j===track.length-1?cream:j%2&&cat?chestnut:coat,x,h,-.855,.34,.356,.36));
  }
  if(zebra){
    box(ink,0,y+.453,-.293,.318,.653,1.11);
    for(let i=0;i<3;i++){
      box(ink,(i-1)*.389,y+.48,.226,.163,.119,1.142);
      box(ink,(i-1)*.389,y+.332,.775,.163,.358,.067);
      pair(s=>box(ink,s*.616,.809,-.815+.358*i,.083,.877,.165));
    }
  }
  if(cow){
    pair(s=>box(cream,s*.497,y+.573,.102,.195,.418,.275,s*.26));
    box(ink,-.389,y+.333,.519,.57,.415,.561);
    box(ink,.616,.765,-.555,.09,.65,.533);
    box(ink,.642,y+.085,.142,.298,.643,.475);
  }
  if(monkey)pair(s=>box(cream,s*.321,y+.012,.774,.681,.759,.082));
  if(cat)for(let i=-1;i<=1;i++)box(chestnut,i*.19,y+.429,.72,.108,.228,.191);
  if(dog)box(chestnut,-.415,y+.181,.781,.512,.611,.068);
  eyes(hippo?.535:.427,y+.087,.833);
  if(hoof||hippo){
    const muzzle=zebra?0x42384b:cow?0xf899a0:0xc998e3;
    box(muzzle,0,y-.302,.86,hippo?1.59:1.057,hippo?.538:.467,.657);
    pair(s=>{
      box(zebra?ink:hippo?0x673777:0x873643,s*.258,y-.24,1.196,.119,.105,.048);
      if(hippo)box(milk,s*.458,y-.607,1.081,.225,.239,.191);
    });
    if(hippo)box(coffee,0,y-.457,1.196,1.289,.064,.04);
  }else{
    box(monkey?cream:milk,0,y-.234,.824,.769,.418,.379);
    box(ink,0,y-.298,1.014,.059,.158,.033);
    box(cat?peach:ink,0,y-.151,1.038,.253,.164,.119);
    if(dog)box(0xfc607e,0,y-.453,1.017,.201,.189,.066);
    if(cat)pair(s=>{for(let j of [-1,1])box(coffee,s*.591,y-.235+j*.081,.861,.598,.036,.075,s*j*.148)});
  }
  return parts;
}
