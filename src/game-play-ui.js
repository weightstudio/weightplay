/* Shared Stage composition. Games supply records and callbacks, never card DOM,
   geometry, pooling, gestures, briefing markup, or button layout. */
(() => {
  'use strict';
  const mounted = new WeakMap();
  const clamp = (n, max) => Math.max(0, Math.min(max, n));
  const helpNames = {
    en: 'Help', 'zh-Hant': '說明', 'zh-Hans': '说明', ja: '説明', ko: '도움말',
    es: 'Ayuda', pt: 'Ajuda', fr: 'Aide', de: 'Hilfe', it: 'Aiuto',
    ru: 'Справка', hi: 'सहायता', ar: 'مساعدة',
  };
  function stageHelpName() {
    const language = new Intl.Locale(document.documentElement.lang || 'en');
    return helpNames[language.baseName] || (language.language === 'zh'
      ? helpNames['zh-' + language.maximize().script] : helpNames[language.language]) || helpNames.en;
  }
  function illustrateButton(button, icon, label, fallbackText = label) {
    button.title = label;
    button.setAttribute('aria-label', label);
    const current = button.firstElementChild;
    if (current?.dataset.wpButtonArt === icon) {
      button.lastElementChild.textContent = fallbackText;
      return;
    }
    const art = document.createElement('img');
    art.alt = '';
    art.width = art.height = 32;
    art.dataset.wpButtonArt = icon;
    const fallback = document.createElement('span');
    fallback.className = 'wp-play-button-fallback';
    fallback.textContent = fallbackText;
    button.classList.add('wp-play-art-button');
    button.classList.remove('wp-play-art-ready');
    art.onload = () => {
      if (art.parentNode === button) button.classList.add('wp-play-art-ready');
    };
    button.replaceChildren(art, fallback);
    art.src = '/assets/game-icons/' + encodeURIComponent(icon) + '.webp';
  }
  // Icon tabs retain a localized fallback until their artwork decodes.
  function illustrateTab(button, icon, label) {
    button.title = label;
    button.setAttribute('aria-label', label);
    const current = button.querySelector(':scope > img[data-wp-button-art]');
    const caption = button.querySelector(':scope > .wp-play-button-fallback');
    if (current?.dataset.wpButtonArt === icon && caption) {
      if (caption.textContent !== label) caption.textContent = label;
      return;
    }
    const art = document.createElement('img');
    art.alt = ''; art.width = art.height = 32; art.dataset.wpButtonArt = icon;
    const fallback = document.createElement('span');
    fallback.className = 'wp-play-button-fallback'; fallback.textContent = label;
    button.classList.add('wp-play-art-button', 'wp-play-icon-tab');
    button.classList.remove('wp-play-art-ready');
    button.replaceChildren(art, fallback);
    art.src = '/assets/game-icons/' + encodeURIComponent(icon) + '.webp';
    if (typeof art.decode === 'function') void art.decode().then(() => {
      if (art.parentNode === button) button.classList.add('wp-play-art-ready');
    }, () => {});
  }
  // Call after committing the change, on the value or icon that received it.
  function emphasizeResult(element) {
    if (!element?.getClientRects().length || !element.animate) return;
    if (window.WeightPlayFX) {
      window.WeightPlayFX.emit(element,'score');
      return;
    }
    const id = 'wp-confirmed-result';
    element.getAnimations().find(animation => animation.id === id)?.cancel();
    element.animate([{filter:'brightness(1.4) drop-shadow(0 0 3px currentColor)'},{filter:'brightness(1) drop-shadow(0 0 0 transparent)'}],
      {id, duration:180, easing:'ease-out'});
  }
  function mountStage({page, rail, config, selected = 0, onSelect = () => {}, onStart, isActive = () => true}) {
    if (mounted.has(rail)) return mounted.get(rail);
    if (!page || !rail || !Number.isInteger(config?.count) || config.count < 1 || typeof config.stage !== 'function' || typeof onStart !== 'function') throw new TypeError('PLAY_UI_STAGE_CONFIG_REQUIRED');
    const abort = new AbortController();
    const listen = (node, type, fn) => node.addEventListener(type, fn, {signal:abort.signal});
    const scene = page.closest('[data-wp-frame-scene="stage"]');
    const header = scene.querySelector('[data-wp-frame-header="stage"]');
    const frameRoot = scene.closest('[data-wp-frame]');
    if (frameRoot.dataset.wpPlayUi !== '1') throw new Error('PLAY_UI_SHARED_FRAME_REQUIRED');
    const illustratedTools = frameRoot.hasAttribute('data-wp-stage-tools');
    const compactCardGames = new Set(['animal-carnival-claw','animal-chameleon-blend',
      'animal-cloudhook-courier','animal-constellation-keeper','animal-cratebound']);
    const compactCardScope = compactCardGames.has(document.body.dataset.wpGameId);
    if (compactCardScope) scene.dataset.wpCompactCardScope = 'true';
    const compactStyles = new Map();
    function compactStyle(node, properties) {
      if (!node) return;
      if (!properties) {
        const previous=compactStyles.get(node);
        if (previous) for (const [name,value,priority] of previous) {
          if (value) node.style.setProperty(name,value,priority);
          else node.style.removeProperty(name);
        }
        compactStyles.delete(node);
        return;
      }
      if (!compactStyles.has(node)) compactStyles.set(node,Object.keys(properties).map(name=>
        [name,node.style.getPropertyValue(name),node.style.getPropertyPriority(name)]));
      for (const [name,value] of Object.entries(properties)) node.style.setProperty(name,value,'important');
    }
    const assetUrl = path => {
      const url=new URL(path,location.origin);
      if (!['http:','https:'].includes(url.protocol) || url.origin!==location.origin) throw new Error('PLAY_UI_LOCAL_POSTER_REQUIRED');
      return `url(${JSON.stringify(url.href)})`;
    };
    function sceneArt(source) {
      const background = source.background;
      const poster = source.poster || source.stage(0)?.poster;
      const url = background && new URL(background, location.origin);
      if (!url || (url.origin === location.origin && url.pathname === '/assets/lobby-block-atmosphere.svg')) {
        return assetUrl(poster || '/assets/lobby-block-atmosphere.svg');
      }
      return [...new Set([background, poster].filter(Boolean))].map(assetUrl).join(', ');
    }
    scene.style.setProperty('--wp-play-background',sceneArt(config));
    page.dataset.wpStageSelector = '1';
    header.dataset.wpStageI9Header = 'true';
    Object.assign(rail.dataset, {wpStageRail:'true', wpStageCenterObserver:'manual', wpStageVirtualized:'bounded-recycle', wpStageTotal:String(config.count)});
    rail.setAttribute('role','group');
    rail.tabIndex = -1;
    // Permanent authored explanatory nodes may still be updated by game code.
    // Keep them inert outside the common presentation instead of observing them.
    const source = document.createElement('div'); source.hidden = true; source.dataset.wpStageSource = '';
    for (const node of [...page.children]) if (node !== rail) source.append(node);
    page.append(source);
    const briefing = document.createElement('section'); briefing.className = 'wp-stage-i9-briefing';
    const toggle = document.createElement('button'); toggle.type = 'button'; toggle.className = 'wp-stage-i9-briefing-toggle'; toggle.textContent = 'i'; toggle.setAttribute('aria-expanded','false');
    const copy = document.createElement('div'); copy.className = 'wp-stage-i9-briefing-copy';
    const title = document.createElement('strong'), summary = document.createElement('span');
    title.className = 'wp-stage-i9-briefing-title'; summary.className = 'wp-stage-i9-briefing-summary'; copy.append(title,summary);
    const details = document.createElement('div'); details.className = 'wp-stage-i9-briefing-details'; details.id = `${rail.id}-shared-details`; details.hidden = true; details.setAttribute('role','region');
    toggle.setAttribute('aria-controls',details.id); briefing.append(toggle,copy,details); page.append(briefing);
    listen(toggle,'click',() => { details.inert = !details.hidden; details.hidden = !details.hidden; toggle.setAttribute('aria-expanded',String(!details.hidden)); });
    let current = clamp(Math.round(selected),config.count-1), start = 0, closed = false, resizeFrame = 0, observing = true;
    let logicalPosition = current;
    let poolSize = Math.min(9,config.count);
    const cards = [];
    const desiredStart = index => clamp(Math.round(index)-Math.floor(poolSize/2),config.count-poolSize);
    function bind(card,index) {
      const item = config.stage(index);
      const active = index === current;
      card.dataset.stage = String(item.id ?? index+1); card.dataset.stageIndex = String(index);
      card.setAttribute('aria-disabled',String(Boolean(item.locked))); card.tabIndex = active ? 0 : -1;
      card.classList.toggle('is-selected',active); card.classList.toggle('selected',active); card.classList.toggle('wp-stage-centered',active);
      card.classList.toggle('is-cleared',Boolean(item.cleared)); card.classList.toggle('locked',Boolean(item.locked));
      if (active) card.setAttribute('aria-current','true'); else card.removeAttribute('aria-current');
      const fields = card.querySelector('[data-wp-item-content]').children;
      [item.kicker,item.title,item.subtitle,item.status].forEach((value,i) => {fields[i].textContent = value || '';fields[i].hidden = !value;});
      const art = card.querySelector('.wp-stage-i9-card-art');
      art.style.backgroundImage = assetUrl(item.poster || config.poster); art.style.backgroundPosition = item.posterPosition || 'center';
      // Native buttons do not support aria-posinset/setsize. Expose the full
      // logical position in their name even though only nine choices exist.
      const numbers = new Intl.NumberFormat(document.documentElement.lang || undefined);
      const ordinal = `${numbers.format(index+1)} / ${numbers.format(config.count)}`;
      card.setAttribute('aria-label',[item.kicker,item.title,item.subtitle,item.status,item.summary,ordinal].filter(Boolean).join('. '));
      if (config.gameId && item.rewardState) {
        Object.assign(card.dataset,{wpGetGameId:config.gameId,wpGetIndex:String(index),wpGetState:item.rewardState});
        window.WeightPlayScreenFrame.showGet(config.gameId,index);
      } else {
        for (const key of ['wpGetGameId','wpGetIndex','wpGetState','wpGetAnchor','wpGetAnchorChecked']) delete card.dataset[key];
        card.querySelector(':scope > img[data-wp-get-icon]')?.remove();
      }
    }
    function updateBriefing() {
      const item = config.stage(current);
      title.textContent = [item.title,item.subtitle].filter(Boolean).join(' · '); summary.textContent = item.summary || '';
      const label = config.briefingLabel || (illustratedTools && stageHelpName());
      if (label && toggle.title !== label) illustrateButton(toggle, 'guide', label);
      if (!label && toggle.title) {
        toggle.classList.remove('wp-play-art-button', 'wp-play-art-ready');
        toggle.removeAttribute('title');
        toggle.textContent = 'i';
      }
      toggle.setAttribute('aria-label',[label, title.textContent].filter(Boolean).join(' · '));
      details.setAttribute('aria-label',title.textContent);
      const lines = (item.details || []).filter(Boolean);
      while (details.children.length > lines.length) details.lastElementChild.remove();
      lines.forEach((line,i) => {if (!details.children[i]) details.append(document.createElement('p'));details.children[i].textContent=line;});
    }
    function sync() { cards.forEach(card => bind(card,Number(card.dataset.stageIndex))); updateBriefing(); }
    // Preserve the full rail's logical extent while keeping a bounded pool.
    // Without these spacers, recycling a card changes scrollLeft by one pitch
    // during a continuous drag even when the rendered cards appear stationary.
    function updateVirtualPadding() {
      const pitch = '(var(--wp-play-card-width,292px) + var(--wp-play-gap,18px))';
      rail.style.setProperty('--wp-virtual-before', `calc(${start} * ${pitch})`);
      rail.style.setProperty('--wp-virtual-after', `calc(${Math.max(0,config.count-poolSize-start)} * ${pitch})`);
    }
    function moveWindow(index) {
      const target = desiredStart(index); let recycled = 0;
      const parkFocus = card => {if(card.contains(document.activeElement))rail.focus({preventScroll:true});};
      while (start < target) {const card=rail.firstElementChild;parkFocus(card);start++;rail.append(card);bind(card,start+poolSize-1);recycled++;}
      while (start > target) {const card=rail.lastElementChild;parkFocus(card);start--;rail.prepend(card);bind(card,start);recycled++;}
      rail.dataset.wpStageWindowStart=String(start); rail.dataset.wpStageWindowEnd=String(start+poolSize-1);
      if (recycled) {
        updateVirtualPadding();
        rail.dataset.wpStageRecycleCount=String(Number(rail.dataset.wpStageRecycleCount||0)+recycled);
      }
    }
    function geometry() {
      const box=rail.getBoundingClientRect(), a=rail.children[0]?.getBoundingClientRect(), b=rail.children[1]?.getBoundingClientRect();
      const pitch=a&&b ? b.left+b.width/2-a.left-a.width/2 : 310;
      return {center:box.left+box.width/2,scale:box.width/Math.max(1,rail.offsetWidth),pitch:Math.abs(pitch),direction:Math.sign(pitch)||1};
    }
    function position(value) {
      const logical=clamp(value,config.count-1), index=Math.round(logical);
      moveWindow(index);
      const card=rail.querySelector(`[data-stage-index="${index}"]`), g=geometry(), box=card.getBoundingClientRect();
      rail.scrollLeft += (box.left+box.width/2-g.center+(logical-index)*g.pitch*g.direction)/g.scale;
      rail.dataset.wpStageDragLogical=logical.toFixed(4);
      logicalPosition = logical;
      return logical;
    }
    function readPosition() {
      const g=geometry(); let nearest=null,distance=Infinity;
      for (const card of cards) {const box=card.getBoundingClientRect(), delta=g.center-box.left-box.width/2;if(Math.abs(delta)<distance){distance=Math.abs(delta);nearest={index:Number(card.dataset.stageIndex),delta};}}
      return nearest ? clamp(nearest.index+nearest.delta/(g.pitch*g.direction),config.count-1) : current;
    }
    function select(index,{center=true,focus=false,notify=true,source='programmatic'}={}) {
      const restoreFocus = focus || rail.contains(document.activeElement);
      current=clamp(Math.round(index),config.count-1); moveWindow(current); sync();
      if(center)position(current);
      if(restoreFocus && isActive())rail.querySelector('[aria-current="true"]')?.focus({preventScroll:true});
      if(notify)onSelect(current,{locked:Boolean(config.stage(current).locked),source});
    }
    function createCard(index) {
      const card=document.createElement('button');card.type='button';card.className='stage-card';card.dataset.wpStagePoolNode=String(index+1);
      const art=document.createElement('i');art.className='wp-stage-i9-card-art';art.setAttribute('aria-hidden','true');
      const content=document.createElement('div');content.dataset.wpItemContent='';
      for(const tag of ['em','strong','span','small'])content.append(document.createElement(tag));card.append(art,content);
      listen(card,'click',event => startStage(Number(card.dataset.stageIndex),event));
      return card;
    }
    function rebuildPool() {
      const restoreFocus = rail.contains(document.activeElement);
      poolSize = Math.min(9,config.count);
      // Only our mounted pool is reusable; authored legacy rail children do
      // not have the shared card structure and are replaced on first mount.
      if(!cards.length)rail.replaceChildren();
      // Rebind existing slots in place. Detaching every button loses native
      // focus even when the pool and logical selection have not changed.
      while(rail.children.length>poolSize)rail.lastElementChild.remove();
      while(rail.children.length<poolSize)rail.append(createCard(rail.children.length));
      cards.length=0; start=desiredStart(current);
      for(let i=0;i<poolSize;i++) {
        const card=rail.children[i];card.dataset.wpStagePoolNode=String(i+1);
        bind(card,start+i);cards.push(card);
      }
      updateVirtualPadding();
      Object.assign(rail.dataset,{wpStagePoolSize:String(poolSize),wpStageTotal:String(config.count),wpStageWindowStart:String(start),wpStageWindowEnd:String(start+poolSize-1),wpStageRecycleCount:'0'});
      if(restoreFocus && isActive())rail.querySelector('[aria-current="true"]')?.focus({preventScroll:true});
    }
    function startStage(index,event) { select(index,{source:'activation'}); if (!config.stage(index).locked) onStart(index,event); }
    rebuildPool();
    const drag=window.WeightPlayStageRailI9.attachLogical(rail,{
      readPosition,writePosition:position,pitch:()=>geometry().pitch,direction:()=>geometry().direction,count:()=>config.count,
      onStart:()=>isActive(),commitIndex:index=>select(index,{center:false,source:'drag'}),onSettled:index=>select(index,{focus:false,source:'settled'}),
    });
    listen(rail,'keydown',event => {
      // A focused card can retain focus after its owning Stage scene is hidden.
      // Battle arrow keys must then belong only to the live game, not the
      // parked selector behind it.
      if(!isActive())return;
      if(event.repeat && ['Enter',' '].includes(event.key)){event.preventDefault();return;}
      const next=window.WeightPlayStageRailI9.keyboardIndex(event.key,current+1,config.count,getComputedStyle(rail).direction==='rtl');
      if(next!==null){event.preventDefault();drag.cancel();select(next-1,{focus:true,source:'keyboard'});}
    });
    function layout() {
      resizeFrame=0; if(closed || !page.getClientRects().length || !page.offsetWidth)return;
      const box=page.getBoundingClientRect(), scale=box.width/page.offsetWidth, inverse=1/Math.max(.01,scale);
      // One common physical composition, inverse-scaled into each owning Canvas.
      // Fit the common portrait card. Very short stages retain shared minimum
      // dimensions where the workspace permits, so text remains usable; the
      // poster is covered without distortion and every card has equal geometry.
      const fit=Math.max(.15,Math.min(1,(box.width-64)/292,(box.height-116)/372));
      // Card scale is a unitless ratio; lengths use the inverse Canvas unit.
      scene.style.setProperty('--wp-play-card-scale',String(fit));
      const shortLandscape=compactCardScope && window.innerWidth>window.innerHeight && window.innerHeight<=400;
      if(shortLandscape)scene.dataset.wpCompactCards='true';
      else delete scene.dataset.wpCompactCards;
      if (compactCardScope) for (const card of cards) {
        const art=card.querySelector('.wp-stage-i9-card-art'),copy=card.querySelector('[data-wp-item-content]');
        const unit='var(--wp-play-unit,1px)';
        compactStyle(art,shortLandscape?{'grid-area':'auto',position:'absolute',top:`calc(6 * ${unit})`,bottom:`calc(6 * ${unit})`,left:`calc(6 * ${unit})`,right:'auto',width:`calc(40% - 12 * ${unit})`,height:'auto',margin:'0'}:null);
        compactStyle(copy,shortLandscape?{'grid-area':'auto',position:'absolute',top:'0',right:'0',bottom:'0',left:'40%',width:'auto',height:'auto','justify-content':'center',padding:`calc(4 * ${unit})`,gap:`calc(1 * ${unit})`}:null);
        for (const label of copy?.children||[]) compactStyle(label,shortLandscape?
          {display:label.hidden?'none':'block','line-height':'1.15','font-size':`calc(${label.tagName==='STRONG'?14:label.tagName==='EM'?11:12} * ${unit})`}:null);
      }
      const cardWidth=shortLandscape ? Math.min(250,Math.max(130,box.width-64)) :
        Math.max(292*fit,Math.min(130,Math.max(0,box.width-64)));
      const cardHeight=Math.max(372*fit,Math.min(108,Math.max(0,box.height-100)));
      const values={'card-width':cardWidth,'card-height':cardHeight,'gap':18,'briefing-height':68};
      for(const [name,value] of Object.entries(values))scene.style.setProperty(`--wp-play-${name}`,`${value*inverse}px`);
      // Geometry may change mid-drag or mid-settle. Refit the last fractional
      // position; the existing gesture/animation remains its sole motion owner.
      position(logicalPosition);
    }
    function scheduleLayout(){if(!closed&&observing&&!resizeFrame)resizeFrame=requestAnimationFrame(layout);}
    const resize = new ResizeObserver(scheduleLayout);resize.observe(page);resize.observe(scene);
    listen(window,'resize',scheduleLayout);listen(window,'weightplay:stage-sync',scheduleLayout);
    listen(window,'weightplay:play-actions-change',scheduleLayout);
    const api=Object.freeze({
      select, setConfig(nextConfig,index=current){
        if(!nextConfig || !Number.isInteger(nextConfig.count) || nextConfig.count<1 || typeof nextConfig.stage!=='function') throw new TypeError('PLAY_UI_STAGE_CONFIG_REQUIRED');
        const background = sceneArt(nextConfig);
        drag.cancel();
        config=nextConfig;
        scene.style.setProperty('--wp-play-background',background);
        current=clamp(Math.round(index),config.count-1);
        logicalPosition=current;
        rebuildPool();sync();
        if(page.getClientRects().length&&page.offsetWidth){if(resizeFrame)cancelAnimationFrame(resizeFrame);resizeFrame=0;layout();}
        else scheduleLayout();
        return current;
      }, refresh(index=current){
        const restoreFocus=rail.contains(document.activeElement);
        drag.cancel();
        current=clamp(Math.round(index),config.count-1);
        logicalPosition=current;
        moveWindow(current);
        sync();
        // Scene activation can reveal a Stage whose first layout is still the
        // browser's default card size. Fit it before the first visible frame;
        // the ResizeObserver remains the shared fallback for hidden scenes.
        if(page.getClientRects().length&&page.offsetWidth){
          if(resizeFrame)cancelAnimationFrame(resizeFrame);
          resizeFrame=0;
          layout();
        }else scheduleLayout();
        if(restoreFocus && isActive())rail.querySelector('[aria-current="true"]')?.focus({preventScroll:true});
      },
      // Adapters with synchronous scene ownership may suspend observation
      // without destroying the pooled cards or their navigation identities.
      setActive(active){
        if(closed || observing===Boolean(active))return;
        observing=Boolean(active);
        if(observing){resize.observe(page);resize.observe(scene);scheduleLayout();}
        else{drag.cancel();resize.disconnect();if(resizeFrame)cancelAnimationFrame(resizeFrame);resizeFrame=0;}
      },cancel:drag.cancel,
      get selected(){return current;},get pool(){return cards;},
      destroy(){if(closed)return;closed=true;drag.dispose();resize.disconnect();abort.abort();cancelAnimationFrame(resizeFrame);for(const node of [...compactStyles.keys()])compactStyle(node,null);delete scene.dataset.wpCompactCards;delete scene.dataset.wpCompactCardScope;rail.style.removeProperty('--wp-virtual-before');rail.style.removeProperty('--wp-virtual-after');mounted.delete(rail);},
    });
    listen(window,'pagehide',event=>{if(!event.persisted)api.destroy();});
    mounted.set(rail,api);sync();
    // The first Stage mount occurs after Frame activation, but it still needs
    // its fitted card geometry before that activation paints. Match refresh()
    // so initial entry does not leave one frame of default card sizing.
    if(page.getClientRects().length&&page.offsetWidth){
      if(resizeFrame)cancelAnimationFrame(resizeFrame);
      resizeFrame=0;
      layout();
    }else scheduleLayout();
    return api;
  }
  window.WeightPlayPlayUI=Object.freeze({version:1,mountStage,illustrateButton,illustrateTab,emphasizeResult});
})();
