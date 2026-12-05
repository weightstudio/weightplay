import {MAPS} from './data.mjs?wp-media=e4d47d4352a2b062';
import {monsterIndex} from './monster-index.mjs?wp-media=e4d47d4352a2b062';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
