(()=>{"use strict";
  const __cratePracticeRequested = ['animal-cratebound','animal-mosaic-clues','animal-prism-breakers'].includes(window.BlockTrilogyConfig?.id) &&
    location.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname) &&
    new URLSearchParams(location.search).get('practice')==='1';
  let __cratePracticeActive = false, __cratePracticeAdapter = null, __crateOriginalSave = null, __crateOriginalCanvasLabel = null, __crateLaunchBusy = false;
  if (window.BlockTrilogyConfig?.id === 'animal-cratebound') window.__CrateboundPractice = Object.freeze({get requested(){return __cratePracticeRequested;},get enabled(){return __cratePracticeActive;}});
  const __crateStageCount = () => 30;
  /* WP-GAME-ANALYTICS-ADAPTER */
  // Only replayable lifecycle signals live here; all metrics/timers/GA4 stay shared.
  const __wpMeasurement = { screen: null, roundKey: null, started: false, ended: false, restart: false, outcome: "complete", saveSucceeded: null };
  const __wpReadMeasurement = () => ({ ...__wpMeasurement,
    ...(window.BlockTrilogyConfig?.id === "animal-mosaic-clues" ? { stageId: __wpMeasurement.mosaicStageId ?? null, stageIdAuthoritative: true, rewardEligible: __wpMeasurement.mosaicRewardEligible !== false } : window.BlockTrilogyConfig?.id === "animal-prism-breakers" ? { stageId: __wpMeasurement.prismStageId ?? null, stageIdAuthoritative: true, rewardEligible: __wpMeasurement.prismRewardEligible !== false } : {}),
    keyboardKeys: engine.kind === "crate" ? ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"] : engine.kind === "breaker" ? ["ArrowLeft","ArrowRight","a","d"," "] : [],
    screen: ((({main:"main",stage:"stage",battle:"battle",})[screen] ?? null) === "battle" && (__wpMeasurement.ended)) ? null : (({main:"main",stage:"stage",battle:"battle",})[screen] ?? null), ended: Boolean(__wpMeasurement.ended), outcome: __wpMeasurement.outcome,
    paused: Boolean(!E.help.hidden || !E.leave.hidden), node: E.battle,
    activityMode: "input", idleSeconds: 300, rewardEligible: !lessonReplay && __wpMeasurement.mosaicRewardEligible !== false && __wpMeasurement.prismRewardEligible !== false
  });
  function __wpNotifyMeasurement() { if (__cratePracticeRequested) return; try { window.WonderAnalytics?.game?.observeState(__wpReadMeasurement); } catch { /* Optional telemetry. */ } }
  // Explicit authored replay actions count only when a new round was actually created.
  function __wpReplayStart(action) {
    const previous = __wpMeasurement.roundKey, value = action();
    if (__wpMeasurement.roundKey !== previous) { __wpMeasurement.restart = true; __wpNotifyMeasurement(); }
    return value;
  }
  window.addEventListener("weightplay:analytics-ready", __wpNotifyMeasurement);
  __wpNotifyMeasurement();

const C=window.BlockTrilogyConfig;if(!C)return;const $=id=>document.getElementById(id);const E={loading:$("loadingPanel")||$("loading"),mainGroup:$("mainGroup"),main:$("mainScreen"),stage:$("stageScreen"),battle:$("battleScreen"),locale:$("localeSelect"),titleAll:document.querySelectorAll("[data-game-title]"),poster:$("poster"),pitch:$("pitch"),progress:$("mainProgress"),start:$("start"),guideTitle:$("guideTitle"),guideIntro:$("guideIntro"),howList:$("howList"),growth:$("growth"),stageBack:$("stageBack"),stageRail:$("stageRail"),stageSummary:$("stageSummary"),stageHint:$("stageHint"),battleBack:$("battleBack"),battleHelp:$("battleHelp"),stageLabel:$("stageLabel"),goalValue:$("goalValue"),statA:$("statA"),statB:$("statB"),statC:$("statC"),objective:$("objective"),arenaWrap:$("arenaWrap"),canvas:$("arena"),controls:$("battleControls"),feedback:$("feedback"),help:$("helpModal"),helpText:$("helpText"),helpClose:$("helpClose"),leave:$("leaveModal"),leaveContinue:$("leaveContinue"),leaveStage:$("leaveStage"),result:$("resultModal"),resultTitle:$("resultTitle"),resultText:$("resultText"),resultA:$("resultA"),resultB:$("resultB"),resultC:$("resultC"),retry:$("retry"),resultStage:$("resultStage"),next:$("next")};
const L=C.localeCopy||{},localCopy=(key,fallback,values={})=>String(L[key]??fallback).replace(/\{(\w+)\}/gu,(_,name)=>String(values[name]??`{${name}}`));
const cratePracticeCopy=()=>window.WeightPlayCrateboundSortingCandidate?.messages(window.WonderI18n?.actualLocale?.()||document.documentElement.lang||'en')||['Sorting Deck','Match the sun and moon seals to their docks.','Practice only: progress and rewards are not saved.'];
const playPrismCue=id=>{if(C.id==="animal-prism-breakers")window.WeightPlayAudio?.play(id)};
const playCrateCue=id=>{if(C.id==="animal-cratebound")window.WeightPlayAudio?.play(id)};
const localeOrder=["en","zh-Hant","zh-Hans","ja","ko","es","pt-BR","fr","de","it","ru","hi","ar"],localeLabels={en:"English","zh-Hant":"繁體中文","zh-Hans":"简体中文",ja:"日本語",ko:"한국어",es:"Español","pt-BR":"Português",fr:"Français",de:"Deutsch",it:"Italiano",ru:"Русский",hi:"हिन्दी",ar:"العربية"};
const storageKey=`${C.id}SaveV1`;let save={unlocked:1,cleared:{},best:{}},__crateSaveBaseline=null,__crateSaveTrusted=false;
try{const raw=localStorage.getItem(storageKey),data=JSON.parse(raw===null?"{}":raw);if(C.id==="animal-cratebound"||C.id==="animal-mosaic-clues"||C.id==="animal-prism-breakers"){
  const plain=value=>value&&typeof value==='object'&&!Array.isArray(value);
  const validStageKey=key=>/^(?:[1-9]|[12][0-9]|30)$/.test(key);
  const validMap=(value,check)=>plain(value)&&Object.entries(value).every(([key,entry])=>validStageKey(key)&&check(entry));
  if(!plain(data)||['version','schema','schemaVersion'].some(key=>Object.hasOwn(data,key))||(data.unlocked!==undefined&&(!Number.isInteger(data.unlocked)||data.unlocked<1||data.unlocked>30))||(data.cleared!==undefined&&!validMap(data.cleared,entry=>typeof entry==='boolean'))||(data.best!==undefined&&!validMap(data.best,entry=>typeof entry==='number'&&Number.isFinite(entry)&&entry>=0)))throw Error('UNRECOGNIZED_CRATE_SAVE');
  __crateSaveBaseline=raw;__crateSaveTrusted=true;
}save={...save,...data}}catch{}save.unlocked=Math.max(1,Math.min(30,Number(save.unlocked)||1));save.cleared=save.cleared&&typeof save.cleared==="object"?save.cleared:{};save.best=save.best&&typeof save.best==="object"?save.best:{};const persist=()=>{if(__cratePracticeRequested)return;try{localStorage.setItem(storageKey,JSON.stringify(save))}catch{}};
function commitCrateSave(next){
  if(!__crateSaveTrusted)return false;
  try{if(localStorage.getItem(storageKey)!==__crateSaveBaseline){__crateSaveTrusted=false;return false}const bytes=JSON.stringify(next);localStorage.setItem(storageKey,bytes);if(localStorage.getItem(storageKey)!==bytes){__crateSaveTrusted=false;return false}__crateSaveBaseline=bytes;return true}catch{__crateSaveTrusted=false;return false}
}
function crateSaveFailureCopy(){const messages={en:'Progress could not be confirmed. Reload and replay this stage before continuing.', 'zh-Hant':'無法確認進度已儲存。請重新載入並重玩本關後再繼續。','zh-Hans':'无法确认进度已保存。请重新加载并重玩本关后再继续。',ja:'進行状況を保存できたか確認できません。再読み込みしてこのステージをやり直してください。',ko:'진행 상황 저장을 확인할 수 없습니다. 새로고침 후 이 스테이지를 다시 플레이하세요.',es:'No se pudo confirmar el progreso. Recarga y repite esta fase antes de continuar.', 'pt-BR':'Não foi possível confirmar o progresso. Recarregue e jogue esta fase novamente antes de continuar.',fr:'La sauvegarde n’a pas pu être confirmée. Rechargez et rejouez ce niveau avant de continuer.',de:'Der Fortschritt konnte nicht bestätigt werden. Lade neu und spiele dieses Level erneut.',it:'Impossibile confermare i progressi. Ricarica e ripeti questo livello prima di continuare.',ru:'Не удалось подтвердить сохранение. Перезагрузите страницу и пройдите уровень снова.',hi:'प्रगति की पुष्टि नहीं हुई। आगे बढ़ने से पहले पेज फिर खोलें और यह चरण दोबारा खेलें।',ar:'تعذّر تأكيد حفظ التقدّم. أعد تحميل الصفحة والعب المرحلة مجددًا قبل المتابعة.'};return messages[window.WonderI18n?.actualLocale?.()||document.documentElement.lang]||messages.en}
function crateSaveFailureTitle(){const titles={en:'Save not confirmed','zh-Hant':'無法確認儲存','zh-Hans':'无法确认保存',ja:'保存を確認できません',ko:'저장 확인 불가',es:'Guardado no confirmado','pt-BR':'Salvamento não confirmado',fr:'Sauvegarde non confirmée',de:'Speicherung nicht bestätigt',it:'Salvataggio non confermato',ru:'Сохранение не подтверждено',hi:'सेव की पुष्टि नहीं हुई',ar:'تعذّر تأكيد الحفظ'};return titles[window.WonderI18n?.actualLocale?.()||document.documentElement.lang]||titles.en}
let selected=Math.min(save.unlocked,30),screen="main",running=false,last=0,raf=0,centered=selected,resizeObserver=null,sceneGeneration=0,settleTimer=0,resultFocusTimer=0,feedbackToken=0,stageController=null;const ctx=E.canvas.getContext("2d"),art={atlas:new Image(),hero:new Image(),ready:false};art.atlas.src=C.atlas||`../../assets/${C.id}/object-atlas.webp?wp-media=5f6872a0365a3294`;art.hero.src=C.kind==="crate"?"../../assets/weightplay-character-gear-horn-rhino-cutout.webp?wp-media=5f6872a0365a3294":C.kind==="mosaic"?"../../assets/weightplay-character-moon-cap-owl-cutout.webp?wp-media=5f6872a0365a3294":"../../assets/weightplay-character-spark-paw-fox-cutout.webp?wp-media=5f6872a0365a3294";let view={w:720,h:720,dpr:1};
function drawSprite(index,x,y,w,h,alpha=1){if(!art.ready||!art.atlas.naturalWidth)return false;const sw=art.atlas.naturalWidth/4,sh=art.atlas.naturalHeight/2,sx=index%4*sw,sy=Math.floor(index/4)*sh;ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(art.atlas,sx,sy,sw,sh,x,y,w,h);ctx.restore();return true}
function text(el,value){if(el)el.textContent=value}function announce(value){feedbackToken++;text(E.feedback,value)}
function initCopy(){
  const search = document.head.dataset;
  const locale = window.WonderI18n?.actualLocale?.() || document.documentElement.lang;
  const currentRoute = search.wpSearchLocale === locale;
  const name = (currentRoute && search.wpSearchName) || C.title;
  document.documentElement.style.setProperty("--cover", `url('${C.cover}')`);
  E.poster.src = C.cover;
  E.poster.alt = C.posterAlt;
  E.titleAll.forEach(node => {
    if (!node.hasAttribute("data-wp-entry-static")) text(node, name);
  });
  text(E.pitch, C.pitch);
  text(E.guideTitle, C.guideTitle);
  text(E.guideIntro, C.guideIntro);
  E.howList.innerHTML = C.how.map(line => `<li>${line}</li>`).join("");
  text(E.growth, C.growth);
  text(E.objective, C.objective);
  text(E.helpText, C.help);
  document.title = document.querySelector("[data-wp-internal-trial-gate]")
    ? `${C.title} | Internal WeightPlay Trial`
    : (currentRoute && search.wpSearchTitle) || `${name} | WeightPlay`;
  updateProgress();
  refreshLessonCopy();
}
function initLocale(){let current=window.WonderI18n?.actualLocale?.()||window.WonderI18n?.locale?.()||"en";if(!localeOrder.includes(current))current="en";E.locale.innerHTML=localeOrder.map(code=>`<option value="${code}">${localeLabels[code]}</option>`).join("");E.locale.value=current;E.locale.addEventListener("change",()=>{const routeOwned=window.WONDER_SITE?.localization?.useLocaleRoutes!==false&&/^https?:$/i.test(location.protocol);if(!__cratePracticeRequested)try{localStorage.setItem("weightPlayLocale",E.locale.value)}catch{}window.WonderI18n?.setLocale?.(E.locale.value);if(!routeOwned)setTimeout(()=>location.reload(),30)})}
function updateProgress(){const count=Object.keys(save.cleared).filter(k=>save.cleared[k]).length;text(E.progress,__cratePracticeActive?cratePracticeCopy()[2]:`${count} / 30`);text(E.stageSummary,__cratePracticeActive?`${selected} / 30`:`${count} / 30`)}
function placeCratePracticeBadge(name){if(!__cratePracticeActive||C.kind==="mosaic")return;const badge=document.querySelector('[data-wp-local-practice]');if(!badge)return;badge.hidden=false;badge.textContent='PRACTICE';badge.setAttribute('aria-label','Local practice; progress and rewards are not saved');badge.style.cssText='position:static;transform:none;background:#17243a;color:#f5c84c;padding:1px 2px;font:10px monospace;white-space:nowrap;pointer-events:none';if(name==='battle'){E.goalValue.hidden=true;E.goalValue.before(badge)}else if(name==='stage')E.stageSummary.parentElement?.append(badge);else E.progress.after(badge)}
function show(name){const generation=++sceneGeneration;screen=name;clearTimeout(settleTimer);clearTimeout(resultFocusTimer);document.body.dataset.screen=name;E.mainGroup.hidden=name!=="main";E.stage.hidden=name!=="stage";E.battle.hidden=name!=="battle";placeCratePracticeBadge(name);if(name!=="battle"){stopLoop();actionGuide.stop();lessonReplay=false;}if(name==="stage"){if(C.id==="animal-mosaic-clues"){renderRail();if(E.stageRail.dataset.wpStageCenterObserver!=="manual")scrollSelected(false);window.dispatchEvent(new CustomEvent("weightplay:shell-sync"));window.WeightPlayStageArtwork?.sync?.();window.dispatchEvent(new CustomEvent("weightplay:stage-sync"))}else requestAnimationFrame(()=>{if(screen!=="stage"||generation!==sceneGeneration)return;renderRail();if(E.stageRail.dataset.wpStageCenterObserver!=="manual")scrollSelected(false)})}if(name==="battle")requestAnimationFrame(()=>{if(screen==="battle"&&generation===sceneGeneration)resizeCanvas()})
    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})[name] ?? null;
      if (["result"].includes(name) && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}
function chapterFor(stage){return Math.min(5,Math.floor((stage-1)/5))}
function renderRail(){if(stageController){stageController.refresh(selected-1);return}if(window.BlockTrilogyStageRenderer?.render?.({rail:E.stageRail,save,getCentered:()=>centered,setCentered:n=>{centered=selected=n},enter:enterStage,announce,chapters:C.chapters,chapterFor})){if(E.stageRail.dataset.wpStageCenterObserver!=="manual")markCentered();return}E.stageRail.innerHTML="";for(let n=1;n<=30;n++){const button=document.createElement("button");button.type="button";button.className=`stage-card${n>save.unlocked?" locked":""}${n===centered?" centered":""}`;button.dataset.stage=String(n);button.innerHTML=`<small>${C.chapters[chapterFor(n)]}</small><strong>Stage ${n}</strong><span>${n>save.unlocked?"Locked":save.cleared[n]?"Cleared · Replay":"Ready"}</span>`;button.addEventListener("click",()=>{if(n!==centered){centered=n;selected=n;scrollSelected(true);markCentered();return}if(n>save.unlocked){announce("Complete the previous stage first.");return}startStage(n)});E.stageRail.append(button)}markCentered()}
function markCentered(){E.stageRail.querySelectorAll(".stage-card").forEach(card=>{const on=Number(card.dataset.stage)===centered;card.classList.toggle("centered",on);card.setAttribute("aria-current",on?"true":"false")});selected=centered}
function scrollSelected(smooth){const card=E.stageRail.querySelector(`[data-stage="${selected}"]`);card?.scrollIntoView({behavior:smooth?"smooth":"auto",inline:"center",block:"nearest"})}
E.stageRail.addEventListener("scroll",()=>{if(E.stageRail.dataset.wpStageCenterObserver==="manual")return;clearTimeout(settleTimer);const generation=sceneGeneration;settleTimer=setTimeout(()=>{if(screen!=="stage"||generation!==sceneGeneration)return;const railBox=E.stageRail.getBoundingClientRect(),mid=railBox.left+railBox.width/2;let best=null,dist=Infinity;E.stageRail.querySelectorAll(".stage-card").forEach(card=>{const r=card.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<dist){dist=d;best=card}});if(best){centered=Number(best.dataset.stage);markCentered();best.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}},120)},{passive:true});
function resizeCanvas(){if(screen!=="battle")return;const crate=C.id==="animal-cratebound",r=(crate?E.canvas:E.arenaWrap).getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.max(crate?1:280,Math.round(r.width)),h=Math.max(crate?1:260,Math.round(r.height));if(E.canvas.width!==Math.round(w*d)||E.canvas.height!==Math.round(h*d)){E.canvas.width=Math.round(w*d);E.canvas.height=Math.round(h*d);view={w,h,dpr:d,...(crate?{scale:E.canvas.clientWidth>0?r.width/E.canvas.clientWidth:1}:{})};ctx.setTransform(d,0,0,d,0,0);if(C.kind!=="breaker")draw()}}
function enterStage(n){if(!__cratePracticeRequested)return startStage(n);if(!__cratePracticeActive||!__cratePracticeAdapter||__crateLaunchBusy||!Number.isInteger(n)||n<1||n>30)return false;__crateLaunchBusy=true;void __cratePracticeAdapter.challenge(C.id,String(n)).finally(()=>{__crateLaunchBusy=false});return true}
function startStage(n, practiceAuthorized=false, {teachingReplay=false}={}){if(__cratePracticeRequested&&(!__cratePracticeActive||!practiceAuthorized||n<1||n>30))return false;lessonReplay=teachingReplay;selected=n;text(E.stageLabel,localCopy("stage","Stage {n}",{n}));text(E.goalValue,C.chapters[chapterFor(n)]);show("battle");initEngine(n);playPrismCue("game.start");playCrateCue("game.start");running=true;last=performance.now();resizeCanvas();loop(last)
    if(C.id==="animal-mosaic-clues"){__wpMeasurement.mosaicStageId=n;__wpMeasurement.mosaicRewardEligible=!save.cleared[n]}
    if(C.id==="animal-prism-breakers"){__wpMeasurement.prismStageId=n;__wpMeasurement.prismRewardEligible=!save.cleared[n]}
    __wpMeasurement.roundKey = {}; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.saveSucceeded = null; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement();
}
function stopLoop(){clearBreakerInput();running=false;cancelAnimationFrame(raf)}function loop(now){if(!running)return;const dt=Math.min(.033,(now-last)/1000||0);last=now;if(!document.hidden){update(dt);draw()}raf=requestAnimationFrame(loop)}
function complete(stats={}){if(!running)return;running=false;playPrismCue("result.win");playCrateCue("result.win");
  const nextSave={...save,cleared:{...save.cleared,[selected]:true},unlocked:Math.max(save.unlocked,Math.min(__crateStageCount(),selected+1)),best:{...save.best,[selected]:Math.max(Number(save.best[selected])||0,Number(stats.score)||0)}};
  const checked=(C.id==="animal-cratebound"||C.id==="animal-mosaic-clues"||C.id==="animal-prism-breakers")&&!__cratePracticeRequested;
  const mosaicFirstClear=C.id==="animal-mosaic-clues"&&!save.cleared[selected];
  const saved=!lessonReplay&&(!checked||commitCrateSave(nextSave));
  const clearShown=saved||lessonReplay;
  E.result.dataset.wpLessonReplay=String(lessonReplay);
  if(saved){if(checked)save=nextSave;else{save.cleared[selected]=true;save.unlocked=nextSave.unlocked;save.best[selected]=nextSave.best[selected];persist()}}
  if(C.id==="animal-cratebound")E.result.dataset.wpCrateSaveUnconfirmed=String(checked&&!saved&&!lessonReplay);
  if(C.id==="animal-mosaic-clues")E.result.dataset.wpMosaicSaveUnconfirmed=String(checked&&!saved&&!lessonReplay);
  if(C.id==="animal-prism-breakers")E.result.dataset.wpPrismResultOutcome=clearShown?"win":"save_failed";
  if(mosaicFirstClear&&saved&&!__cratePracticeRequested)window.dispatchEvent(new CustomEvent("weightplay:mosaic-confirmed-clear",{detail:{stageId:selected}}));
  const crateArabic=C.id==="animal-cratebound"&&(window.WonderI18n?.actualLocale?.()||document.documentElement.lang)==="ar";
  updateProgress();text(E.resultTitle,!clearShown?crateSaveFailureTitle():__cratePracticeActive&&C.kind==="crate"?cratePracticeCopy()[3]:crateArabic?"اكتملت المرحلة":(C.resultTitle||localCopy("resultTitle","Stage Complete")));text(E.resultText,lessonReplay?lessonText()[5]:__cratePracticeActive?cratePracticeCopy()[2]:saved?C.win:crateSaveFailureCopy());text(E.resultA,stats.a??"✓");text(E.resultB,stats.b??"★");text(E.resultC,stats.c??"Ready");E.next.hidden=!saved||selected>=__crateStageCount();E.next.classList.toggle("primary",saved&&selected<__crateStageCount());(__wpNotifyMeasurement(), E.resultStage.classList.toggle("primary",!saved||selected>=__crateStageCount()));const generation=sceneGeneration;clearTimeout(resultFocusTimer);const revealResult=()=>{if(screen!=="battle"||generation!==sceneGeneration)return;(__wpNotifyMeasurement(), E.result.hidden=false);resultFocusTimer=setTimeout(()=>{if(screen==="battle"&&generation===sceneGeneration&&!E.result.hidden)(!saved||selected>=__crateStageCount()?E.resultStage:E.next).focus()},20)};if(C.id==="animal-mosaic-clues")requestAnimationFrame(revealResult);else revealResult()
    __wpMeasurement.ended = true; __wpMeasurement.outcome = clearShown?"win":"save_failed"; __wpMeasurement.saveSucceeded = saved; if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
}
function fail(reason){if(!running)return;running=false;playPrismCue("result.lose");playCrateCue("result.lose");if(C.id==="animal-prism-breakers")E.result.dataset.wpPrismResultOutcome="lose";text(E.resultTitle,"Try Again");text(E.resultText,reason||C.fail);text(E.resultA,"—");text(E.resultB,"—");text(E.resultC,"Retry");E.next.hidden=true;E.retry.classList.add("primary");(__wpNotifyMeasurement(), E.result.hidden=false);const generation=sceneGeneration;clearTimeout(resultFocusTimer);resultFocusTimer=setTimeout(()=>{if(screen==="battle"&&generation===sceneGeneration&&!E.result.hidden)E.retry.focus()},20)
    __wpMeasurement.ended = true; __wpMeasurement.outcome = "lose"; if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
}
function initEngine(stage){(__wpNotifyMeasurement(), E.result.hidden=true);if(C.id==="animal-prism-breakers")delete E.result.dataset.wpPrismResultOutcome;(__wpNotifyMeasurement(), E.help.hidden=true);(__wpNotifyMeasurement(), E.leave.hidden=true);E.controls.innerHTML="";announce("");actionGuide.stop();lessonBefore=null;if(C.kind==="crate")initCrate(stage);else if(C.kind==="mosaic")initMosaic(stage);else initBreaker(stage);if(stage===1&&!__cratePracticeRequested)actionGuide.start({replay:lessonReplay});syncLessonControls()}

let engine={};
let lessonReplay=false,lessonBefore=null;
const lessonText=()=>{const copy=window.WeightPlayStageLessonCopy;return copy[window.WonderI18n?.actualLocale?.()||document.documentElement.lang]||copy.en;};
const lessonHost=document.createElement("div");lessonHost.id="trilogyLesson";lessonHost.dataset.kind=C.kind;E.arenaWrap.append(lessonHost);
const replayLesson=document.createElement("button");replayLesson.id="replayActionTutorial";replayLesson.type="button";
const helpReplay=replayLesson.cloneNode();helpReplay.id="helpReplayActionTutorial";E.helpClose.before(helpReplay);E.howList.after(replayLesson);
replayLesson.onclick=helpReplay.onclick=()=>{if(!__cratePracticeRequested)startStage(1,false,{teachingReplay:true});};
function refreshLessonCopy(){replayLesson.textContent=helpReplay.textContent=lessonText()[4];replayLesson.hidden=helpReplay.hidden=__cratePracticeRequested;actionGuide.refresh();}
const lessonIds={crate:["move","undo"],mosaic:["paint","cross"],breaker:["move","launch"]}[C.kind];
const actionGuide=window.WeightPlayTutorial.createActionGuide({gameId:C.id,revision:1,host:lessonHost,steps:lessonIds.map((id,index)=>({
 id,title:()=>lessonText()[index*2],instruction:()=>lessonText()[index*2+1],
 target:()=>C.kind==="crate"?E.controls.querySelector(index?"#undoMove":".dpad"):C.kind==="mosaic"?(index&&engine.mode!==2?$("markMode"):null):index?$("launchBall"):E.canvas,
})),onStep:syncLessonControls,onComplete:syncLessonControls});
function lessonInputBlocked(){return document.hidden||!E.help.hidden||!E.leave.hidden||!E.result.hidden||Boolean(E.battle.querySelector('[data-wp-settings][aria-expanded="true"]'));}
function syncLessonControls(){
 const id=actionGuide.stepId;
 if(engine.kind==="crate"){
  $("pullMode").disabled=Boolean(id)||engine.pulls===0;
  $("undoMove").disabled=Boolean(id)&&(id!=="undo"||Boolean(engine.motion));
 }else if(engine.kind==="mosaic"){
  for(const [name,disabled] of [["paintMode",id==="cross"],["markMode",id==="paint"],["mosaicUndo",Boolean(id)],["mosaicHint",Boolean(id)]])$(name).disabled=disabled;
 }else if(engine.kind==="breaker")$("launchBall").disabled=id==="move";
}
function crateLessonState(){return JSON.stringify({player:engine.player,boxes:engine.boxes,pulls:engine.pulls,moves:engine.moves,iceSlides:engine.iceSlides,gate:engine.gate});}
function mosaicLessonCell(){
 const id=actionGuide.stepId;
 if(!id||engine.kind!=="mosaic")return null;
 for(let y=0;y<engine.size;y++)for(let x=0;x<engine.size;x++)if(engine.solution[y][x]===(id==="paint"))return {x,y,value:id==="paint"?1:2};
 return null;
}
function breakerPaddle(value){
 // Advancing the lesson unlocks Launch without interrupting a drag or held direction.
 const id=actionGuide.stepId;
 const before=engine.paddle.x;
 engine.paddle.x=Math.max(engine.paddle.w/2,Math.min(1-engine.paddle.w/2,value));
 if(id==="move"&&!engine.launched&&engine.paddle.x!==before)actionGuide.accept("move",{accepted:true});
}
function launchBreaker(){
 if(!running||lessonInputBlocked()||engine.launched||actionGuide.stepId==="move")return false;
 // A button or keyboard serve consumes any pending tap, even if this orb is lost before release.
 if(engine.aim)engine.aim.tap=false;
 if(C.id==="animal-prism-breakers")for(const ball of engine.balls)ball.x=engine.paddle.x;
 engine.launched=true;
 if(engine.balls.length&&engine.balls.some(ball=>ball.vy!==0))actionGuide.accept("launch",{accepted:true});
 return true;
}
window.addEventListener("wonder:locale-change",()=>queueMicrotask(refreshLessonCopy));

const crateVariants=[0,0,6,20,13,15,13,274,223,168,33,20,10,27,49,36,174,145,27,189,9,34,52,0,80,161,293,82,92,241];
function cratePermutations(values){if(values.length<2)return[values];return values.flatMap((value,index)=>cratePermutations(values.filter((_,i)=>i!==index)).map(rest=>[value,...rest]))}
function crateAssignmentDistance(boxes,goals){return Math.min(...cratePermutations(goals).map(order=>boxes.reduce((sum,box,index)=>sum+Math.abs(box.x-order[index].x)+Math.abs(box.y-order[index].y),0)))}
function cratePlan(stage){
if(__cratePracticeActive&&stage>=31&&stage<=60)return window.WeightPlayCrateboundSortingCandidate.createPlan(stage);
if(C.id==="animal-cratebound"&&window.WeightPlayCrateboundMaps)return window.WeightPlayCrateboundMaps.createPlan(stage);
if(stage===1)return{chapter:0,size:7,walls:[],ice:[],belts:[],switches:[],gate:null,goals:[{x:5,y:2}],boxes:[{x:2,y:2,linked:false}],player:{x:1,y:1},pulls:0,distance:3,variant:0};
if(stage===6)return{chapter:1,featureTier:1,size:7,walls:[{x:3,y:1},{x:4,y:1},{x:4,y:4}],ice:[{x:3,y:3},{x:4,y:3}],belts:[],switches:[],gate:null,goals:[{x:5,y:3}],boxes:[{x:2,y:3,linked:false}],player:{x:1,y:1},pulls:0,distance:3,variant:0};
if(stage===21)return{chapter:4,featureTier:4,size:9,walls:[{x:2,y:5},{x:6,y:5}],ice:[],belts:[],switches:[],gate:null,goals:[{x:3,y:5},{x:4,y:5},{x:5,y:6}],boxes:[{x:3,y:3,linked:true},{x:4,y:3,linked:true},{x:5,y:4,linked:false}],player:{x:3,y:2},pulls:0,distance:6,variant:-1};
const chapter=chapterFor(stage),featureTier=chapter,size=stage<=10?7:stage<=20?8:9,boxCount=stage<=10?1:stage<=20?2:3,variant=crateVariants[stage-1],random=(()=>{let value=stage*7919+variant*104729+17;return()=>((value=value*48271%2147483647)/2147483647)})(),cells=[];
for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++)cells.push({x,y});for(let i=cells.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]]}
const wallCount=Math.min(8,2+chapter+Math.floor(stage/12)),walls=cells.slice(0,wallCount),wallKeys=new Set(walls.map(point=>`${point.x},${point.y}`)),open=cells.filter(point=>!wallKeys.has(`${point.x},${point.y}`)&&point.x>1&&point.y>1&&point.x<size-2&&point.y<size-2),goals=open.slice(0,boxCount).map(point=>({...point})),boxes=goals.map(point=>({...point,linked:false}));if(chapter===4&&boxes.length>=2){boxes[0].linked=true;boxes[1].linked=true}let player={...(open[boxCount]||{x:1,y:1})};
const occupied=(x,y)=>boxes.some(box=>box.x===x&&box.y===y),blocked=(x,y)=>x<=0||y<=0||x>=size-1||y>=size-1||wallKeys.has(`${x},${y}`)||occupied(x,y),moved=new Set(),desiredPulls=10+Math.floor(Math.pow(stage,1.25)),maxAttempts=desiredPulls*900;let pullsMade=0,lastBox=-1;
for(let attempt=0;attempt<maxAttempts&&pullsMade<desiredPulls;attempt++){const options=[];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=player.x+dx,ny=player.y+dy,boxIndex=boxes.findIndex(box=>box.x===nx&&box.y===ny),backX=player.x-dx,backY=player.y-dy,linkedIndexes=boxIndex<0?[]:boxes[boxIndex].linked?boxes.map((box,index)=>box.linked?index:-1).filter(index=>index>=0):[boxIndex],linkedCanMove=linkedIndexes.every(index=>{const tx=boxes[index].x-dx,ty=boxes[index].y-dy;return tx>0&&ty>0&&tx<size-1&&ty<size-1&&!wallKeys.has(`${tx},${ty}`)&&!boxes.some((box,other)=>other!==index&&!linkedIndexes.includes(other)&&box.x===tx&&box.y===ty)});if(boxIndex>=0&&!blocked(backX,backY)&&linkedCanMove)options.push({pull:true,dx,dy,boxIndex,linkedIndexes});else if(boxIndex<0&&!blocked(nx,ny))options.push({pull:false,dx,dy,boxIndex:-1})}if(!options.length)break;const pullsAvailable=options.filter(option=>option.pull),underused=pullsAvailable.filter(option=>!moved.has(option.boxIndex)),pool=underused.length?underused:pullsAvailable.length&&random()<.78?pullsAvailable:options;let choice=pool[Math.floor(random()*pool.length)];if(pool.length>1&&choice.boxIndex===lastBox&&random()<.55)choice=pool[(pool.indexOf(choice)+1)%pool.length];if(choice.pull){const linkedIndexes=choice.linkedIndexes||[choice.boxIndex];player={x:player.x-choice.dx,y:player.y-choice.dy};for(const index of linkedIndexes){boxes[index].x-=choice.dx;boxes[index].y-=choice.dy;moved.add(index)}lastBox=choice.boxIndex;pullsMade++}else player={x:player.x+choice.dx,y:player.y+choice.dy}}
const featureCells=cells.filter(point=>!wallKeys.has(`${point.x},${point.y}`)&&!boxes.some(box=>box.x===point.x&&box.y===point.y)&&!goals.some(goal=>goal.x===point.x&&goal.y===point.y)&&(point.x!==player.x||point.y!==player.y)),ice=[];if(chapter>=1){const first=featureCells.find(point=>featureCells.some(other=>other.x===point.x+1&&other.y===point.y));if(first)ice.push({...first},{x:first.x+1,y:first.y})}let gate=null;const switches=[];if(chapter>=2){const gateCell=featureCells.find(point=>!ice.some(item=>item.x===point.x&&item.y===point.y)),switchCell=featureCells.find(point=>point!==gateCell&&!ice.some(item=>item.x===point.x&&item.y===point.y)&&Math.abs(point.x-player.x)+Math.abs(point.y-player.y)<=4);if(gateCell&&switchCell){gate={...gateCell,open:false};switches.push({...switchCell})}}const belts=[];if(chapter>=5)for(const point of featureCells){if(belts.length>=2)break;if(ice.some(item=>item.x===point.x&&item.y===point.y)||gate&&gate.x===point.x&&gate.y===point.y||switches.some(item=>item.x===point.x&&item.y===point.y))continue;const dx=point.x<size/2?1:-1;if(!wallKeys.has(`${point.x+dx},${point.y}`))belts.push({...point,dx,dy:0})}
return{chapter,featureTier,size,walls,ice,belts,switches,gate,goals,boxes,player,pulls:chapter>=3?1+Math.floor((chapter-3)/2):0,distance:crateAssignmentDistance(boxes,goals),variant}}
function initCrate(stage){const plan=cratePlan(stage);engine={kind:"crate",size:plan.size,width:plan.width||plan.size,height:plan.height||plan.size,floor:plan.floor||null,floorKeys:plan.floor?new Set(plan.floor.map(p=>`${p.x},${p.y}`)):null,overview:false,player:{...plan.player},boxes:plan.boxes.map(box=>({...box})),goals:plan.goals.map(goal=>({...goal})),walls:plan.walls.map(wall=>({...wall})),ice:plan.ice.map(item=>({...item})),belts:plan.belts.map(item=>({...item})),switches:plan.switches.map(item=>({...item})),gate:plan.gate?{...plan.gate}:null,pulls:plan.pulls,moves:0,iceSlides:0,history:[],motion:null,moveQueue:[],pendingComplete:null,layoutDistance:plan.distance,layoutVariant:plan.variant,firstPushGuidanceShown:false};renderCrateControls();updateCrateStats()}
function cratePose(){return{player:{...engine.player},boxes:engine.boxes.map(({x,y})=>({x,y}))}}
function beginCrateMotion(from){const to=cratePose(),distance=Math.max(Math.hypot(to.player.x-from.player.x,to.player.y-from.player.y),...to.boxes.map((box,index)=>Math.hypot(box.x-(from.boxes[index]?.x??box.x),box.y-(from.boxes[index]?.y??box.y))));const motion={from,to,elapsed:0,duration:Math.min(.42,.16+distance*.055),startedAt:performance.now()};engine.motion=motion;setTimeout(()=>{if(running&&engine.motion===motion)finishCrateMotion()},motion.duration*1000+12)}
function displayedCratePose(){if(!engine.motion)return cratePose();const motion=engine.motion,elapsed=Math.max(motion.elapsed,(performance.now()-motion.startedAt)/1000),p=Math.max(0,Math.min(1,elapsed/motion.duration)),ease=p*p*(3-2*p),mix=(a,b)=>a+(b-a)*ease;return{player:{x:mix(motion.from.player.x,motion.to.player.x),y:mix(motion.from.player.y,motion.to.player.y)},boxes:motion.to.boxes.map((box,index)=>({x:mix(motion.from.boxes[index]?.x??box.x,box.x),y:mix(motion.from.boxes[index]?.y??box.y,box.y)}))}}
function finishCrateMotion(){if(!engine.motion)return;engine.motion=null;if(actionGuide.active)syncLessonControls();if(engine.pendingComplete){const stats=engine.pendingComplete;engine.pendingComplete=null;engine.moveQueue.length=0;complete(stats);return}const queued=engine.moveQueue.shift();if(queued)crateMove(queued.dx,queued.dy,queued.pull)}
function updateCrateMotion(){if(!engine.motion)return;engine.motion.elapsed=(performance.now()-engine.motion.startedAt)/1000;if(engine.motion.elapsed>=engine.motion.duration)finishCrateMotion()}
function cellHas(list,x,y){return list.some(p=>p.x===x&&p.y===y)}function crateAt(x,y){return engine.boxes.find(b=>b.x===x&&b.y===y)}function crateFloor(x,y){return engine.floorKeys?engine.floorKeys.has(`${x},${y}`):x>0&&y>0&&x<engine.size-1&&y<engine.size-1}function blocked(x,y,ignoreBox=false){return !crateFloor(x,y)||cellHas(engine.walls,x,y)||engine.gate&&!engine.gate.open&&engine.gate.x===x&&engine.gate.y===y||!ignoreBox&&crateAt(x,y)}
function crateGroup(box){return box.linked?engine.boxes.map((item,index)=>item.linked?index:-1).filter(index=>index>=0):[engine.boxes.indexOf(box)]}
function crateGroupCanMove(indexes,dx,dy){return indexes.every(index=>{const box=engine.boxes[index],tx=box.x+dx,ty=box.y+dy;return crateFloor(tx,ty)&&!cellHas(engine.walls,tx,ty)&&!(engine.gate&&!engine.gate.open&&engine.gate.x===tx&&engine.gate.y===ty)&&!engine.boxes.some((other,otherIndex)=>!indexes.includes(otherIndex)&&other.x===tx&&other.y===ty)})}
function moveCrateGroup(indexes,dx,dy){indexes.forEach(index=>{engine.boxes[index].x+=dx;engine.boxes[index].y+=dy})}
function snapshot(){engine.history.push(JSON.stringify({player:engine.player,boxes:engine.boxes,pulls:engine.pulls,moves:engine.moves,iceSlides:engine.iceSlides,gate:engine.gate}));if(engine.history.length>80)engine.history.shift()}
function announceCrateBlocked(message){if(C.id!=="animal-cratebound"||selected!==1||engine.firstPushGuidanceShown){announce(message);return}engine.firstPushGuidanceShown=true;announce(message);const token=feedbackToken;setTimeout(()=>{if(running&&screen==="battle"&&feedbackToken===token)announce(C.help)},900)}function crateMove(dx,dy,pull=false){const teaching=actionGuide.stepId;if(!running||lessonInputBlocked()||teaching&&(teaching!=="move"||pull||engine.motion))return;engine.overview=false;window.WeightPlayCrateboundOverview?.sync();feedbackToken++;if(engine.motion){if(engine.moveQueue.length<4)engine.moveQueue.push({dx,dy,pull});return}const from=cratePose(),px=engine.player.x,py=engine.player.y,nx=px+dx,ny=py+dy;let box=crateAt(nx,ny);if(teaching&&box)return;const baseline=teaching?crateLessonState():null;if(pull){if(engine.pulls<1){announce("No magnetic pull charge remains.");return}const backX=px-dx,backY=py-dy,indexes=box?crateGroup(box):[];if(!box||blocked(backX,backY)||!crateGroupCanMove(indexes,-dx,-dy)){announce("Stand beside a crate with clear space behind you.");return}snapshot();moveCrateGroup(indexes,-dx,-dy);engine.player={x:backX,y:backY};engine.pulls--;engine.moves++;announce(box.linked?"Linked cargo pulled together.":"Magnetic pull used.")}else if(box){const indexes=crateGroup(box);if(!crateGroupCanMove(indexes,dx,dy)){announceCrateBlocked("That cargo path is blocked.");return}snapshot();moveCrateGroup(indexes,dx,dy);let slideCells=0;if(cellHas(engine.ice,box.x,box.y)){while(cellHas(engine.ice,box.x,box.y)&&crateGroupCanMove(indexes,dx,dy)){moveCrateGroup(indexes,dx,dy);slideCells++}}engine.player={x:nx,y:ny};engine.moves++;if(slideCells){engine.iceSlides+=slideCells;announce(`Ice rail slid the cargo ${slideCells} ${slideCells===1?"cell":"cells"}.`)}else if(box.linked)announce("Linked cargo moved together.")}else{if(blocked(nx,ny)){announceCrateBlocked("That route is blocked.");return}snapshot();engine.player={x:nx,y:ny};engine.moves++}if(engine.switches.some(s=>s.x===engine.player.x&&s.y===engine.player.y)&&engine.gate){engine.gate.open=true;announce("Signal gate opened.")}const belt=engine.belts.find(b=>b.x===engine.player.x&&b.y===engine.player.y);if(belt&&!blocked(engine.player.x+belt.dx,engine.player.y+belt.dy)){engine.player.x+=belt.dx;engine.player.y+=belt.dy;announce(`Storm belt carried Rux ${belt.dx>0?"right":belt.dx<0?"left":belt.dy>0?"down":"up"}.`)}playCrateCue(box?"impact.soft":"movement.step");beginCrateMotion(from);updateCrateStats();if(teaching){if(engine.moves===JSON.parse(baseline).moves+1&&(engine.player.x!==px||engine.player.y!==py)){lessonBefore=baseline;actionGuide.accept("move",{accepted:true});}return;}if((__cratePracticeActive&&selected>30?window.WeightPlayCrateboundSortingCandidate.allDocksMatch(engine.boxes,engine.goals):engine.goals.every(g=>crateAt(g.x,g.y))))engine.pendingComplete={a:`${engine.moves} moves`,b:`${engine.pulls} pulls`,c:"Cargo docked"}}
function renderCrateControls(){E.controls.innerHTML=`<div class="dpad"><button data-dir="up">↑</button><button data-dir="left">←</button><button data-dir="down">↓</button><button data-dir="right">→</button></div><button id="pullMode">Pull ${engine.pulls}</button><button id="undoMove">Undo</button><button id="restartMove">Restart</button>`;let pull=false;E.controls.querySelector("#pullMode").onclick=e=>{pull=!pull;e.currentTarget.classList.toggle("mode-active",pull)};E.controls.querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>{const m={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[b.dataset.dir];crateMove(...m,pull);pull=false;E.controls.querySelector("#pullMode").classList.remove("mode-active")});E.controls.querySelector("#undoMove").onclick=undoCrate;E.controls.querySelector("#restartMove").onclick=()=>initEngine(selected)}
function undoCrate(){if(engine.motion||!running||lessonInputBlocked()||actionGuide.stepId==="move")return;const raw=engine.history.pop();if(!raw)return announce("Nothing to undo.");const from=cratePose(),s=JSON.parse(raw);Object.assign(engine,s);engine.motion=null;engine.pendingComplete=null;playCrateCue("ui.click");beginCrateMotion(from);renderCrateControls();updateCrateStats();announce("Move undone.");if(actionGuide.stepId==="undo"&&crateLessonState()===lessonBefore&&engine.history.length===0){lessonBefore=null;actionGuide.accept("undo",{accepted:true});}else actionGuide.refresh()}
function updateCrateStats(){if(__cratePracticeActive&&selected>30)E.canvas.setAttribute("aria-label",window.WeightPlayCrateboundSortingCandidate.boardDescription(window.WonderI18n?.actualLocale?.()||document.documentElement.lang||"en",engine.boxes,engine.goals));text(E.statA,`${engine.moves}`);text(E.statB,`${engine.boxes.filter(b=>engine.goals.some(g=>g.x===b.x&&g.y===b.y&&(!__cratePracticeActive||g.seal===b.seal))).length}/${engine.goals.length}`);text(E.statC,`${engine.pulls}`);const pull=E.controls.querySelector("#pullMode");if(pull)pull.textContent=`Pull ${engine.pulls}`}
function crateGeometry(){const pad=16,w=engine.width||engine.size,h=engine.height||engine.size,follow=engine.floor&&!engine.overview,cell=follow?52*(view.scale||1):Math.min((view.w-pad*2)/w,(view.h-pad*2)/h);const pose=displayedCratePose().player,floor=engine.floor||[{x:0,y:0},{x:w-1,y:h-1}],anchor=(axis,span)=>{const min=Math.min(...floor.map(p=>p[axis])),max=Math.max(...floor.map(p=>p[axis])),lo=min-.65+span/2,hi=max+.65-span/2;return lo>=hi?(min+max)/2:Math.max(lo,Math.min(hi,pose[axis]))};return{cell,ox:follow?view.w/2-(anchor("x",view.w/cell)+.5)*cell:(view.w-cell*w)/2,oy:follow?view.h/2-(anchor("y",view.h/cell)+.5)*cell:(view.h-cell*h)/2}}
function cratePoseDocked(point,seal){return engine.goals.some(goal=>Math.abs(goal.x-point.x)<.08&&Math.abs(goal.y-point.y)<.08&&(!__cratePracticeActive||goal.seal===seal))}
function drawCrateSeal(seal,x,y,cell){if(!__cratePracticeActive||!['sun','moon'].includes(seal))return;ctx.save();ctx.fillStyle='#071326';ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,cell*.025);ctx.beginPath();ctx.arc(x+cell*.5,y+cell*.31,cell*.16,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.font=`bold ${Math.max(12,cell*.25)}px sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(seal==='sun'?'☀':'☾',x+cell*.5,y+cell*.31);ctx.restore()}
function crateCellHint(x,y){if(__cratePracticeActive&&selected>30){const box=engine.boxes.find(b=>b.x===x&&b.y===y),goal=engine.goals.find(g=>g.x===x&&g.y===y);if(box||goal)return window.WeightPlayCrateboundSortingCandidate.boardDescription(window.WonderI18n?.actualLocale?.()||document.documentElement.lang||"en",box?[box]:[],goal?[goal]:[])}const belt=engine.belts.find(item=>item.x===x&&item.y===y);if(!crateFloor(x,y)||cellHas(engine.walls,x,y))return"Rubble wall: Rux and cargo cannot pass.";if(cellHas(engine.ice,x,y))return"Ice rail: pushed cargo keeps sliding in the same direction until it leaves the ice or meets an obstacle.";if(belt)return`Storm belt: carries Rux one cell ${belt.dx>0?"right":belt.dx<0?"left":belt.dy>0?"down":"up"}. Follow the bright arrow.`;if(engine.gate?.x===x&&engine.gate?.y===y)return engine.gate.open?"Signal gate: open.":"Signal gate: stand on the signal switch to open it.";if(engine.switches.some(item=>item.x===x&&item.y===y))return"Signal switch: Rux must stand here to open the gate.";if(engine.goals.some(item=>item.x===x&&item.y===y))return"Cargo dock: place any rune crate here.";const box=crateAt(x,y);if(box)return box.linked?"Linked cargo: marked crates move together.":"Rune cargo: push it from behind, or use Pull when a charge is available.";return"Warehouse floor: Rux may walk here; rubble walls block both Rux and cargo."}
function drawCrate(){const{cell,ox,oy}=crateGeometry(),pose=displayedCratePose();ctx.fillStyle="#071326";ctx.fillRect(0,0,view.w,view.h);for(let y=0;y<(engine.height||engine.size);y++)for(let x=0;x<(engine.width||engine.size);x++){if(engine.floor&&!crateFloor(x,y))continue;ctx.fillStyle=x===0||y===0||x===engine.size-1||y===engine.size-1||cellHas(engine.walls,x,y)?"#24354b":"#102e45";ctx.fillRect(ox+x*cell+1,oy+y*cell+1,cell-2,cell-2)}engine.ice.forEach(p=>drawSprite(2,ox+p.x*cell,oy+p.y*cell,cell,cell));engine.belts.forEach(p=>{drawSprite(5,ox+p.x*cell,oy+p.y*cell,cell,cell);const cx=ox+(p.x+.5)*cell,cy=oy+(p.y+.5)*cell,dx=p.dx*cell*.24,dy=p.dy*cell*.24;ctx.save();ctx.strokeStyle="#fff7a8";ctx.fillStyle="#fff7a8";ctx.shadowColor="#ffce45";ctx.shadowBlur=Math.max(5,cell*.1);ctx.lineWidth=Math.max(3,cell*.065);ctx.lineCap="round";ctx.beginPath();ctx.moveTo(cx-dx,cy-dy);ctx.lineTo(cx+dx,cy+dy);ctx.stroke();const angle=Math.atan2(dy,dx);ctx.beginPath();ctx.moveTo(cx+dx,cy+dy);ctx.lineTo(cx+dx-Math.cos(angle-.65)*cell*.18,cy+dy-Math.sin(angle-.65)*cell*.18);ctx.lineTo(cx+dx-Math.cos(angle+.65)*cell*.18,cy+dy-Math.sin(angle+.65)*cell*.18);ctx.closePath();ctx.fill();ctx.restore()});engine.goals.forEach(p=>{drawSprite(7,ox+p.x*cell,oy+p.y*cell,cell,cell,.92);drawCrateSeal(p.seal,ox+p.x*cell,oy+p.y*cell,cell)});engine.switches.forEach(p=>drawSprite(6,ox+p.x*cell+cell*.15,oy+p.y*cell+cell*.15,cell*.7,cell*.7));if(engine.gate)drawSprite(engine.gate.open?4:3,ox+(engine.gate.x-.12)*cell,oy+(engine.gate.y-.12)*cell,cell*1.24,cell*1.24);engine.boxes.forEach((b,i)=>{const shown=pose.boxes[i]||b,x=ox+shown.x*cell,y=oy+shown.y*cell,docked=cratePoseDocked(shown,b.seal);drawSprite(docked?1:0,x,y,cell,cell);drawCrateSeal(b.seal,x,y,cell);if(b.linked){ctx.strokeStyle="#ff71dc";ctx.lineWidth=3;ctx.strokeRect(x+cell*.13,y+cell*.13,cell*.74,cell*.74)}ctx.fillStyle="#fff";ctx.font=`bold ${cell*.2}px sans-serif`;ctx.textAlign="center";ctx.fillText(String(i+1),x+cell*.5,y+cell*.82)});const px=ox+pose.player.x*cell,py=oy+pose.player.y*cell;if(art.ready&&art.hero.naturalWidth)ctx.drawImage(art.hero,px-cell*.06,py-cell*.12,cell*1.12,cell*1.12)}

const mosaicPatternCodes=["cfdce20","abbe6a8","9333f70","0298e00","8d5df00","5079f7ffce9f0","cffdf3e6c7000","96aae6f7aae48","104860a7cfbf0","01d993e7cf840","c3d3013cffdffd00","383e7effbf7a7e7e","e3ff3cfe763c3c00","897a3deffe3d5ab9","162468103c7c7e38","000ce769cf73bfe779fc7f800","61fa7008003f3bffefff00080","1c07c3f1fedfff77f8fc7f0ec","e3fff1e1fc3b0fd3f27816000","eb4836a694e4e000baa01d8ac","1209a5904c249fc1f0f67f0fc","0014e719ce738fe7b9bf7fa00","a1f9700400bf3dfff7ff00040","0407a3f1feefffb7f8fc1f0f4","e0fff1e07c3d0fc3f1781a001","569207b4fa8f9f3b3e6555bfa28ea165eda0","6062a1bd5edcb5023edcd8ac1c13b6d84029","00010078e79f79e59e7de7fc7fe3fe040004","d0ff2f0020004601b8ffbfff7fff7f008000","0200f41f8bfc77eff7fff7fe2fc3ec3fd3fc"];
const beginnerMosaics=[["010","111","010"],["0110","1111","0110","0110"],["0110","1110","0110","1111"],["01110","11011","11111","01110","00100"],["01110","11011","10101","11111","01010"]].map(pattern=>pattern.map(row=>[...row].map(bit=>bit==="1")));
function mosaicPattern(stage){if(stage<=beginnerMosaics.length)return beginnerMosaics[stage-1].map(row=>[...row]);const size=stage<=10?7:stage<=15?8:stage<=25?10:12,bits=[...mosaicPatternCodes[stage-1]].flatMap(value=>parseInt(value,16).toString(2).padStart(4,"0").split("").map(bit=>bit==="1"));return Array.from({length:size},(_,y)=>bits.slice(y*size,(y+1)*size))}
function clues(line){const a=[];let n=0;line.forEach((v,i)=>{if(v)n++;if((!v||i===line.length-1)&&n){a.push(n);n=0}});return a.length?a:[0]}
function initMosaic(stage){const solution=mosaicPattern(stage),size=solution.length;engine={kind:"mosaic",solution,size,cells:Array.from({length:size},()=>Array(size).fill(0)),mode:1,moves:0,mistakes:0,history:[],cursor:{x:0,y:0}};E.controls.innerHTML=`<button id="paintMode" class="mode-active">${localCopy("paint","Paint")}</button><button id="markMode">${localCopy("mark","Mark ×")}</button><button id="mosaicUndo">${localCopy("undo","Undo")}</button><button id="mosaicHint">${localCopy("hint","Hint")}</button><button id="mosaicReset">${localCopy("restart","Restart")}</button>`;E.controls.querySelector("#paintMode").onclick=()=>setMosaicMode(1);E.controls.querySelector("#markMode").onclick=()=>setMosaicMode(2);E.controls.querySelector("#mosaicUndo").onclick=undoMosaic;E.controls.querySelector("#mosaicHint").onclick=hintMosaic;E.controls.querySelector("#mosaicReset").onclick=()=>initEngine(selected);if(E.canvas){E.canvas.tabIndex=0;E.canvas.setAttribute("aria-label",localCopy("canvas","Nonogram mosaic board"));}updateMosaicStats()}
function setMosaicMode(mode){const id=actionGuide.stepId;if(id&&mode!==(id==="paint"?1:2))return;engine.mode=mode;E.controls.querySelector("#paintMode").classList.toggle("mode-active",mode===1);E.controls.querySelector("#markMode").classList.toggle("mode-active",mode===2);actionGuide.refresh()}
function mosaicCell(x,y){if(!running||lessonInputBlocked()||x<0||y<0||x>=engine.size||y>=engine.size)return;const id=actionGuide.stepId,target=mosaicLessonCell();if(target&&(x!==target.x||y!==target.y||engine.mode!==target.value||engine.cells[y][x]!==0))return;engine.history.push({x,y,v:engine.cells[y][x]});const next=engine.cells[y][x]===engine.mode?0:engine.mode;engine.cells[y][x]=next;engine.moves++;if(next===1&&!engine.solution[y][x]){engine.mistakes++;announce(localCopy("conflict","That cell conflicts with the clues."))}updateMosaicStats();if(id&&engine.cells[y][x]===target.value)actionGuide.accept(id,{accepted:true});checkMosaic()}
function undoMosaic(){if(actionGuide.active||lessonInputBlocked())return;const s=engine.history.pop();if(!s)return announce(localCopy("nothingToUndo","Nothing to undo."));engine.cells[s.y][s.x]=s.v;engine.moves=Math.max(0,engine.moves-1);updateMosaicStats()}
function hintMosaic(){if(actionGuide.active||lessonInputBlocked())return;for(let y=0;y<engine.size;y++)for(let x=0;x<engine.size;x++)if(engine.solution[y][x]&&engine.cells[y][x]!==1){engine.history.push({x,y,v:engine.cells[y][x]});engine.cells[y][x]=1;engine.moves++;updateMosaicStats();announce(localCopy("hintApplied","Hint: one certain cell was painted."));checkMosaic();return}announce(localCopy("allVisible","Every filled cell is already visible."))}
function checkMosaic(){for(let y=0;y<engine.size;y++)for(let x=0;x<engine.size;x++)if(Boolean(engine.cells[y][x]===1)!==engine.solution[y][x])return;complete({a:localCopy("marks","{n} marks",{n:engine.moves}),b:localCopy("errors","{n} errors",{n:engine.mistakes}),c:`${engine.size}×${engine.size}`})}
function updateMosaicStats(){text(E.statA,`${engine.moves}`);text(E.statB,`${engine.mistakes}`);const done=engine.cells.flat().filter(v=>v===1).length,target=engine.solution.flat().filter(Boolean).length;text(E.statC,`${done}/${target}`)}
function mosaicGeometry(){const s=engine.size,rowClues=engine.solution.map(clues),columnClues=Array.from({length:s},(_,x)=>clues(engine.solution.map(row=>row[x]))),maxRows=Math.max(...rowClues.map(list=>list.length)),maxColumns=Math.max(...columnClues.map(list=>list.length)),clueStep=Math.max(15,Math.min(22,Math.min(view.w,view.h)/34)),left=Math.min(118,Math.max(42,maxRows*clueStep+14)),top=Math.min(118,Math.max(34,maxColumns*clueStep+10)),pad=10,lessonSpace=actionGuide.active?lessonHost.getBoundingClientRect().height+8:0,cell=Math.max(1,Math.min((view.w-left-pad*2)/s,(view.h-lessonSpace-top-pad*2)/s)),puzzleWidth=left+cell*s,puzzleHeight=top+cell*s,ox=(view.w-puzzleWidth)/2+left,oy=lessonSpace+(view.h-lessonSpace-puzzleHeight)/2+top;return{s,rowClues,columnClues,cell,ox,oy,top,left,clueStep}}
function drawMosaicSprite(index,x,y,cell){const column=index%4,row=Math.floor(index/4),centerOffsetX=[.028,.011,-.007,-.023][column]||0,centerOffsetY=row?-.042:.043;drawSprite(index,x-centerOffsetX*cell,y-centerOffsetY*cell,cell,cell)}
function drawMosaic(){const {s,rowClues,columnClues,cell,ox,oy,clueStep}=mosaicGeometry(),fontSize=Math.max(13,Math.min(20,cell*.31)),palette=["#ffe27a","#78e7ff","#d7a3ff","#8ff0bd"];ctx.fillStyle="#071326";ctx.fillRect(0,0,view.w,view.h);ctx.textBaseline="middle";ctx.font=`bold ${fontSize}px sans-serif`;for(let y=0;y<s;y++){const list=rowClues[y],widths=list.map(value=>ctx.measureText(String(value)).width),total=widths.reduce((sum,width)=>sum+width,0)+(list.length-1)*7;let cursor=ox-10-total;ctx.textAlign="left";list.forEach((value,index)=>{ctx.fillStyle=palette[index%palette.length];ctx.fillText(String(value),cursor,oy+(y+.5)*cell);cursor+=widths[index]+7})}for(let x=0;x<s;x++){const list=columnClues[x],start=oy-7-(list.length-1)*clueStep;ctx.textAlign="center";list.forEach((value,index)=>{ctx.fillStyle=palette[index%palette.length];ctx.fillText(String(value),ox+(x+.5)*cell,start+index*clueStep)})}const filledIndex=1+(selected-1)%4;for(let y=0;y<s;y++)for(let x=0;x<s;x++){const v=engine.cells[y][x],index=v===1?filledIndex:v===2?5:0;drawMosaicSprite(index,ox+x*cell,oy+y*cell,cell)}
 const marked=mosaicLessonCell();
 if(marked){
  ctx.save();ctx.strokeStyle="#ffdc75";ctx.lineWidth=4;ctx.strokeRect(ox+marked.x*cell+2,oy+marked.y*cell+2,cell-4,cell-4);ctx.restore();
 }
}

function breakerStageRules(stage){
  const chapter=chapterFor(stage),variant=(stage-1)%5,pressure=chapter===4||stage>=29;
  const hazardCount=chapter===5?(stage>=30?3:stage>=28?2:1):0;
  const opening=chapter===0?[{},{twinStart:true},{moving:true},{chain:true},{speedSurge:true}][variant]:{};
  return{
    chapter,variant,split:chapter===1,moving:Boolean(opening.moving)||chapter===2||chapter>=4&&variant%2===0,gravity:chapter===4||stage===30,
    wind:chapter>=1?[0,-.038,.038,-.062,.062][variant]:0,twinStart:Boolean(opening.twinStart)||(chapter===1&&variant<=1)||(chapter===2||chapter===3)&&variant===1,chain:Boolean(opening.chain)||chapter>=2&&variant===3,speedSurge:Boolean(opening.speedSurge)||chapter>=3&&variant===4,
    descent:pressure?{interval:chapter===4?9-variant*.5:stage===29?7.5:6.8,max:5,elapsed:0,count:0,dangerY:.76}:null,
    hazards:Array.from({length:hazardCount},(_,index)=>({index,r:stage>=30?.037:.034,orbit:stage===26?0:.105+(index%2)*.035,phase:(Math.PI*2*index)/Math.max(1,hazardCount),speed:(index%2?-1:1)*(.42+stage*.012)})),
    objective:C.ruleObjectives?.[chapter]||C.objective
  }
}
function breakerFormationCell(stage,x,y,rows){
  if(stage===1)return(x+y)%3!==0;
  const chapter=chapterFor(stage),variant=(stage-1)%5,centre=Math.abs(x-3.5),mid=Math.abs(y-(rows-1)/2);
  if(chapter===0)return[centre<=2.6-y*.35,(x+y)%2===0||y===rows-1,!(x>1&&x<6&&y>0&&y<rows-1),centre+mid<=4.6,(x<2||x>5)||y%2===0][variant];
  if(chapter===1)return[(x+y)%3!==1,centre>1.1||y%2===0,(x%3!==1)||y===rows-1,centre<=1.6+y*.42,(x<3||x>4)||y%3===0][variant];
  if(chapter===2)return[(y%2===0)||(x+variant)%3===0,(x+y)%4!==variant%4,centre>1.2||y%3===0,x%2===variant%2||y===rows-1,centre+mid<=5.1][variant];
  if(chapter===3)return[(x+y)%3!==0,centre>1.2||y%2===0,x<2||x>5||y%3===0,centre<=2.6||y===0||y===rows-1,(x%3!==1)||mid<1.1][variant];
  if(chapter===4)return[(x+y)%3!==2,centre>1.1||y%2===0,x%2===0||y===rows-1,centre+mid<=5.2,(x<3||x>4)||y%3===0][variant];
  return[(x+y)%3!==1,centre>1.2||y%2===0,x<2||x>5||mid<1.2,centre+mid<=5,(x%3!==1)||y===0||y===rows-1][variant]
}
function breakerHazardKeepsBlockClear(stage,x,y){
  const hazards=breakerStageRules(stage).hazards;if(!hazards.length)return true;
  const blockX=.08+x*.105+.0475,blockY=.08+y*.055+.0215;
  return hazards.every(hazard=>{
    const samples=hazard.orbit?24:1;
    for(let sample=0;sample<samples;sample++){
      const angle=hazard.phase+(Math.PI*2*sample)/samples;
      const hazardX=hazard.orbit?.5+Math.cos(angle)*hazard.orbit:.5;
      const hazardY=hazard.orbit?.48+Math.sin(angle)*hazard.orbit*.72:.47;
      if(Math.abs(blockX-hazardX)<.084&&Math.abs(blockY-hazardY)<.05)return false
    }
    return true
  })
}
function breakerLayout(stage){
  const rows=4+Math.min(4,Math.floor((stage-1)/5)),cols=8,chapter=chapterFor(stage),blocks=[];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    if(!breakerFormationCell(stage,x,y,rows)||!breakerHazardKeepsBlockClear(stage,x,y))continue;
    const mirror=chapter===3&&(x*2+y+stage)%7===0,phase=chapter===5&&(x*2+y+stage)%9===0;
    const armored=!mirror&&(x*3+y*5+stage)%7===0,hp=mirror?1:1+(armored?1:0);
    blocks.push({x,y,hp,max:hp,mirror,phase,spawned:false})
  }
  return blocks
}
function breakerBreakableBlocks(){return engine.blocks.filter(block=>block.hp>0&&!block.mirror)}
function breakerHazardPosition(hazard,time=engine.time){
  if(!hazard.orbit)return{x:.5,y:.47};
  const angle=hazard.phase+time*hazard.speed;
  return{x:.5+Math.cos(angle)*hazard.orbit,y:.48+Math.sin(angle)*hazard.orbit*.72}
}
function breakerSpawnPressureRow(){
  const descent=engine.rules.descent;if(!descent||descent.count>=descent.max)return;
  engine.blocks.filter(block=>block.hp>0).forEach(block=>{block.y+=1});
  if(engine.blocks.some(block=>block.hp>0&&!block.mirror&&.08+block.y*.055+.043>=descent.dangerY)){
    engine.lives=0;return fail(C.pressureFail||C.fail)
  }
  const row=descent.count,variant=engine.rules.variant;
  for(let x=0;x<8;x++){
    if((x+row+variant)%3===0)continue;
    const armored=(x+row+engine.stage)%5===0,hp=armored?2:1;
    engine.blocks.push({x,y:0,hp,max:hp,mirror:false,phase:engine.chapter===5&&(x+row)%4===0,spawned:true})
  }
  descent.count++;descent.elapsed=0;
  announce((C.pressureAdvance||"Crystal wall advanced — {n} shifts remain.").replace("{n}",String(descent.max-descent.count)))
}
function initBreaker(stage){
  const rules=breakerStageRules(stage);
  const balls=[{x:.5,y:.78,vx:.42,vy:-.86,r:.012,trail:[]}];if(rules.twinStart)balls.push({x:.5,y:.78,vx:-.42,vy:-.86,r:.012,trail:[]});
  engine={kind:"breaker",paddle:{x:.5,w:stage<6?.25:.19},balls,blocks:breakerLayout(stage),lives:3,score:0,combo:0,bestCombo:0,time:0,accum:0,stage,chapter:rules.chapter,rules,launched:false,splitAwarded:0,particles:[],impactFlash:0};
  text(E.objective,rules.objective);
  if(stage===1&&C.id==="animal-prism-breakers")announce(C.firstServeHint||"");
  E.controls.innerHTML=`<button id="launchBall" class="primary">Launch</button><button id="moveLeft">← Move</button><button id="moveRight">Move →</button><button id="breakerRestart">Restart</button>`;
  E.controls.querySelector("#launchBall").onclick=launchBreaker;for(const [id,key] of [["moveLeft","keyLeft"],["moveRight","keyRight"]]){const node=$(id);node.onpointerdown=e=>{if(lessonInputBlocked())return;node.setPointerCapture?.(e.pointerId);engine[key]=true;};for(const type of ["pointerup","pointercancel","lostpointercapture"])node.addEventListener(type,()=>{engine[key]=false;});}E.controls.querySelector("#breakerRestart").onclick=()=>initEngine(selected);updateBreakerStats()
}
function breakerImpact(x,y,color="#75f7ff",cue="impact.soft",visualManaged=false){if(C.id==="animal-prism-breakers")playPrismCue(cue);const reduced=C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt?.reducedMotion?.();if(reduced)engine.impactFlash=0;else engine.impactFlash=Math.min(.35,engine.impactFlash+.14);if(visualManaged&&C.id==="animal-prism-breakers")return;if(C.id==="animal-prism-breakers"&&!reduced){engine.particles.splice(0,Math.max(0,engine.particles.length+7-56));for(let index=0;index<7;index++){const spread=(index-3)/3,speed=.0045+(index%3)*.0012;engine.particles.push({x,y,vx:spread*speed,vy:.006+Math.abs(spread)*.002,life:.28+index%3*.055,color,size:1.6+index%2*.8})}}else if(!reduced)for(let index=0;index<7;index++){const spread=(index-3)/3,speed=.0045+(index%3)*.0012;engine.particles.push({x,y,vx:spread*speed,vy:.006+Math.abs(spread)*.002,life:.28+index%3*.055,color,size:1.6+index%2*.8})}}
// Prism mirrors reflect from the contacted face and remain solid.
function resolvePrismMirrorFace(ball, bx, by, bw, bh, fromX, fromY){
  const left=bx-ball.r,right=bx+bw+ball.r,top=by-ball.r,bottom=by+bh+ball.r;
  const dx=ball.x-fromX, dy=ball.y-fromY, eps=1e-5;
  const faces=[
    {axis:"x", pos:left, sign:-1, velocity:dx, old:fromX, ortho:fromY, orthDelta:dy, lo:top, hi:bottom},
    {axis:"x", pos:right, sign:1, velocity:dx, old:fromX, ortho:fromY, orthDelta:dy, lo:top, hi:bottom},
    {axis:"y", pos:top, sign:-1, velocity:dy, old:fromY, ortho:fromX, orthDelta:dx, lo:left, hi:right},
    {axis:"y", pos:bottom, sign:1, velocity:dy, old:fromY, ortho:fromX, orthDelta:dx, lo:left, hi:right}
  ];
  const entries=faces.filter(f=>f.velocity*f.sign<0).map(f=>{
    const t=(f.pos-f.old)/f.velocity,v=f.ortho+f.orthDelta*t;
    return {...f,t,valid:t>=0&&t<=1&&v>=f.lo-eps&&v<=f.hi+eps}
  }).filter(f=>f.valid).sort((a,b)=>b.t-a.t);
  const nearest=faces.slice().sort((a,b)=>Math.abs(ball[a.axis]-a.pos)-Math.abs(ball[b.axis]-b.pos));
  const face=entries[0]||nearest[0];
  ball[face.axis]=face.pos+face.sign*eps;
  const velocity=face.axis==='x'?'vx':'vy';
  if(ball[velocity]*face.sign>=0)return false;
  ball[velocity]*=-1;
  return true;
}
function updateBreakerStep(dt){
  if(actionGuide.active&&lessonInputBlocked())return;
  if(!actionGuide.active)engine.time+=dt;
  const shift=(Number(Boolean(engine.keyRight))-Number(Boolean(engine.keyLeft)))*dt*.65;if(shift)breakerPaddle(engine.paddle.x+shift);
  if(!engine.launched){if(C.id==="animal-prism-breakers")for(const ball of engine.balls)ball.x=engine.paddle.x;else engine.balls[0].x=engine.paddle.x;return}
  const descent=engine.rules.descent;if(descent){descent.elapsed+=dt;if(descent.elapsed>=descent.interval){breakerSpawnPressureRow();if(!running)return}}
  for(const ball of [...engine.balls]){
    if(engine.rules.gravity){const dx=.5-ball.x,dy=.46-ball.y,d2=Math.max(.01,dx*dx+dy*dy);ball.vx+=dx/d2*dt*.0025;ball.vy+=dy/d2*dt*.0018}
    if(engine.rules.wind)ball.vx=Math.max(-.9,Math.min(.9,ball.vx+engine.rules.wind*dt));
    const preMirrorX=ball.x,preMirrorY=ball.y;
    ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;ball.trail=ball.trail||[];ball.trail.push({x:ball.x,y:ball.y,life:.22});if(ball.trail.length>10)ball.trail.shift();for(const point of ball.trail)point.life-=dt;
    if(ball.x<ball.r){ball.x=ball.r;ball.vx=Math.abs(ball.vx)}if(ball.x>1-ball.r){ball.x=1-ball.r;ball.vx=-Math.abs(ball.vx)}if(ball.y<ball.r){ball.y=ball.r;ball.vy=Math.abs(ball.vy)}
    for(const hazard of engine.rules.hazards){const point=breakerHazardPosition(hazard),dx=(ball.x-point.x)*view.w,dy=(ball.y-point.y)*view.h,radius=(ball.r+hazard.r)*view.w;if(dx*dx+dy*dy<radius*radius){breakerImpact(point.x,point.y,"#ff567d");engine.lives=0;return fail(C.hazardFail||C.fail)}}
    if(ball.vy>0&&ball.y>.88&&ball.y<.93&&Math.abs(ball.x-engine.paddle.x)<engine.paddle.w/2+ball.r){const hit=(ball.x-engine.paddle.x)/(engine.paddle.w/2);ball.y=.88;ball.vy=-Math.max(.78,Math.abs(ball.vy));ball.vx=Math.max(-.72,Math.min(.72,ball.vx*.45+hit*.54));playPrismCue("sport.bounce");engine.combo=0}
    for(const block of engine.blocks){
      if(block.hp<=0)continue;const shift=engine.rules.moving?Math.sin(engine.time*1.4+block.y*.9)*.022:0,bx=.08+block.x*.105+shift,by=.08+block.y*.055,bw=.095,bh=.043,shielded=block.phase&&Math.sin(engine.time*3+block.x)<0;
      if(ball.x+ball.r>bx&&ball.x-ball.r<bx+bw&&ball.y+ball.r>by&&ball.y-ball.r<by+bh){
        if(C.id==="animal-prism-breakers"&&block.mirror){
          const x=Math.max(bx,Math.min(bx+bw,ball.x)),y=Math.max(by,Math.min(by+bh,ball.y));
          if(resolvePrismMirrorFace(ball,bx,by,bw,bh,preMirrorX,preMirrorY)){
            window.PrismBreakerBattleArt?.impact?.({x,y,block:{x:bx,y:by,w:bw,h:bh},shattered:false,kind:"mirror"});
            breakerImpact(x,y,"#70edff","impact.soft",window.PrismBreakerBattleArt?.canRender?.()===true);
          }
          break;
        }
        const contactX=Math.max(bx,Math.min(bx+bw,ball.x)),contactY=ball.vy>=0?by:by+bh;let visualManaged=false,impactColor="#70edff",impactCue="impact.soft";if(block.mirror||shielded){ball.vx*=-1;if(C.id==="animal-prism-breakers"){window.PrismBreakerBattleArt?.impact?.({x:contactX,y:contactY,block:{x:bx,y:by,w:bw,h:bh},shattered:false,kind:block.mirror?"mirror":"shield"});visualManaged=window.PrismBreakerBattleArt?.canRender?.()===true}}else{block.hp--;engine.score+=100+engine.combo*10;engine.combo++;engine.bestCombo=Math.max(engine.bestCombo,engine.combo);if(block.hp<=0&&engine.rules.chain){const neighbour=engine.blocks.find(other=>other.hp>0&&!other.mirror&&Math.abs(other.x-block.x)+Math.abs(other.y-block.y)===1);if(neighbour){neighbour.hp--;engine.score+=70;const nx=.08+neighbour.x*.105+(engine.rules.moving?Math.sin(engine.time*1.4+neighbour.y*.9)*.022:0),ny=.08+neighbour.y*.055;window.PrismBreakerBattleArt?.impact?.({x:nx+.0475,y:ny+.0215,block:{x:nx,y:ny,w:.095,h:.043},shattered:neighbour.hp<=0,kind:"chain"});breakerImpact(nx+.0475,ny+.0215,"#ffe46b",neighbour.hp<=0?"impact.glass":"impact.soft",window.PrismBreakerBattleArt?.canRender?.()===true);announce("Prism chain shattered an adjacent crystal!")}}if(block.hp<=0){impactColor="#ffe46b";impactCue="impact.glass"}if(C.id==="animal-prism-breakers"){window.PrismBreakerBattleArt?.impact?.({x:contactX,y:contactY,block:{x:bx,y:by,w:bw,h:bh},shattered:block.hp<=0,kind:"orb"});visualManaged=window.PrismBreakerBattleArt?.canRender?.()===true}if(block.hp<=0&&engine.rules.speedSurge){const speed=Math.hypot(ball.vx,ball.vy),scale=Math.min(1.12,1.18/Math.max(.01,speed));ball.vx*=scale;ball.vy*=scale;announce("Surge crystal accelerated the light orb!")}if(engine.rules.split&&engine.combo>=8+engine.splitAwarded*8&&engine.balls.length<3){engine.splitAwarded++;engine.balls.push({...ball,vx:-ball.vx,vy:ball.vy,trail:[]});announce("Split Spectrum created another light orb!")}}breakerImpact(contactX,contactY,impactColor,impactCue,visualManaged);ball.vy*=-1;ball.y+=ball.vy*.012;break
      }
    }
  }
  const missedBalls=engine.balls.filter(ball=>ball.y>=1.05);for(const ball of missedBalls)window.dispatchEvent(new CustomEvent("weightplay:breaker-orb-miss",{detail:{gameId:C.id,stage:engine.stage,ballX:ball.x,paddleX:engine.paddle.x,livesAfter:Math.max(0,engine.lives-(missedBalls.length===engine.balls?1:0))}}));engine.balls=engine.balls.filter(ball=>ball.y<1.05);if(!engine.balls.length){engine.lives--;if(engine.lives<=0)return fail(C.fail);engine.balls=[{x:engine.paddle.x,y:.78,vx:.42,vy:-.86,r:.012,trail:[]}];if(engine.rules.twinStart)engine.balls.push({x:engine.paddle.x,y:.78,vx:-.42,vy:-.86,r:.012,trail:[]});engine.launched=false;engine.combo=0;announce("Orb lost. Launch the next light orb.")}
  engine.impactFlash=Math.max(0,engine.impactFlash-dt*2.8);for(const particle of engine.particles){particle.x+=particle.vx*dt*60;particle.y+=particle.vy*dt*60;particle.vy+=dt*.035;particle.life-=dt}engine.particles=engine.particles.filter(particle=>particle.life>0);
  if(!breakerBreakableBlocks().length)complete({score:engine.score,a:`${engine.score} pts`,b:`${engine.bestCombo} combo`,c:`${engine.lives} lives`});updateBreakerStats()
}
function updateBreaker(dt){engine.accum=Math.min(.1,engine.accum+dt);while(engine.accum>=1/120&&running){updateBreakerStep(1/120);engine.accum-=1/120}}
function updateBreakerStats(){text(E.statA,`${engine.score}`);text(E.statB,`${breakerBreakableBlocks().length}`);text(E.statC,`${engine.lives}`)}
// Preview only the opening leg; stop at a brick or the first threat.
function drawPrismServeGuide(w,h){
  if(C.id!=="animal-prism-breakers"||engine.launched||!engine.rules.hazards.length)return;
  const rules=engine.rules, dt=1/120;
  for(const orb of engine.balls){
    let x=engine.paddle.x,y=orb.y,vx=orb.vx,vy=orb.vy,threat=false;
    const points=[[x,y]];
    for(let step=1;step<=60;step++){
      const time=engine.time+step*dt;
      if(rules.gravity){const dx=.5-x,dy=.46-y,d2=Math.max(.01,dx*dx+dy*dy);vx+=dx/d2*dt*.0025;vy+=dy/d2*dt*.0018}
      if(rules.wind)vx=Math.max(-.9,Math.min(.9,vx+rules.wind*dt));
      x+=vx*dt;y+=vy*dt;
      if(x<orb.r){x=orb.r;vx=Math.abs(vx)}
      else if(x>1-orb.r){x=1-orb.r;vx=-Math.abs(vx)}
      if(y<orb.r){y=orb.r;vy=Math.abs(vy)}
      points.push([x,y]);
      threat=rules.hazards.some(mine=>{const p=breakerHazardPosition(mine,time);return Math.hypot((x-p.x)*w,(y-p.y)*h)<(orb.r+mine.r)*w});
      if(threat||engine.blocks.some(b=>{
        if(b.hp<=0)return false;
        const bx=.08+b.x*.105+(rules.moving?Math.sin(time*1.4+b.y*.9)*.022:0),by=.08+b.y*.055;
        return x+orb.r>bx&&x-orb.r<bx+.095&&y+orb.r>by&&y-orb.r<by+.043
      }))break;
    }
    ctx.save();ctx.globalAlpha=.88;ctx.strokeStyle=threat?"#ff9aaf":"#a3edff";ctx.lineWidth=Math.max(1.5,w*.004);ctx.lineCap="round";ctx.setLineDash(threat?[2,5]:[5,5]);ctx.beginPath();
    points.forEach(([px,py],i)=>i?ctx.lineTo(w*px,h*py):ctx.moveTo(w*px,h*py));ctx.stroke();
    if(threat){const cx=x*w,cy=y*h,m=Math.max(4,w*.012);ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(cx-m,cy-m);ctx.lineTo(cx+m,cy+m);ctx.moveTo(cx+m,cy-m);ctx.lineTo(cx-m,cy+m);ctx.stroke()}
    ctx.restore();
  }
}
function drawBreaker(){
  const w=view.w,h=view.h;ctx.fillStyle="#050d22";ctx.fillRect(0,0,w,h);const grad=ctx.createRadialGradient(w*.5,h*.45,20,w*.5,h*.45,w*.6);grad.addColorStop(0,"#17265f");grad.addColorStop(1,"#050d22");ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);ctx.save();const prismReduced=C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt?.reducedMotion?.();ctx.globalAlpha=prismReduced ? .2 : .2+.08*Math.sin(engine.time*.8);ctx.strokeStyle="#7a9cff";ctx.lineWidth=1;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo((i/8)*w,0);ctx.lineTo(w*.5+(i-4)*18,h);ctx.stroke()}ctx.restore();if(C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt)window.PrismBreakerBattleArt.drawBackground(ctx,w,h,engine);
  if(engine.rules.gravity)drawSprite(7,w*.41,h*.37,w*.18,h*.18,.72);
  if(engine.rules.descent){const y=engine.rules.descent.dangerY*h,pulse=.65+.3*Math.sin(engine.time*5);ctx.save();ctx.strokeStyle=`rgba(255,77,119,${pulse})`;ctx.shadowColor="#ff355f";ctx.shadowBlur=12;ctx.lineWidth=Math.max(3,h*.006);ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(w*.04,y);ctx.lineTo(w*.96,y);ctx.stroke();ctx.restore()}
  for(const block of engine.blocks){if(block.hp<=0)continue;const shift=engine.rules.moving?Math.sin(engine.time*1.4+block.y*.9)*.022:0,x=(.08+block.x*.105+shift)*w,y=(.08+block.y*.055)*h,bw=.095*w,bh=.043*h,shielded=block.phase&&Math.sin(engine.time*3+block.x)<0,index=block.mirror?2:block.phase?3:block.hp>1?1:0;if(C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt)window.PrismBreakerBattleArt.drawBlock(ctx,x,y,bw,bh,block,shielded);else drawSprite(index,x-bw*.14,y-bh*.65,bw*1.28,bh*2.3,shielded?.55:1)}
  drawPrismServeGuide(w,h);
  for(const hazard of engine.rules.hazards){const point=breakerHazardPosition(hazard),cx=point.x*w,cy=point.y*h,radius=hazard.r*w,size=radius*2.9;drawSprite(7,cx-size/2,cy-size/2,size,size,.95);ctx.save();ctx.strokeStyle="#ff557c";ctx.shadowColor="#ff315e";ctx.shadowBlur=14;ctx.lineWidth=Math.max(3,w*.008);ctx.beginPath();ctx.arc(cx,cy,radius*1.18,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(cx-radius*.55,cy-radius*.55);ctx.lineTo(cx+radius*.55,cy+radius*.55);ctx.moveTo(cx+radius*.55,cy-radius*.55);ctx.lineTo(cx-radius*.55,cy+radius*.55);ctx.stroke();ctx.restore()}
  if(engine.balls.length>1)drawSprite(6,w*.44,h*.48,w*.12,h*.12,.65);const px=(engine.paddle.x-engine.paddle.w/2)*w,pw=engine.paddle.w*w,py=.875*h;if(C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt)window.PrismBreakerBattleArt.drawPaddle(ctx,px,py,pw,Math.max(42,h*.075));else drawSprite(4,px-pw*.12,py,pw*1.24,Math.max(42,h*.075));for(const ball of engine.balls){if(ball.trail?.length){ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ball.trail.forEach((point,index)=>index?ctx.lineTo(point.x*w,point.y*h):ctx.moveTo(point.x*w,point.y*h));ctx.strokeStyle="rgba(115,241,255,.38)";ctx.lineWidth=Math.max(4,w*.009);ctx.shadowColor="#60eaff";ctx.shadowBlur=14;ctx.stroke();ctx.restore()}if(C.id==="animal-prism-breakers"&&window.PrismBreakerBattleArt)window.PrismBreakerBattleArt.drawBall(ctx,ball.x*w,ball.y*h,Math.max(26,ball.r*w*3.4));else drawSprite(5,ball.x*w-Math.max(13,ball.r*w*1.7),ball.y*h-Math.max(13,ball.r*w*1.7),Math.max(26,ball.r*w*3.4),Math.max(26,ball.r*w*3.4))}if(C.id!=="animal-prism-breakers"||!window.PrismBreakerBattleArt?.reducedMotion?.())for(const particle of engine.particles){const size=(particle.size||2)*(1+particle.life*1.2);ctx.save();ctx.translate(particle.x*w,particle.y*h);ctx.rotate(Math.atan2(particle.vy,particle.vx)+Math.PI/2);ctx.globalAlpha=Math.max(0,particle.life/.45);ctx.fillStyle=particle.color;ctx.shadowColor=particle.color;ctx.shadowBlur=5;ctx.beginPath();ctx.moveTo(0,-size*1.7);ctx.lineTo(size*.65,size);ctx.lineTo(-size*.65,size);ctx.closePath();ctx.fill();ctx.restore()}if(engine.impactFlash>0&&(C.id!=="animal-prism-breakers"||!window.PrismBreakerBattleArt?.reducedMotion?.())){ctx.fillStyle=`rgba(156,245,255,${engine.impactFlash*.07})`;ctx.fillRect(0,0,w,h)}
}
function draw(){if(!engine?.kind)return;if(engine.kind==="crate")drawCrate();else if(engine.kind==="mosaic")drawMosaic();else drawBreaker()}

function update(dt){if(engine.kind==="crate")updateCrateMotion(dt);else if(engine.kind==="breaker")updateBreaker(dt)}
function pointerToCanvas(event){const r=E.canvas.getBoundingClientRect();return{x:(event.clientX-r.left)/r.width,y:(event.clientY-r.top)/r.height}}
function clearBreakerInput(){
  if(engine.kind!=="breaker")return;
  engine.aim=null;
  engine.keyLeft=engine.keyRight=false;
}
E.canvas.addEventListener("pointerdown",e=>{
  if(!running||lessonInputBlocked())return;
  if(engine.kind==="breaker"){
    if(engine.aim||e.button!==0)return;
    engine.aim={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,tap:!actionGuide.active&&!engine.launched};
  }
  if(e.isTrusted)E.canvas.setPointerCapture?.(e.pointerId);
  const p=pointerToCanvas(e);
  if(engine.kind==="crate"){const{cell,ox,oy}=crateGeometry(),x=Math.floor((p.x*view.w-ox)/cell),y=Math.floor((p.y*view.h-oy)/cell);announce(crateCellHint(x,y))}
  else if(engine.kind==="mosaic"){const {cell,ox,oy}=mosaicGeometry();mosaicCell(Math.floor((p.x*view.w-ox)/cell),Math.floor((p.y*view.h-oy)/cell))}
  else if(engine.kind==="breaker")breakerPaddle(p.x);
});
function trackBreakerAim(e){
  const aim=engine.aim;
  if(engine.kind!=="breaker"||!aim||aim.id!==e.pointerId)return;
  if(e.type==="pointerup")engine.aim=null;
  if(!running||lessonInputBlocked()){engine.aim=null;return}
  // Once dragged, returning to the start point cannot turn this gesture into a tap.
  if(Math.hypot(e.clientX-aim.x,e.clientY-aim.y)>8)aim.tap=false;
  const p=pointerToCanvas(e);
  breakerPaddle(p.x);
  if(e.type==="pointerup"&&aim.tap&&e.timeStamp-aim.start<=400&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1)launchBreaker();
}
E.canvas.addEventListener("pointermove",trackBreakerAim);
E.canvas.addEventListener("pointerup",trackBreakerAim);
for(const type of ["pointercancel","lostpointercapture"])E.canvas.addEventListener(type,e=>{
  if(engine.aim?.id===e.pointerId)engine.aim=null;
});
window.addEventListener("blur",clearBreakerInput);
document.addEventListener("keydown",e=>{if(screen!=="battle"||!running||lessonInputBlocked()||e.target?.closest?.("input,select,textarea,.wp-frame-popover"))return;const map={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};if(engine.kind==="crate"&&map[e.key]){e.preventDefault();crateMove(...map[e.key],e.shiftKey)}else if(engine.kind==="mosaic"&&e.target===E.canvas){
   // The Mosaic deduction adapter owns its existing keyboard cursor.
  }else if(engine.kind==="breaker"){if(e.key==="ArrowLeft"||e.key==="a")engine.keyLeft=true;if(e.key==="ArrowRight"||e.key==="d")engine.keyRight=true;if(e.key===" "&&!e.repeat&&!e.target?.closest?.("button")){e.preventDefault();launchBreaker();}}});document.addEventListener("keyup",e=>{if(engine.kind!=="breaker")return;if(e.key==="ArrowLeft"||e.key==="a")engine.keyLeft=false;if(e.key==="ArrowRight"||e.key==="d")engine.keyRight=false});document.addEventListener("visibilitychange",()=>{last=performance.now();if(document.hidden)clearBreakerInput();});
window.addEventListener("weightplay:interaction-state",()=>{if(lessonInputBlocked())clearBreakerInput();});
function selectStageForApp(index){const stage=Number(index);if(!Number.isInteger(stage)||stage<0||stage>=__crateStageCount())return false;centered=selected=stage+1;stageController?.refresh(stage);return true}
function startStageForApp(index){const stage=Number(index),number=stage+1;if(!Number.isInteger(stage)||stage<0||stage>=__crateStageCount()||number>save.unlocked)return false;centered=selected=number;stageController?.refresh(stage);enterStage(number);return true}
const productApp=Object.freeze({gameId:C.id,get stageCount(){return __crateStageCount()},selectedStage:()=>selected-1,highestUnlockedStage:()=>save.unlocked-1,stageProgress(index){const stage=Number(index),number=stage+1;if(!Number.isInteger(stage)||stage<0||stage>=__crateStageCount())return null;return Object.freeze({locked:number>save.unlocked,cleared:__cratePracticeActive?false:Boolean(save.cleared[number]),best:__cratePracticeActive?0:Number(save.best[number])||0})},selectStage:selectStageForApp,startStage:startStageForApp,attachStageController(controller){if(!controller||typeof controller.refresh!=="function")throw new TypeError("BLOCK_TRILOGY_STAGE_CONTROLLER_REQUIRED");stageController=controller;E.stageRail.dataset.wpStageCenterObserver="manual";controller.refresh(selected-1);return controller}});
window.WeightPlayBlockTrilogyApp=productApp;
async function activateCratePractice(){
  if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  const ready=await new Promise(resolve=>{let done=false;const timer=setTimeout(()=>finish(false),25000),observer=new MutationObserver(check);function finish(value){if(done)return;done=true;clearTimeout(timer);observer.disconnect();resolve(value)}function check(){const d=document.documentElement.dataset;if(E.loading?.hidden&&(d.wpGameEntryLoaderInstalled!=='true'||d.wpGameEntryLoaderActive!=='true'))finish(true);else if(document.querySelector('.wp-game-entry-loader[data-state="error"]'))finish(false)}observer.observe(document.documentElement,{attributes:true,attributeFilter:['hidden','class','data-wp-game-entry-loader-installed','data-wp-game-entry-loader-active'],childList:true,subtree:true});check()});
  if(!ready)return;
  if(C.id==='animal-mosaic-clues'||C.id==='animal-prism-breakers'){
    const {LocalPractice}=await import('./game-local-practice.mjs?wp-media=070e1f0cf7e3c9ed');
    __cratePracticeAdapter=LocalPractice;
    await LocalPractice.register({
      gameId:C.id,stageIds:Array.from({length:30},(_,i)=>i+1),
      enable(enabled){
        __cratePracticeActive=enabled;
        save={unlocked:enabled?30:1,cleared:{},best:{}};
        selected=centered=1;
        const badge=document.querySelector('[data-wp-local-practice]');
        if(badge)Object.assign(badge.style,{top:'0',padding:'0 4px',lineHeight:'11px'});
        if(!enabled){stopLoop();show('main');}
        updateProgress();renderRail();
      },
      startStage:id=>startStage(Number(id),true)
    });
    return;
  }
  const [{LocalPractice}]=await Promise.all([import('./game-local-practice.mjs?wp-media=070e1f0cf7e3c9ed'),import('../games/animal-cratebound/sorting-deck-candidate.js?v=20261028-sorting12&wp-media=2d88a48f6acf671e')]);
  if(!await LocalPractice.ready||!window.WeightPlayCrateboundSortingCandidate)return;
  __cratePracticeAdapter=LocalPractice;
  __crateLaunchBusy=true;
  try{await LocalPractice.register({gameId:'animal-cratebound',stageIds:Array.from({length:30},(_,i)=>String(i+1)),
    enable(enabled){
      if(enabled){if(!__crateOriginalSave){__crateOriginalSave=save;__crateOriginalCanvasLabel=E.canvas.getAttribute('aria-label');}save={unlocked:30,cleared:{},best:{}};__cratePracticeActive=true;document.body.dataset.wpCrateboundPractice='';selected=centered=1;}
      else{__cratePracticeActive=false;delete document.body.dataset.wpCrateboundPractice;stopLoop();E.goalValue.hidden=false;const badge=document.querySelector('[data-wp-local-practice]');if(badge)badge.hidden=true;if(__crateOriginalSave)save=__crateOriginalSave;if(__crateOriginalCanvasLabel===null)E.canvas.removeAttribute('aria-label');else E.canvas.setAttribute('aria-label',__crateOriginalCanvasLabel);selected=centered=Math.min(30,save.unlocked);show('main');}
      updateProgress();renderRail();window.dispatchEvent(new Event('weightplay:cratebound-practice-change'));
    },
    startStage(id){const n=Number(id);if(!__cratePracticeActive||!Number.isInteger(n)||n<1||n>30)return false;startStage(n,true);return true;}
  });}finally{__crateLaunchBusy=false;}
}
if(__cratePracticeRequested)void activateCratePractice().catch(()=>{announce('Local practice unavailable');});
E.start.onclick=()=>show("stage");E.stageBack.onclick=()=>show("main");E.battleBack.onclick=()=>{if(!running)return show("stage");(__wpNotifyMeasurement(), E.leave.hidden=false);stopLoop()};E.leaveContinue.onclick=()=>{(__wpNotifyMeasurement(), E.leave.hidden=true);running=true;last=performance.now();loop(last)};E.leaveStage.onclick=()=>show("stage");E.battleHelp.onclick=()=>{(__wpNotifyMeasurement(), E.help.hidden=false);stopLoop()};E.helpClose.onclick=()=>{(__wpNotifyMeasurement(), E.help.hidden=true);running=true;last=performance.now();loop(last)};E.retry.onclick=()=>__cratePracticeRequested?enterStage(selected):__wpReplayStart(() => startStage(selected,false,{teachingReplay:lessonReplay}));E.resultStage.onclick=()=>show("stage");E.next.onclick=()=>{if(lessonReplay)return;if((C.id==="animal-cratebound"||C.id==="animal-prism-breakers")&&!__cratePracticeRequested&&__wpMeasurement.saveSucceeded!==true)return;enterStage(Math.min(__crateStageCount(),selected+1))};
resizeObserver=new ResizeObserver(resizeCanvas);resizeObserver.observe(E.arenaWrap);window.__blockTrilogyTest={getState:()=>({id:C.id,kind:C.kind,screen,selected,unlocked:save.unlocked,cleared:Object.keys(save.cleared).length,engine}),geometry:()=>engine?.kind==="mosaic"?mosaicGeometry():engine?.kind==="crate"?crateGeometry():null,cratePlan:stage=>C.kind==="crate"?cratePlan(stage):null,crateVisualDocked:()=>C.kind==="crate"?displayedCratePose().boxes.map(cratePoseDocked):null,breakerPlan:stage=>C.kind==="breaker"?{rules:breakerStageRules(stage),blocks:breakerLayout(stage)}:null,startStage,complete:()=>complete({score:999,a:"test",b:"test",c:"test"}),fail:()=>fail("test failure"),levels:30,locales:[...localeOrder],art:()=>({ready:art.ready,atlas:[art.atlas.naturalWidth,art.atlas.naturalHeight],hero:[art.hero.naturalWidth,art.hero.naturalHeight]})};initCopy();initLocale();renderRail();show("main");const artworkReady=Promise.all([art.atlas.decode(),art.hero.decode()]).then(()=>{art.ready=true;draw()}).catch(()=>{});const interfaceReady=C.id==="animal-mosaic-clues"&&document.readyState==="loading"?new Promise(resolve=>document.addEventListener("DOMContentLoaded",resolve,{once:true})):Promise.resolve();Promise.all([artworkReady,interfaceReady]).finally(()=>{E.loading.hidden=true});
})();
