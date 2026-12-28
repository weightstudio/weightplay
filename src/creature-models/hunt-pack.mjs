// Rigid sections for the two hunting arenas. Local +Z faces the target.
// Palette is supplied by the encounter, including ice and hit reactions.
export function helm(role, shell, trim, glow, visor=0x211931) {
  const pieces=[
    [shell,0,0,0,.89,.54,.66],
    [trim,0,.275,-.025,.73,.074,.56],
    [visor,0,.006,.327,.806,.254,.079],
    [trim,0,-.216,.301,.47,.103,.157],
    [visor,0,-.179,.387,.27,.054,.033],
    [trim,0,.145,.368,.119,.123,.049,.785]
  ];
  for(const s of [-1,1]){
    pieces.push(
      [glow,s*.21,.023,.378,.176,.086,.043,s*.21],
      [shell,s*.378,-.127,.34,.126,.183,.115,s*.18],
      [visor,s*.407,.145,-.04,.13,.236,.45]
    );
    switch(role){
      case 'ram':
        pieces.push([trim,s*.41,.26,.136,.212,.193,.53],
          [glow,s*.38,.26,.45,.147,.129,.24]);
        break;
      case 'gunner':
        pieces.push([visor,s*.39,.295,-.16,.132,.39,.29,-s*.43],
          [glow,s*.475,.47,-.166,.126,.089,.279,-s*.43]);
        break;
      case 'bulwark':
        pieces.push([trim,s*.445,.084,.021,.19,.55,.637],
          [shell,s*.463,.36,.036,.173,.086,.448],
          [glow,s*.445,.106,.352,.08,.107,.055]);
        break;
      case 'oracle':
        pieces.push([trim,s*.415,.301,0,.24,.104,.703,s*.51],
          [glow,s*.535,.423,-.144,.113,.211,.198,-s*.28]);
        break;
      case 'monarch':
        pieces.push([trim,s*.407,.404,-.059,.187,.515,.38,-s*.28],
          [glow,s*.494,.662,-.066,.123,.118,.226,-s*.28],
          [trim,s*.484,.041,.304,.106,.391,.156]);
        break;
      case 'hunter':
        pieces.push([visor,s*.365,.34,-.067,.202,.37,.275,-s*.31],
          [trim,s*.444,.529,-.068,.139,.134,.21,-s*.31]);
        break;
      default: throw new RangeError('Unknown hunting role '+role);
    }
  }
  if(role==='gunner')pieces.push([visor,0,.313,0,.193,.11,.55],[glow,0,.376,.05,.091,.038,.318]);
  else pieces.push([glow,0,.32,.047,.151,.046,.158,.785]);
  return pieces;
}

export function frostWolf(accent) {
  const fur=0xf6fbff, shade=0xb1d7f9, mask=0x141831;
  const parts=[
    [fur,0,.938,-.018,.86,.546,.65],
    [fur,0,1.215,-.012,.673,.062,.51],
    [mask,0,.966,.32,.795,.232,.077],
    [shade,0,.784,.353,.505,.167,.241],
    [fur,0,.814,.429,.365,.154,.198],
    [mask,0,.879,.535,.147,.088,.066],
    [mask,0,.754,.531,.105,.029,.021],
    [0x205681,0,.43,0,.64,.52,.48],
    [shade,0,.469,.237,.34,.315,.104],
    [accent,0,.634,.027,.77,.131,.649],
    [0x137879,0,.574,.351,.216,.191,.089,.785],
    [accent,0,.574,.403,.128,.128,.052,.785]
  ];
  for(const s of [-1,1])parts.push(
    [shade,s*.392,.848,.246,.188,.216,.267,s*.18],
    [fur,s*.396,.828,.307,.193,.143,.161,s*.18],
    [accent,s*.214,.975,.367,.178,.099,.043,s*.23],
    [0xffffff,s*.174,.996,.393,.052,.06,.018],
    [shade,s*.353,1.298,-.092,.241,.375,.258,-s*.29],
    [fur,s*.381,1.37,-.098,.198,.31,.272,-s*.29],
    [0x3783a2,s*.38,1.355,.049,.112,.213,.04,-s*.29],
    [accent,s*.433,1.543,-.115,.135,.114,.159,-s*.29]
  );
  return parts;
}
