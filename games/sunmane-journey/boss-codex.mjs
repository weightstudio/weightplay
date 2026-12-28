import {MAPS} from './data.mjs?v=9e40acc019ed&wp-media=ed24a274c094ec73';
import {monsterIndex} from './monster-index.mjs?v=68be975109d0&wp-media=53140d6c37e1b0a1';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
