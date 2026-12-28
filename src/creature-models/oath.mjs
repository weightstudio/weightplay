// Ceremonial armour and weapons for the ten active Peach Oath combatants.
// Head geometry is shared with the lane rigs, including asymmetric side views.
import {warHead} from './warband.mjs?wp-media=2fa957df84fd76ce';
const dresses={
 lion:['#075953','#102b3a','#ffb82e'],tiger:['#078271','#134944','#f2cf8c'],
 bear:['#ad1925','#51202a','#f5a832'],crane:['#fff0cc','#09706b','#e9ac4d'],
 fox:['#2c5294','#162856','#ffcb66'],wolf:['#35416b','#1c2340','#efa439'],
 boar:['#602542','#2a2540','#ffb333'],buffalo:['#952123','#321e34','#faae35'],
 cobra:['#833cb6','#3b2066','#ffbe3a'],hyena:['#af3020','#591c2b','#fbbf4e']
};
export const oathKeys=Object.freeze(Object.keys(dresses));
export function oathRig(id){
 if(!oathKeys.includes(id))throw new RangeError('Unknown warrior '+id);
 const [coat,dark,gold]=dresses[id],ink='#251e35',silver='#d7edff',red='#e63721',wood='#694226',cream='#fff6d2';
 const base=[],torso=[],grip=[];
 let p=base;
 const mounted=id==='boar',fly=id==='crane',snake=id==='cobra',mount=mounted?.56:0;
 const box=(x,y,z,w,h,d,c)=>p.push([x,y+mount,z,w,h,d,c]);
 const both=fn=>{for(const s of [-1,1])fn(s);};
 if(mounted){
  const horse=(x,y,z,w,h,d,c)=>p.push([x,y,z,w,h,d,c]);
  horse(0,.56,0,.56,.43,1.22,'#864421');horse(0,.83,.49,.35,.63,.36,wood);
  horse(0,1.08,.682,.39,.41,.52,'#aa5631');horse(0,.96,.963,.33,.25,.21,'#502735');
  horse(0,1.028,.866,.422,.332,.068,gold);horse(0,.64,-.695,.17,.43,.21,ink);
  both(s=>{
   horse(s*.14,1.319,.573,.092,.171,.127,wood);horse(s*.2,1.139,.738,.041,.086,.079,ink);
   for(const z of [-.4,.4]){
    horse(s*.19,.247,z,.142,.458,.166,wood);horse(s*.19,.073,z+.024,.168,.146,.217,ink);
   }
   horse(s*.294,.626,0,.072,.394,.622,dark);horse(s*.31,.466,0,.088,.066,.655,gold);
  });
 }
 if(snake){
  for(let j=0;j<4;j++)box(.04*j,.096+j*.15,0,.99-j*.17,.19,.76-j*.12,j%2?gold:cream);
  both(s=>{box(s*.472,1.47,-.12,.342,.766,.18,dark);box(s*.542,1.47,-.021,.142,.599,.039,gold);box(s*.548,1.53,.013,.069,.34,.054,coat);});
 }else both(s=>{
  const x=s*(mounted?.353:.178);
  box(x,.316,0,.214,.443,.245,dark);box(x,.134,.049,.243,.236,.295,wood);
  box(x,.208,.04,.252,.048,.305,gold);box(x,.051,.062,.245,.102,.333,ink);
  box(x,.065,.222,.138,.052,.041,gold);
 });
 p=torso;
 // Split skirt plates, gilt hem, sash and a three-layer gorget.
 box(0,.756,0,.595,.741,.433,coat);
 box(0,.76,-.215,.67,.718,.175,dark);
 both(s=>{
  box(s*.266,.509,0,.222,.386,.54,dark);
  box(s*.266,.504,.021,.24,.255,.543,coat);
  box(s*.266,.371,.026,.247,.043,.548,gold);
  box(s*.265,.501,.304,.092,.139,.032,gold);
  box(s*.165,.948,.207,.241,.267,.066,dark);
  for(let j=0;j<3;j++)box(s*.165,.861+.071*j,.239,.231,.023,.034,gold);
 });
 if(!snake){box(0,.493,.226,.26,.471,.132,gold);box(0,.517,.245,.214,.426,.121,coat);}
 box(0,.748,0,.689,.136,.55,ink);box(0,.749,.299,.224,.154,.081,gold);
 box(0,.749,.344,.116,.088,.034,'#23d7c1');
 box(0,1.118,0,.61,.132,.516,gold);
 box(0,1.164,0,.639,.097,.538,id==='wolf'?red:dark);
 if(fly)box(0,1.278,0,.246,.36,.25,cream);
 p.push(...warHead(id,1.53+mount+(fly?.126:0),0,fly?.925:1.13));
 if(id==='wolf'){
  box(.316,1.104,-.243,.186,.137,.42,red);box(.421,.998,-.471,.232,.104,.27,'#a32124');
 }
 if(['wolf','tiger','fox'].includes(id)){
  for(let j=0;j<4;j++)box(-.114,.421+.1*j,-.366-j*.157,.193,.188,.206,
   id==='tiger'?(j%2?ink:'#f88f22'):j===3?cream:id==='fox'?'#de5e1a':'#7589a5');
 }
 if(['boar','buffalo'].includes(id)){
  box(0,1.851,0,.897,.118,.693,dark);box(0,1.903,0,.813,.056,.64,gold);
  box(0,1.998,0,.52,.144,.489,coat);box(0,2.103,-.083,.132,.24,.262,red);
  box(0,2.167,-.245,.139,.111,.265,red);
 }
 if(snake){box(0,1.849,0,.828,.128,.649,gold);box(0,1.96,0,.377,.173,.518,dark);box(0,1.927,.264,.19,.228,.15,'#df43de');}
 both(s=>{
  // +X is the far arm. Only the near sleeve and the attached weapon move.
  p=s<0?grip:torso;
  box(s*.42,.893,.069,.208,.399,.277,dark);
  box(s*.434,1.059,0,.283,.18,.484,coat);
  for(const y of [.976,1.152])box(s*.438,y,0,.288,.045,.488,gold);
  box(s*.453,.806,.213,.224,.223,.334,coat);
  box(s*.455,.809,.329,.234,.239,.079,gold);
  box(s*.455,.805,.426,.181,.17,.162,wood);
 });
 p=grip;
 if(['lion','wolf'].includes(id)){
  for(const s of id==='wolf'?[-1]:[-1,1]){
   p=s<0?grip:torso;
   box(s*.454,.821,.54,.08,.091,.358,ink);box(s*.453,.81,.66,.125,.345,.083,gold);
   if(id==="wolf"){
    p.push([-.246,.874,.975,.079,.15,.704,silver,.59],[.003,.913,1.272,.074,.093,.114,cream,.91]);
   }else for(let j=0;j<5;j++)box(s*.454,.8-.058*j,.745+j*.114,.076,.177-j*.018,.13,j===4?cream:silver);
  }
 }else if(fly){
  // A stepped ivory fan across the chest.
  for(let j=-3;j<=3;j++){
   const n=Math.abs(j);
   box(-.244+j*.095,1.041-.046*n,.553,.105,.403-.069*n,.091,j%2?'#eeb258':cream);
   box(-.244+j*.095,1.242-.08*n,.554,.102,.037,.065,gold);
  }
 }else if(id==='fox'||id==='hyena'){
  if(id==='fox'){
   box(-.479,.816,.553,.103,.104,.232,wood);
   box(-.49,.814,.673,.084,.79,.097,gold);
   for(const sign of [-1,1]){
    box(-.49,.81+sign*.421,.591,.08,.148,.241,wood);
    box(-.49,.81+sign*.514,.425,.074,.09,.179,gold);
   }
   box(-.49,.81,.361,.017,1.03,.018,cream);
  }else{
   box(0,.856,.537,1.08,.127,.14,wood);box(0,.876,.59,.129,.105,.73,dark);
   both(s=>box(s*.514,.854,.456,.082,.152,.198,gold));
   box(0,.936,.685,.04,.036,.696,silver);box(0,.943,1.037,.122,.075,.112,gold);
  }
 }else{
  const x=-.612;
  box(-.526,.823,.462,.224,.135,.144,wood);
  box(x,.914,.491,.079,1.826,.079,wood);
  for(const y of [.117,.56,1.126,1.632])box(x,y,.49,.109,.059,.11,gold);
  if(snake){
   box(x,1.86,.488,.319,.394,.211,gold);box(x,1.871,.502,.243,.285,.233,'#ce48ff');
   box(x,2.103,.488,.123,.105,.123,cream);p=torso;box(.449,1.025,.418,.213,.245,.214,'#e040ec');
  }else if(id==='bear'){
   box(x,1.958,.492,.159,.36,.138,silver);box(x,2.195,.49,.083,.129,.082,cream);
   box(x-.086,1.65,.479,.22,.097,.096,red);box(x-.183,1.539,.479,.089,.213,.095,red);
  }else{
   for(let j=0;j<5;j++){
    const w=.258-j*.038;
    box(x,1.769+j*.102,.51+.046*j,.097,.129,w,silver);
    box(x,1.763+j*.102,.503+.046*j-w/2,.115,.117,.047,gold);
   }
   box(x,1.702,.507,.18,.061,.299,gold);
  }
 }
 return [base,torso,grip];
}

export function oathModel(id){return oathRig(id).flat();}
