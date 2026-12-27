import {MAPS} from './data.mjs?v=2595fbc02493&wp-media=3b52abdf041c4b3e';
import {monsterIndex} from './monster-index.mjs?v=9ea7d8a705cc&wp-media=7de52937328bbd62';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
