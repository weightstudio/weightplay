import assert from 'node:assert/strict'
import {advance,newRun,dash,target,readSave,STEP,distance} from './model.mjs?wp-media=1fdf331a79fed355'
import {stages,kits} from './levels.mjs?wp-media=1fdf331a79fed355'
import {routes,words} from './copy.mjs?wp-media=1fdf331a79fed355'
import fs from 'node:fs'
assert.equal(stages.length,60)
for(const [locale,path] of Object.entries(routes)){
 const html=fs.readFileSync(new URL('../../'+path+'/games/riftfang/index.html',import.meta.url),'utf8')
 assert(html.includes('lang="'+locale+'"'))
 assert(!/undefined|Box Clearance|goalkeeper/.test(html))
 for(const key in words.en)assert(words[locale][key],locale+' '+key)
}
const tick=(a,count)=>{for(let i=0;i<count;i++)advance(a,STEP)}
const first=newRun(stages[0],'base')
assert(dash(first,target(0,-4)))
assert.equal(first.hits,0)
tick(first,21)
assert.equal(first.hits,1)
assert(!dash(first,target(3,1)))
tick(first,38)
assert.equal(first.outcome.stars,3)
const failed=newRun(stages[0],'base')
dash(failed,target(4,5))
tick(failed,120*40)
assert.equal(failed.outcome.stars,0)
assert.equal(failed.events.filter(x=>x==='player.hurt').length,5)
for(const kit of kits){
 let seconds=0,damage=0
 for(const stage of stages){
   const a=newRun(stage,kit.id)
   while(!a.outcome&&a.t<90){
     if(a.cd<=0){
       let best=-Infinity,choice
       for(let x=-4;x<=4;x++)for(let y=-5;y<=5;y++){
         const line={from:a,x,y}
         let score=0
         for(const e of a.enemies)if(distance(e,line)<e.r+.3)score+=e.type==='h'?4:1
         if(a.pickup&&distance(a.pickup,line)<.8)score+=1.2
         for(const z of a.zones)if(z.time<.6&&Math.hypot(z.x-x,z.y-y)<z.r+.1)score-=3
         if(score>best){best=score;choice={x,y}}
       }
       dash(a,choice)
     }
     tick(a,12)
   }
   assert(a.outcome?.stars>0,kit.id+' '+stage.id)
   assert.equal(a.hits,stage.total)
   damage+=a.max-a.hp
   seconds+=a.t
 }
 console.log(kit.id,stages.length,Math.round(seconds),damage)
}
assert.equal(readSave('{"stars":{"1":3,"3":2},"kit":"soft"}').kit,'base')
assert.equal(readSave('{"stars":{"1":3,"3":2}}').unlocked,2)
assert(readSave('{"schema":2}').future)

// Compare a short tap, through-dash and last-moment escape on one target.
function trial(y,red){
 const a=newRun(stages[0],'base')
 a.enemies=[{...a.enemies[0],type:'m',hp:7,max:7}]
 if(red)a.zones.push({owner:null,x:0,y:3,time:.26,delay:1,r:1.6})
 dash(a,target(0,y))
 tick(a,2)
 assert.equal(a.enemies[0].hp,7)
 tick(a,33)
 return [a.enemies[0].hp,a.dodges]
}
assert.deepEqual(trial(0,false),[4,0])
assert.deepEqual(trial(-2,false),[3,0])
assert.deepEqual(trial(-2,true),[2,1])
for(const type of ['heart','ice','nova']){
 const a=newRun(stages[0],'base')
 a.hp=2
 a.pickup={x:2,y:3,type}
 dash(a,target(4,3))
 tick(a,22)
 assert.equal(a.pickup,null)
 if(type==='heart')assert.equal(a.hp,4)
 if(type==='ice')assert(a.freeze>2)
 if(type==='nova')assert.equal(a.hits,1)
}
for(const y of [0,-2]){
 const a=newRun(stages[0],'base')
 a.enemies=[{...a.enemies[0],type:'g',hp:7,max:7}]
 dash(a,target(0,y));tick(a,40)
 assert.equal(a.enemies[0].hp,y===0?6:3)
 assert.equal(a.shatterUntil>a.t,y===-2)
}
