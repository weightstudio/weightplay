import {MAPS} from './data.mjs?wp-media=0a8efb7a9d28c292';
import {monsterIndex} from './monster-index.mjs?wp-media=0a8efb7a9d28c292';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
