// Each string is a cycle of decisions, advanced by real returns, not a timer.
// C centre, L/R wings, S short, D deep, B body, X open angle,
// N approach, V anticipate, H high over the attacker, F feint, T retreat.
const patterns=[
  'C','C','CC','C','CB',
  'LR','RL','LRRL','RLLR','LLRR',
  'SD','DS','SDSD','DSDS','SSD',
  'B','BB','BCB','BDB','BX',
  'NS','NR','ND','NL','FD',
  'DN','ND','DND','NDN','DN',
  'VL','VR','VB','VX','VTX',
  'VN','NV','VNB','NVX','VNN',
  'SH','SHD','HS','SHS','SHT',
  'BL','BR','BX','XB','BBX',
  'VH','HV','VHX','HVD','VH',
  'DSVH','VHX','HXDS','XDSV','DS'
]
export function plan(stage,score=0){
  if(!Number.isInteger(stage)||stage<1||stage>patterns.length)throw RangeError('Stage')
  const i=(stage-1)%5,g=Math.floor((stage-1)/5)
  let pattern=patterns[stage-1]
  if(stage===30&&score%2)pattern='ND'
  if(stage===60)pattern=['DS','NV','HX'][Math.min(score,2)]
  return {g,pattern,target:stage<6?1:stage===30||stage>=55?3:2,
    x:[-.45,.45,0,-.22,.22][i]*5*(g%2?-1:1),
    delay:(400-16*g-[0,10,20,5,25][i])/1000}
}

export function reply(s){
  if(s.tutorialStep)return {x:.85,z:7.8}
  const n=Math.floor(s.rally/2),side=(n+s.stage)%2?1:-1
  const move=s.pattern[n%s.pattern.length]
  const open=-Math.sign(s.player.x||side)
  s.advance=move==='N'
  s.feint=move==='F'
  s.guard=s.g>=6&&s.g!==8?s.previous*2.1:0
  if(move==='T')s.guard=-s.previous*1.8
  if(move==='V')s.guard=s.previous*3
  if(s.stage===40&&s.advance)s.guard=s.previous*3.45
  // Cover last point's winning lane before seeing the new swing.
  if(s.g>=6&&s.memory&&n===0){
    s.guard=s.memory.x*.74
    s.advance=s.memory.z>-5.2
  }
  if(s.stage>=51&&s.player.z<5||move==='H'&&s.player.z<6.8)
    return {x:open*3.25,z:9.35,lift:true}
  switch(move){
    case 'C':return {x:side*1.25,z:7.5}
    case 'L':return {x:-3.75,z:8}
    case 'R':return {x:3.75,z:8}
    case 'B':return {x:Math.max(-4.4,Math.min(4.4,s.player.x)),z:7.65}
    case 'S':case 'N':case 'F':return {x:side*2.55,z:3.6}
    case 'D':return {x:-side*3.1,z:8.85}
    case 'T':return {x:open*2,z:8.8,lift:true}
    case 'H':return {x:open*3.35,z:9.1,lift:true}
    case 'V':return {x:s.previous*3.25,z:6.7}
    default:return {x:open*4.3,z:8.7}
  }
}
