import {MAPS} from './data.mjs?v=8bf8dd8aefcf&wp-media=80c5ab7d5511007f';
import {monsterIndex} from './monster-index.mjs?v=80bf3b7691d3&wp-media=80c5ab7d5511007f';
export function bossIndex(maps=MAPS){
 return monsterIndex(maps).filter(row=>row.tier==='boss').map(({id,definition,maps})=>({id,definition,maps}));
}
export function canNavigateBossMap(profile,mapId){return Number.isSafeInteger(mapId)&&MAPS.some(m=>m.id===mapId&&m.implemented!==false)&&mapId<=profile.unlocked;}
