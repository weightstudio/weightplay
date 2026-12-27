import {reefParts,hinge} from './reef.mjs?v=4d978d5cd67b&wp-media=29ea5f56b4e0364d';

// Species order follows the Reef Fisher journal. All mouth coordinates
// describe the actual front face, including the long lower jaw of the snapper.
export function lagoonFish(i) {
  const skin=[0xffa02c,0xa4d36b,0xff826c,0x84dadc,0xe7ab45,0xffb532,
    0xc5a6ef,0x44dfbf,0xef97ba,0xfacb59,0x527bce,0x65e6cf][i];
  const ink=0x143449,pearl=0xfff2ce,gold=0xffdf74,foam=0xd0fff8;
  const mouth=i===4?[.84,-.12,0]:[.635,.025,0];
  if(i===0||i===7)return {...reefParts(i===0?'gold':'mint'),pivot:[hinge,0,0],mouth};
  const ray=i===3||i===10, puffer=i===1, jelly=i===6, horse=i===8;
  const accent=[0,0x407766,0xc33454,0x3189a3,0x307953,0xca4439,0x704895,0,0xb14977,0x884239,0x213f86,0x157997][i];
  const body=[],tail=[];
  const pivot=horse?[-.1,-.27,0]:jelly?[0,-.166,0]:[i===4?-.58:hinge,0,0];
  if(ray) {
    body.push([skin,0,0,0,1.036,.216,.76],[pearl,.074,-.094,0,.854,.108,.625]);
    for(const s of [-1,1]) {
      body.push([skin,-.082,.012,s*.466,.753,.165,.405],
        [accent,-.185,.014,s*.743,.573,.111,.265],
        [foam,-.292,.012,s*.894,.294,.082,.146]);
      for(const x of [-.24,.034])body.push([foam,x,.097,s*.518,.087,.031,.096]);
      if(i===10)body.push([accent,-.39,.012,s*1.024,.35,.087,.39],
        [skin,.496,.042,s*.306,.243,.106,.126]);
    }
    tail.push([accent,-.172,0,0,.49,.1,.116],[skin,-.468,0,0,.213,.062,.072]);
  } else if(horse) {
    body.push([skin,.204,.04,0,.532,.376,.364],[skin,.007,-.178,0,.36,.291,.302],
      [pearl,.12,-.19,0,.206,.244,.319],[gold,.148,.302,0,.133,.232,.16,-.4],
      [accent,-.128,.022,0,.226,.093,.119,.32],[foam,.066,.229,0,.13,.127,.172]);
    tail.push([skin,.013,-.119,0,.156,.35,.173,.094],
      [skin,-.145,-.275,0,.408,.137,.168],[accent,-.318,-.197,0,.131,.216,.164],
      [pearl,-.25,-.106,0,.148,.095,.136]);
  } else if(jelly) {
    body.push([skin,0,.045,0,.99,.356,.557],[0xe5d6ff,0,.245,0,.757,.141,.456],
      [accent,0,-.145,0,1.05,.131,.581],[foam,0,.334,0,.435,.074,.301]);
    tail.push([accent,0,0,0,.865,.091,.165]);
    for(const j of [-2,-1,0,1,2]){
      const h=.46+.12*(1+j%2);
      tail.push([j%2?skin:0xe5d6ff,j*.174,-h/2,0,.092,h+.051,.119],
        [foam,j*.174,-h,0,.11,.097,.132]);
    }
  } else {
    const h=puffer?.671:i===2?.58:.48, d=puffer?.636:.442;
    body.push([skin,0,0,0,.91,h,d],[pearl,.06,-h*.42,0,.777,.153,d+.012],
      [skin,pivot[0]+.072,0,0,.286,.24,.281]);
    if(puffer) {
      body.push([skin,-.034,.331,0,.617,.131,.502]);
      for(const x of [-.26,-.09,.09,.26])body.push([gold,x,.42,0,.081,.166,.133]);
    }
    if(i===2)body.push([accent,-.125,.327,0,.586,.145,.158],
      [pearl,-.205,.422,0,.455,.099,.122],[skin,-.344,.522,0,.187,.154,.094]);
    if(i===4)body.push([skin,.507,-.047,0,.327,.306,.411],[pearl,.64,-.12,0,.4,.16,.448],
      [accent,-.091,.283,0,.628,.14,.139],[accent,-.185,.372,0,.344,.098,.113]);
    if(i===5||i===11) {
      body.push([accent,.015,.281,0,.652,.129,.184]);
      for(const n of [-1,0,1])body.push([i===5?gold:foam,n*.214,.391,0,.131,n?.193:.343,.141,-n*.2]);
    }
    if(i===9)body.push([accent,.072,.347,0,.077,.274,.079],
      [accent,.279,.477,0,.483,.079,.078],[0xfffcad,.513,.411,0,.171,.183,.169]);
    for(const s of [-1,1]){
      body.push([accent,-.11,-.061,s*(d/2+.034),.302,.095,.165,.3],
        [pearl,-.205,.104,s*d/2,.083,.084,.036]);
      if(i===11||i===5)body.push([accent,.053,.037,s*.22,.125,.435,.055,.38]);
      if(puffer)body.push([accent,.052,.207,s*.32,.097,.094,.026]);
    }
    tail.push([accent,-.096,0,0,.304,.159,.121]);
    for(const s of [-1,1])tail.push([skin,-.258,s*.106,0,.222,.22,.091,s*.51],
      [accent,-.365,s*.192,0,.127,.196,.078,s*.38]);
  }
  if(i!==4)body.push([skin,.501,.025,0,.226,horse?.118:.169,.219],
    [horse?gold:pearl,.607,.025,0,.056,.083,.202]);
  for(const s of [-1,1]){
    const z=ray?.193:horse?.18:puffer?.318:jelly?.28:.222;
    const y=ray?.12:.084;
    body.push([ink,.349,y,s*z,.128,.14,.069],[0xffffff,.377,y+.028,s*(z+.034),.045,.047,.023]);
    if(ray)body.push([foam,.348,.192,s*z,.053,.026,.053]);
  }
  return {body,tail,pivot,mouth};
}
