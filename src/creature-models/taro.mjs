// Taro faces +Z. The scout cap, head and traveling garden are independent
// rigid groups so the guardian can duck without moving the planted shell.
const leaf=0x9bc638,shade=0x578829,lime=0xd8ed68,cream=0xffecae,ink=0x37221c;
const wood=0x874322,hide=0xca7922,brass=0xffbd18,rock=0x756757,stone=0xd4c7a3;
export function turtleHead(guard=false){
  const p=[
    [leaf,0,0,0,.98,.78,.79],[lime,0,-.125,.409,.751,.216,.254],
    [ink,0,-.268,.408,.49,.15,.171],[0xff7050,0,-.31,.48,.278,.06,.069],
    [cream,0,-.367,.321,.677,.108,.297],
    [wood,0,.405,-.014,1.06,.139,.844],[hide,0,.496,-.04,.818,.125,.642],
    [stone,0,.397,.409,1.014,.095,.21],[shade,0,.453,.496,.307,.215,.088],
    [lime,-.055,.462,.544,.084,.067,.029],[lime,.044,.503,.544,.091,.083,.029],
    [lime,0,.427,.544,.03,.084,.029]
  ];
  for(const s of [-1,1]){
    p.push([leaf,s*.405,-.17,.35,.221,.28,.222],
      [cream,s*.275,.091,.392,.221,.287,.062],[ink,s*.269,.075,.429,.136,guard?.126:.225,.046],
      [0x94522a,s*.269,.012,.454,.094,.055,.016],[0xffffff,s*.268-.025,guard?.093:.137,.454,.054,.063,.021],
      [shade,s*.18,-.097,.533,.057,.054,.025],[shade,s*.277,guard?.217:.304,.402,.18,.059,.044,guard?s*.29:0],
      [0xffb256,s*.413,-.098,.467,.129,.063,.035]);
  }
  return p;
}

export function gardenShell(){
  const parts=[
    [wood,0,.79,0,1.52,.49,1.42],[hide,0,.569,0,1.47,.16,1.46],
    [cream,0,.875,0,1.63,.13,1.56],[shade,0,1.01,0,1.72,.199,1.6],
    [leaf,0,1.12,0,1.611,.17,1.49],[rock,-.16,1.26,-.087,.85,.243,.947],
    [shade,-.16,1.4,-.187,.726,.156,.613],
    [stone,-.16,1.542,-.189,.569,.193,.435],[wood,-.16,1.491,.039,.197,.182,.067],
    [leaf,-.16,1.693,-.182,.428,.116,.319],
    [wood,-.217,1.96,-.184,.046,.505,.053],[shade,-.015,2.088,-.184,.36,.205,.069],
    [lime,-.007,2.084,-.145,.116,.111,.024],
    [0x1377ec,.376,1.241,.083,.211,.081,1.287],[0x48e9ff,.376,1.217,.743,.212,.169,.071],
    [0x177bdc,.376,1.084,.808,.205,.204,.093],[0x80fcff,.376,.986,.834,.206,.046,.098]
  ];
  for(let i=0;i<3;i++){
    parts.push([stone,-.158,1.228+i*.071,.626-i*.186,.282,.083,.195]);
    for(const side of [-1,1]){
      const z=(i-1)*.51;
      parts.push([i%2?shade:rock,.681*side,1.165,z,.236,.238,.261],
        [i%2?leaf:shade,.681*side,1.31,z,.197,.146,.203]);
      if(i===1)parts.push([side>0?0xff6775:cream,.681*side,1.417,z,.118,.08,.114]);
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const z=(i-1)*.493;
      parts.push([i===1?0x6ca330:0x86b133,s*.842,1.025,z,.146,.231,.418],
        [i===1?0x507433:0x73533b,s*.754,.731,z,.081,.176,.352]);
    }
    parts.push([stone,s*.526,1.271,-.179,.182,.181,.209],[leaf,s*.52,1.4,-.178,.181,.089,.191]);
  }
  parts.push([0x1199ff,.738,1.222,-.228,.286,.041,.168],
    [0x32daff,.869,1.091,-.228,.078,.261,.177],[0x8bfcff,.909,.997,-.228,.038,.112,.168]);
  return parts;
}
function stamp(group,parts){for(const [color,x,y,z,w,h,d,roll=0] of parts)group.box(x,y,z,w,h,d,color,0,0,roll);}
export function turtlePose(root,frame=0){
  const wind=frame===1,slam=frame===2;
  const pivot=root.child(0,0,0,0,-.463,0);
  const body=pivot.child(0,wind?-.079:slam?.065:0,0,wind?.051:slam?-.097:0);
  stamp(body,gardenShell());
  body.box(0,.697,.765,.639,.341,.736,shade);
  const neck=body.child(0,wind?.69:slam?.941:.869,wind?.957:slam?1.42:1.257,wind?.24:slam?-.285:-.139,.237);
  stamp(neck,turtleHead(frame!==0));
  for(const s of [-1,1])for(const z of [-1,1]){
    const leg=pivot.child(.559*s,.569,.534*z,slam&&z>0?-.89:0);
    leg.box(0,-.208,0,.361,.548,.382,shade);
    leg.box(0,-.253,.052,.383,.275,.354,leaf);
    leg.box(0,-.487,.023,.405,.157,.45,shade);
    for(let j=-1;j<2;j++)leg.box(.116*j,-.503,.24,.101,.124,.112,cream);
  }
  body.box(.58,.65,.752,.45,.42,.233,wood);
  body.box(.58,.744,.87,.457,.193,.078,hide);
  body.box(.58,.641,.915,.089,.121,.045,brass);
  body.box(.608,.896,.78,.139,.187,.143,cream);
}
