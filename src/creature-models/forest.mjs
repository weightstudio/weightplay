// Y up, face +Z, feet at y=0. A fresh array per call lets games recolour a
// single character without sharing transforms or mutating other instances.
export const forestSpecies=Object.freeze([
  'mouse','rabbit','fox','penguin','koala','owl','panda','lion','giraffe','elephant','lionKing'
]);
const ink=0x241829, white=0xfffaf1, cream=0xffe5bb, rose=0xff8494, gold=0xffba27;
const teal=0x01a49f, jade=0x007e61, navy=0x27204e, toast=0x804021;
const coats=[0xab86db,0xffefe1,0xf26614,0x27325a,0x9990a7,0x633f99,white,
  0xffbe2d,0xffc342,0x778cc7,0xffdf80];
export function forestModel(kind) {
  const slot=forestSpecies.indexOf(kind);
  if(slot<0) throw new RangeError('Unknown forest animal '+kind);
  const coat=coats[slot], parts=[];
  const put=(...p)=>parts.push(p);
  const pair=fn=>{for(const s of [-1,1])fn(s);};
  const bird=kind==='penguin'||kind==='owl', panda=kind==='panda';
  const king=kind==='lionKing', lion=king||kind==='lion';
  const long=kind==='giraffe', fox=kind==='fox', mouse=kind==='mouse';
  const elephant=kind==='elephant', rabbit=kind==='rabbit', koala=kind==='koala';
  const y=long?2.19:rabbit?1.49:lion?1.82:1.68;
  const dark=mouse?0x735297:elephant?0x475688:koala?0x615e73:lion?0xc1640c:ink;
  const paw=mouse?rose:bird?0xf7a113:fox||long?toast:panda?ink:koala?dark:coat;
  const bib=rabbit?0xffded3:lion?cream:white;
  // The belly and four feet stay broad enough to read without a ground plane.
  put(coat,0,.73,-.16,1.22,1.12,1.24);
  put(bib,0,.72,.431,.81,.87,.17);
  if(long) put(coat,0,1.445,.03,.67,1.25,.68);
  pair(s=>{
    put(paw,s*.395,.159,.25,.401,.318,.548);
    if(!bird) put(paw,s*.398,.162,-.516,.404,.324,.432);
    if(bird) {
      put(kind==='owl'?navy:coat,s*.722,.749,-.14,.36,.96,.734,s*.29);
      if(kind==='owl') put(gold,s*.812,.394,.219,.214,.082,.063,s*.29);
    } else {
      put(panda?ink:coat,s*.549,.742,.275,.296,.65,.456,s*.112);
      put(paw,s*.586,.436,.324,.304,.232,.432);
    }
  });
  if(mouse||fox||lion){
    const tip=fox?white:mouse?rose:king?gold:0xed8110;
    for(let i=0;i<5;i++){
      const w=fox?.51+.044*i:mouse?.17:.215;
      put(i>2?tip:fox?coat:mouse?0xe4699f:coat,.48+i*.184,.443+.041*i*i,-.633-i*.087,w+.062,w+.22,w+.089);
    }
    if(mouse||lion) put(tip,1.234,1.27,-.981,mouse?.241:.365,.46,mouse?.213:.39);
  }
  if(rabbit||fox){
    put(teal,0,1.07,-.001,1.421,.222,1.216);
    put(0x28dbca,-.215,.885,.577,.257,.34,.142,-.15);
    put(teal,.637,1.011,-.746,.27,.205,.676,-.13);
    put(0x28dbca,.934,.934,-.959,.487,.219,.333,-.25);
  }
  if(mouse) {
    put(0xff798e,0,.989,.524,.197,.197,.139,.785);
    pair(s=>put(0xf04771,s*.16,.99,.51,.199,.233,.146,-s*.27));
  }
  if(rabbit||fox) {
    put(gold,-.222,.981,.652,.174,.171,.071,.785);
    if(fox) {
      put(teal,1.007,1.255,-.74,.217,.55,.231,-.51);
      put(teal,1.141,1.536,-.70,.318,.33,.307);
      put(cream,1.14,1.536,-.539,.142,.142,.06,.785);
    }
  }
  if(koala) {
    put(jade,-.214,.671,.532,.091,.566,.111,.38);
    put(0x8ace7e,-.418,.825,.564,.289,.169,.105,-.44);
    put(0x57a777,-.124,.798,.576,.273,.141,.098,.44);
  }
  if(panda){
    put(jade,0,.812,.552,1.257,.214,.131,.61);
    put(gold,0,.642,.687,.405,.415,.175,.785);
    put(0xd94221,0,.642,.782,.252,.252,.119,.785);
  }
  if(king){
    put(gold,0,.776,.595,.709,.709,.223,.785);
    put(jade,0,.776,.728,.502,.502,.189,.785);
    put(0x47fbd7,-.08,.88,.832,.135,.155,.036);
  }
  if(lion) {
    // Two stepped rings with alternating facets around the cheeks.
    const hues=king?[0xe18b07,0xffbb12,0xffd546]:[0xb64c05,0xf27b08,0xff9d0b];
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6, x=Math.sin(a), h=Math.cos(a);
      put(hues[i%2],x*.854,y+h*.819,.04,.559,.544,1.185);
      put(hues[1+i%2],x*.893,y+h*.821,.602,.382,.398,.259);
    }
    if(king){
      put(0x9e550c,0,y+.99,.43,1.117,.282,.467);
      for(const s of [-1,0,1]) put(gold,s*.423,y+1.165,.446,.243,s?.329:.51,.446);
      put(jade,0,y+1.098,.691,.217,.217,.077,.785);
    }
  }
  const width=lion?1.357:long?1.29:elephant?1.71:1.56;
  put(coat,0,y,.106,width,1.182,1.244);
  const face=.728;
  if(kind==='owl') {
    put(navy,0,y+.596,.017,1.725,.187,1.397);
    put(0xb47126,0,y+.713,-.05,1.379,.103,1.197);
    put(navy,0,y+.76,-.082,1.309,.197,1.178);
    put(0x493578,0,y+.932,-.178,.822,.193,.827);
    put(gold,0,y+.664,.772,.293,.293,.129,.785);
  }
  pair(s=>{
    if(mouse||elephant||koala) {
      const x=s*(width*.5+.185), h=y+(elephant?.095:.387);
      const inner=koala?0x94d4bf:elephant?0xe7a3b1:0xff98bc;
      put(coat,x,h,.016,.693,elephant?1.138:.774,.529);
      put(coat,x,h,.016,.81,elephant?.902:.557,.441);
      put(inner,x,h,.288,.484,elephant?.814:.514,.07);
    }
    if(rabbit){
      put(coat,s*.396,y+1.01,.033,.424,1.288,.473,-s*.158);
      put(0xff9b9e,s*.4,y+1.025,.277,.209,.924,.072,-s*.158);
      put(teal,s*.47,y+1.43,.043,.461,.136,.514,-s*.158);
      put(gold,s*.483,y+1.557,.044,.462,.11,.514,-s*.158);
    }
    if(fox){
      put(coat,s*.581,y+.645,.044,.407,.677,.553,-s*.183);
      put(ink,s*.633,y+.933,.044,.346,.203,.557,-s*.183);
      put(cream,s*.578,y+.666,.326,.178,.304,.054,-s*.183);
    }
    if(long){
      put(toast,s*.288,y+.722,.017,.146,.411,.173);
      put(toast,s*.288,y+.921,.02,.247,.231,.254);
      put(coat,s*.729,y+.33,.007,.396,.243,.368,s*.258);
      put(toast,s*.518,y+.194,.728,.184,.226,.049);
      for(let j=0;j<3;j++) put(toast,s*.601,.534+j*.29,-.157-(j%2)*.331,.092,.207,.21);
    }
    if(panda){
      put(ink,s*.614,y+.534,.027,.433,.413,.524);
      put(0x312639,s*.337,y+.018,face,.402,.432,.104,-s*.22);
    }
    if(lion) put(cream,s*.59,y+.497,.612,.293,.288,.303);
    if(lion) {
      put(king?0xfff59a:0xffbe36,s*.845,y+.427,.748,.121,.125,.061,.785);
      put(king?0xfac022:0xe98c11,s*.399,.152,.519,.28,.075,.027);
    }
    if(fox) put(cream,s*.512,y-.213,.718,.344,.247,.122);
    if(elephant) put(0xa8c1ec,s*.434,y+.254,.724,.188,.067,.072,s*.185);
    const ex=s*(long?.265:koala?.366:.337);
    if(bird) put(cream,ex,y-.005,.721,.598,.676,.084);
    if(kind==='owl') {
      put(0xffd14d,s*.726,.91,.252,.152,.064,.044);
      put(0xffd14d,s*.726,.91,.25,.061,.159,.046);
    }
    if(kind==='owl') put(gold,ex,y+.031,.766,.4,.455,.081);
    const z=(panda||bird) ? .821 : .764;
    put(ink,ex,y+.038,z,.188,kind==='owl'?.337:.269,.104);
    put(white,ex-.025,y+.099,z+.054,.065,.078,.022);
    if(king) put(toast,ex,y+.244,.78,.341,.078,.102,s*.225);
    if(!elephant&&!bird&&!koala) put(bib,s*.182,y-.216,.781,.402,.306,.212);
    if(mouse) for(const k of [-1,1]) put(dark,s*.558,y-.215+k*.08,.808,.458,.042,.083,s*k*.134);
  });
  if(elephant){
    for(let i=0;i<4;i++) put(coat,0,y-.16-.213*i,.829+.068*i,.397-i*.029,.252,.31);
    put(dark,0,y-.814,1.13,.203,.11,.063);
    pair(s=>put(cream,s*.345,y-.41,.873,.162,.353,.346,-s*.24));
  } else if(bird){
    put(0xffb41e,0,y-.171,.864,.306,.2,.252);
    put(0xd9750c,0,y-.296,.824,.223,.106,.182);
  } else if(long){
    put(cream,0,y-.255,.796,.985,.388,.345);
    pair(s=>put(toast,s*.26,y-.21,.97,.117,.094,.05));
  } else if(koala) {
    put(0x352c3c,0,y-.149,.805,.325,.421,.279);
    put(0x8c8090,-.071,y-.029,.951,.11,.081,.028);
  } else {
    put(ink,0,y-.293,.887,.043,.157,.046);
    put(mouse||rabbit?rose:ink,0,y-.133,.931,.235,.168,.156);
  }
  return parts;
}
