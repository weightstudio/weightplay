export const kits=[{id:'base',unlock:0},{id:'swift',unlock:1},{id:'shell',unlock:12},{id:'frost',unlock:30}]
// Terrain, exit column, patrol count, ranged count, geysers, extra caches, landmarks.
// B king, P twin currents, F ice bell, D twin seal, H hunting grounds, S sonar, W surge.
const arcs=[
 ['031001','112001','252002','423001','633002'],
 ['803002','154002','623001','244002','934002B'],
 ['713031','354042','824051','564062','935052B'],
 ['403102','153202','724151','664242','835152B'],
 ['553002D','314042D','904102D','265252D','735152DB'],
 ['854102H','414152H','765042H','124202H','335252HB'],
 ['214102F','854153F','364203F','505162FD','635252FB'],
 ['904122P','254203P','714052PD','465263PF','835152PB'],
 ['154153S','624213SP','865062SF','305253SD','735252SB'],
 ['704103W','354152WF','514202WP','865163WD','235252WB'],
 ['654153PH','104202FSH','815063PHD','364252WHS','535252PFHB'],
 ['414263SWD','754153PWFD','205263SFH','864253PWSH','935263PFSWDB']
]
const walls=[
 ()=>false,
 (x,z)=>x===2&&z>1&&z<6,
 (x,z)=>x===4&&z>1&&z<7,
 (x,z)=>z===2&&x!==1&&x!==5||z===5&&x>0&&x<6,
 (x,z)=>x%3===1&&z%3===1,
 (x,z)=>Math.abs(x-3)===2&&z!==3&&z!==6,
 (x,z)=>z===3&&x!==3||x===3&&z===1,
 (x,z)=>z%2===0&&(z%4?x<4:x>2),
 (x,z)=>x%2===1&&z%2===1,
 (x,z)=>Math.abs(x-3)+Math.abs(z-3)===3&&x!==3&&z!==3
]
export const stages=arcs.flat().map((code,i)=>{
 const [layout,exit,total,ranged,traps,boxes]=[...code.slice(0,6)].map(Number)
 return {id:i+1,chapter:i<30?1:2,layout,exit,total,ranged,traps,boxes,code,wall:walls[layout],
  boss:code.includes('B'),portal:code.includes('P'),ice:code.includes('F'),required:code.includes('D')?2:1,
  hunt:code.includes('H'),sonar:code.includes('S'),surge:code.includes('W')}
})
