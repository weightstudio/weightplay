import {kits, stages} from './levels.mjs?wp-media=f3f1b4ae2aedec93';

export const STEP = 1 / 120;
export const LESSON = 1;
export function readSave(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { data = null; }
  const future = Number(data?.schema) > 1;
  const stars = {};
  let unlocked = 1;
  for (const stage of stages) {
    const value = Number(data?.stars?.[stage.id]);
    if (stage.id > unlocked || !Number.isInteger(value) || value < 1 || value > 3) break;
    stars[stage.id] = value;
    unlocked = Math.min(stages.length,stage.id+1);
  }
  const kit = kits.find(item => item.id === data?.kit && (!item.unlock || stars[item.unlock]));
  return {schema:1,stars,unlocked,lesson:data?.lesson === LESSON ? LESSON : 0,kit:kit?.id ?? 'base',brass:data?.brass === true,future};
}

export function newRun(stage,kit,tutorial){
 const max=kit==='steady'?7:5
 const a={stage,kit,tutorial,hp:max,max,x:0,y:3,t:0,hits:0,chain:0,best:0,dashes:0,dodges:0,precise:0,until:0,inv:0,cd:0,wave:0,
   enemies:[],effects:[],echoes:[],zones:[],events:[],freeze:0,started:false}
 spawn(a)
 return a
}
function spawn(a){
 const wave=a.stage.waves[a.wave++]
 ;[...wave].forEach((type,i)=>{
   const u=wave.length===1?.5:i/(wave.length-1),p=(a.stage.pattern+a.wave-1)%5,theta=u*3.8-1.9+a.wave*.34
   const [x,y]=a.stage.id===1?[0,-i*3]:[
    [6*u-3,-2],[Math.sin(theta)*3,-Math.cos(theta)*3-1],[6*u-3,-4+5*u],
    [(i%2?1:-1)*2.4,Math.floor(i/2)*3-3],[6*u-3,i%2?0:-3]][p]
   const hp={m:i===0?3:2,r:4,s:3,g:7,h:4,b:10+Math.floor(a.stage.id/4)}[type]
   a.enemies.push({type,x,y:a.wave>1&&a.y<0?-y:y,hp,max:hp,r:type==='b'?.86:.55,wait:.86+i*.28,blink:0,guard:0,step:0,walk:0,heading:0,cast:0,spawnAt:a.t})
 })
 a.pickup=a.stage.item&&a.wave%2?{x:a.wave%4===1?-3:3,y:2,type:a.stage.item}:null
}
const clamp=(n,m)=>Math.max(-m,Math.min(m,n))
export const target=(x,y)=>({x:clamp(x,4.25),y:clamp(y,5.25)})
export function distance(p,l){
 const dx=l.x-l.from.x,dy=l.y-l.from.y
 const k=Math.max(0,Math.min(1,((p.x-l.from.x)*dx+(p.y-l.from.y)*dy)/(dx*dx+dy*dy||1)))
 return Math.hypot(l.from.x+dx*k-p.x,l.from.y+dy*k-p.y)
}
export const cooldown=kit=>kit==='quick'?.31:.48
export const flight=.16
function contact(p,l){
 const dx=l.x-l.from.x,dy=l.y-l.from.y
 return Math.max(0,Math.min(1,((p.x-l.from.x)*dx+(p.y-l.from.y)*dy)/(dx*dx+dy*dy||1)))
}
export function forecast(a,to){
 const from={x:a.x,y:a.y},l={from,x:to.x,y:to.y}
 const travel=Math.hypot(to.x-from.x,to.y-from.y)
 const pickup=a.pickup&&distance(a.pickup,l)<.82?a.pickup:null
 const targets=a.enemies.filter(e=>distance(e,l)<=e.r+.35)
 const through=targets.filter(e=>(1-contact(e,l))*travel>=1.05&&contact(e,l)*travel>=.52)
 const evade=a.freeze<=0&&a.zones.some(z=>z.time<.34&&Math.hypot(z.x-a.x,z.y-a.y)<z.r&&Math.hypot(z.x-to.x,z.y-to.y)>z.r)
 return {...l,targets,through,pickup,evade}
}
export function dash(a,to){
 if(a.cd>0||a.outcome||!a.enemies.length)return false
 a.started=true
 const l=forecast(a,to)
 a.motion={...l,time:a.t,duration:flight}
 a.dashes++
 a.cd=cooldown(a.kit)
 if(l.targets.length>=2)a.cd*=.74
 if(l.evade){a.dodges++;a.evadeUntil=a.t+.58}
 a.inv=Math.max(a.inv,.21)
 a.events.push('movement.dash')
 const front={...l,time:a.t,life:flight+.14,max:flight+.14}
 a.effects.push(front)
 a.contacts=l.targets.map(e=>({e,at:a.t+flight*contact(e,l)}))
 if(l.pickup)a.contacts.push({item:l.pickup,at:a.t+flight*contact(l.pickup,l)})
 a.contacts.sort((u,v)=>u.at-v.at)
 a.echoes.push({...l,due:a.t+.29})
 if(a.kit==='soft')a.echoes.push({...l,due:a.t+.56})
 return true
}
function collect(a,p,l){
 if(p!==a.pickup)return
 if(p.type==='heart')a.hp=Math.min(a.max,a.hp+2)
 if(p.type==='ice')a.freeze=2.2
 if(p.type==='nova'){
   for(const e of [...a.enemies])if(!l.targets.includes(e))hit(a,e,2,false,l)
   a.effects.push({x:p.x,y:p.y,life:.52,nova:true})
 }
 a.effects.push({...p,life:.6,burst:true})
 a.events.push('feedback.success')
 a.pickup=null
}
export function armored(e){return (e.type==='g'||e.type==='b'&&e.enraged)&&!(e.open>0)}
function hit(a,e,damage,echo,l){
 if(e.hp<=0)return
 if(e.type==='b'&&a.stage.id===20&&!echo&&a.enemies.some(u=>u.type==='g'&&u.hp>0)){
   e.guard=.23
   a.events.push('magic.hit')
   return
 }
 if(armored(e)){
   if(l.through.includes(e)||l.evade){
     e.open=1.65
     a.shatterUntil=a.t+.66
     a.effects.push({x:e.x,y:e.y,life:.6,burst:true})
   }else{
     e.guard=.18
     if(e.block>0||echo){a.events.push('magic.hit');return}
     e.block=.84
     damage=1
   }
 }
 e.hp-=damage
 e.blink=.15
 e.kick=Math.atan2(l.x-l.from.x,l.y-l.from.y)
 a.effects.push({x:e.x,y:e.y,damage,echo,life:.44})
 if(e.hp<=0){
   a.hits++
   a.chain=a.t<a.until?a.chain+1:1
   a.best=Math.max(a.best,a.chain)
   a.until=a.t+1.5
   a.effects.push({x:e.x,y:e.y,life:.6,burst:true,count:a.chain,fallen:e.type})
   a.events.push('enemy.defeat')
 }else a.events.push('magic.hit')
}
function movePlayer(a){
 const m=a.motion
 if(m){
   const u=Math.min(1,(a.t-m.time)/m.duration)
   a.x=m.from.x+(m.x-m.from.x)*u
   a.y=m.from.y+(m.y-m.from.y)*u
   while(a.contacts.length&&a.contacts[0].at<=a.t){
     const {item,e}=a.contacts.shift()
     if(item)collect(a,item,m)
     else hit(a,e,2,false,m)
   }
 }
 for(const l of a.echoes)if(l.due<=a.t){
   a.effects.push({...l,echo:true,life:.22,max:.22})
   for(const e of a.enemies){
     if(distance(e,l)>e.r+.35)continue
     const bonus=l.evade?2:l.through.includes(e)?1:0
     if(bonus&&e.hp>0){a.precise++;a.boostUntil=a.t+.55}
     hit(a,e,1+bonus,true,l)
   }
 }
 a.echoes=a.echoes.filter(l=>l.due>a.t)
 a.enemies=a.enemies.filter(e=>e.hp>0)
}
function zone(a,e,x,y,r,delay){
 a.zones.push({owner:e,x,y,r,time:delay,delay})
}
export function advance(a,dt){
 a.t+=dt
 for(const f of a.effects)f.life-=dt
 a.effects=a.effects.filter(f=>f.life>0)
 if(!a.started||a.outcome)return
 a.cd-=dt;a.inv-=dt;a.freeze-=dt
 movePlayer(a)
 for(const e of a.enemies){
   e.blink=Math.max(0,e.blink-dt)
   e.open=Math.max(0,(e.open||0)-dt);e.block=Math.max(0,(e.block||0)-dt)
   e.guard=Math.max(0,e.guard-dt)
 }
 if(!a.enemies.length){
   a.zones=[]
   if(a.motion&&a.t-a.motion.time<flight)return
   if(a.wave<a.stage.waves.length){
     a.echoes=[];a.zones=[]
     spawn(a)
   }
   else {a.zones=[];a.cd=0;a.outcome={stars:a.hp===a.max?3:a.hp>1?2:1};return}
 }
 if(a.freeze>0)return
 if(a.stage.rift&&a.t>=(a.riftAt??2)){
   zone(a,null,0,0,2.3,1.25);a.riftAt=a.t+4
 }
 for(const e of a.enemies){
   e.wait-=dt;e.cast=Math.max(0,e.cast-dt)
   const dx=a.x-e.x,dy=a.y-e.y,d=Math.hypot(dx,dy)||.001
   const k=e.type,b=k==='b',far=k==='s'||k==='r'||b
   if(e.cast<=0&&d>.06)e.heading=Math.atan2(dx,dy)
   if(b&&!e.enraged&&e.hp<=e.max/2){
     e.enraged=true;e.phaseAt=a.t
     for(let i=0;i<6&&a.stage.id>=30;i++){
       const dir=i*Math.PI/3
       zone(a,e,e.x+3*Math.cos(dir),e.y+3*Math.sin(dir),1.32,1.12)
     }
   }
   if(e.wait<=0&&(far||k==='h'||d<1.55)){
     e.cast=k==='r'?.94:b?.8:a.stage.id<=5?1.45:.96
     e.wait=e.enraged?1.48:b?2.1:2.65
     if(b){
       switch(a.stage.id){
         case 10: case 35:
           e.rush={...target(a.x,a.y),from:{x:e.x,y:e.y}}
           for(let i=1;i<6;i++)zone(a,e,e.x+dx*i/6,e.y+dy*i/6,.8,.8)
           break
         case 15: case 40:
           for(const side of [-1,1])zone(a,e,a.x+side*2.6,a.y,1.5,1.23)
           break
         case 25:
           if(a.enemies.some(u=>u.type==='h'))e.hp=Math.min(e.max,e.hp+2)
           break
         case 45:
           if(a.enemies.some(u=>u.type==='g'))zone(a,e,-a.x,a.y,1.65,1.22)
           break
         case 50:
           for(let i=-2;i<=2;i++)zone(a,e,0,i*2,1.28,.86)
           break
         case 55:
           for(let i=-2;i<=2;i++)zone(a,e,i*2,0,1.28,.86)
           break
         case 60:
           zone(a,e,-a.x,-a.y,1.9,1.15)
       }
     }
     if(k==='h'){
       for(const u of a.enemies)if(u!==e&&u.hp<u.max){u.hp++;a.effects.push({from:{x:e.x,y:e.y},x:u.x,y:u.y,life:.45,heal:true})}
       a.effects.push({x:e.x,y:e.y,life:.6,burst:true,type:'heart'})
     }
     if(k==='r'){
       for(let i=0;i<=6;i++)zone(a,e,e.x+dx*i/6,e.y+dy*i/6,.84,.94)
       e.rush={x:a.x,y:a.y,from:{x:e.x,y:e.y}}
     }else{
       zone(a,e,far?a.x:e.x,far?a.y:e.y,b?1.96:1.65,a.stage.id<=5?1.45:.96)
       if(b)zone(a,e,e.x,e.y,2,.76)
     }
   }
   e.walk=0
   if(e.rush){
     const u=Math.max(0,1-e.cast/.22)
     e.x=e.rush.from.x+(e.rush.x-e.rush.from.x)*u
     e.y=e.rush.from.y+(e.rush.y-e.rush.from.y)*u
     if(!e.cast)e.rush=null
   }else if(!e.cast&&d>(k==='s'?3.8:1)){
     const v=dt*(k==='g'?.66:k==='m'?1.36:1)
     e.x+=dx*v/d;e.y+=dy*v/d
     e.step+=v*6.5;e.walk=1
   }
 }
 // Separate bodies without moving an attack's locked target.
 for(let i=0;i<a.enemies.length;i++){
   const e=a.enemies[i]
   if(e.cast>0)continue
   for(let j=0;j<=a.enemies.length;j++){
     const u=a.enemies[j]||a
     if(e===u||u===a&&a.inv>0)continue
     const dx=e.x-u.x,dy=e.y-u.y,d=Math.hypot(dx,dy)
     const push=Math.min(dt*3,e.r+(u.r||.48)+.08-d)
     if(push>0){
       e.x=clamp(e.x+(d?dx/d:i%2?1:-1)*push,4.22)
       e.y=clamp(e.y+(d?dy/d:0)*push,4.68)
     }
   }
 }
 a.zones=a.zones.filter(z=>{
   if(z.owner&&z.owner.hp<=0)return false
   if((z.time-=dt)>0)return true
   a.effects.push({...z,life:.28,blast:true})
   if(a.inv<=0&&Math.hypot(z.x-a.x,z.y-a.y)<z.r){
     a.inv=1.12;a.hurtAt=a.t;a.hp--;a.events.push('player.hurt')
     if(!a.hp)a.outcome={stars:0,reason:'loss'}
   }
   return false
 })
}
