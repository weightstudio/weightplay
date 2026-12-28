import {blockMesh} from '../../src/creature-models/block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';
import {helm,frostWolf} from '../../src/creature-models/hunt-pack.mjs?v=188b9aad44cd&wp-media=f0b7e3d419ebd8d8';
import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=f4cb00ae973c4909';
import {distance,target,forecast,armored,flight,cooldown} from './model.mjs?wp-media=66a352d5e808e7c0'
export function createPitch(host,reduced){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'})
 const canvas=renderer.domElement
 host.replaceChildren(canvas)
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,6,-6,.1,80)
 camera.position.set(0,16,12);camera.lookAt(0,0,0)
 scene.background=new T.Color(0x101427)
 scene.add(new T.HemisphereLight(0xfffaff,0x8270cb,1.95))
 const sun=new T.DirectionalLight(0xffedd4,2.15)
 sun.position.set(-5,10,4);scene.add(sun)
 const box=new T.BoxGeometry(),ring=new T.RingGeometry(.925,1,52),disc=new T.CircleGeometry(1,48)
 const mats=new Map(),pool=[]
 const painted=new T.MeshStandardMaterial({vertexColors:true})
 const roles={m:'hunter',r:'ram',g:'bulwark',s:'gunner',h:'oracle',b:'monarch'}
 const models=new Map()
 function body(k,c,mint){
   const key=k?k+':'+c:'wolf:'+mint
   if(!models.has(key)){
     const parts=k?[
       [0x101026,0,.43,0,.64,.52,.48],
       [0xffae56,0,.63,.06,.75,.14,.64],
       ...helm(roles[k],c,k==='h'?0x69ff86:0xffc048,0xffed84,0x101026)
         .map(([color,x,y,...rest])=>[color,x,y+.92,...rest])
     ]:frostWolf(mint)
     models.set(key,blockMesh(T,box,parts))
   }
   return models.get(key)
 }
 // Fixed masonry shares one submission. Keep animated flames in the pool.
 let court,layout
 function courtyard(night){
   if(court && layout.sx===sx && layout.sy===sy && layout.night===night)return
   const parts=[[0x16203a,0,-.65,0,32,.4,32]]
   for(let i=-5;i<=5;i++)for(let j=-6;j<=6;j++){
     const edge=Math.abs(i)===5||Math.abs(j)===6
     const color=edge?0x222038:(night?0x392c50:0x21405a)+((i*i+j*j*7)%5)*0x020303
     const x=i*sx,z=j*sy
     parts.push([color,x,-.2,z,sx-.024,.39,sy-.024])
     if(edge&&(i+j)%3===0)parts.push(
       [0x423551,x,.21,z,.64,.45,.68],[0x806083,x,.46,z,.68,.11,.73],
       [0x33264c,x,1.04,z,.53,.1,.53])
   }
   for(const side of [-1,1])for(const j of [-4,-2,0,2,4])
     parts.push([night?0x754674:0x456789,side*4.96*sx,.1,j*sy,.25,.22,sy*.86])
   const geometry=blockMesh(T,box,parts)
   if(court){court.geometry.dispose();court.geometry=geometry}
   else {court=new T.Mesh(geometry,painted);scene.add(court)}
   layout={sx,sy,night}
 }
 let used=0,sx=1,sy=1
 function mesh(geo,x,h,y,w,d,b,color,lit=false,opacity=1){
   const key=[color,lit,opacity].join()
   if(!mats.has(key))mats.set(key,new (lit?T.MeshStandardMaterial:T.MeshBasicMaterial)({color,opacity,transparent:opacity<1,depthWrite:opacity===1,side:T.DoubleSide}))
   if(!pool[used]){const o=new T.Mesh(geo,mats.get(key));scene.add(o);pool.push(o)}
   const o=pool[used++]
   o.visible=true;o.geometry=geo;o.material=mats.get(key);o.position.set(x*sx,h,y*sy);o.scale.set(w,d,b)
   o.rotation.set(geo===box?0:-Math.PI/2,0,0)
   return o
 }
 const cube=(x,h,y,w,d,b,c)=>mesh(box,x,h,y,w,d,b,c,true)
 const circle=(x,y,r,c,solid=false,h=.04,alpha=1)=>mesh(solid?disc:ring,x,h,y,r,r,1,c,false,alpha)
 function trail(l,c,w,h=.16){
   const dx=(l.x-l.from.x)*sx,dy=(l.y-l.from.y)*sy
   mesh(box,(l.from.x+l.x)/2,h,(l.from.y+l.y)/2,Math.hypot(dx,dy)||.01,.035,w,c).rotation.y=-Math.atan2(dy,dx)
 }
 function resize(){
   const w=host.clientWidth||1,h=host.clientHeight||1
   renderer.setSize(w,h,false)
   // Leave headroom for the wolf's ears and the monarch's health bar.
   const unit=Math.min(w/10.7,h/12.8)
   camera.right=w/(2*unit);camera.left=-camera.right
   const half=h/(2*unit),rise=Math.max(0,.84-(half-6.4)*.22)
   camera.top=half+rise;camera.bottom=rise-half
   sx=Math.min(3.85,camera.right/5.35)
   sy=Math.min(2.18,(camera.top-2.93)/(4.68*.8),(-camera.bottom-1.06)/(5.25*.8))
   camera.updateProjectionMatrix()
 }
 function point(x,y){
   const r=canvas.getBoundingClientRect()
   const projectedY=camera.top-(y-r.top)/r.height*(camera.top-camera.bottom)
   return target(((x-r.left)/r.width*2-1)*camera.right/sx,-projectedY/(sy*.8))
 }
 function render(a,aim,gold){
   used=0
   const t=reduced.matches?0:a.t,ice=a.freeze>0,night=a.stage.chapter===2
   const mint=gold?0xffd555:0x45fff5,ink=0x101026,fire=night?0xc58aff:0xff8653
   function footprint(x,y,r,c,solid=false,h=.04,alpha=1){
     const o=circle(x,y,r,c,solid,h,alpha)
     o.scale.set(r*sx,r*sy,1)
   }
   courtyard(night)
   for(let i=-5;i<=5;i++)for(let j=-6;j<=6;j++){
     const edge=Math.abs(i)===5||Math.abs(j)===6
     if(edge&&(i+j)%3===0){
       cube(i,.74+.06*Math.sin(t*5+j),j,.35,.48,.35,fire).rotation.y=t+i
       const drift=(t*.63+(i+j)*.77+20)%1
       cube(i+.22*Math.sin(t+i),1.2+drift*.8,j,.082,.082,.082,fire).rotation.z=t
       circle(i,j,.58,fire,true,.03,.18)
     }
   }
   for(const r of [2.1,2.28,4.2])circle(0,0,r,night?0x584068:0x315970,false,.012)
   for(const side of [-1,1]){
     for(const j of [-4,-2,0,2,4]){
       mesh(box,side*4.96,.22,j,.09,.035,sy*.56,fire)
     }
   }
   for(let i=0;i<12;i++){
     const rad=i*Math.PI/6
     mesh(box,Math.sin(rad)*2.6/sx,.021,Math.cos(rad)*2.6/sy,.105,.025,i%3?.16:.37,night?0xab698d:0x5692a2).rotation.y=rad
   }
   for(const z of a.zones){
     if(z.owner&&(z.owner.type==='s'||z.owner.type==='h')&&z.time>.14){
       const path={x:z.x,y:z.y,from:z.owner}
       trail(path,z.owner.type==='s'?0xdda5ff:0x6dffc9,.055,.21)
       const f=1-z.time/z.delay
       cube(path.from.x+(z.x-path.from.x)*f,.47+(1-f)*.65,path.from.y+(z.y-path.from.y)*f,.23,.23,.24,0xffd26a).rotation.z=t*4
     }
     footprint(z.x,z.y,z.r,0xff3154,true,.055,.26)
     footprint(z.x,z.y,z.r,0xff6163,false,.06)
     footprint(z.x,z.y,Math.max(.02,z.r*(1-z.time/z.delay)),0xffd588,false,.07)
   }
   function beast(e,hero=false){
     const {x,y,type:k}=e,b=k==='b',s=b?1.75:hero?1.38:1.17
     const c=hero?0xf6fbff:ice?0x9be9ff:e.blink>0?0xffffff:({m:0xf54a60,r:0xfa682f,s:0xab52ff,h:0x49d789,g:0x6283cb,b:0xb82257})[k]
     const moving=hero&&a.motion&&a.t-a.motion.time<flight
     const attack=hero?0:Math.min(1,e.cast*4)
     if(e.phaseAt&&a.t-e.phaseAt<.46)circle(x,y,1+(a.t-e.phaseAt)*2,0xffcf44,false,.35)
     const focus=hero?(aim||a.motion):null
     const dir=aim?a:a.motion?.from
     const angle=focus?Math.atan2((focus.x-dir.x)*sx,(focus.y-dir.y)*sy):hero?0:Math.atan2(Math.sin(e.heading)*sx,Math.cos(e.heading)*sy)
     const cs=Math.cos(angle),sn=Math.sin(angle)
     const speed=ice&&!hero||reduced.matches?0:1
     const stride=speed*(e.walk?Math.sin(e.step):0)
     const jump=speed*(moving?.21*Math.sin((a.t-a.motion.time)*Math.PI/flight):Math.abs(stride)*.058)
     const breathe=speed*.025*Math.sin(t*5+x)
     const hit=speed*(hero?Math.max(0,1-(a.t-(a.hurtAt??-1))/.22):e.blink/.15)
     const finish=hero&&a.outcome
     const lean=(finish?(finish.stars?-.21:.6):moving?.58:hero&&aim?.2:e.rush?.33:attack*.12)-hit*.28
     function part(i,j,q,w,h,d,col,leg=false,geometry=box){
       const lift=leg?0:-.29+lean
       const pivot=leg?0:.39
       const forward=(j-pivot)*Math.sin(lift)+q*Math.cos(lift)
       const height=(j-pivot)*Math.cos(lift)-q*Math.sin(lift)+pivot+jump+(leg?0:breathe-attack*.08)
       const recoil=hero?angle+Math.PI:e.kick||0
       const o=mesh(geometry,x+((i*cs+forward*sn)*s+hit*Math.sin(recoil)*.22)/sx,height*s,
          y+((forward*cs-i*sn)*s+hit*Math.cos(recoil)*.22)/sy,w*s,h*s,d*s,col,true)
       if(geometry!==box)o.material=painted
       o.rotation.set(lift,angle,0,'YXZ')
       return o
     }
     circle(x,y,s*.57,ink,true,.095,.64)
     for(const side of [-1,1]){
       const step=moving?side:stride*side
       const lift=moving?.12:speed*e.walk*Math.max(0,Math.cos(e.step)*side)*.15||0
       part(.18*side,.15+lift,.23*step,.26,.28,.34,hero?0x426196:ink,true).rotation.x=step*.32
       part(.18*side,.085+lift,.23*step+.09,.265,.16,.29,hero?0xd3edff:0x392548,true)
       const reach=finish&&finish.stars?.66:attack*(k==='s'||k==='h'?.48:.25)
       part(.435*side,.42+reach,-.17*step+.06,.24,.39,.33,k==='g'?0xffcc62:c).rotation.x+=step*.61-attack
       if(k==='g')part(.5*side,.43,.22,.29,.59,.24,0xffb649)
     }
     part(0,0,0,1,1,1,0xffffff,false,body(hero?null:k,c,mint))
     if(hero){
       part(-.31,.68,-.51,.23,.13,.96,mint).rotation.y+=.28+breathe
       part(-.46,.74+breathe,-1.07,.22,.12,.51,mint).rotation.x+=.24+stride*.12
       part(.12,.37,-.47,.28,.27,.58,0xb0d2ff).rotation.x+=.31
       part(.12,.53,-.8,.25,.22,.3,0xffffff)
       circle(x,y,.78,mint,false,.12)
       if(a.inv>.25)circle(x,y,.9,0xffffff)
       if(a.cd>0)circle(x,y,.74*a.cd/cooldown(a.kit),0xffbe60,true,.13,.4)
     }else{
       if(e.cast>0)circle(x,y,s*.64,e.cast<.28?0xff5034:0xffb656,false,.15)
       if(armored(e)){
         circle(x,y,s*.7,0xffcc53,false,.16)
         for(const side of [-1,1])part(.52*side,.9,-.02,.17,.45,.52,0xffce54)
       }else if(e.open>0)circle(x,y,s*.67,0x6bffd9,false,.16)
       if(e.guard>0)circle(x,y,s*.82,0x79eaff,false,.46)
       if(k==='s'||k==='h'){
         for(const side of [-1,1])part(.59*side,.71+attack*.4,.08,.18,.22,.18,k==='h'?0x8fffad:0xeb8fff).rotation.z=t*2
       }
       if(b||k==='h'||k==='s')part(0,1.42,0,.22,.22,.22,k==='h'?0x69ff86:0xffff82).rotation.z=.785
       if(b){
         part(0,1.24,.18,.93,.12,.17,0xffbf36)
         const guard=a.stage.id===20&&a.enemies.find(u=>u.type==='g')
         if(guard){circle(x,y,1.08,0xffd455);trail({from:e,x:guard.x,y:guard.y},0xffdb4b,.075,.45)}
         for(const side of [-1,1])part(.57*side,.72,-.08,.32,.26,.43,e.enraged?0xff442d:0xffcd55)
         part(0,.52,-.34,.86,.84,.11,e.enraged?0xf53122:0x55143b)
         if(e.enraged)circle(x,y,1.19,0xff4c37)
       }
       if(k==='h')part(0,1.42,0,.48,.13,.14,0x69ff86)
       if(k==='r')part(0,1.09,.48,.18,.25,.38,0xffdf99)
       const bar=2.46*s
       mesh(box,x,bar,y-.12/sy,1.02*s,.14,.105,ink)
       mesh(box,x-(1-e.hp/e.max)*.46*s/sx,bar+.045,y-.08/sy,.92*s*e.hp/e.max,.09,.09,e.enraged?0xffca33:0xff666b)
     }
   }
   if(a.pickup){
     const {x,y,type}=a.pickup,c={heart:0x63fa73,nova:0xffc346,ice:0x71eaff}[type]
     circle(x,y,.54,c)
     const height=.55+.08*Math.sin(t*3)
     if(type==='heart'){
       cube(x,height,y,.21,.84,.19,c).rotation.x=-.68
       cube(x,height,y,.78,.21,.19,c).rotation.x=-.68
     }else if(type==='ice'){
       for(let i=0;i<3;i++)cube(x,height,y,.095,.96,.09,c).rotation.set(-.84,0,i*Math.PI/3)
       cube(x,height,y,.28,.29,.28,0xd9fdff).rotation.y=t
     }else{
       const star=cube(x,height,y,.58,.58,.12,c)
       star.rotation.set(-.81,0,.785)
       cube(x,height+.13,y+.1/sy,.24,.24,.13,0xfff6b5).rotation.set(-.81,0,.785)
       for(let i=0;i<4;i++)cube(x+.6*Math.cos(t+i*1.57)/sx,height,y+.6*Math.sin(t+i*1.57)/sy,.105,.12,.105,c)
     }
   }
   const line=aim||(!a.started?{x:a.enemies[0].x,y:a.stage.id===1?-4:a.enemies[0].y}:null)
   if(line){
     const l=forecast(a,line),col=l.evade?0xffffff:l.through.length?0xffdf65:mint
     trail(l,col,.085)
     circle(l.x,l.y,.48,col)
     for(const e of a.enemies){
       if(l.targets.includes(e)||l.pickup?.type==='nova')circle(e.x,e.y,e.r+.16,0xffec7d,false,.11)
       if(l.through.includes(e))circle(e.x,e.y,e.r+.3,0xffde65,false,.115)
     }
   }
   for(const e of a.enemies)beast(e)
   beast(a,true)
   for(const e of a.effects){
     if(e.heal)trail(e,0x61ffab,.095,.35)
     else if(e.nova)footprint(e.x,e.y,Math.max(.04,(.52-e.life)*20),0xffcd55,false,.23)
     else if(e.damage){
       const py=e.y-(.9-e.life)/sy
       for(let i=0;i<e.damage;i++){
         const o=mesh(box,e.x+(.4+i*.23)/sx,2.2,py,.125,.48,.1,e.echo?0xf9a4ff:0xfff5b5)
         o.rotation.z=-.48
       }
     }
     else if(e.blast)footprint(e.x,e.y,e.r,0xffb75d,true,.2,.55)
     else if(e.burst){
       const k=1-e.life/.6
       if(e.fallen&&k<.67){
         const shell=cube(e.x,.52+.34*Math.sin(k*6),e.y,.8*(1-k),.63*(1-k),.68*(1-k),0xff8855)
         shell.rotation.z=k*4
       }
       for(let i=0;i<10;i++){
         const v=i*2.4
         cube(e.x+Math.cos(v)*k*1.3,.3+Math.sin(k*Math.PI)*1.35,e.y+Math.sin(v)*k*1.3,.16*(1-k),.28*(1-k),.15,e.type==='heart'?0x55ff86:i%2?0xffcb5a:0xff606d).rotation.z=v+k*6
       }
     }else{
       const l=e.echo?e:{from:e.from,x:a.x,y:a.y}
       const color=e.echo?(e.evade?0xfff370:0xd58cff):mint
       trail(l,color,e.life*1.46,.31)
       trail(l,0xffffff,e.life*.42,.37)
       if(e.echo){
         const f=1-e.life/e.max
         circle(l.from.x+(l.x-l.from.x)*f,l.from.y+(l.y-l.from.y)*f,.47,color,false,.47)
       }
     }
   }
   for(let i=used;i<pool.length;i++)pool[i].visible=false
   renderer.render(scene,camera)
 }
 return {canvas,point,render,resize,dispose(){
   court?.geometry.dispose()
   for(const shape of models.values())shape.dispose()
   models.clear()
   painted.dispose()
   for(const m of mats.values())m.dispose();for(const g of [box,disc,ring])g.dispose();renderer.dispose();canvas.remove()}}
}
