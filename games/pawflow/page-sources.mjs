var o=Object.defineProperty;var i=(e,a)=>o(e,"name",{value:a,configurable:!0});import{ROUTES as l}from"./locales.mjs?wp-media=041b6162510edfdc";export const PAGES={en:`<!doctype html><html lang="en" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="en" data-wp-search-title="Color Conveyor – Conveyor Color Clearing | WeightPlay" data-wp-search-name="Color Conveyor" data-wp-search-aliases="[&quot;Pawflow&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Color Conveyor – Conveyor Color Clearing | WeightPlay</title><meta name="description" content="Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Color Conveyor – Conveyor Color Clearing | WeightPlay"><meta property="og:description" content="Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling."><meta property="og:url" content="https://weightplay.com/en/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Color Conveyor – Conveyor Color Clearing | WeightPlay"><meta name="twitter:description" content="Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/en/games/pawflow/#game","name":"Color Conveyor","description":"Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling.","url":"https://weightplay.com/en/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"en","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Puzzle Game"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/en/games/pawflow/#faq","inLanguage":"en","mainEntity":[{"@type":"Question","name":"Why does a courier ignore a matching color?","acceptedAnswer":{"@type":"Answer","text":"Only the first occupied cell along its inward row or column can be hit. A different outside color, sealed pixel or closed shooting side blocks that opportunity. Clear a path or wait for the indicated sides to open."}},{"@type":"Question","name":"Do unfinished couriers lose their remaining charges?","acceptedAnswer":{"@type":"Answer","text":"No. After a lap, a courier keeps its remaining charges in a waiting slot. Tap that slot to send it again. An empty tank exits automatically, freeing belt capacity without occupying a waiting slot."}},{"@type":"Question","name":"Does Hint always solve the whole puzzle?","acceptedAnswer":{"@type":"Answer","text":"No. Hint previews immediately legal departures and suggests useful local progress, or asks you to wait. It does not search every future sequence, spend a courier or guarantee a complete solution from an already poor position."}},{"@type":"Question","name":"What survives a restart?","acceptedAnswer":{"@type":"Answer","text":"Completed stages, unlocks and best records remain. A deliberate Replay starts the selected board from the beginning. A normal reload can restore a valid active checkpoint, but private browsing or unavailable storage may prevent persistence."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Color Conveyor" data-state="loading" data-error-title="Game could not be loaded" data-error-message="Some game resources could not be loaded. Retry or return to the lobby." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Loading Color Conveyor…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Loading Pawflow…" aria-valuetext="Loading Pawflow…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Retry</button><a class="wp-game-entry-loader-button" href="/en/">Back to lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Some game resources could not be loaded. Retry or return to the lobby. <a href="/en/">Back to lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Color Conveyor</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Block fox couriers around a colorful mosaic workshop"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Stage 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Start Game</button><p id="storageNote" role="status">Progress saves in this browser.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Color Conveyor</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Conveyor dispatch order</span><span>Puzzle Game</span></div><p>Send color couriers around the conveyor, clear matching pixels, and keep the waiting slots from filling.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Suggested 7+</strong></div><div class="game-info-fact"><strong>2–8 minutes</strong></div><div class="game-info-fact"><strong>30 authored stages</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Restore the garden mosaics</h3><p>Color Conveyor takes place in a small garden mosaic workshop. Block-built fox couriers carry limited tanks of color around a conveyor surrounding a picture. Your job is to choose their departure order, clear every pixel layer and prevent the waiting area from overflowing. The foxes move and shoot automatically; you decide which available courier should go next. A large patch of the right color is not always the best target, because a single outside pixel may block the path to an important inner area. Completed pictures unlock the next workshop stage. The campaign contains thirty authored boards, rather than a single random board repeated with a higher score target.</p></section>
<section class="game-info-section"><h3>Controls and complete loop</h3><p data-play-rules>Select Start Game, then tap an unlocked stage card. Tap the first courier in one of the three supply queues, or tap a courier in one of the five waiting slots. Mouse clicks and touch use the same actions; keyboard keys 1–3 select supply heads and 4–8 select waiting slots. Tab and Enter also operate the controls.</p>
<p data-play-rules>A maximum of four couriers can occupy the belt. At each row or column, a courier looks inward and considers only the first occupied cell. It spends one charge only when it hits an exposed, unlocked pixel of its own color. Different colors and sealed pixels block the shot, rather than wasting a charge. A courier with no charges leaves. A courier with charges remaining parks after one lap and can be sent again. Taking the fifth waiting slot is safe. You lose if another courier returns with charges while all five slots are already occupied. You also lose when no available color can make progress and no courier is moving. Clear all layers to win. The help panel and Settings pause the simulation.</p></section>
<section class="game-info-section"><h3>Six workshop arcs</h3><p>Stages 1–5 teach exposed colors and waiting-space management. Stages 6–10 reveal lower layers; a new color may appear where a cleared pixel stood. Stages 11–15 add reinforced pixels that need two hits. Stages 16–20 introduce keys and a sealed center: remove every marked key before the center can be hit. Stages 21–25 alternate the open shooting sides. The final five boards combine these rules, with the thirtieth stage as the chapter finale. Each five-stage arc ends with a checkpoint puzzle. Daily puzzles safely vary an authored board and keep separate records; they do not replace campaign progression.</p></section>
<section class="game-info-section"><h3>Practical tips</h3><p>Read the outside colors before committing a valuable inner-color courier. Check the next two couriers shown behind each supply head. Reuse waiting couriers to free a slot before another returns. On shutter stages, read the Left/Right or Top/Bottom indicator; waiting changes access without spending a charge. The free Hint highlights a useful immediate choice, not a guaranteed complete solution. One Rewind, available from stage 6, restores the state before the last accepted dispatch. Neither assistance creates extra ammunition. A clear earns one star, meeting the displayed dispatch target earns another, and doing both without Hint or Rewind earns the third.</p></section>
<section class="game-info-section"><h3>Design notes</h3><p>The board, conveyor, foxes and markers are real 3D geometry, while the game rules run in a separate fixed-step simulation. Camera changes never expose additional playable lanes or change legal actions. Colors also carry A–E symbols, so color alone is not the only identifier. The pointer and keyboard share dispatch limits. There is no countdown forcing a fast choice; planning between departures is part of the puzzle. Best stars and best dispatch counts only improve, making replay about understanding a board rather than purchasing an advantage. Gameplay is family-friendly and skill labels describe play activities, not medical or intelligence assessments.</p></section>
<section class="game-info-section"><h3>Players and local saves</h3><p>The suggested age is 7+ and an attempt is designed for roughly two to eight minutes, depending on the board and choices. This is a single-player browser game requiring JavaScript and compatible WebGL graphics. No game account, purchase or advertising slot is required. Progress and active checkpoints are stored in this browser when storage works; clearing site data removes them. An unavailable store falls back to session-only progress with a notice. Reloading offers the saved attempt when its stage is selected. Leaving explicitly discards only that attempt. Backgrounding pauses without time catch-up. Daily puzzles change at midnight UTC and retain at most fourteen daily records.</p></section></div><h2 id="faq">Questions</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Why does a courier ignore a matching color?</h3></dt><dd><p>Only the first occupied cell along its inward row or column can be hit. A different outside color, sealed pixel or closed shooting side blocks that opportunity. Clear a path or wait for the indicated sides to open.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Do unfinished couriers lose their remaining charges?</h3></dt><dd><p>No. After a lap, a courier keeps its remaining charges in a waiting slot. Tap that slot to send it again. An empty tank exits automatically, freeing belt capacity without occupying a waiting slot.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Does Hint always solve the whole puzzle?</h3></dt><dd><p>No. Hint previews immediately legal departures and suggests useful local progress, or asks you to wait. It does not search every future sequence, spend a courier or guarantee a complete solution from an already poor position.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>What survives a restart?</h3></dt><dd><p>Completed stages, unlocks and best records remain. A deliberate Replay starts the selected board from the beginning. A normal reload can restore a valid active checkpoint, but private browsing or unavailable storage may prevent persistence.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>More Related Games</h3><p>Explore more puzzles from WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/en/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="2048 Forest" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">2048 Forest</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/en/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Prism Paths" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Prism Paths</strong></span></a></div></div><p data-wp-game-access="2.0" lang="en" data-runtime-localize="off">Play for free in your browser. No download is required. WeightPlay is the game platform by WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>The workshop could not load. Reload or return to WeightPlay.</p><nav><a href="/en/games/pawflow/">Reload</a><a href="/en/">Back</a></nav></section><noscript><p>The workshop could not load. Reload or return to WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,"zh-Hant":`<!doctype html><html lang="zh-Hant" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="zh-Hant" data-wp-search-title="輸送帶消色塊 – 輸送帶同色消除 | WeightPlay" data-wp-search-name="輸送帶消色塊" data-wp-search-aliases="[&quot;彩爪流轉&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">輸送帶消色塊 – 輸送帶同色消除 | WeightPlay</title><meta name="description" content="派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。"><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="輸送帶消色塊 – 輸送帶同色消除 | WeightPlay"><meta property="og:description" content="派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。"><meta property="og:url" content="https://weightplay.com/zh-tw/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="輸送帶消色塊 – 輸送帶同色消除 | WeightPlay"><meta name="twitter:description" content="派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。"><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/zh-tw/games/pawflow/#game","name":"輸送帶消色塊","description":"派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。","url":"https://weightplay.com/zh-tw/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"zh-Hant","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["益智解謎"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/zh-tw/games/pawflow/#faq","inLanguage":"zh-Hant","mainEntity":[{"@type":"Question","name":"為什麼信使不射擊同色像素？","acceptedAnswer":{"@type":"Answer","text":"信使只能射擊朝內方向第一個被占用的位置。外側不同顏色、封鎖像素或未開放的射擊側都會擋住這次機會。先打開通道，或等對應方向開放。"}},{"@type":"Question","name":"沒射完的彈藥會消失嗎？","acceptedAnswer":{"@type":"Answer","text":"不會。信使繞完一圈，會帶著剩餘彈藥停進候補格。點候補格可再次派遣。彈藥耗盡的信使自動離場，不占用候補位置。"}},{"@type":"Question","name":"提示一定能解完整關嗎？","acceptedAnswer":{"@type":"Answer","text":"不一定。提示只預覽目前合法的派遣，找出能立即推進的選擇，或建議等待。它不搜尋全部未來順序，也不會自動派人或保證困局能被挽救。"}},{"@type":"Question","name":"重玩會保留什麼？","acceptedAnswer":{"@type":"Answer","text":"已完成關卡、解鎖與最佳紀錄會保留。按重玩會從所選盤面的起點重新開始；一般重新整理則可恢復有效的進行中檢查點，但無痕或無法儲存的環境可能無法保留。"}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="輸送帶消色塊" data-state="loading" data-error-title="遊戲載入失敗" data-error-message="部分遊戲資源無法載入。請重試或返回大廳。" role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">正在載入輸送帶消色塊…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="正在載入彩爪流轉…" aria-valuetext="正在載入彩爪流轉…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">重試</button><a class="wp-game-entry-loader-button" href="/zh-tw/">返回大廳</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>部分遊戲資源無法載入。請重試或返回大廳。 <a href="/zh-tw/">返回大廳</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">輸送帶消色塊</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="方塊狐狸信使圍繞彩色拼圖工坊"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">第 1 關 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>開始遊戲</button><p id="storageNote" role="status">進度儲存在這個瀏覽器。</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">輸送帶消色塊</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>輸送帶派送順序</span><span>益智解謎</span></div><p>派出色彩信使沿環帶前進，清除同色像素，別讓候補位置塞滿。</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>建議 7 歲以上</strong></div><div class="game-info-fact"><strong>每局 2–8 分鐘</strong></div><div class="game-info-fact"><strong>30 個自製關卡</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>修復花園拼圖</h3><p>輸送帶消色塊的舞台是一座花園拼圖工坊。方塊狐狸信使帶著有限的色彩彈藥，沿著包圍圖案的環形傳送帶前進。你的工作不是手動瞄準，而是安排信使的出場順序，清除每一層像素，並避免候補區塞滿。眼前大片同色區域不一定值得立刻派人，因為最外側的一小塊像素可能擋住重要的內層通道。完成圖案便能解鎖下一關。主線有三十個固定設計的盤面，並非反覆產生同一張圖再提高分數要求。</p></section>
<section class="game-info-section"><h3>操作與完整流程</h3><p data-play-rules>點「開始遊戲」，再點選已解鎖的關卡卡片。點三條待發隊伍最前方的信使，或點五格候補區中的信使，就能派遣。觸控與滑鼠操作相同；鍵盤 1–3 對應待發隊伍，4–8 對應候補格，也能用 Tab 與 Enter 操作。</p>
<p data-play-rules>環帶同時最多容納四位信使。經過每一列或行時，信使只會瞄準朝內方向第一個有像素的位置；必須顏色相同、像素已解鎖且射擊側開放，才消耗一發彈藥並命中。其他顏色或封鎖像素會擋住路線，不會白白消耗彈藥。彈藥用完便離場，還有彈藥則繞一圈後停進候補格，之後可以再次派出。停進第五個候補格不會輸。帶著剩餘彈藥返回時，若五格都已被占用，才會因候補區滿而失敗。場上沒有移動信使且所有可用顏色都無法推進時，也會失敗。清光全部層次即通關。說明、設定和暫停會凍結模擬。</p></section>
<section class="game-info-section"><h3>六段工坊旅程</h3><p>第 1–5 關練習外露顏色與候補空間。第 6–10 關出現多層像素，清除表層後會露出新顏色。第 11–15 關加入需要命中兩次的護甲像素。第 16–20 關必須先收齊標記鑰匙，才能清除封住的中心。第 21–25 關會交替開放射擊方向。最後五關綜合先前規則，第 30 關是章節最終挑戰；每五關都有一個段落考驗。每日題目是在固定盤面上做安全變化，紀錄獨立，不代替主線解鎖。</p></section>
<section class="game-info-section"><h3>實用技巧</h3><p>先看最外側的顏色，再決定是否派出珍貴的內層色彩。查看每條待發隊伍後面預告的兩位信使。提早再次派出候補信使，替即將返回的信使保留位置。有閘門時，依照「左／右」或「上／下」指示等待通路開放。免費提示只建議眼前有用的派遣，不保證整局必勝。第 6 關起每次挑戰可以回溯一次，回到最後一筆成功派遣之前，不會憑空增加彈藥。通關得一星；派遣次數不超過畫面目標再得一星；同時未用提示或回溯則得第三星。</p></section>
<section class="game-info-section"><h3>設計說明</h3><p>盤面、環帶、狐狸與標記採用真正的 3D 幾何，遊戲規則則由獨立的固定時間步長模擬處理。改變相機或螢幕比例不會增加可見的遊戲通道，也不會改變合法操作。五種顏色同時標示 A–E，避免只能靠辨色。鍵盤與滑鼠共用派遣限制，不會因按鍵重複速度而取得優勢。遊戲沒有催促你操作的倒數計時，出場前的規劃也是玩法。最佳星數和最佳派遣紀錄只會改善，不會因重玩失敗而降低。技能標籤只是描述遊戲活動，不是智力或醫療評估。</p></section>
<section class="game-info-section"><h3>玩家與本機存檔</h3><p>建議 7 歲以上，每次挑戰設計約 2–8 分鐘，實際時間依盤面與選擇而異。這是單人瀏覽器遊戲，需要 JavaScript 與相容的 WebGL 繪圖功能，不需遊戲帳號、購買或廣告欄位。可用時，進度與進行中的檢查點存在本機瀏覽器；清除網站資料也會清除存檔。無法儲存時只保留本次工作階段，並顯示提示。重新整理後，選到原關卡可接續有效存檔；明確離開只會丟棄該次挑戰。切到背景會暫停，不補算離開期間的時間。每日題目在 UTC 午夜更新，最多保留十四筆每日紀錄。</p></section></div><h2 id="faq">常見問題</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>為什麼信使不射擊同色像素？</h3></dt><dd><p>信使只能射擊朝內方向第一個被占用的位置。外側不同顏色、封鎖像素或未開放的射擊側都會擋住這次機會。先打開通道，或等對應方向開放。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>沒射完的彈藥會消失嗎？</h3></dt><dd><p>不會。信使繞完一圈，會帶著剩餘彈藥停進候補格。點候補格可再次派遣。彈藥耗盡的信使自動離場，不占用候補位置。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>提示一定能解完整關嗎？</h3></dt><dd><p>不一定。提示只預覽目前合法的派遣，找出能立即推進的選擇，或建議等待。它不搜尋全部未來順序，也不會自動派人或保證困局能被挽救。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>重玩會保留什麼？</h3></dt><dd><p>已完成關卡、解鎖與最佳紀錄會保留。按重玩會從所選盤面的起點重新開始；一般重新整理則可恢復有效的進行中檢查點，但無痕或無法儲存的環境可能無法保留。</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>更多相關遊戲</h3><p>再看看 WeightPlay 的其他解謎遊戲。</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/zh-tw/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="森林 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">森林 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/zh-tw/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="稜鏡連線" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">稜鏡連線</strong></span></a></div></div><p data-wp-game-access="2.0" lang="zh-Hant" data-runtime-localize="off">可在瀏覽器免費遊玩，無需下載。WeightPlay 是 WeightStudio 的遊戲平台。</p></section>
<section id="bootError" role="alert" hidden><p>工坊載入失敗。請重新載入或返回 WeightPlay。</p><nav><a href="/zh-tw/games/pawflow/">重新載入</a><a href="/zh-tw/">返回</a></nav></section><noscript><p>工坊載入失敗。請重新載入或返回 WeightPlay。</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,"zh-Hans":`<!doctype html><html lang="zh-Hans" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="zh-Hans" data-wp-search-title="输送带消色块 – 输送带同色消除 | WeightPlay" data-wp-search-name="输送带消色块" data-wp-search-aliases="[&quot;彩爪流转&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">输送带消色块 – 输送带同色消除 | WeightPlay</title><meta name="description" content="派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。"><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="输送带消色块 – 输送带同色消除 | WeightPlay"><meta property="og:description" content="派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。"><meta property="og:url" content="https://weightplay.com/zh-cn/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="输送带消色块 – 输送带同色消除 | WeightPlay"><meta name="twitter:description" content="派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。"><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/zh-cn/games/pawflow/#game","name":"输送带消色块","description":"派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。","url":"https://weightplay.com/zh-cn/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"zh-Hans","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["益智解谜"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/zh-cn/games/pawflow/#faq","inLanguage":"zh-Hans","mainEntity":[{"@type":"Question","name":"为什么信使不射击同色像素？","acceptedAnswer":{"@type":"Answer","text":"信使只能射击朝内方向第一个被占用的位置。外侧不同颜色、封锁像素或未开放的射击侧都会挡住这次机会。先打开通道，或等对应方向开放。"}},{"@type":"Question","name":"没射完的弹药会消失吗？","acceptedAnswer":{"@type":"Answer","text":"不会。信使绕完一圈，会带着剩余弹药停进候补格。点候补格可再次派遣。弹药耗尽的信使自动离场，不占用候补位置。"}},{"@type":"Question","name":"提示一定能解完整关吗？","acceptedAnswer":{"@type":"Answer","text":"不一定。提示只预览目前合法的派遣，找出能立即推进的选择，或建议等待。它不搜寻全部未来顺序，也不会自动派人或保证困局能被挽救。"}},{"@type":"Question","name":"重玩会保留什么？","acceptedAnswer":{"@type":"Answer","text":"已完成关卡、解锁与最佳纪录会保留。按重玩会从所选盘面的起点重新开始；一般刷新则可恢复有效的进行中检查点，但无痕或无法储存的环境可能无法保留。"}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1-search20-authored-meta&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="输送带消色块" data-state="loading" data-error-title="游戏载入失败" data-error-message="部分游戏资源无法载入。请重试或返回大厅。" role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">正在载入输送带消色块…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="正在载入彩爪流转…" aria-valuetext="正在载入彩爪流转…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">重试</button><a class="wp-game-entry-loader-button" href="/zh-cn/">返回大厅</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>部分游戏资源无法载入。请重试或返回大厅。 <a href="/zh-cn/">返回大厅</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">输送带消色块</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="方块狐狸信使围绕彩色拼图工坊"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">第 1 关 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>开始游戏</button><p id="storageNote" role="status">进度保存在这个浏览器中。</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">输送带消色块</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>传送带派送顺序</span><span>益智解谜</span></div><p>派出色彩信使沿环带前进，清除同色像素，别让候补位置塞满。</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>建议 7 岁以上</strong></div><div class="game-info-fact"><strong>每局 2–8 分钟</strong></div><div class="game-info-fact"><strong>30 个自制关卡</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>修复花园拼图</h3><p>输送带消色块的舞台是一座花园拼图工坊。方块狐狸信使带着有限的色彩弹药，沿着包围图案的环形传送带前进。你的工作不是手动瞄准，而是安排信使的出场顺序，清除每一层像素，并避免候补区塞满。眼前大片同色区域不一定值得立刻派人，因为最外侧的一小块像素可能挡住重要的内层通道。完成图案便能解锁下一关。主线有三十个固定设计的盘面，并非反复产生同一张图再提高分数要求。</p></section>
<section class="game-info-section"><h3>操作与完整流程</h3><p data-play-rules>点「开始游戏」，再点选已解锁的关卡卡片。点三条待发队伍最前方的信使，或点五格候补区中的信使，就能派遣。触控与鼠标操作相同；键盘 1–3 对应待发队伍，4–8 对应候补格，也能用 Tab 与 Enter 操作。</p>
<p data-play-rules>环带同时最多容纳四位信使。经过每一列或行时，信使只会瞄准朝内方向第一个有像素的位置；必须颜色相同、像素已解锁且射击侧开放，才消耗一发弹药并命中。其他颜色或封锁像素会挡住路线，不会白白消耗弹药。弹药用完便离场，还有弹药则绕一圈后停进候补格，之后可以再次派出。停进第五个候补格不会输。带着剩余弹药返回时，如果五格都已被占用，才会因候补区满而失败。场上没有移动信使且所有可用颜色都无法推进时，也会失败。清光全部层次即通关。说明、设定和暂停会冻结模拟。</p></section>
<section class="game-info-section"><h3>六段工坊旅程</h3><p>第 1–5 关练习外露颜色与候补空间。第 6–10 关出现多层像素，清除表层后会露出新颜色。第 11–15 关加入需要命中两次的护甲像素。第 16–20 关必须先收齐标记钥匙，才能清除封住的中心。第 21–25 关会交替开放射击方向。最后五关综合先前规则，第 30 关是章节最终挑战；每五关都有一个段落考验。每日题目是在固定盘面上做安全变化，纪录独立，不代替主线解锁。</p></section>
<section class="game-info-section"><h3>实用技巧</h3><p>先看最外侧的颜色，再决定是否派出珍贵的内层色彩。查看每条待发队伍后面预告的两位信使。提早再次派出候补信使，替即将返回的信使保留位置。有闸门时，依照「左／右」或「上／下」指示等待通路开放。免费提示只建议眼前有用的派遣，不保证整局必胜。第 6 关起每次挑战可以回溯一次，回到最后一笔成功派遣之前，不会凭空增加弹药。通关得一星；派遣次数不超过画面目标再得一星；同时未用提示或回溯则得第三星。</p></section>
<section class="game-info-section"><h3>设计说明</h3><p>盘面、环带、狐狸与标记采用真正的 3D 几何，游戏规则则由独立的固定时间步长模拟处理。改变相机或屏幕比例不会增加可见的游戏通道，也不会改变合法操作。五种颜色同时标示 A–E，避免只能靠辨色。键盘与鼠标共用派遣限制，不会因按键重复速度而取得优势。游戏没有催促你操作的倒数计时，出场前的规划也是玩法。最佳星数和最佳派遣纪录只会改善，不会因重玩失败而降低。技能标签只是描述游戏活动，不是智力或医疗评估。</p></section>
<section class="game-info-section"><h3>玩家与本地存档</h3><p>建议 7 岁以上，每次挑战设计约 2–8 分钟，实际时间依盘面与选择而异。这是单人浏览器游戏，需要 JavaScript 与兼容的 WebGL 绘图功能，不需游戏账号、购买或广告栏位。可用时，进度与进行中的检查点存在本机浏览器；清除网站资料也会清除存档。无法储存时只保留本次工作阶段，并显示提示。刷新后，选到原关卡可接续有效存档；明确离开只会丢弃该次挑战。切到背景会暂停，不补算离开期间的时间。每日题目在 UTC 午夜更新，最多保留十四笔每日纪录。</p></section></div><h2 id="faq">常见问题</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>为什么信使不射击同色像素？</h3></dt><dd><p>信使只能射击朝内方向第一个被占用的位置。外侧不同颜色、封锁像素或未开放的射击侧都会挡住这次机会。先打开通道，或等对应方向开放。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>没射完的弹药会消失吗？</h3></dt><dd><p>不会。信使绕完一圈，会带着剩余弹药停进候补格。点候补格可再次派遣。弹药耗尽的信使自动离场，不占用候补位置。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>提示一定能解完整关吗？</h3></dt><dd><p>不一定。提示只预览目前合法的派遣，找出能立即推进的选择，或建议等待。它不搜寻全部未来顺序，也不会自动派人或保证困局能被挽救。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>重玩会保留什么？</h3></dt><dd><p>已完成关卡、解锁与最佳纪录会保留。按重玩会从所选盘面的起点重新开始；一般刷新则可恢复有效的进行中检查点，但无痕或无法储存的环境可能无法保留。</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>更多相关游戏</h3><p>再看看 WeightPlay 的其他解谜游戏。</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/zh-cn/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="森林 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">森林 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/zh-cn/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="棱镜连线" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">棱镜连线</strong></span></a></div></div><p data-wp-game-access="2.0" lang="zh-Hans" data-runtime-localize="off">可在浏览器免费游玩，无需下载。WeightPlay 是 WeightStudio 的游戏平台。</p></section>
<section id="bootError" role="alert" hidden><p>工坊加载失败。请重新加载或返回 WeightPlay。</p><nav><a href="/zh-cn/games/pawflow/">重新加载</a><a href="/zh-cn/">返回</a></nav></section><noscript><p>工坊加载失败。请重新加载或返回 WeightPlay。</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,ja:`<!doctype html><html lang="ja" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="ja" data-wp-search-title="色ブロックコンベヤー – ベルトコンベヤーの色消し | WeightPlay" data-wp-search-name="色ブロックコンベヤー" data-wp-search-aliases="[&quot;いろ爪ループ&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">色ブロックコンベヤー – ベルトコンベヤーの色消し | WeightPlay</title><meta name="description" content="色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！"><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="色ブロックコンベヤー – ベルトコンベヤーの色消し | WeightPlay"><meta property="og:description" content="色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！"><meta property="og:url" content="https://weightplay.com/ja/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="色ブロックコンベヤー – ベルトコンベヤーの色消し | WeightPlay"><meta name="twitter:description" content="色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！"><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/ja/games/pawflow/#game","name":"色ブロックコンベヤー","description":"色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！","url":"https://weightplay.com/ja/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"ja","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["パズルゲーム"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/ja/games/pawflow/#faq","inLanguage":"ja","mainEntity":[{"@type":"Question","name":"同色なのになぜ撃たない？","acceptedAnswer":{"@type":"Answer","text":"射線で最初にあるピクセルだけが対象です。外側の別色、封印、閉じた方向が妨げます。道を開くか、方向の開放を待ちましょう。"}},{"@type":"Question","name":"残った弾は消える？","acceptedAnswer":{"@type":"Answer","text":"消えません。一周後に残りを持ったまま待機し、その枠を押すと再出発します。空のタンクは自動退出して待機枠を使いません。"}},{"@type":"Question","name":"ヒントで必ず解ける？","acceptedAnswer":{"@type":"Answer","text":"いいえ。今の合法な出発だけを短く試し、進める選択か待機を勧めます。全未来を探索せず、自動出発や必勝の保証はありません。"}},{"@type":"Question","name":"再挑戦で何が残る？","acceptedAnswer":{"@type":"Answer","text":"クリア、解放、最高記録は残ります。再挑戦は最初から、通常の再読み込みは有効な途中保存を再開できます。保存不可の環境では保持できない場合があります。"}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><script src="/src/i18n-ja.js?v=20260719-ja1&wp-media=a912aae3bcbffe60" defer><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="色ブロックコンベヤー" data-state="loading" data-error-title="ゲームを読み込めませんでした" data-error-message="一部のゲーム素材を読み込めません。再試行するかロビーに戻ってください。" role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">色ブロックコンベヤーを読み込み中…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="いろ爪ループを読み込み中…" aria-valuetext="いろ爪ループを読み込み中…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">再試行</button><a class="wp-game-entry-loader-button" href="/ja/">ロビーに戻る</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>一部のゲーム素材を読み込めません。再試行するかロビーに戻ってください。 <a href="/ja/">ロビーに戻る</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">色ブロックコンベヤー</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="カラフルな工房を回るブロックのキツネ配達員"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">ステージ 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>ゲーム開始</button><p id="storageNote" role="status">進行はこのブラウザーに保存されます。</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">色ブロックコンベヤー</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>ベルトへの投入順</span><span>パズルゲーム</span></div><p>色の配達員をベルトに送り、同色ピクセルを消そう。待機枠を満杯にしないで！</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>推奨7歳以上</strong></div><div class="game-info-fact"><strong>2〜8分</strong></div><div class="game-info-fact"><strong>全30ステージ</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>庭のモザイクを修復</h3><p>色ブロックコンベヤーの舞台は庭のモザイク工房です。ブロックのキツネ配達員が限られた色のタンクを背負い、絵を囲むベルトを一周します。狙いを操作するのではなく、出発順を選んで全層のピクセルを消し、待機場所が満杯になるのを防ぎます。大きな同色のかたまりより、内側への道をふさぐ外側の小さなピクセルを先に消す方が役立つこともあります。絵を完成すると次のステージが開きます。主編には固定設計の盤面が30種類あり、同じ盤面の目標だけを増やしたものではありません。</p></section>
<section class="game-info-section"><h3>操作とゲームの流れ</h3><p data-play-rules>「ゲーム開始」を選び、解放されたステージカードを押します。3本の出発列の先頭か、5つの待機枠の配達員を押すと出発します。タッチとマウスは同じ操作です。キー1〜3で出発列、4〜8で待機枠を選べます。TabとEnterも使えます。</p>
<p data-play-rules>ベルトには最大4体が乗れます。各行や列で内側を見て、最初にあるピクセルだけを狙います。同色で、封印が解け、射撃方向が開いている時だけ1発を使います。異なる色や封印は射線をふさぎ、無駄撃ちはしません。弾を使い切ると退出し、残っていれば一周後に待機枠へ入り、再出発できます。5つ目の待機枠に入るだけでは失敗になりません。弾が残った配達員が戻った時点で、すでに5枠すべてが埋まっていると失敗です。移動中の配達員がなく、使える色で進めない場合も終了します。全層を消せば成功。説明や設定を開くと進行は止まります。</p></section>
<section class="game-info-section"><h3>工房の6つの区間</h3><p>1〜5は表面の色と待機枠、6〜10は隠れた下層を学びます。11〜15では2回当てる強化ピクセル、16〜20では中央の封印を開く鍵が登場します。21〜25は射撃可能な方向が交互に変わります。最後の5面は規則を組み合わせ、30面目が最終試練です。5面ごとに区間の確認パズルがあります。デイリーは固定盤面の安全な変化で、記録は別扱い。主編の解放には使われません。</p></section>
<section class="game-info-section"><h3>攻略のヒント</h3><p>外側の色を確認してから内側の色を出しましょう。列の次の2体も確認し、帰還前に待機中の配達員を再出発させて空きを作ります。シャッター面では左右・上下の表示を読みます。ヒントは今役立つ出発を示すだけで全体の解答ではありません。6面目以降は1回だけ直前の出発前へ巻き戻せます。補助で弾は増えません。クリアで1つ、表示された出発目標以下でさらに1つ、それを補助なしで達成すると3つ目の星を獲得します。</p></section>
<section class="game-info-section"><h3>設計について</h3><p>盤面と配達員は実際の3D形状で、規則は独立した固定時間ステップの処理で決まります。画面の比率やカメラで有利な通路が増えることはありません。5色にはA〜Eの記号も付いています。キー操作もポインターと同じ出発制限に従います。急がせる制限時間はなく、出発前の計画もパズルの一部です。最高の星数と出発記録は下がりません。技能表示は遊びの活動であり、知能や医療の評価ではありません。</p></section>
<section class="game-info-section"><h3>プレイヤーと保存</h3><p>推奨7歳以上、1回の目安は2〜8分です。JavaScriptと対応WebGLが必要な1人用ブラウザーゲームで、ゲーム用アカウントや購入、広告枠は不要です。進行と途中のチェックポイントは使える場合にこのブラウザーへ保存します。サイトデータ削除で保存も消えます。保存できなければ今回のセッションのみと表示されます。再読み込み後、同じステージを選ぶと有効な途中データを再開できます。明示的な終了はその挑戦だけを破棄します。背景では停止し、戻っても経過分を進めません。デイリーはUTC午前0時に更新し、記録は最大14件です。</p></section></div><h2 id="faq">よくある質問</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>同色なのになぜ撃たない？</h3></dt><dd><p>射線で最初にあるピクセルだけが対象です。外側の別色、封印、閉じた方向が妨げます。道を開くか、方向の開放を待ちましょう。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>残った弾は消える？</h3></dt><dd><p>消えません。一周後に残りを持ったまま待機し、その枠を押すと再出発します。空のタンクは自動退出して待機枠を使いません。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>ヒントで必ず解ける？</h3></dt><dd><p>いいえ。今の合法な出発だけを短く試し、進める選択か待機を勧めます。全未来を探索せず、自動出発や必勝の保証はありません。</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>再挑戦で何が残る？</h3></dt><dd><p>クリア、解放、最高記録は残ります。再挑戦は最初から、通常の再読み込みは有効な途中保存を再開できます。保存不可の環境では保持できない場合があります。</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>関連ゲームをもっと見る</h3><p>WeightPlay のほかのパズルもご覧ください。</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/ja/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="森の2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">森の2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/ja/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="プリズムの道" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">プリズムの道</strong></span></a></div></div><p data-wp-game-access="2.0" lang="ja" data-runtime-localize="off">ブラウザーで無料で遊べ、ダウンロードは不要です。WeightPlay は WeightStudio のゲームプラットフォームです。</p></section>
<section id="bootError" role="alert" hidden><p>工房を読み込めません。再読み込みするか WeightPlay に戻ってください。</p><nav><a href="/ja/games/pawflow/">再読込</a><a href="/ja/">戻る</a></nav></section><noscript><p>工房を読み込めません。再読み込みするか WeightPlay に戻ってください。</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,ko:`<!doctype html><html lang="ko" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="ko" data-wp-search-title="색 블록 컨베이어 – 컨베이어 같은 색 지우기 | WeightPlay" data-wp-search-name="색 블록 컨베이어" data-wp-search-aliases="[&quot;색발자국 루프&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">색 블록 컨베이어 – 컨베이어 같은 색 지우기 | WeightPlay</title><meta name="description" content="색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="색 블록 컨베이어 – 컨베이어 같은 색 지우기 | WeightPlay"><meta property="og:description" content="색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요."><meta property="og:url" content="https://weightplay.com/ko/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="색 블록 컨베이어 – 컨베이어 같은 색 지우기 | WeightPlay"><meta name="twitter:description" content="색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/ko/games/pawflow/#game","name":"색 블록 컨베이어","description":"색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요.","url":"https://weightplay.com/ko/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"ko","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["퍼즐 게임"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/ko/games/pawflow/#faq","inLanguage":"ko","mainEntity":[{"@type":"Question","name":"같은 색인데 왜 쏘지 않나요?","acceptedAnswer":{"@type":"Answer","text":"안쪽으로 첫 번째 채워진 칸만 대상입니다. 다른 바깥 색, 잠긴 픽셀, 닫힌 방향이 막습니다. 길을 열거나 해당 방향이 열리기를 기다리세요."}},{"@type":"Question","name":"남은 탄약은 사라지나요?","acceptedAnswer":{"@type":"Answer","text":"아닙니다. 한 바퀴 후 남은 탄약을 가진 채 기다리며 해당 칸을 누르면 다시 출발합니다. 빈 탱크는 자동 퇴장하고 대기 공간을 쓰지 않습니다."}},{"@type":"Question","name":"힌트로 반드시 풀 수 있나요?","acceptedAnswer":{"@type":"Answer","text":"아닙니다. 현재 합법적인 출발을 짧게 비교해 진전이나 대기를 제안합니다. 미래 전체를 탐색하거나 자동 출발하지 않고, 이미 불리한 상태의 성공도 보장하지 않습니다."}},{"@type":"Question","name":"다시 시작하면 무엇이 남나요?","acceptedAnswer":{"@type":"Answer","text":"완료, 잠금 해제, 최고 기록은 남습니다. 다시 하기는 처음부터 시작하고 일반 새로고침은 유효한 체크포인트를 복구할 수 있습니다. 저장 불가 환경에서는 유지되지 않을 수 있습니다."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="색 블록 컨베이어" data-state="loading" data-error-title="게임을 불러오지 못했습니다" data-error-message="일부 게임 리소스를 불러오지 못했습니다. 다시 시도하거나 로비로 돌아가세요." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">불러오는 중: 색 블록 컨베이어</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="불러오는 중: 색 블록 컨베이어" aria-valuetext="불러오는 중: 색 블록 컨베이어"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">다시 시도</button><a class="wp-game-entry-loader-button" href="/ko/">로비로 돌아가기</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>일부 게임 리소스를 불러오지 못했습니다. 다시 시도하거나 로비로 돌아가세요. <a href="/ko/">로비로 돌아가기</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-fd37493d95a8&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">색 블록 컨베이어</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="알록달록한 공방을 도는 블록 여우 배달원"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">스테이지 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>게임 시작</button><p id="storageNote" role="status">진행 상황은 이 브라우저에 저장됩니다.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">색 블록 컨베이어</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>컨베이어 투입 순서</span><span>퍼즐 게임</span></div><p>색 배달원을 벨트로 보내 같은 색 픽셀을 지우세요. 대기 칸을 가득 채우지 마세요.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>7세 이상 권장</strong></div><div class="game-info-fact"><strong>2–8분</strong></div><div class="game-info-fact"><strong>총 30개 스테이지</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>정원의 모자이크 복원</h3><p>색 블록 컨베이어는 정원의 모자이크 공방을 배경으로 합니다. 블록 여우 배달원은 한정된 색 탱크를 메고 그림을 둘러싼 벨트를 돕니다. 직접 조준하는 대신 출발 순서를 골라 모든 층의 픽셀을 지우고 대기 공간이 넘치지 않게 하세요. 큰 같은 색 영역보다 안쪽 길을 막는 작은 바깥 픽셀이 더 중요할 때도 있습니다. 그림을 완성하면 다음 스테이지가 열립니다. 주 캠페인은 목표 점수만 올린 반복판이 아니라 직접 설계한 고정 보드 30개입니다.</p></section>
<section class="game-info-section"><h3>조작과 게임 흐름</h3><p data-play-rules>게임 시작 후 열린 스테이지 카드를 누르세요. 출발 줄 세 개 중 맨 앞 배달원이나 대기 칸 다섯 개의 배달원을 누르면 출발합니다. 터치와 마우스는 동일합니다. 키보드 1–3은 출발 줄, 4–8은 대기 칸이며 Tab과 Enter도 지원합니다.</p>
<p data-play-rules>벨트에는 최대 네 명이 탑니다. 각 행이나 열에서 안쪽을 바라보며 첫 번째로 채워진 칸만 겨냥합니다. 같은 색이고 잠금이 풀렸으며 발사 방향이 열려 있어야 한 발을 사용합니다. 다른 색이나 잠긴 픽셀은 길을 막을 뿐 탄약을 낭비하지 않습니다. 탄약이 없으면 퇴장하고 남으면 한 바퀴 뒤 대기 칸으로 돌아와 다시 출발할 수 있습니다. 다섯 번째 대기 칸에 들어가는 것만으로는 실패하지 않습니다. 탄약이 남은 배달원이 돌아왔을 때 다섯 칸이 이미 모두 차 있으면 실패합니다. 움직이는 배달원 없이 사용 가능한 색으로 더 진행할 수 없어도 종료됩니다. 모든 층을 지우면 성공하며 설명과 설정은 게임을 멈춥니다.</p></section>
<section class="game-info-section"><h3>공방의 여섯 구간</h3><p>1–5는 드러난 색과 대기 공간을, 6–10은 숨은 층을 소개합니다. 11–15는 두 번 맞혀야 하는 강화 픽셀, 16–20은 중앙 잠금을 여는 열쇠를 다룹니다. 21–25는 열린 발사 방향이 번갈아 바뀝니다. 마지막 다섯 보드는 규칙을 결합하며 30번째가 최종 도전입니다. 다섯 스테이지마다 배운 내용을 확인하는 퍼즐이 있습니다. 오늘의 퍼즐은 설계된 보드를 안전하게 변형하며 별도 기록을 사용하고 캠페인 잠금을 열지 않습니다.</p></section>
<section class="game-info-section"><h3>실용적인 팁</h3><p>안쪽 색을 보내기 전에 바깥 색을 살피세요. 각 줄의 다음 두 배달원을 확인하고 돌아오기 전에 대기 배달원을 보내 빈자리를 만드세요. 셔터에서는 좌우 또는 상하 표시를 읽으세요. 힌트는 당장 유용한 출발만 제안하며 전체 해답을 보장하지 않습니다. 6부터 한 번만 마지막 출발 전으로 되돌릴 수 있습니다. 보조 기능은 탄약을 만들지 않습니다. 완료로 별 하나, 표시된 출발 목표 이내로 하나, 두 조건을 보조 없이 달성하면 세 번째 별을 얻습니다.</p></section>
<section class="game-info-section"><h3>설계 설명</h3><p>보드와 배달원은 실제 3D이고 규칙은 독립된 고정 시간 단계의 시뮬레이션이 결정합니다. 화면 비율이나 카메라가 추가 통로나 유리한 행동을 주지 않습니다. 다섯 색에는 A–E 기호도 있습니다. 키보드와 포인터는 같은 출발 제한을 따릅니다. 서두르게 하는 제한 시간은 없으며 출발 전 계획도 퍼즐입니다. 최고 별과 출발 기록은 나빠지지 않습니다. 능력 표시는 놀이 활동의 설명이지 지능이나 의료 평가가 아닙니다.</p></section>
<section class="game-info-section"><h3>플레이어와 저장</h3><p>7세 이상 권장이며 한 번에 약 2–8분을 목표로 합니다. JavaScript와 호환 WebGL이 필요한 1인 브라우저 게임입니다. 게임 계정, 구매, 광고 칸은 필요 없습니다. 가능한 경우 진행과 체크포인트는 이 브라우저에 저장되고 사이트 데이터를 지우면 함께 사라집니다. 저장이 불가능하면 이번 세션만 유지된다는 알림이 나옵니다. 새로고침 뒤 같은 스테이지를 고르면 유효한 저장을 이어갈 수 있습니다. 명시적으로 나가면 해당 도전만 폐기합니다. 백그라운드에서는 멈추고 지나간 시간을 한꺼번에 진행하지 않습니다. 오늘의 퍼즐은 UTC 자정에 바뀌고 최대 14개 기록을 보관합니다.</p></section></div><h2 id="faq">자주 묻는 질문</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>같은 색인데 왜 쏘지 않나요?</h3></dt><dd><p>안쪽으로 첫 번째 채워진 칸만 대상입니다. 다른 바깥 색, 잠긴 픽셀, 닫힌 방향이 막습니다. 길을 열거나 해당 방향이 열리기를 기다리세요.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>남은 탄약은 사라지나요?</h3></dt><dd><p>아닙니다. 한 바퀴 후 남은 탄약을 가진 채 기다리며 해당 칸을 누르면 다시 출발합니다. 빈 탱크는 자동 퇴장하고 대기 공간을 쓰지 않습니다.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>힌트로 반드시 풀 수 있나요?</h3></dt><dd><p>아닙니다. 현재 합법적인 출발을 짧게 비교해 진전이나 대기를 제안합니다. 미래 전체를 탐색하거나 자동 출발하지 않고, 이미 불리한 상태의 성공도 보장하지 않습니다.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>다시 시작하면 무엇이 남나요?</h3></dt><dd><p>완료, 잠금 해제, 최고 기록은 남습니다. 다시 하기는 처음부터 시작하고 일반 새로고침은 유효한 체크포인트를 복구할 수 있습니다. 저장 불가 환경에서는 유지되지 않을 수 있습니다.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>더 많은 관련 게임</h3><p>WeightPlay의 다른 퍼즐도 둘러보세요.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/ko/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="숲속 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">숲속 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/ko/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="프리즘 길 잇기" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">프리즘 길 잇기</strong></span></a></div></div><p data-wp-game-access="2.0" lang="ko" data-runtime-localize="off">브라우저에서 무료로 플레이할 수 있으며 다운로드가 필요하지 않습니다. WeightPlay는 WeightStudio의 게임 플랫폼입니다.</p></section>
<section id="bootError" role="alert" hidden><p>공방을 불러올 수 없습니다. 새로고침하거나 WeightPlay로 돌아가세요.</p><nav><a href="/ko/games/pawflow/">새로고침</a><a href="/ko/">뒤로</a></nav></section><noscript><p>공방을 불러올 수 없습니다. 새로고침하거나 WeightPlay로 돌아가세요.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,es:`<!doctype html><html lang="es" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="es" data-wp-search-title="Cinta de colores – Eliminación de colores en cinta | WeightPlay" data-wp-search-name="Cinta de colores" data-wp-search-aliases="[&quot;Patas en órbita&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Cinta de colores – Eliminación de colores en cinta | WeightPlay</title><meta name="description" content="Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Cinta de colores – Eliminación de colores en cinta | WeightPlay"><meta property="og:description" content="Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera."><meta property="og:url" content="https://weightplay.com/es/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Cinta de colores – Eliminación de colores en cinta | WeightPlay"><meta name="twitter:description" content="Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/es/games/pawflow/#game","name":"Cinta de colores","description":"Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera.","url":"https://weightplay.com/es/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"es","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Juego de puzles"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/es/games/pawflow/#faq","inLanguage":"es","mainEntity":[{"@type":"Question","name":"¿Por qué ignora un color igual?","acceptedAnswer":{"@type":"Answer","text":"Solo se puede alcanzar la primera casilla ocupada. Un color exterior diferente, un sello o el lado cerrado bloquean el tiro. Abre el camino o espera la compuerta."}},{"@type":"Question","name":"¿Se pierden las cargas restantes?","acceptedAnswer":{"@type":"Answer","text":"No. El mensajero espera con las cargas que le quedan y puede salir de nuevo. Los depósitos vacíos salen automáticamente sin ocupar puestos de espera."}},{"@type":"Question","name":"¿La pista garantiza ganar?","acceptedAnswer":{"@type":"Answer","text":"No. Compara envíos legales inmediatos o sugiere esperar. No explora todos los futuros, no envía por ti y no garantiza rescatar una posición mala."}},{"@type":"Question","name":"¿Qué queda al reiniciar?","acceptedAnswer":{"@type":"Answer","text":"Niveles completados, desbloqueos y récords. Repetir empieza el tablero desde cero; recargar normalmente puede recuperar un punto guardado válido, salvo limitaciones de almacenamiento."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Cinta de colores" data-state="loading" data-error-title="No se pudo cargar el juego" data-error-message="No se pudieron cargar algunos recursos. Inténtalo de nuevo o vuelve al lobby." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Cargando Cinta de colores…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Cargando Patas en órbita…" aria-valuetext="Cargando Patas en órbita…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Reintentar</button><a class="wp-game-entry-loader-button" href="/es/">Volver al lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>No se pudieron cargar algunos recursos. Inténtalo de nuevo o vuelve al lobby. <a href="/es/">Volver al lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Cinta de colores</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Zorros de bloques repartiendo color alrededor de un taller de mosaicos"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Nivel 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Jugar</button><p id="storageNote" role="status">El progreso se guarda en este navegador.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Cinta de colores</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Orden de envío a la cinta</span><span>Juego de puzles</span></div><p>Envía mensajeros por la cinta, elimina píxeles del mismo color y evita llenar las plazas de espera.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Edad sugerida: 7+</strong></div><div class="game-info-fact"><strong>2–8 minutos</strong></div><div class="game-info-fact"><strong>30 niveles diseñados</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Restaura los mosaicos del jardín</h3><p>Cinta de colores transcurre en un taller de mosaicos de jardín. Los zorros de bloques llevan depósitos limitados de color por una cinta que rodea un dibujo. Tú eliges el orden de salida: los mensajeros se mueven y disparan solos. Elimina todas las capas sin llenar la zona de espera. Un pequeño píxel exterior puede bloquear una zona interior importante, así que la mancha más grande no siempre es la mejor primera elección. Completar un dibujo abre el nivel siguiente. La campaña tiene treinta tableros diseñados, no un único tablero repetido con metas mayores.</p></section>
<section class="game-info-section"><h3>Controles y ciclo de juego</h3><p data-play-rules>Pulsa Jugar y una tarjeta de nivel desbloqueado. Envía al primer mensajero de una de las tres colas o a uno de los cinco puestos de espera. Ratón y pantalla táctil usan las mismas acciones. Las teclas 1–3 eligen colas y 4–8 puestos; también funcionan Tab y Enter.</p>
<p data-play-rules>Caben cuatro mensajeros en la cinta. En cada fila o columna solo cuenta la primera casilla ocupada hacia dentro. Un impacto del mismo color sobre un píxel accesible gasta una carga. Otro color, un sello o una compuerta cerrada bloquea el disparo sin gastar cargas. Un depósito vacío sale; uno con cargas vuelve a un puesto tras una vuelta y puede salir otra vez. Ocupar el quinto puesto de espera es seguro. Pierdes si otro mensajero vuelve con cargas cuando los cinco puestos ya están ocupados. También pierdes si no hay mensajeros en movimiento y ningún color disponible permite avanzar. Borra todas las capas para ganar. Ayuda y ajustes pausan la simulación.</p></section>
<section class="game-info-section"><h3>Seis tramos del taller</h3><p>Los niveles 1–5 enseñan colores expuestos y espacio de espera; 6–10 añaden capas ocultas; 11–15, píxeles reforzados que necesitan dos impactos. En 16–20 debes recoger todas las llaves para abrir el centro sellado. En 21–25 alternan los lados que pueden disparar. Los últimos cinco combinan las reglas y el 30 cierra el capítulo. Cada grupo de cinco termina con un desafío. El puzle diario varía un tablero diseñado y guarda récords separados, sin desbloquear la campaña.</p></section>
<section class="game-info-section"><h3>Consejos prácticos</h3><p>Mira el exterior y los dos siguientes mensajeros de cada cola. Reenvía uno en espera antes de que vuelva otro. Lee el indicador izquierda/derecha o arriba/abajo. Pista propone progreso inmediato, no una solución completa garantizada. Desde el nivel 6 puedes deshacer una sola vez hasta antes del último envío. Las ayudas no crean munición. Obtienes una estrella por completar, otra por no superar el objetivo de envíos y la tercera si además no usas Pista ni Deshacer.</p></section>
<section class="game-info-section"><h3>Notas de diseño</h3><p>La escena usa geometría 3D real y reglas separadas en una simulación de paso fijo. El tamaño de pantalla no revela más rutas ni cambia las acciones. Los colores llevan letras A–E. Teclado y puntero comparten límites de salida. No hay cuenta atrás: pensar antes de enviar forma parte del juego. Las mejores estrellas y récords no disminuyen. Las etiquetas de habilidades describen actividades lúdicas, no evaluaciones médicas ni de inteligencia.</p></section>
<section class="game-info-section"><h3>Jugadores y guardado local</h3><p>Edad sugerida: 7+; una tentativa está pensada para unos 2–8 minutos. Juego individual de navegador con JavaScript y WebGL compatible, sin cuenta de juego, compras ni espacio publicitario. El navegador guarda progreso e intentos cuando puede; borrar sus datos elimina las partidas. Si no hay almacenamiento, solo se conserva esta sesión y se avisa. Tras recargar, elegir el mismo nivel permite restaurar un intento válido. Salir explícitamente descarta ese intento, no los niveles completados. El fondo pausa sin recuperar tiempo perdido. El diario cambia a medianoche UTC y conserva hasta catorce récords.</p></section></div><h2 id="faq">Preguntas</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>¿Por qué ignora un color igual?</h3></dt><dd><p>Solo se puede alcanzar la primera casilla ocupada. Un color exterior diferente, un sello o el lado cerrado bloquean el tiro. Abre el camino o espera la compuerta.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>¿Se pierden las cargas restantes?</h3></dt><dd><p>No. El mensajero espera con las cargas que le quedan y puede salir de nuevo. Los depósitos vacíos salen automáticamente sin ocupar puestos de espera.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>¿La pista garantiza ganar?</h3></dt><dd><p>No. Compara envíos legales inmediatos o sugiere esperar. No explora todos los futuros, no envía por ti y no garantiza rescatar una posición mala.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>¿Qué queda al reiniciar?</h3></dt><dd><p>Niveles completados, desbloqueos y récords. Repetir empieza el tablero desde cero; recargar normalmente puede recuperar un punto guardado válido, salvo limitaciones de almacenamiento.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Más juegos relacionados</h3><p>Descubre más rompecabezas de WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/es/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="2048 del bosque" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">2048 del bosque</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/es/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Rutas de prismas" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Rutas de prismas</strong></span></a></div></div><p data-wp-game-access="2.0" lang="es" data-runtime-localize="off">Juega gratis en tu navegador, sin descargas. WeightPlay es la plataforma de juegos de WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>No se pudo cargar el taller. Recarga o vuelve a WeightPlay.</p><nav><a href="/es/games/pawflow/">Recargar</a><a href="/es/">Volver</a></nav></section><noscript><p>No se pudo cargar el taller. Recarga o vuelve a WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,"pt-BR":`<!doctype html><html lang="pt-BR" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="pt-BR" data-wp-search-title="Esteira de cores – Eliminação de cores na esteira | WeightPlay" data-wp-search-name="Esteira de cores" data-wp-search-aliases="[&quot;Patas em órbita&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Esteira de cores – Eliminação de cores na esteira | WeightPlay</title><meta name="description" content="Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Esteira de cores – Eliminação de cores na esteira | WeightPlay"><meta property="og:description" content="Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem."><meta property="og:url" content="https://weightplay.com/pt-br/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Esteira de cores – Eliminação de cores na esteira | WeightPlay"><meta name="twitter:description" content="Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/pt-br/games/pawflow/#game","name":"Esteira de cores","description":"Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem.","url":"https://weightplay.com/pt-br/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"pt-BR","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Jogo de quebra-cabeça"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/pt-br/games/pawflow/#faq","inLanguage":"pt-BR","mainEntity":[{"@type":"Question","name":"Por que uma cor igual é ignorada?","acceptedAnswer":{"@type":"Answer","text":"Só a primeira casa ocupada pode receber o disparo. Outra cor, um selo ou um lado fechado bloqueia a oportunidade. Abra o caminho ou espere a comporta."}},{"@type":"Question","name":"As cargas restantes desaparecem?","acceptedAnswer":{"@type":"Answer","text":"Não. O entregador espera com suas cargas e pode sair novamente. Um tanque vazio sai automaticamente e não ocupa vaga de espera."}},{"@type":"Question","name":"A dica garante a vitória?","acceptedAnswer":{"@type":"Answer","text":"Não. Ela compara envios legais imediatos ou pede para esperar. Não busca todos os futuros, não envia por você e não garante salvar uma posição ruim."}},{"@type":"Question","name":"O que permanece ao reiniciar?","acceptedAnswer":{"@type":"Answer","text":"Fases concluídas, desbloqueios e recordes. Repetir reinicia o tabuleiro; recarregar normalmente pode recuperar um ponto válido, dependendo da disponibilidade de armazenamento."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Esteira de cores" data-state="loading" data-error-title="Não foi possível carregar o jogo" data-error-message="Alguns recursos não carregaram. Tente novamente ou volte ao lobby." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Carregando Esteira de cores…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Carregando Patas em órbita…" aria-valuetext="Carregando Patas em órbita…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Tentar novamente</button><a class="wp-game-entry-loader-button" href="/pt-br/">Voltar ao lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Alguns recursos não carregaram. Tente novamente ou volte ao lobby. <a href="/pt-br/">Voltar ao lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Esteira de cores</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Raposas de blocos levando cores em uma oficina de mosaicos"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Fase 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Jogar</button><p id="storageNote" role="status">O progresso fica salvo neste navegador.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Esteira de cores</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Ordem de envio à esteira</span><span>Jogo de quebra-cabeça</span></div><p>Envie entregadores pela esteira, remova pixels da mesma cor e não deixe as vagas de espera lotarem.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Idade sugerida: 7+</strong></div><div class="game-info-fact"><strong>2–8 minutos</strong></div><div class="game-info-fact"><strong>30 fases criadas à mão</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Restaure os mosaicos do jardim</h3><p>Esteira de cores acontece em uma oficina de mosaicos no jardim. Raposas de blocos levam tanques limitados de cor pela esteira ao redor de uma figura. Você escolhe a ordem de saída; os entregadores andam e disparam sozinhos. Limpe todas as camadas sem lotar a espera. Um pequeno pixel externo pode bloquear uma região interna importante, por isso a maior área nem sempre é a melhor primeira escolha. Uma figura completa abre a fase seguinte. A campanha possui trinta tabuleiros desenhados, não apenas um tabuleiro repetido com metas maiores.</p></section>
<section class="game-info-section"><h3>Controles e ciclo de jogo</h3><p data-play-rules>Toque em Jogar e em uma fase desbloqueada. Envie o primeiro entregador de uma das três filas ou um dos cinco lugares de espera. Mouse e toque usam as mesmas ações. As teclas 1–3 escolhem filas e 4–8 escolhem vagas; Tab e Enter também funcionam.</p>
<p data-play-rules>Até quatro entregadores cabem na esteira. Em cada linha ou coluna, só vale a primeira casa ocupada em direção ao centro. Um acerto em pixel acessível da mesma cor gasta uma carga. Outra cor, um selo ou uma comporta fechada bloqueia o disparo sem gastar cargas. Tanques vazios saem; com cargas restantes, o entregador estaciona após uma volta e pode sair de novo. Ocupar a quinta vaga de espera não causa derrota. Você perde se outro entregador voltar com cargas quando as cinco vagas já estiverem ocupadas. Também perde se ninguém estiver em movimento e nenhuma cor disponível permitir avançar. Limpe todas as camadas para vencer. Ajuda e configurações pausam a simulação.</p></section>
<section class="game-info-section"><h3>Seis trechos da oficina</h3><p>As fases 1–5 ensinam cores expostas e espaço de espera; 6–10 revelam camadas; 11–15 trazem pixels reforçados que precisam de dois acertos. Nas fases 16–20, pegue todas as chaves para abrir o centro. Em 21–25, os lados de disparo alternam. As últimas cinco combinam as regras e a fase 30 encerra o capítulo. Cada grupo de cinco tem um desafio final. O desafio diário varia um tabuleiro desenhado e mantém recordes separados, sem desbloquear a campanha.</p></section>
<section class="game-info-section"><h3>Dicas práticas</h3><p>Observe as cores externas e os dois próximos entregadores de cada fila. Envie um que está esperando antes de outro voltar. Leia esquerda/direita ou cima/baixo nas comportas. Dica sugere progresso imediato, não uma solução completa garantida. A partir da fase 6, há um Desfazer por tentativa, voltando ao último envio. Ajuda não cria munição. Uma estrela vem da conclusão; outra, de respeitar a meta de envios; a terceira exige também não usar Dica nem Desfazer.</p></section>
<section class="game-info-section"><h3>Notas de design</h3><p>A cena usa geometria 3D real e regras separadas em passos de tempo fixos. Tamanho de tela não revela mais caminhos nem altera ações. As cores têm símbolos A–E. Teclado e ponteiro seguem os mesmos limites. Não há contagem regressiva: planejar a saída é parte da diversão. Melhores estrelas e recordes nunca pioram. As habilidades descrevem atividades de jogo, não avaliações de inteligência ou saúde.</p></section>
<section class="game-info-section"><h3>Jogadores e dados locais</h3><p>Idade sugerida: 7+; cada tentativa foi pensada para cerca de 2–8 minutos. Jogo individual de navegador com JavaScript e WebGL compatível, sem conta de jogo, compras ou espaço de anúncios. Progresso e pontos de controle ficam neste navegador quando possível; limpar dados do site os remove. Sem armazenamento, a sessão continua com aviso e sem persistência. Após recarregar, selecione a mesma fase para retomar um ponto válido. Sair descarta somente aquela tentativa. Em segundo plano, o jogo pausa sem compensar tempo. O diário muda à meia-noite UTC e guarda até catorze recordes.</p></section></div><h2 id="faq">Perguntas</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Por que uma cor igual é ignorada?</h3></dt><dd><p>Só a primeira casa ocupada pode receber o disparo. Outra cor, um selo ou um lado fechado bloqueia a oportunidade. Abra o caminho ou espere a comporta.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>As cargas restantes desaparecem?</h3></dt><dd><p>Não. O entregador espera com suas cargas e pode sair novamente. Um tanque vazio sai automaticamente e não ocupa vaga de espera.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>A dica garante a vitória?</h3></dt><dd><p>Não. Ela compara envios legais imediatos ou pede para esperar. Não busca todos os futuros, não envia por você e não garante salvar uma posição ruim.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>O que permanece ao reiniciar?</h3></dt><dd><p>Fases concluídas, desbloqueios e recordes. Repetir reinicia o tabuleiro; recarregar normalmente pode recuperar um ponto válido, dependendo da disponibilidade de armazenamento.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Mais jogos relacionados</h3><p>Conheça outros quebra-cabeças da WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/pt-br/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="2048 da floresta" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">2048 da floresta</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/pt-br/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Caminhos de prisma" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Caminhos de prisma</strong></span></a></div></div><p data-wp-game-access="2.0" lang="pt-BR" data-runtime-localize="off">Jogue grátis no navegador, sem precisar baixar nada. WeightPlay é a plataforma de jogos da WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>Não foi possível carregar a oficina. Recarregue ou volte ao WeightPlay.</p><nav><a href="/pt-br/games/pawflow/">Recarregar</a><a href="/pt-br/">Voltar</a></nav></section><noscript><p>Não foi possível carregar a oficina. Recarregue ou volte ao WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,fr:`<!doctype html><html lang="fr" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="fr" data-wp-search-title="Convoyeur de couleurs – Élimination de couleurs sur tapis roulant | WeightPlay" data-wp-search-name="Convoyeur de couleurs" data-wp-search-aliases="[&quot;Pattes en boucle&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Convoyeur de couleurs – Élimination de couleurs sur tapis roulant | WeightPlay</title><meta name="description" content="Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Convoyeur de couleurs – Élimination de couleurs sur tapis roulant | WeightPlay"><meta property="og:description" content="Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres."><meta property="og:url" content="https://weightplay.com/fr/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Convoyeur de couleurs – Élimination de couleurs sur tapis roulant | WeightPlay"><meta name="twitter:description" content="Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/fr/games/pawflow/#game","name":"Convoyeur de couleurs","description":"Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres.","url":"https://weightplay.com/fr/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"fr","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Jeu de réflexion"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/fr/games/pawflow/#faq","inLanguage":"fr","mainEntity":[{"@type":"Question","name":"Pourquoi une couleur assortie est-elle ignorée ?","acceptedAnswer":{"@type":"Answer","text":"Seule la première case occupée est ciblée. Une couleur extérieure différente, un sceau ou un côté fermé bloque le tir. Ouvrez un passage ou attendez le volet."}},{"@type":"Question","name":"Les charges restantes disparaissent-elles ?","acceptedAnswer":{"@type":"Answer","text":"Non. Le coursier conserve ses charges en attente et peut repartir. Les réservoirs vides quittent automatiquement le tapis sans occuper de place d’attente."}},{"@type":"Question","name":"Un indice garantit-il la victoire ?","acceptedAnswer":{"@type":"Answer","text":"Non. Il compare les départs immédiats autorisés ou propose d’attendre. Il ne cherche pas tous les futurs, n’envoie personne et ne garantit pas de sauver une mauvaise position."}},{"@type":"Question","name":"Que conserve une nouvelle tentative ?","acceptedAnswer":{"@type":"Answer","text":"Niveaux terminés, déverrouillages et records. Rejouer recommence le plateau ; un rechargement normal peut restaurer un point valide, selon la disponibilité du stockage."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Convoyeur de couleurs" data-state="loading" data-error-title="Impossible de charger le jeu" data-error-message="Certaines ressources n’ont pas pu être chargées. Réessayez ou retournez au lobby." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Chargement de Convoyeur de couleurs…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Chargement de Pattes en boucle…" aria-valuetext="Chargement de Pattes en boucle…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Réessayer</button><a class="wp-game-entry-loader-button" href="/fr/">Retour au lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Certaines ressources n’ont pas pu être chargées. Réessayez ou retournez au lobby. <a href="/fr/">Retour au lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Convoyeur de couleurs</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Des renards en blocs autour d’un atelier de mosaïques colorées"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Niveau 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Jouer</button><p id="storageNote" role="status">La progression est enregistrée dans ce navigateur.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Convoyeur de couleurs</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Ordre d’envoi sur le convoyeur</span><span>Jeu de réflexion</span></div><p>Envoyez les coursiers sur le tapis, effacez les pixels assortis et gardez des places libres.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Âge conseillé : 7+</strong></div><div class="game-info-fact"><strong>2–8 minutes</strong></div><div class="game-info-fact"><strong>30 niveaux conçus</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Restaurez les mosaïques du jardin</h3><p>Convoyeur de couleurs se déroule dans un atelier de mosaïques de jardin. Des renards en blocs transportent des réserves limitées de couleur sur un tapis autour d’une image. Vous choisissez leur ordre de départ ; ils avancent et tirent automatiquement. Effacez toutes les couches sans remplir l’attente. Un petit pixel extérieur peut bloquer une zone intérieure importante : la plus grande tache n’est donc pas toujours le meilleur premier choix. Chaque image terminée ouvre le niveau suivant. La campagne comporte trente plateaux conçus, et non le même plateau répété avec un objectif plus élevé.</p></section>
<section class="game-info-section"><h3>Commandes et déroulement</h3><p data-play-rules>Choisissez Jouer, puis une carte de niveau déverrouillé. Envoyez la tête de l’une des trois files ou un coursier placé dans l’un des cinq emplacements d’attente. Souris et tactile ont les mêmes actions. Les touches 1–3 choisissent les files et 4–8 les places ; Tab et Entrée fonctionnent aussi.</p>
<p data-play-rules>Le tapis accueille quatre coursiers. À chaque ligne ou colonne, seul le premier emplacement occupé vers le centre peut être touché. Un impact sur un pixel accessible de la même couleur consomme une charge. Une autre couleur, un sceau ou un volet fermé bloque sans gaspiller de charge. Un réservoir vide quitte le tapis ; sinon, le coursier rejoint l’attente après un tour et peut repartir. Occuper la cinquième place d’attente ne fait pas perdre. Vous perdez si un autre coursier revient avec des charges alors que les cinq places sont déjà occupées. Vous perdez aussi si aucun coursier ne bouge et qu’aucune couleur disponible ne permet d’avancer. Effacez toutes les couches pour gagner. L’aide et les réglages mettent la simulation en pause.</p></section>
<section class="game-info-section"><h3>Six sections de l’atelier</h3><p>Les niveaux 1–5 enseignent couleurs visibles et attente ; 6–10 révèlent des couches ; 11–15 ajoutent des pixels renforcés demandant deux impacts. En 16–20, toutes les clés ouvrent le centre scellé. En 21–25, les côtés autorisés alternent. Les cinq derniers combinent les règles, et le niveau 30 conclut le chapitre. Chaque groupe de cinq se termine par une épreuve. Le défi du jour varie un plateau conçu et possède ses propres records sans ouvrir la campagne.</p></section>
<section class="game-info-section"><h3>Conseils pratiques</h3><p>Observez l’extérieur et les deux coursiers annoncés dans chaque file. Renvoyez un coursier en attente avant un retour. Lisez gauche/droite ou haut/bas sur les volets. Indice suggère un progrès immédiat, pas une solution totale garantie. Dès le niveau 6, une annulation par tentative restaure l’état avant le dernier départ. Les aides ne créent pas de charges. Une étoile récompense la réussite, une autre le respect de l’objectif de départs, et la troisième les deux conditions sans Indice ni Annuler.</p></section>
<section class="game-info-section"><h3>Notes de conception</h3><p>La scène est en vraie géométrie 3D, les règles étant calculées séparément à pas fixe. L’écran ou la caméra ne révèlent pas de routes supplémentaires. Les couleurs portent aussi A–E. Clavier et pointeur partagent les mêmes limites. Aucun compte à rebours n’impose de se presser : réfléchir fait partie du jeu. Les meilleurs résultats ne baissent jamais. Les compétences décrivent des activités ludiques, et non des tests médicaux ou d’intelligence.</p></section>
<section class="game-info-section"><h3>Joueurs et sauvegardes</h3><p>Âge conseillé : 7+, avec des tentatives prévues pour environ 2–8 minutes. Jeu solo de navigateur nécessitant JavaScript et WebGL compatible, sans compte de jeu, achats ou emplacement publicitaire. Le navigateur conserve progression et points de reprise si possible ; effacer les données du site les supprime. Sinon, un message indique le mode session seule. Après rechargement, sélectionner le même niveau propose une reprise valide. Quitter abandonne seulement la tentative. L’arrière-plan suspend sans rattrapage temporel. Le défi change à minuit UTC et garde au maximum quatorze records quotidiens.</p></section></div><h2 id="faq">Questions</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Pourquoi une couleur assortie est-elle ignorée ?</h3></dt><dd><p>Seule la première case occupée est ciblée. Une couleur extérieure différente, un sceau ou un côté fermé bloque le tir. Ouvrez un passage ou attendez le volet.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Les charges restantes disparaissent-elles ?</h3></dt><dd><p>Non. Le coursier conserve ses charges en attente et peut repartir. Les réservoirs vides quittent automatiquement le tapis sans occuper de place d’attente.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Un indice garantit-il la victoire ?</h3></dt><dd><p>Non. Il compare les départs immédiats autorisés ou propose d’attendre. Il ne cherche pas tous les futurs, n’envoie personne et ne garantit pas de sauver une mauvaise position.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Que conserve une nouvelle tentative ?</h3></dt><dd><p>Niveaux terminés, déverrouillages et records. Rejouer recommence le plateau ; un rechargement normal peut restaurer un point valide, selon la disponibilité du stockage.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Plus de jeux associés</h3><p>Découvrez d’autres puzzles WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/fr/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="2048 en forêt" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">2048 en forêt</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/fr/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Chemins de prismes" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Chemins de prismes</strong></span></a></div></div><p data-wp-game-access="2.0" lang="fr" data-runtime-localize="off">Jouez gratuitement dans votre navigateur, sans téléchargement. WeightPlay est la plateforme de jeux de WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>Impossible de charger l’atelier. Rechargez ou revenez à WeightPlay.</p><nav><a href="/fr/games/pawflow/">Recharger</a><a href="/fr/">Retour</a></nav></section><noscript><p>Impossible de charger l’atelier. Rechargez ou revenez à WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,de:`<!doctype html><html lang="de" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="de" data-wp-search-title="Farb-Förderband – Farben auf dem Förderband abräumen | WeightPlay" data-wp-search-name="Farb-Förderband" data-wp-search-aliases="[&quot;Pfoten im Kreis&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Farb-Förderband – Farben auf dem Förderband abräumen | WeightPlay</title><meta name="description" content="Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Farb-Förderband – Farben auf dem Förderband abräumen | WeightPlay"><meta property="og:description" content="Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei."><meta property="og:url" content="https://weightplay.com/de/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Farb-Förderband – Farben auf dem Förderband abräumen | WeightPlay"><meta name="twitter:description" content="Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/de/games/pawflow/#game","name":"Farb-Förderband","description":"Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei.","url":"https://weightplay.com/de/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"de","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Rätselspiel"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/de/games/pawflow/#faq","inLanguage":"de","mainEntity":[{"@type":"Question","name":"Warum wird eine passende Farbe ignoriert?","acceptedAnswer":{"@type":"Answer","text":"Nur die erste belegte Zelle ist erreichbar. Eine andere Außenfarbe, ein Siegel oder eine geschlossene Seite verhindert den Treffer. Öffne den Weg oder warte."}},{"@type":"Question","name":"Gehen übrige Ladungen verloren?","acceptedAnswer":{"@type":"Answer","text":"Nein. Der Kurier behält sie auf dem Warteplatz und kann neu starten. Leere Tanks verschwinden automatisch, ohne einen Warteplatz zu belegen."}},{"@type":"Question","name":"Garantiert der Tipp einen Sieg?","acceptedAnswer":{"@type":"Answer","text":"Nein. Er vergleicht unmittelbar erlaubte Starts oder empfiehlt Warten. Er durchsucht nicht alle Zukünfte, startet niemanden und rettet nicht garantiert eine schlechte Stellung."}},{"@type":"Question","name":"Was bleibt beim Neustart?","acceptedAnswer":{"@type":"Answer","text":"Abgeschlossene Level, Freischaltungen und Rekorde. Nochmal beginnt das Feld neu; normales Neuladen kann einen gültigen Zwischenstand laden, wenn der Speicher verfügbar ist."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Farb-Förderband" data-state="loading" data-error-title="Spiel konnte nicht geladen werden" data-error-message="Einige Spielressourcen konnten nicht geladen werden. Erneut versuchen oder zur Lobby zurückkehren." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Farb-Förderband wird geladen…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Pfoten im Kreis wird geladen…" aria-valuetext="Pfoten im Kreis wird geladen…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Erneut versuchen</button><a class="wp-game-entry-loader-button" href="/de/">Zurück zur Lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Einige Spielressourcen konnten nicht geladen werden. Erneut versuchen oder zur Lobby zurückkehren. <a href="/de/">Zurück zur Lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Farb-Förderband</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Blockfüchse liefern Farben rund um eine Mosaikwerkstatt"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Level 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Spiel starten</button><p id="storageNote" role="status">Der Fortschritt wird in diesem Browser gespeichert.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Farb-Förderband</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Reihenfolge am Förderband</span><span>Rätselspiel</span></div><p>Schicke Farbkurierfüchse aufs Band, entferne passende Pixel und halte Warteplätze frei.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Empfohlen ab 7</strong></div><div class="game-info-fact"><strong>2–8 Minuten</strong></div><div class="game-info-fact"><strong>30 gestaltete Level</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Gartenmosaike restaurieren</h3><p>Farb-Förderband spielt in einer Gartenmosaik-Werkstatt. Blockfüchse tragen begrenzte Farbtanks auf einem Band um ein Bild. Du bestimmst die Startreihenfolge; die Kuriere bewegen sich und schießen selbst. Entferne alle Schichten, ohne die Warteplätze zu füllen. Ein kleiner äußerer Pixel kann den Zugang zu einem wichtigen inneren Bereich versperren. Die größte passende Fläche ist deshalb nicht immer die beste erste Wahl. Ein fertiges Bild öffnet das nächste Level. Die Kampagne umfasst dreißig entworfene Spielfelder statt desselben Feldes mit immer höherer Punktvorgabe.</p></section>
<section class="game-info-section"><h3>Steuerung und Spielablauf</h3><p data-play-rules>Wähle Spiel starten und eine freigeschaltete Levelkarte. Schicke den ersten Kurier einer von drei Vorratsreihen oder einen Kurier von fünf Warteplätzen los. Maus und Touch bieten dieselben Aktionen. Die Tasten 1–3 wählen Reihen, 4–8 Warteplätze; Tab und Enter funktionieren ebenfalls.</p>
<p data-play-rules>Vier Kuriere passen auf das Band. In jeder Zeile oder Spalte zählt nur die erste belegte Zelle nach innen. Ein Treffer auf einen offenen passenden Pixel kostet eine Ladung. Andere Farben, Siegel und geschlossene Blenden blockieren, ohne Ladungen zu verschwenden. Leere Tanks verlassen das Band; mit Restladungen wartet der Kurier nach einer Runde und kann erneut starten. Den fünften Warteplatz zu belegen, ist sicher. Der Versuch ist verloren, wenn ein weiterer Kurier mit Restladungen zurückkehrt und alle fünf Plätze bereits belegt sind. Dasselbe gilt, wenn niemand fährt und keine verfügbare Farbe Fortschritt erlaubt. Alle Schichten müssen verschwinden. Hilfe und Einstellungen pausieren die Simulation.</p></section>
<section class="game-info-section"><h3>Sechs Werkstattabschnitte</h3><p>Level 1–5 lehren Außenfarben und Warteplätze; 6–10 führen verdeckte Schichten ein; 11–15 benötigen bei verstärkten Pixeln zwei Treffer. In 16–20 öffnen sämtliche Schlüssel die versiegelte Mitte. In 21–25 wechseln die offenen Schussseiten. Die letzten fünf kombinieren die Regeln; Level 30 ist das Finale. Jeder Fünferabschnitt endet mit einer Prüfungsaufgabe. Das Tagesrätsel variiert ein entworfenes Feld, nutzt eigene Rekorde und schaltet keine Kampagnenlevel frei.</p></section>
<section class="game-info-section"><h3>Praktische Tipps</h3><p>Prüfe Außenfarben und die zwei nächsten Kuriere jeder Reihe. Schicke einen Wartenden los, bevor jemand zurückkehrt. Achte auf Links/Rechts oder Oben/Unten. Tipp schlägt einen unmittelbar nützlichen Start vor, keine garantierte Gesamtlösung. Ab Level 6 darfst du einmal zum Zustand vor dem letzten Start zurücksetzen. Hilfen erzeugen keine Munition. Ein Stern gilt fürs Abschließen, einer für das Einhalten des Startziels und der dritte für beides ohne Tipp oder Zurücksetzen.</p></section>
<section class="game-info-section"><h3>Designhinweise</h3><p>Die Szene besteht aus echter 3D-Geometrie, die Regeln laufen getrennt in festen Zeitschritten. Bildschirmformat und Kamera verändern weder Wege noch erlaubte Aktionen. Die Farben tragen zusätzlich A–E. Tastatur und Zeiger teilen dieselben Startgrenzen. Es gibt keinen Countdown; Planung gehört zum Rätsel. Beste Sterne und Rekorde sinken nicht durch Wiederholungen. Fähigkeitsangaben beschreiben Spielaktivitäten, keine medizinischen oder Intelligenztests.</p></section>
<section class="game-info-section"><h3>Spieler und lokale Daten</h3><p>Empfohlen ab 7, mit Versuchen von ungefähr 2–8 Minuten. Das Einzelspieler-Browserspiel braucht JavaScript und kompatibles WebGL, aber kein Spielkonto, Käufe oder Werbeflächen. Fortschritt und Zwischenstände werden lokal gespeichert, soweit möglich; gelöschte Websitedaten entfernen sie. Ohne Speicher gilt nur die aktuelle Sitzung mit Hinweis. Nach Neuladen kann dasselbe Level einen gültigen Zwischenstand fortsetzen. Verlassen verwirft nur diesen Versuch. Im Hintergrund pausiert das Spiel ohne Zeitnachholung. Das Tagesrätsel wechselt um Mitternacht UTC und behält höchstens vierzehn Tagesrekorde.</p></section></div><h2 id="faq">Fragen</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Warum wird eine passende Farbe ignoriert?</h3></dt><dd><p>Nur die erste belegte Zelle ist erreichbar. Eine andere Außenfarbe, ein Siegel oder eine geschlossene Seite verhindert den Treffer. Öffne den Weg oder warte.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Gehen übrige Ladungen verloren?</h3></dt><dd><p>Nein. Der Kurier behält sie auf dem Warteplatz und kann neu starten. Leere Tanks verschwinden automatisch, ohne einen Warteplatz zu belegen.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Garantiert der Tipp einen Sieg?</h3></dt><dd><p>Nein. Er vergleicht unmittelbar erlaubte Starts oder empfiehlt Warten. Er durchsucht nicht alle Zukünfte, startet niemanden und rettet nicht garantiert eine schlechte Stellung.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Was bleibt beim Neustart?</h3></dt><dd><p>Abgeschlossene Level, Freischaltungen und Rekorde. Nochmal beginnt das Feld neu; normales Neuladen kann einen gültigen Zwischenstand laden, wenn der Speicher verfügbar ist.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Weitere ähnliche Spiele</h3><p>Entdecke weitere WeightPlay-Rätsel.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/de/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Wald-2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Wald-2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/de/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Prismenpfade" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Prismenpfade</strong></span></a></div></div><p data-wp-game-access="2.0" lang="de" data-runtime-localize="off">Kostenlos im Browser spielen, ohne Download. WeightPlay ist die Spieleplattform von WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>Die Werkstatt konnte nicht laden. Lade neu oder kehre zu WeightPlay zurück.</p><nav><a href="/de/games/pawflow/">Neu laden</a><a href="/de/">Zurück</a></nav></section><noscript><p>Die Werkstatt konnte nicht laden. Lade neu oder kehre zu WeightPlay zurück.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,it:`<!doctype html><html lang="it" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="it" data-wp-search-title="Nastro dei colori – Eliminazione di colori sul nastro | WeightPlay" data-wp-search-name="Nastro dei colori" data-wp-search-aliases="[&quot;Zampe in orbita&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Nastro dei colori – Eliminazione di colori sul nastro | WeightPlay</title><meta name="description" content="Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Nastro dei colori – Eliminazione di colori sul nastro | WeightPlay"><meta property="og:description" content="Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa."><meta property="og:url" content="https://weightplay.com/it/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Nastro dei colori – Eliminazione di colori sul nastro | WeightPlay"><meta name="twitter:description" content="Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/it/games/pawflow/#game","name":"Nastro dei colori","description":"Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa.","url":"https://weightplay.com/it/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"it","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Gioco rompicapo"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/it/games/pawflow/#faq","inLanguage":"it","mainEntity":[{"@type":"Question","name":"Perché ignora un colore uguale?","acceptedAnswer":{"@type":"Answer","text":"Solo la prima casella occupata è raggiungibile. Un colore esterno diverso, un sigillo o un lato chiuso blocca il tiro. Apri un passaggio o aspetta."}},{"@type":"Question","name":"Le cariche rimaste spariscono?","acceptedAnswer":{"@type":"Answer","text":"No. Il corriere le conserva mentre aspetta e può ripartire. I serbatoi vuoti escono automaticamente senza usare un posto d’attesa."}},{"@type":"Question","name":"L’indizio garantisce la vittoria?","acceptedAnswer":{"@type":"Answer","text":"No. Confronta partenze legali immediate o suggerisce di aspettare. Non cerca tutti i futuri, non invia corrieri e non garantisce di salvare una posizione sfavorevole."}},{"@type":"Question","name":"Cosa resta dopo un riavvio?","acceptedAnswer":{"@type":"Answer","text":"Livelli completati, sblocchi e record. Rigioca ricomincia il tabellone; un normale ricaricamento può recuperare un checkpoint valido se la memoria è disponibile."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Nastro dei colori" data-state="loading" data-error-title="Impossibile caricare il gioco" data-error-message="Alcune risorse non sono state caricate. Riprova o torna alla lobby." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Caricamento di Nastro dei colori…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Caricamento di Zampe in orbita…" aria-valuetext="Caricamento di Zampe in orbita…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Riprova</button><a class="wp-game-entry-loader-button" href="/it/">Torna alla lobby</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Alcune risorse non sono state caricate. Riprova o torna alla lobby. <a href="/it/">Torna alla lobby</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Nastro dei colori</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Volpi a blocchi intorno a un laboratorio di mosaici colorati"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Livello 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Gioca</button><p id="storageNote" role="status">I progressi sono salvati in questo browser.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Nastro dei colori</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Ordine di invio sul nastro</span><span>Gioco rompicapo</span></div><p>Invia i corrieri sul nastro, elimina i pixel dello stesso colore e lascia liberi i posti d’attesa.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Età consigliata: 7+</strong></div><div class="game-info-fact"><strong>2–8 minuti</strong></div><div class="game-info-fact"><strong>30 livelli creati a mano</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Ripristina i mosaici del giardino</h3><p>Nastro dei colori si svolge in un laboratorio di mosaici del giardino. Le volpi a blocchi portano serbatoi limitati di colore sul nastro attorno a un disegno. Scegli l’ordine di partenza; i corrieri si muovono e sparano da soli. Cancella tutti gli strati senza riempire l’attesa. Un piccolo pixel esterno può bloccare una zona interna importante, quindi la macchia più grande non è sempre la prima scelta migliore. Completare un’immagine apre il livello seguente. La campagna contiene trenta tabelloni progettati, non lo stesso tabellone ripetuto con un punteggio più alto.</p></section>
<section class="game-info-section"><h3>Comandi e ciclo di gioco</h3><p data-play-rules>Premi Gioca e una carta sbloccata. Invia il primo corriere di una delle tre code oppure uno dei cinque posti d’attesa. Mouse e tocco usano le stesse azioni. I tasti 1–3 scelgono le code, 4–8 i posti; funzionano anche Tab e Invio.</p>
<p data-play-rules>Il nastro contiene quattro corrieri. A ogni riga o colonna conta solo la prima casella occupata verso il centro. Un colpo su un pixel accessibile dello stesso colore usa una carica. Un altro colore, un sigillo o una barriera chiusa blocca senza sprecare cariche. Un serbatoio vuoto esce; con cariche residue il corriere attende dopo un giro e può ripartire. Occupare il quinto posto di attesa non fa perdere. Perdi se un altro corriere torna con cariche residue quando tutti e cinque i posti sono già occupati. Perdi anche se nessuno si muove e nessun colore disponibile permette di avanzare. Cancella ogni strato per vincere. Aiuto e impostazioni mettono in pausa la simulazione.</p></section>
<section class="game-info-section"><h3>Sei sezioni del laboratorio</h3><p>I livelli 1–5 insegnano colori esposti e attesa; 6–10 aggiungono strati nascosti; 11–15 introducono pixel rinforzati da colpire due volte. In 16–20 raccogli tutte le chiavi per aprire il centro. In 21–25 si alternano i lati di tiro. Gli ultimi cinque combinano le regole e il 30 chiude il capitolo. Ogni gruppo di cinque termina con una prova. Il rompicapo giornaliero varia un tabellone progettato e mantiene record separati, senza sbloccare la campagna.</p></section>
<section class="game-info-section"><h3>Consigli pratici</h3><p>Guarda i colori esterni e i due prossimi corrieri nelle code. Fai ripartire chi aspetta prima di un ritorno. Leggi sinistra/destra o alto/basso. Indizio propone un progresso immediato, non una soluzione completa garantita. Dal livello 6 puoi annullare una sola volta tornando a prima dell’ultima partenza. Gli aiuti non creano munizioni. Ottieni una stella completando, un’altra rispettando la meta di partenze e la terza facendo entrambe le cose senza Indizio o Annulla.</p></section>
<section class="game-info-section"><h3>Note di progettazione</h3><p>La scena è vera geometria 3D, con regole separate a passo temporale fisso. Schermo e camera non mostrano percorsi aggiuntivi né cambiano le azioni. I colori hanno anche simboli A–E. Tastiera e puntatore condividono i limiti di partenza. Non c’è conto alla rovescia: pianificare fa parte del gioco. Le stelle e i record migliori non diminuiscono. Le abilità descrivono attività ludiche, non valutazioni mediche o d’intelligenza.</p></section>
<section class="game-info-section"><h3>Giocatori e salvataggi locali</h3><p>Età consigliata 7+, con tentativi pensati per circa 2–8 minuti. Gioco singolo per browser con JavaScript e WebGL compatibile, senza account di gioco, acquisti o spazi pubblicitari. Progressi e checkpoint restano nel browser quando possibile; cancellare i dati del sito li elimina. Senza memoria, un avviso indica che vale solo la sessione. Dopo un ricaricamento, selezionare lo stesso livello permette di riprendere un checkpoint valido. Uscire scarta soltanto quel tentativo. In background si pausa senza recuperare tempo. Il giornaliero cambia a mezzanotte UTC e conserva fino a quattordici record.</p></section></div><h2 id="faq">Domande</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Perché ignora un colore uguale?</h3></dt><dd><p>Solo la prima casella occupata è raggiungibile. Un colore esterno diverso, un sigillo o un lato chiuso blocca il tiro. Apri un passaggio o aspetta.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Le cariche rimaste spariscono?</h3></dt><dd><p>No. Il corriere le conserva mentre aspetta e può ripartire. I serbatoi vuoti escono automaticamente senza usare un posto d’attesa.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>L’indizio garantisce la vittoria?</h3></dt><dd><p>No. Confronta partenze legali immediate o suggerisce di aspettare. Non cerca tutti i futuri, non invia corrieri e non garantisce di salvare una posizione sfavorevole.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Cosa resta dopo un riavvio?</h3></dt><dd><p>Livelli completati, sblocchi e record. Rigioca ricomincia il tabellone; un normale ricaricamento può recuperare un checkpoint valido se la memoria è disponibile.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Altri giochi correlati</h3><p>Scopri altri rompicapi di WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/it/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="2048 del bosco" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">2048 del bosco</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/it/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Percorsi di prismi" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Percorsi di prismi</strong></span></a></div></div><p data-wp-game-access="2.0" lang="it" data-runtime-localize="off">Gioca gratis nel browser, senza download. WeightPlay è la piattaforma di giochi di WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>Impossibile caricare il laboratorio. Ricarica o torna a WeightPlay.</p><nav><a href="/it/games/pawflow/">Ricarica</a><a href="/it/">Indietro</a></nav></section><noscript><p>Impossibile caricare il laboratorio. Ricarica o torna a WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,ru:`<!doctype html><html lang="ru" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="ru" data-wp-search-title="Цветной конвейер – Удаление цветов на конвейере | WeightPlay" data-wp-search-name="Цветной конвейер" data-wp-search-aliases="[&quot;Лапки по кругу&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">Цветной конвейер – Удаление цветов на конвейере | WeightPlay</title><meta name="description" content="Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="Цветной конвейер – Удаление цветов на конвейере | WeightPlay"><meta property="og:description" content="Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания."><meta property="og:url" content="https://weightplay.com/ru/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Цветной конвейер – Удаление цветов на конвейере | WeightPlay"><meta name="twitter:description" content="Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/ru/games/pawflow/#game","name":"Цветной конвейер","description":"Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания.","url":"https://weightplay.com/ru/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"ru","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["Игра-головоломка"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/ru/games/pawflow/#faq","inLanguage":"ru","mainEntity":[{"@type":"Question","name":"Почему подходящий цвет игнорируется?","acceptedAnswer":{"@type":"Answer","text":"Доступна лишь первая занятая клетка. Другой внешний цвет, печать или закрытая сторона блокируют попадание. Откройте путь либо дождитесь заслонки."}},{"@type":"Question","name":"Остаток зарядов исчезает?","acceptedAnswer":{"@type":"Answer","text":"Нет. Курьер сохраняет заряды в ожидании и может снова отправиться. Пустые баки уходят автоматически, не занимая место."}},{"@type":"Question","name":"Подсказка гарантирует победу?","acceptedAnswer":{"@type":"Answer","text":"Нет. Она сравнивает ближайшие допустимые отправки или предлагает подождать. Она не изучает все продолжения, не действует за игрока и не гарантирует спасение плохой позиции."}},{"@type":"Question","name":"Что сохраняется при перезапуске?","acceptedAnswer":{"@type":"Answer","text":"Пройденные уровни, открытия и рекорды. «Заново» начинает поле сначала; обычное обновление может восстановить допустимую контрольную точку при доступном хранилище."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="Цветной конвейер" data-state="loading" data-error-title="Не удалось загрузить игру" data-error-message="Не удалось загрузить некоторые ресурсы. Повторите попытку или вернитесь в лобби." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">Загрузка Цветной конвейер…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="Загрузка Лапки по кругу…" aria-valuetext="Загрузка Лапки по кругу…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">Повторить</button><a class="wp-game-entry-loader-button" href="/ru/">В лобби</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>Не удалось загрузить некоторые ресурсы. Повторите попытку или вернитесь в лобби. <a href="/ru/">В лобби</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">Цветной конвейер</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="Лисы из блоков развозят краски вокруг мозаичной мастерской"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">Уровень 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>Начать игру</button><p id="storageNote" role="status">Прогресс сохраняется в этом браузере.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">Цветной конвейер</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>Порядок отправки на конвейер</span><span>Игра-головоломка</span></div><p>Отправляйте цветных курьеров по ленте, убирайте подходящие пиксели и оставляйте свободные места ожидания.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>Рекомендуется от 7 лет</strong></div><div class="game-info-fact"><strong>2–8 минут</strong></div><div class="game-info-fact"><strong>30 авторских уровней</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>Восстановите садовые мозаики</h3><p>Цветной конвейер — мастерская садовых мозаик. Лисы из блоков несут ограниченные запасы краски по ленте вокруг рисунка. Вы выбираете порядок отправки; движение и стрельба автоматические. Уберите все слои и не заполните ожидание. Маленький внешний пиксель может закрывать важную внутреннюю область, поэтому самая большая подходящая область не всегда лучший первый выбор. Готовый рисунок открывает следующий уровень. Кампания содержит тридцать спроектированных полей, а не одно поле с постоянно растущей целью.</p></section>
<section class="game-info-section"><h3>Управление и ход игры</h3><p data-play-rules>Нажмите «Начать игру», затем открытую карточку уровня. Отправьте первого курьера одной из трёх очередей или курьера из одного из пяти мест ожидания. Мышь и касание равнозначны. Клавиши 1–3 выбирают очереди, 4–8 места; также работают Tab и Enter.</p>
<p data-play-rules>На ленте помещаются четверо. В каждой строке или столбце учитывается только первая занятая клетка по направлению внутрь. Попадание в открытый пиксель своего цвета тратит один заряд. Другой цвет, печать или закрытая сторона блокирует выстрел без расхода. Пустой бак уходит; с остатком курьер после круга занимает ожидание и может отправиться снова. Занять пятое место ожидания можно без проигрыша. Попытка проиграна, если другой курьер возвращается с зарядами, а все пять мест уже заняты. Проигрыш также наступает, если никто не движется и доступные цвета не позволяют продвинуться. Для победы очистите все слои. Справка и настройки ставят симуляцию на паузу.</p></section>
<section class="game-info-section"><h3>Шесть разделов мастерской</h3><p>Уровни 1–5 обучают внешним цветам и ожиданию; 6–10 добавляют слои; 11–15 вводят укреплённые пиксели на два попадания. В 16–20 все ключи открывают центр. В 21–25 меняются открытые стороны. Последние пять объединяют правила, а тридцатый завершает главу. Каждая пятёрка заканчивается проверочным заданием. Ежедневная задача меняет спроектированное поле и использует отдельные рекорды, не открывая кампанию.</p></section>
<section class="game-info-section"><h3>Полезные советы</h3><p>Смотрите на внешние цвета и двух следующих курьеров каждой очереди. Отправляйте ожидающего до возвращения другого. Читайте указатель «слева/справа» или «сверху/снизу». Подсказка предлагает ближайший полезный ход, не полное решение. С шестого уровня можно один раз отменить последнюю отправку. Помощь не создаёт заряды. Звезда даётся за завершение, вторая — за соблюдение цели отправок, третья — за оба условия без подсказки и отмены.</p></section>
<section class="game-info-section"><h3>О дизайне</h3><p>Сцена использует настоящую 3D-геометрию, а правила вычисляются отдельно с постоянным шагом времени. Экран и камера не добавляют путей или действий. Цвета отмечены A–E. Клавиатура и указатель имеют одинаковые ограничения. Обратного отсчёта нет: планирование — часть задачи. Лучшие звёзды и рекорды не ухудшаются. Указанные навыки описывают игровые занятия, не медицинские или интеллектуальные оценки.</p></section>
<section class="game-info-section"><h3>Игроки и локальные сохранения</h3><p>Рекомендуемый возраст 7+, попытка задумана примерно на 2–8 минут. Одиночной браузерной игре нужны JavaScript и совместимый WebGL, но не игровой аккаунт, покупки или рекламный слот. Прогресс и контрольные точки хранятся в браузере, когда возможно; удаление данных сайта удалит их. Без хранилища действует только текущий сеанс с уведомлением. После обновления выбор того же уровня предлагает допустимую сохранённую попытку. Явный выход удаляет только её. В фоне игра останавливается без ускоренного наверстывания времени. Задача меняется в полночь UTC и хранит до четырнадцати дневных рекордов.</p></section></div><h2 id="faq">Вопросы</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>Почему подходящий цвет игнорируется?</h3></dt><dd><p>Доступна лишь первая занятая клетка. Другой внешний цвет, печать или закрытая сторона блокируют попадание. Откройте путь либо дождитесь заслонки.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Остаток зарядов исчезает?</h3></dt><dd><p>Нет. Курьер сохраняет заряды в ожидании и может снова отправиться. Пустые баки уходят автоматически, не занимая место.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Подсказка гарантирует победу?</h3></dt><dd><p>Нет. Она сравнивает ближайшие допустимые отправки или предлагает подождать. Она не изучает все продолжения, не действует за игрока и не гарантирует спасение плохой позиции.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>Что сохраняется при перезапуске?</h3></dt><dd><p>Пройденные уровни, открытия и рекорды. «Заново» начинает поле сначала; обычное обновление может восстановить допустимую контрольную точку при доступном хранилище.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>Больше похожих игр</h3><p>Посмотрите другие головоломки WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/ru/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Лесное 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Лесное 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/ru/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="Дорожки призм" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">Дорожки призм</strong></span></a></div></div><p data-wp-game-access="2.0" lang="ru" data-runtime-localize="off">Играйте бесплатно в браузере — загрузка не нужна. WeightPlay — игровая платформа WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>Не удалось загрузить мастерскую. Обновите страницу или вернитесь в WeightPlay.</p><nav><a href="/ru/games/pawflow/">Обновить</a><a href="/ru/">Назад</a></nav></section><noscript><p>Не удалось загрузить мастерскую. Обновите страницу или вернитесь в WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,hi:`<!doctype html><html lang="hi" dir="ltr" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="hi" data-wp-search-title="रंगों की कन्वेयर बेल्ट – कन्वेयर पर समान रंग हटाएँ | WeightPlay" data-wp-search-name="रंगों की कन्वेयर बेल्ट" data-wp-search-aliases="[&quot;रंगीन पंजों का चक्र&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">रंगों की कन्वेयर बेल्ट – कन्वेयर पर समान रंग हटाएँ | WeightPlay</title><meta name="description" content="रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।"><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="रंगों की कन्वेयर बेल्ट – कन्वेयर पर समान रंग हटाएँ | WeightPlay"><meta property="og:description" content="रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।"><meta property="og:url" content="https://weightplay.com/hi/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="रंगों की कन्वेयर बेल्ट – कन्वेयर पर समान रंग हटाएँ | WeightPlay"><meta name="twitter:description" content="रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।"><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/hi/games/pawflow/#game","name":"रंगों की कन्वेयर बेल्ट","description":"रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।","url":"https://weightplay.com/hi/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"hi","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["पहेली गेम"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/hi/games/pawflow/#faq","inLanguage":"hi","mainEntity":[{"@type":"Question","name":"समान रंग अनदेखा क्यों होता है?","acceptedAnswer":{"@type":"Answer","text":"अंदर की ओर केवल पहली भरी जगह तक शॉट पहुँचता है। बाहर का दूसरा रंग, ताला या बंद किनारा रोकता है। रास्ता खोलें या शटर की प्रतीक्षा करें।"}},{"@type":"Question","name":"क्या बचे चार्ज मिट जाते हैं?","acceptedAnswer":{"@type":"Answer","text":"नहीं। प्रतीक्षा में संदेशवाहक उन्हें रखता है और फिर जा सकता है। खाली टैंक अपने आप निकलता है और प्रतीक्षा स्थान नहीं लेता।"}},{"@type":"Question","name":"क्या संकेत जीत की गारंटी है?","acceptedAnswer":{"@type":"Answer","text":"नहीं। वह तत्काल सही रवानगी की तुलना करता या रुकने को कहता है। सभी भविष्य नहीं खोजता, अपने आप नहीं भेजता और खराब स्थिति बचाने की गारंटी नहीं देता।"}},{"@type":"Question","name":"फिर शुरू करने पर क्या बचता है?","acceptedAnswer":{"@type":"Answer","text":"पूरे स्तर, खुले चरण और सर्वोत्तम रिकॉर्ड। फिर खेलें बोर्ड को शुरू से लाता है; सामान्य पुनः लोड उपलब्ध स्टोरेज से सही चेकपॉइंट वापस ला सकता है।"}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="रंगों की कन्वेयर बेल्ट" data-state="loading" data-error-title="गेम लोड नहीं हो सका" data-error-message="कुछ गेम संसाधन लोड नहीं हुए। फिर कोशिश करें या लॉबी में लौटें।" role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">रंगों की कन्वेयर बेल्ट लोड हो रहा है…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="रंगीन पंजों का चक्र लोड हो रहा है…" aria-valuetext="रंगीन पंजों का चक्र लोड हो रहा है…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">फिर कोशिश करें</button><a class="wp-game-entry-loader-button" href="/hi/">लॉबी में लौटें</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>कुछ गेम संसाधन लोड नहीं हुए। फिर कोशिश करें या लॉबी में लौटें। <a href="/hi/">लॉबी में लौटें</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">रंगों की कन्वेयर बेल्ट</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="रंगीन मोज़ेक कार्यशाला के चारों ओर ब्लॉक लोमड़ी संदेशवाहक"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">स्तर 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>खेल शुरू करें</button><p id="storageNote" role="status">प्रगति इसी ब्राउज़र में सहेजी जाती है।</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">रंगों की कन्वेयर बेल्ट</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>कन्वेयर पर भेजने का क्रम</span><span>पहेली गेम</span></div><p>रंगीन संदेशवाहक भेजें, उसी रंग के पिक्सेल हटाएँ और प्रतीक्षा की जगहें खाली रखें।</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>सुझाई आयु: 7+</strong></div><div class="game-info-fact"><strong>2–8 मिनट</strong></div><div class="game-info-fact"><strong>30 सावधानी से बनाए गए स्तर</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>बगीचे के मोज़ेक सुधारें</h3><p>रंगों की कन्वेयर बेल्ट बगीचे की मोज़ेक कार्यशाला में होता है। ब्लॉक लोमड़ी संदेशवाहक सीमित रंग के टैंक लेकर तस्वीर के चारों ओर बेल्ट पर घूमते हैं। आप निकलने का क्रम चुनते हैं; चलना और शूट करना अपने आप होता है। सभी परतें हटाएँ और प्रतीक्षा स्थान न भरने दें। बाहर का छोटा पिक्सेल किसी महत्वपूर्ण अंदरूनी भाग को रोक सकता है, इसलिए सबसे बड़ा समान रंग हमेशा पहला सही विकल्प नहीं है। तस्वीर पूरी करने से अगला स्तर खुलता है। अभियान में तीस सोचकर बनाए बोर्ड हैं, एक ही बोर्ड के बढ़ते लक्ष्य नहीं।</p></section>
<section class="game-info-section"><h3>नियंत्रण और खेल का क्रम</h3><p data-play-rules>खेल शुरू करें दबाएँ, फिर खुले स्तर का कार्ड चुनें। तीन कतारों में सबसे आगे या पाँच प्रतीक्षा स्थानों में खड़े संदेशवाहक को भेजें। माउस और स्पर्श की क्रियाएँ समान हैं। कुंजी 1–3 कतार चुनती हैं, 4–8 प्रतीक्षा स्थान; Tab और Enter भी काम करते हैं।</p>
<p data-play-rules>बेल्ट पर चार संदेशवाहक रह सकते हैं। हर पंक्ति या स्तंभ में अंदर की ओर पहला भरा स्थान ही निशाना है। खुले और उसी रंग के पिक्सेल को लगने पर एक चार्ज खर्च होता है। दूसरा रंग, ताला या बंद शटर बिना चार्ज खर्च किए शॉट रोकता है। खाली टैंक निकल जाता है; बचे चार्ज वाला एक चक्कर बाद प्रतीक्षा में लौटता है और फिर भेजा जा सकता है। पाँचवाँ प्रतीक्षा स्थान भरने से हार नहीं होती। अगर कोई संदेशवाहक बचे हुए चार्ज के साथ लौटे और पाँचों स्थान पहले से भरे हों, तो हार होगी। कोई चल न रहा हो और उपलब्ध रंगों से प्रगति न हो, तब भी प्रयास समाप्त होता है। जीतने के लिए सभी परतें हटाएँ। मदद और सेटिंग सिमुलेशन रोकते हैं।</p></section>
<section class="game-info-section"><h3>कार्यशाला के छह भाग</h3><p>स्तर 1–5 खुले रंग और प्रतीक्षा सिखाते हैं; 6–10 छिपी परतें लाते हैं; 11–15 में मज़बूत पिक्सेल को दो बार लगना चाहिए। 16–20 में सभी चाबियाँ लेकर केंद्र खोलें। 21–25 में शूट करने वाले किनारे बदलते हैं। अंतिम पाँच नियमों को जोड़ते हैं और तीसवाँ अध्याय समाप्त करता है। हर पाँचवाँ स्तर एक जाँच पहेली है। दैनिक पहेली बने बोर्ड को सुरक्षित रूप से बदलती है और उसके रिकॉर्ड अलग हैं; वह अभियान नहीं खोलती।</p></section>
<section class="game-info-section"><h3>काम के सुझाव</h3><p>बाहरी रंग और हर कतार के अगले दो संदेशवाहक देखें। किसी के लौटने से पहले प्रतीक्षा वाले को भेजें। बाएँ/दाएँ या ऊपर/नीचे का संकेत पढ़ें। संकेत तुरंत उपयोगी विकल्प बताता है, पूरी जीत की गारंटी नहीं। स्तर 6 से एक बार अंतिम रवानगी से पहले लौट सकते हैं। सहायता चार्ज नहीं बनाती। पूरा करने पर एक सितारा, रवानगी लक्ष्य के अंदर रहने पर दूसरा और दोनों बिना संकेत या पूर्ववत के करने पर तीसरा मिलता है।</p></section>
<section class="game-info-section"><h3>डिज़ाइन के बारे में</h3><p>दृश्य असली 3D ज्यामिति है और नियम अलग स्थिर समय-चरण सिमुलेशन में चलते हैं। स्क्रीन या कैमरा अतिरिक्त रास्ते नहीं दिखाते और क्रियाएँ नहीं बदलते। रंगों पर A–E भी हैं। कीबोर्ड और पॉइंटर की सीमाएँ समान हैं। उलटी गिनती नहीं है; निकलने से पहले योजना पहेली का हिस्सा है। सर्वोत्तम सितारे और रिकॉर्ड घटते नहीं। कौशल केवल खेल की गतिविधियाँ बताते हैं, बुद्धि या चिकित्सकीय आकलन नहीं।</p></section>
<section class="game-info-section"><h3>खिलाड़ी और स्थानीय सेव</h3><p>सुझाई आयु 7+ है और प्रयास लगभग 2–8 मिनट के लिए बनाया गया है। एकल-खिलाड़ी ब्राउज़र गेम को JavaScript और संगत WebGL चाहिए; गेम खाता, खरीद या विज्ञापन स्थान नहीं। उपलब्ध होने पर प्रगति और सक्रिय चेकपॉइंट इसी ब्राउज़र में रहते हैं; साइट डेटा हटाने पर वे मिटते हैं। स्टोरेज न हो तो चेतावनी के साथ केवल सत्र की प्रगति रहती है। फिर लोड कर उसी स्तर को चुनने पर सही सेव फिर शुरू हो सकता है। स्पष्ट रूप से बाहर जाना केवल वह प्रयास हटाता है। पृष्ठभूमि में समय रोका जाता है और बाद में आगे नहीं उछलता। दैनिक पहेली UTC की आधी रात बदलती है और अधिकतम चौदह रिकॉर्ड रखती है।</p></section></div><h2 id="faq">सवाल</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>समान रंग अनदेखा क्यों होता है?</h3></dt><dd><p>अंदर की ओर केवल पहली भरी जगह तक शॉट पहुँचता है। बाहर का दूसरा रंग, ताला या बंद किनारा रोकता है। रास्ता खोलें या शटर की प्रतीक्षा करें।</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>क्या बचे चार्ज मिट जाते हैं?</h3></dt><dd><p>नहीं। प्रतीक्षा में संदेशवाहक उन्हें रखता है और फिर जा सकता है। खाली टैंक अपने आप निकलता है और प्रतीक्षा स्थान नहीं लेता।</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>क्या संकेत जीत की गारंटी है?</h3></dt><dd><p>नहीं। वह तत्काल सही रवानगी की तुलना करता या रुकने को कहता है। सभी भविष्य नहीं खोजता, अपने आप नहीं भेजता और खराब स्थिति बचाने की गारंटी नहीं देता।</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>फिर शुरू करने पर क्या बचता है?</h3></dt><dd><p>पूरे स्तर, खुले चरण और सर्वोत्तम रिकॉर्ड। फिर खेलें बोर्ड को शुरू से लाता है; सामान्य पुनः लोड उपलब्ध स्टोरेज से सही चेकपॉइंट वापस ला सकता है।</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>और संबंधित गेम</h3><p>WeightPlay के अन्य पहेली खेल भी देखें।</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/hi/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="जंगल 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">जंगल 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/hi/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="प्रिज़्म के रास्ते" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">प्रिज़्म के रास्ते</strong></span></a></div></div><p data-wp-game-access="2.0" lang="hi" data-runtime-localize="off">अपने ब्राउज़र में मुफ़्त खेलें। डाउनलोड की ज़रूरत नहीं। WeightPlay, WeightStudio का गेम प्लेटफ़ॉर्म है।</p></section>
<section id="bootError" role="alert" hidden><p>कार्यशाला लोड नहीं हुई। फिर लोड करें या WeightPlay पर लौटें।</p><nav><a href="/hi/games/pawflow/">फिर लोड करें</a><a href="/hi/">वापस</a></nav></section><noscript><p>कार्यशाला लोड नहीं हुई। फिर लोड करें या WeightPlay पर लौटें।</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`,ar:`<!doctype html><html lang="ar" dir="rtl" data-wp-entry-initial="1" data-wp-game-entry-loader-active="true" data-wp-shared-interface="7" class="wp-frame-main-flow" data-wp-official-name><head data-wp-search-copy="2.0" data-wp-search-locale="ar" data-wp-search-title="حزام الألوان الناقل – إزالة الألوان المتطابقة على الناقل | WeightPlay" data-wp-search-name="حزام الألوان الناقل" data-wp-search-aliases="[&quot;حلقة الكفوف الملونة&quot;]">
<script src="/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=e14b1522ee13740e" data-wp-game-title-registry><\/script><meta charset="utf-8"><!-- wp-entry-initial-head:start --><style data-wp-game-entry-loader-style="true" data-wp-game-entry-loader-style-ready="true">.wp-game-entry-loader {
  /* One loading palette, independent of lobby/game theme variables. */
  --wp-loading-card: rgb(14 27 46 / 96%);
  --wp-loading-text: #f6f4ed;
  --wp-loading-muted: #bdc9d3;
  --wp-loading-track: rgb(255 255 255 / 18%);
  --wp-loading-fill-a: #69d6ed;
  --wp-loading-fill-b: #9cebc7;
  position: fixed;
  z-index: 2147483000;
  inset: 0;
  display: grid;
  box-sizing: border-box;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top, 0px)) max(16px, env(safe-area-inset-right, 0px)) max(16px, env(safe-area-inset-bottom, 0px)) max(16px, env(safe-area-inset-left, 0px));
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(6 15 27 / 38%);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  opacity: 1;
  transition: opacity 180ms ease;
}

.wp-game-entry-loader.is-leaving {
  opacity: 0;
  pointer-events: none;
}

.wp-game-entry-loader-card {
  display: grid;
  justify-items: center;
  gap: 14px;
  width: min(100%, 360px);
  box-sizing: border-box;
  padding: 24px 22px 20px;
  border: 1px solid rgb(255 255 255 / 20%);
  border-radius: 20px;
  background: var(--wp-loading-card, rgb(14 27 46 / 96%));
  color: var(--wp-loading-text, #f6f4ed);
  box-shadow: 0 20px 60px rgb(0 0 0 / 40%), inset 0 1px 0 rgb(255 255 255 / 10%);
  text-align: center;
}

.wp-game-entry-loader-title {
  font: 750 1rem/1.25 system-ui, sans-serif;
  letter-spacing: .01em;
}

.wp-game-entry-loader-status {
  max-width: 34ch;
  color: var(--wp-loading-muted, #bdc9d3);
  font: 500 .9rem/1.45 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.wp-game-entry-loader-status[hidden] {
  display: none;
}

.wp-game-entry-loader-track {
  position: relative;
  display: block;
  width: min(100%, 260px);
  height: 7px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--wp-loading-track, rgb(255 255 255 / 18%));
}

.wp-game-entry-loader-track::after {
  position: absolute;
  inset: 0 auto 0 0;
  width: 34%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
  content: "";
  animation: wp-entry-loader-indeterminate 1.15s ease-in-out infinite;
}

.wp-game-entry-loader-track[aria-valuenow]::after {
  width: var(--wp-entry-progress, 0%);
  animation: none;
  transition: width 120ms linear;
}

.wp-game-entry-loader-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  width: 100%;
}

.wp-game-entry-loader-button {
  min-width: 132px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 28%);
  border-radius: 12px;
  color: var(--wp-loading-text, #f6f4ed);
  background: rgb(255 255 255 / 8%);
  font: 700 .9rem/1.2 system-ui, sans-serif;
  cursor: pointer;
}

.wp-game-entry-loader-button.is-primary {
  border-color: transparent;
  color: #071522;
  background: linear-gradient(110deg, var(--wp-loading-fill-a, #69d6ed), var(--wp-loading-fill-b, #9cebc7));
}

.wp-game-entry-loader-button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

html[data-wp-game-entry-loader-active="true"] :is(#loadingPanel,.loading-panel) {
  display: none !important;
}

@keyframes wp-entry-loader-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(320%); }
}

@media (prefers-reduced-motion: reduce) {
  .wp-game-entry-loader,
  .wp-game-entry-loader-track[aria-valuenow]::after {
    transition: none;
  }

  .wp-game-entry-loader-track:not([aria-valuenow])::after {
    width: 100%;
    animation: none;
    opacity: .7;
  }
}

html[data-wp-game-entry-loader-active="true"] [data-wp-entry-root]:not([hidden]){position:relative!important;inset:auto!important;display:block!important;box-sizing:border-box!important;width:min(calc(100% - 2 * var(--wp-main-gutter)),var(--wp-main-width))!important;max-width:var(--wp-main-width)!important;height:auto!important;min-height:0!important;margin:0 auto!important;padding:0!important;overflow:visible!important}html[data-wp-game-entry-loader-active="true"] [data-wp-entry-guide]{visibility:hidden!important}[data-wp-entry-static] .wp-game-entry-loader-button{text-decoration:none}[data-wp-entry-static] [hidden]{display:none!important}</style><script>/* Shared recovery for generated initial entry markup. No game IDs, progress
   simulation, timers or gameplay state; only pages carrying that markup opt in. */
(() => {
  if (!document.documentElement.hasAttribute('data-wp-entry-initial')) return;
  const gameId = location.pathname.match(/\\/games\\/([^/]+)/)?.[1];
  let failed = false;
  const showFailure = () => {
    const root = document.querySelector('[data-wp-entry-static]');
    if (!root?.querySelector('[data-wp-entry-retry]')) return;
    root.dataset.state = 'error';
    root.setAttribute('aria-busy', 'false');
    root.querySelector('.wp-game-entry-loader-title').textContent = root.dataset.errorTitle;
    const status = root.querySelector('.wp-game-entry-loader-status');
    status.textContent = root.dataset.errorMessage;
    status.hidden = false;
    root.querySelector('.wp-game-entry-loader-track').hidden = true;
    root.querySelector('[data-wp-entry-retry]').hidden = false;
  };
  window.addEventListener('error', event => {
    if (!document.documentElement.hasAttribute('data-wp-game-entry-loader-active')) return;
    const node = event.target;
    if (!(node instanceof HTMLScriptElement || node instanceof HTMLLinkElement)) return;
    const url = node.src || node.href || '';
    // A stylesheet with an applied sheet can report an error for an optional
    // @import (e.g. a blocked font host). Its local rules are already usable.
    if (node instanceof HTMLLinkElement && node.rel === 'stylesheet' && node.sheet) return;
    if (!node.hasAttribute('data-wp-entry-required') && !url.includes(\`/games/\${gameId}/\`)) return;
    failed = true;
    window.__weightPlayGameEntryPendingFailure = gameId;
    if (window.WeightPlayGameEntryLoader?.isActive) window.WeightPlayGameEntryLoader.fail();
    else showFailure();
  }, true);
  const observer = new MutationObserver(() => {
    if (failed) showFailure();
    if (document.querySelector('[data-wp-entry-retry]')) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
<\/script><!-- wp-entry-initial-head:end --><base href="/games/pawflow/"><script src="/src/weightplay-audio.js?wp-media=835ffbc793863992"><\/script><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title data-runtime-localize="off">حزام الألوان الناقل – إزالة الألوان المتطابقة على الناقل | WeightPlay</title><meta name="description" content="أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة."><meta name="robots" content="index,follow"><meta name="weightplay-audience" content="general"><meta name="weightplay-interface-version" content="10"><meta name="weightplay-game-version" content="v22"><meta name="theme-color" content="#233c48"><link rel="canonical" href="https://weightplay.com/ar/games/pawflow/">
<link rel="alternate" hreflang="en" href="https://weightplay.com/en/games/pawflow/">
<link rel="alternate" hreflang="zh-Hant" href="https://weightplay.com/zh-tw/games/pawflow/">
<link rel="alternate" hreflang="zh-Hans" href="https://weightplay.com/zh-cn/games/pawflow/">
<link rel="alternate" hreflang="ja" href="https://weightplay.com/ja/games/pawflow/">
<link rel="alternate" hreflang="ko" href="https://weightplay.com/ko/games/pawflow/">
<link rel="alternate" hreflang="es" href="https://weightplay.com/es/games/pawflow/">
<link rel="alternate" hreflang="pt-BR" href="https://weightplay.com/pt-br/games/pawflow/">
<link rel="alternate" hreflang="fr" href="https://weightplay.com/fr/games/pawflow/">
<link rel="alternate" hreflang="de" href="https://weightplay.com/de/games/pawflow/">
<link rel="alternate" hreflang="it" href="https://weightplay.com/it/games/pawflow/">
<link rel="alternate" hreflang="ru" href="https://weightplay.com/ru/games/pawflow/">
<link rel="alternate" hreflang="hi" href="https://weightplay.com/hi/games/pawflow/">
<link rel="alternate" hreflang="ar" href="https://weightplay.com/ar/games/pawflow/"><link rel="alternate" hreflang="x-default" href="https://weightplay.com/en/games/pawflow/">
<meta property="og:type" content="website"><meta property="og:site_name" content="WeightPlay"><meta property="og:title" content="حزام الألوان الناقل – إزالة الألوان المتطابقة على الناقل | WeightPlay"><meta property="og:description" content="أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة."><meta property="og:url" content="https://weightplay.com/ar/games/pawflow/"><meta property="og:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="حزام الألوان الناقل – إزالة الألوان المتطابقة على الناقل | WeightPlay"><meta name="twitter:description" content="أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة."><meta name="twitter:image" content="https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":"https://weightplay.com/ar/games/pawflow/#game","name":"حزام الألوان الناقل","description":"أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة.","url":"https://weightplay.com/ar/games/pawflow/","image":"https://weightplay.com/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f","inLanguage":"ar","applicationCategory":"Game","operatingSystem":"Any","playMode":"SinglePlayer","isAccessibleForFree":true,"publisher":{"@type":"Organization","name":"WeightStudio"},"genre":["لعبة ألغاز"],"audience":{"@type":"PeopleAudience","audienceType":"General players"},"gamePlatform":"Web browser"},{"@type":"FAQPage","@id":"https://weightplay.com/ar/games/pawflow/#faq","inLanguage":"ar","mainEntity":[{"@type":"Question","name":"لماذا يتجاهل الرسول اللون المطابق؟","acceptedAnswer":{"@type":"Answer","text":"لا يصل إلا إلى أول خلية مشغولة نحو الداخل. يمنع لون خارجي مختلف أو ختم أو جانب مغلق الإصابة. افتح الطريق أو انتظر المصراع."}},{"@type":"Question","name":"هل تختفي الشحنات المتبقية؟","acceptedAnswer":{"@type":"Answer","text":"لا. يحتفظ بها الرسول أثناء الانتظار ويمكنه الانطلاق مجددًا. يغادر الخزان الفارغ تلقائيًا دون شغل مكان انتظار."}},{"@type":"Question","name":"هل يضمن التلميح الفوز؟","acceptedAnswer":{"@type":"Answer","text":"لا. يقارن الإرسالات القانونية الفورية أو يقترح الانتظار. لا يبحث جميع الاحتمالات المستقبلية ولا يرسل نيابة عنك ولا يضمن إنقاذ وضع سيئ."}},{"@type":"Question","name":"ما الذي يبقى عند الإعادة؟","acceptedAnswer":{"@type":"Answer","text":"المراحل المكتملة والفتحات وأفضل النتائج. تبدأ إعادة اللعب اللوحة من جديد؛ وقد تستعيد إعادة التحميل المعتادة نقطة صالحة إذا كان التخزين متاحًا."}}]}]}<\/script><script src="/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc" defer><\/script><script src="/src/game-page-info.js?v=20260908-approved-game-names1-search20-snippets-names-guide-tags2-search20-mechanics-geo-access-retained&wp-media=f6855648d6b927cc" defer charset="utf-8"><\/script><script src="/src/game-layout-config.js?v=20260922-pawflow1&wp-media=5caf3447ccfc144e" data-wp-entry-required=""><\/script><script src="/src/site-config.js?wp-media=522d72c7cf3fc932"><\/script>
<link rel="stylesheet" href="/games/pawflow/style.css?v=i10-ab28a7268480&wp-media=dbfc7f0059ddb549" data-wp-entry-required=""><link rel="stylesheet" href="/src/battle-canvas-standard.css?wp-media=6bd8d284694a2c35" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-page-info.css?v=i10-493baf5f681a&wp-media=2f8bc5fe09056fe6" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-screen-frame.css?v=i10-138e68a795e4&wp-media=6d9e5d0945123bd6" data-wp-entry-required=""><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=i10-ade402c90273&wp-media=911b8d90babeac8a" data-wp-entry-required=""><link rel="stylesheet" href="/src/stage-rail-i9.css?v=20261016-shared-play1&wp-media=156e68153e7432b3" data-wp-entry-required=""><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389" data-wp-entry-required><link rel="stylesheet" href="/src/game-play-ui.css?v=i10-a9c0e10d90fb&wp-media=37547031fe461095" data-wp-entry-required=""><script src="/games/pawflow/preview-gate.js?v=entry-initial-b130e7012f99&wp-media=cb28ae061614f2a8" data-wp-entry-required=""><\/script><link rel="stylesheet" href="/src/game-ui-theme.css?v=i10-7d95604542e9&wp-media=fcf833e9b1c24851" data-wp-entry-required=""><link rel="stylesheet" href="/src/tutorial.css?v=20261107-action-guide-v1&wp-media=29f5bae8c10b8e32" data-wp-entry-required><link rel="stylesheet" href="/src/native-teaching.css?v=20261107-native-flow-v1&wp-media=0ef51bfb59256180" data-wp-entry-required><link rel="stylesheet" href="/src/arcade-action-lessons.css?v=20261107-required-actions-v1&wp-media=1fe4fcf051be1b9c" data-wp-entry-required><link rel="stylesheet" href="/src/workshop-action-lessons.css?v=20261107-workshop-actions-v1&wp-media=ae27da677884db1d" data-wp-entry-required><style data-wp-name-layout>html[data-wp-official-name] body [data-wp-frame="2"] [data-wp-frame-title],html[data-wp-official-name] .wp-main-shell-header :is(.wp-shell-main-title,.wp-generated-main-title,[data-wp-game-title]),html[data-wp-official-name] .wp-shell-main-title[data-wp-game-title]{white-space:normal!important;overflow-wrap:anywhere!important;font-size:clamp(14px,3.4vw,20px)!important;line-height:1.15!important}</style>
<script defer src="/src/game-official-name.js?v=20260908-approved-game-names1-search20&wp-media=3ef36a4903118daa"><\/script>
</head>
<body data-wp-game-id="pawflow" data-audience="general" data-wp-interface-version="10" data-wp-game-version="v22" data-runtime-localize="off" data-wp-game-owned-guide data-sound-toggle="off" data-screen="main" class="wp-frame-main-active" data-tutorial-owner="action-guide" data-tutorial-auto-show="false"><!-- wp-entry-initial-body:start --><section class="wp-game-entry-loader" data-wp-entry-static="true" data-game-title="حزام الألوان الناقل" data-state="loading" data-error-title="تعذّر تحميل اللعبة" data-error-message="تعذّر تحميل بعض الموارد. أعد المحاولة أو عُد إلى الردهة." role="dialog" aria-modal="true" aria-labelledby="wp-game-entry-loader-title" aria-busy="true"><div class="wp-game-entry-loader-card"><strong class="wp-game-entry-loader-title" id="wp-game-entry-loader-title">جارٍ تحميل حزام الألوان الناقل…</strong><span class="wp-game-entry-loader-status" aria-live="polite" hidden></span><span class="wp-game-entry-loader-track" role="progressbar" aria-label="جارٍ تحميل حلقة الكفوف الملونة…" aria-valuetext="جارٍ تحميل حلقة الكفوف الملونة…"></span><div class="wp-game-entry-loader-actions"><button type="button" class="wp-game-entry-loader-button is-primary" data-wp-entry-retry hidden onclick="location.reload()">إعادة المحاولة</button><a class="wp-game-entry-loader-button" href="/ar/">العودة إلى الردهة</a></div></div></section><noscript><style>[data-wp-entry-static]{display:none!important}html[data-wp-entry-initial][data-wp-game-entry-loader-active] [data-wp-entry-guide]{visibility:visible!important}</style><p>تعذّر تحميل بعض الموارد. أعد المحاولة أو عُد إلى الردهة. <a href="/ar/">العودة إلى الردهة</a></p></noscript><script id="wp-game-entry-loader-runtime" src="/src/game-entry-loader.js?v=entry-pilot-00d84c2738cb&wp-media=522d72c7cf3fc932" data-wp-entry-required><\/script><!-- wp-entry-initial-body:end --><div id="app" data-wp-stage-tools data-wp-frame-root data-wp-frame="2" data-wp-entry-root=""><div id="mainGroup"><main id="mainScreen" class="wp-standard-main-screen" data-wp-standard-main-screen data-wp-main-screen data-wp-logical-main-canvas data-wp-frame-scene="main"><header id="mainHeader" class="wp-frame-header" data-wp-frame-header="main"><button type="button" data-wp-return="main" aria-label="WeightPlay" class="wp-frame-return"><img class="wp-frame-lobby-logo" src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="" aria-hidden="true" width="26" height="26"></button><h1 data-runtime-localize="off" data-wp-frame-title="" data-wp-game-title data-runtime-localize="off">حزام الألوان الناقل</h1></header><div id="mainContent" class="wp-standard-main-composition" data-wp-frame-content="main"><div class="wp-standard-main-poster"><img data-wp-frame-poster="" src="/games/pawflow/assets/poster.webp?wp-media=e3377c38def9dd5f" width="1254" height="1254" alt="رسل من الثعالب المكعبة حول ورشة فسيفساء ملونة"></div><div class="wp-standard-main-copy" data-wp-frame-copy=""><p class="wp-standard-main-summary" data-wp-frame-summary="">أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة.</p><div id="mainProgress" class="wp-standard-main-progress" data-wp-frame-progress="">المرحلة 1 / 30</div><button id="start" type="button" data-wp-frame-action="primary" data-wp-main-start class="wp-standard-main-start" disabled>ابدأ اللعب</button><p id="storageNote" role="status">يُحفظ التقدم في هذا المتصفح.</p></div></div></main></div><select id="localeSelect" hidden tabindex="-1" aria-hidden="true"></select></div>
<section id="gameGuide" class="game-page-info game-page-info-static" data-wp-game-guide="true" data-wp-game-owned-guide="true" data-wp-guide-depth="true" data-wp-guide-complete="true" data-wp-entry-guide=""><header class="game-info-title"><h2 data-wp-game-title data-runtime-localize="off">حزام الألوان الناقل</h2><div class="game-info-tags" data-wp-gameplay-tags="2.0" data-wp-search-gameplay-tags="2.0" data-runtime-localize="off"><span>ترتيب الإرسال على الحزام الناقل</span><span>لعبة ألغاز</span></div><p>أرسل رسل الألوان على السير، وأزل البكسلات المطابقة، واترك أماكن انتظار شاغرة.</p></header><div class="game-info-facts"><div class="game-info-fact"><strong>العمر المقترح: 7+</strong></div><div class="game-info-fact"><strong>2–8 دقائق</strong></div><div class="game-info-fact"><strong>٣٠ مرحلة مصممة بعناية</strong></div></div><div class="game-info-sections"><section class="game-info-section"><h3>رمّم فسيفساء الحديقة</h3><p>تجري حلقة الكفوف الملونة في ورشة فسيفساء بالحديقة. تحمل الثعالب المكعبة خزانات ألوان محدودة على سير يحيط بالصورة. تختار ترتيب الانطلاق، بينما تتحرك الرسل وتطلق تلقائيًا. أزل كل الطبقات دون ملء الانتظار. قد يحجب بكسل خارجي صغير منطقة داخلية مهمة، لذا ليست أكبر بقعة مطابقة أفضل اختيار أول دائمًا. إكمال الصورة يفتح المرحلة التالية. تضم الحملة ثلاثين لوحة مصممة، لا لوحة واحدة تتكرر بهدف أعلى.</p></section>
<section class="game-info-section"><h3>التحكم ودورة اللعب</h3><p data-play-rules>اختر ابدأ اللعب ثم بطاقة مرحلة مفتوحة. أرسل أول رسول من أحد الطوابير الثلاثة أو رسولًا من أماكن الانتظار الخمسة. اللمس والفأرة ينفذان الأفعال نفسها. المفاتيح 1–3 للطوابير و4–8 للانتظار، ويعمل Tab وEnter أيضًا.</p>
<p data-play-rules>يسع السير أربعة رسل. في كل صف أو عمود تُستهدف أول خلية مشغولة باتجاه الداخل فقط. تستهلك إصابة بكسل مفتوح مطابق شحنة واحدة. يمنع لون آخر أو ختم أو جانب مغلق الإطلاق دون إهدار الشحنة. يغادر الخزان الفارغ، أما من بقيت لديه شحنات فينتظر بعد دورة ويمكن إرساله مجددًا. شغل مكان الانتظار الخامس لا يسبب الخسارة. تخسر إذا عاد رسول آخر وفي خزانِه شحنات بينما الأماكن الخمسة مشغولة مسبقًا. وتخسر أيضًا إذا توقف الجميع ولم يسمح أي لون متاح بالتقدم. أزل جميع الطبقات للفوز. الشرح والإعدادات يوقفان المحاكاة.</p></section>
<section class="game-info-section"><h3>ستة أقسام للورشة</h3><p>تعلّم المراحل 1–5 الألوان المكشوفة والانتظار، وتضيف 6–10 الطبقات المخفية، ثم تقدم 11–15 بكسلات معززة تحتاج إصابتين. في 16–20 اجمع كل المفاتيح لفتح المركز. تتناوب جوانب الإطلاق في 21–25. تجمع الخمس الأخيرة القواعد وتنهي المرحلة الثلاثون الفصل. تختتم كل مجموعة من خمس مراحل بتحدٍ. يغيّر لغز اليوم لوحة مصممة بصورة آمنة ويحفظ سجلات مستقلة، دون فتح الحملة.</p></section>
<section class="game-info-section"><h3>نصائح عملية</h3><p>راقب الألوان الخارجية والرسولين التاليين في كل طابور. أرسل منتظرًا قبل عودة آخر. اقرأ مؤشر يسار/يمين أو أعلى/أسفل. يقترح التلميح تقدمًا فوريًا، لا حلًا كاملًا مضمونًا. بدءًا من المرحلة 6 يمكنك التراجع مرة واحدة إلى ما قبل آخر إرسال. لا تصنع المساعدة شحنات إضافية. تحصل على نجمة للإكمال، وثانية للالتزام بهدف الإرسالات، وثالثة لتحقيقهما دون تلميح أو تراجع.</p></section>
<section class="game-info-section"><h3>ملاحظات التصميم</h3><p>المشهد هندسة ثلاثية الأبعاد حقيقية، والقواعد منفصلة في محاكاة بخطوة زمنية ثابتة. لا تكشف الشاشة أو الكاميرا مسارات إضافية ولا تغيّر الأفعال. تحمل الألوان رموز A–E أيضًا. لوحة المفاتيح والمؤشر يشتركان في الحدود. لا يوجد عد تنازلي؛ التخطيط جزء من اللغز. لا تتراجع أفضل النجوم والسجلات. تصف المهارات أنشطة اللعب، وليست تقييمًا طبيًا أو اختبار ذكاء.</p></section>
<section class="game-info-section"><h3>اللاعبون والحفظ المحلي</h3><p>العمر المقترح 7+، والمحاولة مصممة لنحو 2–8 دقائق. لعبة فردية للمتصفح تحتاج JavaScript وWebGL متوافقًا، دون حساب للعبة أو مشتريات أو مساحة إعلانات. يُحفظ التقدم ونقاط المحاولة محليًا إن أمكن؛ حذف بيانات الموقع يمحوها. دون تخزين يستمر التقدم للجلسة فقط مع إشعار. بعد إعادة التحميل، اختيار المرحلة نفسها يتيح استئناف حفظ صالح. المغادرة الصريحة تتخلى عن المحاولة وحدها. يتوقف الوقت في الخلفية دون تعويض سريع لاحقًا. يتغير لغز اليوم عند منتصف الليل UTC ويحتفظ بأربعة عشر سجلًا يوميًا كحد أقصى.</p></section></div><h2 id="faq">أسئلة</h2><div class="game-info-sections"><section class="game-info-section"><dl><dt><h3>لماذا يتجاهل الرسول اللون المطابق؟</h3></dt><dd><p>لا يصل إلا إلى أول خلية مشغولة نحو الداخل. يمنع لون خارجي مختلف أو ختم أو جانب مغلق الإصابة. افتح الطريق أو انتظر المصراع.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>هل تختفي الشحنات المتبقية؟</h3></dt><dd><p>لا. يحتفظ بها الرسول أثناء الانتظار ويمكنه الانطلاق مجددًا. يغادر الخزان الفارغ تلقائيًا دون شغل مكان انتظار.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>هل يضمن التلميح الفوز؟</h3></dt><dd><p>لا. يقارن الإرسالات القانونية الفورية أو يقترح الانتظار. لا يبحث جميع الاحتمالات المستقبلية ولا يرسل نيابة عنك ولا يضمن إنقاذ وضع سيئ.</p></dd></dl></section>
<section class="game-info-section"><dl><dt><h3>ما الذي يبقى عند الإعادة؟</h3></dt><dd><p>المراحل المكتملة والفتحات وأفضل النتائج. تبدأ إعادة اللعب اللوحة من جديد؛ وقد تستعيد إعادة التحميل المعتادة نقطة صالحة إذا كان التخزين متاحًا.</p></dd></dl></section></div><div class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>المزيد من الألعاب ذات الصلة</h3><p>استكشف المزيد من ألغاز WeightPlay.</p><div class="game-info-related-cards"><a class="game-info-related-card" data-game-id="animal-2048" href="/ar/games/animal-2048/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-2048.webp?wp-media=9ae09e894dd822d6" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="الغابة 2048" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">الغابة 2048</strong></span></a><a class="game-info-related-card" data-game-id="animal-prism-garden" href="/ar/games/animal-prism-garden/"><span class="game-info-related-poster"><img src="/assets/interface7-redrawn/animal-prism-garden.webp?wp-media=dec60c796521b4ba" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="مسارات المنشور" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">مسارات المنشور</strong></span></a></div></div><p data-wp-game-access="2.0" lang="ar" data-runtime-localize="off">العب مجانًا في المتصفح، دون الحاجة إلى تنزيل. WeightPlay هي منصة الألعاب التابعة لـ WeightStudio.</p></section>
<section id="bootError" role="alert" hidden><p>تعذر تحميل الورشة. أعد التحميل أو ارجع إلى WeightPlay.</p><nav><a href="/ar/games/pawflow/">إعادة تحميل</a><a href="/ar/">رجوع</a></nav></section><noscript><p>تعذر تحميل الورشة. أعد التحميل أو ارجع إلى WeightPlay.</p></noscript><script src="/src/game-screen-frame.js?v=i10-19ecd7a11c8c&wp-media=522d72c7cf3fc932" data-wp-entry-required=""><\/script><script src="/src/stage-rail-i9.js?v=20261016-shared-play1&wp-media=e99a07b236d031d2"><\/script><script src="/src/game-play-ui.js?v=i10-acaa4652983e&wp-media=f5f773e2e7f9cda4" data-wp-entry-required=""><\/script><script src="/src/battle-canvas-standard.js?wp-media=37647c6d935eb751" data-wp-entry-required=""><\/script><script src="/src/tutorial.js?v=20261107-action-guide-v1&wp-media=caae0c7fd546ac7d" data-wp-entry-required><\/script><script src="/src/arcade-action-lessons.js?v=20261107-required-actions-v1&wp-media=93be17c2d0edbd60" data-wp-entry-required><\/script><script src="/src/workshop-action-lessons.js?v=20261107-workshop-actions-v1&wp-media=b3e7f84eb32dac36" data-wp-entry-required><\/script><script src="/games/pawflow/boot.js?v=i10-269dffaf7692&wp-media=2f1c70e924d47eb4" data-wp-entry-required=""><\/script></body></html>
`};export function normalizePawflowPublicPage(e,a){e=e.replace('name="weightplay-game-version" content="17"','name="weightplay-game-version" content="v17"').replace('src="/src/game-page-info.js?v=20261014-guide-related-i9-v1&wp-media=f6855648d6b927cc" defer>','src="/src/game-page-info.js?v=20261014-guide-related-i9-v1&wp-media=f6855648d6b927cc" defer charset="utf-8">').replace('href="/src/game-page-info.css?wp-media=2f8bc5fe09056fe6"','href="/src/game-page-info.css?v=20261014-guide-related-i9-v1&wp-media=2f8bc5fe09056fe6"'),e.includes('<base href="/games/pawflow/"')||(e=e.replace("<head>",'<head><base href="/games/pawflow/">')),a==="ja"&&!e.includes("/src/i18n-ja.js?v=20260719-ja1&wp-media=a912aae3bcbffe60")&&(e=e.replace("</head>",'<script src="/src/i18n-ja.js?v=20260719-ja1&wp-media=a912aae3bcbffe60" defer><\/script></head>'));const t=e.indexOf('<h2 id="faq">'),r=/<(?:section|div) class="game-info-section game-info-related-section"/.exec(e.slice(t)),n=r?t+r.index:-1;if(t<0||n<0)throw new Error(`Missing Pawflow FAQ boundary: ${a}`);const s=e.slice(t,n).replace(/<section class="game-info-section"><h3>([^]*?)<\/h3><p>([^]*?)<\/p><\/section>/g,'<section class="game-info-section"><dl><dt><h3>$1</h3></dt><dd><p>$2</p></dd></dl></section>');return e=e.slice(0,t)+s+e.slice(n),e.replace('<a href="">',`<a href="/${l[a]}/games/pawflow/">`)}i(normalizePawflowPublicPage,"normalizePawflowPublicPage");for(const e of Object.keys(PAGES))PAGES[e]=normalizePawflowPublicPage(PAGES[e],e);
