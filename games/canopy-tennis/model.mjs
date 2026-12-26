import {plan,reply} from "./levels.mjs?wp-media=7ef4f8e0b062990c"
// Metres, seconds. The player is on +Z. Every shot fixes one landing point.
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const actor=(x,z)=>({x,z,vx:0,vz:0,swing:99,contact:null})
export function create({stage=1,racket=0,tutorial=false}={}){
  const s={stage,racket,me:0,cpu:0,time:0,target:plan(stage).target,
    tutorialStep:tutorial&&stage===1?1:0,events:[],best:0,reduced:false}
  reset(s)
  return s
}
function reset(s){
  const {g,x,delay,pattern}=plan(s.stage,s.me+s.cpu)
  Object.assign(s,{g,delay,pattern,guard:0,feint:false})
  s.player=actor(0,9)
  s.opponent=actor(x,s.stage===60&&s.me+s.cpu===1?-3.3:-8)
  if(s.memory&&g>=1){
    s.opponent.x=s.memory.x*.56
    if(s.memory.z>-5&&s.opponent.z<-5)s.opponent.z=-5.9
  }
  // From the first depth drills the receiver sets up for the last winning
  // serve. The player can see the commitment before choosing a direction.
  if(g>=2&&s.read){
    s.opponent.x=s.read.x*.82
    if(s.opponent.z<-5)s.opponent.z=s.read.z>-5.5?-4.1:-8.4
  }
  // Net poachers close down flat angles, leaving both back corners open.
  // A receiver can also defend the last winning depth in the second set.
  const total=s.me+s.cpu,final=s.stage===60||s.stage===30
  const rush=s.g>=4&&(
    final ? s.me===1 :
    pattern.startsWith('N')||pattern.startsWith('F')&&total%2===0||
    s.g>=6&&(s.read?.z>-5.5||(s.stage+total)%3===0))
  if(rush){
    s.opponent.x=x*.4
    s.opponent.z=-2.7
  }
  s.netRush=rush
  // A deep returner has time to attack high and deep feeds.
  s.baseline=!rush&&s.g>=4&&(final?s.me===2:pattern[0]==='H'||s.g>=6&&(total+s.stage)%3===1)
  if(s.baseline){
    s.opponent.x=x*.38
    s.opponent.z=-8.75
  }
  Object.assign(s,{phase:'serve',winner:null,reason:'',flight:null,aim:null,landing:null,queue:null,
    move:null,advance:false,rally:0,ball:{x:.85,y:1.25,z:8.35},held:false,previous:0})
}
export function position(s,p){
  if(s.phase!=='flight'||p.z<=0)return
  s.move={x:clamp(p.x,-5,5),z:clamp(p.z,1.3,10.6)}
}
// Gesture length controls depth. A deliberate long stroke lifts the ball.
export function gesture(dx,dy,w,h,ms){
  if(dy<18)return null
  const lift=ms>=360&&dy>=h*.21
  const reach=Math.min(w*.30,h*.27)
  const x=clamp(dx/reach,-1,1)*4.65+clamp((Math.abs(dx)/reach-1.35)*2,0,1)*Math.sign(dx)
  return {x,z:lift?-9.3:-clamp(1+dy/h*29,2.5,9.55),lift}
}
export function projectShot(s,p){
  if(!p||!s.tutorialStep)return p
  const x=clamp(p.x,-4.65,4.65)
  return s.tutorialStep===1?{...p,x:x*.55,z:-7.4}:{...p,x}
}
export function shoot(s,p){
  if(!p||!['serve','flight'].includes(s.phase))return false
  p=projectShot(s,p)
  if(s.phase==='serve') {
    if(s.tutorialStep===1)s.tutorialStep=2
    hit(s,true,p)
  }else{
    if(s.queue&&s.racket!==3)return false
    s.queue=p
    s.aim=p
    if(s.held)connect(s,true)
  }
  return true
}
function hit(s,player,p){
  const a=player?s.player:s.opponent
  a.contact={...s.ball}
  a.swing=0
  const origin={...s.ball},length=distance(origin,p)
  const service=s.rally===0
  const duration=(.55+length*.031)*(p.drive?.45:p.lift?1.53:player&&s.racket===1?.88:1)
    +(service&&s.g>0?.22:0)
  const arc=p.lift?5.35:(length<12?1.35:1.72)
  s.flight={origin,p,player,t:0,duration,arc,bounced:false}
  s.landing=p
  s.phase='flight'
  s.held=false
  s.events.push('sport.bounce')
  s.rally++
  s.best=Math.max(s.best,s.rally)
  if(player){
    if(service)s.opening=p
    s.queue=s.aim=s.move=null
    s.previous=Math.sign(p.x)
  }
}
function walk(a,p,speed,dt){
  const d=distance(a,p)
  const v=Math.min(speed,d/dt)/Math.max(.001,d)
  a.vx=(p.x-a.x)*v
  a.vz=(p.z-a.z)*v
  a.x+=a.vx*dt
  a.z+=a.vz*dt
}
function covered(s,p){
  return s.netRush&&!p.lift||s.baseline&&p.z<-5.6
}
function connect(s,player){
  if(player){
    if(s.tutorialStep===2){s.tutorialStep=0;s.events.push('learned')}
    hit(s,true,s.queue)
  }else{
    const p=reply(s)
    const anticipated=s.g>=2&&s.rally===1&&s.read&&
      Math.abs(s.read.x-s.opening.x)<1.8&&Math.abs(s.read.z-s.opening.z)<2.5
    // A prepared receiver cuts sharply across the open forecourt. A tap
    // before contact can still cover it. Break neutral rallies the same way.
    const readServe=s.netRush||s.baseline?s.rally===1&&covered(s,s.opening):anticipated
    if(readServe||s.rally>=11){
      p.x=-Math.sign(s.player.x||s.opponent.x||1)*4.55
      p.z=s.player.z>5?2.9:9.4
      p.lift=s.player.z<=5
      p.drive=!p.lift
    }
    hit(s,false,p)
  }
}
function point(s,player,reason){
  s.phase='point'
  if(player){s.memory={...s.landing};s.read=s.opening}
  s.reason=reason
  s.winner=player?'player':'opponent'
  s[player?'me':'cpu']++
  s.queue=s.aim=null
  s.clock=0
  if(player)s.events.push('sport.goal')
}
export function tick(s,dt){
  s.time+=dt
  for(const a of [s.player,s.opponent]){
    a.swing+=dt
    a.vx=a.vz=0
  }
  if(s.phase==='point'){
    s.clock+=dt
    if(s.clock>1.05){
      if(Math.max(s.me,s.cpu)>=s.target)s.phase='end'
      else reset(s)
    }
    return
  }
  if(s.phase!=='flight'||s.held)return
  const f=s.flight,b=s.ball,{p,origin:o,player:out,duration:T}=f
  f.t+=dt
  const bounce=p.drive?.24:.72
  const u=Math.min(1,f.t/T),after=Math.max(0,f.t-T),v=u+after*(p.drive?.12:.32)/T
  const prev=b.z
  b.x=o.x+(p.x-o.x)*v
  b.z=o.z+(p.z-o.z)*v
  b.y=after>0?(p.drive?8.2:4.6)*after*(1-after/bounce):o.y*(1-u)+4*f.arc*u*(1-u)
  if(prev*b.z<=0&&b.y<.95){b.y=.95;point(s,!out,'net');return}
  if(!f.bounced&&u>=1){
    f.bounced=true
    s.events.push('sport.bounce')
    if(Math.abs(p.x)>5||Math.abs(p.z)>10){point(s,!out,'out');return}
  }
  const a=out?s.opponent:s.player,sign=out?-1:1
  const volley=sign*a.z<4.9&&!p.lift&&Math.abs(p.z)>Math.abs(a.z)-.5
  const meet=volley?clamp((a.z-sign*.55-o.z)/(p.z-o.z),.35,1):1+.055/T
  const dest={x:o.x+(p.x-o.x)*meet-.68*Math.sign(p.x||1),z:o.z+(p.z-o.z)*meet+sign*.55}
  dest.x=clamp(dest.x,-5.05,5.05)
  dest.z=clamp(dest.z,-10.45,10.45)
  if(out){
    // A tired defender recovers less ground between alternating corners.
    const ready=s.rally===1&&s.g>0
    const block=ready&&covered(s,p)
    const speed=block?10:Math.max(2.6,3.8+s.g*.18-.16*(s.rally-1))+(ready?1.35:0)
    if(block||f.t>s.delay||s.tutorialStep)walk(a,dest,s.tutorialStep?12:speed,dt)
    if(s.move)walk(s.player,s.move,8.9,dt)
  }else{
    if(s.move&&distance(a,s.move)>.15)walk(a,s.move,9,dt)
    else{ s.move=null;walk(a,dest,8.6,dt) }
    const forward=s.advance||(s.feint&&u<.52)
    walk(s.opponent,{x:s.guard,z:forward?-2.8:-8.3},s.g===0?2.2:forward?6.5:4.5,dt)
  }
  const range=out?(s.rally===1&&s.netRush&&!p.lift?1.9:1.27):1.65*(volley&&s.racket===2?1.25:1)
  if(b.z*sign>.3&&b.y>.32&&b.y<2.3&&distance(a,b)<range&&
    (volley||f.bounced)){
    if(!out&&s.tutorialStep===2&&!s.queue){s.held=true;return}
    if(out||s.queue){connect(s,!out);return}
  }
  if(after>=bounce){b.y=0;point(s,out,!out&&s.queue?'reach':'miss')}
}
export function hud(s){
  const {me,cpu,target,phase,winner,rally,reason,tutorialStep}=s
  return {me,cpu,target,phase,winner,rally,reason,tutorialStep,netRush:s.netRush,baseline:s.baseline,
    needsSwing:phase==='flight'&&!s.flight.player&&!s.queue}
}
