// One local +Z face, centred on the skull. Ears, hats and weapons live on
// each game's own rig. All parts are axis aligned for the SVG portrait baker.
export function raiderFace(kind,fur,{light=0xffe5b5,iris=0x317884,stern=false}={}){
  const ink=0x232337,white=0xfffaf2,owl=kind==='owl';
  const striped=['badger','raccoon','panda'].includes(kind);
  const p=[[fur,0,0,0,.94,.78,.70]];
  if(striped)p.push([light,0,.193,.344,.131,.411,.058]);
  if(kind==='fox'){
    p.push([0xffd03c,.019,.277,.366,.092,.183,.048],
      [0xffd03c,-.02,.175,.369,.164,.056,.055],
      [0xffd03c,-.061,.11,.369,.075,.096,.051]);
  }
  for(const s of [-1,1]){
    if(owl)p.push([light,s*.222,-.033,.347,.433,.503,.136]);
    else p.push([light,s*.366,-.177,.338,.231,.207,.126]);
    if(striped)p.push([ink,s*.236,.05,.372,.236,.417,.102]);
    if(kind==='panda')p.push([light,s*.336,.151,.37,.229,.094,.123]);
    const z=striped||owl?.431:.365;
    p.push([ink,s*.207,.032,z,.202,.236,.057],
      [iris,s*.205,-.013,z+.033,.126,.097,.029],
      [white,s*.207-.032,.084,z+.044,.066,.071,.025]);
    if(stern)p.push([ink,s*.121,.149,z,.127,.068,.072]);
    if(kind==='wolf'||kind==='fox')p.push([light,s*.438,-.081,.187,.159,.188,.312]);
    if(kind==='bear')p.push([0xd77961,s*.36,-.106,.416,.112,.061,.029]);
  }
  if(owl)p.push([0xffb52a,0,-.102,.451,.183,.124,.159],[0xe07b24,0,-.197,.433,.108,.071,.134]);
  else{
    p.push([light,0,-.212,.405,kind==='bear'?.541:.477,.227,.203],
      [ink,0,-.13,.517,.16,.103,.079],[ink,0,-.223,.512,.039,.104,.031]);
    if(kind==='rabbit')p.push([white,0,-.296,.5,.125,.094,.063]);
  }
  return p;
}

// A split band at the back of the hood distinguishes allies facing away.
export function hoodMarks(fur,trim){
  return [[trim,0,.363,-.061,.16,.09,.617],
    [trim,0,.173,-.351,.143,.386,.066],
    [fur,0,.219,-.389,.068,.083,.028]];
}
