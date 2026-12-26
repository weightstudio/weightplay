var E=Object.defineProperty;var c=(e,i)=>E(e,"name",{value:i,configurable:!0});import d from"node:fs";import u from"node:vm";import n from"node:path";import{fileURLToPath as v}from"node:url";const p=n.dirname(v(import.meta.url)),y=n.resolve(p,"../.."),m={window:{}};u.runInNewContext(d.readFileSync(n.join(y,"src/game-title-registry.js?wp-media=ab36cd79226a39df"),"utf8"),m),u.runInNewContext(d.readFileSync(n.join(p,"locales.js?wp-media=64969590964f9777"),"utf8"),m);export const COPY=m.window.TIDEGLASS_LOCALES;const h=m.window.WEIGHTPLAY_GAME_TITLES,w={en:["Related games","Plan piece placement to clear full lines.","Practice matching numbers."],"zh-Hant":["相關遊戲","規劃方塊位置，消除完整橫列與直行。","練習數字配對。"],"zh-Hans":["相关游戏","规划方块位置，消除完整横行与直列。","练习数字配对。"],ja:["関連ゲーム","ブロックを配置して横列と縦列をそろえよう。","数字を組み合わせる練習。"],ko:["관련 게임","블록을 배치해 가로줄과 세로줄을 완성하세요.","숫자를 짝짓는 연습."],es:["Juegos relacionados","Coloca piezas con cuidado para completar líneas.","Practica emparejar números."],"pt-BR":["Jogos relacionados","Planeje as peças para completar linhas.","Pratique formar pares de números."],fr:["Jeux associés","Placez les pièces pour compléter des lignes.","Exercez-vous à associer des nombres."],de:["Ähnliche Spiele","Plane deine Platzierung, um vollständige Reihen zu räumen.","Übe passende Zahlenpaare."],it:["Giochi correlati","Pianifica le forme per completare linee.","Esercitati ad abbinare i numeri."],ru:["Похожие игры","Планируйте фигуры, чтобы собирать полные линии.","Подбирайте пары чисел."],hi:["संबंधित खेल","टुकड़ों की जगह चुनें और पूरी पंक्तियाँ मिटाएँ।","संख्याओं के जोड़े बनाने का अभ्यास करें।"],ar:["ألعاب ذات صلة","خطّط لمواضع القطع لإكمال الصفوف والأعمدة.","تدرّب على مطابقة الأرقام."]};export const escape=c(e=>String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i]),"escape");const g="/assets/interface7-redrawn/animal-tideglass.webp?wp-media=350b9a917ef63210",T=["en_US","zh_TW","zh_CN","ja_JP","ko_KR","es_ES","pt_BR","fr_FR","de_DE","it_IT","ru_RU","hi_IN","ar_AR"],f=c(e=>"https://weightplay.com/"+COPY[e].segment+"/games/animal-tideglass/","canonicalFor"),k=c((e,i)=>Object.entries(i).reduce((t,[r,s])=>t.replaceAll("{"+r+"}",String(s)),e),"format");export function renderPage(e="en",i=!1){const t=COPY[e];if(!t)throw Error("Unsupported Tideglass locale: "+e);if(t.title!==h["animal-tideglass"][e])throw Error("Tideglass official-name drift: "+e);const r=f(e),s=t.title,l=t.guide[0],$={"@context":"https://schema.org","@graph":[{"@type":"VideoGame","@id":r+"#game",name:s,url:r,image:"https://weightplay.com"+g,description:l,inLanguage:e,genre:t.tags,gamePlatform:"Web browser",operatingSystem:"Any",isAccessibleForFree:!0,publisher:{"@type":"Organization",name:"WeightPlay",url:"https://weightplay.com/"},numberOfPlayers:{"@type":"QuantitativeValue",value:1}},{"@type":"FAQPage","@id":r+"#faq",inLanguage:e,mainEntity:t.faq.map(([a,o])=>({"@type":"Question",name:a,acceptedAnswer:{"@type":"Answer",text:o}}))}]},b=COPY.__localeKeys.map(a=>`<link rel="alternate" hreflang="${a}" href="${f(a)}">`).join(`
`),j=["block-blast","animal-number-match"].map((a,o)=>`<a class="game-info-related-card" data-game-id="${a}" href="/${t.segment}/games/${a}/"><span class="game-info-related-poster"><img src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" data-final-src="/assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33" alt="${escape(h[a][e])} game poster" width="320" height="320" loading="lazy" decoding="async"></span><span class="game-info-related-copy"><strong data-runtime-localize="off">${escape(h[a][e])}</strong><span>${escape(w[e][o+1])}</span></span></a>`).join(`
`),_=[["about",1],["how",2],["rules",3],["tips",4],["save",5]].map(([a,o])=>`<section class="game-info-section"><h3>${escape(t[a])}</h3><p>${escape(t.guide[o])}</p></section>`).join(`
`),P=["/src/game-layout-config.js?v=20260919-banner1&wp-media=69c7d14719aeee9f","/src/weightplay-audio.js?v=1.0.0&wp-media=0e9b58275a2a5025","/src/i18n.js?v=20260721-locale13-1&wp-media=ced087f05b8da8bc","/src/game-title-registry.js?v=20260908-approved-game-names1&wp-media=21bebc6dfe54ca6f","/games/animal-tideglass/locales.js?v=tideglass-v4&wp-media=64969590964f9777","/games/animal-tideglass/rules.js?v=tideglass-v4&wp-media=0e53ae9c16b1366b","/games/animal-tideglass/motion.js?v=tideglass-v4&wp-media=563ddc2ecb9d609b","/games/animal-tideglass/stage-config.js?v=20261020-tideglass-v5-i9-stage-config1&wp-media=0cbc611eeb180696","/src/stage-rail-i9.js?v=20261017-shared-stage-rail1&wp-media=e99a07b236d031d2","/src/game-play-ui.js?v=20261017-shared-play-ui1&wp-media=f5f773e2e7f9cda4","/src/game-screen-frame.js?v=20261019-interface9-settings-locale-adoption-v1&wp-media=56454780b2f162d1","/src/battle-canvas-standard.js?v=20261021-tideglass-v6-battle-canvas1&wp-media=1c26d15110084f05","/src/interface7-poster-registry.js?v=20261020-tideglass-i9-related1&wp-media=3999656d9ae011f4","/src/game-page-info.js?v=20261014-guide-related-i9-v1&wp-media=3e0866ffa098b06d","/src/game-official-name.js?v=20260908-approved-game-names1&wp-media=3ef36a4903118daa","/src/site-config.js?v=20261017-shared-dark-loader1&wp-media=56454780b2f162d1","/src/analytics.js?v=20260929-block-world-v3&wp-media=1044bc4dff142c47","/games/animal-tideglass/game.js?v=i10-b762ad3a8405&wp-media=c97354935b9e262a"].map(a=>`<script defer src="${a}"><\/script>`).join(`
`),S=COPY.__localeKeys.map(a=>[a,COPY[a].segment]),x=i?`<script data-wp-locale-route>
(() => {
  const root = '/games/animal-tideglass/';
  const rootPaths = [root, root.slice(0, -1), root + 'index.html'];
  const loopback = ['localhost', '127.0.0.1', '[::1]'];
  if (!['http:', 'https:'].includes(location.protocol) ||
      !rootPaths.includes(location.pathname) || loopback.includes(location.hostname)) return;

  const routes = new Map(${JSON.stringify(S)});
  let locale;
  try {
    locale = localStorage.getItem('weightPlayLocale') ||
      localStorage.getItem('weightplayLocale') || localStorage.getItem('wp-locale') ||
      localStorage.getItem('weightplay-tideglass-locale');
  } catch {
    // Storage is optional.
  }
  const segment = routes.get(locale) || [...routes.values()].find(value => value === locale) || 'en';
  if (segment === 'en') location.replace("/en/games/animal-tideglass/");
  else location.replace('/' + segment + root);
})();
<\/script>`:"";return`<!doctype html>
<html lang="${e}" dir="${t.direction}" data-wp-official-name data-wp-shared-interface="7">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${escape(s)} | WeightPlay</title>
<meta name="description" content="${escape(l)}"><meta name="robots" content="index,follow">
<meta name="weightplay-audience" content="general"><meta name="weightplay-game-version" content="v15"><meta name="weightplay-interface-version" content="10">
<meta name="weightplay-text-version" content="1.3.0"><link rel="canonical" href="${r}">
${b}
<link rel="alternate" hreflang="x-default" href="${f("en")}">
<meta property="og:site_name" content="WeightPlay"><meta property="og:type" content="website"><meta property="og:locale" content="${T[COPY.__localeKeys.indexOf(e)]}">
<meta property="og:title" content="${escape(s)}"><meta property="og:description" content="${escape(l)}"><meta property="og:url" content="${r}"><meta property="og:image" content="https://weightplay.com${g}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(s)}"><meta name="twitter:description" content="${escape(l)}"><meta name="twitter:image" content="https://weightplay.com${g}">
<script type="application/ld+json">${JSON.stringify($).replace(/</g,"\\u003c")}<\/script>
${x}
<link rel="stylesheet" href="/src/game-page-info.css?v=20261019-guide-no-legacy-stage-css-v1&wp-media=2f8bc5fe09056fe6"><link rel="stylesheet" href="/games/animal-tideglass/style.css?v=i10-65fbe60a3054&wp-media=4c166fa0cdc2468d"><link rel="stylesheet" href="/src/game-ui-icons.css?v=i10-f31eced2718c&wp-media=08578acea34db389"><link rel="stylesheet" href="/src/game-screen-frame.css?v=20261020-interface9-hidden-actions1&wp-media=6d9e5d0945123bd6"><link rel="stylesheet" href="/src/game-play-ui.css?v=20261017-shared-play-ui1&wp-media=37547031fe461095"><link rel="stylesheet" href="/src/battle-canvas-standard.css?v=20260925-stage-v7&wp-media=6bd8d284694a2c35"><link rel="stylesheet" href="/src/interface9-shared-screens.css?v=20261017-interface9-guide-theme1&wp-media=911b8d90babeac8a">
${P}
<script>window.addEventListener('load',()=>{if(!window.TIDEGLASS_TEST)document.getElementById('loadError').hidden=false;},{once:true});<\/script>
</head>
<body class="has-game-page-info" data-audience="general" data-wp-game-age-tags="9,family" data-wp-game-id="animal-tideglass" data-wp-game-version="v15" data-wp-interface-version="10" data-wp-game-owned-guide="true" data-screen="main">
<main id="app" data-wp-frame-root data-wp-play-ui="1">
<section id="mainView" data-wp-main-validation-root data-screen="main" aria-labelledby="mainTitle">
<header id="mainHeader"><a href="/${t.segment}/" data-wp-return="main" aria-label="WeightPlay">←</a><strong id="mainTitle" data-wp-frame-title data-wp-game-title data-runtime-localize="off">${escape(s)}</strong></header>
<div id="mainContent"><img id="poster" data-wp-frame-poster src="${g}" alt="${escape(s)}" width="1254" height="1254" fetchpriority="high">
<div data-wp-frame-copy><p data-wp-frame-summary>${escape(l)}</p><p id="mainProgress" data-wp-frame-progress>${escape(k(t.progress,{count:0,total:30}))}</p><button type="button" id="startBtn" data-wp-frame-action="primary" disabled>${escape(t.start)}</button></div></div>
</section></main>
<select id="localeSelect" hidden aria-hidden="true" tabindex="-1">${COPY.__localeKeys.map(a=>`<option value="${a}"${a===e?" selected":""}>${escape(COPY[a].languageName)}</option>`).join("")}</select>
<p id="loadError" role="alert" hidden>${escape(t.loadError)}</p>
<noscript><p>${escape(t.guide[0])}</p></noscript>
<section id="gameGuide" class="game-page-info game-page-info-static tg-guide" data-wp-game-guide data-wp-guide-complete="true" data-wp-text-version="1.3.0" data-runtime-localize="off" aria-labelledby="guideTitle">
<div class="game-info-hero"><div class="game-info-title"><h2 id="guideTitle" data-wp-game-title>${escape(s)}</h2><p>${escape(l)}</p></div></div><div class="game-info-tags">${t.tags.map(a=>`<span>${escape(a)}</span>`).join("")}</div>
<div class="game-info-sections">
${_}
<section id="faq" class="game-info-section"><h3>${escape(t.faqTitle)}</h3><dl>${t.faq.map(([a,o])=>`<div><dt>${escape(a)}</dt><dd>${escape(o)}</dd></div>`).join("")}</dl></section>
<section class="game-info-section game-info-related-section" data-wp-guide-related-interface="9"><h3>${escape(w[e][0])}</h3><div class="game-info-related-cards">${j}</div></section>
</div>
</section>
</body></html>
`}c(renderPage,"renderPage");export function writePages(){d.writeFileSync(n.join(p,"index.html"),renderPage("en",!0));for(const e of COPY.__localeKeys){const i=n.join(y,COPY[e].segment,"games/animal-tideglass");d.mkdirSync(i,{recursive:!0}),d.writeFileSync(n.join(i,"index.html"),renderPage(e))}}c(writePages,"writePages"),process.argv[1]&&n.resolve(process.argv[1])===v(import.meta.url)&&writePages();
