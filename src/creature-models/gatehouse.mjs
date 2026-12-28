// +Z faces the viewer. The caller owns flags, defenders and siege motion.
export function gatehouse(allied) {
  const roof=allied?0x178177:0x9e4034;
  const ridge=allied?0x48ae91:0xd56944;
  const stone=allied?0x637879:0x877364;
  const gold=0xf5be58, timber=0x593626;
  const parts=[
    [0,.68,0,1.32,1.36,1.82,stone],
    [0,.57,.932,.82,1.14,.08,0x223637],
    [0,1.16,.99,1.44,.13,.15,timber],
    [0,1.32,0,1.71,.14,2.09,roof],
    [0,1.435,0,1.49,.11,1.92,ridge],
    [0,1.65,0,1.26,.32,1.6,roof],
    [0,1.54,.834,1.28,.058,.058,gold,true],
    [0,1.18,1.09,.38,.205,.08,gold,true],
    [0,1.18,1.14,.24,.115,.045,roof],
  ];
  for(const s of [-1,1]){
    parts.push([s*.52,.59,.97,.158,1.18,.18,0xe3c59b],
      [s*.54,.146,.99,.27,.28,.27,stone],
      [s*.19,.481,.986,.31,.957,.047,timber],
      [s*.19,.69,1.02,.32,.062,.032,gold,true],
      [s*.77,1.455,0,.22,.116,2.11,ridge],
      [s*.79,1.578,.951,.117,.157,.121,gold,true]);
  }
  return parts;
}

// Local -Z forward. Short crests stay below the health bar and windup mark.
export function commanderTrim(kind,coat){
  const brass=0xeab964, jade=0x70f6ce, ink=0x342e38;
  const parts=[];
  for(const s of [-1,1]){
    if(kind==='warlord')parts.push([s*.34,1.57,0,.115,.39,.14,brass,true,-s*.33],
      [s*.41,1.716,-.04,.137,.121,.235,coat]);
    if(kind==='charger')parts.push([s*.28,1.488,.18,.12,.118,.45,brass,true],
      [s*.28,1.525,.48,.12,.108,.232,coat]);
    if(kind==='weaver')parts.push([s*.34,1.59,.1,.296,.094,.54,coat,false,s*.34],
      [s*.446,1.68,.1,.072,.108,.43,0xe3caff]);
    if(kind==='summoner')parts.push([s*.338,.735,-.55,.059,.602,.48,brass,true],
      [s*.423,.747,-.55,.06,.222,.223,ink]);
    if(kind==='bulwark')parts.push([s*.403,1.013,0,.31,.17,.48,coat],
      [s*.403,1.107,0,.289,.057,.45,brass,true]);
    if(kind==='healer')parts.push([s*.36,1.45,.12,.094,.17,.42,jade]);
  }
  if(kind==='summoner')parts.push([0,.705,-.55,.85,.6,.45,0xa77138],[0,1.02,-.55,.89,.06,.48,brass]);
  if(kind==='weaver')parts.push([-.46,1,-.15,.13,1.1,.1,0xd5dceb,true]);
  if(kind==='warlord')parts.push([0,.96,.34,.9,.85,.12,coat],[0,.97,.418,.47,.47,.045,brass,true,Math.PI/4]);
  if(kind==='healer')parts.push([0,.81,.4,.52,.49,.21,coat],[0,.81,.52,.308,.084,.04,jade],[0,.81,.52,.084,.308,.045,jade]);
  return parts;
}
