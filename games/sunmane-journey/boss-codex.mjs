import {MAPS} from './data.mjs?wp-media=2edc61c12ae5c822';
import {monsterIndex} from './monster-index.mjs?wp-media=2edc61c12ae5c822';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
