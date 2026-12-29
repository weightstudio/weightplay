import {MAPS} from './data.mjs?v=9e40acc019ed&wp-media=e1b2453d645a5416';
import {monsterIndex} from './monster-index.mjs?v=68be975109d0&wp-media=a699b3cafe5ebfad';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
