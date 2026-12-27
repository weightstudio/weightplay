// Reusable block creatures in Y-up bind space, looking down +Z. Each call
// owns its pose data. No game state, engine imports or texture requests.
import {beetleParts} from './beetle.mjs?v=71c31fd2b5f6&wp-media=f389953a4cf2453b';

export const C={gold:0xf6ba46,light:0xffdb78,cream:0xffedc7,orange:0xec6b16,darkOrange:0xba431c,red:0xb92d38,redLight:0xeb5250,brown:0x593628,eye:0x261c20,white:0xfff9e8,iris:0xbb6f26,steel:0xd8e8e5,teal:0x46b6ad,navy:0x25464d,green:0x5b8b54,leaf:0x86b868,earth:0x456b53,path:0xb4a57c,wood:0x78543b,woodLight:0xb28250,stone:0x819797,water:0x3e9dba,blue:0x6bc4da};
export const box=(bone,color,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>({bone,color,x,y,z,w,h,d,rx,ry,rz});
export function beastDesign(type,region=1){
 const bird=['bird','moth','ash','bat','bellwing','saltwing','disc','seed','shadow','spike'].includes(type),boss=type==='boss',elite=['elite','hauler','lancer','sunward'].includes(type),burrow=['burrow','wheel','ram','drill','fin'].includes(type),size=boss?2.1:elite?1.25:1;
 const bones=[['body',0,0,0],['head',0,.65,.38],['leftArm',-.4,.6,0],['rightArm',.4,.6,0],['leftLeg',-.25,.3,.3],['rightLeg',.25,.3,.3],['backLeft',-.25,.3,-.3],['backRight',.25,.3,-.3]];
 const identityColors={sprout:0x78a64e,vine:0x507c4a,moth:0x9874bb,wheel:0x667d91,moss:0x718d4b,pump:0x779597,jelly:0x77b9dd,shell:0xc8ac8d,saltwing:0x83acb3,clay:0xc3774b,spider:0x995d45,ram:0x9e6439,wolf:0x8fb2c0,mirror:0x93bfd7,claw:0x8a969a,ash:0x8c6252,hauler:0x797d7b,fin:0x7b819f,bat:0x776593,crab:0x538a83,lancer:0x7d935d,disc:0xa1b7b6,seed:0xb5bf7b,shield:0x454f6b,bellwing:0x827488,scarab:0x8471a8,drill:0x787a87,spike:0x8c65a4,sunward:0xc9a34e,shadow:0x5a547d};
 const body=boss?[C.brown,0x466c52,0x466675,0xbe7455,0xa95735,0x88b5c7,0x505a63,0x568d8c,0x618b64,0x454251,0x74608d,0xdac285][region-1]:identityColors[type]??(bird?C.teal:burrow?C.navy:elite?C.stone:C.green);
 // The same eight pivots drive the field and the codex. Give each family
 // a distinct footprint and profile before adding its species markings.
 const crab=type==='crab'||(boss&&[4,11].includes(region));
 const insect=['sprout','scarab','spider'].includes(type);
 const machine=['pump','claw','drill','hauler','wheel','disc'].includes(type)||boss&&[3,7].includes(region);
 const moth=type==='moth'||type==='ash';
 const helm=type==='shield'||type==='sunward';
 const soft=type==='jelly'||type==='moss';
 const h=bird?.73:crab?.64:boss?.84:.78;
 const b=[];
 const put=(...part)=>b.push(box(...part));
 const pair=fn=>{fn(-1,2);fn(1,3);};
 const dark=machine?C.navy:boss?0x512c32:0x30232b;
 const accent=type==='ash'?0xff893c:type==='moth'?0xffd590:type==='bat'?0xc698db:
  type==='saltwing'?0xdcfaff:type==='shadow'?0xc499ff:type==='seed'?C.leaf:
  type==='spike'?0xe7bbff:type==='bellwing'?C.gold:machine?C.blue:C.teal;
 const wide=crab||type==='shell'||type==='mirror';
 put(0,body,0,crab?.48:.57,-.06,wide?1.04:bird?.58:.79,crab?.39:bird?.46:.58,bird?.85:1);
 put(0,machine?C.navy:soft?C.blue:C.cream,0,.418,.14,bird?.46:.63,.205,.62);
 put(1,body,0,h,.45,bird?.62:.76,.55,.55);
 // Brow plane and large, separated eyes read through the high camera.
 for(const s of [-1,1]){
  put(1,dark,s*.2,h+.093,.732,.173,.208,.06);
  put(1,C.eye,s*.2,h+.088,.765,.123,.15,.028);
  put(1,machine?accent:C.white,s*.2-.019,h+.126,.782,machine?.1:.052,.057,.019);
  if(!soft)put(1,boss||elite?C.gold:machine?C.steel:dark,s*.203,h+.218,.717,.247,.063,.099,0,0,s*(boss?.33:.16));
 }
 if(bird){
  put(1,moth?C.light:C.gold,0,h-.057,.797,.236,.126,.242);
  put(1,C.darkOrange,0,h-.139,.766,.157,.068,.151);
  pair((s,wing)=>{
   // Staggered remiges, scalloped moth wings or forked bat membranes.
   const membrane=moth||type==='bat';
   put(wing,body,s*.505,.64,-.04,.51,.149,.62,0,0,s*.13);
   put(wing,accent,s*.711,.71,.06,.37,.11,membrane?.66:.41,0,s*.14,s*.24);
   put(wing,membrane?body:C.navy,s*.849,.747,-.059,.202,.089,.46,0,s*.22,s*.26);
   put(wing,accent,s*.616,.64,-.365,.297,.087,.31,0,s*.25);
   if(moth){
    put(wing,dark,s*.681,.785,.015,.177,.036,.18,0,.4);
    put(wing,C.cream,s*.681,.812,.015,.086,.03,.09,0,.4);
    put(1,body,s*.161,1.094,.46,.057,.31,.06,0,0,-s*.39);
    put(1,accent,s*.213,1.247,.46,.121,.125,.12);
   }else if(type==='bat'){
    put(1,body,s*.226,1.123,.423,.182,.395,.17,0,0,-s*.24);
    put(1,accent,s*.237,1.163,.518,.085,.21,.052,0,0,-s*.24);
    put(wing,0x422f56,s*.71,.795,.262,.55,.076,.09,0,s*.16,s*.24);
   }else put(0,accent,s*.124,.613,-.537,.199,.123,.456,-.21,-s*.18);
  });
  if(type==='bird'||type==='saltwing'){
   put(1,accent,0,1.058,.392,.153,.238,.398,-.38);
   put(0,type==='bird'?C.gold:C.white,0,.423,.289,.519,.32,.345);
  }
 }else if(type==='jelly'){
  put(0,0x4a89b6,0,.74,.02,1.12,.18,1.04);
  put(0,0x93ddf4,0,.972,.053,1.048,.361,.955);
  put(0,0xc9f4fc,0,1.201,.038,.712,.141,.67);
  for(const [i,s,z] of [[4,-1,.3],[5,1,.3],[6,-1,-.3],[7,1,-.3]]){
   put(i,0x3d90b8,s*.301,.322,z,.128,.545,.115,0,0,s*.187);
   put(i,0xbaffff,s*.35,.109,z,.162,.132,.15);
  }
 }else{
  if(!insect&&!crab&&!machine&&!helm){
   put(1,C.cream,0,h-.126,.776,.515,.227,.243);
   put(1,dark,0,h-.058,.899,.181,.106,.072);
   pair(s=>{
    if(!soft&&!['shell','clay','vine','mirror','fin'].includes(type)){
     put(1,body,s*.29,h+.32,.415,.214,type==='wolf'?.381:.227,.224,0,0,-s*.19);
     put(1,C.cream,s*.297,h+.329,.537,.12,type==='wolf'?.214:.114,.036,0,0,-s*.19);
    }
    if(boss||burrow)put(1,C.cream,s*.315,h-.06,.81,.106,.328,.132,0,0,-s*.26);
   });
  }else{
   put(1,dark,0,h-.092,.731,.462,.108,.086);
   pair(s=>put(1,machine?C.steel:C.cream,s*.163,h-.149,.789,.109,.149,.116,0,0,-s*.23));
  }
  for(const [bone,s,z] of [[4,-1,.3],[5,1,.3],[6,-1,-.3],[7,1,-.3]]){
   const joint=insect||crab;
   put(bone,body,s*(joint?.42:.26),.261,z,joint?.45:.239,.282,.232,0,0,-s*(joint?.29:0));
   put(bone,machine||boss?C.navy:C.brown,s*(joint?.571:.26),.109,z+.029,joint?.14:.261,.19,joint?.139:.318);
  }
 }
 if(type==='gnawer'){
  pair(s=>{
   put(1,0xf79635,s*.305,.656,.752,.18,.21,.184);
   put(1,C.white,s*.059,.509,.895,.098,.164,.071);
  });
  // A bundle of stolen wheat tied across the back.
  put(0,C.red,0,.612,.129,.826,.131,.16);
  for(const s of [-1,0,1]){
   put(0,0xe6972e,s*.169,.939,-.179,.167,.164,.669,0,s*.126);
   put(0,C.light,s*.194,.988,-.43,.17,.155,.266,0,s*.126);
  }
  put(0,0x843d21,0,.962,-.124,.55,.223,.119);
 }
 if(elite)pair(s=>{
  put(0,C.navy,s*.393,.64,-.081,.151,.55,.731);
  put(0,C.gold,s*.424,.844,-.081,.208,.124,.76);
  put(0,C.light,s*.48,.655,.08,.069,.167,.17,0,0,.42);
 });
 if(type==='wheel')for(const [s,bone]of [[-1,2],[1,3]])bones[bone]=['hub',s*.43,.54,-.15];
 if(type==='drill')bones[2]=['auger',0,.65,1];
 // Attachments follow the existing hand, wheel, head or wing motion.
 if(type==='wheel'||boss&&region===3)pair((s,arm)=>{
  const bone=boss?0:arm,x=boss?.595:.43,r=boss?.563:.455;
  for(let i=0;i<4;i++)put(bone,i%2?C.stone:C.navy,s*x,r+.08,-.15,.223,2*r,r*.802,i*Math.PI/4);
  put(bone,C.steel,s*(x+.115),r+.08,-.15,.072,r*1.28,r*1.28,.32);
  put(bone,C.gold,s*(x+.163),r+.08,-.15,.095,.232,.234,.32);
 });
 if(crab||type==='claw')pair((s,arm)=>{
  const shell=type==='claw'?C.steel:boss&&region===11?0xcf96e5:0xf27b32;
  put(arm,body,s*.568,.629,.253,.311,.225,.551,-.17,s*.24);
  put(arm,shell,s*.713,.69,.608,.424,.358,.415);
  put(arm,shell,s*.813,.761,.929,.178,.227,.336,-.19,-s*.26);
  put(arm,C.cream,s*.59,.628,.877,.146,.136,.298,.11,s*.228);
 });
 if(type==='shield'||type==='sunward'){
  // Kept below the eyes, with a raised boss and two gilded edges.
  const enamel=type==='sunward'?0xe59026:0x353755;
  put(1,enamel,0,.492,.846,.889,.597,.151);
  put(1,C.gold,0,.758,.862,.937,.084,.18);
  put(1,C.gold,0,.467,.943,.291,.291,.066,0,0,.785);
  put(1,type==='sunward'?C.white:C.teal,0,.467,.991,.154,.154,.046,0,0,.785);
  pair(s=>put(1,C.gold,s*.405,.498,.936,.061,.532,.059));
 }
 if(boss){
  // Guardian silhouettes, ordered by the twelve campaign regions.
  const crest=[null,C.light,C.leaf,C.gold,C.blue,C.orange,0xc8f9ff,0xff7129,0x70d4db,C.leaf,C.gold,0xedabff,C.light][region];
  put(0,C.red,0,.67,.18,.925,.21,.215);
  put(1,crest,0,h+.219,.74,.116,.116,.07,0,0,.785);
  pair((s,arm)=>{
   if(!crab&&region!==3){
    put(arm,dark,s*.491,.795,-.095,.347,.436,.637);
    put(arm,crest,s*.503,1.007,-.095,.383,.115,.674);
   }
   switch(region){
    case 1: // Sheaves, hung bells and curled horn tips.
     put(0,C.wood,s*.208,1.008,-.185,.347,.422,.703);
     put(0,C.gold,s*.208,1.228,-.185,.292,.161,.731);
     put(1,C.cream,s*.427,1.127,.414,.219,.224,.253);
     put(1,C.light,s*.496,1.291,.414,.115,.261,.17,0,0,s*.26);
     put(arm,C.gold,s*.597,.817,.237,.172,.224,.161);
     break;
    case 2:
    case 9:{
     const cloud=region===9;
     put(0,C.wood,s*.496,1.305,-.236,.176,.879,.182,0,0,-s*.39);
     put(0,cloud?C.steel:C.woodLight,s*.76,1.528,-.234,.511,.154,.18);
     put(0,cloud?C.white:C.leaf,s*.677,1.777,-.219,.478,.201,.434);
     put(0,cloud?C.teal:C.green,s*.881,1.616,-.254,.342,.163,.357);
     if(cloud)put(0,C.light,s*.929,1.359,-.218,.105,.312,.12);
     break;
    }
    case 3:
     put(1,C.stone,s*.256,1.124,.421,.189,.178,.617);
     put(0,C.woodLight,s*.201,1.035,-.188,.297,.309,.732);
     break;
    case 4:
     put(0,C.teal,s*.362,.764,-.17,.504,.28,.836);
     put(1,C.gold,s*.319,1.006,.433,.132,.42,.174,0,0,-s*.261);
     break;
    case 5:
     put(1,C.darkOrange,s*.39,1.243,.451,.241,.56,.244,0,0,-s*.44);
     put(1,C.orange,s*.486,1.537,.454,.182,.264,.202,0,0,s*.234);
     put(0,C.woodLight,s*.241,1.213,-.174,.46,.701,.842);
     put(0,C.brown,s*.241,1.24,-.19,.105,.743,.898);
     break;
    case 6:
     put(0,0x407e98,s*.325,1.039,-.182,.556,.455,1.01);
     put(0,crest,s*.316,1.291,-.193,.386,.168,.706,0,s*.2);
     break;
    case 7:
     put(0,C.navy,s*.401,1.125,-.317,.304,.825,.354);
     put(0,C.orange,s*.401,1.537,-.317,.341,.141,.39);
     put(arm,C.stone,s*.685,.676,.326,.41,.602,.566);
     put(arm,C.orange,s*.685,.557,.33,.438,.115,.59);
     break;
    case 8:
     put(arm,C.teal,s*.73,.805,-.005,.671,.169,.763,0,s*.22,s*.245);
     put(arm,C.cream,s*.966,.909,-.13,.254,.139,.412,0,s*.22,s*.245);
     break;
    case 10:
     put(0,C.navy,s*.385,1.104,-.144,.377,.783,.679);
     put(0,C.gold,s*.384,1.438,-.144,.439,.129,.727);
     put(1,C.gold,s*.23,1.277,.422,.128,.239,.148,0,0,-s*.171);
     break;
    case 11:
     put(0,0x9877c4,s*.331,.856,-.151,.568,.432,.926);
     put(0,crest,s*.32,1.229,-.205,.185,.668,.217,0,0,-s*.339);
     break;
    case 12:
     for(let i=0;i<3;i++){
      const a=(i+.5)*Math.PI/6;
      put(0,C.gold,s*Math.sin(a)*.819,.94+Math.cos(a)*.819,-.302,.201,.398,.165,0,0,-s*a);
     }
     put(0,C.navy,s*.256,1.239,-.18,.532,.442,.739);
     break;
   }
  });
  if(region===3)put(0,C.navy,0,.643,-.15,1.18,.19,.19);
  if(region===8)put(0,C.teal,0,.88,-.144,.364,.295,.433);
  if(region===4||region===10){
   put(0,C.gold,0,1.102,-.115,.608,.599,.55);
   put(0,C.brown,0,.897,-.115,.763,.106,.646);
   put(0,C.light,0,1.452,-.115,.25,.164,.249);
  }
  if(region===6||region===8||region===12){
   put(0,region===12?C.orange:C.blue,0,1.273,-.144,.431,.648,.52,0,0,region===12?.785:0);
   put(0,crest,0,1.56,-.144,.216,.292,.416);
  }
 }else{
  // Species equipment. Side pieces inherit the limb that actually strikes.
  switch(type){
   case 'elite':
   case 'burrow':
    pair(s=>{
     put(0,type==='elite'?C.gold:body,s*.225,.888,-.124,.423,.282,.796,0,0,-s*.189);
     put(0,C.steel,s*.277,.991,-.14,.175,.124,.659,0,0,-s*.189);
    });
    if(type==='burrow')put(1,C.steel,0,1.109,.639,.138,.461,.183,.49);
    if(type==='elite')put(1,C.red,0,1.176,.366,.13,.298,.534,-.205);
    break;
   case 'scarab':
   case 'sprout':{
    const {shell}=beetleParts({coat:body,rim:type==='sprout'?C.leaf:0xd7b2f7});
    for(const [color,x,y,z,w,height,d,roll] of shell)put(0,color,x,y+.824,z-.108,w,height,d,0,0,roll);
    pair(s=>{
     if(type==='sprout')put(1,C.leaf,s*.156,1.237,.357,.198,.532,.169,0,0,-s*.61);
    });
    if(type==='scarab')put(1,0xe9c4ff,0,1.109,.639,.138,.461,.183,.49);
    break;
   }
   case 'vine':
   case 'clay':
    for(let i=0;i<3;i++)put(0,type==='vine'?C.leaf:0xf1a770,0,.884,-.394+i*.244,.745-i*.082,.179,.285,-.158);
    put(0,body,0,.46,-.724,.204,.207,.647,.245,.274);
    if(type==='vine')put(1,C.red,0,.554,1.033,.117,.089,.54);
    break;
   case 'moss':
   case 'crab':
    put(0,C.green,0,.862,-.105,.985,.252,.824);
    for(const s of [-1,1]){
     const y=s<0?1.264:1.124;
     put(0,C.cream,s*.214,1.062,-.166,.133,.423,.149);
     put(0,type==='crab'?0xe06b44:0xaccd53,s*.214,y,-.167,.433,.185,.448);
     put(0,C.light,s*.214,y+.117,-.167,.244,.083,.248);
    }
    break;
   case 'pump':
    put(0,C.wood,0,1.211,-.317,.192,.897,.197);
    for(let i=0;i<4;i++){
     const a=i*Math.PI/2+.264;
     put(0,i%2?C.cream:C.teal,.255*Math.cos(a),1.541+.255*Math.sin(a),-.212,.484,.145,.116,0,0,a);
    }
    put(0,C.gold,0,1.541,-.12,.174,.179,.128);
    break;
   case 'shell':
   case 'mirror':
    put(0,type==='shell'?0xba8066:0x497c9b,0,.913,-.16,1.083,.237,.861);
    for(const s of [-1,0,1])put(0,type==='shell'?C.cream:0xbdf1ff,s*.267,1.092-Math.abs(s)*.079,-.194,.265,.271,.696,0,s*.114,-s*.284);
    break;
   case 'spider':
    put(0,0x683b38,0,.766,-.257,.912,.546,.68);
    put(0,C.orange,0,1.032,-.257,.275,.059,.285,0,.785);
    pair((s,arm)=>{
     for(const z of [-.165,.164]){
      put(arm,body,s*.577,.512,z,.55,.104,.099,0,0,s*.288);
      put(arm,C.brown,s*.841,.34,z,.109,.594,.11,0,0,s*.262);
     }
    });
    break;
   case 'ram':
    pair(s=>{
     put(1,C.cream,s*.41,1.162,.359,.239,.506,.279,0,0,-s*.365);
     put(1,0xf9bb76,s*.49,1.291,.512,.225,.234,.399,.401);
     put(1,C.brown,s*.49,1.163,.681,.134,.204,.14);
    });
    break;
   case 'wolf':
    put(0,body,0,.751,-.659,.295,.321,.639,.631);
    put(0,0xc8faff,0,.973,-.911,.274,.262,.315,.631);
    pair(s=>put(1,C.cream,s*.317,.643,.595,.241,.276,.25,0,0,s*.419));
    break;
   case 'hauler':
    put(0,C.woodLight,0,1.142,-.155,.986,.662,.838);
    put(0,C.wood,0,1.456,-.155,1.05,.131,.908);
    pair(s=>put(0,C.navy,s*.307,1.178,-.155,.119,.75,.884));
    break;
   case 'fin':
   case 'spike':
    for(const s of (type==='fin'?[0]:[-1,0,1]))put(0,s?0xcba8ff:C.blue,s*.241,1.023,-.146,.14,s?.543:.789,s?.218:.539,-.224,0,-s*.329);
    break;
   case 'lancer':
    put(2,C.wood,-.496,.674,.301,.313,.201,.249);
    put(2,C.wood,-.599,.933,.378,.106,1.571,.119);
    put(2,C.steel,-.599,1.786,.378,.243,.26,.129,0,0,.785);
    put(2,C.red,-.599,1.487,.265,.171,.16,.417);
    break;
   case 'disc':
   case 'shadow':
    put(0,C.navy,0,1.03,-.099,.812,.275,.808);
    put(0,accent,0,1.201,-.099,1.044,.112,1.014,0,.374);
    put(0,body,0,1.299,-.099,.602,.098,.584,0,.374);
    break;
   case 'seed':
    put(0,C.leaf,0,1.031,-.073,.101,.589,.11);
    pair(s=>put(0,C.cream,s*.251,1.334,-.072,.577,.121,.216,0,s*.17,s*.27));
    break;
   case 'bellwing':
    put(0,C.navy,0,.847,-.147,.338,.218,.299);
    put(0,C.gold,0,1.158,-.147,.528,.461,.51);
    put(0,C.brown,0,.959,-.147,.622,.106,.612);
    put(0,C.light,0,1.456,-.147,.171,.17,.177);
    break;
   case 'drill':
    for(let i=0;i<3;i++){
     const w=.442-.111*i;
     put(2,i===1?C.navy:C.steel,0,.65,.91+i*.201,w,w,.223,0,0,.311*i);
    }
    break;
   case 'sunward':
    put(1,C.light,0,1.147,.394,.151,.47,.258,0,0,.085);
    break;
   case 'claw':
    put(0,C.navy,0,.925,-.169,.677,.182,.593);
    put(0,C.orange,0,1.064,-.171,.233,.137,.266);
    break;
  }
 }
 return {bones,boxes:b,scale:size,grounded:!bird};
}

// Put the enamel diadem on the brow instead of burying a badge in the
// creature's cargo. It follows the head in windup, recoil and recovery.
export function crownChief(design){
 const forehead=design.boxes.find(part=>part.bone===1);
 const y=forehead.y+.34;
 design.scale*=1.65;
 design.boxes.push(box(1,C.gold,0,y,.661,.627,.137,.183),
  box(1,C.red,0,y+.106,.728,.183,.184,.139,0,0,.785));
 for(const s of [-1,1])design.boxes.push(box(1,C.light,s*.252,y+.094,.652,.119,.198,.169,0,0,-s*.223));
 return design;
}
