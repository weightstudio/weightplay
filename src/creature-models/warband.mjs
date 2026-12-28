// Local +Z faces forward. Body and rig use [x,y,z,w,h,d,hex].
export const warbandKeys=Object.freeze(['cat','dog','owl','fox','normal','fast','shield','healer','burrow','thief','bossRhino','bossTortoise','bossBadger','bossBoar','bossEagle','bossElk']);
export function warbandModel(kind){
 const p=[],b=(...part)=>p.push(part);
 const gold='#f0ad30',teal='#087171',ivory='#fff0ca';
 const guard=['cat','dog','owl','fox'].includes(kind);
 if(!guard)return enemyParts(kind);
 const species={cat:'lion',dog:'turtle',fox:'fox',owl:'owl'}[kind];
 const fur={lion:'#ffb531',turtle:'#80b84b',owl:'#925836',fox:'#ed6b1f'}[species];
 const armour=teal;
 for(const s of [-1,1]){b(s*.19,.15,.02,.23,.3,.36,fur);b(s*.19,.07,.12,.25,.13,.42,'#65392a');}
 b(0,.55,0,.64,.62,.44,armour);b(0,.57,.24,.43,.39,.035,gold);b(0,.57,.27,.29,.27,.025,armour);
 b(0,.6,-.3,.64,.54,.12,armour); // cape / shell
 for(const s of [-1,1]){b(s*.42,.65,0,.2,.3,.28,gold);b(s*.43,.43,.05,.17,.22,.2,fur);}
 p.push(...warHead(species,1.065,.025,1));
 if(species==='turtle'){b(0,.58,-.35,.77,.65,.24,'#34594c');b(0,.7,-.5,.5,.3,.13,gold);b(-.5,.5,.15,.15,.58,.5,teal);b(-.59,.52,.18,.05,.42,.32,gold);}
 if(species==='fox'){b(.15,.44,-.5,.22,.24,.55,fur);b(.15,.48,-.84,.22,.2,.2,ivory);}
 if(kind==='cat'||kind==='fox'){b(-.5,.66,.1,.07,.72,.08,gold);b(-.5,.99,.17,.07,.1,.21,gold);b(-.5,.32,.17,.07,.1,.21,gold);b(-.5,.65,.3,.02,.6,.025,ivory);}
 if(kind==='owl'){
  b(-.48,.73,.213,.088,1.24,.09,'#784521');
  b(-.48,1.18,.212,.28,.08,.26,gold);
  b(-.48,1.334,.213,.224,.249,.221,'#35deeb');
  b(-.48,1.375,.324,.101,.096,.027,ivory);
 }
 // Costumes are authored to the poster: layered cape, boots, leaf clasp and
 // species-specific equipment, rather than the former uniform gold crown.
 for(const s of [-1,1]){
  b(s*.22,.34,.24,.16,.08,.055,gold);
  b(s*.3,.72,.18,.13,.12,.12,'#b68c46');
  b(s*.27,.31,-.31,.15,.12,.1,'#18585e');
 }
 b(0,.32,-.34,.3,.18,.08,'#18585e');
 b(0,.68,.29,.13,.12,.04,gold);
 b(0,.69,.315,.065,.07,.02,'#e8dab1');
 if(kind==='dog'){
  // Terraced teal shell, gold edge and a complete shield face.
  for(let j=0;j<3;j++)b(0,.55+j*.14,-.49-j*.025,.65-j*.13,.13,.12,j%2?teal:'#236b6b');
  for(const y of [.34,.68])b(-.6,y,.16,.055,.065,.34,gold);
  b(-.62,.51,.16,.06,.22,.12,'#e6cb77');
 }
 if(kind==='owl'){
  for(const s of [-1,1])for(let j=0;j<4;j++)b(s*(.33+j*.025),.75-j*.1,-.06,.16,.13,.3,j%2?'#6f533c':'#a18761');
  b(0,.82,.25,.18,.12,.035,ivory);
 }
 // Readable profile faces for the lane-facing battle camera.
 for(const s of [-1,1]){
  b(s*.335,.56,0,.035,.46,.4,teal);
  b(s*.36,.76,0,.04,.065,.43,gold);
  b(s*.36,.35,0,.04,.055,.43,gold);
  b(s*.365,.56,.04,.04,.2,.13,gold);
  b(s*.39,.57,.04,.035,.09,.075,'#8de3d1');
  b(s*.24,.12,.05,.045,.08,.28,gold);
 }
 return p;
}

// Actor-local +Z is forward. All feet rest at Y=0; only the flight species
// has a raised body. The renderer still owns world placement and animation.
function enemyParts(kind){
 const p=[],b=(x,y,z,w,h,d,c)=>p.push([x,y,z,w,h,d,c]);
 const boss=kind.startsWith('boss');
 const species={normal:'wolf',fast:'hyena',shield:'boar',healer:'deer',burrow:'badger',thief:'raccoon',bossRhino:'rhino',bossTortoise:'turtle',bossBadger:'badger',bossBoar:'boar',bossEagle:'eagle',bossElk:'deer'}[kind];
 if(!species)throw new Error(`Unknown Guard Yard model: ${kind}`);
 const ivory='#eee0be',ink='#20262c',gold='#b9904e',silver='#b3c4d1';
 const fur={wolf:'#73828a',hyena:'#aa8055',boar:boss?'#9b5536':'#69564b',deer:boss?'#384d66':'#ac7e4f',badger:'#696b6b',raccoon:'#7a7e80',rhino:'#929084',turtle:'#7e8650',eagle:'#e8e0ce'}[species];
 const armor=kind==='normal'?'#273554':kind==='fast'?'#8e3219':kind==='shield'?'#325875':kind==='bossBadger'?'#594258':kind==='bossBoar'?'#81462e':kind==='bossElk'?'#304560':kind==='healer'?'#286d52':kind==='thief'?'#603d54':kind==='bossRhino'?'#325956':'#3b4850';
 if(species==='eagle'){
  b(0,.72,0,.48,.7,.45,'#33485c');
  b(0,1.2,.14,.55,.43,.48,ivory);b(0,1.04,.48,.18,.16,.26,gold);b(0,.94,.57,.14,.16,.11,gold);
  for(const s of [-1,1]){
   b(s*.17,1.24,.392,.17,.1,.03,ink);b(s*.17,1.24,.414,.08,.065,.02,'#63bdd9');
   b(s*.17,1.34,.38,.23,.07,.1,ivory);
   for(let j=0;j<5;j++){
    const x=s*(.33+j*.16),y=.9+j*.15;
    b(x,y,-.06,.19,.46-j*.025,.18,j%2?'#3c5770':'#294056');
    b(x,y-.23+j*.012,-.06,.19,.09,.19,'#46abc3');
    b(x,y-.17+j*.012,.045,.19,.045,.025,gold);
   }
   b(s*.16,.32,.08,.11,.22,.12,gold);
   for(let j=0;j<3;j++)b(s*.16+(j-1)*.06,.19,.17,.045,.1,.28,gold);
  }
  for(let j=0;j<3;j++)b((j-1)*.13,.36,-.29,.12,.25,.25,'#355e78');
  b(0,.89,.245,.13,.15,.04,silver);return p;
 }
 const deer=species==='deer',low=['turtle','badger'].includes(species);
 const bodyY=deer?.65:low?.44:.5,legH=deer?.48:low?.23:.29;
 const bodyW=species==='turtle'?.82:boss?.75:.57;
 b(0,bodyY,-.11,bodyW,.46,.82,fur);
 b(0,bodyY-.1,.04,bodyW*.82,.24,.62,ivory);
 for(const x of [-1,1])for(const z of [-1,1]){
  const px=x*bodyW*.36,pz=z*.29-.1;
  b(px,legH*.58,pz,.18,legH,.21,fur);
  b(px,.065,pz+.045,.2,.13,.3,['badger','turtle'].includes(species)?fur:ink);
  if(species==='badger'||species==='turtle')for(let j=0;j<3;j++)b(px+(j-1)*.057,.04,pz+.22,.044,.08,boss?.21:.13,ivory);
 }
 const headY=deer?1.07:low?.6:.78,headZ=deer?.34:.47;
 if(deer)b(0,.84,.29,.29,.53,.3,fur);
 if(['wolf','hyena','boar'].includes(species)){
  p.push(...warHead(species,headY,headZ,boss?.91:.79));
 }else{
 b(0,headY,headZ,.53,.46,.44,fur);
 const muzzle=species==='rhino'?.41:species==='boar'?.37:.28;
 b(0,headY-.11,headZ+.28,muzzle,.22,.23,['wolf','badger','raccoon','deer'].includes(species)?ivory:fur);
 b(0,headY-.035,headZ+.41,muzzle*.53,.095,.055,ink);
 for(const s of [-1,1]){
  b(s*.16,headY+.055,headZ+.229,.15,.11,.035,ivory);
  b(s*.15,headY+.055,headZ+.251,.075,.09,.024,kind==='bossElk'?'#84c9ea':'#bd7d37');
  b(s*.15,headY+.16,headZ+.235,.19,.06,.07,ink);
  b(s*.2,headY+.3,headZ-.06,.16,.2,.16,fur);
  b(s*.2,headY+.31,headZ+.026,.08,.11,.024,'#aa8d7b');
 }
 // Two shoulder plates, buckles and a stepped back rather than a humanoid chest.
 for(const s of [-1,1]){
  b(s*.276,headY+.07,headZ+.08,.025,.12,.14,ivory);
  b(s*.292,headY+.07,headZ+.115,.018,.085,.065,ink);
  b(s*.282,headY+.16,headZ+.09,.035,.05,.17,ink);
 }
 }
 for(const s of [-1,1]){
  b(s*bodyW*.48,bodyY+.13,.04,.16,.26,.38,armor);
  b(s*bodyW*.49,bodyY+.285,.04,.17,.055,.4,gold);
  b(s*bodyW*.58,bodyY+.15,.12,.03,.075,.08,gold);
 }
 for(let j=0;j<3;j++)b(0,bodyY+.26+j*.035,-.31+j*.17,bodyW*.76,.07,.17,armor);
 if(['wolf','hyena','badger','boar','raccoon'].includes(species)){
  for(let j=0;j<3;j++)b(0,bodyY+.02+j*.06,-.62-j*.14,.18-j*.025,.18,.2,species==='raccoon'&&j%2?ink:fur);
 }
 if(species==='hyena'){
  for(let j=0;j<4;j++)b(0,bodyY+.33,-.33+j*.17,.16,.16,.15,'#584633');
  for(const s of [-1,1])for(let j=0;j<3;j++)b(s*bodyW*.505,bodyY-.015,-.32+j*.2,.026,.095,.095,'#654d36');
 }
 if(species==='badger'||species==='raccoon'){
  b(0,headY+.06,headZ+.245,.12,.37,.025,ivory);
  for(const s of [-1,1])b(s*.17,headY+.045,headZ+.269,.22,.055,.022,ink);
 }
 if(species==='boar'){

  for(let j=0;j<4;j++)b(0,bodyY+.37,-.31+j*.18,.17,.23,.16,'#49362c');
 }
 if(species==='rhino'){
  for(let j=0;j<4;j++)b(0,headY+.12+j*.12,headZ+.3,.2-j*.04,.13,.2-j*.035,ivory);
  b(0,headY+.1,headZ+.3,.25,.06,.26,'#7a8c47');
  b(0,headY-.19,headZ+.407,.27,.13,.035,'#573c36');
 }
 if(species==='turtle'){
  for(let j=0;j<4;j++){
   b(0,bodyY+.26+j*.13,-.14,.93-j*.16,.14,.97-j*.15,'#465052');
   for(const s of [-1,1])b(s*(.42-j*.07),bodyY+.3+j*.13,-.03,.09,.07,.09,gold);
  }
 }
 if(deer){
  const horn=kind==='bossElk'?silver:'#9b7246';
  for(const s of [-1,1]){
   b(s*.22,headY+.51,headZ-.05,.09,.48,.09,horn);
   b(s*.37,headY+.61,headZ-.05,.36,.09,.09,horn);
   b(s*.51,headY+.75,headZ-.05,.09,.34,.09,horn);
   b(s*.3,headY+.86,headZ-.05,.08,.18,.08,horn);
  }
  const gem=kind==='bossElk'?'#74bcde':'#82d5a3';
  b(0,headY+.49,headZ+.05,.2,.27,.18,gem);
  b(0,headY+.5,headZ+.15,.09,.14,.035,'#c9f1df');
  b(0,bodyY+.02,.34,.17,.2,.07,gem);
 }
 if(kind==='thief'){
  b(.37,.48,-.2,.29,.34,.32,'#8a5c39');
  b(.37,.47,-.02,.12,.09,.035,gold);
  for(let j=0;j<3;j++)b(.28+j*.08,.68+(j%2)*.07,-.17,.08,.1,.1,'#f4cc68');
 }
 // Readable specialties from the high lane camera.
 if(kind==='healer'){
  b(0,1.01,-.16,.43,.08,.41,'#137954');
  b(0,1.06,-.16,.11,.04,.33,ivory);b(0,1.06,-.16,.32,.04,.1,ivory);
  b(0,.912,-.16,.34,.12,.34,'#18b57d');
 }
 if(kind==='bossTortoise'||kind==='bossRhino'||kind==='shield'){
  for(const side of [-1,1]){
   const x=side*(bodyW*.5+.092);
   b(x,bodyY+.12,.035,.095,.38,.46,'#e5aa42');
   b(x+side*.045,bodyY+.12,.035,.045,.3,.38,armor);
   b(x+side*.07,bodyY+.12,.035,.03,.14,.14,'#8ef3ef');
  }
 }
 if(kind==='bossBadger')for(const s of [-1,1])b(s*.39,bodyY+.36,.03,.14,.16,.14,'#a779ba');
 return p;
}

// A single skull for mounted, standing and four-legged builds. The visible
// side eye wraps around the cheek, so the face also reads in a lane.
export function warHead(species,y,z,scale=1){
 const parts=[],box=(x,h,d,w,a,b,c)=>parts.push([scale*x,y+h*scale,z+d*scale,w*scale,a*scale,b*scale,c]);
 const [fur,shadow]=({
  lion:['#ffb531','#ad4813'],fox:['#f3691d','#9d3113'],owl:['#945939','#592350'],
  turtle:['#80bd4a','#367a4c'],wolf:['#7187a7','#344365'],boar:['#b35f39','#5c2c26'],
  hyena:['#d88932','#562f26'],tiger:['#ff9527','#43202b'],bear:['#ac5931','#5b2e22'],
  crane:['#fff4d7','#232637'],buffalo:['#504253','#2c202e'],cobra:['#ebdcbe','#673898']
 })[species];
 const ink='#211b2c',milk='#fff0c6',gold='#ffc243',bird=['owl','crane'].includes(species);
 box(0,0,0,.72,.58,.58,fur);
 if(species==='lion'){
  box(0,.04,-.125,.91,.83,.54,shadow);
  box(0,.396,.05,.42,.16,.47,'#eb7715');
  box(0,-.31,.1,.44,.18,.37,shadow);
 }
 for(const s of [-1,1]){
  const b=(x,...p)=>box(s*x,...p);
  if(species==='lion')for(let i=0;i<3;i++)b(.393-(i===1?0:.058),.29-.26*i,.095,.211,.246,.335,['#cd5410','#ee7716','#a04111'][i]);
  if(species==='owl'){
   b(.201,.02,.298,.325,.341,.09,milk);b(.244,.21,.275,.281,.086,.18,'#edba43');
   b(.266,.304,-.015,.185,.19,.43,shadow);
  }else if(!['turtle','crane','cobra','buffalo'].includes(species)){
   const high=['fox','wolf'].includes(species);
   b(.256,.318,-.055,.2,high?.266:.188,.23,fur);
   b(.256,.347,.068,.113,high?.156:.098,.027,shadow);
   if(high)b(.289,.483,-.055,.135,.105,.177,shadow);
  }
  if(['wolf','fox','hyena','tiger'].includes(species)){
   b(.305,-.138,.14,.167,.18,.36,milk);
   b(.359,-.081,.07,.105,.129,.24,fur);
  }
  const f=species==='owl'?.357:.3;
  b(.18,.049,f,.126,.159,.05,ink);
  b(.16,.089,f+.028,.045,.044,.014,'#ffffff');
  if(['wolf','fox','hyena','tiger'].includes(species)){
   b(.364,.052,.173,.025,.122,.088,shadow);
   b(.363,.09,.085,.021,.07,.123,shadow);
  }
  if(!['owl','turtle'].includes(species)){
   b(.208,.179,.29,.178,.061,.063,shadow);b(.095,.144,.299,.069,.062,.056,shadow);
  }
  if(species==='buffalo'){
   b(.42,.159,0,.21,.177,.18,gold);b(.521,.276,0,.119,.23,.14,milk);
   b(.561,.43,0,.079,.11,.092,gold);
  }
  if(species==='tiger')for(let j=0;j<2;j++)b(.336,.16-j*.219,-.088,.069,.087,.374,shadow);
  if(species==='boar'){
   b(.215,-.088,.395,.082,.18,.095,milk);b(.248,.041,.424,.064,.11,.074,milk);
  }
 }
 if(bird){
  const length=species==='crane'?.56:.187;
  box(0,-.081,.275+length*.5,.16,.143,length,gold);
  box(0,-.149,.338,.124,.107,.127,'#ee7622');
  if(species==='crane')box(0,.32,.024,.39,.109,.42,'#cc2838');
 }else if(species==='cobra'){
  box(0,-.098,.338,.545,.119,.207,milk);
  box(0,-.203,.308,.45,.098,.165,'#6e152e');
  for(const s of [-1,1])box(s*.152,-.218,.403,.047,.156,.056,'#ffffff');
 }else if(species==='turtle'){
  box(0,-.134,.298,.585,.209,.166,milk);box(0,-.16,.386,.21,.022,.014,shadow);
 }else if(['boar','buffalo'].includes(species)){
  box(0,-.118,.343,.372,.207,.217,'#ed9865');
  for(const s of [-1,1])box(s*.093,-.12,.455,.046,.087,.028,ink);
 }else{
  box(0,-.129,.325,.38,.205,.19,milk);box(0,-.071,.421,.151,.092,.078,ink);
  if(species==='wolf')for(const s of [-1,1])box(s*.135,-.248,.374,.047,.08,.05,'#fffdf0');
 }
 if(species==='hyena')for(const sign of [-1,1]){
  box(sign*.364,.018,-.112,.025,.092,.088,shadow);
  box(sign*.367,-.128,.004,.025,.08,.08,shadow);
  box(sign*.27,.17,.122,.091,.302,.105,shadow);
 }
 if(species==='tiger')for(const x of [-.176,0,.176])box(x,.267,.166,.067,.073,.279,shadow);
 return parts;
}
