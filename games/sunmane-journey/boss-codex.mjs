import {MAPS} from './data.mjs?wp-media=4a6908692c0083fd';
import {monsterIndex} from './monster-index.mjs?wp-media=4a6908692c0083fd';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
