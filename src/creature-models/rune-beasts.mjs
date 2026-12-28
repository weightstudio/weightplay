// Y up, facing +Z. Each cuboid is [RGB, x,y,z, width,height,depth, rx,ry,rz].
// Frames 0, 1 and 2 are rest, preparation and impact. The order is the atlas row.
export const runeKinds = Object.freeze(['root','boar','crow','wolf','raven']);

export function runeCreature(kind,frame=0) {
  if (!runeKinds.includes(kind) || ![0,1,2].includes(frame)) throw new RangeError('Unknown rune creature or pose');
  const parts=[];
  const box=(...part)=>parts.push(part);
  const pair=fn=>{fn(-1);fn(1);};
  const prep=Number(frame===1), hit=Number(frame===2), reach=hit-prep;
  const ink=0x141527, light=0xfff5bd, gold=0xffbd44, iron=0x42577d;
  const plum=0x48216f, violet=0xa344fa, blue=0x1881ea, ice=0x55eaff;
  const ember=0xff4922, moss=0x53932e, lime=0xace637, bark=0x88502c;
  const gem=(x,y,z,size,color)=>{
    box(ink,x,y,z,size,size,.105,0,0,.785);
    box(color,x,y,z+.05,size*.75,size*.75,.08,0,0,.785);
    box(light,x,y+size*.14,z+.09,size*.27,size*.27,.026,0,0,.785);
  };
  function eyes(y,z,gap,color,r){
    pair(s=>{
      box(ink,s*gap,y,z,.205,.155,.11);
      box(color,s*gap,y,z+.055,.132,.088,.046);
      box(light,s*(gap-.016),y+.017,z+.08,.048,.042,.018);
      box(r,s*gap,y+.092,z+.052,.257,.068,.099,0,0,s*.26);
    });
  }
  if(kind==='root'){
    const y=.88-.14*prep+.04*hit;
    const wood=0xb47737, deep=0x57331f;
    box(bark,0,y,0,.86,.7,.52);
    box(deep,0,y-.28,0,.72,.24,.6);
    for(let i=-1;i<=1;i++){
      box(wood,i*.247,y+.1,.24,.228,.46,.14,0,0,i*.15);
      box(moss,i*.27,y+.37,-.14,.29,.19,.55);
    }
    gem(0,y+.08,.34,.236,lime);
    const head=y+.51-.065*hit;
    box(deep,0,head,.15,.688,.54,.55);
    for(let i=-2;i<=2;i++){
      box(i%2?bark:wood,i*.138,head-.145,.405,.127,.25,.105);
      box(i%2?moss:lime,i*.145,head+.26,.11,.16,.12+(i%2)*.05,.54);
    }
    eyes(head+.045,.412,.162,gold,wood);
    pair(s=>{
      box(deep,.28*s,.36,0,.31,.49,.4);
      box(bark,.29*s,.15,.05,.4,.29,.53);
      for(let i=-1;i<=1;i++)box(wood,s*.29+i*.124,.1,.32,.112,.18,.15);
      box(moss,s*.26,.48,.2,.35,.095,.12);
      box(bark,s*.276,head+.36,0,.105,.355,.105,0,0,-s*.26);
      box(lime,s*.365,head+.51,0,.22,.099,.152,0,0,s*.38);
      box(moss,s*.238,head+.438,0,.17,.1,.15,0,0,-s*.42);
      const fistY=y-.237+prep*.49+(s<0?.285:.06)*hit;
      const fistZ=.2+prep*.13+(s<0?.43:.05)*hit;
      box(deep,.535*s,y-.015,.078,.346,.434,.48);
      box(wood,.547*s,y+.184,.01,.402,.34,.49,0,0,-s*.15);
      box(moss,.546*s,y+.35,.01,.44,.138,.53);
      box(lime,.58*s,y+.444,.08,.265,.108,.232);
      box(bark,.646*s,(y+fistY)/2,fistZ*.54,.328,.32,fistZ+.23);
      box(deep,.67*s,fistY,fistZ,.45,.475,.407);
      box(moss,.67*s,fistY+.166,fistZ,.47,.095,.432);
      for(let j=-1;j<=1;j++){
        box(wood,.67*s+j*.144,fistY-.04,fistZ+.214,.131,.295,.129);
        box(bark,.67*s+j*.144,fistY-.18,fistZ+.158,.131,.114,.19);
      }
    });
  }else if(kind==='crow'||kind==='raven'){
    const crystal=kind==='crow', fire=crystal?ice:0xf641da;
    const rim=crystal?blue:violet, feather=crystal?0x273a68:0x47205e;
    const y=.879-.14*prep+.095*hit;
    box(feather,0,y,0,.433,.456,.55);
    box(ink,0,y-.08,.2,.368,.33,.29);
    gem(0,y,.363,.15,fire);
    const head=y+.245-.108*hit;
    box(ink,0,head,.257,.528,.37,.384);
    box(feather,0,head+.173,.191,.48,.109,.427);
    eyes(head+.008,.43,.132,fire,feather);
    box(crystal?0x87aacc:0x9f7ac7,0,head-.068,.542,.138,.132,.249);
    box(ink,0,head-.129,.656,.105,.101,.129);
    for(let j=-1;j<=1;j++)box(feather,j*.139,y-.113,-.341,.13,.119,.496,.32,-j*.28);
    pair(s=>{
      box(rim,.185*s,head+.202,.138,.115,.153,.25,-.32,0,-s*.44);
      if(!crystal){
        box(plum,s*.161,head+.248,.18,.102,.29,.145,0,0,-s*.35);
        box(violet,s*.19,head+.346,.234,.054,.116,.084,0,0,-s*.35);
        box(violet,s*.118,y-.172,-.4,.106,.102,.74,.49,-s*.21);
      }
      box(iron,s*.125,y-.255,.04,.082,.234,.094,-.2);
      for(let i=-1;i<=1;i++)box(gold,s*.125+i*.054,y-.355,.135,.044,.069,.171);
      // Rotate the whole feather fan around the shoulder in model space.
      const tilt=.35+.508*prep-.73*hit;
      const wing=(c,x,dy,z,w,h,d,roll=0)=>{
        const a=tilt;
        box(c,s*(.187+x*Math.cos(a)-dy*Math.sin(a)),y+.082+x*Math.sin(a)+dy*Math.cos(a),z,w,h,d,0,0,s*(a+roll));
      };
      wing(ink,.29,0,-.033,.64,.2,.256);
      for(let i=0;i<5;i++){
        const x=.133+i*.156;
        wing(feather,x,.023,.018,.192,.217,.273);
        wing(ink,x-.028,-.116,.024,.152,.262,.216,.18);
        wing(i%2?feather:iron,x-.05,-.189,.055,.136,.178,.178,.23);
        wing(rim,x-.068,-.284,.06,.125,.066,.142,.23);
        if(crystal && (i===0||i>=3)){
          wing(rim,x,.132,.014,.166,.156,.178,-.26);
          wing(fire,x+.032,.224,.019,.094,.091,.129,-.26);
          if(i===4)wing(ice,x+.089,.302,.014,.059,.134,.105,-.6);
        }else if(!crystal){
          wing(plum,x-.09,-.311,.076,.095,.14+(i%2)*.135,.119,.35);
          wing(fire,x-.12,-.381-(i%2)*.058,.061,.062,.069,.124,.35);
          if(i===4)wing(violet,x+.11,.068,0,.192,.085,.2,.34);
        }
      }
    });
  }else{
    const boar=kind==='boar', hide=boar?0x72422c:plum;
    const trim=boar?gold:violet, plate=boar?iron:0x312146;
    const y=.661-.1*prep+.047*hit;
    box(hide,0,y,0,.73,.57,1.139);
    box(ink,0,y-.197,0,.62,.267,.91);
    for(let i=0;i<4;i++){
      const z=.305-i*.233;
      box(plate,0,y+.227,z,.796,.234,.227,.08);
      box(trim,0,y+.313,z-.072,.809,.085,.048);
      if(!boar)box(violet,0,y+.347,z,.214,.236-i*.026,.147,-.38);
    }
    const h=y+(boar?.113:.205)+prep*.09-.139*hit;
    const z=.499+reach*.072;
    box(hide,0,h,z,.762,.545,.57);
    eyes(h-.023,z+.277,.19,boar?ember:0xff4cd9,plate);
    box(plate,0,h+.223,z,.805,.173,.589);
    box(trim,0,h+.152,z+.287,.79,.045,.088);
    gem(0,h+.214,z+.303,.141,boar?gold:0xf252ff);
    box(boar?0xad6952:0x8361ab,0,h-.174,z+.346,.393,.228,.256);
    if(!boar)box(ink,0,h-.121,z+.48,.188,.098,.073);
    pair(s=>{
      for(const i of [-1,1]){
        const step=Math.max(0,i*s*reach)*.112;
        const p=i*.387+reach*s*.085;
        box(hide,s*.269,.39+step,p,.222,.475,.247);
        box(plate,s*.269,.233+step,p,.268,.184,.29);
        box(trim,s*.269,.176+step,p,.276,.049,.304);
        box(ink,s*.269,.095+step,p+.035,.268,.175,.312);
        for(const t of [-1,1])box(boar?iron:violet,s*.269+t*.055,.065+step,p+.184,.09,.123,.092);
      }
      box(plate,s*.38,y+.081,.033,.148,.43,.5,0,0,s*.09);
      for(const i of [-1,1])box(trim,s*.459,y+.106,i*.156+.017,.052,.082,.082);
      box(plate,s*.297,h+.326,z-.098,.166,boar?.198:.331,.173,0,0,-s*.235);
      box(trim,s*.304,h+.355,z-.006,.084,boar?.109:.186,.042,0,0,-s*.235);
      if(boar){
        box(ink,s*.093,h-.147,z+.47,.085,.1,.032);
        box(light,s*.246,h-.212,z+.342,.194,.123,.172);
        box(light,s*.321,h-.125,z+.398,.103,.204,.099,0,0,-s*.28);
        box(light,s*.363,h-.021,z+.423,.066,.132,.075,0,0,-s*.23);
      }else{
        box(light,s*.153,h-.289,z+.383,.052,.112,.075);
        box(violet,s*.365,h-.035,z+.038,.134,.315,.17,.44);
      }
    });
    if(!boar)for(let i=0;i<5;i++)box(i===4?0xe857ff:plum,0,y+.11*i,-.541-i*.138,.244-i*.018,.216,.226,.37);
  }
  return parts;
}

