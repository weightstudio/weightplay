import {STAGES,EQUIPMENT} from './stages.mjs?v=6&wp-media=d5009dc2658fbb24';
import {readSave,persistSave,normalizeSave,createRun,move,tick,commitResult,buyLantern,recoverLantern,LANTERN_PRICE,SAVE_KEY} from './model.mjs?v=9&wp-media=373326a37e5ae05f';
import {COPY,LOCALES,LOCALE_NAMES,detectLocale} from './copy.mjs?v=6-search20-mechanic-summary&wp-media=e22c0d770b27848c';
import {RainScene} from './scene.mjs?v=19f6a0283787&wp-media=21c729a78c8d1afd';

const $=id=>document.getElementById(id),GAME='animal-rain-roost';
const lanternUncertainCopy={en:'Purchase could not be confirmed. Reload to check before trying again.', 'zh-Hant':'無法確認購買結果，請重新載入並確認後再試。', 'zh-Hans':'无法确认购买结果，请重新加载并确认后再试。',ja:'購入を確認できません。再読み込みして確認してください。',ko:'구매를 확인할 수 없어요. 새로고침하여 확인하세요.',es:'No se pudo confirmar la compra. Recarga y comprueba antes de volver a intentarlo.', 'pt-BR':'Não foi possível confirmar a compra. Recarregue e confira antes de tentar novamente.',fr:'Achat non confirmé. Rechargez et vérifiez avant de réessayer.',de:'Kauf konnte nicht bestätigt werden. Lade neu und prüfe ihn vor einem erneuten Versuch.',it:'Acquisto non confermato. Ricarica e controlla prima di riprovare.',ru:'Не удалось подтвердить покупку. Обновите страницу и проверьте её перед повтором.',hi:'खरीद की पुष्टि नहीं हुई। दोबारा प्रयास से पहले पेज पुनः खोलकर जाँचें।',ar:'تعذر تأكيد الشراء. أعد تحميل الصفحة وتحقق قبل المحاولة مجددًا.'};
const isolated=location.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('practice')==='1';
let practiceAPI;
let locale=detectLocale(),save=isolated?normalizeSave(null):readSave(localStorage),screen='main',tab='journey',selected=0,run=null,raf=0,last=0,settling=0;
const lanternRecovery=isolated?{save,blocked:false}:recoverLantern(localStorage,window.WeightPlayWallet,save);save=lanternRecovery.save;
let purchaseUncertain=lanternRecovery.blocked;
let scene,frame,rail,modal=null,previousFocus=null,settingsPaused=false,suspended=false,starting=false,buying=false,practice=false,everPractice=isolated,disposed=false;
let feedbackUntil=0,keyboard=new Set(),pointer=null,generation=0,saveFailed=false;

  const teachingStatus = $('landingCue');
  const teachingHost = document.createElement('div');
  teachingHost.className = 'wp-first-move';
  teachingHost.hidden = true;
  teachingStatus.after(teachingHost);
  const teachingCopy = () => window.WeightPlayFirstMoveCopy[locale] || window.WeightPlayFirstMoveCopy.en;
  let teachingDrop=null,teachingArmed=false;
  const canPersistTeaching=()=>!everPractice;
  const teaching = window.WeightPlayTutorial?.createActionGuide({
    gameId: 'animal-rain-roost', revision: 1, host: teachingHost, canPersist: canPersistTeaching,
    steps: [{id: 'catch', title: () => teachingCopy()[0], instruction: () => teachingCopy()[1], target: () => $('laneControls').querySelector(`[data-lane="${teachingDrop?.lane}"]`)}],
  });
  function refreshTeaching() {
    const active = Boolean(teaching?.active);
    teachingHost.hidden = !active;
    teachingStatus.hidden = active;
    teaching?.refresh();
  }
const measurement={screen:'main',roundKey:null,started:false,ended:false,outcome:'abandon',stageId:null,stageIdAuthoritative:true,rewardEligible:false,saveSucceeded:false};
const readMeasurement=()=>({...measurement,paused:document.hidden||!!modal||settingsPaused||suspended,node:document.body,activityMode:'input',idleSeconds:300});
/* WP-GAME-ANALYTICS-ADAPTER */
function notifyMeasurement(){if(isolated)return;try{window.WonderAnalytics?.game?.observeState(readMeasurement)}catch{/* Optional shared telemetry. */}}
window.addEventListener('weightplay:analytics-ready',notifyMeasurement);notifyMeasurement();
function storedStageCleared(index){if(isolated)return false;try{const raw=localStorage.getItem(SAVE_KEY);if(raw===null)return false;const value=JSON.parse(raw),star=value?.stars?.[index];if(!value||!Array.isArray(value.stars)||!Number.isInteger(star)||star<0||star>3)return null;return star>0;}catch{return null;}}
const PENDING_REWARD_PREFIX='weightplay-rain-roost-pending-reward-v1:';
let rewardsReady=false;
function preparePendingReward(stageId){
  const key=PENDING_REWARD_PREFIX+stageId,value=JSON.stringify({schema:1,stageId});
  try{localStorage.setItem(key,value);return localStorage.getItem(key)===value;}catch{return false;}
}
function flushPendingRewards(){
  if(!rewardsReady||everPractice)return;
  const castle=window.WeightPlayCastle;if(!castle?.read)return;
  for(let stageId=1;stageId<=30;stageId++)try{
    const key=PENDING_REWARD_PREFIX+stageId,marker=JSON.parse(localStorage.getItem(key));
    if(marker?.schema!==1||marker.stageId!==stageId||storedStageCleared(stageId-1)!==true)continue;
    const receipt=`${GAME}:stage-${stageId}`;
    if(!Object.hasOwn(castle.read()?.completions||{},receipt))window.dispatchEvent(new CustomEvent('weightplay:game-completed',{detail:{gameId:GAME,stageId,outcome:'win'}}));
    queueMicrotask(()=>{try{if(Object.hasOwn(castle.read()?.completions||{},receipt))localStorage.removeItem(key);}catch{/* Retry after a confirmed receipt. */}});
  }catch{/* Retain markers until storage and World are readable. */}
}
window.addEventListener('weightplay:castle-ready',flushPendingRewards);
const abort=new AbortController(),flights=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const listen=(node,type,fn,options={})=>node.addEventListener(type,fn,{...options,signal:abort.signal});
const t=key=>COPY[locale][key];
const audio=window.WeightPlayAudio.createScope();
const play=id=>audio.play(id);
const soundIds=['water.splash','reward.collect','impact.soft','feedback.error','game.start','game.checkpoint','result.win','result.lose','reward.unlock','shop.purchase'];
window.WeightPlayAudio.preload(soundIds);
const modalRoots=[$('resultView'),$('leaveView'),$('pauseView'),$('purchaseView')];
const activeRun=()=>screen==='battle'&&run&&!run.ended&&!modal&&!settingsPaused&&!suspended&&!document.hidden;
const cleared=()=>save.stars.filter(Boolean).length;
const totalStars=()=>save.stars.reduce((sum,n)=>sum+n,0);

function applyLocale(){
  refreshTeaching();
  document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-copy]').forEach(node=>{node.textContent=t(node.dataset.copy)});
  $('localeSelect').value=locale;
  const title=window.WEIGHTPLAY_GAME_TITLES?.[GAME]?.[locale]||window.WEIGHTPLAY_GAME_TITLES?.[GAME]?.en||'Rain Roost';
  document.querySelectorAll('[data-wp-game-title]').forEach(node=>{node.textContent=title});
  document.title=`${title} | WeightPlay`;
  $('rainCanvas').setAttribute('aria-label',`${title}. ${t('controlText')}`);
  $('helpButton').setAttribute('aria-label',t('help'));
  document.querySelectorAll('[data-wp-return]').forEach(node=>node.setAttribute('aria-label',t('back')));
  $('laneControls').setAttribute('aria-label',t('controls'));
  for(const button of $('laneControls').children)button.setAttribute('aria-label',`${t('lane')} ${Number(button.dataset.lane)+1}`);
  $('mainReturn').href=`/${({'zh-Hant':'zh-tw','zh-Hans':'zh-cn','pt-BR':'pt-br'})[locale]||locale}/`;
  renderProgress();renderGear();rail?.refresh(selected);if(run)renderHUD();
  frame?.activate(screen);
}
function renderProgress(){
  $('mainProgress').textContent=`${t('complete')} ${cleared()} / 30 · ${t('stars')} ${totalStars()} / 90`;
  $('stageProgress').textContent=`${cleared()} / 30 · ★ ${totalStars()}`;
}
function objective(stage,withProgress=false){
  const parts=[`${t('water')} ${withProgress?`${run.caught}/`:''}${stage.target}`];
  if(stage.gold)parts.push(`${t('gold')} ${withProgress?`${run.gold}/`:''}${stage.gold}`);
  if(stage.streak)parts.push(`${t('combo')} ${withProgress?`${run.bestCombo}/`:''}${stage.streak}`);
  if(stage.maxLeaves<99)parts.push(`${t('leaves')} ${withProgress?`${run.leaves}/`:'≤ '}${stage.maxLeaves}`);
  return parts.join(' · ');
}
const stageConfig={gameId:GAME,poster:'/assets/interface7-redrawn/animal-rain-roost.webp?wp-media=5d673dc61221e3aa',background:'/assets/interface7-redrawn/animal-rain-roost.webp?wp-media=5d673dc61221e3aa',count:30,stage(index){
  const s=STAGES[index],locked=!practice&&s.id>save.unlocked;
  return {id:s.id,kicker:`${t('stage')} ${s.id}`,title:t('chapters')[s.arc],subtitle:s.checkpoint?`${t('precision')} · ${t('goal')}`:s.gold?`${t('gold')} · ${t('wind')}`:s.arc? t('wind'):t('calm'),status:locked?t('locked'):save.stars[index]?'★'.repeat(save.stars[index]):t('ready'),summary:objective(s),details:[t('controlText'),t('goalText'),t('starText')],locked,cleared:save.stars[index]>0};
}};
function cancelEffects(){for(const item of flights){item.animation.cancel();item.node.remove()}flights.clear();audio.stop();feedbackUntil=0;}
function resetInputs(){keyboard.clear();if(pointer!==null){try{$('rainCanvas').releasePointerCapture(pointer)}catch{}}pointer=null;}
function hideModals(){for(const node of modalRoots)node.hidden=true;modal=null;setInert();}
function setInert(){
  const covered=Boolean(modal);
  $('battleContent').inert=covered;
  $('battleScreen').querySelector('[data-wp-frame-header]')?.toggleAttribute('inert',covered);
  $('stageContent').inert=modal===$('purchaseView');
  $('stageScreen').querySelector('[data-wp-frame-header]')?.toggleAttribute('inert',modal===$('purchaseView'));
  $('stageScreen').querySelector('nav')?.toggleAttribute('inert',modal===$('purchaseView'));
}
function showScreen(next){
  if(next!=='battle'){teaching?.stop();refreshTeaching();}
  if(next!=='battle'&&measurement.started&&!measurement.ended){measurement.ended=true;measurement.outcome='abandon';measurement.saveSucceeded=false;}
  measurement.screen=next;notifyMeasurement();
  generation++;cancelAnimationFrame(raf);raf=0;last=0;resetInputs();cancelEffects();hideModals();
  screen=next;suspended=false;settingsPaused=false;
  document.body.dataset.screen=next;
  for(const [name,id] of [['main','mainScreen'],['stage','stageScreen'],['battle','battleScreen']]){
    $(id).hidden=name!==next;$(id).inert=name!==next;
  }
  $('gameGuide').hidden=next!=='main';
  $('stageScreen').toggleAttribute('data-wp-logical-stage-canvas',next==='stage');
  $('battleScreen').toggleAttribute('data-wp-logical-battle-canvas',next==='battle');
  frame.activate(next);renderProgress();
  if(next==='stage'){renderGear();rail.refresh(selected);rail.select(selected);}
  else rail?.cancel();
  if(next==='battle')schedule();
}
function openModal(node,focus){
  teaching?.pause(true);
  if(modal&&modal!==node)modal.hidden=true;
  previousFocus=document.activeElement;modal=node;node.hidden=false;resetInputs();setInert();last=0;
  (focus||node.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
}
function closeModal(restore=true){
  teaching?.pause(false);
  if(modal)modal.hidden=true;modal=null;setInert();last=0;
  if(restore&&previousFocus?.isConnected&&!previousFocus.closest('[hidden]'))previousFocus.focus({preventScroll:true});
  if(activeRun())schedule();
}
function trapFocus(event,root){
  if(event.key!=='Tab')return;
  const buttons=[...root.querySelectorAll('button:not(:disabled),[href],select,[tabindex="0"]')].filter(node=>node.getClientRects().length);
  if(!buttons.length)return;
  const current=buttons.indexOf(document.activeElement);
  if(event.shiftKey&&current<=0){buttons.at(-1).focus();event.preventDefault()}
  else if(!event.shiftKey&&(current===-1||current===buttons.length-1)){buttons[0].focus();event.preventDefault()}
}
function feedback(text){$('feedback').textContent=text;feedbackUntil=(run?.time||0)+1.1;}
function flyCount(event){
  if(reduced.matches)return;
  if(flights.size>=8){const first=flights.values().next().value;first.animation.cancel();first.node.remove();flights.delete(first)}
  const box=$('rainCanvas').getBoundingClientRect(),target=$('catchValue').getBoundingClientRect();
  const x=box.left+box.width*(.5+scene.laneX(event.lane)/scene.width),y=box.bottom-70;
  const node=document.createElement('span');node.className='reward-flight';node.textContent='+1';node.setAttribute('aria-hidden','true');node.style.left=`${x}px`;node.style.top=`${y}px`;document.body.append(node);
  const animation=node.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(${target.left+target.width/2-x}px,${target.top+target.height/2-y}px) scale(.65)`,opacity:.15}],{duration:550,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  const item={node,animation};flights.add(item);animation.finished.catch(()=>{}).finally(()=>{node.remove();flights.delete(item)});
}
function onGameEvent(kind,event){
  if(teaching?.active&&teachingArmed&&event===teachingDrop&&(kind==='rain'||kind==='gold')&&run.caught===1){
    teaching.accept('catch',{accepted:true});refreshTeaching();
  }
  scene.impact(kind,event,reduced.matches);
  if(kind==='rain'||kind==='gold'){play(kind==='gold'?'reward.collect':'water.splash');feedback(kind==='gold'?`${t('gold')} +1 · ${t('combo')} ${run.combo}`:`${t('caught')} ×${run.combo}`);flyCount(event)}
  else if(kind==='leaf'){play('impact.soft');feedback(`${t('leaves')} · ${t('combo')} 0`)}
  else if(kind==='guard'){play('impact.soft');feedback(`${t('guard')} · ${run.guards}`)}
  else if(kind==='miss')feedback(t('miss'));
  else if(kind==='phase'){play('game.checkpoint');feedback(`${t('wind')} · ${event.phase+1} / 3`)}
  else if(kind==='result')finish(event);
}
function updateLaneControls(next){
  for(const button of $('laneControls').children){
    const lane=Number(button.dataset.lane);
    const incoming=next?.lane===lane?next.kind:'';
    if(button.dataset.incoming!==incoming)button.dataset.incoming=incoming;
    const pressed=String(Math.round(run.targetX)===lane);
    if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);
    const name=`${t('lane')} ${lane+1}${incoming?` · ${t('landing')}`:''}${incoming==='gold'?` · ${t('gold')}`:''}`;
    if(button.getAttribute('aria-label')!==name)button.setAttribute('aria-label',name);
  }
}
function renderHUD(){
  const s=run.stage;
  $('stageValue').textContent=String(s.id);$('catchValue').textContent=`${run.caught} / ${s.target}`;$('comboValue').textContent=String(run.combo);
  $('goalLine').textContent=objective(s,true);
  const next=s.events.find(event=>event.kind!=='leaf'&&event.at>run.time);
  $('landingCue').textContent=next?`${t('landing')} · ${t('lane')} ${next.lane+1}${next.kind==='gold'?` · ${t('gold')}`:''}`:'';
  $('windLabel').textContent=next?.wind?`${t('wind')} ${next.wind>0?'→':'←'}`:t('calm');
  $('timeLabel').textContent=`${t('time')} ${Math.max(0,Math.ceil(s.duration-run.time))}s`;
  updateLaneControls(next);
  if(run.time>feedbackUntil)$('feedback').textContent='';
}
function aim(lane){
  if(!activeRun()||(teaching?.active&&teachingArmed))return;
  move(run,lane);
  if(teaching?.active&&Math.round(run.targetX)===teachingDrop?.lane){
    move(run,teachingDrop.lane);teachingArmed=true;keyboard.clear();
  }
}
function schedule(){if(!raf&&!disposed&&screen==='battle')raf=requestAnimationFrame(loop);}
function loop(now){
  raf=0;if(screen!=='battle'||disposed)return;
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  if(activeRun()){
    const direction=Number(keyboard.has('right'))-Number(keyboard.has('left'));
    if(direction)aim(run.targetX+direction*dt*4.8);
    if(!teaching?.active||teachingArmed)tick(run,dt,onGameEvent);
    renderHUD();
  }
  const animating=activeRun()||(run?.ended&&settling>0&&!document.hidden);
  scene.render(run,animating?dt:0,{reduced:reduced.matches,lantern:save.lantern&&save.lanternOn});
  $('feedback').style.top=`${scene.feedbackFraction*100}%`;
  if(run?.ended)settling=Math.max(0,settling-dt);
  if(animating)schedule();else last=0;
}
async function startBattle(index,replay=false,restart=false){
  if(starting||disposed)return;
  starting=true;const stamp=generation;
  try{
    if(isolated&&(!practice||!await practiceAPI.validate()||!practice))return;
    if(stamp!==generation)return;
    if(!practice&&index+1>save.unlocked){play('feedback.error');return;}
    selected=Math.max(0,Math.min(29,index));run=createRun(selected+1,save.equipment);scene.reset();settling=0;
    teaching?.stop();teachingArmed=false;teachingDrop=run.stage.events.find(event=>event.kind!=='leaf');
    if(selected===0&&!everPractice&&teachingDrop)teaching?.start({replay:replay===true});
    showScreen('battle');refreshTeaching();
    const stored=storedStageCleared(selected);if(!isolated)window.WeightPlayCastle?.dismissRewardNotice?.(GAME);
    Object.assign(measurement,{screen:'battle',roundKey:{},restart,started:true,ended:false,outcome:'abandon',stageId:selected+1,rewardEligible:!everPractice&&stored===false,saveSucceeded:false});notifyMeasurement();
    renderHUD();feedback(t('ready'));play('game.start');
    $('rainCanvas').focus({preventScroll:true});
    window.dispatchEvent(new CustomEvent('weightplay:battle-open',{detail:{gameId:GAME}}));
  }finally{starting=false;}
}
function finish(result){
  resetInputs();settling=.7;
  const wasCleared=cleared(),prior=storedStageCleared(selected);saveFailed=false;
  if(result.win&&!everPractice){
    try{if(purchaseUncertain)throw Error('Purchase needs recovery');if(prior===false&&!preparePendingReward(selected+1))throw Error('Reward marker unconfirmed');save=commitResult(localStorage,save,run);queueMicrotask(flushPendingRewards)}
    catch{
      saveFailed=true;
    }
  }
  Object.assign(measurement,{ended:true,outcome:result.win?'win':'lose',saveSucceeded:Boolean(result.win&&!everPractice&&!saveFailed&&prior===false&&storedStageCleared(selected)===true)});notifyMeasurement();
  play(result.win?'result.win':'result.lose');
  if(result.win&&!everPractice&&cleared()>wasCleared&&[5,10].includes(cleared()))play('reward.unlock');
  $('resultView').dataset.outcome=result.win?'win':'loss';
  $('resultTitle').textContent=result.win?(selected===29?t('finale'):t('win')):t('fail');
  $('resultKicker').textContent=`${t('stage')} ${selected+1} · ${t('chapters')[run.stage.arc]}`;
  $('resultStars').textContent=result.win?'★'.repeat(result.stars)+'☆'.repeat(3-result.stars):'☆☆☆';
  $('resultStars').setAttribute('aria-label',`${t('stars')} ${result.stars} / 3`);
  $('resultSummary').textContent=`${objective(run.stage,true)} · ${t('score')} ${result.score}`;
  if (result.win && result.stars < 3) $('resultSummary').append(document.createElement('br'), t('starText'));
  $('saveNotice').textContent=everPractice?t('practice'):saveFailed?t('saveError'):result.win&&[5,10].includes(cleared())&&cleared()>wasCleared?`${t('unlock')} · ${t(cleared()===5?'net':'magnet')}`:'';
  $('nextButton').disabled=!result.win||selected===29||saveFailed;
  openModal($('resultView'),!$('nextButton').disabled?$('nextButton'):$('replayButton'));
  renderProgress();
}
function setTab(next){
  tab=next;$('journeyPanel').hidden=next!=='journey';$('nestPanel').hidden=next!=='nest';
  for(const [id,key] of [['stagesTab','journey'],['nestTab','nest']]){const active=key===next;$(id).setAttribute('aria-selected',String(active));$(id).tabIndex=active?0:-1;}
  if(next==='journey')rail.refresh(selected);else{rail.cancel();renderGear();}
}
function renderGear(){
  const cards=$('gearCards');
  for(const id of Object.keys(EQUIPMENT)){
    let card=cards.querySelector(`[data-gear="${id}"]`);
    if(!card){card=document.createElement('article');card.className='gear-card';card.dataset.gear=id;card.innerHTML='<h3></h3><p></p><button type="button"></button>';cards.append(card);listen(card.querySelector('button'),'click',()=>equip(id));}
    card.querySelector('h3').textContent=t(id);card.querySelector('p').textContent=t(`${id}Text`);
    const locked=EQUIPMENT[id].unlock>cleared(),button=card.querySelector('button');
    button.disabled=locked||save.equipment===id||everPractice||purchaseUncertain;button.textContent=locked?`${t('locked')} · ${EQUIPMENT[id].unlock}`:save.equipment===id?t('equipped'):t('equip');card.setAttribute('aria-current',String(save.equipment===id));
  }
  let diamonds=0;try{diamonds=window.WeightPlayWallet.read().diamonds}catch{}
  $('walletBalance').textContent=`${t('balance')} ${diamonds}`;
  $('lanternButton').textContent=save.lantern?t(save.lanternOn?'disable':'enable'):`${t('buy')} · ${LANTERN_PRICE}`;
  $('lanternButton').disabled=everPractice||buying||purchaseUncertain;
  if(purchaseUncertain)$('nestFeedback').textContent=lanternUncertainCopy[locale]||lanternUncertainCopy.en;
}
function equip(id){
  if(everPractice||purchaseUncertain||EQUIPMENT[id].unlock>cleared())return;
  try{save=persistSave(localStorage,{...save,equipment:id});$('nestFeedback').textContent=`${t('equipped')} · ${t(id)}`;play('reward.collect');}
  catch{$('nestFeedback').textContent=t('saveError');play('feedback.error');}
  renderGear();
}
async function purchase(){
  if(buying||everPractice||purchaseUncertain)return;buying=true;$('confirmBuy').disabled=true;$('cancelBuy').disabled=true;
  try{
    if(!navigator.locks)throw Error('Storage lock unavailable');
    const result=await navigator.locks.request('weightplay-wallet',async ()=>(await buyLantern(localStorage,window.WeightPlayWallet)));
    save=result.save;
    if(result.status==='uncertain')purchaseUncertain=true;
    if(['bought','owned'].includes(result.status)){closeModal();$('nestFeedback').textContent=t(result.status==='bought'?'purchased':'owned');if(result.status==='bought')play('shop.purchase');}
    else{$('purchaseFeedback').textContent=purchaseUncertain?(lanternUncertainCopy[locale]||lanternUncertainCopy.en):t(result.status==='funds'?'funds':'saveError');play('feedback.error');}
  }catch{purchaseUncertain=true;$('purchaseFeedback').textContent=lanternUncertainCopy[locale]||lanternUncertainCopy.en;play('feedback.error');}
  finally{buying=false;$('confirmBuy').disabled=purchaseUncertain;$('cancelBuy').disabled=false;renderGear();}
}
function pauseForVisibility(){
  resetInputs();cancelAnimationFrame(raf);raf=0;last=0;
  if(screen==='battle'&&run&&!run.ended&&!modal){suspended=true;openModal($('pauseView'),$('resumeButton'));}
}

// Initialize the explicit shared frame once. All scene roots remain permanent.
for(let i=0;i<LOCALES.length;i++)$('localeSelect').append(new Option(LOCALE_NAMES[i],LOCALES[i]));
$('localeSelect').value=locale;
frame=window.WeightPlayScreenFrame.mount({root:$('app'),localeSelect:$('localeSelect'),playUI:true,scenes:{main:{root:$('mainScreen'),header:$('mainScreen').querySelector('header'),content:$('mainContent')},stage:{root:$('stageScreen'),header:$('stageScreen').querySelector('header'),content:$('stageContent'),nav:$('stageScreen').querySelector('nav')},battle:{root:$('battleScreen'),header:$('battleScreen').querySelector('header'),content:$('battleContent'),headerInfo:$('battleInfo')}}});
const stageGroup=window.WeightPlayScreenFrame.createGroup();stageGroup.add($('stageProgress'));frame.stageTopUI.add(stageGroup);
const battleGroup=window.WeightPlayScreenFrame.createGroup();for(const node of [...$('battleInfo').children])battleGroup.add(node);frame.battleTopUI.add(battleGroup);
frame.commonDownButton.registerTab($('stagesTab'),{icon:'map',label:t('stages'),panel:$('journeyPanel')});
frame.commonDownButton.registerTab($('nestTab'),{icon:'workshop',label:t('equipment'),panel:$('nestPanel')});
window.WeightPlayPlayUI.illustrateButton($('helpButton'),'guide',t('help'));
rail=window.WeightPlayPlayUI.mountStage({page:$('journeyPanel'),rail:$('stageRail'),config:stageConfig,selected,onSelect:index=>{selected=index},onStart:index=>startBattle(index),isActive:()=>screen==='stage'&&tab==='journey'});
frame.activate('main');applyLocale();
window.WeightPlayGameEntryLoader?.begin(4);
scene=new RainScene($('rainCanvas'));await scene.loadBackdrop();scene.render(null);
window.WeightPlayGameEntryLoader?.assetProgress(1,4);
let decoded=1;
await Promise.all(['/assets/interface7-redrawn/animal-rain-roost.webp?wp-media=5d673dc61221e3aa','/assets/weightplay-character-bubble-fin-otter-block-v1.webp?v=c549a817ad8f&wp-media=52d8e0ad11f87021','/assets/weightplay-diamond.svg'].map(async src=>{const image=new Image();image.src=src;await image.decode();window.WeightPlayGameEntryLoader?.assetProgress(++decoded,4)}));

listen($('startButton'),'click',()=>{selected=Math.min(29,save.unlocked-1);setTab('journey');showScreen('stage')});
listen($('stageBack'),'click',()=>{showScreen('main');$('startButton').focus({preventScroll:true})});
listen($('stagesTab'),'click',()=>setTab('journey'));listen($('nestTab'),'click',()=>setTab('nest'));
for(const id of ['stagesTab','nestTab'])listen($(id),'keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();setTab(tab==='journey'?'nest':'journey');$(tab==='journey'?'stagesTab':'nestTab').focus()}});
listen($('battleBack'),'click',()=>{if(run?.ended){selected=Math.min(29,save.unlocked-1);showScreen('stage')}else openModal($('leaveView'),$('keepPlaying'))});
listen($('keepPlaying'),'click',()=>closeModal());listen($('confirmLeave'),'click',()=>showScreen('stage'));
listen($('resumeButton'),'click',()=>{suspended=false;closeModal();$('rainCanvas').focus({preventScroll:true})});
listen($('resultStages'),'click',()=>{selected=Math.min(29,save.unlocked-1);showScreen('stage')});
listen($('replayButton'),'click',()=>startBattle(selected,false,true));
listen($('nextButton'),'click',()=>{if(run?.result?.win&&selected<29&&!saveFailed)startBattle(selected+1)});
listen($('lanternButton'),'click',()=>{
  if(everPractice||purchaseUncertain)return;
  if(save.lantern){try{save=persistSave(localStorage,{...save,lanternOn:!save.lanternOn});renderGear()}catch{$('nestFeedback').textContent=t('saveError')}return;}
  $('purchaseFeedback').textContent='';openModal($('purchaseView'),$('cancelBuy'));
});
listen($('cancelBuy'),'click',()=>{if(!buying)closeModal()});listen($('confirmBuy'),'click',purchase);
listen($('localeSelect'),'change',()=>{locale=$('localeSelect').value;try{localStorage.setItem('weightplay-rain-roost-locale',locale)}catch{}window.WonderI18n?.setLocale?.(locale);applyLocale()});
listen(window,'wonder:locale-change',()=>{const candidate=window.WonderI18n?.actualLocale?.();if(COPY[candidate]){locale=candidate;applyLocale()}});
listen(window,'storage',event=>{if(isolated)return;if(event.key===SAVE_KEY){save=readSave(localStorage);renderProgress();renderGear();rail.refresh(selected)}else if(event.key===window.WeightPlayWallet.key)renderGear()});
for(const button of $('laneControls').children)listen(button,'click',()=>{if(activeRun()){aim(Number(button.dataset.lane));$('rainCanvas').focus({preventScroll:true})}});
listen($('rainCanvas'),'pointerdown',event=>{if(!activeRun())return;pointer=event.pointerId;$('rainCanvas').setPointerCapture(pointer);$('rainCanvas').focus({preventScroll:true});aim(scene.inputLane(event.clientX));event.preventDefault()});
listen($('rainCanvas'),'pointermove',event=>{if(activeRun()&&pointer===event.pointerId){aim(scene.inputLane(event.clientX));event.preventDefault()}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])listen($('rainCanvas'),type,event=>{if(pointer===event.pointerId)pointer=null});
listen(document,'keydown',event=>{
  if(modal){trapFocus(event,modal);if(event.key==='Escape'&&modal!==$('resultView')&&!buying){if(modal===$('pauseView'))suspended=false;closeModal();event.preventDefault()}return;}
  if(event.defaultPrevented)return;
  if(event.key==='Escape'&&activeRun()){openModal($('leaveView'),$('keepPlaying'));return;}
  if(!activeRun()||document.activeElement!==$('rainCanvas'))return;
  if(['ArrowLeft','a','A'].includes(event.key)){keyboard.add('left');aim(run.targetX-.1);event.preventDefault()}
  if(['ArrowRight','d','D'].includes(event.key)){keyboard.add('right');aim(run.targetX+.1);event.preventDefault()}
  if(/^[1-5]$/.test(event.key)){aim(Number(event.key)-1);event.preventDefault()}
});
listen(document,'keyup',event=>{if(['ArrowLeft','a','A'].includes(event.key))keyboard.delete('left');if(['ArrowRight','d','D'].includes(event.key))keyboard.delete('right')});
listen(window,'weightplay:interaction-state',()=>{settingsPaused=Boolean(document.querySelector('.wp-frame-settings[aria-expanded="true"]'));resetInputs();last=0;if(!settingsPaused&&activeRun())schedule()});
listen(document,'visibilitychange',()=>{if(document.hidden)pauseForVisibility();else if(screen==='battle')schedule()});
listen(window,'blur',pauseForVisibility);
listen(window,'focus',()=>{if(screen==='battle')schedule()});
listen($('rainCanvas'),'webglcontextlost',event=>{event.preventDefault();pauseForVisibility();$('pauseTitle').textContent=t('retry');$('resumeButton').textContent=t('retry');$('resumeButton').onclick=()=>location.reload();});
const resizeObserver=new ResizeObserver(()=>{if(screen==='battle'){scene.resize();if(!raf)scene.render(run,0,{reduced:reduced.matches,lantern:save.lantern&&save.lanternOn})}});resizeObserver.observe($('arena'));
listen(window,'pagehide',event=>{pauseForVisibility();if(!event.persisted){teaching?.destroy();disposed=true;generation++;resizeObserver.disconnect();cancelEffects();audio.dispose();scene.dispose();rail.destroy();frame.destroy();abort.abort()}});
listen(window,'pageshow',event=>{if(event.persisted&&screen==='battle')schedule()});

rewardsReady=true;flushPendingRewards();
const teachingHelp=document.createElement('section');
teachingHelp.id='rainTeachingHelp';teachingHelp.hidden=true;teachingHelp.className='rain-modal';
teachingHelp.setAttribute('role','dialog');teachingHelp.setAttribute('aria-modal','true');teachingHelp.setAttribute('aria-labelledby','rainTeachingHelpTitle');
teachingHelp.innerHTML='<div class="rain-modal-card"><h2 id="rainTeachingHelpTitle"></h2><p data-help-text></p><div class="modal-actions"><button type="button" data-teaching-stay></button><button type="button" id="rainTeachingReplay"></button></div></div>';
$('leaveView').after(teachingHelp);
const teachingReplay=$('rainTeachingReplay'),teachingStay=teachingHelp.querySelector('[data-teaching-stay]');
listen(teachingStay,'click',()=>closeModal());
listen(teachingReplay,'click',()=>{if(!everPractice){closeModal(false);void startBattle(0,true);}});
listen($('helpButton'),'click',()=>{
  $('rainTeachingHelpTitle').textContent=t('controls');
  teachingHelp.querySelector('[data-help-text]').textContent=[t('controlText'),t('goalText'),t('growthText')].join(' ');
  teachingStay.textContent=$('keepPlaying').textContent;
  teachingReplay.textContent=teachingCopy()[2];teachingReplay.hidden=everPractice;
  openModal(teachingHelp,teachingStay);
});
renderGear();$('startButton').disabled=false;window.WeightPlayGameEntryLoader?.ready();


if(isolated)import('/src/game-local-practice.mjs?wp-media=070e1f0cf7e3c9ed').then(({LocalPractice})=>{
  practiceAPI=LocalPractice;
  return practiceAPI.register({
    gameId:'animal-rain-roost',stageIds:STAGES.map(s=>s.id),
    enable(enabled){
      practice=enabled;
      const badge=document.querySelector('[data-wp-local-practice]');
      if(badge)Object.assign(badge.style,{top:'0',padding:'0 4px',lineHeight:'11px'});
      if(!enabled)showScreen('main');
    },
    startStage:id=>startBattle(Number(id)-1)
  });
});
