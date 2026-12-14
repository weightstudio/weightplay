// The passport reads existing clear records. Only a player's display choice is saved here.
(function () {
  'use strict';
  const id = 'first-person';
  const pinKey = 'weightplayExplorerPinV1';
  const sources = ['weightplayCastleV1', 'weightplay-prismtide-v1', 'weightplay:skymeadow-keeper:v1', pinKey];
  const milestones = [1, 5, 15, 30, 45, 60];
  // Literal public URLs let Publish attach the media revision to every stamp.
  const badges = [
    '/assets/game-icons/map.webp?wp-media=1f5fb70d6860bab9', '/assets/game-icons/rune-stone.webp?wp-media=1f5fb70d6860bab9',
    '/assets/game-icons/charm.webp?wp-media=1f5fb70d6860bab9', '/assets/game-icons/crest.webp?wp-media=1f5fb70d6860bab9',
    '/assets/game-icons/star-medal.webp?wp-media=1f5fb70d6860bab9', '/assets/game-icons/trophy.webp?wp-media=1f5fb70d6860bab9'
  ];
  const strings = {
    en:['Explorer passport','Clear different stages in each game to earn stamps.','Close','Stages cleared','Play','Display stamp','On display','Stamps','Could not save'],
    'zh-Hant':['探險護照','通過不同關卡，為每個世界集章。','關閉','已通關','前往遊戲','展示這枚章','展示中','印章','儲存失敗'],
    'zh-Hans':['探险护照','通过不同关卡，为每个世界集章。','关闭','已通关','前往游戏','展示这枚章','展示中','印章','保存失败'],
    ja:['冒険パスポート','各ゲームで異なるステージをクリアしてスタンプを集めよう。','閉じる','クリア数','遊ぶ','スタンプを飾る','展示中','スタンプ','保存できませんでした'],
    ko:['탐험 여권','각 게임에서 서로 다른 단계를 완료하고 도장을 모으세요.','닫기','완료한 단계','게임 시작','도장 전시','전시 중','도장','저장할 수 없습니다'],
    es:['Pasaporte de exploración','Supera niveles distintos en cada juego para conseguir sellos.','Cerrar','Niveles superados','Jugar','Mostrar sello','En exposición','Sellos','No se pudo guardar'],
    'pt-BR':['Passaporte de exploração','Conclua fases diferentes em cada jogo para ganhar selos.','Fechar','Fases concluídas','Jogar','Exibir selo','Em exibição','Selos','Falha ao salvar'],
    fr:['Passeport d’exploration','Termine des niveaux différents dans chaque jeu pour obtenir des tampons.','Fermer','Niveaux terminés','Jouer','Afficher ce tampon','Exposé','Tampons','Échec de la sauvegarde'],
    de:['Entdeckerpass','Schließe in jedem Spiel verschiedene Level ab und sammle Stempel.','Schließen','Geschaffte Level','Spielen','Stempel zeigen','Ausgestellt','Stempel','Speichern fehlgeschlagen'],
    it:['Passaporto di viaggio','Completa livelli diversi in ogni gioco per ricevere timbri.','Chiudi','Livelli completati','Gioca','Mostra timbro','In mostra','Timbri','Salvataggio non riuscito'],
    ru:['Паспорт исследователя','Проходите разные уровни каждой игры и собирайте печати.','Закрыть','Пройдено уровней','Играть','Показать печать','На обложке','Печати','Не удалось сохранить'],
    hi:['खोज पासपोर्ट','हर खेल में अलग-अलग स्तर पूरे करके मुहरें पाएँ।','बंद करें','पूरे किए स्तर','खेलें','मुहर दिखाएँ','प्रदर्शित','मुहरें','सहेजा नहीं जा सका'],
    ar:['جواز المستكشف','أكمل مراحل مختلفة في كل لعبة لجمع الأختام.','إغلاق','المراحل المكتملة','العب','اعرض الختم','معروض','الأختام','تعذّر الحفظ']
  };
  const details = {
    en:['Stage log','Remove stamp','Remaining'], 'zh-Hant':['探索足跡','收起展示','還差'],
    'zh-Hans':['探索足迹','取消展示','还差'], ja:['探索記録','展示をやめる','あと'],
    ko:['탐험 기록','전시 해제','남은 수'], es:['Etapas','Retirar sello','Faltan'],
    'pt-BR':['Fases','Retirar selo','Faltam'], fr:['Étapes','Retirer le timbre','Restant'],
    de:['Etappen','Stempel abnehmen','Fehlen'], it:['Tappe','Rimuovi timbro','Mancano'],
    ru:['Этапы','Убрать печать','Осталось'],hi:['चरण सूची','मुहर हटाएँ','शेष'],
    ar:['سجل المراحل','إزالة الختم','المتبقي']
  };
  const copy = locale => strings[locale] || strings.en;
  const games = () => (window.WONDER_LOBBY?.games || []).filter(g =>
    g.status === 'playable' && !g.internalOnly && window.WONDER_LOBBY.audiences.generalGameIds.includes(g.id)
    && window.WeightPlayGameGenres?.matches(g.id, 'First Person'));
  const stampId = (game, n) => id + ':' + game.id + ':' + n;
  const unlocked = state => games().flatMap(game => milestones.filter(n => state.counts[game.id] >= n).map(n => stampId(game,n)));
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function readProgress() {
    const castle = read(sources[0]), counts = {}, cleared = {};
    const records = [1,2,3].includes(castle?.version) ? Object.entries(castle.completions || {}) : [];
    for (const game of games()) {
      const stages = new Set();
      function add(n) { if (Number.isInteger(n) && n > 0 && n <= 60) stages.add(n); }
      for (const [key, value] of records) {
        const match = /^([a-z0-9-]+):stage-([1-9]\d?)$/.exec(key);
        if (value && match?.[1] === game.id) add(Number(match[2]));
      }
      if (game.id === 'prismtide') {
        const save = read(sources[1]);
        if (save?.schema === 1 && !Array.isArray(save.cleared))
          for (const [n, ok] of Object.entries(save.cleared || {})) if (ok === true && /^[1-9]\d?$/.test(n)) add(Number(n));
      } else if (game.id === 'skymeadow-keeper') {
        const save = read(sources[2]);
        if (save?.schema === 1 && Array.isArray(save.cleared)) save.cleared.forEach(add);
      }
      counts[game.id] = stages.size;
      cleared[game.id] = [...stages].sort((a,b)=>a-b);
    }
    const state = { counts, cleared, eventGames: Object.keys(counts).filter(key => counts[key]) };
    const pin = read(pinKey);
    state.pin = unlocked(state).includes(pin) ? pin : null;
    return state;
  }
  function el(tag,cls,text) {
    const n=document.createElement(tag);n.className=cls;
    if(text!=null)n.textContent=text;
    return n;
  }
  function icon(index) {
    const img=el('img','');img.alt='';img.src=badges[index] || badges[0];return img;
  }
  function decorateEntry(entry,{locale,state}) {
    const t=copy(locale),button=entry.querySelector('button'), [face,label]=button.children;
    const [,world,tier]=(state.pin || '').split(':');
    const featured=games().find(game=>game.id===world);
    const medal=icon(featured ? milestones.indexOf(Number(tier)) : 0);
    const inset=el('span','');
    inset.style.cssText='width:32px;height:32px;display:grid;place-items:center;border-radius:4px';
    if(featured){
      inset.style.background='center / cover url("/'+featured.art.background.replace(/^\//,'')+'")';
      inset.style.placeItems='end';
    }
    medal.width=medal.height=featured?19:28;
    medal.style.filter='drop-shadow(0 1px 2px #052734)';
    inset.append(medal);face.replaceChildren(inset);
    const summary=t[0]+'　'+unlocked(state).length+'/'+(games().length*milestones.length);
    label.textContent=summary;
    label.style.minWidth='0';label.style.overflowWrap='anywhere';
    if(featured){
      const caption=el('small','', (featured.title[locale]||featured.title.en)+' · '+tier);
      caption.style.cssText='display:block;color:#ffe299;font-size:14px;margin-top:3px';
      label.append(caption);
    }
    button.setAttribute('aria-label',Array.from(label.childNodes,n=>n.textContent).join(' · '));
  }
  const css=`
    .wpf-book,.wpf-book *{box-sizing:border-box}
    .wpf-book{padding:clamp(12px,3vw,26px);border:2px solid #b89854;border-radius:18px;background:linear-gradient(145deg,#173f40,#09272e);color:#ffefbd;font:600 15px/1.4 system-ui;overflow-wrap:anywhere}
    .wpf-book :is(h2,h3,p){margin:0;color:inherit;line-height:1.3}
    .wpf-head,.wpf-status,.wpf-foot,.wpf-banner{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .wpf-head h2{font-size:clamp(20px,4vw,29px)}
    .wpf-book .wpf-sub{margin:5px 0 15px;color:#d0ece6;font-size:14px}
    .wpf-book :is(button,a){cursor:pointer;font:inherit;min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:8px 13px;border:1px solid #e0bf78;border-radius:10px;background:#ffe1a1;color:#203936;text-decoration:none;white-space:normal;text-align:center;line-height:1.25}
    .wpf-book .wpf-close{background:#133637;color:#fff4c6;max-width:42%}
    .wpf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:15px}
    .wpf-page{border-radius:15px;background:#fff2d7;color:#133738;overflow:hidden;min-width:0}
    .wpf-banner{position:relative;isolation:isolate;color:white;background:#19534d;padding:16px;min-height:132px}
    .wpf-banner>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 44%;z-index:-2}
    .wpf-banner:before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#051d28fa,transparent 92%);z-index:-1}
    .wpf-banner h3{align-self:flex-end;font-size:21px;text-shadow:0 2px 4px #001b22}
    .wpf-sheet{padding:14px}
    .wpf-status{font-size:14px;flex-wrap:wrap}
    .wpf-page progress{width:100%;display:block;height:10px;margin:9px 0 14px;accent-color:#177965}
    .wpf-stamps{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
    .wpf-book .wpf-stamp{background:transparent;padding:5px 0;border:1px dashed #ab956f;border-radius:10px;flex-direction:column;font-size:13px;min-width:0}
    .wpf-stamp img{width:100%;max-width:42px;aspect-ratio:1;object-fit:contain}
    .wpf-stamp[data-earned=false] img{filter:grayscale(1);opacity:.32}
    .wpf-stamp[data-earned=true]{background:#ffe2a1;border:1px solid #d6a550}
    .wpf-stamp[aria-pressed=true]{outline:2px solid #126354;outline-offset:-2px;background:#c9f1df}
    .wpf-book .wpf-foot{margin-top:14px;flex-wrap:wrap;font-size:14px}
    .wpf-foot a{margin-inline-start:auto;background:#145948;color:#fff;border-color:#145948}
    .wpf-book .wpf-pin{background:#fff9e9;border-color:#af884d}
    .wpf-book .wpf-head{position:sticky;top:0;z-index:1;background:#143c3e;padding-block:4px}
    .wpf-book :is(button,a,summary){scroll-margin-top:75px}
    .wpf-book .wpf-banner{min-height:112px}
    .wpf-book .wpf-seal{width:66px;height:66px;flex:none;display:grid;place-items:center;border-radius:50%;border:3px double #fde19b;background:#093446e6;box-shadow:0 3px 8px #05151aaa}
    .wpf-seal img{width:82%;height:82%;object-fit:contain}
    .wpf-seal[data-earned=false] img{filter:grayscale(1);opacity:.78}
    .wpf-book .wpf-page:nth-child(even) .wpf-seal{background:#793d1de6}
    .wpf-book .wpf-log{margin-top:6px;border-top:1px solid #ad9162}
    .wpf-log summary{cursor:pointer;line-height:1.35;padding:12px 0;min-height:44px}
    .wpf-trail{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;font:600 13px system-ui;font-variant-numeric:tabular-nums}
    .wpf-trail span{display:grid;place-items:center;min-height:26px;border:1px dashed #b99d72;border-radius:5px}
    .wpf-trail [data-cleared=true]{color:white;background:#156653;border:1px solid #11473e}
    .wpf-trail [data-gap]{outline:2px solid #994211;outline-offset:-2px;background:#ffdf8a}
    .wpf-book .wpf-sheet{padding-block:10px 0}
    .wpf-book .wpf-foot{margin-top:8px}
    .wpf-page progress{margin:6px 0}
    .wpf-book details[open]{padding-bottom:12px}
    @media(max-width:360px){.wpf-trail{grid-template-columns:repeat(6,1fr)}}
    @media(max-height:480px){.wpf-book .wpf-head{position:static}}
    .wpf-book [hidden]{display:none}
    .wpf-book :focus-visible{outline:3px solid #438aff;outline-offset:1px}
    @media(max-width:380px){.wpf-stamps{grid-template-columns:repeat(3,1fr)}.wpf-banner{min-height:108px}}
    @media(prefers-reduced-motion:no-preference){.wpf-stamp[aria-pressed=true] img{animation:wpf-seal .22s ease-out}@keyframes wpf-seal{from{transform:scale(1.16) rotate(-12deg)}to{transform:none}}}
  `;
  function render(root,{locale,state,onClose}) {
    const t=copy(locale),book=el('section','wpf-book'),head=el('header','wpf-head'),close=el('button','wpf-close',t[2]);
    book.dir=locale==='ar'?'rtl':'ltr';book.dataset.runtimeLocalize='off';
    close.onclick=onClose;head.append(el('h2','',t[0]),close);
    const [logLabel,remove,remaining]=details[locale]||details.en;
    const grid=el('div','wpf-grid'),refresh=[];
    book.append(head,el('p','wpf-sub',t[1]),grid);
    for (const game of games()) {
      const count=state.counts[game.id]||0, title=game.title[locale]||game.title.en;
      const page=el('article','wpf-page'),banner=el('div','wpf-banner'),poster=el('img','');
      poster.src='/'+game.art.background.replace(/^\//,'');poster.alt='';
      const seal=el('div','wpf-seal');
      banner.append(poster,el('h3','',title),seal);
      const sheet=el('div','wpf-sheet'),status=el('div','wpf-status');
      status.append(el('span','',t[7]+' '+milestones.filter(n=>n<=count).length+'/'+milestones.length),el('span','',t[3]+' '+count+'/60'));
      const log=el('details','wpf-log'),trail=el('div','wpf-trail');
      const cleared=new Set(state.cleared[game.id]);
      let gap;
      for(let n=1;n<=60;n++){
        const mark=el('span','',n);
        mark.dataset.cleared=String(cleared.has(n));
        if(cleared.has(n))mark.setAttribute('aria-label',n+' · '+t[3]);
        else if(!gap){gap=n;mark.dataset.gap='';}
        trail.append(mark);
      }
      log.append(el('summary','',logLabel+' · '+(gap?'→ '+gap:'✓ 60/60')),trail);
      const progress=el('progress','');progress.max=60;progress.value=count;progress.setAttribute('aria-label',title+' · '+t[3]);
      const stamps=el('div','wpf-stamps'),foot=el('div','wpf-foot'),pin=el('button','wpf-pin'),hint=el('span',''),play=el('a','',t[4]);
      play.href=window.WonderI18n.localizedPath(locale,'/games/'+game.id+'/');play.dataset.wpExplorerGameId=game.id;
      play.setAttribute('aria-label',t[4]+' · '+title);
      hint.setAttribute('role','status');
      let selected=milestones.find(n=>stampId(game,n)===state.pin) || milestones.find(n=>n>count) || milestones.at(-1);
      const update=()=>{
        const active=state.pin===stampId(game,selected);
        for(const [i,b] of [...stamps.children].entries()){
          const n=milestones[i],pinned=state.pin===stampId(game,n);
          b.setAttribute('aria-pressed',String(n===selected));
          b.lastChild.textContent=(pinned?'★ ':n<=count?'✓ ':'')+n;
          b.setAttribute('aria-label',title+' · '+t[3]+' '+Math.min(n,count)+'/'+n+(pinned?' · '+t[6]:''));
        }
        seal.replaceChildren(icon(milestones.indexOf(selected)));
        seal.dataset.earned=String(selected<=count);
        hint.textContent=selected>count?remaining+' '+(selected-count)+' · '+count+'/'+selected:'';
        hint.hidden=count>=selected;pin.hidden=!hint.hidden;
        pin.setAttribute('aria-pressed',String(active));
        pin.textContent=active?'★ '+remove:t[5];
      };
      milestones.forEach((n,i)=>{
        const b=el('button','wpf-stamp');b.dataset.earned=String(n<=count);b.append(icon(i),el('span',''));
        b.onclick=()=>{selected=n;update();};stamps.append(b);
      });
      pin.onclick=()=>{
        const next=stampId(game,selected);
        if(!unlocked(readProgress()).includes(next))return;
        const choice=state.pin===next?null:next;
        try {
          if(choice)localStorage.setItem(pinKey,JSON.stringify(choice));
          else localStorage.removeItem(pinKey);
        }
        catch {hint.hidden=false;hint.textContent=t[8];return;}
        state.pin=choice;refresh.forEach(fn=>fn());
        stamps.children[milestones.indexOf(selected)].focus({preventScroll:true});
        window.dispatchEvent(new CustomEvent('WeightPlayCollectionsUpdated',{detail:{domain:id}}));
      };
      log.ontoggle=()=>{
        if(log.open && log.isConnected)log.scrollIntoView({block:'nearest'});
      };
      refresh.push(update);update();
      foot.append(hint,pin,play);sheet.append(status,progress,stamps,foot,log);page.append(banner,sheet);grid.append(page);
    }
    root.replaceChildren(el('style','',css),book);
  }
  window.WeightPlayCollections.register({id,items:[],sources,readProgress,unlocked,render,decorateEntry,label:locale=>copy(locale)[0]});
})();
