import * as T from '../../src/vendor/three/r180-b59af7c93a55a6eb/three.module.min.js?wp-media=efb476f0600e81dc'
import {x,z,ready,hot} from './model.mjs?wp-media=efb476f0600e81dc'
export function createPitch(host,reduced){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,80)
 const overlay=document.createElement('canvas'),ctx=overlay.getContext('2d')
 host.replaceChildren(canvas,overlay)
 const sun=new T.DirectionalLight(0xfff1cb,2.1)
 sun.position.set(-4,9,4)
 scene.add(new T.HemisphereLight(0xf2ffff,0x91aedd,2),sun)
 const box=new T.BoxGeometry(),mat=new T.MeshStandardMaterial({roughness:.64})
 // Sculpt the bevel and the moving bands of refracted light in object space.
 const clock={value:0}
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uTime=clock
  const varying='varying vec3 vBlock; varying vec3 vWater;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vBlock=position;
   vWater=(instanceMatrix*vec4(position,1.)).xyz;
  `)
  shader.fragmentShader=varying+'uniform float uTime;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 q=abs(vBlock);
   float edge=max(max(min(q.x,q.y),min(q.x,q.z)),min(q.y,q.z));
   float rim=smoothstep(.44,.498,edge);
   float gleam=.6-vBlock.x*.65+vBlock.y*.44;
   vec2 p=vWater.xz;
   float tide=sin(2.5*p.x+sin(p.y*3.+uTime)+uTime*.65)+cos(3.1*p.y+sin(p.x*2.7-uTime*.5));
   float glint=pow(max(0.,1.-abs(tide)*.75),6.);
   outgoingLight*=.94+rim*(gleam-.59)+.15*(vBlock.y-vBlock.x);
   outgoingLight+=vec3(.04,.22,.24)*glint*clamp(1.-abs(vWater.y)*2.,0.,1.)*.52;
   outgoingLight+=vec3(.18,.14,.06)*rim*gleam*.57;
   #include <opaque_fragment>
  `)
 }
 const blocks=new T.InstancedMesh(box,mat,1800),obj=new T.Object3D(),color=new T.Color()
 blocks.frustumCulled=false;scene.add(blocks)
 let W,H,U,c=0,yaw=0,lastPose=0
 const phases=new WeakMap()
 const tilt=.81,unit=i=>[W/2+(x(i)-3)*U,H/2+(z(i)-3.5)*U*tilt+.234*U]
 function resize(){
  W=host.clientWidth;H=host.clientHeight;if(!W||!H)return
  U=Math.min(W/7.55,H/7.35)
  const d=Math.min(devicePixelRatio,2)
  renderer.setPixelRatio(d);renderer.setSize(W,H,false)
  overlay.width=W*d;overlay.height=H*d;ctx.setTransform(d,0,0,d,0,0)
  cam.left=-(cam.right=W/U/2);cam.bottom=-(cam.top=H/U/2)
  cam.position.set(3,tilt*20+.4,3.5+20*Math.sqrt(1-tilt*tilt))
  cam.lookAt(3,.4,3.5);cam.updateProjectionMatrix()
 }
 function cube(a,b,d,w,h,l,col,r=0,y=0){
  obj.position.set(a,b,d);obj.rotation.set(r,y,0,"YXZ");obj.scale.set(w,h,l);obj.updateMatrix()
  blocks.setMatrixAt(c,obj.matrix);blocks.setColorAt(c++,color.set(col))
 }
 function line(a,b,rad,col,width=2,end=1){
  ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.ellipse(a,b,rad,rad*tilt,0,-Math.PI/2,Math.PI*2*end-Math.PI/2);ctx.stroke()
 }
 function label(a,b,s,col){
  ctx.fillStyle=col;ctx.strokeStyle='#04172d';ctx.lineWidth=3;ctx.strokeText(s,a,b);ctx.fillText(s,a,b)
 }
 function draw(g,brass,fmt){
  if(!U)return
  c=0;ctx.clearRect(0,0,W,H);ctx.textAlign='center';ctx.font='bold '+Math.max(10,Math.min(16,U*.24))+'px system-ui'
  const t=reduced.matches?0:g.time,deep=g.stage.chapter===2
  clock.value=t
  const dt=Math.max(0,g.time-lastPose)
  const danger=new Set(g.enemies.flatMap(e=>e.targets))
  for(let i=0;i<56;i++){
   const a=x(i),b=z(i),seen=g.seen.has(i),wall=g.walls.has(i),item=g.items.get(i)
   const col=!seen?'#123354':danger.has(i)?'#e34452':g.traps.has(i)?hot(g)?'#fa6049':'#985877':deep?['#5860a0','#555699','#434988'][(i+z(i))%3]:['#248b91','#27858e','#328e93'][i%3]
   cube(a,-.21,b,.978,.4,.978,color.set(col).multiplyScalar(.77+.14*Math.sin(i*1.25)+.11*Math.cos(a+b+t*.75)).getHex())
   if(seen&&!wall&&(item||g.pos===i||g.enemies.some(e=>e.pos===i)))cube(a,.002,b,.69,.01,.53,'#134864')
   if(!seen){
    cube(a,.04,b,.89,.1,.89,'#183e64')
    if(i===g.exit)label(...unit(i),'◆','#ffdb72')
    else if(item==='box'&&g.found<g.stage.required)label(...unit(i),'?','#f4cc75')
    else if(g.enemies.some(e=>e.pos===i&&(g.stage.hunt||e.boss)))label(...unit(i),'!','#fc7b77')
    continue
   }
   if(wall){
    cube(a,.16,b,.94,.36,.91,'#154859');cube(a,.4,b,.83,.15,.78,'#529992')
    cube(a-.14,.57,b,.4,.23,.46,'#326875')
    continue
   }
   for(let k=0;k<2;k++)cube(a-.35+((i*7+k*5)%13)*.052,0,b+.3-k*.53,.11,.012,.036,deep?'#8783ba':'#62acaa',0,.24)
   if(item==='box'){
    if(!g.found||g.found===1){
     const [u,v]=unit(i)
     line(u,v,U*(.44+.035*Math.cos(t*5)),'#ffed87',2)
     if(g.tutorial&&i===45)label(u,v-U*.54,'▼','#ffda56')
    }
    cube(a,.22,b,.69,.42,.52,'#a95925');cube(a,.41,b,.72,.18,.56,'#ffbd32')
    cube(a,.52,b,.48,.06,.37,'#16c6bb')
    cube(a,.56,b,.16,.08,.16,'#fff09a',0,.78)
    for(const s of [-1,1])cube(a+s*.245,.265,b,.061,.47,.57,'#ffdc59')
    cube(a,.28,b+.29,.15,.15,.07,'#fff296')
   }else if(item==='ice'){
    for(let k=0;k<4;k++)cube(a,.25,b,.09,.085,.64,'#abfaff',0,k*Math.PI/4)
    cube(a,.35,b,.23,.23,.23,'#21bcff',.72,.78)
    line(...unit(i),U*.39,'#98f6ff')
   }else if(item==='sonar'){
    cube(a,.28,b,.27,.42,.27,'#ffbf20',.65,t)
    for(const r of [.24,.39])line(...unit(i),U*r,'#fff28e',1.8)
   }else if(item){
    cube(a,.25,b,.37,.39,.32,'#ff385f')
    cube(a,.51,b,.17,.13,.17,'#ffe8ae')
    cube(a,.35,b+.16,.07,.23,.045,'white',-.65)
    cube(a,.35,b+.16,.23,.07,.045,'white',-.65)
   }
   if(g.traps.has(i)){
    const h=hot(g)?.29:.045
    for(let k=-1;k<=1;k++)cube(a+.23*k,h/2,b,.105,h,.105,'#ffe7ac',.4)
    line(...unit(i),U*.42,hot(g)?'#ff9a52':'#ffe388',2,(g.time%3)/3)
   }
   if(g.portals?.has(i)){
    for(let k=0;k<6;k++){
     const angle=t*2+k*Math.PI/3
     cube(a+.3*Math.sin(angle),.15,b+.3*Math.cos(angle),.14,.19,.14,'#de80ff',0,angle)
    }
    line(...unit(i),U*.24,'#ecacff',3)
   }
   if(i===g.exit){
    let ink=i!==g.exit?'#e987ff':ready(g)?'#91ffbc':'#ffe485'
    for(const s of [-1,1])cube(a+s*.36,.34,b-.15,.14,.7,.22,ink)
    cube(a,.71,b-.15,.87,.14,.22,ink)
    line(...unit(i),U*(.35+.04*Math.sin(t*4)),ink,3)
    const [u,v]=unit(i);label(u,v,'◆',ink)
   }
  }
  for(let k=0;k<100;k++){
   const u=(k*653.7)%W,v=H-((k*341.3+t*(9+k%16))%H)
   if(Math.abs(u-W/2)>3.55*U||Math.abs(v-H/2)>3.45*U)line(u,v,1+k%5,'#9df9ff66',1)
  }
  for(let k=0;k<40;k++){
   const a=(k*23%19)*.45-1,b=k%2?8.5+(k%7)*.48:-1.2-(k%7)*.48,h=.4+(k%4)*.18
   cube(a,-.62,b,.92,.81,.94,'#134760')
   for(const s of [-1,0,1]){
    const y=h*(s?.6:1)
    cube(a+.137*s,y/2-.28,b,.12,y,.14,['#e560a3','#266e94','#1daca6'][k%3])
    cube(a+.137*s,y-.28,b,.12,.07,.14,'#8fcecc')
   }
  }
  for(let i=0;i<68;i++){
   const a=i%2===0?-.98-Math.floor(i/2)%6:6.98+Math.floor(i/2)%6,b=(i*1.47)%12-2
   const h=.21+(i*17%9)*.09
   cube(a,-.58,b,.88,.62,.85,'#0d465c')
   for(let k=-1;k<=1;k++)cube(a+k*.15,h*.33-.25,b,.116,h*(k? .72:1),.15,['#af489d','#267279','#1fa285','#7149a1'][i%4],.16*k)
  }
  function actor(e,hero){
   const m=e.move/(hero?.21:.26),a=x(e.pos)*(1-m)+x(e.prev)*m,b=z(e.pos)*(1-m)+z(e.prev)*m
   const sinking=e.life!=null
   const S=(e.boss?1.22:hero?.97:.9)*(sinking?.32+e.life*2.1:1)
   const swim=Math.sin(t*23)*Math.min(1,m*4)
   const lunge=hero?Math.max(0,1-Math.abs(g.attack-.47)/.16):e.slam*3.7
   const kick=hero?g.hurt:e.hit
   const bob=reduced.matches?0:Math.sin(t*3+e.pos)*.024
   const shove=(lunge*.16-(kick||0)*.45)*(reduced.matches?.3:1)
   if(hero){
    const target=g.attack>.32&&!g.move?g.contact:null
    const toward=target??e.pos,from=target==null?e.prev:e.pos
    const heading=target!=null||m>0?Math.atan2(x(toward)-x(from),z(toward)-z(from)):yaw
    const delta=Math.atan2(Math.sin(heading-yaw),Math.cos(heading-yaw))
    yaw+=delta*Math.min(1,Math.max(0,g.time-lastPose)*16)
    lastPose=g.time
   }
   let turn=yaw
   if(!hero){
    const to=e.wind||e.slam?e.lock:g.pos
    const face=Math.atan2(x(to)-x(e.pos),z(to)-z(e.pos))
    const old=phases.get(e)??face
    turn=old+Math.atan2(Math.sin(face-old),Math.cos(face-old))*Math.min(1,dt*14)
    phases.set(e,turn)
   }
   const co=Math.cos(turn),si=Math.sin(turn)
   function part(dx,y,d,w,h,l,col,angle=0){
    cube(a+(dx*co+(d+shove)*si)*S,y*S+bob,b+((d+shove)*co-dx*si)*S,w*S,h*S,l*S,col,angle,turn)
   }
   if(hero){
    if(g.slot>=0)part(-.34,.39,.22,.16,.16,.16,['#ff6375','#5fcafa','#7eff96'][g.slot],.4)
    const coat=brass?'#ffce2d':'#ff7821',brown='#813f27'
    part(0,.265,.18,.54,.37,.51,coat)
    part(0,.222,.17,.555,.068,.535,'#243049')
    part(0,.222,.45,.13,.105,.044,'#facc61')
    part(0,.336,-.202,.398,.44,.23,'#133656')
    for(const s of [-1,1]){
     part(.108*s,.335,-.245,.153,.45,.218,'#31a7ae')
     part(.108*s,.36,-.253,.162,.09,.227,'#ffbc55')
     part(.108*s,.58,-.234,.093,.082,.119,'#ffe893')
    }
    for(const s of [-1,1]){
     part(.16*s,.14,-.27,.18,.14,.39,'#0c2441',swim*s)
     part(.16*s,.115+swim*s*.10,-.45,.2,.062,.17,'#2f668a',swim*s)
     const stroke=lunge+g.cast*1.7
     part((.31+g.cast*.37)*s,.26+stroke*.23,.18+stroke*.24,.16,.2,.39,brown,swim*s-stroke*.9)
     part(.245*s,.30,.38,.08,.17,.085,'#ffc334')
    }
    part(0,.64,.015,.67,.55,.52,g.hurt?'#fa7762':brown,-.72)
    for(const s of [-1,1]){
     part(.33*s,.746,-.14,.062,.12,.155,'#d49732',-.72)
     part(.27*s,.82,-.285,.16,.17,.16,'#532826',-.72)
     part(.17*s,.906,.193,.095,.116,.074,'#101321',-.72)
     part(.17*s-.018,.95,.202,.034,.033,.036,'#fffde3')
    }
    part(0,.762,.331,.4,.16,.13,'#ffe2af',-.72)
    for(const s of [-1,1])part(.139*s,.821,.376,.038,.038,.053,'#753d29')
    part(0,.85,.392,.127,.077,.083,'#301928',-.72)
    part(0,.822,-.117,.71,.07,.54,'#ffb023',-.72)
    part(0,1.024,.012,.23,.18,.13,'#ffaf1e',-.72)
    part(0,1.07,.065,.158,.13,.075,'#bdffff',-.72)
    line(W/2+(a-3)*U,H/2+(b-3.5)*U*tilt+.234*U,.47*U,g.riposte?'#ffe568':'#94ffff',g.riposte?4:1.6)
   }else{
    const red=e.hit?'#fff0a8':e.stun?'#76dbff':e.ranged?'#bc62f6':e.boss?'#e13257':'#ff4937'
    part(0,.25,0,.54,.35,.42,red,.23)
    for(const s of [-1,1]){
     for(let j=0;j<3;j++)part(.31*s,.1,j*.14-.19,.22,.088,.08,'#a72a48',swim*s)
     part(.13*s,.45,.07,.12,.16,.12,'#33182c',.4)
     part(.13*s,.498,.13,.05,.06,.05,'white')
     const claw=.28+(e.wind?.16+.16*(1-e.wind/e.duration):0)
     part((.34-lunge*.145)*s,claw,.26+lunge*.23,.2,.19,.23,red)
     if(e.ranged)part(.21*s,.48,-.19,.12,.34,.12,'#f19aff',-.64)
     if(e.boss)part(s*.23,.35,-.21,.16,.21,.19,'#ff9931')
     part(.37*s,claw+.104,.2,.11,.12,.13,'#ffac57')
     if(e.boss)part(s*.17,.56,-.1,.12,.18,.11,'gold')
    }
    if(e.boss){
     part(0,.55,-.15,.47,.13,.18,'#ffc621')
     part(0,.69,-.15,.1,.2,.11,'#fff087')
    }
    if(sinking)return
    const u=W/2+(a-3)*U,v=H/2+(b-3.5)*U*tilt-U*.31
    if(e.wind){
     const progress=1-e.wind/e.duration
     const hue=e.ranged?'#ff99ff':e.boss?'#ffb836':'#ffebe2'
     if(e.ranged){
      const [tx,ty]=unit(e.lock)
      ctx.beginPath();ctx.strokeStyle=hue;ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.moveTo(u,v+U*.3);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([])
      const travel=Math.max(0,(progress-.64)/.36)
      line(u+(tx-u)*travel,(v+U*.3)*(1-travel)+ty*travel,U*.085,'white',4)
     }
     for(const i of e.targets){
      const [tx,ty]=unit(i)
      ctx.strokeStyle=hue;ctx.lineWidth=1.8
      ctx.strokeRect(tx-U*.45,ty-U*.36,U*.9,U*.72)
      if(i===g.pos)label(tx,ty+U*.29,'!',hue)
     }
    }
    if(e.stun)line(u,v+U*.29,U*.43,'#a6fbff',2)
    ctx.fillStyle='#361533';ctx.fillRect(u-U*.34,v,U*.68,4);ctx.fillStyle='#ff6360';ctx.fillRect(u-U*.34,v,U*.68*e.hp/e.max,4)
    label(u,v-1,fmt(e.hp)+'/'+fmt(e.max),'white')
    if(e.wind)line(...unit(e.pos),U*.48,'#fff294',3,1-e.wind/e.duration)
   }
  }
  for(const e of g.fallen)if(g.seen.has(e.pos))actor(e,false)
  for(const e of g.enemies)if(g.seen.has(e.pos))actor(e,false)
  actor(g,true)
  // A luminous halo singles out the diver, even in a busy shoal.
  const k=g.move/.21
  const hx=W/2+(x(g.pos)*(1-k)+x(g.prev)*k-3+Math.sin(yaw)*.065)*U
  const hy=H/2+(z(g.pos)*(1-k)+z(g.prev)*k-3.5)*U*tilt+.234*U
  const halo=ctx.createRadialGradient(hx,hy-U*.59,0,hx,hy-U*.59,U*.28)
  halo.addColorStop(0,'#9cffff96');halo.addColorStop(1,'#55faff00')
  ctx.fillStyle=halo;ctx.fillRect(hx-U*.33,hy-U*.92,U*.66,U*.66)
  for(const i of g.path)line(...unit(i),.07*U,'#ffffbf',3)
  for(const f of g.fx){
   const [u,v]=unit(f.pos),k=1-f.t/.48
   ctx.globalAlpha=Math.min(1,f.t*5)
   const sym={break:'✦',evade:'↯ +3',critical:'✧',blocked:'×',upgrade:'↑',block:'◇'}
   if(f.type==='block')label(u,v+.25*U,'◇ '+fmt(f.n),'#bcfaff')
   else if(sym[f.type])label(u,v+U*.36,sym[f.type],f.type==='blocked'?'#ff8864':'#ffe77a')
   else if(f.n)label(u,v-U*((f.type==='gold'?-.16:.42)+k*.56),(f.n>0?'+':'')+fmt(f.n),f.n>0?'#ffff84':'#fffafa')
   else if(f.type==='wave'||f.type==='scan'||f.type==='ice'){
    const rad=U*(.22+k*(f.type==='scan'?4:3))
    ctx.beginPath();ctx.moveTo(u-rad,v);ctx.lineTo(u,v-rad*tilt);ctx.lineTo(u+rad,v);ctx.lineTo(u,v+rad*tilt);ctx.closePath()
    ctx.strokeStyle=f.type==='scan'?'#ffdd60':'#7bffff';ctx.lineWidth=3;ctx.stroke()
   }else line(u,v,(.19+k*.38)*U,f.type==='warp'?'#ec98ff':f.type==='mark'?'#fff99e':'#ff7365',3)
   if(!reduced.matches&&(f.type==='hit'||f.type==='gold')){
    ctx.fillStyle=f.type==='hit'?'#fff7ac':'#ffda64'
    for(let i=0;i<8;i++){
     const r=U*(.14+k*.52)
     ctx.fillRect(u+Math.sin(i*.785)*r,v-U*.27+Math.cos(i*.785)*r,3,3)
    }
   }
   ctx.globalAlpha=1
  }
  blocks.count=c;blocks.instanceMatrix.needsUpdate=blocks.instanceColor.needsUpdate=true
  renderer.render(scene,cam)
  const info=renderer.info
  canvas.dataset.render=[info.render.calls,info.render.triangles,info.memory.geometries,info.memory.textures].join('/')
 }
 function pick(event){
  const r=canvas.getBoundingClientRect(),a=Math.round(((event.clientX-r.left)/r.width-.5)*W/U+3),b=Math.round((((event.clientY-r.top)/r.height-.5)*H/U-.04)/tilt+3.5)
  return a<0||a>6||b<0||b>7?-1:b*7+a
 }
 return {canvas,resize,draw,pick,dispose(){blocks.dispose();box.dispose();mat.dispose();renderer.dispose();host.replaceChildren()}}
}
