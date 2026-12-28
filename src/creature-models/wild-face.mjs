// Faces look along +Z. Use the host's head dimensions and attachment point.
// Rounded first-person meshes need inset eyes; board cubes need surface details.
export function wildlifeFace(kind,coat,{rounded=false,cap=false}={}){
  const ink=0x301e2b,cream=0xffefcf,white=0xfffefa,amber=0xffb23b;
  const bird=kind==='bird'||kind==='duck',owl=kind==='owl',turtle=kind==='turtle';
  const rabbit=kind==='rabbit',fox=kind==='fox',otter=kind==='otter';
  const iris=fox?0x7947ba:bird?0x137672:turtle?0x374b25:0x934322;
  const parts=[[0,0,0,1,1,1,coat]];
  const depth=rounded?.401:.504;
  for(const s of [-1,1]){
    const x=s*.247;
    const eye={eye:true,yaw:rounded?s*.49:0};
    if(owl||fox||otter||rabbit)parts.push([x,-.004,depth-.048,.421,.602,.159,cream]);
    parts.push([x,.083,depth+.029,.238,.317,.095,ink,eye],
      [x,.027,depth+.062,.168,.152,.056,iris,eye],
      [x-.028,.151,depth+.087,.074,.079,.031,white,eye]);
    if(!bird)parts.push([s*.365,-.14,depth+.006,.164,.077,.07,turtle?0x709037:0xf48c7b]);
    if(owl){
      parts.push([s*.372,.483,-.067,.265,.358,.481,coat],
        [x,.293,.558,.381,.072,.051,amber],[s*.443,.054,.552,.052,.471,.051,amber]);
    }
    if(fox)parts.push([s*.391,-.197,.27,.306,.278,.29,cream,{roll:s*.34}]);
    if(kind==='deer')parts.push([s*.106,.242,.462,.073,.11,.041,cream]);
  }
  if(bird||owl){
    parts.push([0,-.126,.54,bird?.53:.228,.176,.43,amber],
      [0,-.233,.555,bird?.418:.141,.093,.301,0xe87024,{jaw:true}]);
    if(kind==='duck')parts.push([-.084,.514,-.071,.204,.138,.261,0x477544]);
  }else if(turtle){
    parts.push([0,-.195,.49,.786,.313,.336,0xcde977],
      [0,-.299,.646,.317,.079,.061,ink,{jaw:true}]);
    for(const s of [-1,1])parts.push([s*.151,-.129,.649,.067,.066,.051,0x45602f]);
  }else{
    const long=fox||kind==='deer';
    for(const s of [-1,1])parts.push([s*.112,-.174,.49,.406,.302,long?.413:.306,cream]);
    parts.push([0,-.101,long?.694:.643,.174,.118,.107,rabbit?0xe36e77:ink],
      [0,-.269,long?.667:.622,.158,.072,.069,ink,{jaw:true}]);
    if(rabbit)parts.push([0,-.311,.636,.089,.087,.064,white,{jaw:true}]);
    if(otter)for(const s of [-1,1])parts.push([s*.22,-.191,.635,.044,.045,.037,ink]);
  }
  if(cap){
    parts.push([0,.488,-.025,1.093,.152,1.101,0x303669],
      [0,.66,-.067,.79,.231,.763,0x344f99],
      [0,.606,.418,.232,.173,.257,amber],[0,.619,.555,.116,.097,.032,0x79ead6]);
  }
  return parts;
}

// Scale once per species, including the offsets, before placing board instances.
export function boardFace(kind,color,w,h,d,cap=false){
  return wildlifeFace(kind,color,{cap}).map(([x,y,z,a,b,c,t])=>[x*w,y*h,z*d,a*w,b*h,c*d,t]);
}
