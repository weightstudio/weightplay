(function(){"use strict";const GAME_ID="animal-gust-garden";if(document.body?.dataset.wpGameId!==GAME_ID)return;const START={en:"Start Game","zh-Hant":"開始遊戲","zh-Hans":"开始游戏",ja:"ゲーム開始",ko:"게임 시작",es:"Iniciar juego","pt-BR":"Iniciar jogo",fr:"Démarrer le jeu",de:"Spiel starten",it:"Avvia gioco",ru:"Начать игру",hi:"खेल शुरू करें",ar:"ابدأ اللعبة"},STAGES={en:"Stages","zh-Hant":"關卡","zh-Hans":"关卡",ja:"ステージ",ko:"스테이지",es:"Niveles","pt-BR":"Fases",fr:"Niveaux",de:"Stufen",it:"Livelli",ru:"Уровни",hi:"स्तर",ar:"المراحل"},NEXT={en:"Next Stage","zh-Hant":"下一關","zh-Hans":"下一关",ja:"次のステージ",ko:"다음 스테이지",es:"Siguiente nivel","pt-BR":"Próxima fase",fr:"Niveau suivant",de:"Nächste Stufe",it:"Livello successivo",ru:"Следующий уровень",hi:"अगला स्तर",ar:"المرحلة التالية"},REPLAY={en:"Replay","zh-Hant":"重玩","zh-Hans":"重玩",ja:"もう一度",ko:"다시 플레이",es:"Repetir","pt-BR":"Jogar novamente",fr:"Rejouer",de:"Nochmal spielen",it:"Rigioca",ru:"Повторить",hi:"फिर खेलें",ar:"إعادة اللعب"},LEAVE={en:["Leave this stage?","Continue keeps your current garden. Returning to Stages ends this attempt.","Continue","Return to Stages"],"zh-Hant":["離開這一關？","繼續會保留目前花園；返回關卡會結束這次嘗試。","繼續","返回關卡"],"zh-Hans":["离开这一关？","继续会保留当前花园；返回关卡会结束这次尝试。","继续","返回关卡"],ja:["このステージを離れますか？","続けると現在の庭を保持します。ステージに戻ると今回の挑戦は終了します。","続ける","ステージへ戻る"],ko:["이 스테이지를 나갈까요?","계속하면 현재 정원이 유지됩니다. 스테이지로 돌아가면 이번 도전이 끝납니다.","계속","스테이지로 돌아가기"],es:["¿Salir de este nivel?","Continuar conserva el jardín actual. Volver a Niveles termina este intento.","Continuar","Volver a Niveles"],"pt-BR":["Sair desta fase?","Continuar mantém o jardim atual. Voltar às Fases encerra esta tentativa.","Continuar","Voltar às Fases"],fr:["Quitter ce niveau ?","Continuer conserve le jardin actuel. Revenir aux Niveaux termine cette tentative.","Continuer","Retour aux Niveaux"],de:["Diese Stufe verlassen?","Fortfahren behält den aktuellen Garten. Zurück zu Stufen beendet diesen Versuch.","Fortfahren","Zurück zu Stufen"],it:["Uscire da questo livello?","Continuare mantiene il giardino attuale. Tornare ai Livelli termina questo tentativo.","Continua","Torna ai Livelli"],ru:["Выйти из уровня?","Продолжение сохранит текущий сад. Возврат к уровням завершит эту попытку.","Продолжить","К уровням"],hi:["यह स्तर छोड़ें?","जारी रखने पर मौजूदा बगीचा बना रहेगा। स्तरों पर लौटने से यह प्रयास समाप्त होगा।","जारी रखें","स्तरों पर लौटें"],ar:["مغادرة هذه المرحلة؟","المتابعة تحفظ الحديقة الحالية. الرجوع إلى المراحل ينهي هذه المحاولة.","متابعة","العودة إلى المراحل"]},style=document.createElement("style");style.id="gustGardenInterface7Cleanup",style.textContent=`
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #mainScreen {
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      background: transparent !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #mainScreen > .eyebrow,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #mainScreen > h1,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #mainScreen .cover-badge,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #mainScreen .facts,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #chooseButton,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #bestText {
      display: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #startButton {
      box-sizing: border-box !important;
      width: 100% !important;
      height: 52px !important;
      min-height: 52px !important;
      max-height: 52px !important;
      padding-inline: 16px !important;
      font-size: 16px !important;
      line-height: 1.2 !important;
      font-weight: 800 !important;
      white-space: nowrap !important;
    }

    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-canvas {
      grid-template-rows: 48px minmax(0, 1fr) 56px !important;
      gap: 8px !important;
      padding: 12px !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-header {
      min-height: 48px !important;
      height: 48px !important;
      grid-template-columns: 48px minmax(0, 1fr) 48px !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-header > div,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-intro {
      display: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-canvas > div:nth-child(2) {
      min-height: 0 !important;
      overflow: hidden !important;
      display: grid !important;
      align-items: center !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-rail {
      display: flex !important;
      flex-flow: row nowrap !important;
      align-items: center !important;
      gap: 12px !important;
      min-height: 0 !important;
      width: 100% !important;
      margin: 0 !important;
      padding: 12px max(12px, calc((100% - 264px) / 2)) !important;
      overflow-x: hidden !important;
      overflow-y: hidden !important;
      scroll-snap-type: none !important;
      overscroll-behavior-inline: contain !important;
      touch-action: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-rail > .stage-card {
      flex: 0 0 264px !important;
      width: 264px !important;
      min-width: 264px !important;
      max-width: 264px !important;
      height: 190px !important;
      min-height: 190px !important;
      max-height: 190px !important;
      scroll-snap-align: center !important;
      scroll-snap-stop: normal !important;
      align-content: center !important;
      padding: 16px !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-tabs {
      min-height: 56px !important;
      height: 56px !important;
      max-height: 56px !important;
      padding: 6px !important;
      gap: 8px !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-tabs > button {
      height: 44px !important;
      min-height: 44px !important;
      max-height: 44px !important;
      padding-inline: 10px !important;
      font-size: 14px !important;
      line-height: 1.2 !important;
      white-space: nowrap !important;
      overflow: visible !important;
      text-overflow: clip !important;
    }

    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen .battle-head {
      min-height: 48px !important;
      height: 48px !important;
      grid-template-columns: 48px minmax(0, 1fr) 48px !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen .battle-head .eyebrow,
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen #stageTitle {
      display: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen .battle-head > div {
      display: grid !important;
      place-items: center !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen [data-garden-layout] {
      padding: 12px !important;
    }

    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"][data-wp-battle-substate="result"] #battleScreen [data-garden-layout] > :not(#resultScreen) {
      visibility: hidden !important;
      pointer-events: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen[data-wp-battle-result] {
      position: absolute !important;
      inset: 0 !important;
      z-index: 20 !important;
      width: 100% !important;
      max-width: none !important;
      height: 100% !important;
      min-height: 0 !important;
      margin: 0 !important;
      padding: 18px 16px !important;
      border: 0 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      overflow: auto !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: center !important;
      background: rgba(20, 49, 58, .96) !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen[data-wp-battle-result][hidden] {
      display: none !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen .main-actions {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      gap: 8px !important;
      width: min(100%, 720px) !important;
      margin-inline: auto !important;
    }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen #mapButton { order: 1 !important; }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen #nextButton { order: 2 !important; }
    html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #resultScreen #replayButton { order: 3 !important; }

    #gustGardenLeaveModal {
      position: absolute;
      inset: 0;
      z-index: 40;
      display: grid;
      place-items: center;
      padding: 18px;
      background: rgba(4, 13, 17, .78);
    }
    #gustGardenLeaveModal[hidden] { display: none !important; }
    #gustGardenLeaveModal .gust-leave-card {
      width: min(100%, 420px);
      padding: 22px 20px;
      border: 1px solid var(--line);
      border-radius: 18px;
      background: #15363d;
      box-shadow: 0 20px 70px rgba(0,0,0,.45);
    }
    #gustGardenLeaveModal .gust-leave-card h2 { margin: 0 0 10px; }
    #gustGardenLeaveModal .gust-leave-card p { color: var(--muted); }
    #gustGardenLeaveModal .gust-leave-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 16px;
    }

    @media (min-width: 700px) {
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-canvas,
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen [data-garden-layout] {
        padding: 16px !important;
      }
    }
    @media (max-height: 900px) and (orientation: landscape) {
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-canvas {
        grid-template-rows: 48px minmax(0, 1fr) 56px !important;
      }
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-header,
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen .battle-head {
        min-height: 48px !important;
        height: 48px !important;
      }
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-card {
        width: 264px !important;
        min-width: 264px !important;
        max-width: 264px !important;
        height: 190px !important;
        min-height: 190px !important;
        max-height: 190px !important;
      }
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #stageScreen .stage-tabs {
        min-height: 56px !important;
        height: 56px !important;
      }
      html[data-wp-shared-interface="7"] body[data-wp-game-id="${GAME_ID}"] #battleScreen [data-garden-layout] {
        grid-template-rows: 48px 36px 30px 30px 82px 48px !important;
      }
    }
  `;const lang=()=>document.documentElement.lang||"en",localized=catalog=>catalog[lang()]||catalog.en;function normalizeLabels(){const start=document.getElementById("startButton");start&&(start.removeAttribute("data-i18n"),start.textContent=localized(START));const stageTab=document.querySelector("#stageScreen .stage-tabs button");stageTab&&(stageTab.removeAttribute("data-i18n"),window.WeightPlayPlayUI.illustrateTab(stageTab,"map",localized(STAGES)));const map=document.getElementById("mapButton");map&&(map.removeAttribute("data-i18n"),window.WeightPlayPlayUI.illustrateButton(map,"map",localized(STAGES)));const next=document.getElementById("nextButton");next&&(next.removeAttribute("data-i18n"),window.WeightPlayPlayUI.illustrateButton(next,"next",localized(NEXT)));const replay=document.getElementById("replayButton");replay&&window.WeightPlayPlayUI.illustrateButton(replay,"retry",localized(REPLAY))}function ensureReplayButton(){const actions=document.querySelector("#resultScreen .main-actions");if(!actions||document.getElementById("replayButton"))return;const replay=document.createElement("button");replay.id="replayButton",replay.className="secondary wp-icon-leading",replay.dataset.wpMetalButton="",replay.dataset.wpIcon="guide",replay.type="button",replay.textContent=localized(REPLAY),replay.addEventListener("click",()=>{const oneBased=Number.parseInt(document.getElementById("progressPill")?.textContent||"1",10)||1;window.dispatchEvent(new CustomEvent("weightplay:gust-stage-activate",{detail:{index:oneBased-1}}))}),actions.append(replay)}function moveResultIntoBattle(){const battleCanvas=document.querySelector("#battleScreen [data-garden-layout]"),result=document.getElementById("resultScreen");if(!battleCanvas||!result)return;const battle=document.getElementById("battleScreen");result.parentElement!==battle&&battle.append(result),result.dataset.wpBattleResult="true",ensureReplayButton()}function enterResultSubstate(){moveResultIntoBattle();const battle=document.getElementById("battleScreen"),canvas=battle?.querySelector("[data-garden-layout]"),result=document.getElementById("resultScreen");!battle||!canvas||!result||(battle.hidden=!1,result.hidden=!1,canvas.setAttribute("data-wp-result-active","true"),document.body.dataset.wpBattleSubstate="result",document.body.dataset.wpActiveScreen!=="battle"&&(document.body.dataset.wpActiveScreen="battle"),normalizeLabels(),replayDirty=!1)}function exitResultSubstate(){document.querySelector("#battleScreen [data-garden-layout]")?.removeAttribute("data-wp-result-active"),delete document.body.dataset.wpBattleSubstate}let replayDirty=!1,leaveBypass=!1,leaveCoverage=[];function ensureLeaveModal(){if(document.getElementById("gustGardenLeaveModal"))return;const canvas=document.querySelector("#battleScreen [data-garden-layout]");if(!canvas)return;const modal=document.createElement("section");modal.id="gustGardenLeaveModal",modal.hidden=!0,modal.setAttribute("role","dialog"),modal.setAttribute("aria-modal","true"),modal.innerHTML='<div class="gust-leave-card"><h2 id="gustGardenLeaveTitle"></h2><p id="gustGardenLeaveText"></p><div class="gust-leave-actions"><button data-wp-metal-button id="gustGardenLeaveContinue" class="primary" type="button"></button><button data-wp-metal-button id="gustGardenLeaveStages" class="secondary" type="button"></button></div></div>',canvas.append(modal);const close=()=>{modal.hidden=!0,setLeaveBackgroundInert(!1),document.getElementById("battleBackButton")?.focus({preventScroll:!0})};document.getElementById("gustGardenLeaveContinue").addEventListener("click",close),document.getElementById("gustGardenLeaveStages").addEventListener("click",()=>{modal.hidden=!0,setLeaveBackgroundInert(!1),leaveBypass=!0,document.getElementById("battleBackButton")?.click(),leaveBypass=!1,replayDirty=!1}),modal.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault(),close();return}if(event.key!=="Tab")return;const focusables=[...modal.querySelectorAll("button:not([disabled])")];if(!focusables.length)return;event.preventDefault();const index=focusables.indexOf(document.activeElement),next=event.shiftKey?index<=0?focusables.length-1:index-1:(index+1)%focusables.length;focusables[next].focus({preventScroll:!0})})}function setLeaveBackgroundInert(active){const canvas=document.querySelector("#battleScreen [data-garden-layout]");if(canvas){if(active){leaveCoverage=[...canvas.children].filter(child=>child.id!=="gustGardenLeaveModal").map(child=>({child,inert:!!child.inert,ariaHidden:child.getAttribute("aria-hidden")})),leaveCoverage.forEach(({child})=>{child.inert=!0,child.setAttribute("aria-hidden","true")});return}leaveCoverage.forEach(({child,inert,ariaHidden})=>{child.inert=inert,ariaHidden===null?child.removeAttribute("aria-hidden"):child.setAttribute("aria-hidden",ariaHidden)}),leaveCoverage=[]}}function openLeaveModal(){ensureLeaveModal();const modal=document.getElementById("gustGardenLeaveModal");if(!modal||!modal.hidden)return;const[title,text,keep,stages]=localized(LEAVE);document.getElementById("gustGardenLeaveTitle").textContent=title,document.getElementById("gustGardenLeaveText").textContent=text,document.getElementById("gustGardenLeaveContinue").textContent=keep,document.getElementById("gustGardenLeaveStages").textContent=stages,setLeaveBackgroundInert(!0),modal.hidden=!1,document.getElementById("gustGardenLeaveContinue").focus({preventScroll:!0})}function installLeaveProtection(){const back=document.getElementById("battleBackButton");!back||back.dataset.wpGustLeaveProtected==="true"||(back.dataset.wpGustLeaveProtected="true",back.addEventListener("click",event=>{leaveBypass||!replayDirty||document.body.dataset.wpBattleSubstate==="result"||(event.preventDefault(),event.stopImmediatePropagation(),openLeaveModal())},!0),document.getElementById("grid")?.addEventListener("click",event=>{event.target.closest(".grid-cell.seed.selectable")&&(replayDirty=!0)}),document.getElementById("directionButtons")?.addEventListener("click",event=>{event.target.closest(".direction-button")&&(replayDirty=!0)}),document.getElementById("gustButton")?.addEventListener("click",()=>{replayDirty=!0}),document.getElementById("resetButton")?.addEventListener("click",()=>{replayDirty=!1}),document.getElementById("stageList")?.addEventListener("click",()=>{replayDirty=!1},!0))}function installSharedStageController(){const rail=document.getElementById("stageList");rail&&(rail.removeAttribute("data-wp-stage-v6-auto"),rail.removeAttribute("data-wp-stage-v6-total"),rail.removeAttribute("data-wp-stage-v6-pool-size"))}function syncScene(){normalizeLabels();const screen=document.body.dataset.wpActiveScreen,result=document.getElementById("resultScreen");if(screen==="result"){enterResultSubstate();return}(screen!=="battle"||result?.hidden)&&exitResultSubstate()}function install(){if(document.body.dataset.wpInterfaceVersion==="9"){ensureReplayButton(),normalizeLabels(),ensureLeaveModal(),installLeaveProtection(),window.addEventListener("weightplay:gust-stage-started",()=>{replayDirty=!1}),new MutationObserver(normalizeLabels).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),window.addEventListener("weightplay:shell-sync",normalizeLabels);return}moveResultIntoBattle(),normalizeLabels(),ensureLeaveModal(),installLeaveProtection(),installSharedStageController(),new MutationObserver(syncScene).observe(document.body,{attributes:!0,attributeFilter:["data-wp-active-screen"]}),new MutationObserver(normalizeLabels).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),syncScene(),window.dispatchEvent(new CustomEvent("weightplay:shell-sync"))}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",install,{once:!0}):install()})();
