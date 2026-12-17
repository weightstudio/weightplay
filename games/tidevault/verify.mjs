import assert from 'node:assert/strict'
import {stages} from './levels.mjs?wp-media=efb476f0600e81dc'
import {route,readSave,newRun,advance,order,loot,clear,pulse,drink,ready} from './model.mjs?wp-media=efb476f0600e81dc'
assert.equal(new Set(stages.map(s=>s.code)).size,60)
let count=0,win=0,loss=0
for(const stage of stages)for(let j=0;j<512;j++){
 const g=newRun(stage,readSave(null),false,null,j)
 const pts=[g.exit,...g.items.keys(),...g.enemies.map(e=>e.pos),...g.traps,...(g.portals?.keys()||[])]
 assert.equal(pts.length,new Set(pts).size,stage.code)
 if(j<40)for(const i of pts)assert.ok(route(g,52,i).length,stage.code+' '+i)
 count++
 if(j>=6)continue
 for(let step=0;step<5400&&!g.outcome;step++){
  if(g.waiting==='exit'){clear(g);win++;break}
  if(g.waiting==='loot')loot(g,0)
  if(g.hp<=10)drink(g)
  if(!g.cd&&g.enemies.some(e=>e.wind))pulse(g)
  if(!g.path.length){
   const choices=ready(g)?[g.exit]:g.found<stage.required?[...g.items.keys()].filter(i=>g.items.get(i)==='box'):g.enemies.filter(e=>stage.hunt||e.boss).map(e=>e.pos)
   order(g,choices.sort((a,b)=>route(g,g.pos,a).length-route(g,g.pos,b).length)[0])
  }
  advance(g)
 }
 if(g.outcome)loss++
}
console.log({count,win,loss,timeout:360-win-loss})

