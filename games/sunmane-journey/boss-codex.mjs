import {MAPS} from './data.mjs?wp-media=d6d10112172c1ae8';
import {monsterIndex} from './monster-index.mjs?wp-media=d6d10112172c1ae8';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
