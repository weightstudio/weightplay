import {rewardCopy,rewardStatus,payRewards} from './demon-assault-rewards.mjs?v=20261030-weekdays-1&wp-media=aa679c7aece0fd5a';
import {makeShieldCanvas,SHIELD_REVISION} from './demon-assault-shield.mjs?v=20261014-obsidian-shield-1&wp-media=aa679c7aece0fd5a';
import {CanvasBattleRenderer,loadBattleImages,RENDER_REVISION,imageDiagnostics,installBattleArt} from './demon-assault-canvas.mjs?v=20261014-ammo-shield-1&wp-media=aa679c7aece0fd5a';
let THREE;
import {STAGES,WORLD,BOSS,ANCHOR,MAX_PULL,STEP,pullPoint,makeShot,tickShot,trace} from './demon-assault-v4-physics.mjs?v=20261014-ammo-exact-1&wp-media=aa679c7aece0fd5a';
import {VERSION,SAVE_KEY,readSave,transaction,openSession,nextStage,settle,launchShot,dailyStatus,finished} from './demon-assault-daily-store.mjs?v=20261030-weekdays-1&wp-media=aa679c7aece0fd5a';
import {playCopy as copy,dailyCopy} from './demon-assault-daily-copy.mjs?v=20261030-weekdays-1&wp-media=aa679c7aece0fd5a';
import {BattleCamera} from './demon-assault-v4-camera.mjs?v=20261014-settle-1&wp-media=aa679c7aece0fd5a';
const rig=new BattleCamera(WORLD.width,ANCHOR.x,BOSS.x);
let panPointer=null,panX=0;
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search),locale=params.get('locale')||'zh-Hant',t=copy(locale);
const dailyText=dailyCopy(locale),rewardText=rewardCopy(locale);
document.documentElement.dir=locale==='ar'?'rtl':'ltr';
installBattleArt();
document.documentElement.lang=locale;
const blockParam=params.get('blocks'),localFixture=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&blockParam!==null;
function collectedBlocks(){if(localFixture)return /^\d{1,16}$/.test(blockParam)?Math.min(Number(blockParam),Number.MAX_SAFE_INTEGER):0;const n=window.WeightPlayCastle?.ownedBlocks?.();return Number.isSafeInteger(n)&&n>=0?n:0;}
const blocks=collectedBlocks();
if(localFixture){const info=dailyText.rewardInfo;dailyText.rewardInfo=rewardText.fixture();for(const key of ['intro','rules','planned','clearCopy'])t[key]=t[key].replace(info,dailyText.rewardInfo);t.reward=()=>dailyText.rewardInfo;}
const arena=$('arena'),modal=$('modal'),fx=$('effects'),ctx=fx.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const cameraLabels={
 'zh-Hant':['回彈弓','看惡魔','左右拖曳查看','惡魔現身 · 返回彈弓','追蹤飛行中','命中停頓','調整方向與力度','平順移鏡'],
 'zh-Hans':['回弹弓','看恶魔','左右拖动查看','恶魔现身 · 返回弹弓','追踪飞行中','命中停顿','调整方向与力度','平顺移镜'],
 en:['Slingshot','Boss','Drag to explore','Boss revealed · returning','Following block','Impact pause','Aim and power','Moving camera'],
 ja:['パチンコ','ボス','左右にドラッグ','ボスから発射台へ','飛行を追跡','着弾待機','角度と強さ','移動中'],
 ko:['새총','보스','좌우로 드래그','보스에서 새총으로','비행 추적','충돌 대기','방향과 힘','이동 중'],
 es:['Honda','Jefe','Arrastra para mirar','Volviendo a la honda','Siguiendo bloque','Pausa de impacto','Ángulo y fuerza','Moviendo cámara'],
 'pt-BR':['Estilingue','Chefe','Arraste para olhar','Voltando ao estilingue','Seguindo bloco','Pausa de impacto','Direção e força','Movendo câmera'],
 fr:['Fronde','Boss','Glissez pour regarder','Retour vers la fronde','Suivi du bloc','Pause après impact','Angle et force','Déplacement'],
 de:['Schleuder','Boss','Zum Erkunden ziehen','Zurück zur Schleuder','Block verfolgen','Trefferpause','Winkel und Kraft','Kamerafahrt'],
 it:['Fionda','Boss','Trascina per guardare','Ritorno alla fionda','Segui il blocco','Pausa impatto','Angolo e forza','Spostamento'],
 ru:['Рогатка','Босс','Тяните для обзора','Возврат к рогатке','Слежение за блоком','Пауза удара','Угол и сила','Камера движется'],
 hi:['गुलेल','बॉस','देखने के लिए खींचें','गुलेल की ओर वापसी','ब्लॉक का पीछा','टक्कर विराम','दिशा और ताकत','कैमरा चल रहा है'],
 ar:['المقلاع','الزعيم','اسحب للاستكشاف','العودة إلى المقلاع','تتبع المكعب','توقف الاصطدام','الاتجاه والقوة','تحريك الكاميرا']};
const cl=cameraLabels[locale]||cameraLabels.en,cameraCopy=Object.fromEntries(['sling','boss','idle','intro','follow','hold','aim','travel'].map((k,i)=>[k,cl[i]]));
const aimLabels={
 'zh-Hant':['預測：命中惡魔','預測：擊中暗黑護盾','預測：未命中'],
 'zh-Hans':['预测：命中恶魔','预测：击中暗黑护盾','预测：未命中'],
 en:['Predicted Boss hit','Predicted dark shield hit','Predicted miss'],
 ja:['予測：ボスに命中','予測：暗黒シールドに命中','予測：外れ'],
 ko:['예측: 보스 명중','예측: 암흑 방패 명중','예측: 빗나감'],
 es:['Previsión: jefe','Previsión: escudo oscuro','Previsión: fallo'],
 'pt-BR':['Previsão: chefe','Previsão: escudo sombrio','Previsão: erro'],
 fr:['Prévision : boss','Prévision : bouclier sombre','Prévision : raté'],
 de:['Prognose: Bosstreffer','Prognose: dunkler Schild','Prognose: Fehlschuss'],
 it:['Previsione: boss','Previsione: scudo oscuro','Previsione: mancato'],
 ru:['Прогноз: босс','Прогноз: тёмный щит','Прогноз: промах'],
 hi:['अनुमान: बॉस पर वार','अनुमान: अंधेरे ढाल पर वार','अनुमान: निशाना चूका'],
 ar:['متوقع: إصابة الزعيم','متوقع: إصابة الدرع المظلم','متوقع: إخفاق']
}[locale]||['Predicted Boss hit','Predicted dark shield hit','Predicted miss'];
$('cameraSling').querySelector('span').textContent=cl[0];$('cameraBoss').querySelector('span').textContent=cl[1];rig.reduce(reduced.matches);
function navigateCamera(target){if(!started||rig.locked||pull||shot||busy||modal.open)return;cancelPull(false);rig.go(target);render(0);}
$('cameraSling').onclick=()=>navigateCamera(ANCHOR.x);$('cameraBoss').onclick=()=>navigateCamera(BOSS.x);

function readView(){try{return readSave()}catch{return null}}
let state=readView(),started=false,disposed=false,active=true,onscreen=true,modalKind='',primaryAction=null,secondaryAction=null;
let pull=null,aimPreview=null,pointer=null,shot=null,power=5,busy=false,time=0,frame=0,last=0,acc=0,recoil=0,hitTime=-100,defeatTime=-100,spawnTime=0,feedbackUntil=0,keyboard=false,keyboardAngle=32;
let width=390,height=661,viewScale=1,landscape=false,offsetX=0,offsetY=0,particlePool=[],floaters=[],lastOutcome=null;
let renderer,scene,camera,root,boss,bossMap,ammoMesh,sling,slingArt,backBand,frontBand,rails,starfield,assetsLoaded=false;
let shieldMap;
let shieldBursts=[];
let renderMode='loading',battleImages=null,loadDiagnostic=null;
function diagnostic(phase,error){loadDiagnostic={phase,code:String(error?.message||error).slice(0,180)};console.warn('Demon Assault scene recovery',loadDiagnostic);}
function canvasFallback(error){diagnostic('webgl',error);cancelAnimationFrame(frame);frame=0;renderer?.dispose();const old=$('world'),canvas=old.cloneNode(false);old.replaceWith(canvas);renderer=new CanvasBattleRenderer(canvas,battleImages);renderMode='canvas2d';}
let metrics={frames:0,maxFrameMs:0,bounces:0,settlements:0};
const resources={geometry:new Set(),material:new Set(),textures:new Set()},minionMeshes=new Map();
function text(id,v){$(id).textContent=v;}const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function note(v,seconds=1.6){text('feedback',v);$('feedback').classList.add('show');feedbackUntil=time+seconds;}
function toScreen(x,y){return{x:offsetX+x*viewScale,y:offsetY-y*viewScale};}
function toWorld(x,y){const r=arena.getBoundingClientRect();return{x:(x-r.left-offsetX)/viewScale,y:(offsetY-(y-r.top))/viewScale};}
const diamondSrc='/assets/weightplay-diamond.svg';
function diamondText(id,label){const e=$(id),img=document.createElement('img');img.src=diamondSrc;img.alt='';img.className='diamond-image';e.replaceChildren(img,document.createTextNode(label.replaceAll('◇','').trim()));}
function mat(opts){const m=new THREE.MeshStandardMaterial(opts);resources.material.add(m);return m;}
function box(w,h,d,m,x,y,z=0,parent=root){const g=new THREE.BoxGeometry(w,h,d);resources.geometry.add(g);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o;}
function basic(opts){const m=new THREE.MeshBasicMaterial(opts);resources.material.add(m);return m;}
function band(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(6),3));resources.geometry.add(g);const m=new THREE.LineBasicMaterial({color:0xc69a54,linewidth:3});resources.material.add(m);const o=new THREE.Line(g,m);root.add(o);return o;}
function setBand(o,a,b){const p=o.geometry.attributes.position;p.setXYZ(0,a.x,a.y,24);p.setXYZ(1,b.x,b.y,24);p.needsUpdate=true;}

function setup(){
 renderer=new THREE.WebGLRenderer({canvas:$('world'),alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;
 scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-200,200,335,-335,1,2000);camera.position.z=900;root=new THREE.Group();scene.add(root);
 scene.add(new THREE.HemisphereLight(0xffe4bd,0x35275e,2.6));const key=new THREE.DirectionalLight(0xffcf79,4);key.position.set(-140,500,400);scene.add(key);const rim=new THREE.PointLight(0x6ea6ff,60000,1200);rim.position.set(180,280,180);scene.add(rim);
 const basalt=mat({color:0x30263f,metalness:.55,roughness:.46}),gold=mat({color:0xc38c48,metalness:.8,roughness:.26}),teal=mat({color:0x168f93,emissive:0x167e88,emissiveIntensity:.6,metalness:.4,roughness:.27}),wood=mat({color:0x623e30,roughness:.65,metalness:.25});
 sling=new THREE.Group();sling.position.set(ANCHOR.x,48,0);root.add(sling);box(42,13,34,basalt,0,56,0,sling);box(29,9,29,gold,0,65,2,sling);box(15,44,19,wood,0,85,4,sling);box(19,8,23,gold,0,76,7,sling);box(8,18,5,teal,0,87,17,sling);
 for(const side of [-1,1]){const a=box(13,47,16,wood,side*15,108,3,sling);a.rotation.z=-side*.48;const trim=box(16,9,21,gold,side*26,126,4,sling);trim.rotation.z=-side*.15;box(12,4,24,teal,side*27,131,4,sling);box(5,26,21,gold,side*9,96,-2,sling);}
 backBand=band();frontBand=band();
 const gem=mat({color:0x79ecf3,emissive:0x176f81,emissiveIntensity:.65,metalness:.35,roughness:.19});ammoMesh=new THREE.Group();box(17,17,17,gem,0,0,0,ammoMesh);for(const side of [-1,1]){box(20,3,20,gold,0,side*8.5,0,ammoMesh);box(3,17,20,gold,side*8.5,0,0,ammoMesh);}box(7,7,1,basic({color:0xe7ffff}),0,0,11,ammoMesh);root.add(ammoMesh);ammoMesh.rotation.set(.3,.4,.12);
 rails=new THREE.Group();root.add(rails);
 box(WORLD.width,10,24,basalt,WORLD.width/2,WORLD.ground-5,-12,rails);
 box(3,112,8,teal,WORLD.width-17,WORLD.ground+56,-10,rails);
 for(let i=0;i<37;i++)box(34,3,10,gold,i*44,WORLD.ground-2,-7,rails);
 const pgeo=new THREE.BoxGeometry(1,1,1);resources.geometry.add(pgeo);const pm=mat({color:0xf1a35d,emissive:0xb54618,emissiveIntensity:.3,roughness:.55});for(let i=0;i<60;i++){const m=new THREE.Mesh(pgeo,pm);m.visible=false;root.add(m);particlePool.push({mesh:m,life:0,max:1,vx:0,vy:0,vz:0});}
 const positions=new Float32Array(60*3);for(let i=0;i<60;i++){positions[i*3]=(i*137)%WORLD.width;positions[i*3+1]=120+(i*73)%430;positions[i*3+2]=-30;}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(positions,3));resources.geometry.add(sg);const sm=new THREE.PointsMaterial({size:1.6,color:0xeab267,transparent:true,opacity:.5});resources.material.add(sm);starfield=new THREE.Points(sg,sm);root.add(starfield);
}
let dailySyncKey='';
function syncDaily(){const now=Date.now(),key=Math.floor(now/1000)+':'+state?.revision+':'+state?.run?.id;if(key===dailySyncKey)return;dailySyncKey=key;const d=dailyStatus(state,now);text('previewTag',dailyText.daily);text('dailyState',dailyText[d.state]);const seconds=Math.max(0,Math.ceil((d.nextAt-now)/1000)),countdown=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');text('dailyNext',d.afterCurrentRun?dailyText.afterRun:dailyText.nextAt+' '+countdown);$('dailyStatusLine').title=dailyText.rule+' '+dailyText.local;}
function syncCamera(){syncDaily();
 offsetX=width/2-rig.x*viewScale;offsetY=height*.84+WORLD.ground*viewScale+rig.vertical*viewScale;
 if(root)root.position.set(-rig.x,(height/2-offsetY)/viewScale,0);
 arena.style.setProperty('--world-width',WORLD.width*viewScale+'px');arena.style.setProperty('--world-left',offsetX+'px');
 const label=toScreen(BOSS.x,398);$('bossLabel').style.left=label.x+'px';$('bossLabel').style.top=Math.max(7,label.y)+'px';$('bossLabel').hidden=label.x<-75||label.x>width+75;
 const locked=rig.locked||!!pull||busy||!!shot||!started;
 for(const id of ['cameraSling','cameraBoss'])$(id).disabled=locked;
 $('cameraSling').setAttribute('aria-current',String(Math.abs(rig.x-rig.clamp(ANCHOR.x))<2));$('cameraBoss').setAttribute('aria-current',String(Math.abs(rig.x-rig.clamp(BOSS.x))<2));
 $('aimPad').setAttribute('aria-disabled',String(locked));
 const labelKey=rig.mode==='intro'?'intro':rig.mode==='follow'?'follow':rig.mode==='hold'?'hold':rig.mode==='aim'?'aim':rig.mode==='travel'?'travel':'idle';
 const status=cameraCopy[labelKey];if($('cameraStatus').textContent!==status)text('cameraStatus',status);
 $('cameraWindow').style.width=rig.span/WORLD.width*100+'%';$('cameraWindow').style.left=(rig.x-rig.span/2)/WORLD.width*100+'%';
}
function resize(){cancelPull(false);const r=arena.getBoundingClientRect();width=r.width;height=r.height;landscape=width>height;viewScale=height*.75/330;rig.resize(width/viewScale);offsetY=height*.84+WORLD.ground*viewScale;renderer.setSize(width,height,false);if(renderMode==='webgl'){camera.left=-width/2/viewScale;camera.right=width/2/viewScale;camera.top=height/2/viewScale;camera.bottom=-height/2/viewScale;camera.updateProjectionMatrix();root.rotation.z=0;}const d=Math.min(devicePixelRatio||1,1.6);fx.width=Math.round(width*d);fx.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);syncVisuals();render(0);}
function syncUI(){syncDaily();if(!state)return;const r=state.run,s=STAGES[r.stage];text('stageLabel',`${t.stage} ${String(r.stage+1).padStart(2,'0')}`);text('damageValue',`${s.hp-r.hp} / ${s.hp}`);const rewards=rewardStatus(state,window.WeightPlayWallet);diamondText('rewardValue',rewardText.stage(s.reward)+' · '+rewardText.balance(rewards.balance??'—'));$('rewardValue').title=dailyText.rewardInfo;text('hpValue',`${r.hp} / ${s.hp} HP`);$('hpFill').style.width=`${r.hp/s.hp*100}%`;$('progressFill').style.width=`${(1-r.hp/s.hp)*100}%`;text('ammoValue',r.ammo);text('ammoCap',` / ${r.cap}`);power=r.ammo?Math.min(Math.max(1,power),r.ammo):0;const locked=busy||!!r.pending||r.status!=='playing'||!dailyStatus(state).canFire;text('costHint',power?t.cost(power):t.empty);document.querySelectorAll('[data-power]').forEach(b=>{b.setAttribute('aria-pressed',String(Number(b.dataset.power)===power));b.disabled=locked||r.ammo<Number(b.dataset.power);});const custom=$('customPower');custom.max=r.ammo;custom.value=power;custom.disabled=locked||!r.ammo;custom.setAttribute('aria-invalid','false');custom.closest('label').classList.toggle('selected',power>0&&![1,5,10].includes(power));}
function syncVisuals(){if(renderMode!=='webgl'||!assetsLoaded||!state)return;for(const m of state.run.defenders){let o=minionMeshes.get(m.id);if(!o){o=new THREE.Mesh(new THREE.PlaneGeometry(m.r*2,m.r*2),basic({map:shieldMap,transparent:true,alphaTest:.1,depthWrite:false,toneMapped:false}));resources.geometry.add(o.geometry);root.add(o);minionMeshes.set(m.id,o);}o.position.set(m.x,m.y,8);o.rotation.z=0;o.visible=m.alive;}for(const [id,o]of minionMeshes)if(!state.run.defenders.some(m=>m.id===id))o.visible=false;}
function apply(d){state=d;syncUI();syncVisuals();}
// Preserve the translated rule and reward text as independent, readable
// paragraphs. The short first action stays above the optional details.
function presentCopy(kind,body){
 modal.dataset.kind=kind;
 const copy=$('modalCopy');
 if(kind!=='intro'&&kind!=='help'){copy.textContent=body;return;}
 const lines=body.split('\n');
 const paragraphs=lines.map(line=>{
  const row=document.createElement('span');
  row.textContent=line;
  if(line===dailyText.rewardInfo)row.className='reward-line';
  return row;
 });
 if(kind==='intro'&&lines[1]===dailyText.rule){
  const detail=document.createElement('details'),summary=document.createElement('summary');
  summary.textContent=t.help;
  detail.append(summary,paragraphs[1]);
  paragraphs[1]=detail;
 }
 copy.replaceChildren(...paragraphs);
}
function openModal(kind,title,body,label,fn,secondaryLabel=null,secondaryFn=null,stats=''){cancelPull(false);modalKind=kind;primaryAction=fn;secondaryAction=secondaryFn;text('modalTitle',title);presentCopy(kind,body);kind==='result'&&state?.run.status==='cleared'?diamondText('modalStats',stats):text('modalStats',stats);text('primary',label);text('secondary',secondaryLabel||'');$('secondary').hidden=!secondaryLabel;$('liveGame').inert=true;if(!modal.open)modal.showModal();modal.scrollTop=0;$('primary').focus({preventScroll:true});}
function closeModal(){modal.close();wake();$('liveGame').inert=false;modalKind='';last=0;arena.focus({preventScroll:true});}
$('primary').onclick=()=>primaryAction?.();$('secondary').onclick=()=>secondaryAction?.();modal.addEventListener('cancel',e=>{e.preventDefault();if(['help','leave','restart'].includes(modalKind))closeModal();});
function showIntroduction(){openModal('intro',t.introTitle,t.intro,state?t.resume:t.start,startRun,t.back,leave,dailyText.local);}
async function startRun(){try{const result=await openSession(collectedBlocks(),{rewardable:!localFixture});apply(result.state);await flushRewards();started=true;closeModal();spawnTime=time;rig.intro();recoverPending();checkEnd();}catch(error){text('modalStats',error.message==='CLOCK_ROLLBACK'?dailyText.clock:error.message==='ACTIVITY_CLOSED'?dailyText.closed:t.error);}}
function recoverPending(){if(state?.run.pending&&!shot){shot=makeShot(state.run.pending.point,state.run.pending.power,state.run.pending.id);rig.follow();$('hint').classList.add('hide');}}
let rewardPayment=null;
async function flushRewards(){
 if(rewardPayment)return rewardPayment;
 rewardPayment=payRewards(readView(),window.WeightPlayWallet);
 try{return await rewardPayment;}finally{rewardPayment=null;syncUI();}
}
function rewardSummary(){const r=rewardStatus(state,window.WeightPlayWallet);return r.pending?rewardText.pending():rewardText.paid(r.paid)+' · '+rewardText.balance(r.balance??'—');}
async function retryRewards(){text('primary',rewardText.paying());$('primary').disabled=true;try{await flushRewards();}finally{$('primary').disabled=false;checkEnd();}}
function checkEnd(){
 if(!started||!state||shot||busy||rig.locked)return;
 if(!state.dayKey&&!state.run.cap){openModal('empty',t.empty,dailyText.local,t.back,leave);return;}
 const rewards=rewardStatus(state,window.WeightPlayWallet);
 if(finished(state)){const next=dailyStatus(state).canStart;openModal('result',dailyText.done,dailyText.completed,rewards.pending?rewardText.claim():next?t.start:t.back,rewards.pending?retryRewards:next?startRun:leave,rewards.pending?t.back:null,rewards.pending?leave:null,rewardSummary());return;}
 if(state.run.status==='cleared')openModal('result',t.clear,t.nextCopy,rewards.pending?rewardText.claim():t.next,rewards.pending?retryRewards:advance,t.back,leave,rewardSummary());
}
async function advance(){const stage=state.run.stage;try{const r=await transaction(d=>d?.run.status==='cleared'&&d.run.stage===stage?nextStage(d):null);apply(r.state);closeModal();spawnTime=time;defeatTime=-100;rig.intro();checkEnd();}catch{note(t.error);}}
async function restart(){if(!state?.dayKey){leave();return;}try{const result=await transaction(d=>{if(!d||d.run.pending||d.run.status!=='playing')return null;d.run.ammo=0;d.run.status='empty';return d;});apply(result.state);shot=null;closeModal();rig.reset();checkEnd();}catch{note(t.error);}}
function leave(){const map={'zh-Hant':'zh-tw','zh-Hans':'zh-cn','pt-BR':'pt-br'};const route=map[locale]||locale;location.href=`/${route}/#demon-assault`;}
$('back').onclick=()=>started?openModal('leave',t.leave,t.leaveCopy,t.continue,closeModal,t.back,leave):leave();
$('help').onclick=()=>openModal('help',t.help,t.rules,t.continue,closeModal,t.restart,()=>openModal('restart',t.confirmRestart,t.restartCopy,t.restart,restart,t.continue,closeModal));
$('cancel').onclick=()=>cancelPull(true);
for(const b of document.querySelectorAll('[data-power]'))b.onclick=()=>{if(shot||busy)return;power=Number(b.dataset.power);syncUI();if(pull)updatePull(pull);else render(0);};
const customNames={'zh-Hant':'自訂倍率','zh-Hans':'自定倍率',en:'Custom multiplier',ja:'倍率',ko:'배율',es:'Multiplicador','pt-BR':'Multiplicador',fr:'Multiplicateur',de:'Multiplikator',it:'Moltiplicatore',ru:'Множитель',hi:'गुणक',ar:'المضاعف'};
$('customPower').setAttribute('aria-label',customNames[locale]||customNames.en);$('customPowerLabel').textContent=({'zh-Hant':'自訂','zh-Hans':'自定',ja:'倍率',ko:'배율',ar:'اختيار'}[locale]||'Custom');
$('customPower').addEventListener('input',()=>{const n=Number($('customPower').value),valid=Number.isSafeInteger(n)&&n>0&&n<=state.run.ammo&&!!$('customPower').value;$('customPower').setAttribute('aria-invalid',String(!valid));if(!valid){note(`${customNames[locale]||customNames.en}: 1–${state.run.ammo}`);return;}power=n;syncUI();if(pull)updatePull(pull);else render(0);});
$('customPower').addEventListener('change',()=>{const n=Number($('customPower').value);power=state.run.ammo?Math.min(state.run.ammo,Math.max(1,Number.isSafeInteger(n)?n:1)):0;syncUI();if(pull)updatePull(pull);else render(0);});
function canPull(){return Number.isSafeInteger(power)&&power>0&&power<=state?.run.ammo&&$('customPower').validity.valid&&!!$('customPower').value&&assetsLoaded&&started&&state?.run.status==='playing'&&!state.run.pending&&!shot&&!pull&&!busy&&!modal.open&&active&&onscreen&&!rig.locked&&dailyStatus(state).canFire;}
function cancelPull(announce){const oldPan=panPointer;panPointer=null;if(oldPan!==null&&arena.hasPointerCapture(oldPan))arena.releasePointerCapture(oldPan);rig.cancelAim();padReset();if(pointer!==null&&arena.hasPointerCapture(pointer))arena.releasePointerCapture(pointer);pointer=null;pull=null;aimPreview=null;keyboard=false;$('power').classList.remove('show');$('cancel').disabled=true;if(announce)note(t.cancelled);}
function updatePull(p){pull=pullPoint(p);const n=Math.hypot(pull.x-ANCHOR.x,pull.y-ANCHOR.y)/MAX_PULL,angle=Math.round(Math.atan2(ANCHOR.y-pull.y,ANCHOR.x-pull.x)*180/Math.PI),path=trace(pull,power,state.run.defenders),outcome=path.events.find(e=>e.kind!=='bounce')?.kind||'miss';aimPreview={angle,powerPercent:Math.round(n*100),outcome,path};text('powerValue',`${aimPreview.powerPercent}% · ${angle}°`);text('aimPrediction',aimLabels[outcome==='boss'?0:outcome==='minion'?1:2]);$('aimPrediction').dataset.outcome=outcome;$('powerFill').style.width=`${n*100}%`;render(0);}
arena.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||pointer!==null||panPointer!==null||e.button>0||!canPull())return;
 const p=toWorld(e.clientX,e.clientY);e.preventDefault();arena.focus({preventScroll:true});
 if(Math.hypot(p.x-ANCHOR.x,p.y-ANCHOR.y)>Math.max(30,26/viewScale)){panPointer=e.pointerId;panX=e.clientX;rig.pan(0);arena.setPointerCapture(panPointer);return;}
 pointer=e.pointerId;rig.aim();arena.setPointerCapture(pointer);pull={...ANCHOR};$('hint').classList.add('hide');$('power').classList.add('show');$('cancel').disabled=false;
});
arena.addEventListener('pointermove',e=>{if(e.pointerId===panPointer){e.preventDefault();rig.pan((panX-e.clientX)/viewScale);panX=e.clientX;render(0);return;}if(e.pointerId!==pointer)return;e.preventDefault();updatePull(toWorld(e.clientX,e.clientY));});
arena.addEventListener('pointerup',e=>{if(e.pointerId===panPointer){const old=panPointer;panPointer=null;rig.endPan();if(arena.hasPointerCapture(old))arena.releasePointerCapture(old);return;}if(e.pointerId!==pointer)return;e.preventDefault();const r=arena.getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom,p=pull&&{...pull};cancelPull(false);if(inside&&p)fire(p);else note(t.cancelled);});
arena.addEventListener('pointercancel',()=>cancelPull(false));arena.addEventListener('lostpointercapture',()=>{if(pointer!==null||panPointer!==null)cancelPull(false);});
arena.addEventListener('keydown',e=>{if(e.key==='Escape'){cancelPull(true);return;}if(!canPull()&&!keyboard)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();keyboardAngle=clamp(keyboardAngle+(e.key==='ArrowLeft'?5:-5),-15,70);if(keyboard)updatePull({x:ANCHOR.x-Math.cos(keyboardAngle*Math.PI/180)*72,y:ANCHOR.y-Math.sin(keyboardAngle*Math.PI/180)*72});}if(e.code==='Space'&&!e.repeat){e.preventDefault();rig.aim();keyboard=true;$('power').classList.add('show');$('hint').classList.add('hide');$('cancel').disabled=false;updatePull({x:ANCHOR.x-Math.cos(keyboardAngle*Math.PI/180)*72,y:ANCHOR.y-Math.sin(keyboardAngle*Math.PI/180)*72});}});
arena.addEventListener('keyup',e=>{if(e.code==='Space'&&keyboard){e.preventDefault();const p={...pull};cancelPull(false);fire(p);}});
const pad=$('aimPad'),padBlock=$('padBlock');let padPointer=null;
const padBands=document.createElementNS('http://www.w3.org/2000/svg','svg');padBands.classList.add('pad-bands');padBands.setAttribute('aria-hidden','true');pad.insertBefore(padBands,padBlock);
const padLines=Array.from({length:4},(_,i)=>{const line=document.createElementNS(padBands.namespaceURI,'line');line.setAttribute('stroke',i%2?'#e2ba79':'#392a29');line.setAttribute('stroke-width',i%2?'3':'7');line.setAttribute('stroke-linecap','round');padBands.append(line);return line;});
function drawPad(){const w=pad.clientWidth,h=pad.clientHeight;if(!w||!h)return;const a={x:w*.69,y:h*.43},p=pull||ANCHOR;padBands.setAttribute('viewBox',`0 0 ${w} ${h}`);padLines.forEach((line,i)=>{line.setAttribute('x1',a.x+(i<2?-23:23));line.setAttribute('y1',a.y-13);line.setAttribute('x2',a.x+p.x-ANCHOR.x);line.setAttribute('y2',a.y+ANCHOR.y-p.y);});}
function padReset(){const old=padPointer;padPointer=null;if(old!==null&&pad.hasPointerCapture(old))pad.releasePointerCapture(old);padBlock.style.transform='translate(0,0)';pad.classList.remove('dragging');}
pad.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button>0||!canPull()||pointer!==null||padPointer!==null)return;const r=pad.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-r.width*.69,y-r.height*.43)>38)return;e.preventDefault();rig.aim();padPointer=e.pointerId;pad.setPointerCapture(padPointer);pad.classList.add('dragging');pull={...ANCHOR};$('hint').classList.add('hide');$('power').classList.add('show');$('cancel').disabled=false;});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==padPointer)return;e.preventDefault();const r=pad.getBoundingClientRect(),dx=(e.clientX-r.left-r.width*.69),dy=(e.clientY-r.top-r.height*.43);updatePull({x:ANCHOR.x+dx,y:ANCHOR.y-dy});padBlock.style.transform=`translate(${pull.x-ANCHOR.x}px,${ANCHOR.y-pull.y}px)`;});
pad.addEventListener('pointerup',e=>{if(e.pointerId!==padPointer)return;const r=pad.getBoundingClientRect(),inside=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom,p=pull&&{...pull};padReset();cancelPull(false);if(inside&&p)fire(p);});
pad.addEventListener('pointercancel',()=>{padReset();cancelPull(true);});pad.addEventListener('lostpointercapture',()=>{if(padPointer!==null){padReset();cancelPull(false);}});
arena.addEventListener('blur',()=>cancelPull(false));
async function fire(point){if(!canPull())return;if(Math.hypot(point.x-ANCHOR.x,point.y-ANCHOR.y)<12){note(t.short);return;}const revision=state.revision,runId=state.run.id,id=crypto.randomUUID(),chosen=power;busy=true;syncUI();try{const result=await transaction(d=>launchShot(d,{revision,runId,id,point,power:chosen}));apply(result.state);if(result.state?.run.pending?.id===id){shot=makeShot(point,chosen,id);rig.follow();recoil=.42;$('hint').classList.add('hide');}else{note(t.sync);recoverPending();}}catch(error){note(error.message==='CLOCK_ROLLBACK'?dailyText.clock:error.message==='ACTIVITY_CLOSED'?dailyText.closed:t.error);}finally{busy=false;syncUI();}}
function burst(x,y,n=16){if(reduced.matches)return;for(let i=0;i<n;i++){const p=particlePool.find(p=>p.life<=0);if(!p)break;const a=(i/n)*Math.PI*2;p.life=p.max=.45+(i%5)*.07;p.mesh.visible=true;p.mesh.position.set(x,y,20);p.mesh.scale.setScalar(3+i%4);p.vx=Math.cos(a)*(45+i%3*34);p.vy=Math.sin(a)*95+50;p.vz=(i%5)*8;}}
async function impact(event,s){lastOutcome=event;const id=s.id;shot=null;rig.finish();busy=true;const previousHP=state.run.hp;try{const result=await transaction(d=>settle(d,id,event));apply(result.state);if(result.changed){metrics.settlements++;await flushRewards();if(event.kind==='boss'){const damage=previousHP-state.run.hp;
 if(!reduced.matches&&damage>0)$('damageValue').animate(
  [{color:'#fff'},{color:'#ffdb7c',transform:'scale(1.24)'},{color:'#fff'}],{duration:300,easing:'ease-out'});
 hitTime=time;floaters.push({x:event.x,y:event.y,label:t.hit(damage),born:time,color:'#fff0b6'});burst(event.x,event.y,damage>=10?30:18);note(t.hit(damage));if(state.run.hp===0){defeatTime=time;burst(BOSS.x,BOSS.y,48);note(t.clear,2);}}else if(event.kind==='minion'){if(!reduced.matches)shieldBursts.push({x:event.x,y:event.y,born:time});floaters.push({x:event.x,y:event.y,label:'✦',born:time,color:'#cf9bff'});note(t.minion);}else note(t.miss);}else note(t.sync);}catch{note(t.error);apply(readView());}finally{busy=false;syncUI();if(!state?.run.pending){if(state?.run.status==='playing')checkEnd();}else recoverPending();}}
function update(dt){rig.update(dt,shot);time+=dt;recoil=Math.max(0,recoil-dt);if(shot&&!busy){acc+=dt;let budget=14;while(acc>=STEP&&budget--){acc-=STEP;const e=tickShot(shot,state.run.defenders);if(shot.trail.length>22)shot.trail.shift();if(metrics.frames%2===0)shot.trail.push({x:shot.x,y:shot.y});if(e?.kind==='bounce'){metrics.bounces++;burst(e.x,e.y,8);note(t.bounce,.6);}else if(e){impact(e,shot);break;}}}else acc=0;
 for(const p of particlePool){if(p.life<=0)continue;p.life-=dt;p.mesh.visible=p.life>0;p.vy-=260*dt;p.mesh.position.x+=p.vx*dt;p.mesh.position.y+=p.vy*dt;p.mesh.position.z+=p.vz*dt;p.mesh.rotation.x+=dt*6;p.mesh.rotation.y+=dt*5;p.mesh.scale.multiplyScalar(1-dt*.8);}
 shieldBursts=shieldBursts.filter(f=>time-f.born<.4);floaters=floaters.filter(f=>time-f.born<.9);if(time>feedbackUntil)$('feedback').classList.remove('show');if(!modal.open&&!shot&&!busy&&state?.run.status!=='playing'&&time-defeatTime>.8)checkEnd();
}
function drawEffects(){drawPad();ctx.clearRect(0,0,width,height);const line=(a,b,color,width=3)=>{const p=toScreen(a.x,a.y),q=toScreen(b.x,b.y);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();};
 const pouch=pull||{x:ANCHOR.x,y:ANCHOR.y+(recoil&&!reduced.matches?Math.sin(recoil*60)*recoil*15:0)};if(state?.run.status==='playing'){line({x:ANCHOR.x-22,y:ANCHOR.y+15},pouch,'#3b211f',7*viewScale);line({x:ANCHOR.x-22,y:ANCHOR.y+15},pouch,'#d3a568',3*viewScale);line({x:ANCHOR.x+22,y:ANCHOR.y+15},pouch,'#50302a',7*viewScale);line({x:ANCHOR.x+22,y:ANCHOR.y+15},pouch,'#e4b977',3*viewScale);}
 if(pull){const path=aimPreview?.path||trace(pull,power,state.run.defenders);ctx.beginPath();path.points.forEach((q,i)=>{const p=toScreen(q.x,q.y);if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);});ctx.strokeStyle='#f4db96aa';ctx.lineWidth=1.2;ctx.setLineDash([3,7]);ctx.stroke();ctx.setLineDash([]);for(let i=0;i<path.points.length;i++){const p=toScreen(path.points[i].x,path.points[i].y);ctx.beginPath();ctx.arc(p.x,p.y,Math.max(2,2.8*viewScale),0,Math.PI*2);ctx.fillStyle=`rgba(255,240,197,${.9-i/path.points.length*.45})`;ctx.fill();}const end=path.events.find(e=>e.kind!=='bounce');if(end){const p=toScreen(end.x,end.y);ctx.strokeStyle=end.kind==='boss'?'#ffce7f':'#9fe8f1';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,11*viewScale,0,Math.PI*2);ctx.stroke();}}
 if(shot&&!reduced.matches){const a=shot.trail;for(let i=1;i<a.length;i++)line(a[i-1],a[i],`rgba(138,233,255,${i/a.length*.6})`,i/a.length*6*viewScale);}
 for(const f of floaters){const age=time-f.born,p=toScreen(f.x,f.y+(reduced.matches?0:age*35));ctx.globalAlpha=clamp(1-age/.9,0,1);ctx.font=`800 ${Math.max(14,22*viewScale)}px system-ui`;ctx.textAlign='center';ctx.fillStyle=f.color;ctx.shadowColor='#1b0d20';ctx.shadowBlur=5;ctx.fillText(f.label,p.x,p.y);ctx.shadowBlur=0;ctx.globalAlpha=1;}
 if(!reduced.matches)for(const f of shieldBursts){const age=time-f.born;ctx.globalAlpha=1-age/.4;for(let i=0;i<8;i++){const a=i*Math.PI/4,p=toScreen(f.x+Math.cos(a)*70*age,f.y+Math.sin(a)*65*age-90*age*age);ctx.fillStyle=i%2?'#7e52a2':'#cba0ef';ctx.fillRect(p.x-2*viewScale,p.y-2*viewScale,4*viewScale,4*viewScale);}ctx.globalAlpha=1;}if(!started||modal.open)return;if(!shot&&!pull&&state?.run.status==='playing'){const p=toScreen(ANCHOR.x,ANCHOR.y);ctx.strokeStyle='#b7f5ec';ctx.lineWidth=1.2;ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(p.x,p.y,Math.max(23,26*viewScale),0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;}
}
function render(dt){if(!renderer||!assetsLoaded)return;syncCamera();if(renderMode==='canvas2d'){renderer.render({project:toScreen,scale:viewScale,run:state?.run,pull,shot,anchor:ANCHOR,boss:BOSS,time,spawnTime,hitTime,defeatTime,reduced:reduced.matches});drawEffects();return;}const r=state?.run;const hit=Math.max(0,1-(time-hitTime)/.28),defeated=r?.status==='cleared',age=time-defeatTime;boss.visible=!defeated||age<.75;boss.material.opacity=defeated?clamp(1-age/.75,0,1):clamp((time-spawnTime)/.35,0,1);const breath=reduced.matches?0:Math.sin(time*1.8)*.006;boss.scale.set(1+breath,1-breath,1);boss.rotation.z=0+(reduced.matches?0:hit*Math.sin(time*55)*.018);boss.position.set(BOSS.x,BOSS.y+(reduced.matches?0:hit*4),0);if(defeated&&!reduced.matches)boss.scale.multiplyScalar(1+age*.12);
 for(const m of minionMeshes.values())if(m.visible){const k=reduced.matches?1:clamp((time-spawnTime)/.45,0,1);m.scale.setScalar(k);}
 const p=shot||pull||ANCHOR;ammoMesh.visible=!!r&&r.status==='playing'&&(!busy||!!shot);ammoMesh.position.set(p.x,p.y,32);if(shot&&!reduced.matches){ammoMesh.rotation.x+=dt*5;ammoMesh.rotation.y+=dt*7;ammoMesh.rotation.z+=dt*3;}else ammoMesh.rotation.set(.24,.3,0+.12);sling.rotation.z=reduced.matches?0:Math.sin(recoil*40)*recoil*.025;starfield.visible=!reduced.matches;starfield.rotation.z=reduced.matches?0:Math.sin(time*.03)*.008;backBand.visible=false;frontBand.visible=false;try{renderer.render(scene,camera);}catch(error){canvasFallback(error);resize();return;}drawEffects();}
function loop(stamp){frame=0;if(disposed||!active||!onscreen||modal.open)return;const elapsed=last?Math.min((stamp-last)/1000,.05):0;last=stamp;metrics.frames++;metrics.maxFrameMs=Math.max(metrics.maxFrameMs,elapsed*1000);if(!modal.open&&started)update(elapsed);render(elapsed);frame=requestAnimationFrame(loop);}
function wake(){if(!frame&&!disposed&&active&&onscreen&&!modal.open){last=0;frame=requestAnimationFrame(loop);}}
document.addEventListener('visibilitychange',()=>{active=!document.hidden;cancelPull(false);if(!active){cancelAnimationFrame(frame);frame=0;last=0;}else wake();});window.addEventListener('blur',()=>cancelPull(false));
window.addEventListener('storage',e=>{if(e.key===window.WeightPlayWallet?.key){syncUI();if(modalKind==='result')checkEnd();return;}if(e.key!==SAVE_KEY)return;const d=readView();if(!d||d.revision===state?.revision)return;shot=null;rig.reset();apply(d);if(started){recoverPending();if(modalKind==='result'&&d.run.status==='playing')closeModal();note(t.sync);checkEnd();}});
const observer=new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;if(!onscreen){cancelAnimationFrame(frame);frame=0;cancelPull(false);}else wake();},{threshold:.01});observer.observe(arena);
const resizeObserver=new ResizeObserver(()=>assetsLoaded&&resize());resizeObserver.observe(arena);reduced.addEventListener('change',()=>{rig.reduce(reduced.matches);particlePool.forEach(p=>{p.life=0;p.mesh.visible=false;});render(0);});
$('world').addEventListener('webglcontextlost',e=>{e.preventDefault();cancelPull(false);try{canvasFallback(new Error('WEBGL_CONTEXT_LOST'));active=!document.hidden;resize();wake();}catch(error){showLoadFailure(error);}});
function dispose(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();for(const group of Object.values(resources))for(const r of group)r.dispose();renderer?.dispose();}
window.addEventListener('pagehide',e=>{cancelPull(false);if(!e.persisted)dispose();});window.addEventListener('pageshow',e=>{if(e.persisted){active=true;wake();}});
// Read-only diagnostics for proportional verification. No state setter or reward shortcut.
Object.defineProperty(window,'DemonAssaultPreview',{value:Object.freeze({snapshot:()=>({version:VERSION,daily:dailyStatus(state),revision:state?.revision,run:state?JSON.parse(JSON.stringify(state.run)):null,milestones:state?JSON.parse(JSON.stringify(state.milestones)):null,pulling:!!pull,aim:aimPreview?{angle:aimPreview.angle,powerPercent:aimPreview.powerPercent,outcome:aimPreview.outcome}:null,shot:shot?{id:shot.id,x:shot.x,y:shot.y,bounces:shot.bounces}:null,metrics:{...metrics},shieldRevision:SHIELD_REVISION,camera:rig.snapshot(),outcome:lastOutcome,reducedMotion:reduced.matches,active,onscreen,landscape,anchor:toScreen(ANCHOR.x,ANCHOR.y),viewScale,renderMode,renderRevision:RENDER_REVISION,assetDiagnostics:imageDiagnostics(),loadDiagnostic:loadDiagnostic?{...loadDiagnostic}:null,assetsReady:assetsLoaded,renderer:renderer?{calls:renderer.info.render.calls,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures}:null}),project:(x,y)=>toScreen(x,y)}),writable:false});
for(const [id,key]of Object.entries({previewTag:'preview',objective:'damage',bossName:'boss',ammoLabel:'ammo',hint:'hint',powerLabel:'power',loadText:'loading',loadRetry:'retry'}))text(id,t[key]);$('back').setAttribute('aria-label',t.back);$('help').setAttribute('aria-label',t.help);$('cancel').setAttribute('aria-label',t.cancel);$('loadRetry').onclick=()=>location.reload();
function showLoadFailure(error){diagnostic('assets-or-canvas',error);assetsLoaded=false;cancelAnimationFrame(frame);frame=0;text('loadText',t.loadFail);text('loadDetails',loadDiagnostic.code);$('loading').hidden=false;$('loadRetry').hidden=false;$('loadBack').hidden=false;}
$('loadBack').textContent=t.back;$('loadBack').onclick=leave;
try{
 battleImages=await loadBattleImages();
 try{
  let timer;try{THREE=await Promise.race([import('../../games/pawflow/vendor/three/three.module.min.js?wp-media=aa679c7aece0fd5a'),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('WEBGL_MODULE_TIMEOUT')),6000);})]);}finally{clearTimeout(timer);}
  setup();renderMode='webgl';const maps=[battleImages.boss,battleImages.sling].map(image=>{const tex=new THREE.Texture(image);tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;resources.textures.add(tex);return tex;});bossMap=maps[0];shieldMap=new THREE.CanvasTexture(makeShieldCanvas());shieldMap.colorSpace=THREE.SRGBColorSpace;resources.textures.add(shieldMap);const g=new THREE.PlaneGeometry(300,300,4,8);resources.geometry.add(g);boss=new THREE.Mesh(g,basic({map:bossMap,transparent:true,alphaTest:.02,depthWrite:false,toneMapped:false}));root.add(boss);sling.clear();const sg=new THREE.PlaneGeometry(80,120);resources.geometry.add(sg);slingArt=new THREE.Mesh(sg,basic({map:maps[1],transparent:true,alphaTest:.02,depthWrite:false,toneMapped:false}));slingArt.position.set(0,88,12);sling.add(slingArt);
 }catch(error){canvasFallback(error);}
 assetsLoaded=true;syncUI();resize();$('loading').hidden=true;showIntroduction();wake();
}catch(error){showLoadFailure(error);}

const titles={en:'Demon Assault','zh-Hant':'惡魔來襲','zh-Hans':'恶魔来袭',ja:'デーモン襲来',ko:'악마 습격',es:'Asalto demoníaco','pt-BR':'Invasão demoníaca',fr:'Assaut démoniaque',de:'Dämonenangriff',it:'Assalto demoniaco',ru:'Нашествие демонов',hi:'दानव आक्रमण',ar:'هجوم الشياطين'};
document.title=(titles[locale]||titles.en)+' · '+t.preview;$('loading').querySelector('h1').textContent=titles[locale]||titles.en;$('battle').setAttribute('aria-label',document.title);arena.setAttribute('aria-label',t.intro);document.querySelector('.progress-track').setAttribute('aria-label',t.damage);$('multipliers').setAttribute('aria-label',t.rules);$('previewTag').title=t.preview;$('modalCopy').dir=locale==='ar'?'rtl':'auto';$('modalStats').dir=locale==='ar'?'rtl':'auto';$('modalKicker').textContent=dailyText.daily;

const sideCopy={
'zh-Hant':['向左後拉，放手向右飛','側視戰場 · 角度與拉距決定彈道','在此拉弓','按住方塊向左下拉，再鬆手。上方戰場同步瞄準。','左側彈弓向右發射，重力向下。按住發光方塊往左後拉：拉距決定力度，方向決定彈道。手機也能使用下方放大拉弓區。地面與右端符文能反彈。第一階段没有屏障；之後的暗黑護盾一擊可破，空隙可穿過。'],
'zh-Hans':['向左后拉，松手向右飞','侧视战场 · 角度与拉距决定弹道','在此拉弓','按住方块向左下拉，再松手。上方战场同步瞄准。','左侧弹弓向右发射，重力向下。按住发光方块往左后拉，拉距决定力度，方向决定弹道。手机也可使用下方放大拉弓区。地面与右端符文能反弹。首轮没有屏障；之后的暗黑护盾一击可破，可穿过空隙。'],
en:['Pull left. Release to the right.','SIDE VIEW · YOUR ANGLE. YOUR POWER.','Pull here','Drag the block down and left. Watch the same arc above.','Launch from the left toward the demon on the right. Gravity pulls down. Drag the glowing block left: direction sets the arc and distance sets power. On phones, the larger pull pad controls the same shot. The ground and far rune rebound blocks. The first Boss has no dark shields; later one-hit dark shields leave open gaps.']};
Object.assign(sideCopy,{
ja:['左へ引いて、右へ放つ','横からの視点 · 角度と力で狙う','ここで引く','ブロックを左下へ引いて離す。上の軌道と連動します。','左のパチンコから右の魔王を狙います。重力は下向き。左へ引く長さと方向で軌道が変わります。スマホでは下の拡大操作部も使えます。地面と右端で跳ね返ります。最初は暗黒シールドなし。その後の暗黒シールドは一撃で壊れ、隙間も狙えます。'],
ko:['왼쪽으로 당겨 오른쪽으로 발사','측면 전장 · 각도와 힘으로 조준','여기서 당기기','블록을 왼쪽 아래로 당겼다 놓으세요. 위 궤적과 연결됩니다.','왼쪽 새총에서 오른쪽 악마를 겨냥하세요. 중력은 아래로 작용합니다. 당기는 방향과 거리가 궤적을 정합니다. 휴대폰에서는 아래 확대 조작부도 사용하세요. 땅과 오른쪽 끝에서 튕깁니다. 첫 보스는 암흑 방패가 없고 이후 암흑 방패는 한 번에 깨지며 틈이 있습니다.'],
es:['Tira a la izquierda. Suelta hacia la derecha.','VISTA LATERAL · ÁNGULO Y POTENCIA','Tira aquí','Arrastra abajo y a la izquierda. La trayectoria aparece arriba.','Dispara desde la izquierda hacia el demonio de la derecha. La gravedad tira hacia abajo. Dirección y distancia del arrastre definen el vuelo. En móvil puedes usar el control ampliado inferior. El suelo y el extremo derecho hacen rebotar el bloque. El primer jefe no tiene escudos oscuros; luego aparecen escudos oscuros de un golpe con huecos.'],
'pt-BR':['Puxe à esquerda. Solte para a direita.','VISTA LATERAL · ÂNGULO E FORÇA','Puxe aqui','Arraste para baixo e à esquerda. Veja a trajetória acima.','Atire da esquerda no demônio à direita. A gravidade puxa para baixo. Direção e distância definem o voo. No celular, use também a área ampliada abaixo. O chão e a borda direita fazem o bloco ricochetear. O primeiro chefe não tem escudos sombrios; os seguintes têm escudos sombrios de um golpe e espaços abertos.'],
fr:['Tirez à gauche. Relâchez vers la droite.','VUE DE CÔTÉ · ANGLE ET PUISSANCE','Tirez ici','Tirez vers le bas et la gauche. La trajectoire apparaît au-dessus.','Visez le démon à droite depuis la fronde à gauche. La gravité agit vers le bas. La direction et la distance règlent le tir. Sur mobile, utilisez aussi la zone agrandie en bas. Le sol et le bord droit font rebondir le bloc. Le premier boss n’a pas de boucliers sombres ; ensuite les boucliers sombres se brisent en un coup et laissent des passages.'],
de:['Nach links ziehen. Nach rechts schießen.','SEITENANSICHT · WINKEL UND KRAFT','Hier ziehen','Nach links unten ziehen. Die Flugbahn erscheint oben.','Schieße von links auf den Dämon rechts. Die Schwerkraft wirkt nach unten. Richtung und Zugweite bestimmen den Flug. Am Handy hilft das vergrößerte Feld unten. Boden und rechter Rand lassen den Block abprallen. Der erste Boss hat keine dunklen Schilde. Spätere dunkle Schilde fallen nach einem Treffer und lassen Lücken.'],
it:['Tira a sinistra. Rilascia verso destra.','VISTA LATERALE · ANGOLO E FORZA','Tira qui','Trascina in basso a sinistra. La traiettoria appare sopra.','Mira dalla fionda a sinistra al demone a destra. La gravità agisce verso il basso. Direzione e distanza regolano il tiro. Sul telefono puoi usare il comando ingrandito sotto. Terreno e bordo destro fanno rimbalzare il blocco. Il primo boss non ha scudi oscuri; dopo compaiono scudi oscuri da un colpo con varchi.'],
ru:['Тяните влево. Отпускайте вправо.','ВИД СБОКУ · УГОЛ И СИЛА','Тяните здесь','Тяните блок влево и вниз. Траектория показана выше.','Стреляйте из рогатки слева в демона справа. Гравитация направлена вниз. Направление и длина натяжения задают полёт. На телефоне есть увеличенное поле снизу. Блок отскакивает от земли и правого края. Первый босс без защиты; затем тёмные щиты гибнут с одного удара, между ними есть проходы.'],
hi:['बाएँ खींचें, दाएँ छोड़ें','पार्श्व दृश्य · कोण और ताकत','यहाँ खींचें','ब्लॉक को नीचे और बाएँ खींचें। ऊपर वही उड़ान देखें।','बाएँ गुलेल से दाएँ दानव पर निशाना लगाएँ। गुरुत्व नीचे खींचता है। खिंचाव की दिशा और दूरी उड़ान तय करती है। फोन पर नीचे बड़ा नियंत्रण क्षेत्र भी है। ब्लॉक जमीन और दाएँ किनारे से उछलता है। पहले बॉस के अंधेरे ढाल नहीं हैं; बाद के अंधेरे ढाल एक वार में टूटते हैं और बीच में रास्ते हैं।'],
ar:['اسحب لليسار وأطلق لليمين','منظور جانبي · الزاوية والقوة','اسحب هنا','اسحب المكعب للأسفل واليسار. يظهر المسار نفسه بالأعلى.','صوّب من المقلاع على اليسار نحو الشيطان على اليمين. الجاذبية للأسفل. اتجاه السحب وطوله يحددان المسار. على الهاتف توجد منطقة تحكم مكبرة بالأسفل. يرتد المكعب عن الأرض والحافة اليمنى. الزعيم الأول بلا دروع مظلمة؛ لاحقاً تتحطم الدروع المظلمة بضربة وتبقى فجوات.']});
const sc=sideCopy[locale]||sideCopy.en;text('hint',sc[0]);text('sceneCaption',cl[2]);text('padTitle',sc[2]);text('padHint',sc[3]);t.intro=sc[4]+'\n'+dailyText.rule+'\n'+dailyText.rewardInfo;t.rules=t.intro+'\n'+dailyText.local;if(locale==='zh-Hant')t.introTitle='拉弓，越過裂隙';if(locale==='zh-Hans')t.introTitle='拉弓，越过裂隙';arena.setAttribute('aria-label',t.intro);$('multipliers').setAttribute('aria-label',t.rules);pad.setAttribute('aria-label',sc[3]);$('padHint').dir=locale==='ar'?'rtl':'auto';if(modalKind==='intro')showIntroduction();
