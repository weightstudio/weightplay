/* One shared frame. No game IDs, polling or parallel skin implementations. */
(() => {
  'use strict';
  function installEarlyGameScriptFailureBridge() {
    const gameId = location.pathname.match(/\/games\/([a-z0-9-]+)(?:\/|\/index\.html)?$/i)?.[1]?.toLowerCase();
    if (!gameId || window.__weightPlayGameEntryFailureCaptureInstalled) return;
    window.__weightPlayGameEntryFailureCaptureInstalled = true;
    window.addEventListener('error', event => {
      const failed = event.target;
      if (!(failed instanceof HTMLScriptElement) || !(failed.src || '').includes('/games/' + gameId + '/')) return;
      if (failed.getAttribute?.('data-wp-entry-optional') === 'diamond-special' &&
          document.querySelector('meta[name="weightplay-diamond-special"][content="1"]') &&
          new URL(failed.src, location.origin).pathname === `/games/${gameId}/diamond-special.js?wp-media=3814e44487f067d0`) return;
      const loader = window.WeightPlayGameEntryLoader;
      if (loader?.isActive && typeof loader.fail === 'function') loader.fail();
      else window.__weightPlayGameEntryPendingFailure = gameId;
    }, true);
  }
  installEarlyGameScriptFailureBridge();

  function retainLocalizedGuideAccess() {
    const accessSelector = '[data-wp-game-access="2.0"]';
    const guideSelector = '[data-wp-game-guide], .game-page-info, .public-guide, .game-guide';
    let access = document.querySelector(accessSelector);
    if (!access && !document.currentScript?.src.includes('-geo-access')) return;

    let guide, parent;
    const observer = new MutationObserver(refresh);
    function refresh() {
      access ||= document.querySelector(accessSelector);
      if (!access) return;
      let current = access.closest(guideSelector);
      if (!access.isConnected) {
        current = guide?.isConnected ? guide : (guide?.id && document.getElementById(guide.id));
        if (!current && parent?.isConnected) current = parent.querySelector(guideSelector);
        current ||= document.querySelector(guideSelector);
      }
      if (!current?.isConnected) return;
      if (!access.isConnected && access.lang === document.documentElement.lang) {
        const replacement = current.querySelector(accessSelector);
        if (replacement?.lang === access.lang) access = replacement;
        else current.append(access);
      }
      if (current === guide && current.parentElement === parent) return;
      guide = current;
      parent = current.parentElement;
      observer.disconnect();
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'], childList: true });
      observer.observe(guide, { childList: true, subtree: true });
      for (let node = parent; node && node !== document.documentElement; node = node.parentElement) {
        observer.observe(node, { childList: true });
      }
    }
    refresh();
    if (!guide && document.readyState === 'loading') {
      observer.observe(document.documentElement, { childList: true, subtree: true });
      document.addEventListener('DOMContentLoaded', () => { if (!guide) observer.disconnect(); }, { once: true });
    }
  }
  retainLocalizedGuideAccess();

  function ensureEntryLoader() {
    if (!/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?games\/[a-z0-9-]+(?:\/|\/index\.html)?$/i.test(location.pathname)
      || window.WeightPlayGameEntryLoader?.isActive
      || document.querySelector('script[src*="/game-entry-loader.js?wp-media=3814e44487f067d0"]')) return;
    // If the parser is still loading, wait only until a body exists. Deferring
    // to DOMContentLoaded lets a slow parser-blocking game script hide the
    // shared loader behind the legacy game panel.
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', ensureEntryLoader, {once:true});
      return;
    }
    const script = document.createElement('script');
    script.src = '/src/game-entry-loader.js?v=20261026-audience-back-v1&wp-media=c3f8fa80eccb734e';
    script.dataset.wpGameEntryLoaderBootstrap = 'true';
    // This bootstrap has no dependency on the game modules. Let it execute
    // independently of their ordered dynamic-script queue so a slow or failed
    // game engine cannot postpone the shared loading and recovery UI.
    script.async = true;
    document.head.append(script);
  }
  function bootstrapDeclaredEntryLoader() {
    const versions = [
      document.querySelector('meta[name="weightplay-interface-version"]')?.content,
      document.body?.dataset.wpInterfaceVersion,
      document.body?.dataset.wpInterfaceCandidate,
    ];
    if (versions.some((version) => Number.isFinite(Number(version)) && Number(version) >= 9)) ensureEntryLoader();
  }
  bootstrapDeclaredEntryLoader();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrapDeclaredEntryLoader, {once:true});
  const BLOCK_CUBE_URL = '/assets/weightplay-block-world-cube-v1.svg?v=20260930-publish-path-v2';
  function setItemCollectionStatus(itemRoot, { itemId, state, labels, placement = 'inline' } = {}) {
    const allowedStates = new Set(['collected', 'not-collected', 'unknown']);
    const allowedPlacements = new Set(['inline', 'top-left', 'top-right']);
    const normalizedItemId = String(itemId ?? '').trim();
    if (!itemRoot || typeof itemRoot.querySelector !== 'function' || !itemRoot.dataset) {
      throw new TypeError('setItemCollectionStatus requires an item root element.');
    }
    if (!normalizedItemId) throw new TypeError('setItemCollectionStatus requires a stable itemId.');
    if (!allowedStates.has(state)) throw new RangeError(`Unsupported item collection state: ${state}`);
    if (!allowedPlacements.has(placement)) throw new RangeError(`Unsupported item collection placement: ${placement}`);
    const status = itemRoot.querySelector('[data-wp-item-collection-status]');
    const icon = status?.querySelector('[data-wp-item-collection-icon]');
    const label = status?.querySelector('[data-wp-item-collection-label]');
    if (!status || !icon || !label || !status.dataset) {
      throw new Error(`Item "${normalizedItemId}" must reserve its shared collection-status slot before rendering.`);
    }
    const copy = labels?.[state];
    if (typeof copy !== 'string' || !copy.trim()) {
      throw new TypeError(`Item "${normalizedItemId}" requires a localized label for state "${state}".`);
    }

    itemRoot.dataset.wpItemId = normalizedItemId;
    itemRoot.dataset.wpItemCollectionState = state;
    itemRoot.dataset.wpItemCollectionPlacement = placement;
    status.dataset.wpItemCollectionState = state;
    status.dataset.wpItemCollectionPlacement = placement;
    icon.textContent = state === 'collected' ? '✓' : state === 'not-collected' ? '□' : '?';
    label.textContent = copy;
    return status;
  }
  function showGet(gameId, index) {
    const normalizedGameId = String(gameId ?? '').trim();
    const itemIndex = Number(index);
    if (!normalizedGameId || !Number.isSafeInteger(itemIndex) || itemIndex < 0) return null;
    const itemRoot = Array.from(document.querySelectorAll('[data-wp-get-game-id][data-wp-get-index]'))
      .find((item) => item.dataset.wpGetGameId === normalizedGameId && Number(item.dataset.wpGetIndex) === itemIndex);
    if (!itemRoot) return null;
    const allowedGetStates = ['collected', 'not-collected', 'unknown'];
    const state = allowedGetStates.includes(itemRoot.dataset.wpGetState) ? itemRoot.dataset.wpGetState : 'unknown';
    if (itemRoot.dataset.wpGetState !== state) itemRoot.dataset.wpGetState = state;

    // Render the lobby cube as a real image child. Keep one node per recycled
    // Item and never rewrite its URL during a swipe; Stage binders must update
    // only their data-content wrapper so this shared image remains attached.
    let icon = itemRoot.querySelector(':scope > img[data-wp-get-icon]');
    if (!icon) {
      icon = document.createElement('img');
      icon.dataset.wpGetIcon = '';
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      icon.draggable = false;
      icon.setAttribute('src', BLOCK_CUBE_URL);
      itemRoot.append(icon);
    } else if (icon.getAttribute('src') !== BLOCK_CUBE_URL) {
      icon.setAttribute('src', BLOCK_CUBE_URL);
    }
    if (icon.dataset.wpGetState !== state) icon.dataset.wpGetState = state;
    if (itemRoot.dataset.wpGetAnchorChecked !== 'true') {
      if (itemRoot.isConnected && window.getComputedStyle?.(itemRoot).position === 'static') {
        itemRoot.dataset.wpGetAnchor = 'true';
      }
      itemRoot.dataset.wpGetAnchorChecked = 'true';
    }
    return icon;
  }
  function showResultGet(gameId, obtained) {
    const normalizedGameId = String(gameId ?? '').trim();
    if (!normalizedGameId) return null;
    const resultSelectors = [
      '#result', '#resultScreen', '#resultPanel', '[data-wp-result-screen]',
      "[data-wp-battle-substate='result']", "[data-screen='result']", '.result-screen',
    ];
    let resultRoot = null;
    for (const selector of resultSelectors) {
      resultRoot = Array.from(document.querySelectorAll(selector)).find((candidate) => {
        for (let node = candidate; node && node !== document; node = node.parentElement) {
          if (node.hidden) return false;
          const style = window.getComputedStyle?.(node);
          if (style?.display === 'none' || style?.visibility === 'hidden') return false;
        }
        return true;
      }) || null;
      if (resultRoot) break;
    }
    if (!resultRoot) return null;
    const resultCard = resultRoot.querySelector('.result-card, [data-wp-result-card]') || resultRoot;
    const existingIcon = resultCard.querySelector(':scope > [data-wp-result-get-icon]');
    if (obtained !== true) {
      existingIcon?.remove();
      return null;
    }
    const icon = existingIcon || document.createElement('img');
    icon.dataset.wpResultGetIcon = '';
    if (icon.getAttribute('src') !== BLOCK_CUBE_URL) icon.setAttribute('src', BLOCK_CUBE_URL);
    icon.alt = '';
    icon.setAttribute('aria-hidden', 'true');
    icon.draggable = false;
    if (!icon.isConnected) resultCard.append(icon);
    for (const entry of window.__weightPlayCastleQueuedNotices?.get(normalizedGameId) || []) entry.dismissed = true;
    // A fallback reward may be waiting for the Castle runtime to load.
    const pending = window.__weightPlayCastlePendingNotices, notices = pending?.get(normalizedGameId);
    if (notices) {
      for (const ready of notices) window.removeEventListener('weightplay:castle-ready', ready);
      pending.delete(normalizedGameId);
    }
    if (resultCard.isConnected && window.getComputedStyle?.(resultCard).position === 'static') {
      resultCard.dataset.wpResultGetAnchor = 'true';
    }
    return icon;
  }
  window.ShowGet = showGet;
  window.ShowResultGet = showResultGet;
  if (window.WeightPlayScreenFrame?.version === 7) {
    const current = window.WeightPlayScreenFrame;
    if (typeof current.setItemCollectionStatus !== 'function') {
      window.WeightPlayScreenFrame = Object.freeze({ ...current, setItemCollectionStatus });
    }
    if (typeof window.WeightPlayScreenFrame.showGet !== 'function') {
      window.WeightPlayScreenFrame = Object.freeze({ ...window.WeightPlayScreenFrame, showGet });
    }
    if (typeof window.WeightPlayScreenFrame.showResultGet !== 'function') {
      window.WeightPlayScreenFrame = Object.freeze({ ...window.WeightPlayScreenFrame, showResultGet });
    }
    window.WeightPlayScreenFrame.autoMountDocument?.();
    return;
  }
  const frameScriptUrl = document.currentScript?.src || new URL('/src/game-screen-frame.js?wp-media=c3f8fa80eccb734e', location.origin).href;
  const sharedAssetBase = new URL('.', frameScriptUrl);

  // A single Result layout for authored, generated and multi-purpose dialogs.
  // Assign slots in place: moving or cloning native nodes would break delegated
  // input, focus, live reward updates and games that replace their action row.
  function installResultLayout() {
    const roots = '.wp-result-art[data-outcome], [data-wp-result-outcome]';
    const heading = '[data-result-title], #resultTitle, #result-title, #resultHeading, #logicResultTitle, #zooReportTitle, [data-wp-result-title]';
    const actions = '[data-wp-result-actions], [data-wp-illustrated-actions="result"], .result-actions, .resultActions, #resultActions, .logic-result-actions, .settlement-actions, .modal-actions, .main-actions, .actionbar, [class$="-actions"], [id$="Actions"], .actions';
    const control = 'button, a[href], [role="button"]';
    const artwork = 'img[src*="/game-results/"], .result-art:empty, .outcome-art, .result-icon:empty, .result-mascot, .result-mark:empty';
    const bindings = new WeakMap();

    // Map only unambiguous navigation trios. Never infer a destination from
    // translated button text or add a stage to a game that doesn't have one.
    function navigationSlot(button) {
      const name = button.dataset.resultAction || button.dataset.settlementAction
        || button.dataset.wpIcon || button.querySelector('[data-wp-button-art]')?.dataset.wpButtonArt || button.id;
      const key = name.toLowerCase().replaceAll('-', '').replace(/^result|(?:button|btn)$/g, '');
      if (['stages', 'stage', 'map', 'tostages', 'stagefromresult', 'menu'].includes(key)) return 'stages';
      if (['next', 'nextstage', 'nextmission', 'nextzone'].includes(key)) return 'next';
      if (['replay', 'retry', 'again'].includes(key)) return 'replay';
      return null;
    }

    function bind(root) {
      const old = bindings.get(root);
      const outcome = root.dataset.wpResultOutcome || root.dataset.outcome;
      if (!root.matches(roots) || !['win', 'loss', 'draw', 'report'].includes(outcome)) {
        old?.clear();
        return;
      }
      const title = root.querySelector(heading) || root.querySelector('h2, h1, h3, [role="heading"]');
      const groups = Array.from(root.querySelectorAll(actions)).filter(node => Array.from(node.children).some(child => child.matches(control)));
      const buttons = Array.from(root.querySelectorAll(control));
      const footer = groups.find(node => node.matches('#resultActions, .result-actions, [data-wp-result-actions]'))
        || groups.at(-1) || buttons.at(-1)?.parentElement;
      if (!title || !footer) { old?.clear(); return; }

      // The frame can be marked on either the backdrop or the card. Find the
      // smallest common panel, never a heading-only wrapper or a gameplay scene.
      let card = title.parentElement;
      while (card !== root && !card.contains(footer)) card = card.parentElement;
      const panel = card.closest('dialog, .result-card, [data-wp-frame-result-card], [data-wp-result-card]');
      if (panel && root.contains(panel)) card = panel;
      const items = Array.from(footer.children).filter(node => node.matches(control));
      const paths = new Set();
      for (const node of [title, footer]) {
        if (node === card) continue;
        for (let parent = node.parentElement; parent && parent !== card; parent = parent.parentElement) paths.add(parent);
      }
      const parts = new Map();
      parts.set(title, 'title');
      paths.forEach(node => parts.set(node, 'flow'));
      if (footer !== card) parts.set(footer, 'actions');
      const isAction = node => node.matches(control) && !node.matches('[data-wp-return], [data-wp-frame-return], #retrySave, #saveAgain');
      const row = items.filter(isAction);
      // Some legacy dialogs put the first decision outside their secondary group.
      if (footer.matches('.result-secondary')) {
        parts.set(footer, 'flow');
        row.unshift(...Array.from(card.children).filter(isAction));
      }
      row.forEach(node => parts.set(node, 'button'));
      for (const parent of [card, ...paths]) for (const node of parent.children) {
        if (parts.has(node) || node.matches('[data-wp-result-get-icon], script, style, template')) continue;
        if (node.matches(artwork) || node.matches('img[alt=""]:not([id]), canvas[aria-hidden="true"]')) parts.set(node, 'art');
        else if (node.matches('img, .result-character, .result-guide, .result-icon')) parts.set(node, 'extra');
        else parts.set(node, 'detail');
      }
      // A card may have a separate decorative portrait outside its content.
      for (const image of root.querySelectorAll('img[src*="/game-results/"]')) parts.set(image, 'art');
      if (card !== root) {
        for (const node of root.children) {
          if (node.matches('img[alt=""], .result-character, .result-guide, .result-mascot')) parts.set(node, 'art');
        }
      }

      const slots = Array.from(parts.values()).filter(part => ['detail', 'extra', 'title'].includes(part)).length;
      const visible = row.filter(node => !node.matches('[hidden], .is-hidden, .hidden'));
      const destinations = visible.map(navigationSlot);
      const standard = visible.length === 3 && destinations.every(Boolean) && new Set(destinations).size === 3;
      const write = (node, name, value) => {
        if (node.getAttribute(name) !== value) node.setAttribute(name, value);
      };
      const set = (node, name, value) => {
        if (node.style.getPropertyValue(name) !== String(value)) node.style.setProperty(name, value);
      };
      const release = node => {
        node.removeAttribute('data-wp-result-slot');
        node.removeAttribute('data-wp-result-destination');
      };
      if (old && old.card !== card) old.clear();
      else old?.parts.forEach((_, node) => {
        if (!parts.has(node)) release(node);
      });
      write(card, 'data-wp-result-layout', outcome);
      if (card !== root) write(root, 'data-wp-result-backdrop', '');
      parts.forEach((part, node) => write(node, 'data-wp-result-slot', part));
      row.forEach(node => {
        const destination = standard && destinations[visible.indexOf(node)];
        if (destination) write(node, 'data-wp-result-destination', destination);
        else node.removeAttribute('data-wp-result-destination');
      });
      set(card, '--wp-result-lines', slots);
      set(card, '--wp-result-columns', Math.max(1, Math.min(3, visible.length)));
      bindings.set(root, { card, parts, clear() {
        card.removeAttribute('data-wp-result-layout');
        root.removeAttribute('data-wp-result-backdrop');
        parts.forEach((_, node) => release(node));
        card.style.removeProperty('--wp-result-lines');
        card.style.removeProperty('--wp-result-columns');
        bindings.delete(root);
      } });
    }

    const watched = new WeakSet();
    function register(root) {
      if (!watched.has(root)) {
        watched.add(root);
        // Watch only the Result subtree for replaced controls or content. Live
        // Battle updates (HUD counters, board cells, effects) stay off this path.
        const local = new MutationObserver(records => {
          if (records.some(record => {
            if (record.type === 'attributes') return record.target === root || record.target.matches(control);
            return [...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1);
          })) bind(root);
        });
        local.observe(root, {subtree: true, childList: true, attributeFilter: ['class', 'hidden']});
      }
      bind(root);
    }
    const discover = () => document.querySelectorAll(roots).forEach(register);
    const changes = new MutationObserver(records => {
      const dirty = new Set(records.map(record => record.target));
      dirty.forEach(node => {
        if (bindings.has(node) || node.matches(roots)) register(node);
      });
    });
    changes.observe(document.documentElement, {
      subtree: true, attributeFilter: ['data-outcome', 'data-wp-result-outcome', 'data-wp-result-screen', 'open']
    });
    // Existing entry animation covers result templates inserted already settled.
    document.addEventListener('animationstart', event => {
      if (!event.animationName.startsWith("wp-result-card-")) return;
      const root = event.target.closest(roots);
      if (root && !bindings.has(root)) register(root);
    }, true);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', discover, {once: true});
    else discover();
  }
  installResultLayout();

  function ensureBattleCanvasRuntime() {
    if (document.body?.dataset.wpBattleLayout === "native"
        || document.querySelector("[data-wp-standard-battle-screen]")) return;
    if (!document.querySelector('link[href*="battle-canvas-standard.css?wp-media=6bd8d284694a2c35"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = new URL("battle-canvas-standard.css?wp-media=6bd8d284694a2c35", sharedAssetBase).href;
      link.dataset.wpBattleStandard = "true";
      document.head.append(link);
    }
    if (!document.querySelector('script[src*="battle-canvas-standard.js?wp-media=1c26d15110084f05"]')) {
      const script = document.createElement("script");
      script.src = `${new URL("battle-canvas-standard.js?wp-media=1c26d15110084f05", sharedAssetBase).href}?v=20261026-garden-i9-canvas-root-v1`;
      script.dataset.wpBattleStandard = "true";
      document.body.append(script);
    }
  }
  const mounts = new WeakMap();
  const slotMounts = new WeakMap();
  // Content groups carry game-owned nodes; shared slots retain layout ownership.
  function createGroup() {
    const element = document.createElement('div');
    element.dataset.wpFrameGroup = '';
    const changed = () => element.dispatchEvent(new Event('weightplay:group-change', {bubbles:true}));
    const api = {
      element,
      add(node) { element.append(node.element || node); changed(); return api; },
      remove(node) { const child = node.element || node; if (child.parentElement === element) child.remove(); changed(); return api; },
      clear() { element.replaceChildren(); changed(); return api; },
    };
    return Object.freeze(api);
  }
  function contentSlot(element, refresh) {
    const api = {
      element,
      add(node) { element.append(node.element || node); refresh(); return api; },
      remove(node) { const child = node.element || node; if (child.parentElement === element) child.remove(); refresh(); return api; },
      clear() { element.replaceChildren(); refresh(); return api; },
      refresh,
    };
    return Object.freeze(api);
  }
  const lobbyLogoUrl = new URL('../assets/weightplay-logo.png.webp?wp-media=f20dea6b0fa26c33', document.currentScript.src).href;
  const copy = {
    en: ['Settings', 'Language', 'Sound', 'On', 'Muted'], 'zh-Hant': ['設定', '語言', '聲音', '開啟', '靜音'],
    'zh-Hans': ['设置', '语言', '声音', '开启', '静音'], ja: ['設定', '言語', 'サウンド', 'オン', 'ミュート'],
    ko: ['설정', '언어', '소리', '켜짐', '음소거'], es: ['Configuración', 'Idioma', 'Sonido', 'Activado', 'Silencio'],
    'pt-BR': ['Configurações', 'Idioma', 'Som', 'Ligado', 'Mudo'], fr: ['Paramètres', 'Langue', 'Son', 'Activé', 'Muet'],
    de: ['Einstellungen', 'Sprache', 'Ton', 'An', 'Stumm'], it: ['Impostazioni', 'Lingua', 'Suono', 'Attivo', 'Muto'],
    ru: ['Настройки', 'Язык', 'Звук', 'Вкл.', 'Без звука'], hi: ['सेटिंग्स', 'भाषा', 'ध्वनि', 'चालू', 'म्यूट'],
    ar: ['الإعدادات', 'اللغة', 'الصوت', 'مفعّل', 'صامت'],
  };
  function currentSettingsLocale() {
    return window.WonderI18n?.actualLocale?.() || window.WonderI18n?.locale?.() || document.documentElement.lang;
  }
  const localeUnavailableCopy = {
    en: 'This language is not available for this game yet.',
    'zh-Hant': '這款遊戲尚未提供此語言。', 'zh-Hans': '这款游戏尚未提供此语言。',
    ja: 'このゲームでは、この言語はまだ利用できません。', ko: '이 게임은 아직 이 언어를 지원하지 않습니다.',
    es: 'Este idioma aún no está disponible para este juego.', 'pt-BR': 'Este idioma ainda não está disponível neste jogo.',
    fr: 'Cette langue n’est pas encore disponible pour ce jeu.', de: 'Diese Sprache ist für dieses Spiel noch nicht verfügbar.',
    it: 'Questa lingua non è ancora disponibile per questo gioco.', ru: 'Этот язык пока недоступен для этой игры.',
    hi: 'इस गेम के लिए यह भाषा अभी उपलब्ध नहीं है।', ar: 'هذه اللغة غير متاحة لهذه اللعبة بعد.',
  };
  const pendingSettingsLocales = new WeakMap();
  function cancelSettingsLocale(select) {
    const pending = pendingSettingsLocales.get(select);
    if (!pending) return;
    pendingSettingsLocales.delete(select);
    pending.controller.abort();
    select.disabled = false;
    select.value = currentSettingsLocale();
  }
  function previewOnlyLocaleRouteInput(pathname, search) {
    const preview = new URLSearchParams(String(search || '')).get('preview') === '1' ? '?preview=1' : '';
    return `${pathname}${preview}`;
  }
  function localPracticeLocaleParams() {
    if (location.protocol !== 'http:' || !['localhost','127.0.0.1','[::1]'].includes(location.hostname)) return null;
    const source = new URLSearchParams(location.search);
    if (source.getAll('practice').length !== 1 || source.get('practice') !== '1') return null;
    const params = new URLSearchParams({practice:'1'});
    for (const [key, pattern] of [['practiceStage', /^\d{1,6}$/], ['practiceLoadout', /^[a-z][a-z0-9-]{0,30}$/]]) {
      const values = source.getAll(key);
      if (values.length > 1 || (values.length === 1 && !pattern.test(values[0]))) throw new Error('INVALID_LOCAL_PRACTICE_ROUTE');
      if (values.length) params.set(key, values[0]);
    }
    return params;
  }
  async function changeSettingsLocale(select, refresh, isActive) {
    const requested = select.value;
    cancelSettingsLocale(select);
    select.setCustomValidity('');
    const i18n = window.WonderI18n, current = currentSettingsLocale();
    if (!i18n?.setLocale || requested === current) return;
    const pending = {controller:new AbortController(), requested}, entry = location.href;
    pendingSettingsLocales.set(select, pending);
    select.value = requested;
    const isCurrent = () => pendingSettingsLocales.get(select) === pending && select.isConnected
      && isActive() && location.href === entry && currentSettingsLocale() === current;
    const routeInput = previewOnlyLocaleRouteInput(location.pathname, location.search);
    const path = i18n.localizedPath?.(requested, routeInput);
    const timeout = setTimeout(() => pending.controller.abort(), 5000);
    select.disabled = true;
    try {
      if (path && /^https?:$/.test(location.protocol) && window.WONDER_SITE?.localization?.useLocaleRoutes !== false) {
        // Incomplete prototypes may have no localized game page. Never turn
        // their shared Settings control into a link to a missing route.
        const target = new URL(path, location.href);
        const gameId = value => value.match(/\/games\/([^/]+)/)?.[1];
        if (target.origin !== location.origin || gameId(target.pathname) !== gameId(location.pathname)) {
          throw new Error('LOCALE_ROUTE_OUT_OF_SCOPE');
        }
        const practice = localPracticeLocaleParams();
        if (practice) {
          const authorization = await fetch('/__weightplay/practice/session', {cache:'no-store', credentials:'same-origin', signal:pending.controller.signal});
          if (!authorization.ok || (await authorization.json()).authorized !== true) throw new Error('LOCAL_PRACTICE_UNAUTHORIZED');
          for (const [key, value] of practice) target.searchParams.set(key, value);
        }
        const response = await fetch(target, {method:'HEAD', redirect:'error', signal:pending.controller.signal});
        if (!response.ok) throw new Error('LOCALE_ROUTE_UNAVAILABLE');
        if (isCurrent()) {
          i18n.setLocale(requested, {navigate:false, dispatch:false});
          window.location.assign(target.href);
        }
      } else if (isCurrent()) {
        i18n.setLocale(requested, {navigate:false});
      }
    } catch {
      if (isCurrent()) {
        select.value = current;
        select.setCustomValidity(localeUnavailableCopy[current] || localeUnavailableCopy.en);
        select.disabled = false;
        select.reportValidity();
      }
    } finally {
      clearTimeout(timeout);
      if (pendingSettingsLocales.get(select) === pending) {
        pendingSettingsLocales.delete(select);
        select.disabled = false;
        refresh();
      }
    }
  }
  let settingsI18nPending = false;
  function ensureSettingsI18n() {
    if (window.WonderI18n || settingsI18nPending) return;
    if (document.readyState === 'loading') {
      settingsI18nPending = true;
      document.addEventListener('DOMContentLoaded', () => {
        settingsI18nPending = false;
        ensureSettingsI18n();
      }, {once:true});
      return;
    }
    // Older game routes may omit i18n altogether. Wait until parsing finishes
    // before checking, so a later ordinary script tag is never loaded twice.
    if ([...document.scripts].some(script => /\/i18n\.js(?:[?#]|$)/.test(script.src))) return;
    const script = document.createElement('script');
    script.src = new URL('i18n.js?wp-media=7643626692cfe833', frameScriptUrl).href;
    script.dataset.wpSharedSettingsI18n = 'true';
    document.head.append(script);
  }
  // Some localized templates keep a single static option for reading the
  // page language. It cannot handle a switch, even to that one option.
  function hasLocaleChoices(source) {
    return source?.options.length > 1;
  }
  function syncSettingsLocales(select, source) {
    if (!hasLocaleChoices(source)) source = null;
    if (!source) ensureSettingsI18n();
    const i18n = window.WonderI18n;
    const options = i18n?.supportedLocales?.map(locale => [locale, i18n.localeLabels?.[locale] || locale])
      || Array.from(source?.options || [], option => [option.value, option.textContent]);
    // Refresh can run after the locale runtime loads, or after scene placement.
    // Keep the same nodes when nothing changed so focus/selection stay intact.
    if (options.length && (select.options.length !== options.length || options.some(([value, label], index) =>
      select.options[index]?.value !== value || select.options[index]?.textContent !== label))) {
      select.replaceChildren(...options.map(([value, label]) => new Option(label, value)));
    }
    select.value = pendingSettingsLocales.get(select)?.requested || currentSettingsLocale() || source?.value || '';
    select.disabled = pendingSettingsLocales.has(select) || (!source && typeof i18n?.setLocale !== 'function');
  }
  // Observe the game's actual selection so pointer, keyboard and scripted
  // changes follow the same path. The marker never receives player input.
  function bindStageTabMotion(nav, signal) {
    const selector = '[aria-selected="true"],[data-wp-frame-action="tab"]:is([aria-pressed="true"],[aria-current="page"]),.wp-play-icon-tab[aria-pressed="true"]';
    let selected, panelMotion;
    const geometry = new ResizeObserver(update);
    function update() {
      const next = nav.querySelector(selector);
      if (next !== selected) {
        if (selected) geometry.unobserve(selected);
        if (next) geometry.observe(next);
      }
      const navRect = nav.getBoundingClientRect();
      const rect = next?.getBoundingClientRect();
      if (!rect?.width || !navRect.width) {
        nav.removeAttribute('data-wp-tab-marker');
        selected = next;
        return;
      }
      const ratio = nav.offsetWidth / navRect.width;
      const x = (rect.left + rect.width / 2 - navRect.left) * ratio;
      if (selected && selected !== next && nav.hasAttribute('data-wp-tab-marker')) {
        panelMotion?.cancel();
        const panel = document.getElementById(next.getAttribute('aria-controls'));
        if (panel && nav.closest('[data-wp-frame-scene]').contains(panel) && panel.getClientRects().length) {
          const previousX = parseFloat(nav.style.getPropertyValue('--wp-tab-x'));
          const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
          const frames = reduced ? [{opacity:.85},{opacity:1}] :
            [{opacity:.65,translate:(Math.sign(x - previousX) * 6)+'px 0'},{opacity:1,translate:'0 0'}];
          panelMotion = panel.animate?.(frames, {id:'wp-stage-tab-enter', duration:reduced ? 80 : 150,easing:'ease-out'});
        }
      }
      nav.style.setProperty('--wp-tab-x', x+'px');
      nav.style.setProperty('--wp-tab-width', (rect.width * ratio * .90)+'px');
      nav.setAttribute('data-wp-tab-marker','');
      selected = next;
    }
    const changes = new MutationObserver(update);
    changes.observe(nav,{subtree:true, childList:true, attributes:true, attributeFilter:['aria-selected','aria-pressed','aria-current','hidden']});
    geometry.observe(nav);
    signal.addEventListener('abort', () => {
      geometry.disconnect();
      changes.disconnect();
      panelMotion?.cancel();
      nav.removeAttribute('data-wp-tab-marker');
    }, {once:true});
  }

  function createSettings({localeSelect, showLanguage = true, id = 'lobby', onOpen = () => {}}) {
    const abort = new AbortController();
    const notifyInteraction = () => {
      try { window.dispatchEvent(new Event('weightplay:interaction-state')); } catch { /* Optional measurement. */ }
    };
    const listen = (node, event, fn) => node.addEventListener(event, fn, {signal:abort.signal});
    const utility = document.createElement('div'); utility.className = 'wp-frame-utility'; utility.dataset.wpPreferences = '';
    utility.innerHTML = '<button type="button" class="wp-frame-settings wp-shell-settings-button" data-wp-settings aria-expanded="false"><span class="wp-frame-settings-icon" aria-hidden="true"></span></button><div class="wp-frame-popover wp-shell-settings-popover" role="dialog" hidden><label><span></span><select></select></label><div class="wp-shell-combined-sound-row"><span></span><button type="button" role="switch" class="wp-frame-sound"><span class="wp-frame-sound-icon" aria-hidden="true"></span><span class="wp-frame-sound-state"></span></button></div></div>';
    const button=utility.querySelector('button'), panel=utility.querySelector('.wp-frame-popover'), select=utility.querySelector('select');
    const languageText=panel.querySelector('label > span'), soundText=panel.querySelector('div > span'), sound=panel.querySelector('.wp-frame-sound'), soundState=sound.querySelector('.wp-frame-sound-state');
    let restoreLocaleSource = null;
    panel.id=`wp-frame-${id}-settings`;button.setAttribute('aria-controls',panel.id);
    // The canonical locale normalizer identifies the shared select by stable ID.
    select.id=`wp-frame-${id}-locale`;
    utility.setAttribute('data-runtime-localize','off');
    syncSettingsLocales(select, localeSelect);
    if (localeSelect) {
      const localeOwner = localeSelect.closest('label,.language-picker,.locale-picker,.locale-control,.locale,.lang-switch') || localeSelect;
      if (!localeOwner.closest('[data-wp-frame-locale-source]') && localeOwner.parentNode) {
        const sourceParent = localeOwner.parentNode;
        const sourceNext = localeOwner.nextSibling;
        const sourceSlot = document.createElement('div');
        sourceSlot.hidden = true;
        sourceSlot.dataset.wpFrameLocaleSource = '';
        sourceSlot.setAttribute('aria-hidden', 'true');
        sourceSlot.append(localeOwner);
        utility.append(sourceSlot);
        restoreLocaleSource = () => {
          if (sourceParent.isConnected) {
            sourceParent.insertBefore(localeOwner, sourceNext?.parentNode === sourceParent ? sourceNext : null);
          }
        };
      }
    }
    panel.querySelector('label').hidden=!showLanguage;
    const close=(focus=false)=>{const wasOpen=!panel.hidden;cancelSettingsLocale(select);panel.inert=true;panel.hidden=true;button.setAttribute('aria-expanded','false');if(wasOpen)notifyInteraction();if(focus)button.focus({preventScroll:true});};
    const refresh=()=>{
      const locale=currentSettingsLocale();
      const labels=copy[locale]||copy.en;
      button.setAttribute('aria-label',labels[0]);panel.setAttribute('aria-label',labels[0]);
      languageText.textContent=labels[1];select.setAttribute('aria-label',labels[1]);syncSettingsLocales(select,localeSelect);
      const muted=Boolean(window.WeightPlayAudio?.isMuted?.());
      soundText.textContent=labels[2];soundState.textContent=muted?labels[4]:labels[3];sound.setAttribute('aria-label',`${labels[2]}：${muted?labels[4]:labels[3]}`);sound.setAttribute('aria-checked',String(!muted));
      sound.disabled=!window.WeightPlayAudio?.setMuted;
    };
    listen(button,'click',()=>{refresh();const open=panel.hidden;if(open)onOpen();else cancelSettingsLocale(select);panel.inert=!open;panel.hidden=!open;button.setAttribute('aria-expanded',String(open));notifyInteraction();});
    listen(select,'change',()=>{
      // Routed games must load the selected locale's complete page, including
      // static guide copy outside the legacy game's runtime translator.
      const useLocaleRoute = /^https?:$/.test(location.protocol)
        && window.WonderI18n?.localizedPath && window.WONDER_SITE?.localization?.useLocaleRoutes !== false;
      if (useLocaleRoute || !hasLocaleChoices(localeSelect) || !Array.from(localeSelect.options).some(option => option.value === select.value)) {
        void changeSettingsLocale(select,refresh,()=>showLanguage&&!panel.hidden&&Boolean(utility.getClientRects().length));
        return;
      }
      // Keep the shared locale and legacy game state in sync for in-place
      // changes. The native change event still updates game-owned copy.
      const requested=select.value;
      if (window.WonderI18n?.supportedLocales?.includes(requested)) {
        window.WonderI18n.setLocale(requested,{navigate:false});
      }
      localeSelect.value=requested;
      localeSelect.dispatchEvent(new Event('change',{bubbles:true}));
      refresh();
    });
    listen(sound,'click',()=>{window.WeightPlayAudio?.setMuted?.(!window.WeightPlayAudio?.isMuted?.());refresh();});
    // Inside interactions belong to this component, not legacy game dismissal handlers.
    for(const event of ['pointerdown','click'])listen(panel,event,e=>e.stopPropagation());
    listen(document,'pointerdown',e=>{if(!utility.contains(e.target))close();});
    listen(document,'keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();close(true);}});
    listen(window,'wonder:locale-change',refresh);listen(window,'wonder:i18n-ready',refresh);listen(window,'weightplay:audio-volume-change',refresh);
    refresh();
    return {utility,button,panel,select,sound,close,refresh,destroy(){const wasOpen=!panel.hidden;cancelSettingsLocale(select);abort.abort();restoreLocaleSource?.();utility.remove();if(wasOpen)notifyInteraction();}};
  }
  // A failed CSS mask is transparent and emits no error on its host.
  // Probe the skin's resolved URL, keeping the real button and its handlers.
  function watchHeaderArt(button, signal) {
    const icon = button?.querySelector('.wp-frame-back-icon,.wp-frame-settings-icon');
    if (!icon) return;
    const logo = button.querySelector('.wp-frame-lobby-logo');
    const art = [...button.childNodes];
    const contrast = matchMedia('(forced-colors: active)');
    const label = document.createElement('span');
    label.setAttribute('aria-hidden','true');
    label.style.cssText = 'font:700 11px/1.05 system-ui;display:block!important;min-width:36px!important;width:36px!important;max-width:36px!important;flex:none!important;white-space:normal;overflow-wrap:anywhere;text-align:center;pointer-events:none';
    let failed = false;
    const update = () => {
      if (failed || contrast.matches) {
        const name = button.getAttribute('aria-label');
        label.textContent = logo ? '← W' : name && name.length <= 13 ? name : icon.classList.contains('wp-frame-settings-icon') ? '⚙︎' : '←';
        if (label.parentNode !== button) button.replaceChildren(label);
      } else if (label.parentNode === button) button.replaceChildren(...art);
    };
    const fail = () => { failed = true; update(); };
    const mask = getComputedStyle(icon).maskImage;
    if ((!mask || mask === 'none') && document.readyState !== 'complete') {
      window.addEventListener('load', () => watchHeaderArt(button, signal), {once:true, signal});
      return;
    }
    const url = /^url\(["']?(.+?)["']?\)$/.exec(mask);
    if (url) {
      const probe = new Image();
      probe.addEventListener('error', fail, {signal});
      probe.src = url[1];
    } else if (!mask || mask === 'none') failed = true;
    if (logo) {
      logo.addEventListener('error', fail, {signal});
      if (logo.complete && !logo.naturalWidth) failed = true;
    }
    const observer = new MutationObserver(update);
    observer.observe(button, {attributes:true,attributeFilter:['aria-label']});
    contrast.addEventListener('change', update, {signal});
    signal.addEventListener('abort', () => {
      observer.disconnect();
      if (label.parentNode === button) button.replaceChildren(...art);
    }, {once:true});
    update();
  }
  function mount({ root, scenes, localeSelect, playUI = false }) {
    if (mounts.has(root)) return mounts.get(root);
    if (!root || !scenes.main || !scenes.battle) throw new Error('FRAME_SCENES_REQUIRED');
    if (playUI) ensureBattleCanvasRuntime();
    const abort = new AbortController();
    const logicalBattleActionRoot = playUI && scenes.battle.root.matches?.('[data-wp-logical-battle-canvas]')
      ? scenes.battle.root : null;
    const priorLogicalBattleActionMode = logicalBattleActionRoot?.getAttribute('data-wp-frame-logical-actions') ?? null;
    if (logicalBattleActionRoot) logicalBattleActionRoot.setAttribute('data-wp-frame-logical-actions', 'battle');
    // Explicit frame consumers are Interface 7 routes even when their HTML
    // predates the bootstrap script. Set the shared marker at mount time so
    // guide and frame contract styles apply consistently.
    document.documentElement.dataset.wpSharedInterface = '7';
    const listen = (node, event, fn) => node.addEventListener(event, fn, { signal: abort.signal });
    const entries = {};
    let active = null, activeCovered = false;
    root.dataset.wpFrame = '2';
    if (playUI) { root.dataset.wpPlayUi = '1'; ensureEntryLoader(); }
    const topSlots = {}, bottomSlots = {};
    for (const [name, scene] of Object.entries(scenes)) {
      const header = scene.header;
      const back = header.querySelector(`[data-wp-return="${name}"]`);
      if (!back || !scene.content || !scene.root.contains(scene.content)) throw new Error(`FRAME_SLOTS_REQUIRED:${name}`);
      header.className = 'wp-frame-header';
      header.dataset.wpFrameHeader = name;
      back.className = 'wp-frame-return';
      // Keep the permanent control and its navigation listener. Artwork is
      // created once; the shared skin owns the actual replaceable image.
      let arrow = back.querySelector('span');
      if (!arrow) { back.textContent = ''; arrow = document.createElement('span'); back.append(arrow); }
      arrow.className = 'wp-frame-back-icon'; arrow.setAttribute('aria-hidden','true');
      // Keep a literal arrow in the permanent span for semantic and validator
      // compatibility; the shared mask remains the visible artwork.
      arrow.textContent = '←';
      back.querySelectorAll('img').forEach(image => image.remove());
      if (name === 'main') {
        const logo = document.createElement('img');
        logo.className = 'wp-frame-lobby-logo';
        logo.src = lobbyLogoUrl; logo.alt = ''; logo.setAttribute('aria-hidden', 'true');
        back.append(logo);
      }
      scene.root.dataset.wpFrameScene = name;
      scene.content.dataset.wpFrameContent = name;
      if (name !== 'main') {
        // Legacy Canvas CSS has ID-specific !important layout. Values remain
        // owned by shared CSS tokens, never a per-game frame override.
        scene.root.style.setProperty('grid-template-rows', 'var(--wp-frame-rows)', 'important');
        scene.root.style.setProperty('grid-template-columns', 'minmax(0,1fr)', 'important');
      }
      const title = header.querySelector('[data-wp-frame-title]');
      if (!title) throw new Error(`FRAME_TITLE_REQUIRED:${name}`);
      title.hidden = name !== 'main';
      if (scene.headerInfo || (playUI && name !== 'main')) {
        scene.headerInfo ||= document.createElement('div');
        if (playUI && !scene.headerInfo.isConnected) scene.content.append(scene.headerInfo);
        if (!['stage','battle'].includes(name) || !scene.content.contains(scene.headerInfo)) throw new Error('FRAME_BATTLE_INFO_SLOT_REQUIRED');
        if (!playUI && (!scene.headerInfo.children.length || scene.headerInfo.children.length>4)) throw new Error('FRAME_BATTLE_INFO_REQUIRES_ONE_TO_FOUR_STATS');
        title.hidden = true;
        scene.headerInfo.setAttribute('data-wp-frame-info','');
        scene.headerInfo.style.setProperty('--wp-frame-stat-count',scene.headerInfo.children.length);
        scene.headerInfo.querySelectorAll(':scope > *').forEach(node => node.setAttribute('data-wp-frame-stat',''));
        header.append(scene.headerInfo);
        if (playUI) {
          const refreshInfo = () => {
            const stats = [...scene.headerInfo.children].flatMap(node => node.hasAttribute('data-wp-frame-group') ? [...node.children] : [node]);
            scene.headerInfo.hidden = !stats.length;
            scene.headerInfo.style.setProperty('--wp-frame-stat-count', Math.max(1, stats.length));
            stats.forEach(node => {
              node.setAttribute('data-wp-frame-stat','');
              if (node.childElementCount) node.removeAttribute('data-wp-frame-stat-text');
              else node.setAttribute('data-wp-frame-stat-text','');
            });
          };
          listen(scene.headerInfo, 'weightplay:group-change', refreshInfo);
          topSlots[name] = contentSlot(scene.headerInfo, refreshInfo);
          refreshInfo();
        }
      }
      const settings=createSettings({localeSelect,showLanguage:name==='main',id:name,onOpen:()=>Object.values(entries).forEach(entry=>entry.close())});
      header.append(settings.utility);
      watchHeaderArt(back, abort.signal);
      watchHeaderArt(settings.button, abort.signal);
      entries[name] = { ...scene, ...settings };
      if (playUI && name === 'stage') {
        const nav = scene.nav || scene.root.querySelector('[data-wp-frame-nav]')
          || scene.root.querySelector('nav[data-wp-frame-stage-nav]:has(.wp-play-icon-tab)')
          || document.createElement('nav');
        nav.dataset.wpFrameNav = '';
        nav.dataset.wpPlayActions = '';
        scene.root.append(nav);
        const refreshButtons = () => {
          nav.querySelectorAll('button,a').forEach(button => { button.dataset.wpFrameAction ||= 'secondary'; });
          nav.hidden = !nav.querySelector('button,a');
          nav.toggleAttribute('data-wp-tab-rail', nav.children.length > 0 &&
            [...nav.children].every(child => child.hasAttribute('data-wp-registered-tab')));
          scene.root.dataset.wpPlayActionsEmpty = String(nav.hidden);
          window.dispatchEvent(new Event('weightplay:play-actions-change'));
        };
        listen(nav,'weightplay:group-change',refreshButtons);
        bindStageTabMotion(nav, abort.signal);
        const slot = contentSlot(nav, refreshButtons);
        bottomSlots[name] = Object.freeze({
          ...slot,
          registerTab(button, {icon, label, panel}) {
            window.WeightPlayPlayUI.illustrateTab(button, icon, label);
            button.dataset.wpFrameAction = 'tab';
            button.setAttribute('data-wp-registered-tab', '');
            if (panel) button.setAttribute('aria-controls', panel.id || panel);
            if (button.parentElement !== nav) nav.append(button);
            refreshButtons();
            return button;
          },
        });
        refreshButtons();
      }
    }
    const adoptLegacySoundControls = () => {
      document.querySelectorAll("button[data-sound-toggle]:not([data-wp-battle-utility])").forEach((toggle) => {
        toggle.classList.add("wp-shell-legacy-control");
        toggle.hidden = true;
        toggle.setAttribute("aria-hidden", "true");
        toggle.tabIndex = -1;
      });
    };
    const soundControlObserver = new MutationObserver((records) => {
      const hasSoundControl = records.some((record) => [...record.addedNodes].some((node) =>
        node.nodeType === Node.ELEMENT_NODE
        && (node.matches?.("button[data-sound-toggle]") || node.querySelector?.("button[data-sound-toggle]"))));
      if (hasSoundControl) adoptLegacySoundControls();
    });
    adoptLegacySoundControls();
    soundControlObserver.observe(document.body, { childList: true, subtree: true });
    let playLayoutFrame = 0;
    const playLayoutProperties = [
      '--wp-frame-control-size', '--wp-frame-control-size-physical', '--wp-frame-physical-control-size',
      '--wp-frame-lobby-return-width', '--wp-frame-header-height', '--wp-play-unit', '--wp-play-control',
      '--wp-frame-header-inset', '--wp-frame-header-gap', '--wp-frame-popover-scale', '--wp-frame-popover-top', '--wp-play-footer', '--wp-frame-rows',
      '--wp-play-card-scale', '--wp-play-card-width', '--wp-play-card-height', '--wp-play-gap', '--wp-play-briefing-height',
    ];
    function clearPlayLayout(name) {
      const entry=entries[name];
      if(!entry)return;
      for(const node of [entry.root,entry.header])for(const property of playLayoutProperties)node.style.removeProperty(property);
      entry.root.style.removeProperty('grid-template-rows');
      entry.root.style.removeProperty('grid-template-columns');
    }
    function syncPlayLayout() {
      playLayoutFrame = 0;
      // Keep the standard 44px controls outside edge-guard's 20px touch gutter.
      // This is an inline inset in physical pixels, not a game-specific size.
      const headerInset = window.matchMedia('(any-pointer: coarse)').matches ? 22 : 12;
      for (const name of ['stage','battle']) {
        const entry=entries[name];
        if (active!==name || !entry?.root.getClientRects().length || !entry.root.offsetWidth) {
          if(active!==name)clearPlayLayout(name);
          continue;
        }
        const sharedStageInverse=Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--wp-stage-canvas-inverse-scale'));
        const inverse=name==='stage'&&entry.root.hasAttribute('data-wp-logical-stage-canvas')&&Number.isFinite(sharedStageInverse)&&sharedStageInverse>0
          ? sharedStageInverse
          : entry.root.offsetWidth/entry.root.getBoundingClientRect().width;
        entry.root.style.setProperty('grid-template-columns','minmax(0,1fr)','important');
        entry.root.style.setProperty('grid-template-rows','var(--wp-frame-rows)','important');
        entry.root.style.setProperty('--wp-frame-popover-scale',String(inverse));
        entry.root.style.setProperty('--wp-frame-popover-top',`${56*inverse}px`);
        for (const node of [entry.root,entry.header]) {
          // Leave a small rounding margin so transformed Canvas headers still
          // expose a physical 44px minimum hit target at fractional scales.
          const requestedBattleControlSize=Number.parseFloat(entries.battle.root.dataset.wpFrameBattleControlSize||'');
          const physicalControlSize=name==='battle'&&logicalBattleActionRoot&&Number.isFinite(requestedBattleControlSize)&&requestedBattleControlSize>0
            ? Math.max(requestedBattleControlSize,requestedBattleControlSize*inverse) : 44.25*inverse;
          for (const key of ['--wp-frame-control-size','--wp-frame-control-size-physical','--wp-frame-physical-control-size','--wp-frame-lobby-return-width'])node.style.setProperty(key,`${physicalControlSize}px`,'important');
          node.style.setProperty('--wp-frame-header-height',`${56*inverse}px`,'important');
          node.style.setProperty('--wp-play-unit',`${inverse}px`);
          node.style.setProperty('--wp-play-control',`${48*inverse}px`);
          node.style.setProperty('--wp-frame-header-inset',`${headerInset*inverse}px`);
          node.style.setProperty('--wp-frame-header-gap',`${8*inverse}px`);
        }
        // The Stage action lane is a fixed part of the shared composition.
        // Keep its 56px track reserved even when a game has no Stage buttons,
        // so optional actions cannot change card scale or swipe geometry.
        const footer=name==='stage' ? 56*inverse : 0;
        entry.root.style.setProperty('--wp-play-footer',`${footer}px`);
        entry.root.style.setProperty('--wp-frame-rows',`${56*inverse}px minmax(0,1fr)${name==='stage' ? ` ${footer}px` : ''}`,'important');
      }
    }
    const schedulePlayLayout=()=>{if(playUI&&!playLayoutFrame)playLayoutFrame=requestAnimationFrame(syncPlayLayout);};
    if (logicalBattleActionRoot) listen(logicalBattleActionRoot, 'transitionend', event => {
      if (active !== 'battle' || event.target !== logicalBattleActionRoot || event.propertyName !== 'opacity') return;
      // Battle Canvas activation can begin at opacity 0. Its first synchronous
      // fit then correctly ignores the not-yet-visible root; settle the shared
      // canvas and its physical header track when the scene transition ends.
      window.WeightPlayBattleCanvas?.sync?.();
      syncPlayLayout();
    });
    const playResize=playUI ? new ResizeObserver(schedulePlayLayout) : null;
    if(playUI){
      for(const name of ['stage','battle'])if(entries[name])playResize.observe(entries[name].root);
      for(const event of ['resize','weightplay:stage-sync','weightplay:battle-sync','weightplay:play-actions-change'])listen(window,event,schedulePlayLayout);
    }
    function refresh() {
      for (const entry of Object.values(entries)) {
        if (entry.titleFromMain) entry.header.querySelector('[data-wp-frame-title]').textContent = scenes.main.header.querySelector('[data-wp-frame-title]').textContent;
        entry.refresh();
      }
    }
    // Defer until the game's synchronous scene visibility changes finish.
    // This publishes scene identity only, never a game_start or pause decision.
    let analyticsNoticeQueued = false;
    const notifyAnalytics = () => {
      if (analyticsNoticeQueued || abort.signal.aborted) return;
      analyticsNoticeQueued = true;
      queueMicrotask(() => {
        analyticsNoticeQueued = false;
        if (abort.signal.aborted || !active) return;
        try {
          const node = entries[active].root;
          const shown = node.isConnected && !node.hidden && node.getClientRects().length > 0
            && getComputedStyle(node).visibility !== 'hidden';
          window.dispatchEvent(new CustomEvent('weightplay:screen-change', {
            detail: { screen: shown ? active : null, node, owner: root },
          }));
        } catch { /* Measurement must not affect the frame. */ }
      });
    };
    listen(window, 'weightplay:analytics-ready', notifyAnalytics);
    const close = () => Object.values(entries).forEach(entry => entry.close());
    const syncRootLifecycle = (name) => {
      const main = name === 'main';
      const play = name === 'stage' || name === 'battle';
      document.body.classList.toggle('wp-frame-main-active', main);
      document.body.classList.toggle('wp-frame-stage-active', name === 'stage');
      document.body.classList.toggle('wp-frame-battle-active', name === 'battle');
      document.documentElement.classList.toggle('wp-frame-main-flow', main);
      document.documentElement.classList.toggle('wp-frame-active-play', play);
      if (play) {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    };
    const releaseRootLifecycle = () => {
      document.body.classList.remove('wp-frame-main-active','wp-frame-stage-active','wp-frame-battle-active');
      document.documentElement.classList.remove('wp-frame-main-flow','wp-frame-active-play');
    };
    // Some older game styles leave a full-viewport Main child under the
    // pointer. Chromium can then consume a wheel gesture without moving the
    // document even though html/body are scrollable. The current frame owns a
    // single Main fallback so every adopted route keeps desktop-wheel access.
    listen(window, 'wheel', (event) => {
      if (active !== 'main' || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (event.target?.closest?.('.wp-frame-popover,select,textarea,[data-wp-scroll-owner]')) return;
      const startY = window.scrollY;
      const deltaY = event.deltaY;
      window.requestAnimationFrame(() => {
        if (active !== 'main' || Math.abs(window.scrollY - startY) > 2) return;
        window.scrollBy({ top: deltaY, left: 0, behavior: 'auto' });
      });
    });
    listen(window, 'wonder:locale-change', () => queueMicrotask(refresh));
    listen(window, 'weightplay:audio-volume-change', refresh);
    const api = Object.freeze({
      stageTopUI: topSlots.stage,
      battleTopUI: topSlots.battle,
      commonDownButton: bottomSlots.stage,
      activate(name, { covered = false } = {}) {
        if (!entries[name]) throw new Error(`FRAME_UNKNOWN_SCENE:${name}`);
        const previous=active;
        if(active!==name||activeCovered!==covered)close();
        if(playUI&&previous&&previous!==name&&['stage','battle'].includes(previous))clearPlayLayout(previous);
        active = name; activeCovered=covered; root.dataset.wpFrameActive = name;
        syncRootLifecycle(name);
        for (const [key, entry] of Object.entries(entries)) {
          const enabled = key === name;
          entry.header.hidden = !enabled || covered;
          entry.header.inert = !enabled || covered;
          entry.root.inert = !enabled;
          entry.root.setAttribute('aria-hidden', String(!enabled));
        }
        refresh();
        if(playUI&&['stage','battle'].includes(name)) {
          if(playLayoutFrame)cancelAnimationFrame(playLayoutFrame);
          playLayoutFrame=0;
          if(name==='battle'&&logicalBattleActionRoot)window.WeightPlayBattleCanvas?.sync?.();
          // Install the scene's physical control/canvas geometry before the
          // transition returns to its caller and before the next paint. Resize
          // observers continue to schedule later viewport changes.
          syncPlayLayout();
        }
        schedulePlayLayout();
        notifyAnalytics();
      },
      close,
      refresh,
      get active() { return active; },
      destroy() {
        playResize?.disconnect();soundControlObserver.disconnect();cancelAnimationFrame(playLayoutFrame);
        try { window.dispatchEvent(new CustomEvent('weightplay:screen-change', {detail:{owner:root,release:true}})); } catch { /* Optional analytics. */ }
        releaseRootLifecycle(); close(); abort.abort(); Object.values(entries).forEach(entry => entry.destroy());
        if (logicalBattleActionRoot) {
          if (priorLogicalBattleActionMode === null) logicalBattleActionRoot.removeAttribute('data-wp-frame-logical-actions');
          else logicalBattleActionRoot.setAttribute('data-wp-frame-logical-actions', priorLogicalBattleActionMode);
        }
        mounts.delete(root);
        delete root.dataset.wpFrameMounted;
      },
    });
    mounts.set(root, api); root.dataset.wpFrameMounted = 'true'; refresh(); return api;
  }
  // One-time DOM binding for existing declared slots. This is not a second
  // renderer/skin: every control, title, setting and activation uses mount().
  function mountSlots(options) {
    const {root, main, stage, battle} = options;
    if (slotMounts.has(root)) return slotMounts.get(root);
    root.setAttribute('data-wp-frame-root','');
    root.dataset.wpFrameAdapted = 'true';
    const oldMain = root.querySelector('[data-wp-shell-header="main"]');
    const preparedMainHeader = main?.querySelector?.(':scope > [data-wp-frame-header="main"]');
    const mainTitle = preparedMainHeader?.querySelector('[data-wp-frame-title],h1') || oldMain.querySelector('[data-wp-game-title],h1');
    const localeSelect = root.querySelector('#localeSelect');
    const scenes = {};
    // The adapter accepts the legacy DOM shorthand used by older games and a
    // small descriptor for games that need the shared Battle information slot.
    // Keeping the normalization here means every game still renders through
    // the same mount() contract; no game-specific header skin is introduced.
    const normalizeScene = (value) => value && value.nodeType ? {root: value} : value;
    const sceneSpecs = {
      main: normalizeScene(main),
      stage: normalizeScene(stage),
      battle: normalizeScene(battle),
    };
    for (const [name, spec] of Object.entries(sceneSpecs)) {
      if (!spec?.root) continue;
      const screen = spec.root;
      const headerInfo = spec.headerInfo || null;
      headerInfo?.querySelectorAll(':scope > .hud-return-slot').forEach((node) => node.remove());
      const oldHeader = root.querySelector(`[data-wp-shell-header="${name}"]`);
      const back = root.querySelector(`[data-wp-return="${name}"]`);
      if (!back) throw Error(`FRAME_RETURN_REQUIRED:${name}`);
      const preparedHeader = name==='main' ? preparedMainHeader : null;
      const header = preparedHeader || document.createElement('header');
      header.id = `wp-shared-${name}-header`;
      const title = name==='main' ? mainTitle : document.createElement('strong');
      title.setAttribute('data-wp-frame-title','');
      title.textContent = mainTitle.textContent;
      header.append(back,title);
      let content;
      if (name==='main') {
        content=preparedHeader && screen.querySelector(':scope > [data-wp-frame-content="main"]');
        if(!content){
          content=document.createElement('div');
          content.append(...screen.childNodes);
          screen.append(content);
        }
        const poster=content.querySelector('.cover'), copy=content.querySelector('.menu-copy');
        if(poster?.parentElement.classList.contains('poster-frame')) {const wrapper=poster.parentElement;wrapper.replaceWith(poster);}
        poster?.setAttribute('data-wp-frame-poster','');
        copy?.setAttribute('data-wp-frame-copy','');
        copy?.querySelector('[data-ui="menuHint"],.menu-hint')?.setAttribute('data-wp-frame-summary','');
        copy?.querySelector('.main-progress')?.setAttribute('data-wp-frame-progress','');
        copy?.querySelector('button')?.setAttribute('data-wp-frame-action','primary');
        const redundant=copy?.querySelector('[data-ui="menuTitle"],#menuTitle');
        if(redundant) redundant.style.setProperty('display','none','important');
        const retained=document.createElement('div');retained.hidden=true;
        retained.style.setProperty('display','none','important');
        if(localeSelect)retained.append(localeSelect);
        root.append(retained);
        oldHeader.remove();
      } else if(name==='stage') {
        content=screen.querySelector('[data-wp-shell-content="stage"],.stage-content,.stage-workspace');
        if(!content)throw Error('FRAME_STAGE_CONTENT_REQUIRED');
        // Keep game-owned progress/section labels in its content, not title lane.
        const context=document.createElement('div');
        context.className='wp-frame-stage-context';
        if(oldHeader) { context.append(...oldHeader.childNodes);oldHeader.remove(); }
        content.prepend(context);
        const nav=screen.querySelector('.stage-tabs');
        if(nav) {
          nav.setAttribute('data-wp-frame-nav','');
          nav.querySelectorAll(':scope > [aria-hidden="true"]').forEach(n=>n.remove());
          nav.querySelectorAll('button').forEach(n=>n.setAttribute('data-wp-frame-action','tab'));
          screen.append(nav);
        }
      } else {
        content=screen.querySelector('[data-wp-shell-content="battle"]');
        if(!content) {
          content=document.createElement('div');content.className='wp-frame-play-content';
          [...screen.children].filter(n=>!n.matches('[role="dialog"],.modal-panel,.result-panel,.pause-panel')).forEach(n=>content.append(n));
          screen.prepend(content);
        }
        content.querySelectorAll('.hud-return-slot').forEach(n=>n.remove());
      }
      if (headerInfo && !content.contains(headerInfo)) throw Error('FRAME_BATTLE_INFO_SLOT_REQUIRED');
      screen.prepend(header);
      scenes[name]={root:screen,header,content,headerInfo,titleFromMain:name!=='main'};
      // The legacy slot is only a source wrapper. Once its permanent return
      // button and optional info group have been moved into the generated
      // header, remove the empty wrapper so it cannot reserve a second HUD
      // row or intercept events over the play surface.
      if (oldHeader && oldHeader !== headerInfo && !oldHeader.children.length) oldHeader.remove();
    }
    const frame=mount({root,scenes,localeSelect,playUI:document.body?.dataset.wpPlayUi==='1'});
    const visible=node=>node&&!node.hidden&&!node.classList.contains('is-hidden')&&getComputedStyle(node).display!=='none';
    const activate=target=>{
      const name=typeof target==='string'?target:Object.keys(scenes).find(k=>scenes[k].root===target);
      const resolved=scenes[name]?name:visible(scenes.battle.root)?'battle':'main';
      frame.activate(resolved,{covered:!name&&resolved==='battle'});
    };
    const sync=()=>{const name=Object.keys(scenes).find(k=>visible(scenes[k].root));if(name)activate(name);};
    sync();
    const api=Object.freeze({
      stageTopUI:frame.stageTopUI,
      battleTopUI:frame.battleTopUI,
      commonDownButton:frame.commonDownButton,
      activate,
      sync,
      refresh:frame.refresh,
      destroy(){frame.destroy();slotMounts.delete(root);},
      get active(){return frame.active;},
    });
    slotMounts.set(root,api);return api;
  }
  // Auto-discovery feeds older game-owned scene DOM into this same Interface 7 runtime.
  // It is an input normalizer, not another frame/controller or separately loaded version.
  let autoMountDocumentQueued = false;
  function autoMountDocument() {
  // Discovery requires the complete authored DOM. A parser-blocking entry
  // loader can yield with body present before declared frame roots are parsed.
  if (document.readyState === 'loading') {
    if (!autoMountDocumentQueued) {
      autoMountDocumentQueued = true;
      document.addEventListener('DOMContentLoaded', () => {
        autoMountDocumentQueued = false;
        autoMountDocument();
      }, {once:true});
    }
    return;
  }
  // Declared slots already use mount(); auto-discovery is only for older game-owned DOM.
  if (document.querySelector('[data-wp-frame-root],[data-wp-game-shell-root]')) return;
  if (window.__weightPlayFrameAutoMountRequested) return;
  window.__weightPlayFrameAutoMountRequested = true;

  const immutableSceneControls =
    document.querySelector('meta[name="weightplay-audience"]')?.content?.toLowerCase() === "kids"
    || document.querySelector('meta[name="weightplay-scene-controls"]')?.content?.toLowerCase() === "immutable";
  const ownedSettingsButton = document.querySelector("#audioMenuBtn[aria-controls='audioPopover']");
  const ownedSettingsGroup = ownedSettingsButton?.closest(".settings-control");
  if (ownedSettingsButton && ownedSettingsGroup?.querySelector("#audioPopover #localeSelect")) {
    ownedSettingsButton.dataset.wpSettings = "true";
    ownedSettingsGroup.dataset.wpSettingsControl = "true";
    ownedSettingsGroup.classList.add("wp-shell-legacy-control");
  }
  if (document.documentElement.dataset.wpFrameAutoMounted === "true") return;
  document.documentElement.dataset.wpFrameAutoMounted = "true";
  window.__weightPlayFrameAutoMounted = true;
  window.__weightPlayFrameAutoOrigin = document.querySelector("base")?.getAttribute("href") || "no-base";

  const COPY = {
    en: ["Settings", "Language", "Music", "Sound Effects"],
    "zh-Hant": ["設定", "語言", "音樂", "音效"],
    "zh-Hans": ["设置", "语言", "音乐", "音效"],
    ja: ["設定", "言語", "音楽", "効果音"],
    ko: ["설정", "언어", "음악", "효과음"],
    es: ["Configuración", "Idioma", "Música", "Efectos de sonido"],
    "pt-BR": ["Configurações", "Idioma", "Música", "Efeitos sonoros"],
    fr: ["Paramètres", "Langue", "Musique", "Effets sonores"],
    de: ["Einstellungen", "Sprache", "Musik", "Soundeffekte"],
    it: ["Impostazioni", "Lingua", "Musica", "Effetti sonori"],
    ru: ["Настройки", "Язык", "Музыка", "Звуковые эффекты"],
    hi: ["सेटिंग्स", "भाषा", "संगीत", "ध्वनि प्रभाव"],
    ar: ["الإعدادات", "اللغة", "الموسيقى", "المؤثرات الصوتية"],
  };

  const SOUND_COPY = {
    en: "Sound",
    "zh-Hant": "\u8072\u97f3",
    "zh-Hans": "\u58f0\u97f3",
    ja: "\u30b5\u30a6\u30f3\u30c9",
    ko: "\uc18c\ub9ac",
    es: "sonido",
    "pt-BR": "Som",
    fr: "Son",
    de: "Ton",
    it: "Suono",
    ru: "\u0417\u0432\u0443\u043a",
    hi: "\u0927\u094d\u0935\u0928\u093f",
    ar: "\u0627\u0644\u0635\u0648\u062a",
  };

  const MAIN_SELECTORS = [
    "#main", "#mainScreen", "[data-screen='main']", ".main-screen",
    ".main-canvas", "main.main",
  ];
  const STAGE_SELECTORS = [
    "#stage", "#stageScreen", "[data-screen='stage']", ".stage-screen",
    ".stage-panel", "[data-wp-standard-stage-screen]",
  ];
  const BATTLE_SELECTORS = [
    "[data-wp-battle-canvas-root]", "[data-wp-logical-battle-canvas]", "#battle", "#battleScreen", "#battleView",
    "#battleShell", "#battlePage", "#gamePanel", "#playPanel", "#mainPanel",
    ".quiz-playing .animal-game",
    ".dash-playing .dash-game",
    "[data-screen='battle']", ".battle-screen", ".battle-shell", ".battle-page",
  ];
  const RESULT_SELECTORS = [
    "#resultScreen", "#resultPanel", "[data-wp-result-screen]",
    "[data-screen='result']", ".result-screen",
  ];
  const HEADER_SELECTORS = [
    ".main-header", ".topbar", ".stage-header", ".stage-panel-head", ".stage-shell-head",
    ".stage-screen-head", ".guardian-topbar", ".card-game-topbar", "header",
  ];
  const RETURN_SELECTORS = [
    "[data-wp-return]", ".lobby-return", ".return", ".back", "[data-back]",
    "a[href='/']", "a[href='/kids/']",
  ];
  const MAIN_START_SELECTORS = [
    "[data-wp-main-start]", ".standard-main-start", "#startGameBtn", "#startGame",
    "#startBtn", "#start", "#playBtn", "#beginBtn", "#showStageBtn",
    "button[data-start-game]",
  ];
  const MAIN_POSTER_SELECTORS = [
    ".wonder-main-cover", "img.cover", "img.main-cover", "img.main-poster",
    "img.menu-poster", "img.poster", ".poster img", ".main-cover img", ".hero img", ".menu-hero img",
    ".poster-wrap > img", "picture img",
  ];
  const MAIN_SUMMARY_SELECTORS = [
    ".wp-standard-main-summary", ".main-summary", ".summary-strip", ".main-description", ".summary", ".tagline",
    "[data-ui='menuHint']", "#menuHint", ".menu-copy p", ".hero-copy p",
    ".poster-copy p", ".poster-copy strong", ".main-copy p", "#intro",
  ];
  const MAIN_PROGRESS_SELECTORS = [
    ".main-progress", "#mainProgress", ".campaign-progress", ".stage-progress",
    "#progress", "[data-wp-main-progress]",
  ];
  const STAGE_CARD_SELECTORS = [
    ".stage-card", ".mission-card", ".route-card", ".region-card", ".day-card",
    ".raid-card", ".zone-card", ".expedition-card", ".merge-stage-card",
    ".page-card", ".challenge", ".zone-node",
  ];
  const STAGE_RAIL_SELECTORS = [
    "[data-wp-stage-rail]", "#stageRail", "#levelGrid", "#missionGrid", "#routeRail",
    "#regionRail", "#dayRail", "#stageGrid", "#zoneRow", "#expeditionRail",
    ".stage-rail", ".world-map-grid",
  ];

  function sceneCandidates(selectors) {
    const seen = new Set();
    const candidates = [];
    selectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((node) => {
        if (node === document.body || node === document.documentElement || seen.has(node)) return;
        seen.add(node);
        candidates.push(node);
      });
    });
    return candidates;
  }

  function ensureStageSelectorRuntime() {
    if (document.querySelector('[data-wp-play-ui="1"]')) return;
    if (!STAGE_RAIL_SELECTORS.some((selector) => document.querySelector(selector))) return;
    if (!document.querySelector('link[href*="stage-selector-standard.css?wp-media=eac71f8bdcaf09e0"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = new URL("stage-selector-standard.css?wp-media=eac71f8bdcaf09e0", sharedAssetBase).href;
      link.dataset.wpStageStandard = "true";
      document.head.append(link);
    }
    if (!document.querySelector('script[src*="stage-selector-standard.js?wp-media=f7aec167d2b13542"]')) {
      const script = document.createElement("script");
      script.src = new URL("stage-selector-standard.js?wp-media=f7aec167d2b13542", sharedAssetBase).href;
      script.dataset.wpStageStandard = "true";
      document.body.append(script);
    }
  }

  const stageV6Targets = new Set([
    "block-blast", "animal-2048", "animal-block-grove", "animal-bubble-safari", "animal-cafe-rush",
    "animal-coloring-studio", "animal-color-link", "animal-color-springs", "animal-cratebound",
    "animal-habitat-mahjong", "animal-hero-trials", "animal-hidden-safari", "animal-parking-patrol",
    "animal-quiz", "animal-rescue", "animal-rope-rescue", "animal-screw-workshop",
    "animal-skybridge-rivals", "animal-spectrum-pulse", "animal-tangram", "animal-unblock",
    "animal-word-trails", "bubble-bakery", "campus-dash", "color-lunchbox", "fruit-merge",
    "garden-tiles", "shape-train", "snack-blocks", "star-memory", "tiny-weather-rescue", "zoo-helper-day",
  ]);

  function ensureStageV6Runtime() {
    const gameId = document.body?.dataset.wpGameId || location.pathname.match(/\/games\/([^/]+)/)?.[1] || "";
    if (!stageV6Targets.has(gameId)) return;
    const rail = STAGE_RAIL_SELECTORS.map((selector) => document.querySelector(selector)).find(Boolean);
    if (!rail) return;
    rail.dataset.wpStageV6Auto = "true";
    if (rail.dataset.wpStageV6Total === undefined) {
      const declaredTotal = rail.querySelectorAll(STAGE_CARD_SELECTORS.join(",")).length;
      if (declaredTotal > 1) rail.dataset.wpStageV6Total = String(declaredTotal);
    }
    if (document.querySelector('script[src*="stage-virtualization-standard.js?wp-media=41e33b0659d760ac"]')) return;
    const script = document.createElement("script");
    script.src = `${new URL("stage-virtualization-standard.js?wp-media=41e33b0659d760ac", sharedAssetBase).href}?v=20260809-stage-v6-source-demotion-v8`;
    script.dataset.wpStageVirtualizationStandard = "true";
    document.body.append(script);
  }

  let lifecycleRetryBound = false;
  function ensureLifecycleRuntime() {
    if (!lifecycleRetryBound) {
      lifecycleRetryBound = true;
      window.addEventListener("weightplay:lifecycle-retry", ensureLifecycleRuntime);
    }
    if (window.WeightPlayLifecycle || window.__weightPlayLifecycleRequested) return;
    window.__weightPlayLifecycleRequested = true;
    const script = document.createElement("script");
    script.src = `${new URL("game-lifecycle-controller.js?wp-media=b69d27d4dcd3e4c5", sharedAssetBase).href}?v=20261014-lifecycle-v1`;
    script.dataset.wpLifecycleController = "true";
    script.addEventListener("load", () => window.dispatchEvent(new Event("weightplay:lifecycle-ready")), { once: true });
    script.addEventListener("error", () => {
      window.__weightPlayLifecycleRequested = false;
      window.dispatchEvent(new Event("weightplay:lifecycle-error"));
    }, { once: true });
    document.head.append(script);
  }

  function ensureGameInfoRuntime() {
    if (document.body?.hasAttribute("data-wp-game-owned-guide")) return;
    if (!document.querySelector('link[href*="game-page-info.css?wp-media=2f8bc5fe09056fe6"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = new URL("game-page-info.css?wp-media=2f8bc5fe09056fe6", sharedAssetBase).href;
      document.head.append(link);
    }
    if (!document.querySelector('script[src*="game-page-info.js?wp-media=45fbadd1d84ad9cd"]')) {
      const script = document.createElement("script");
      const gameId = document.body?.dataset.wpGameId || location.pathname.match(/\/games\/([^/]+)/)?.[1] || "";
      const gameInfoCacheTag = gameId === "snake" ? "20261004-snake-text-growth-140-v1" : gameId === "maze-chase"
        ? "20260826-maze-guide-v15"
        : gameId === "cribbage" ? "20260827-cribbage-arabic-opening-v1"
        : gameId === "old-maid" ? "20260829-old-maid-arabic-guide-v17"
          : gameId === "animal-trap-trail" ? "20260829-animal-trap-trail-faq-timing-v6"
          : gameId === "animal-canopy-cut" ? "20260907-canopy-v13-campaign-depth"
          : gameId === "animal-magnet-meadow" ? "20261019-magnet-i9-related-guide-v1"
          : gameId === "animal-footprint-folio" ? "20260913-footprint-folio-interface7-guide-v1"
          : gameId === "casino" ? "20260901-casino-locale-v18d"
          : gameId === "freecell-solitaire" ? "20260905-freecell-es-guide-v30"
          : gameId === "yukon-solitaire" ? "20261014-guide-related-i9-v1"
          : gameId === "sliding-15" ? "20261010-sliding15-static-guide-r1"
          : "20260817-bus-jam-guide-v12";
      const gameAccessVersion = document.querySelector('[data-wp-game-access="2.0"]') ? "-geo-access" : "";
      script.src = `${new URL("game-page-info.js?wp-media=45fbadd1d84ad9cd", sharedAssetBase).href}?v=${gameInfoCacheTag}${gameAccessVersion}`;
      document.body.append(script);
    }
  }
  const PROGRESS_LABEL = {
    en: "Stage", "zh-Hant": "關卡", "zh-Hans": "关卡", ja: "ステージ",
    ko: "스테이지", es: "Nivel", "pt-BR": "Fase", fr: "Niveau",
    de: "Level", it: "Livello", ru: "Уровень", hi: "स्तर", ar: "المرحلة",
  };

  let host;
  let button;
  let popover;
  let title;
  let languageRow;
  let combinedSoundRow;
  let combinedSoundToggle;
  let localeOwner;
  let fallbackLocaleSelect;
  let soundToggle;
  let currentHeader;
  let generatedTitle;

  function visible(element) {
    if (!element || element.hidden) return false;
    const style = getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return Boolean(element.getClientRects().length);
  }

  let activePlayRootLocked = false;
  function syncActivePlayRootLock() {
    const main = document.body?.classList.contains("wp-shell-main-active") || false;
    const active = document.body?.matches(".wp-shell-stage-active,.wp-shell-battle-active") || false;
    document.documentElement.classList.toggle("wp-shell-main-flow", main && !active);
    document.documentElement.classList.toggle("wp-shell-active-play", active);
    if (active) {
      document.documentElement.style.setProperty("touch-action", "none", "important");
      document.body?.style.setProperty("touch-action", "none", "important");
    } else {
      document.documentElement.style.removeProperty("touch-action");
      document.body?.style.removeProperty("touch-action");
    }
    if (active && !activePlayRootLocked) {
      activePlayRootLocked = true;
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        if (!document.body?.matches(".wp-shell-stage-active,.wp-shell-battle-active")) return;
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      });
    } else if (!active) {
      activePlayRootLocked = false;
    }
  }

  /* CSS overscroll containment is the first line of defence, but some mobile
     browsers still hand a downward gesture at document scrollTop 0 to their
     native pull-to-refresh UI. Keep Main's guide scrollable and cancel only
     that impossible downward move at the top edge. Stage/Battle already own
     the stronger full root lock above. */
  let mainTouchStart = null;
  function resetMainTouch() {
    mainTouchStart = null;
  }
  function beginMainTouch(event) {
    if (!document.body?.classList.contains("wp-shell-main-active") || event.touches.length !== 1) {
      resetMainTouch();
      return;
    }
    if (event.target?.closest?.("input,select,textarea,[contenteditable='true']")) {
      resetMainTouch();
      return;
    }
    const touch = event.touches[0];
    mainTouchStart = { x: touch.clientX, y: touch.clientY };
  }
  function guardMainPullToRefresh(event) {
    if (!mainTouchStart || !document.body?.classList.contains("wp-shell-main-active") || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const deltaX = touch.clientX - mainTouchStart.x;
    const deltaY = touch.clientY - mainTouchStart.y;
    if (deltaY <= 4 || deltaY <= Math.abs(deltaX)) return;
    const scrollTop = Math.max(
      0,
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );
    if (scrollTop <= 1 && event.cancelable) event.preventDefault();
  }
  window.addEventListener("touchstart", beginMainTouch, { passive: false, capture: true });
  window.addEventListener("touchmove", guardMainPullToRefresh, { passive: false, capture: true });
  window.addEventListener("touchend", resetMainTouch, { passive: true, capture: true });
  window.addEventListener("touchcancel", resetMainTouch, { passive: true, capture: true });

  function first(selectors, root = document) {
    for (const selector of selectors) {
      const match = root.querySelector(selector);
      if (match) return match;
    }
    return null;
  }

  function firstVisible(selectors, root = document) {
    for (const selector of selectors) {
      const match = [...root.querySelectorAll(selector)].find(visible);
      if (match) return match;
    }
    return null;
  }

  function localeCode() {
    const raw = window.WonderI18n?.actualLocale?.()
      || window.WonderI18n?.locale?.()
      || document.documentElement.lang
      || "en";
    if (/^zh-(tw|hant)/i.test(raw)) return "zh-Hant";
    if (/^zh/i.test(raw)) return "zh-Hans";
    if (/^pt/i.test(raw)) return "pt-BR";
    return COPY[raw] ? raw : raw.split("-")[0];
  }

  let officialTitleRegistryPromise;
  function ensureOfficialTitleRegistry() {
    if (window.WEIGHTPLAY_GAME_TITLES) return Promise.resolve(window.WEIGHTPLAY_GAME_TITLES);
    if (officialTitleRegistryPromise) return officialTitleRegistryPromise;
    officialTitleRegistryPromise = new Promise((resolve) => {
      const existing = document.querySelector('script[data-wp-game-title-registry]');
      const script = existing || document.createElement("script");
      const finish = () => resolve(window.WEIGHTPLAY_GAME_TITLES || {});
      if (!existing) {
        script.src = new URL("game-title-registry.js?wp-media=af666b2448ade29e", sharedAssetBase).href;
        script.dataset.wpGameTitleRegistry = "true";
        document.head.append(script);
      }
      if (window.WEIGHTPLAY_GAME_TITLES) finish();
      else {
        script.addEventListener("load", finish, { once: true });
        script.addEventListener("error", finish, { once: true });
      }
    });
    return officialTitleRegistryPromise;
  }

  function officialGameTitle() {
    if (window.WeightPlayOfficialName) return window.WeightPlayOfficialName.title();
    const gameId = document.body?.dataset.wpGameId;
    // Spades owns its localized title through card-games-next.js. Do not let
    // the shared official-title registry race that owner during shell-sync;
    // the competing writes can keep the localized route in a mutation loop.
    if (gameId === "spades" && document.body?.hasAttribute("data-wp-game-owned-guide")) return "";
    return gameId
      ? window.WEIGHTPLAY_GAME_TITLES?.[gameId]?.[localeCode()]
      : "";
  }

  function officialPageTitle(name) {
    const searchTitle = document.head.dataset.wpSearchLocale === localeCode() ? document.head.dataset.wpSearchTitle : "";
    return searchTitle || `${name} | WeightPlay`;
  }

  function applyOfficialGameTitle() {
    if (document.body?.dataset.wpFiveGame && window.WeightPlayFiveGameLocale) return;
    const localizedTitle = officialGameTitle();
    if (!localizedTitle) return;
    if (document.documentElement.hasAttribute('data-wp-official-name')) {
      const pageTitle = officialPageTitle(localizedTitle);
      if (document.title !== pageTitle) document.title = pageTitle;
    }
    document.querySelectorAll(OFFICIAL_TITLE_SELECTORS).forEach((node) => {
      node.dataset.runtimeLocalize = "off";
      if (node.textContent?.trim() !== localizedTitle) node.textContent = localizedTitle;
    });
  }

  const OFFICIAL_TITLE_SELECTORS = [
      '[data-t="title"]',
      '[data-ui="title"]',
      '[data-copy="title"]',
      "[data-wp-game-title]",
      ".wp-generated-main-title",
      ".wp-shell-main-title",
    ].join(",");

  function updateCopy() {
    const copy = COPY[localeCode()] || COPY.en;
    title.textContent = copy[0];
    button.setAttribute("aria-label", copy[0]);
    popover.setAttribute("aria-label", copy[0]);
    languageRow.querySelector("span").textContent = copy[1];
    const select = localeOwner?.matches('select') ? localeOwner : localeOwner?.querySelector('select');
    if (select === fallbackLocaleSelect) syncSettingsLocales(select);
    select?.setAttribute('aria-label', copy[1]);
    const combinedSoundCopy = SOUND_COPY[localeCode()] || SOUND_COPY.en;
    combinedSoundRow.querySelector("span").textContent = combinedSoundCopy;
    combinedSoundToggle.setAttribute("aria-label", combinedSoundCopy);
  }

  function build() {
    window.__weightPlayFrameAutoPhase = "build";
    host = document.createElement("div");
    host.className = "wp-shell-settings";
    host.dataset.wpSettings = "true";
    host.dataset.wpSettingsControl = "true";

    button = document.createElement("button");
    button.type = "button";
    button.className = "wp-shell-settings-button";
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.25A3.75 3.75 0 1 0 12 15.75 3.75 3.75 0 0 0 12 8.25Z"/><path d="M19.1 13.4a7.4 7.4 0 0 0 .05-2.8l2-1.55-2-3.45-2.5 1a7.8 7.8 0 0 0-2.4-1.4L13.9 2.5h-4l-.4 2.7a7.8 7.8 0 0 0-2.4 1.4l-2.5-1-2 3.45 2 1.55a7.4 7.4 0 0 0 .05 2.8l-2.05 1.55 2 3.45 2.55-1a7.5 7.5 0 0 0 2.35 1.35l.4 2.75h4l.4-2.75a7.5 7.5 0 0 0 2.35-1.35l2.55 1 2-3.45-2.1-1.55Z"/></svg>';

    popover = document.createElement("div");
    popover.className = "wp-shell-settings-popover";
    popover.hidden = true;
    popover.setAttribute("role", "group");

    title = document.createElement("strong");
    title.className = "wp-shell-settings-title";

    languageRow = document.createElement("label");
    languageRow.className = "wp-shell-settings-row wp-shell-language-row";
    languageRow.innerHTML = "<span></span>";
    fallbackLocaleSelect = document.createElement("select");
    fallbackLocaleSelect.id = "wp-shell-settings-locale";
    fallbackLocaleSelect.dataset.wpSharedLocale = "true";
    fallbackLocaleSelect.addEventListener("change", () => {
      void changeSettingsLocale(fallbackLocaleSelect, updateCopy, () => !popover.hidden
        && activeScreen().type === 'main' && localeOwner === fallbackLocaleSelect);
    });

    combinedSoundRow = document.createElement("div");
    combinedSoundRow.className = "wp-shell-settings-row wp-shell-combined-sound-row";
    combinedSoundRow.dataset.runtimeLocalize = "off";
    combinedSoundRow.innerHTML = "<span></span>";
    combinedSoundToggle = document.createElement("button");
    combinedSoundToggle.type = "button";
    combinedSoundToggle.className = "wp-shell-combined-sound-toggle";
    combinedSoundToggle.setAttribute("role", "switch");
    combinedSoundRow.append(combinedSoundToggle);

    popover.append(title, languageRow, combinedSoundRow);
    host.append(button, popover);

    const syncCombinedSound = () => {
      const enabled = !Boolean(window.WeightPlayAudio?.isMuted?.());
      combinedSoundToggle.setAttribute("aria-checked", String(enabled));
      combinedSoundToggle.dataset.state = enabled ? "on" : "off";
    };
    combinedSoundToggle.addEventListener("click", () => {
      window.WeightPlayAudio?.setMuted?.(!Boolean(window.WeightPlayAudio?.isMuted?.()));
      syncCombinedSound();
    });
    combinedSoundToggle.addEventListener("keydown", (event) => {
      if (event.key !== " " && event.key !== "Enter") return;
      // Some game-owned document key handlers consume Space before the
      // browser synthesizes a button click. Keep the shared switch keyboard
      // equivalent to its pointer activation and prevent a second native
      // click from toggling it twice.
      event.preventDefault();
      event.stopPropagation();
      window.WeightPlayAudio?.setMuted?.(!Boolean(window.WeightPlayAudio?.isMuted?.()));
      syncCombinedSound();
    });
    window.addEventListener("weightplay:audio-volume-change", syncCombinedSound);

    button.addEventListener("click", () => setOpen(popover.hidden));
    document.addEventListener("pointerdown", (event) => {
      if (!popover.hidden && !host.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !popover.hidden) setOpen(false, true);
    });
    window.addEventListener("wonder:locale-change", updateCopy);
    window.addEventListener("wonder:i18n-ready", updateCopy);
    updateCopy();
    syncCombinedSound();
  }

  function setOpen(open, restoreFocus) {
    if (!open) cancelSettingsLocale(fallbackLocaleSelect);
    if (open) {
      updateCopy();
      const bounds = host.getBoundingClientRect();
      host.dataset.wpPopoverEdge = bounds.left + bounds.width / 2 < window.innerWidth / 2
        ? "left"
        : "right";
    }
    popover.inert = !open;
    popover.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (!open && restoreFocus) button.focus({ preventScroll: true });
  }

  function findLocaleOwner() {
    const select = [...document.querySelectorAll(
      "#locale,#localeSelect,#languageSelect,#langSelect,select[id*='locale' i],select[id*='language' i],select[data-locale],select[data-language]"
    )].find(candidate => !candidate.hasAttribute('data-wp-shared-locale'));
    if (!select) return null;
    const owner = select.closest("label,.language-picker,.locale-picker,.locale-control,.locale,.lang-switch") || select;
    if (!hasLocaleChoices(select)) {
      owner.classList.add("wp-shell-legacy-control");
      return null;
    }
    return owner;
  }

  function adoptControls() {
    // The shared Settings owner replaces legacy game-owned launch buttons.
    // Retire those buttons completely so callers that resolve the first
    // matching selector cannot activate an emptied legacy popover after its
    // language control has moved into the shared panel.
    document.querySelectorAll("button.wp-shell-settings-button,button[data-wp-settings]").forEach((candidate) => {
      if (candidate === button || host.contains(candidate) || candidate.hasAttribute("data-wp-battle-utility")) return;
      candidate.classList.remove("wp-shell-settings-button");
      candidate.classList.add("wp-shell-legacy-control");
      candidate.removeAttribute("data-wp-settings");
      candidate.hidden = true;
      candidate.setAttribute("aria-hidden", "true");
      candidate.tabIndex = -1;
    });

    if (!localeOwner || !localeOwner.isConnected || localeOwner === fallbackLocaleSelect) {
      localeOwner = findLocaleOwner() || fallbackLocaleSelect;
    }
    if (localeOwner !== fallbackLocaleSelect) {cancelSettingsLocale(fallbackLocaleSelect);fallbackLocaleSelect.remove();}
    if (localeOwner && !languageRow.contains(localeOwner)) {
      localeOwner.classList.remove("wp-shell-legacy-control");
      languageRow.append(localeOwner);
    }
    if (localeOwner === fallbackLocaleSelect) syncSettingsLocales(fallbackLocaleSelect);

    const candidate = document.querySelector("button[data-sound-toggle]:not([data-wp-battle-utility])");
    if (candidate && candidate !== soundToggle) soundToggle = candidate;
    if (soundToggle) {
      soundToggle.classList.add("wp-shell-legacy-control");
      soundToggle.hidden = true;
      soundToggle.setAttribute("aria-hidden", "true");
      soundToggle.tabIndex = -1;
    }

    languageRow.hidden = !localeOwner;
  }

  function activeScreen() {
    if (immutableSceneControls) {
      const declaredType = document.body.dataset.screen;
      if (["main", "stage", "battle"].includes(declaredType)) {
        const declaredScreen = [...document.querySelectorAll(`[data-screen='${declaredType}']`)]
          .find((node) => node !== document.body && node !== document.documentElement && visible(node));
        if (declaredScreen) return { type: declaredType, screen: declaredScreen };
      }
    }
    const stages = sceneCandidates(STAGE_SELECTORS);
    const activeRail = STAGE_RAIL_SELECTORS
      .map((selector) => document.querySelector(selector))
      .find(visible);
    const stageRouteActive = document.body.matches(
      ".wp-stage-select-active,.wp-standard-stage-page",
    );
    /* A management tab may intentionally hide the Stage rail while keeping
       the same logical Stage Canvas active. Do not fall back to Main merely
       because Stages/Levels is not the selected tab; doing so removes the
       Stage scale/header and makes every sibling workspace overflow. */
    const explicitStageCanvas = [...document.querySelectorAll(
      "[data-wp-logical-stage-canvas],[data-wp-standard-stage-screen]",
    )].find(visible);
    /* An explicit logical Stage Canvas owns the full shell. Prefer it over a
       nearer rail wrapper marked by the selector runtime; otherwise generated
       navigation can be inserted inside a scrolling/animated content panel. */
    const inferredStage = activeRail?.closest("[data-wp-logical-stage-canvas]")
      || activeRail?.closest(
        "[data-wp-standard-stage-screen],.stage-screen,.stage-panel",
      )
      || activeRail?.parentElement;
    const stage = stages.find(visible)
      || (stageRouteActive && inferredStage)
      || explicitStageCanvas;
    if (stage) return { type: "stage", screen: stage };
    const mains = sceneCandidates(MAIN_SELECTORS);
    const visibleStart = firstVisible(MAIN_START_SELECTORS, document);
    const visiblePoster = firstVisible(MAIN_POSTER_SELECTORS, document);
    let inferredMain = null;
    if (visibleStart && visiblePoster) {
      const ancestors = new Set();
      for (let node = visiblePoster; node; node = node.parentElement) ancestors.add(node);
      for (let node = visibleStart; node; node = node.parentElement) {
        if (ancestors.has(node)) {
          inferredMain = node;
          break;
        }
      }
      inferredMain = inferredMain?.closest(".wp-standard-main-screen") || inferredMain;
    }
    // A hidden Main screen can still contain visible descendants such as the
    // poster and start button. Never let that stale inferred owner win over a
    // visible Battle/Stage screen during a scene transition.
    let main = mains.find(visible) || (inferredMain && visible(inferredMain) ? inferredMain : null);
    if (immutableSceneControls && visibleStart && visiblePoster) {
      const mainReturn = firstVisible(['[data-wp-return="main"]'], document);
      const sceneOwner = mainReturn?.closest(
        "[data-screen='main'],.main-screen,.main-canvas,main",
      );
      if (
        sceneOwner
        && visible(sceneOwner)
        && sceneOwner.contains(visibleStart)
        && sceneOwner.contains(visiblePoster)
      ) {
        main = sceneOwner;
      }
    }
    if (!main && document.body.matches(".wp-shell-stage-active,.wp-shell-battle-active")) {
      const standardScreen = document.querySelector(".wp-standard-main-screen");
      const composition = standardScreen?.querySelector(".wp-standard-main-composition");
      let nativelyAvailable = Boolean(standardScreen && composition);
      for (
        let node = standardScreen;
        nativelyAvailable && node && node !== document.body;
        node = node.parentElement
      ) {
        const style = getComputedStyle(node);
        if (node.hidden || style.visibility === "hidden" || style.display === "none") {
          nativelyAvailable = false;
        }
      }
      if (nativelyAvailable) main = standardScreen;
    }
    const battles = sceneCandidates(BATTLE_SELECTORS);
    const battle = battles.find(visible);
    const result = RESULT_SELECTORS
      .map((selector) => document.querySelector(selector))
      .find(visible);
    const battleStateHint = document.body.matches(
      ".playing,.is-playing,.is-game-playing,.game-playing,[class*='-playing']",
    );
    if (battle && (!main || battleStateHint)) return { type: "battle", screen: battle };
    if (result) {
      // Result is a Battle-owned substate, even when a legacy route mounts it
      // beside (rather than inside) its hidden Battle root. Keep the shared
      // shell in the Battle envelope instead of falling back to Main.
      const battleRootSelector =
        "#battle,#battleScreen,#battleView,#battleShell,#battlePage,[data-screen='battle'],.battle-screen,.battle-shell,.battle-page";
      const closestOwner = result.closest(battleRootSelector);
      const owner = closestOwner
        && closestOwner !== document.body
        && closestOwner !== document.documentElement
        ? closestOwner
        : null;
      const fallbackOwner = [...document.querySelectorAll(battleRootSelector)].find(
        (candidate) => candidate !== result
          && candidate !== document.body
          && candidate !== document.documentElement,
      );
      const battleOwner = owner || fallbackOwner
        || result;
      return { type: "battle", screen: battleOwner };
    }
    if (main) return { type: "main", screen: main };
    if (battle) return { type: "battle", screen: battle };
    return { type: "main", screen: mains[0] || document.body };
  }

  function normalizeReturn(header) {
    const control = first(RETURN_SELECTORS, header);
    if (!control) return;
    if (immutableSceneControls && !["main", "stage", "battle"].includes(control.dataset.wpReturn)) return;
    if (immutableSceneControls && control.dataset.wpReturnNormalized === "true") return;
    control.classList.add("wp-shell-return");
    if (!immutableSceneControls && !control.dataset.wpReturn) {
      control.dataset.wpReturn = header.classList.contains("wp-stage-shell-header") ? "stage" : "main";
    }
    [...control.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && /^[\s←‹⟵]+$/.test(node.textContent || "")) {
        node.remove();
      }
    });
    let arrow = control.querySelector(".wp-shell-return-arrow");
    if (!arrow) {
      const existing = [...control.querySelectorAll("span")].find((node) => /[←‹⟵]/.test(node.textContent || ""));
      if (existing) {
        arrow = existing;
        arrow.classList.add("wp-shell-return-arrow");
      }
    }
    if (!arrow) {
      arrow = document.createElement("span");
      arrow.className = "wp-shell-return-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "←";
      control.prepend(arrow);
    }
    const ownsLobbyLogo = control.dataset.wpReturn === "main";
    if (!ownsLobbyLogo) {
      control.querySelectorAll(":scope > img").forEach((image) => image.remove());
    } else if (!control.querySelector(":scope > img")) {
      const logo = document.createElement("img");
      logo.src = lobbyLogoUrl;
      logo.alt = "";
      control.append(logo);
    }
    if (immutableSceneControls) control.dataset.wpReturnNormalized = "true";
  }

  function normalizeBattleReturns() {
    document.querySelectorAll(
      "#battle,#battleScreen,#battleView,[data-screen='battle'],.battle-screen",
    ).forEach((screen) => {
      // body[data-screen] is the global scene-state owner, not the Battle
      // scene itself. Treating it as Battle makes the first header in the
      // document (usually Main) lose its WeightPlay return identity.
      if (screen === document.body || screen === document.documentElement) return;
      const header = first(HEADER_SELECTORS, screen);
      if (!header) return;
      const control = first(RETURN_SELECTORS, header);
      if (control && !immutableSceneControls) control.dataset.wpReturn = "battle";
      normalizeReturn(header);
    });
  }

  function conciseCopy(text) {
    const normalized = (text || "").replace(/\s+/g, " ").trim();
    if (!normalized) return "";
    const cjk = (normalized.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g) || []).length;
    if (cjk) return normalized.length <= 48 ? normalized : `${normalized.slice(0, 47).trim()}…`;
    const words = normalized.split(/\s+/);
    const wordLimited = words.length <= 24 ? normalized : `${words.slice(0, 24).join(" ").replace(/[,:;.!?]+$/, "")}…`;
    if (wordLimited.length <= 150) return wordLimited;
    const clipped = wordLimited.slice(0, 149).replace(/\s+\S*$/, "").replace(/[,:;.!?]+$/, "");
    return `${clipped}…`;
  }

  function directBranch(root, node) {
    let branch = node;
    while (branch?.parentElement && branch.parentElement !== root) branch = branch.parentElement;
    return branch?.parentElement === root ? branch : null;
  }

  const mainFlowObservers = new WeakMap();

  function syncMainFlowHeight(owner, composition) {
    if (!owner || !composition) return;
    const update = () => {
      if (!owner.isConnected || !composition.isConnected) return;
      if (immutableSceneControls && !visible(composition)) return;
      const ownerRect = owner.getBoundingClientRect();
      const compositionRect = composition.getBoundingClientRect();
      const requiredHeight = Math.max(
        0,
        Math.ceil(compositionRect.bottom - ownerRect.top + 8),
      );
      owner.style.setProperty("--wp-main-flow-min-height", `${requiredHeight}px`);
    };
    update();
    if (immutableSceneControls) return;
    requestAnimationFrame(update);
    if (mainFlowObservers.has(owner) || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(update);
    observer.observe(composition);
    mainFlowObservers.set(owner, observer);
  }

  function restoreMainFlowLayout(standardScreen, composition) {
    if (!standardScreen || !composition) return;
    const owner = standardScreen.closest("main") || standardScreen;
    owner.classList.add("wp-standard-main-flow-owner");
    for (
      let node = composition.parentElement;
      node && node !== owner;
      node = node.parentElement
    ) {
      node.classList.add("wp-standard-main-flow-node");
    }
    syncMainFlowHeight(owner, composition);
  }

  // Market-five pages intentionally own a compact Main composition instead
  // of the standard poster/copy wrapper. Keep their player-facing structure
  // intact while exposing the shared semantic hooks used by shell and QA.
  function normalizeMarketFiveSemantics() {
    const main = document.querySelector(".m5-main[data-screen='main']");
    if (!main) return;
    const cover = main.querySelector(".m5-cover");
    const summary = main.querySelector(".m5-lede");
    const progress = main.querySelector("#main-progress,.m5-progress");
    const start = main.querySelector("#start-game");
    const guide = main.querySelector(".m5-guide");
    cover?.classList.add("main-cover");
    summary?.classList.add("main-summary");
    progress?.classList.add("main-progress");
    progress?.setAttribute("data-wp-main-progress", "");
    start?.setAttribute("data-wp-main-start", "");
    guide?.setAttribute("data-wp-game-guide", "");
    if (guide) document.body.dataset.wpGameOwnedGuide = "true";
  }

  function normalizeMainLayout(screen) {
    if (!screen) return;
    if (screen.matches?.(".m5-main")) return;
    let start = firstVisible(MAIN_START_SELECTORS, screen);
    let poster = firstVisible(MAIN_POSTER_SELECTORS, screen);
    const existingStandardScreen = start?.closest(".wp-standard-main-screen");
    if (existingStandardScreen?.contains(poster)) {
      const existingSummary = first(MAIN_SUMMARY_SELECTORS, existingStandardScreen);
      if (existingSummary) existingSummary.textContent = conciseCopy(existingSummary.textContent);
      ensureMainProgress(existingStandardScreen);
      const existingComposition = existingStandardScreen.querySelector(".wp-standard-main-composition");
      restoreMainFlowLayout(existingStandardScreen, existingComposition);
      return;
    }
    if ((screen === document.body || screen === document.documentElement) && start && poster) {
      const ancestors = new Set();
      for (let node = poster.parentElement; node && node !== document.body; node = node.parentElement) ancestors.add(node);
      for (let node = start.parentElement; node && node !== document.body; node = node.parentElement) {
        if (ancestors.has(node)) {
          screen = node;
          break;
        }
      }
    }
    if (screen.classList.contains("wp-standard-main-screen")) return;
    start = firstVisible(MAIN_START_SELECTORS, screen);
    poster = firstVisible(MAIN_POSTER_SELECTORS, screen);
    if (!start || !poster) return;
    const flowOwner = screen.closest("main") || screen;
    flowOwner.classList.add("wp-standard-main-flow-owner");

    const guide = firstVisible([".public-guide", ".game-page-info", ".guide"], screen);
    let summary = firstVisible(MAIN_SUMMARY_SELECTORS, screen);
    const progress = firstVisible(MAIN_PROGRESS_SELECTORS, screen);
    const originalBranches = new Set([
      directBranch(screen, poster),
      directBranch(screen, start),
      summary ? directBranch(screen, summary) : null,
      progress ? directBranch(screen, progress) : null,
    ].filter(Boolean));

    const composition = document.createElement("section");
    composition.className = "wp-standard-main-composition";
    const posterPane = document.createElement("div");
    posterPane.className = "wp-standard-main-poster";
    const copyPane = document.createElement("div");
    copyPane.className = "wp-standard-main-copy";

    const posterNode = poster.closest("picture") || poster;
    posterNode.classList.add("wp-standard-main-poster-media");
    posterPane.append(posterNode);

    if (!summary || guide?.contains(summary)) {
      const guideCopy = firstVisible([".game-page-info p", ".public-guide p", ".guide p"], document);
      summary = document.createElement("p");
      summary.textContent = conciseCopy(guideCopy?.textContent || poster.getAttribute("alt") || document.title);
    }
    summary.classList.add("wp-standard-main-summary");
    summary.textContent = conciseCopy(summary.textContent);
    copyPane.append(summary);
    if (progress && !guide?.contains(progress)) {
      progress.classList.add("wp-standard-main-progress");
      copyPane.append(progress);
    }
    start.classList.add("wp-standard-main-start");
    start.style.setProperty("width", "100%", "important");
    start.style.setProperty("height", "52px", "important");
    start.style.setProperty("min-height", "52px", "important");
    start.style.setProperty("max-height", "52px", "important");
    copyPane.append(start);
    composition.append(posterPane, copyPane);

    const header = firstVisible(HEADER_SELECTORS, screen);
    if (header?.nextSibling) header.after(composition);
    else screen.prepend(composition);
    for (
      let node = composition.parentElement;
      node && node !== flowOwner;
      node = node.parentElement
    ) {
      node.classList.add("wp-standard-main-flow-node");
    }

    originalBranches.forEach((branch) => {
      const movedDirectly = branch === posterNode || branch === start || branch === summary || branch === progress;
      if (!movedDirectly && branch !== header && branch !== guide && branch !== composition && !branch.contains(composition)) {
        branch.classList.add("wp-main-legacy-layout");
      }
    });
    const layoutRoot = composition.parentElement || screen;
    if (!immutableSceneControls) {
      [...layoutRoot.children].forEach((child) => {
        if (
          child !== header
          && child !== composition
          && child !== guide
          && !child.contains(composition)
          && !child.matches(
            "[data-screen='stage'],[data-screen='battle'],[data-wp-scene-part]",
          )
          && !child.querySelector(
            "[data-wp-return='stage'],[data-wp-return='battle'],[data-screen='stage'],[data-screen='battle'],[data-wp-scene-part]",
          )
          && !["SCRIPT", "STYLE", "TEMPLATE"].includes(child.tagName)
        ) {
          child.classList.add("wp-main-legacy-layout");
        }
      });
    }
    screen.classList.add("wp-standard-main-screen");
    ensureMainProgress(screen);
    syncMainFlowHeight(flowOwner, composition);
  }

  function ensureMainProgress(screen) {
    const copy = screen?.querySelector(".wp-standard-main-copy");
    const start = copy && first(MAIN_START_SELECTORS, copy);
    if (!copy || !start) return;
    const existingProgress = first(MAIN_PROGRESS_SELECTORS, copy);
    if (existingProgress && existingProgress.dataset.wpMainProgress !== "generated") return;
    const cards = STAGE_CARD_SELECTORS.flatMap((selector) => [...document.querySelectorAll(selector)])
      .filter((card, index, all) => all.indexOf(card) === index);
    const stageRails = STAGE_RAIL_SELECTORS.flatMap((selector) => [...document.querySelectorAll(selector)])
      .filter((rail, index, all) => all.indexOf(rail) === index);
    const ownsStage = stageRails.length > 0;
    if (cards.length < 2 && !ownsStage) return;
    const declaredStageTotal = stageRails
      .map((rail) => Number(rail.dataset.wpStageTotal))
      .find((value) => Number.isInteger(value) && value > 0);
    const total = declaredStageTotal ?? (cards.length >= 2 ? cards.length : 30);
    const unlocked = cards.filter((card) => (
      !card.disabled
      && card.getAttribute("aria-disabled") !== "true"
      && !card.classList.contains("locked")
      && !card.classList.contains("is-locked")
    )).length;
    const progress = existingProgress || document.createElement("div");
    progress.classList.add("wp-standard-main-progress");
    progress.dataset.wpMainProgress = "generated";
    progress.textContent = `${PROGRESS_LABEL[localeCode()] || PROGRESS_LABEL.en} ${Math.max(1, unlocked)} / ${total}`;
    if (!existingProgress) copy.insertBefore(progress, start);
  }

  function removeGeneratedMainHeader(header, returnDestination) {
    if (!header) return;
    const returnControl = first(['[data-wp-return="main"]'], header);
    if (returnControl && returnDestination && !returnDestination.contains(returnControl)) {
      returnControl.hidden = false;
      returnControl.classList.remove("hidden", "is-hidden", "wp-shell-legacy-control");
      returnControl.removeAttribute("aria-hidden");
      returnDestination.prepend(returnControl);
    }
    header.remove();
  }

  function place() {
    applyOfficialGameTitle();
    adoptControls();
    normalizeBattleReturns();
    const { type, screen } = activeScreen();
    const hideLanguage = type !== "main" || !localeOwner;
    languageRow.hidden = hideLanguage;
    if (hideLanguage) languageRow.style.setProperty("display", "none", "important");
    else languageRow.style.removeProperty("display");
    const visibleResult = RESULT_SELECTORS
      .map((selector) => document.querySelector(selector))
      .find(visible);
    if (type !== "battle") {
      document.querySelectorAll(".wp-generated-battle-header").forEach((battleHeader) => {
        battleHeader.hidden = true;
      });
    }
    if (type !== "stage") {
      document.querySelectorAll(".wp-generated-stage-header").forEach((stageHeader) => {
        stageHeader.hidden = true;
      });
    } else {
      const stageHeader = document.querySelector('[data-wp-return="stage"]')
        ?.closest(".wp-generated-stage-header");
      if (stageHeader) stageHeader.hidden = false;
    }
    document.body.classList.toggle("wp-shell-main-active", type === "main");
    document.body.classList.toggle("wp-shell-stage-active", type === "stage");
    document.body.classList.toggle("wp-shell-battle-active", type === "battle");
    syncActivePlayRootLock();
    document.querySelectorAll(".wp-standard-main-flow-owner").forEach((owner) => {
      if (type !== "main" || (!owner.contains(screen) && !screen?.contains(owner))) {
        owner.style.removeProperty("--wp-main-flow-min-height");
        mainFlowObservers.get(owner)?.disconnect();
        mainFlowObservers.delete(owner);
        if (immutableSceneControls) return;
        owner.classList.remove("wp-standard-main-flow-owner");
        owner.querySelectorAll(".wp-standard-main-flow-node").forEach((node) => {
          node.classList.remove("wp-standard-main-flow-node");
        });
      }
    });
    if (type === "main") {
      if (immutableSceneControls) {
        const permanentMainReturn = firstVisible(
          ['[data-wp-return="main"]'],
          document,
        );
        const permanentMainHeader = permanentMainReturn?.closest(
          "header,.topbar,.main-header",
        );
        if (permanentMainHeader) {
          screen?.querySelectorAll(".wp-generated-main-header").forEach(
            (generatedHeader) => removeGeneratedMainHeader(
              generatedHeader,
              permanentMainHeader,
            ),
          );
        }
      }
      screen?.querySelectorAll(".wp-standard-main-composition .wp-generated-main-header").forEach((nestedHeader) => {
        removeGeneratedMainHeader(nestedHeader, screen);
      });
      [...(screen?.children || [])].forEach((child) => {
        if (!child.classList?.contains("wp-generated-main-header")) return;
        child.hidden = false;
        child.classList.remove("wp-shell-legacy-control");
      });
      normalizeMainLayout(screen);
    }
    let header = firstVisible(HEADER_SELECTORS, screen);
    if (immutableSceneControls) {
      const permanentReturn = firstVisible([`[data-wp-return="${type}"]`], document);
      const permanentHeader = permanentReturn?.closest(
        "header,.stage-shell-head,.hud,.hud-row,.battle-header,.topbar",
      ) || permanentReturn?.parentElement;
      if (permanentHeader) header = permanentHeader;
    }
    if (!header && type === "battle") {
      header = [...screen.querySelectorAll(".wp-generated-battle-header")]
        .find((candidate) => candidate.parentElement === screen) || null;
    }
    if (!header && type === "stage") {
      header = firstVisible(['[data-wp-return="stage"]'], document)?.closest("header") || null;
    }
    if (type === "stage" && header?.classList.contains("wp-generated-stage-header")) {
      header.hidden = false;
      const ownedStageHeader = firstVisible(['[data-wp-return="stage"]'], document)?.closest("header");
      if (ownedStageHeader && ownedStageHeader !== header) {
        header.remove();
        header = ownedStageHeader;
      }
      if (
        screen?.matches?.("[data-wp-logical-stage-canvas]")
        && header.parentElement !== screen
      ) {
        screen.prepend(header);
      }
    }
    if (type === "battle" && header?.classList.contains("wp-generated-battle-header")) {
      const ownedBattleHeader = [...screen.querySelectorAll("header")]
        .find((candidate) => (
          !candidate.classList.contains("wp-generated-battle-header")
          && visible(candidate)
          && first(['[data-wp-return="battle"]'], candidate)
        ));
      if (ownedBattleHeader) {
        header.remove();
        header = ownedBattleHeader;
      }
    }
    if (!header && type === "battle" && visibleResult) {
      // Result owns its own decisions and deliberately hides Battle settings.
      // Avoid accumulating empty temporary headers while the authored Battle
      // header is hidden; the next Battle can resume that permanent owner.
      host.hidden = true;
      return;
    }
    if (!header) {
      header = document.createElement("header");
      header.className = type === "stage"
        ? "wp-generated-stage-header"
        : type === "battle"
          ? "wp-generated-battle-header"
          : "wp-generated-main-header";
      screen.prepend(header);
    }
    if (!header) return;
    if (type === "battle") {
      header.hidden = false;
      header.classList.add("wp-battle-shell-header");
      currentHeader?.classList.remove("wp-shell-header", "wp-main-shell-header", "wp-stage-shell-header");
      currentHeader = header;
      if (header.classList.contains("wp-generated-battle-header") && !first(RETURN_SELECTORS, header)) {
        const battleRoot = screen.closest(
          "#battle,#battleScreen,#battleView,[data-screen='battle'],.battle-screen",
        ) || screen;
        const externalBattleReturn = [...battleRoot.querySelectorAll('[data-wp-return="battle"]')]
          .find((control) => !control.classList.contains("lobby-return") && control.id !== "lobbyReturn");
        // A beside-Battle Result can keep the Battle root hidden while the
        // shell still classifies Result as a Battle substate. Result can also
        // hide only the permanent header inside a still-visible Battle root.
        // In either form, do not steal the permanent return control into a
        // temporary header; it must remain owned by the real next-round header.
        if (!immutableSceneControls && !visibleResult && visible(screen) && externalBattleReturn && !header.contains(externalBattleReturn)) {
          externalBattleReturn.hidden = false;
          externalBattleReturn.classList.remove("is-hidden", "hidden", "wp-shell-legacy-control");
          header.prepend(externalBattleReturn);
        }
      }
      const battleReturn = first(RETURN_SELECTORS, header);
      if (battleReturn && !immutableSceneControls) battleReturn.dataset.wpReturn = "battle";
      normalizeReturn(header);
      /* A small set of authored shells explicitly keeps Settings available
         during Battle. The default contract remains hidden; opt in per game
         so the Battle utility stays owned by its active header and cannot
         leak through a prior Stage placement. */
      if (document.body?.dataset.wpBattleSettings === "visible") {
        if (host.parentElement !== header) header.append(host);
        host.hidden = false;
      } else {
        host.hidden = true;
      }
      return;
    }
    const untypedExternalReturn = [...screen.querySelectorAll(RETURN_SELECTORS.join(","))]
      .find((control) => visible(control) && !control.dataset.wpReturn);
    const externalReturn = firstVisible([`[data-wp-return="${type}"]`], screen)
      || untypedExternalReturn
      || (header.classList.contains(`wp-generated-${type}-header`)
        ? firstVisible([`[data-wp-return="${type}"]`], document)
        : null);
    const legacyHeader = externalReturn?.closest("header");
    if (!immutableSceneControls && externalReturn && !header.contains(externalReturn)) {
      externalReturn.hidden = false;
      externalReturn.classList.remove("is-hidden", "hidden");
      header.prepend(externalReturn);
    }
    if (legacyHeader && legacyHeader !== header && header.classList.contains("wp-generated-main-header")) {
      legacyHeader.classList.add("wp-shell-legacy-control");
    }
    if (!header.classList.contains("wp-generated-main-header")) {
      screen.querySelectorAll(".wp-generated-main-header").forEach((generatedHeader) => {
        if (generatedHeader !== header) removeGeneratedMainHeader(generatedHeader, header);
      });
      if (generatedTitle && !generatedTitle.isConnected) generatedTitle = null;
    }
    if (header.classList.contains("wp-generated-main-header")) {
      const sourceTitle = [...screen.querySelectorAll("h1")].find(visible);
      if (!generatedTitle) {
        generatedTitle = document.createElement("strong");
        generatedTitle.className = "wp-generated-main-title";
      }
      generatedTitle.textContent = sourceTitle?.textContent?.trim() || document.title.split(/[|\-]/)[0].trim();
      generatedTitle.setAttribute("aria-label", generatedTitle.textContent);
      if (generatedTitle.parentElement !== header) header.append(generatedTitle);
    }
    if (![...header.querySelectorAll("h1,h2,strong")].some((node) => visible(node) && !node.closest("[data-wp-shell-info],.wp-shell-settings,.wp-shell-return"))) {
      const sourceTitle = [...screen.querySelectorAll("h1,h2")].find((node) => visible(node) && !header.contains(node));
      if (!generatedTitle) {
        generatedTitle = document.createElement("strong");
        generatedTitle.className = "wp-generated-main-title";
      }
      generatedTitle.textContent = sourceTitle?.textContent?.trim() || document.title.split(/[|\-]/)[0].trim();
      generatedTitle.setAttribute("aria-label", generatedTitle.textContent);
      header.append(generatedTitle);
    }
    const canonicalTitle = [...header.querySelectorAll(".wp-generated-main-title,h1,h2,strong")].find((node) => visible(node) && !node.closest("[data-wp-shell-info],.wp-shell-settings,.wp-shell-return"));
    if (canonicalTitle && !canonicalTitle.closest(".wp-shell-settings,.wp-shell-return")) {
      const legacyTitleContainer = canonicalTitle.parentElement;
      canonicalTitle.classList.toggle("wp-shell-main-title", type === "main");
      const localizedTitle = type === "main" ? officialGameTitle() : "";
      if (localizedTitle && canonicalTitle.textContent?.trim() !== localizedTitle) {
        canonicalTitle.dataset.runtimeLocalize = "off";
        canonicalTitle.textContent = localizedTitle;
      }
      if (canonicalTitle.parentElement !== header) header.append(canonicalTitle);
      if (
        type === "stage"
        && document.body.dataset.wpGameId === "animal-cratebound"
        && legacyTitleContainer
        && legacyTitleContainer !== header
      ) {
        const stageSummary = legacyTitleContainer.querySelector("#stageSummary,.stage-summary,[data-wp-stage-summary]");
        if (stageSummary) {
          stageSummary.classList.add("wp-stage-header-action");
          stageSummary.dataset.wpStageSummary = "";
          header.append(stageSummary);
        }
      }
      if (
        legacyTitleContainer
        && legacyTitleContainer !== header
        && !legacyTitleContainer.querySelector("button,a,input,select,textarea")
      ) {
        legacyTitleContainer.classList.add("wp-shell-legacy-control");
        legacyTitleContainer.setAttribute("aria-hidden", "true");
      }
    }
    if (header !== currentHeader || host.parentElement !== header) {
      currentHeader?.classList.remove("wp-shell-header", "wp-main-shell-header", "wp-stage-shell-header");
      currentHeader = header;
      header.classList.add("wp-shell-header", type === "stage" ? "wp-stage-shell-header" : "wp-main-shell-header");
      header.append(host);
      setOpen(false);
    }
    // Return controls belong permanently to their owning scene. Reassert the
    // identity synchronously on every placement so a prior scene can never
    // leak its arrow/logo contract into Main or Stage.
    const ownedReturn = first(RETURN_SELECTORS, header);
    if (ownedReturn && !immutableSceneControls) ownedReturn.dataset.wpReturn = type;
    normalizeReturn(header);
    if (type === "stage") {
      const helpAction = screen.querySelector("#helpBtn,#stageHelpBtn");
      if (helpAction && !popover.contains(helpAction)) {
        helpAction.classList.add("wp-shell-settings-extra");
        popover.append(helpAction);
      }
      const albumAction = screen.querySelector("#album");
      if (albumAction && albumAction.parentElement !== screen) {
        albumAction.classList.add("wp-stage-bottom-extra");
        screen.append(albumAction);
      }
    }
    if (type === "main") {
      const standardScreen = screen.matches?.(".wp-standard-main-screen")
        ? screen
        : screen.querySelector?.(".wp-standard-main-screen");
      const composition = standardScreen?.querySelector(
        ".wp-standard-main-composition",
      );
      restoreMainFlowLayout(standardScreen, composition);
    }
    host.dataset.screenOwner = type;
    host.hidden = false;
  }

  function init() {
    window.__weightPlayFrameAutoPhase = "init";
    normalizeMarketFiveSemantics();
    ensureStageSelectorRuntime();
    ensureStageV6Runtime();
    ensureLifecycleRuntime();
    ensureBattleCanvasRuntime();
    ensureGameInfoRuntime();
    build();
    ensureOfficialTitleRegistry().then(() => {
      applyOfficialGameTitle();
      window.dispatchEvent(new CustomEvent("weightplay:shell-sync"));
    });
    place();
    const placementWatchSelector = [
      ...MAIN_SELECTORS,
      ...STAGE_SELECTORS,
      ...BATTLE_SELECTORS,
      ...HEADER_SELECTORS,
      ...RETURN_SELECTORS,
      ...MAIN_START_SELECTORS,
      ...MAIN_POSTER_SELECTORS,
      "button[data-sound-toggle]",
      ".wp-shell-settings",
    ].join(",");
    const mutationAffectsPlacement = (record) => {
      if (record.target === document.body || record.target === document.documentElement) return true;
      if (record.type === "attributes") return record.target?.matches?.(placementWatchSelector) || false;
      return [...record.addedNodes, ...record.removedNodes].some((node) => node.nodeType === Node.ELEMENT_NODE
        && (node.matches?.(placementWatchSelector) || node.querySelector?.(placementWatchSelector)));
    };
    let placementFrame = 0;
    const observePlacement = () => observer.observe(document, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["hidden", "class", "data-screen"],
    });
    const schedulePlace = () => {
      if (placementFrame) return;
      placementFrame = requestAnimationFrame(() => {
        placementFrame = 0;
        observer.disconnect();
        place();
        observePlacement();
      });
    };
    const observer = new MutationObserver((records) => {
      if (records.some(mutationAffectsPlacement)) schedulePlace();
    });
    const syncPlace = () => {
      if (placementFrame) cancelAnimationFrame(placementFrame);
      placementFrame = 0;
      observer.disconnect();
      place();
      observePlacement();
    };
    observePlacement();
    let titleSyncQueued = false;
    const titleObserver = new MutationObserver((records) => {
      const titleChanged = records.some((record) => record.target === document.documentElement
        || record.target?.matches?.(OFFICIAL_TITLE_SELECTORS)
        || record.target?.parentElement?.matches?.(OFFICIAL_TITLE_SELECTORS));
      if (!titleChanged || titleSyncQueued) return;
      titleSyncQueued = true;
      queueMicrotask(() => {
        titleSyncQueued = false;
        applyOfficialGameTitle();
      });
    });
    titleObserver.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["lang"],
    });
    window.addEventListener("weightplay:shell-sync", syncPlace);
    document.addEventListener("change", (event) => {
      if (!event.target?.matches?.("select, [data-locale-select]")) return;
      setTimeout(() => {
        applyOfficialGameTitle();
        schedulePlace();
      }, 0);
    });
    window.addEventListener("resize", schedulePlace);
    window.addEventListener("load", schedulePlace, { once: true });
    setTimeout(schedulePlace, 0);
    if (!immutableSceneControls) {
      setTimeout(schedulePlace, 300);
      setTimeout(schedulePlace, 1000);
      setTimeout(schedulePlace, 1300);
      setTimeout(schedulePlace, 1800);
      setTimeout(schedulePlace, 3200);
      setTimeout(schedulePlace, 4800);
      let recoveryAttempts = 0;
      const recoveryTimer = setInterval(() => {
        schedulePlace();
        recoveryAttempts += 1;
        if (recoveryAttempts >= 20) clearInterval(recoveryTimer);
      }, 250);
    }
  }

  let initialized = false;
  let beginAttempts = 0;
  function bindOfficialDocumentTitle() {
    if (window.WeightPlayOfficialName) return;
    if (!document.documentElement.hasAttribute('data-wp-official-name')) return;
    const titleNode = document.querySelector('title');
    if (!titleNode) return;
    titleNode.dataset.runtimeLocalize = 'off';
    const sync = () => {
      const id = document.body?.dataset.wpGameId || location.pathname.match(/\/games\/([^/]+)/)?.[1];
      const name = window.WEIGHTPLAY_GAME_TITLES?.[id]?.[localeCode()];
      if (name) {
        const pageTitle = officialPageTitle(name);
        if (document.title !== pageTitle) document.title = pageTitle;
      }
    };
    // Observe only the one title and locale attribute, not the full page.
    const observer = new MutationObserver(sync);
    const connect = () => {
      observer.observe(titleNode, {childList:true,characterData:true,subtree:true});
      observer.observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
      sync();
    };
    connect();
    window.addEventListener('pagehide', () => observer.disconnect());
    window.addEventListener('pageshow', connect);
  }
  function begin() {
    window.__weightPlayFrameAutoPhase = "begin";
    if (initialized) return;
    if (document.querySelector('[data-wp-frame-root],[data-wp-game-shell-root]')) return;
    if (!document.body) {
      beginAttempts += 1;
      if (beginAttempts < 100) setTimeout(begin, 50);
      return;
    }
    initialized = true;
    bindOfficialDocumentTitle();
    init();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", begin, { once: true });
  }
  setTimeout(begin, 0);
  if (document.readyState !== "loading") begin();
  }
  window.WeightPlayScreenFrame = Object.freeze({ version: 7, mount, mountSlots, autoMountDocument, createSettings, createGroup, setItemCollectionStatus, showGet, showResultGet });
  queueMicrotask(autoMountDocument);
})();
