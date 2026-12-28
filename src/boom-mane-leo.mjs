// WeightPlay's Boom Mane Leo, authored against the golden lion poster.
// Bind coordinates are in character space, feet at y=0, face toward +Z.
// Geometry is independent of the scene, weapon, costume attachments and pose.
export function createLeoDesign() {
  const bones = [
    ['body',0,0,0], ['head',0,.87,0,10],
    ['leftArm',-.56,.57,0,10], ['rightArm',.56,.57,0,10],
    ['leftLeg',-.26,.64,0], ['rightLeg',.26,.64,0],
    ['cape',0,.72,-.34,10], ['tail',.36,.7,-.35],
    ['rightForearm',.08,-.31,.02,3], ['rightHand',0,-.21,.10,8],
    ['torso',0,.68,0], ['leftFoot',0,-.5,.12,4], ['rightFoot',0,-.5,.12,5],
    ['leftForearm',-.08,-.31,.02,2], ['leftHand',0,-.21,.10,13]
  ];
  const boxes = [];
  function block(bone,color,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    boxes.push({bone,color,x,y,z,w,h,d,rx,ry,rz});
  }
  const gold = 0xffb529, honey = 0xf2921c, cream = 0xffe5a2;
  const red = 0xc32732, trim = 0xffca45;
  block(0,honey,0,.69,0,.80,.22,.55);
  block(10,gold,0,1.03,0,.85,.74,.56);
  block(10,cream,0,1.00,.28,.48,.49,.12);
  block(10,red,0,1.35,.01,.94,.16,.65);
  block(10,0x723322,0,1.28,.38,.31,.31,.095,0,0,.16);
  block(10,trim,0,1.28,.43,.27,.27,.075,0,0,.16);
  block(10,0x804121,0,1.26,.475,.112,.09,.02);
  for(const x of [-.072,0,.072]) block(10,0x804121,x,1.33-Math.abs(x)*.22,.475,.049,.053,.02);

  for(const [s,upper,elbow,hand,leg,foot] of [[-1,2,13,14,4,11],[1,3,8,9,5,12]]){
    block(upper,gold,s*.59,1.12,0,.31,.32,.35);
    block(upper,0xf1a122,s*.57,1.23,.01,.37,.16,.38,0,0,-s*.10);
    block(upper,trim,s*.575,1.29,.03,.35,.085,.36,0,0,-s*.10);
    block(elbow,honey,s*.64,.89,.04,.31,.29,.32);
    block(elbow,0xb85e18,s*.64,.82,.06,.335,.11,.34);
    block(elbow,trim,s*.64,.84,.068,.353,.066,.355);
    block(hand,0xffc658,s*.64,.73,.15,.32,.22,.28);
    block(leg,honey,s*.27,.43,0,.35,.47,.41);
    block(foot,gold,s*.27,.15,.105,.42,.24,.57);
    for(const toe of [-.12,0,.12]) block(foot,cream,s*.27+toe,.14,.39,.108,.14,.105);
    // Three joined folds, narrowing at the collar and catching light at the hem.
    block(6,s<0?0xa82330:0xe44339,s*.33,1.04,-.54,.57,.72,.17,.26,s*.12,s*.08);
    block(6,s<0?red:0xeb4736,s*.42,.67,-.70,.65,.28,.17,.28,s*.16,s*.11);
    block(6,trim,s*.42,.55,-.749,.65,.075,.18,.28,s*.16,s*.11);
  }
  block(6,0xd83634,0,1.0,-.625,.34,.72,.18,.28);
  block(6,trim,0,.82,-.786,.17,.17,.04,.28,0,Math.PI/4);
  for(let i=0;i<4;i++) block(7,gold,.42+i*.14,.66-i*.052,-.45-i*.12,.17,.16,.23,0,-.28);
  block(7,0xe96512,.95,.50,-.94,.28,.32,.32,0,.20,.24);
  block(7,0xffb524,1.01,.58,-1.00,.21,.24,.22,0,.12,.25);

  // Three overlapping tiers taper towards the cape. Broad top planes stay
  // distinct at the high gameplay camera, even when the hero faces away.
  block(1,0xb33a11,0,1.96,-.26,1.44,1.02,.65);
  block(1,0xd94a0d,0,2.36,-.29,1.24,.58,.68);
  block(1,0xf4730c,-.08,2.61,-.13,.95,.38,.66,0,0,.055);
  block(1,0xff9e19,.03,2.74,-.06,.53,.36,.61,-.09,-.06,.055);
  block(1,0xf36b0d,.04,2.43,-.57,.54,.47,.32,-.14,0,.04);
  block(1,0xce420b,.02,1.96,-.55,.44,.51,.29,.09,0,-.05);
  for(const s of [-1,1]){
   block(1,0xe85a0e,s*.62,2.38,-.23,.48,.53,.67,-.05,s*.09,-s*.13);
   block(1,0xff8810,s*.48,2.57,-.09,.42,.41,.55,0,0,-s*.12);
   block(1,0xea580b,s*.48,2.12,-.53,.41,.44,.31,.04,s*.12,s*.14);
   block(1,0xd2460b,s*.79,2.05,-.16,.46,.51,.73,0,s*.08,-s*.08);
   block(1,0xf87a0f,s*.72,1.98,.17,.39,.46,.41,.05,s*.10,-s*.16);
   block(1,0xbf360d,s*.61,1.66,-.13,.46,.45,.69,.05,0,s*.16);
   block(1,0xe5550b,s*.59,1.64,.18,.35,.34,.36,0,s*.08,s*.12);
  }
  // Pitch the entire face towards the player, including the smile and
  // catchlights. The animated head pivot remains at the original neck.
  const pitch=-.14, co=Math.cos(pitch), si=Math.sin(pitch);
  function face(color,x,y,z,w,h,d,roll=0){
   block(1,color,x,1.97+(y-1.97)*co-z*si,(y-1.97)*si+z*co,w,h,d,pitch,0,roll);
  }
  face(0xffb323,0,1.94,.12,1.09,.94,.75);
  face(0xffc23b,0,1.98,.471,.97,.67,.087);
  for(const s of [-1,1]){
   face(0xffda70,s*.59,2.405,.27,.34,.38,.29,-s*.08);
   face(0x833519,s*.59,2.405,.426,.18,.21,.058,-s*.08);
   face(0xff9519,s*.55,2.315,.458,.11,.105,.06);
   face(0x321a1b,s*.235,2.00,.527,.144,.205,.057);
   face(0xfff8dc,s*.235-.025,2.045,.561,.052,.06,.016);
   face(0x542419,s*.252,2.15,.545,.306,.092,.098,s*.32);
  }
  face(0xfa7809,-.125,2.396,.413,.48,.236,.29,.085);
  face(0xff9811,.185,2.515,.304,.34,.224,.31,-.09);
  face(0xffedbb,0,1.756,.53,.765,.322,.269);
  face(0x5b281e,0,1.899,.679,.25,.13,.117);
  face(0x71321e,0,1.841,.681,.148,.062,.087);
  face(0x482021,.092,1.717,.671,.192,.033,.029,.15);
  face(0x482021,.201,1.758,.67,.099,.036,.03,.79);
  // Leather baldric and gold cape chevron.
  block(10,0x71351f,-.07,1.002,.354,.134,.91,.066,0,0,.87);
  block(10,0xffc344,.228,.759,.399,.19,.17,.044,0,0,.75);
  block(10,0x733316,.228,.759,.426,.098,.081,.021,0,0,.75);
  for(const s of [-1,1])block(6,0xffbf39,s*.186,.94,-.724,.339,.071,.057,.28,0,s*.52);
  return {bones,boxes};
}

// The broad faces stay flat. A narrow chamfer catches the rim light in motion.
export function createLeoBlockGeometry(three) {
  const square = new three.Shape();
  square.moveTo(-.465,-.465);
  square.lineTo(.465,-.465);
  square.lineTo(.465,.465);
  square.lineTo(-.465,.465);
  square.closePath();
  const block = new three.ExtrudeGeometry(square,{
    depth:.93, bevelEnabled:true, bevelSize:.035, bevelThickness:.035,
    bevelSegments:1, steps:1
  });
  return block.translate(0,0,-.465);
}
