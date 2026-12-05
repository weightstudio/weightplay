import {MAPS} from './data.mjs?wp-media=9f341c76d3802fbf';
import {monsterIndex} from './monster-index.mjs?wp-media=9f341c76d3802fbf';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
