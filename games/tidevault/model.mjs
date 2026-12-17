export const LESSON=1, STEP=1/60
export function readSave(raw){
 let p={}
 try{p=JSON.parse(raw)||{}}catch{return {future:true,slot:-1,relics:[0,0,0],stars:{},kit:'base',unlocked:1,pearls:0}}
 const stars={}
 let unlocked=1
 while(unlocked<=60&&[1,2,3].includes(p.stars?.[unlocked])){stars[unlocked]=p.stars[unlocked];unlocked++}
 const kit=['swift','shell','frost'].find((k,i)=>k===p.kit&&stars[[1,12,30][i]])||'base'
 const relics=[0,1,2].map(i=>Math.max(0,Math.min(5,Math.floor(+p.relics?.[i]||0))))
 const slot=[0,1,2].includes(p.slot)&&relics[p.slot]?p.slot:-1
 return {relics,slot,schema:1,stars,unlocked:Math.min(unlocked,60),kit,brass:!!p.brass,lesson:p.lesson===1?1:0,pearls:Math.max(0,Math.min(99999,Math.floor(+p.pearls||0))),future:!!p.schema&&p.schema!==1}
}
export const x=i=>i%7,z=i=>Math.floor(i/7),dist=(a,b)=>Math.abs(x(a)-x(b))+Math.abs(z(a)-z(b))
const neighbors=i=>[i-7,i+7,i-1,i+1].filter(j=>j>=0&&j<56&&dist(i,j)===1)
export function route(g,start,end,enemy=false){
 const q=[[start]],seen=new Set([start])
 for(const path of q){
  const i=path.at(-1)
  if(i===end)return path.slice(1)
  for(const j of neighbors(i)){
   if(seen.has(j)||g.walls.has(j)||enemy&&g.enemies.some(e=>e.pos===j))continue
   seen.add(j);q.push([...path,j])
  }
 }
 return []
}
function discover(g){
 for(let i=0;i<56;i++)if(dist(i,g.pos)<=g.sight)g.seen.add(i)
}
export function newRun(stage,data,tutorial,trip,variant=Math.floor(Math.random()*512)){
 const {id,layout,total}=stage
 let seed=id*283+variant
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const max=20+(data.kit==='shell'?10:0)+Math.min(10,Math.floor(data.pearls/8))
 const g={stage,slot:data.slot,ranks:data.relics||[0,0,0],treasure:trip?.treasure.slice()||[],strikes:0,guard:true,kit:data.kit,max,hp:trip?.hp??max,pots:trip?.pots??2,bag:trip?.bag??0,mods:trip?.mods.slice()??[0,0,0],clears:trip?.clears.slice()??[],origin:trip?.origin??id,
 pos:52,prev:52,move:0,path:[],enemies:[],walls:new Set(),seen:new Set(),items:new Map(),traps:new Set(),time:0,events:[],fx:[],attack:0,cd:0,hurt:0,tutorial,sight:id<6?12:3,found:0,waiting:false}
 const free=new Set(Array.from({length:56},(_,i)=>i).filter(i=>![52,stage.exit,45,38].includes(i)))
 function take(test=()=>true){
  const a=[...free].filter(test)
  if(!a.length)throw Error(stage.code+" exhausted cells")
  const i=a[Math.floor(rand()*a.length)];free.delete(i);return i
 }
 for(let i=0;i<56;i++){
  if(!free.has(i)||!stage.wall?.(x(i),z(i)))continue
  g.walls.add(i)
  if(neighbors(i).filter(j=>!g.walls.has(j)).some(j=>j!==52&&!route(g,52,j).length))g.walls.delete(i)
  else free.delete(i)
 }
 g.exit=stage.exit;g.surgeAt=5
 g.items.set(id<=5?45:take(i=>dist(i,52)<=3),'box')
 for(let i=0;i<(stage.boxes??1);i++)g.items.set(take(j=>z(j)<6),'box')
 g.items.set(take(j=>z(j)<5),'heal')
 if(stage.sonar)g.items.set(take(i=>z(i)>=4),'sonar')
 if(stage.ice)g.items.set(take(j=>z(j)>=4),'ice')
 if(stage.portal){
   const a=take(j=>z(j)>4),b=take(j=>z(j)<3)
   g.portals=new Map([[a,b],[b,a]])
 }
 for(let i=0;i<total;i++){
   const boss=i===0&&stage.boss
   const pos=i===0&&!boss?38:take(j=>z(j)<(boss?3:5))
   const ranged=!boss&&i>0&&i<=stage.ranged
   const life=(boss?20:id>5?7:5)+Math.floor(id/7)+(ranged?0:1)
   g.enemies.push({pos,prev:pos,boss,ranged,hp:life,max:life,wait:1+i*.27,wind:0,move:0,hit:0,targets:[]})
 }
 for(let i=0;i<stage.traps;i++)g.traps.add(take())
 discover(g);return g
}
export function order(g,i){
 if(g.waiting||g.outcome||g.tutorial&&i!==45)return false
 g.path=route(g,g.pos,i)
 if(i===g.pos&&g.pos===g.exit&&ready(g))g.waiting='exit'
 return !!g.path.length
}
function fx(g,pos,type,n=0){if(g.fx.length<32)g.fx.push({pos,type,n,t:.48})}
function damage(g,n){
 n=Math.max(1,n-g.mods[1])
 if(g.slot===1&&g.guard){
  g.guard=false;n=Math.max(0,n-g.ranks[1]);fx(g,g.pos,'wave')
  if(!n)return
 }
 g.hp=Math.max(0,g.hp-n);g.events.push('player.hurt');g.hurt=.3;fx(g,g.pos,'hurt',-n)
 if(!g.hp)g.outcome={stars:0}
}
function hit(g,e,n){
 e.hp=Math.max(0,e.hp-n);e.hit=.2;fx(g,e.pos,'hit',-n);g.events.push('magic.hit')
 if(!e.hp){
  if(g.slot===2&&g.hp<g.max){
   const gain=Math.min(g.max-g.hp,g.ranks[2])
   g.hp+=gain;fx(g,g.pos,'heal',gain);g.events.push('magic.heal')
  }
  g.bag+=e.boss?5:1;g.enemies.splice(g.enemies.indexOf(e),1);fx(g,e.pos,'gold',e.boss?5:1)}
}
export const cooldown=g=>g.kit==='swift'?3:5
export const power=g=>3+g.mods[0]
export function pulse(g){
 if(g.cd||g.tutorial||g.waiting)return
 g.cd=cooldown(g);discover(g);fx(g,g.pos,'wave')
 for(const e of [...g.enemies])if(dist(e.pos,g.pos)<=3){
   e.wind=0;e.targets=[];e.wait=g.kit==='frost'?3:1.4;hit(g,e,power(g)+1)
 }
}
export function drink(g){
 if(g.hp>=g.max||!g.pots||g.waiting||g.tutorial)return
 g.pots--;const n=Math.min(g.max-g.hp,10);g.hp+=n;fx(g,g.pos,'heal',n);g.events.push('magic.heal')
}
export function loot(g,k){
 if(k!==2)g.mods[k]=Math.min(k===0?7:3,g.mods[k]+1);if(k===2)g.pots+=2
 g.waiting=false;g.move=0;g.events.push('reward.collect');fx(g,g.pos,'gold',1)
}
export function clear(g){
 g.clears.push([g.stage.id,1+Number(!g.enemies.length)+Number(g.found===g.stage.boxes+1)])
 g.bag+=g.clears.length
}
function enter(g){
 const i=g.pos,t=g.items.get(i)
 discover(g)
 if(t){
  g.items.delete(i);g.events.push('reward.collect')
  if(t==='box'){
   g.bag+=2;g.found++
   if(g.found===2){
    g.drop={slot:(g.stage.id-1)%3,rank:Math.min(5,1+Math.floor((g.stage.id-1)/12))}
    g.treasure.push(g.drop)
   }else g.drop=null
   g.path=[];fx(g,i,'gold',2)
   if(g.stage.id===1&&g.found===1)g.mods[0]++
   else g.waiting='loot'
  }else if(t==='heal'){g.pots++;fx(g,i,'heal',1)}
  else if(t==='sonar'){g.sight=14;discover(g);fx(g,i,'wave')}
  else{for(const e of g.enemies){e.wait=6;e.wind=0;e.targets=[]}fx(g,i,'wave')}
 }
 if(!g.path.length&&g.portals?.has(i)){g.prev=g.pos=g.portals.get(i);g.path=[];discover(g);fx(g,g.pos,'wave')}
 if(g.traps.has(i)&&hot(g))damage(g,4)
 if(i===g.exit&&!g.path.length&&ready(g)&&!g.outcome){g.waiting='exit';g.path=[];fx(g,i,'wave')}
}
export const hot=g=>g.time%3<1.55
export const ready=g=>g.found>=g.stage.required&&!g.enemies.some(e=>e.boss||g.stage.hunt)
export function advance(g,dt=STEP){
 if(g.outcome||g.waiting)return
 if(g.tutorial&&!g.path.length)return
 g.time+=dt
 if(g.stage.surge&&g.time>=g.surgeAt){
  g.surgeAt+=5
  for(const e of g.enemies)if(!e.wind){e.wait=0;g.seen.add(e.pos)}
  fx(g,g.exit,'snap')
 }
 for(const p of g.fx)p.t-=dt
 g.fx=g.fx.filter(p=>p.t>0)
 for(const k of ['attack','move','cd','hurt'])g[k]=Math.max(0,g[k]-dt)
 if(!g.move&&g.path.length&&!g.enemies.some(e=>e.pos===g.path[0])){
  g.prev=g.pos;g.pos=g.path.shift();g.move=.21;enter(g);if(g.waiting)g.move=0
  if(g.waiting||g.outcome)return
 }
 if(g.tutorial)return
 const near=g.enemies.find(e=>dist(e.pos,g.pos)===1)
 if(near&&!g.attack){g.attack=.64;g.contact=near.pos;g.strikes++
  const critical=g.slot===0&&g.strikes%3===0
  if(critical)fx(g,near.pos,'snap')
  hit(g,near,power(g)+(critical?g.ranks[0]*2:0))}
 if(g.pos===g.exit&&!g.path.length&&ready(g)&&!g.move){g.waiting='exit';return}
 for(const e of g.enemies){
  e.hit=Math.max(0,e.hit-dt);e.move=Math.max(0,e.move-dt)
  if(e.wind>0){
   e.wind=Math.max(0,e.wind-dt)
   if(!e.wind){
    if(e.targets.includes(g.pos))damage(g,e.boss?6:e.ranged?3:4)
    fx(g,e.pos,'snap');e.targets=[];e.wait=g.stage.id>30?.62:.85
   }
   if(g.outcome)return
   continue
  }
  e.wait-=dt
  const d=dist(e.pos,g.pos)
  if(e.wait>0||!g.seen.has(e.pos))continue
  if(d<=(e.ranged?4:e.boss?2:1)){
   e.wind=g.stage.id<6?.86:e.boss?1:.65;e.targets=e.ranged?[g.pos]:Array.from({length:56},(_,i)=>i).filter(i=>dist(i,e.pos)<=(e.boss?2:1))
  }else if(d<=5||g.stage.surge){
   const j=route(g,e.pos,g.pos,true)[0]
   if(j!=null){e.prev=e.pos;e.pos=j;e.move=.26}
   e.wait=.72
  }
 }
}





