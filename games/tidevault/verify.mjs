import assert from 'node:assert/strict'
import {stages} from './levels.mjs?wp-media=efb476f0600e81dc'
import {readFileSync} from 'node:fs'
import {routes,words} from './copy.mjs?wp-media=efb476f0600e81dc'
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
assert.equal(win+loss,360,'a route timed out')
console.log({count,win,loss,timeout:360-win-loss})

// Matched attacks on an open strip. The two runs differ only in input timing.
const tick=(g,steps)=>{for(let i=0;i<steps;i++)advance(g)}
function strip(id=14){
 const g=newRun(stages[id-1],readSave(null),false,null,1)
 g.walls.clear();g.traps.clear();g.items.clear();g.sight=12
 g.enemies=g.enemies.slice(0,1)
 Object.assign(g.enemies[0],{pos:38,prev:38,hp:40,max:40})
 return g
}
const first=newRun(stages[0],readSave(null),true,null,0)
assert.equal(order(first,44),false)
tick(first,240);assert.equal(first.time,0)
order(first,45);tick(first,5)
assert.equal(first.bag,0)
tick(first,10);assert.equal(first.bag,2)
first.tutorial=false
const foe=first.enemies[0]
tick(first,3);assert.equal(foe.hp,6)
tick(first,12);assert.equal(foe.hp,2)
const steady=strip(),away=strip(),stop=strip()
for(const g of [steady,away,stop]){
 order(g,45);tick(g,66)
 assert.ok(g.enemies[0].wind)
}
order(away,52)
const hp=stop.enemies[0].hp
pulse(stop);pulse(stop)
assert.equal(stop.breaks,1)
assert.equal(stop.enemies[0].hp,hp-6)
for(const g of [steady,away,stop])tick(g,48)
assert.equal(steady.hp,16);assert.equal(away.hp,20);assert.equal(stop.hp,20)
assert.equal(away.dodges,1);assert.ok(away.riposte>0)
const before=away.enemies[0].hp
order(away,45);tick(away,27)
assert.equal(before-away.enemies[0].hp,6)
assert.equal(away.riposte,0)
drink(steady);drink(steady)
assert.equal(steady.hp,20);assert.equal(steady.pots,1)

const king=strip(30)
order(king,45);tick(king,65)
assert.equal(king.enemies[0].pattern,'crush')
tick(king,135)
assert.equal(king.enemies[0].pattern,'cross')
const gate=strip()
gate.enemies=[];gate.found=1;gate.exit=45
order(gate,45);tick(gate,20);assert.equal(gate.waiting,'exit')
gate.holdGate=true;gate.waiting=false
tick(gate,120);assert.equal(gate.waiting,false)
order(gate,52);tick(gate,18);order(gate,45);tick(gate,18)
assert.equal(gate.waiting,'exit')
clear(gate)
const next=newRun(stages[14],readSave(null),false,gate,1)
assert.deepEqual(next.clears,gate.clears);assert.notEqual(next.clears,gate.clears)
assert.equal(next.origin,14)
assert.equal(readSave('{"schema":99}').future,true)
assert.equal(readSave('bad save').future,true)
assert.equal(readSave('{"stars":{"1":3,"3":3},"kit":"swift"}').unlocked,2)
assert.equal(Object.keys(routes).length,13)
for(const [locale,dir] of Object.entries(routes)){
 const html=readFileSync(new URL('../../'+dir+'/games/tidevault/index.html',import.meta.url),'utf8')
 assert.ok(html.includes('lang="'+locale+'"')&&html.includes('data-wp-game-version="v2"')&&html.includes('noindex'))
 assert.ok(Object.keys(words.en).every(k=>words[locale][k]?.trim()),locale)
}
console.log('Arrival, telegraph, interrupt, dodge, riposte, recharge, king, gate, carry, save and locale checks passed.')

const scout=strip()
scout.enemies=[];scout.seen.clear()
pulse(scout)
assert.equal(scout.cd,1)
assert.ok(scout.seen.has(24))
assert.ok(!scout.seen.has(17))
tick(scout,61);assert.equal(scout.cd,0)

const ice=strip()
ice.items.set(45,'ice')
order(ice,45);tick(ice,17)
assert.ok(ice.frozen>5.9)
assert.ok(ice.enemies[0].wait>5.9)
const tunnel=strip()
tunnel.enemies=[]
tunnel.portals=new Map([[45,3],[3,45]])
order(tunnel,38);tick(tunnel,30)
assert.equal(tunnel.pos,38,'pass through a portal without triggering it')
order(tunnel,45);tick(tunnel,16)
assert.equal(tunnel.pos,3,'explicit portal destination')
const shield=strip()
shield.slot=1;shield.ranks[1]=3
order(shield,45);tick(shield,114)
assert.equal(shield.hp,19)
assert.equal(shield.guard,false)
const drain=strip()
drain.hp=8;drain.slot=2;drain.ranks[2]=3;drain.enemies[0].hp=2
order(drain,45);tick(drain,30)
assert.equal(drain.hp,11)
assert.equal(drain.bag,1)
const tooth=strip()
tooth.slot=0;tooth.ranks[0]=2;tooth.strikes=2
order(tooth,45);tick(tooth,30)
assert.equal(tooth.enemies[0].hp,33)
const lethal=strip()
lethal.hp=1;lethal.traps.add(45)
order(lethal,45);tick(lethal,16)
assert.equal(lethal.outcome.source,'vent')
const end=JSON.stringify(lethal)
tick(lethal,120);pulse(lethal);drink(lethal)
assert.equal(JSON.stringify(lethal),end)
console.log('Scout, freeze, portal, three relic effects, vent and terminal-state regression checks passed.')
