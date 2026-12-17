import {MAPS} from './data.mjs?v=8bf8dd8aefcf&wp-media=aa679c7aece0fd5a';
import {monsterIndex} from './monster-index.mjs?v=80bf3b7691d3&wp-media=aa679c7aece0fd5a';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
