import {MAPS} from './data.mjs?wp-media=c9f775e7dce3de10';
import {monsterIndex} from './monster-index.mjs?wp-media=c9f775e7dce3de10';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
