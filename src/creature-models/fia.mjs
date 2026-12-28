// Fia. +Z forward. Each part stores tint, local centre, dimensions and roll.
const fur=0xff7a16,orange=0xe7490c,cream=0xffefcb,white=0xffffff,ink=0x321717;
const bolt=0xffdc38,glow=0xfff69a,gold=0xff9b05,blue=0x005ac9,cyan=0x00c9f8;
export function foxHead(){
  const parts=[
    [fur,0,0,0,1.038,.843,.838],[orange,0,.359,-.033,.901,.217,.747],
    [cream,0,-.243,.418,.64,.267,.242],[ink,0,-.219,.557,.148,.109,.063],
    [ink,0,-.319,.532,.177,.043,.032],[fur,-.106,.494,.177,.225,.242,.234,.38],
    [bolt,.043,.302,.438,.115,.223,.077,-.43],[bolt,0,.207,.447,.193,.069,.068],
    [bolt,-.051,.114,.443,.088,.192,.065,-.42]
  ];
  for(const s of [-1,1]){
    parts.push([fur,s*.433,.501,.001,.304,.385,.327,s*-.245],
      [ink,s*.486,.687,.001,.23,.164,.33,s*-.245],
      [cream,s*.438,.503,.164,.167,.22,.048,s*-.245],
      [orange,s*.516,-.097,.154,.192,.241,.359,s*.23],
      [cream,s*.391,-.169,.349,.309,.181,.184,s*.208],
      [white,s*.233,.031,.428,.215,.262,.051],
      [ink,s*.211,.025,.462,.152,.253,.04],
      [blue,s*.215,-.023,.482,.118,.125,.032],
      [cyan,s*.217,-.068,.496,.104,.048,.018],
      [white,s*.212-.032,.075,.491,.061,.07,.031],
      [ink,s*.256,.19,.466,.303,.074,.082,s*.306]);
  }
  return parts;
}
function gauntlet(hand){
  hand.box(0,0,0,.412,.442,.414,0xb94a09);
  hand.box(0,0,-.139,.449,.472,.161,bolt);
  for(const x of [-.107,.107])for(const y of [-.107,.107]){
    hand.box(x,y,.175,.199,.206,.219,gold);
    hand.box(x,y,.284,.156,.158,.059,bolt);
    hand.box(x,y,.319,.104,.113,.023,glow);
  }
}
export function foxPose(root,frame=0){
  const wind=frame===1,strike=frame===2;
  const core=root.child(0,wind?.682:.819,0,wind?.115:0,strike?-.313:wind?.246:0);
  for(const s of [-1,1]){
    const leg=root.child(.195*s,.655,.034,-.106*s,0,s*.276);
    leg.box(0,-.19,0,.282,.473,.317,orange);
    leg.box(0,-.422,0,.246,.254,.274,ink);
    leg.box(0,-.554,.066,.309,.163,.443,cream);
    leg.box(0,-.444,0,.281,.086,.318,gold);
  }
  core.box(0,.066,0,.663,.69,.499,fur);
  core.box(0,.122,.235,.383,.429,.089,cream);
  core.box(0,-.147,0,.698,.116,.539,ink);
  core.box(0,-.147,.267,.163,.146,.061,gold);
  const tail=core.child(.18,-.05,-.204,-.667,0,-.841);
  tail.box(0,.339,0,.271,.78,.31,orange);
  tail.box(0,.781,0,.414,.59,.414,fur);
  tail.box(0,1.121,0,.371,.224,.375,cream);
  tail.box(0,1.278,0,.23,.12,.243,cream);
  const head=core.child(0,.847,.017,wind?.17:-.043,strike?.17:0,wind?.123:-.045);
  for(const [c,x,y,z,w,h,d,r=0] of foxHead())head.box(x,y,z,w,h,d,c,0,0,r);
  core.box(0,.365,.014,.849,.201,.704,blue);
  core.box(0,.404,.022,.866,.081,.716,cyan);
  core.box(.247,.311,.37,.163,.163,.066,bolt,0,0,.785);
  const scarf=core.child(.233,.377,-.247,0,.3,wind?-.093:.491);
  for(let i=0;i<4;i++){
    scarf.box(.155+i*.253,Math.sin(i*1.78)*.081,0,.298,.207,.067,blue);
    scarf.box(.155+i*.253,.082+Math.sin(i*1.78)*.081,.016,.298,.052,.071,cyan);
  }
  scarf.box(1.083,-.068,0,.177,.186,.128,bolt,0,0,.783);
  for(const s of [-1,1]){
    const hit=strike&&s===1;
    const arm=core.child(.277*s,.207,0,0,hit?-.695*s:wind?.41*s:0,hit?.155:wind?-.477:.071);
    arm.box(.146*s,-.057,.057,.319,.266,.318,orange);
    arm.box(.286*s,-.091,.19,.227,.24,.335,ink);
    const wrist=arm.child(.31*s,hit?.072:-.066,hit?.896:wind?.267:.485,-.081,0,.125*s);
    if(hit)arm.box(.306*s,-.025,.496,.236,.235,.539,gold);
    gauntlet(wrist);
  }
}
