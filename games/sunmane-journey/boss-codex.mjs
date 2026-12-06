import {MAPS} from './data.mjs?wp-media=d6ff4054955021fb';
import {monsterIndex} from './monster-index.mjs?wp-media=d6ff4054955021fb';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
