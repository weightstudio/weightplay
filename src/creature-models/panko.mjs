// Panko. World units in metres, Y up, +Z towards the viewer.
// The field renderer uses the same head without festival accessories.
const ink=0x211f34,fur=0x353149,cream=0xfff2d8,white=0xfffdfa;
const red=0xe03120,wine=0x92233b,gold=0xffb326,amber=0xc06a18,jade=0x279763;
export function pandaHead(box,{band=red,compact=false,beat=0}={}){
  box(0,0,0,1.02,.722,.76,cream);
  box(0,.351,-.008,.947,.11,.708,white);
  box(0,.392,-.008,.823,.062,.59,cream);
  box(0,.273,-.005,1.059,.114,.797,band);
  box(0,.223,.389,1.05,.035,.037,compact?gold:wine);
  for(const s of [-1,1]){
    box(s*.449,.357,-.087,.268,.28,.254,ink,0,0,-s*.125);
    box(s*.451,.385,.044,.169,.154,.038,fur,0,0,-s*.125);
    box(s*.42,-.196,.007,.211,.254,.765,cream);
    box(s*.243,-.036,.383,.225,.276,.063,ink,0,0,s*.206);
    box(s*.314,-.099,.389,.126,.157,.061,ink,0,0,s*.206);
    box(s*.222,-.011,.416,.144,.189,.045,white);
    box(s*.206,-.027,.442,.112,.141,.025,0x8a4520);
    box(s*.203,-.006,.455,.089,.102,.019,0x241729);
    box(s*.189,.028,.468,.049,.051,.018,white);
    if(!compact){
      box(s*.261,.114,.414,.234,.055,.049,ink,0,0,s*(.126+.13*beat));
      box(s*.365,-.19,.405,.117,.039,.032,0xffab8b);
    }
  }
  box(0,-.187,.403,.277,.145,.139,white);
  box(0,-.139,.491,.153,.072,.065,ink);
  box(0,-.285,.433,.175,.118+beat*.012,.056,0x671b28);
  box(0,-.308,.464,.116,.052,.019,0xff635b);
  for(const s of [-1,1])box(.093*s,-.259,.427,.045,.041,.04,0x671b28,0,0,.3*s);
  box(.534,.281,.244,.065,.132,.132,gold);
  if(!compact){
    box(.57,.281,.244,.023,.072,.069,amber);
    box(.425,.274,.406,.101,.104,.038,gold);
    box(.425,.274,.43,.051,.055,.019,wine);
    box(-.39,.487,-.056,.091,.176,.079,jade,0,0,.49);
    box(-.452,.516,-.051,.156,.068,.076,0x86bf2f,0,0,-.24);
    box(.51,.26,-.215,.163,.136,.159,wine);
    for(const s of [-1,1])box(.628,.229+s*.074,-.243,.262,.103,.127,red,0,.12,s*.343);
  }
}

// A box emitter and nested local pivots keep each bamboo stick with its hand.
export function pandaPose(group,frame){
  if(![0,1,2].includes(frame))throw RangeError('Unknown Panko pose');
  const wind=+(frame===1),beat=+(frame===2);
  const {box,child}=group.child(0,.836-.073*wind-.035*beat,0,.067*beat,-.087+.185*wind,-.058+.098*wind);
  box(0,0,0,.896,.759,.71,cream);
  box(0,.235,0,.971,.308,.739,ink);
  box(0,-.252,0,.968,.179,.772,red);
  box(0,-.293,0,.973,.051,.782,wine);
  box(0,-.343,0,.923,.074,.75,jade);
  box(0,-.413,0,.765,.145,.638,cream);
  box(0,-.119,-.397,.276,.235,.189,white);
  const head=child(0,.744+.023*wind,.038,-.067+.124*beat,-.043,-.034-.05*beat);
  pandaHead(head.box,{beat});
  const drum=child(0,-.029,.431,-.072,0,0);
  drum.box(0,0,0,.601,.581,.246,0x68302a);
  drum.box(0,0,.085,.553,.552,.161,gold);
  drum.box(0,0,.138,.473,.472,.083,0xffdb61);
  drum.box(0,0,.177,.364,.362,.034,beat?white:0xfff5b2);
  drum.box(0,0,.196,.28,.28,.022,beat?0xffd842:gold);
  drum.box(0,0,.21,.142,.141,.018,white);
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      drum.box(s*.247,t*.246,.152,.096,.094,.077,amber);
      drum.box(s*.247,t*.246,.196,.049,.05,.03,0xffed8a);
    }
    box(.326*s,.256,.38,.118,.386,.081,amber,-.083,0,-s*.47);
    box(.326*s,.266,.437,.101,.105,.061,gold);
    box(.326*s,.266,.472,.052,.053,.021,jade);
    box(.389*s,-.25,.356,.159,.141,.141,wine);
    box(.389*s,-.25,.429,.113,.111,.037,gold);
    box(.389*s,-.246,.452,.055,.055,.023,jade);
    box(.435*s,-.377,.285,.143,.251,.085,red,0,.11,-s*.43);
    box(.464*s,-.455,.31,.147,.053,.102,gold,0,.11,-s*.43);
    box(s*.389,-.34,.431,.092,.134,.071,amber);
    box(s*.389,-.389,.434,.093,.056,.096,jade);
    box(s*.389,-.455,.439,.112,.104,.096,cream);
    box(s*.536,-.295,.112,.281,.129,.165,wine,0,0,-s*.535);
    box(s*.629,-.35,.145,.071,.138,.162,gold,0,0,-s*.535);
    drum.box(0,s*.252,.19,.074,.06,.032,0xffed8a);
    drum.box(s*.252,0,.19,.06,.074,.032,0xffed8a);
    const leg=group.child(s*.271,.53,0,-s*(.065+wind*.122),0,s*.24);
    leg.box(0,-.164,0,.312,.412,.339,ink);
    leg.box(0,-.308,0,.329,.094,.377,wine);
    leg.box(0,-.413,.054,.344,.199,.499,fur);
    for(const i of [-1,0,1])leg.box(i*.108,-.428,.284,.099,.14,.084,ink);
    const arm=child(s*.398,.251,0,0,-s*(.233+beat*.53),s*(.144-s*.198+wind*.323-beat*.252));
    arm.box(s*.174,0,0,.398,.268,.274,ink);
    const hand=arm.child(s*.348,0,.017,0,-s*.39,0);
    hand.box(s*.055,0,0,.209,.281,.28,red);
    hand.box(s*.089,0,0,.056,.287,.301,gold);
    hand.box(s*.145,0,0,.065,.282,.294,jade);
    hand.box(s*.246,0,0,.235,.268,.273,fur);
    hand.box(s*.228,-.018,.138,.141,.115,.077,ink);
    const grip=hand.child(s*.249,.037,.051);
    const stick=beat ? grip.aimAt(child(0,0,0),s*.123,.032,.689)
      : grip.child(0,0,0,.02,0,-s*.365);
    stick.box(0,.119,0,.081,.836,.084,amber);
    stick.box(0,.396,0,.109,.55,.111,0x81bc25);
    stick.box(0,.598,0,.099,.155,.092,0xbede31);
    for(const h of [-.228,.183,.484])stick.box(0,h,0,.122,.042,.124,gold);
    stick.box(s*.085,.348,0,.167,.069,.074,jade,0,0,s*.48);
    stick.box(-s*.073,.259,0,.133,.06,.067,0x6da82b,0,0,-s*.433);
  }
}
