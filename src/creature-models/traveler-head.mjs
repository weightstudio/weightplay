// Center of head at (0,2.35,0), 2.13 across, nose facing +Z.
// Route signs and characters share ear geometry.
const ink=0x201831,ivory=0xfff7dc,gold=0xffba20;
export function marker(box,{fur,inner,shade,rabbit,fox,cap,cat},y,z,scale){
  const add=(c,x,h,d,w,t,l,a=0)=>box(c,x*scale,y+h*scale,z+d*scale,w*scale,t*scale,l*scale,a);
  for(const s of [-1,1]){
    if(cat){
      add(fur,s*.769,.183,0,.494,.593,.47,-s*.23);
      add(inner,s*.754,.207,.247,.241,.31,.037,-s*.23);
    }else if(fox){
      add(fur,s*.719,.142,0,.54,.48,.48);
      add(fur,s*.842,.43,0,.29,.22,.43);
      add(ivory,s*.731,.2,.25,.23,.24,.04);
    }else{
      const t=rabbit?.88:.5,x=s*(rabbit?.54:.737),a=rabbit?-s*.12:0;
      add(fur,x,t*.4,0,.48,t,.46,a);
      add(inner,x,t*.4,.24,.252,t*.68,.04,a);
    }
  }
  if(cap){
    add(ink,0,.138,.15,1.18,.31,.95);
    add(shade,0,.059,.64,1.4,.12,.42);
    add(gold,0,.19,.637,.31,.16,.04);
  }
}

export function travelerHead(style){
  const {fur,inner,fox,rabbit}=style,parts=[];
  const box=(...args)=>parts.push(args);
  box(fur,0,2.35,0,2.13,1.488,1.43);
  marker(box,style,3.094,.018,1);
  box(ivory,0,2.029,.738,fox?2.16:.9,.598,.231);
  box(ink,0,2.203,.889,.228,.151,.099);
  box(ink,0,1.977,.86,.333,.181,.052);
  box(0xfe506c,0,1.905,.897,.201,.092,.03);
  for(const s of [-1,1]){
    box(ink,s*.553,2.431,.736,.275,.347,.088);
    box(0xffffff,s*.553-.047,2.505,.785,.089,.095,.026);
    if(!fox)box(rabbit?0xff6883:inner,s*.771,2.108,.727,.3,.136,.052);
  }
  return parts;
}
