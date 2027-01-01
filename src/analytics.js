// BEGIN generated from src/lobby-data.js?wp-media=1dc0e5e0aa429c66 audiences.tabletopGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=ec5eb36553a98cb5
if (!window.__weightPlayTabletopGameIds) window.__weightPlayTabletopGameIds = new Set(["klondike-solitaire","spider-solitaire","freecell-solitaire","pyramid-solitaire","tripeaks-solitaire","golf-solitaire","yukon-solitaire","hearts","spades","gin-rummy","crazy-eights","cribbage","go-fish","war","speed","old-maid","casino","checkers","tic-tac-toe","peg-solitaire","reversi","four-in-a-row","chess","mahjong-solitaire","hearthloop","perchweave","harbor-stacks"]);
// END generated tabletop classification
// BEGIN generated from src/lobby-data.js?wp-media=1dc0e5e0aa429c66 audiences.castleBlockRewardExcludedGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=ec5eb36553a98cb5
if (!window.__weightPlayCastleBlockRewardExcludedGameIds) window.__weightPlayCastleBlockRewardExcludedGameIds = new Set(["animal-crownfall"]);
// END generated Castle Block reward exclusions
// BEGIN generated from src/lobby-data.js?wp-media=1dc0e5e0aa429c66 audiences.topicGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=ec5eb36553a98cb5
if (!window.__weightPlayTopicGameIds) window.__weightPlayTopicGameIds = new Set(["stamp-overprint","rally-darts","ember-rounds","folio-relay","rotation-crown","lightday-dispatch","glowtide-parade","last-quarter-relay","parcel-pact","sunshift-commons","traffic-jam-diner","robot-dog-showtime","flying-tram","smallwood-lives","gilded-gathering","tomorrow-share","rainline-chase","tidegate-relay","silicon-shift"]);
// END generated topic classification
(function () {
  if (window.WonderAnalytics) return;
  const config = window.WONDER_SITE?.analytics || {};
  const gaMeasurementId = config.gaMeasurementId || "";
  const productionHost = ["weightplay.com", "www.weightplay.com"].includes(
    String(location.hostname || "").toLowerCase().replace(/\.$/, ""),
  );
  const query = new URLSearchParams(location.search || "");
  const testContext = /(?:^|\/)(?:internal-test|preview|qa)(?:[./]|$)/i.test(location.pathname)
    || ["preview", "trial", "qa", "test", "lobbyPreview", "lobby-preview"].some((key) => query.has(key))
    || window.parent !== window;
  let analyticsEnabled = config.enabled !== false;
  const preference = "wp.analytics.v1";
  const kidsPage = /(?:^|\/)kids(?:\/|$)/i.test(location.pathname)
    || document.body?.dataset?.audience === "kids"
    || document.querySelector('meta[name="weightplay-audience"]')?.content === "kids";
  function choice(requireGameStats = false) {
    if (kidsPage || window.navigator?.globalPrivacyControl === true || window.__wpAnalyticsChoiceDenied) return "deny";
    try {
      if (String(document.cookie).split(";").some(part => part.trim() === "wp_analytics_denied=1") ||
          sessionStorage.getItem("wp.analytics.denied") === "1") return "deny";
      const value = localStorage.getItem(preference);
      if (value == null) return "pending";
      if (value === "deny" || value === "allow") return "deny"; // Undated legacy grants require renewal.
      const record = JSON.parse(value);
      if (!Number.isSafeInteger(record?.at) || !["allow", "deny"].includes(record.value)) return "deny";
      if (requireGameStats && record.gameStats !== true) return "deny";
      const age = Date.now() - record.at;
      return age >= 0 && age < 180 * 86400000 ? record.value : "deny";
    }
    catch { return "deny"; }
  }
  let consent = choice();
  let limitedGame = false;
  const eligible = () => Boolean(gaMeasurementId) && productionHost && !testContext && !kidsPage
    && analyticsEnabled && config.enabled !== false && !window[`ga-disable-${gaMeasurementId}`];
  const googleAnalyticsEnabled = () => eligible() && consent === "allow";
  const storageConsent = () => ({
    analytics_storage: consent === "allow" ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  if (gaMeasurementId && (!productionHost || testContext)) window[`ga-disable-${gaMeasurementId}`] = true;
  const debug = config.debug !== false;
  const countKey = "wonderAnalyticsCounts";
  let lifecycleOwner = false;
  let roundClearReported = false;
  // Optional lifecycle consumers may snapshot first-clear eligibility per run.
  // Legacy consumers remain eligible unless they explicitly opt out.
  let roundRewardEligible = true;
  let roundEligibilitySnapshotActive = false;
  let activeStageId = null;
  let pendingStageId = null;
  const privacySafeKeys = new Set([
    "game_id", "game_version", "interface_version", "locale", "viewport_bucket", "input_type",
    "screen", "arena", "from", "entry", "action", "tool", "outcome", "to_locale", "snapshot",
    "tracking_version", "time_model", "screen_time_sec", "active_play_time_sec",
  ]);
  const privacySafeToken = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;

  function loadCounts() {
    try {
      const value = JSON.parse(localStorage.getItem(countKey));
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  }
  function saveLocalCount(name) {
    const counts = loadCounts();
    counts[name] = (Number(counts[name]) || 0) + 1;
    try { localStorage.setItem(countKey, JSON.stringify(counts)); } catch { /* Optional storage. */ }
  }
  // Read each event's route metadata lazily: the script may load before body.
  function routeVersions() {
    const data = document.body?.dataset;
    const game = data?.wpGameVersion || document.querySelector('meta[name="weightplay-game-version"]')?.content;
    const ui = data?.wpInterfaceVersion || document.querySelector('meta[name="weightplay-interface-version"]')?.content;
    return {
      game_version: /^v?\d{1,12}$/.test(game || "") ? game : undefined,
      interface_version: /^\d{1,6}(?:\.\d{1,6})?$/.test(ui || "") ? ui : document.documentElement.dataset.wpSharedInterface || "unknown",
    };
  }
  function emit(name, payload) {
    if (!analyticsEnabled || config.enabled === false) return;
    try {
      if (name === "game_complete" || name === "castle_first_clear_reward") {
        const route = location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1];
        if (route && payload.game_id === route) {
          const versions = routeVersions();
          if (versions.game_version) payload.game_version = versions.game_version;
          if (/^\d{1,6}(?:\.\d{1,6})?$/.test(versions.interface_version)) payload.interface_version = versions.interface_version;
        }
      }
      saveLocalCount(name);
      if (googleAnalyticsEnabled() && typeof window.gtag === "function") window.gtag("event", name, payload);
      else if (limitedGame && eligible() && choice() === "pending" && typeof window.gtag === "function") {
        // No arbitrary parameters, identifiers, rewards or historical replay.
        const field = name === "game_play_time" ? "active_play_time_sec"
          : name === "game_screen_time" ? "screen_time_sec" : null;
        if (name === "game_start" || (field && Number.isFinite(payload[field]) &&
            payload[field] > 0 && payload[field] <= 86400)) {
          window.gtag("event", name, { measurement_mode: "limited",
            ...(field ? { [field]: payload[field] } : {}), send_to: gaMeasurementId });
        }
      }
      if (debug) console.info("[WonderAnalytics]", name, payload);
    } catch { /* Analytics must never interrupt a game. */ }
  }
  function rememberActualGameStart(name, params = {}) {
    if (name !== "game_start" || testContext) return;
    const routeId = location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1];
    const gameId = String(params.game_id || routeId || "");
    if (!/^[a-z0-9][a-z0-9-]{1,63}$/i.test(gameId)) return;
    try {
      const saved = JSON.parse(localStorage.getItem("weightplayRecentGames") || "[]");
      const recent = Array.isArray(saved) ? saved.filter((id) => typeof id === "string" && id !== gameId) : [];
      localStorage.setItem("weightplayRecentGames", JSON.stringify([gameId, ...recent].slice(0, 8)));
    } catch { /* Recent history is optional and local only. */ }
  }
  const scheduleCastleNotice=window.__weightPlayScheduleCastleNotice ||= (g,c,notify)=>{
   const pending=window.__weightPlayCastleQueuedNotices ||= new Map();
   const entry={dismissed:false},list=pending.get(g)||new Set();
   list.add(entry);pending.set(g,list);
   const finish=()=>{list.delete(entry);if(!list.size)pending.delete(g)};
   if(!globalThis.navigator?.locks?.request){finish();return}
   void navigator.locks.request("weightplay-castle-v1",()=>{
    const key="weightplayCastleNoticesV1",id=g+":"+c;
    const saved=JSON.parse(localStorage.getItem(key)||"{}");
    if(!saved||typeof saved!=="object"||Array.isArray(saved)||Object.hasOwn(saved,id))return;
    saved[id]=true;
    const raw=JSON.stringify(saved);localStorage.setItem(key,raw);
    if(localStorage.getItem(key)!==raw)return;
    notify(entry.dismissed);
   }).catch(()=>{}).finally(finish);
  };
  function announceCastleReward(detail) {
    const notify = () => window.dispatchEvent(new CustomEvent("weightplay:castle-reward", { detail }));
    if (window.WeightPlayCastle) notify();
    else {
      const pending = window.__weightPlayCastlePendingNotices ||= new Map();
      const notices = pending.get(detail.gameId) || new Set();
      const ready = () => { notices.delete(ready); if (!notices.size) pending.delete(detail.gameId); notify(); };
      notices.add(ready); pending.set(detail.gameId, notices);
      window.addEventListener("weightplay:castle-ready", ready, { once: true });
    }
  }
  function reportedStageId(params = {}) {
    return params.stage_id ?? params.level_id ?? params.stage ?? params.level ?? params.room_id ?? params.room ?? params.floor_id ?? params.floor ?? params.chapter_id ?? params.chapter ?? params.start_stage;
  }
  function rememberStageId(params = {}) {
    const stageId = reportedStageId(params);
    if ((typeof stageId === "string" || typeof stageId === "number") && String(stageId).trim()) {
      activeStageId = stageId;
      if (!params.tracking_version) pendingStageId = stageId;
    }
  }
  function beginReportedRound(name, params = {}) {
    roundClearReported = false;
    if (!roundEligibilitySnapshotActive && !params.tracking_version) roundRewardEligible = true;
    const stageId = reportedStageId(params);
    if ((typeof stageId === "string" || typeof stageId === "number") && String(stageId).trim()) rememberStageId(params);
    else if (name === "game_start" && !params.tracking_version) { activeStageId = null; pendingStageId = null; }
  }
  // Domain-separated, local-only collections. A completion reaches exactly
  // one domain through a canonical lobby launch marker; no collection balance
  // can be exchanged with the Block World store or the global wallet.
  const collectionDomainConfig = {
    // A read-only projection of completed stages. Never issue a second reward.
    "first-person": { derived: true, fresh: () => ({ eventGames: [], counts: {} }) },
    tabletop: { key: "weightplayTabletopCollectionV1", version: 1, fresh: () => ({ version: 1, eventIds: [], eventGames: [], equipped: {} }) },
    kids: { key: "weightplayKidsStickerAlbumV1", version: 1, fresh: () => ({ version: 1, eventIds: [], eventGames: [], layout: { pages: [{ pageId: "meadow", stickers: [], decorationId: null }, { pageId: "stars", stickers: [], decorationId: null }] } }) },
    topics: { key: "weightplayTopicsCollectionV1", version: 1, fresh: () => ({ version: 1, eventIds: [], eventGames: [] }) },
  };
  const collectionModules = new Map();
  const collectionStrings = {
    en: { tabletop: "Open tabletop collection", kids: "Open animal sticker album", notice: "Collection progress saved. Open your collection to see what is new." },
    "zh-Hant": { tabletop: "打開棋室收藏櫃", kids: "打開動物貼紙冊", notice: "收藏進度已儲存，打開收藏查看新內容。" },
    "zh-Hans": { tabletop: "打开棋室收藏柜", kids: "打开动物贴纸册", notice: "收藏进度已保存，打开收藏查看新内容。" },
    ja: { tabletop: "テーブルゲームのコレクション", kids: "どうぶつシールアルバムを開く", notice: "コレクションの進行状況を保存しました。新しい内容を確認しましょう。" },
    ko: { tabletop: "테이블 게임 컬렉션 열기", kids: "동물 스티커 앨범 열기", notice: "수집 진행 상황을 저장했어요. 새 항목을 확인해 보세요." },
    es: { tabletop: "Abrir colección de mesa", kids: "Abrir álbum de pegatinas", notice: "Progreso guardado. Abre tu colección para ver las novedades." },
    "pt-BR": { tabletop: "Abrir coleção de mesa", kids: "Abrir álbum de adesivos", notice: "Progresso salvo. Abra a coleção para ver as novidades." },
    fr: { tabletop: "Ouvrir la collection de table", kids: "Ouvrir l’album d’autocollants", notice: "Progression enregistrée. Ouvrez votre collection pour voir les nouveautés." },
    de: { tabletop: "Tischspiel-Sammlung öffnen", kids: "Tierstickeralbum öffnen", notice: "Fortschritt gespeichert. Öffne deine Sammlung für Neuigkeiten." },
    it: { tabletop: "Apri la collezione da tavolo", kids: "Apri l’album di adesivi", notice: "Progressi salvati. Apri la collezione per vedere le novità." },
    ru: { tabletop: "Открыть коллекцию настольных игр", kids: "Открыть альбом с наклейками", notice: "Прогресс сохранён. Откройте коллекцию, чтобы увидеть новое." },
    hi: { tabletop: "टेबलटॉप संग्रह खोलें", kids: "जानवरों का स्टिकर एल्बम खोलें", notice: "प्रगति सहेजी गई। नया देखने के लिए संग्रह खोलें।" },
    ar: { tabletop: "افتح مجموعة ألعاب الطاولة", kids: "افتح ألبوم ملصقات الحيوانات", notice: "حُفظ التقدم. افتح المجموعة لرؤية الجديد." },
  };
  const collectionLocale = () => {
    const value = window.WonderI18n?.actualLocale?.() || window.WonderI18n?.locale?.() || document.documentElement.lang || "en";
    if (collectionStrings[value]) return value;
    const lower = String(value).toLowerCase();
    return lower.startsWith("zh") ? (lower.includes("hans") || lower.includes("cn") ? "zh-Hans" : "zh-Hant") : lower.startsWith("pt") ? "pt-BR" : collectionStrings[lower] ? lower : "en";
  };
  const topicCollectionLabels = { en:"Open the story collection", "zh-Hant":"打開熱梗故事集", "zh-Hans":"打开热梗故事集", ja:"話題のストーリー集を開く", ko:"화제의 이야기 모음 열기", es:"Abrir colección de historias", "pt-BR":"Abrir coleção de histórias", fr:"Ouvrir la collection d’histoires", de:"Geschichtensammlung öffnen", it:"Apri la raccolta di storie", ru:"Открыть коллекцию историй", hi:"कहानियों का संग्रह खोलें", ar:"افتح مجموعة القصص" };
  function emptyCollection(domain) { return collectionDomainConfig[domain].fresh(); }
  function readCollection(domain) {
    if (collectionDomainConfig[domain]?.derived) return collectionModules.get(domain)?.readProgress() ?? emptyCollection(domain);
    const spec = collectionDomainConfig[domain];
    try {
      const value = JSON.parse(localStorage.getItem(spec.key) || "null");
      if (!value || value.version !== spec.version || !Array.isArray(value.eventIds) || !Array.isArray(value.eventGames)) return emptyCollection(domain);
      const state = { ...emptyCollection(domain), ...value, version: spec.version };
      state.eventIds = [...new Set(value.eventIds.filter(x => typeof x === "string" && x.length <= 192))].slice(-256);
      state.eventGames = [...new Set(value.eventGames.filter(x => typeof x === "string" && /^[a-z0-9][a-z0-9-]{0,63}$/i.test(x)))].slice(0, 256);
      if (domain === "tabletop") state.equipped = value.equipped && typeof value.equipped === "object" ? value.equipped : {};
      if (domain === "kids") state.layout = normalizeAlbumLayout(value.layout);
      return state;
    } catch { return emptyCollection(domain); }
  }
  function normalizeAlbumLayout(value) {
    const source = value && Array.isArray(value.pages) ? value.pages : [];
    const defaults = collectionDomainConfig.kids.fresh().layout.pages;
    const pages = defaults.map((fallback, index) => {
      const page = source.find(item => item?.pageId === fallback.pageId) || source[index] || fallback;
      const stickers = Array.isArray(page?.stickers) ? page.stickers.slice(0, 5).filter(sticker =>
        typeof sticker?.itemId === "string" && /^kids:sticker:[a-z0-9-]{1,48}$/.test(sticker.itemId))
        .map(sticker => ({ itemId: sticker.itemId, x: Math.max(5, Math.min(95, Number(sticker.x) || 50)), y: Math.max(10, Math.min(88, Number(sticker.y) || 50)), rotation: Math.max(-20, Math.min(20, Number(sticker.rotation) || 0)) })) : [];
      return { pageId: fallback.pageId, stickers, decorationId: ["kids:decor:stars", "kids:decor:meadow"].includes(page?.decorationId) ? page.decorationId : null };
    });
    return { pages };
  }
  async function withCollectionLock(domain, action) {
    const lockName = `weightplay-collection-${domain}-v1`;
    if (navigator.locks?.request) return navigator.locks.request(lockName, action);
    const lockKey = "weightplayCollectionTxnLockV1", token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    let acquired = false;
    for (let attempt = 0; attempt < 90; attempt += 1) {
      try {
        const current = JSON.parse(localStorage.getItem(lockKey) || "null");
        if (!current || Number(current.expires) < Date.now()) {
          localStorage.setItem(lockKey, JSON.stringify({ token, domain, expires: Date.now() + 4000 }));
          acquired = JSON.parse(localStorage.getItem(lockKey) || "null")?.token === token;
          if (acquired) break;
        }
      } catch { throw new Error("collection-storage-unavailable"); }
      await new Promise(resolve => setTimeout(resolve, 18 + Math.floor(Math.random() * 24)));
    }
    if (!acquired) throw new Error("collection-lock-timeout");
    try { return await action(); }
    finally { try { if (JSON.parse(localStorage.getItem(lockKey) || "null")?.token === token) localStorage.removeItem(lockKey); } catch { /* Keep saved collection state; stale lease expires. */ } }
  }
  function unlockedCollectionIds(domain, state = readCollection(domain)) {
    const module = collectionModules.get(domain), count = state.eventGames.length;
    if (collectionDomainConfig[domain]?.derived) return module?.unlocked(state) || [];
    if (domain === "topics" && module?.collected && currentLobbyDomain() === domain) return module.collected(state);
    return module ? module.items.filter(item => domain === "topics" ? item.unlock?.kind === "gameClear" && state.eventGames.includes(item.gameId) : item.unlock?.kind === "uniqueGames" && count >= Number(item.unlock.count)).map(item => item.id) : [];
  }
  async function writeCollection(domain, mutate) {
    if (collectionDomainConfig[domain]?.derived) return false;
    return withCollectionLock(domain, async () => {
      const spec = collectionDomainConfig[domain];
      const state = readCollection(domain);
      const outcome = mutate(state);
      if (outcome === false) return false;
      try { localStorage.setItem(spec.key, JSON.stringify(state)); }
      catch { return false; }
      window.dispatchEvent(new CustomEvent("WeightPlayCollectionsUpdated", { detail: { domain } }));
      return state;
    });
  }
  function registerCollectionModule(module) {
    if (!module || !collectionDomainConfig[module.id] || !Array.isArray(module.items) || typeof module.render !== "function") return false;
    if (collectionDomainConfig[module.id].derived && (typeof module.readProgress !== "function" || typeof module.unlocked !== "function")) return false;
    if (module.items.some(item => !item.id?.startsWith(`${module.id}:`) || (module.id === "topics" ? item.unlock?.kind !== "gameClear" || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(item.gameId || "") : item.unlock?.kind !== "uniqueGames" || !Number.isInteger(Number(item.unlock.count))))) return false;
    collectionModules.set(module.id, module);
    ensureCollectionLauncher();
    window.dispatchEvent(new Event("WeightPlayCollectionsReady"));
    return true;
  }
  const collectionScriptPromises = new Map();
  function ensureCollectionModule(domain) {
    if (collectionModules.has(domain)) return Promise.resolve(collectionModules.get(domain));
    if (!collectionDomainConfig[domain]) return Promise.resolve(null);
    if (collectionScriptPromises.has(domain)) return collectionScriptPromises.get(domain);
    const promise = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = `/src/${domain}-collection.js?v=20261214-halls4`;
      script.async = true; script.dataset.weightplayCollectionModule = domain;
      script.onload = () => resolve(collectionModules.get(domain) || null);
      script.onerror = () => resolve(null);
      document.head.append(script);
    });
    collectionScriptPromises.set(domain, promise);
    promise.then(loaded => { if (!loaded) collectionScriptPromises.delete(domain); });
    return promise;
  }
  function currentLobbyDomain() {
    if (!document.body?.classList.contains("lobby-page")) return null;
    const audience = document.body.dataset.audience;
    if (audience === "kids") return "kids";
    // The tabletop module may be loaded for the whole General lobby, but its
    // launcher and modal belong only to the Cards & Board hall.
    const requestedHall = new URLSearchParams(location.search).get("hall");
    const hall = document.body.dataset.gameHall || (requestedHall === "tabletop" || requestedHall === "topics" || requestedHall === "first-person" ? requestedHall : "games");
    return audience === "general" && (hall === "tabletop" || hall === "topics" || hall === "first-person") ? hall : null;
  }
  function publicLobbyGame(id) {
    const lobby = window.WONDER_LOBBY, game = lobby?.games?.find(value => value?.id === id);
    return Boolean(game && game.status === "playable" && !game.internalOnly);
  }
  function topicGameIds() {
    const lobby = window.WONDER_LOBBY;
    return new Set(lobby?.audiences?.topicGameIds || lobby?.topicGameIds || window.__weightPlayTopicGameIds || []);
  }
  function hallAtLaunch(surface, gameId) {
    if (topicGameIds().has(gameId)) return "topic";
    const topicSurface = surface?.closest?.('[data-topic-hall], [data-hall="topic"], [data-hall-tab="topic"], [data-hall-tab="topics"], [data-hall="topics"], [data-topic-game], .topic-hall, .hot-meme-hall');
    if (topicSurface) return "topic";
    const lobby = window.WONDER_LOBBY;
    const general = new Set(lobby?.audiences?.generalGameIds || []);
    const tabletop = new Set(lobby?.audiences?.tabletopGameIds || []);
    if (document.body.dataset.audience === "kids") return publicLobbyGame(gameId) && !general.has(gameId) && !tabletop.has(gameId) ? "kids" : "ineligible";
    if (!publicLobbyGame(gameId) || !general.has(gameId)) return "ineligible";
    return tabletop.has(gameId) ? "tabletop" : "general";
  }
  function recordLobbyLaunch(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest?.('a[href*="/games/"]');
    const storyLink = anchor?.closest?.('[data-wp-topic-game-id]');
    const card = event.target.closest?.('#gameGrid > [data-game-id]');
    const grid = document.querySelector("#gameGrid");
    const surface = card || anchor?.closest?.('#gameGrid > [data-game-id]');
    const storyGameId = storyLink?.dataset.wpTopicGameId;
    const validStoryLink = currentLobbyDomain() === "topics" && collectionDialog?.contains(storyLink) && topicGameIds().has(storyGameId) && publicLobbyGame(storyGameId) && collectionModules.get("topics")?.items.some(item => item.gameId === storyGameId);
    const linked = anchor?.dataset?.wpTabletopGameId || anchor?.dataset?.wpKidsGameId || anchor?.dataset?.wpExplorerGameId;
    const validLink = linked && collectionDialog?.contains(anchor) && publicLobbyGame(linked) && (
      (currentLobbyDomain() === "tabletop" && window.WONDER_LOBBY?.audiences?.tabletopGameIds?.includes(linked)) ||
      (currentLobbyDomain() === "kids" && hallAtLaunch(anchor, linked) === "kids") ||
      (currentLobbyDomain() === "first-person" && window.WeightPlayGameGenres?.matches(linked, "First Person"))
    );
    if (!grid || !(validLink || validStoryLink || (surface ? grid.contains(surface) : anchor && grid.contains(anchor)))) return;
    const gameId = validLink ? linked : validStoryLink ? storyGameId : surface?.dataset.gameId || anchor?.closest?.('[data-game-id]')?.dataset.gameId || new URL(anchor.href, location.href).pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1];
    if (!gameId) return;
    const lobbyGame = window.WONDER_LOBBY?.games?.find(value => value?.id === gameId);
    const rawPath = anchor?.href || lobbyGame?.href;
    if (!rawPath) return;
    let path;
    try {
      const target = new URL(rawPath, document.baseURI);
      if (target.origin !== location.origin) return;
      const localized = window.WonderI18n?.localizedPath?.(window.WonderI18n.actualLocale(), `${target.pathname}${target.search}${target.hash}`) || `${target.pathname}${target.search}${target.hash}`;
      path = new URL(localized, target.origin).pathname.replace(/\/+$/, "") + "/";
    } catch { return; }
    if (path.match(/(?:^|\/)games\/([^/]+)\/$/i)?.[1] !== gameId) return;
    const domain = hallAtLaunch(surface || anchor, gameId);
    try {
      if (domain === "ineligible") { sessionStorage.removeItem("weightplayCollectionLaunchV1"); return; }
      sessionStorage.setItem("weightplayCollectionLaunchV1", JSON.stringify({ version: 1, domain, gameId, path, launchedAt: Date.now() }));
    } catch { /* An unavailable launch marker means this completion earns no collection progress. */ }
  }
  function currentLaunchDomain(gameId) {
    try {
      const marker = JSON.parse(sessionStorage.getItem("weightplayCollectionLaunchV1") || "null");
      const currentPath = location.pathname.replace(/\/+$/, "") + "/";
      const routeId = window.WONDER_SITE?.gameIdFromPath?.(location.pathname) || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
      const query = new URLSearchParams(location.search || "");
      if (["preview", "trial", "qa", "test"].some(key => query.has(key)) || marker?.version !== 1 || marker.gameId !== gameId || marker.gameId !== routeId || marker.path !== currentPath || Date.now() - Number(marker.launchedAt) > 8 * 60 * 60 * 1000) return null;
      return ["tabletop", "kids", "general", "topic"].includes(marker.domain) ? marker.domain : null;
    } catch { return null; }
  }
  async function recordCollectionCompletion(domain, gameId, completionId) {
    const config = collectionDomainConfig[domain];
    if (!config || !/^[a-z0-9][a-z0-9-]{0,63}$/i.test(gameId) || !completionId) return { credited: false, reason: "invalid" };
    await ensureCollectionModule(domain);
    const eventId = `collection-v1:${domain}:${gameId}:first-clear`;
    const priorState = readCollection(domain), previous = priorState.eventGames.length;
    const saved = await writeCollection(domain, state => {
      if (state.eventIds.includes(eventId) || state.eventGames.includes(gameId)) return false;
      state.eventIds.push(eventId); state.eventGames.push(gameId);
      if (domain === "kids") state.layout = normalizeAlbumLayout(state.layout);
      return true;
    });
    if (!saved) return { credited: false, reason: "duplicate-or-storage-unavailable" };
    const previousState = { ...saved, eventGames: saved.eventGames.slice(0, previous) };
    const thresholdReached = unlockedCollectionIds(domain, saved).length > unlockedCollectionIds(domain, previousState).length;
    const detail = { domain, gameId, completionId, eventId, progress: saved.eventGames.length, newItem: thresholdReached };
    window.dispatchEvent(new CustomEvent("weightplay:collection-earned", { detail }));
    return { credited: true, eventId, progress: saved.eventGames.length, newItem: thresholdReached };
  }
  async function saveCollectionEquipment(domain, patch) {
    if (domain !== "tabletop" || !patch || typeof patch !== "object") return false;
    const module = collectionModules.get(domain);
    const allowed = new Map((module?.items || []).map(item => [item.id, item.type]));
    const entries = Object.entries(patch);
    if (!entries.length || entries.length > 2 || !entries.every(([slot, id]) => ["cardBack", "table"].includes(slot) && typeof id === "string" && allowed.get(id) === slot)) return false;
    const saved = await writeCollection(domain, state => {
      // Both slots must still be unlocked when the storage lock is granted.
      const ids = new Set(unlockedCollectionIds(domain, state));
      if (!entries.every(([, id]) => ids.has(id))) return false;
      state.equipped = { ...state.equipped, ...Object.fromEntries(entries) };
    });
    if (saved) window.dispatchEvent(new CustomEvent("WeightPlayTabletopThemeChanged", { detail: saved.equipped }));
    return Boolean(saved);
  }
  async function saveKidsAlbumLayout(layout) {
    const allowed = new Set(unlockedCollectionIds("kids"));
    const next = normalizeAlbumLayout(layout);
    for (const page of next.pages) {
      const unique = new Set();
      for (const sticker of page.stickers) {
        if (!allowed.has(sticker.itemId) || unique.has(sticker.itemId)) return false;
        unique.add(sticker.itemId);
      }
      if (page.decorationId && !allowed.has(page.decorationId)) return false;
    }
    return Boolean(await writeCollection("kids", state => { state.layout = next; }));
  }
  function showCollectionNotice(domain, text) {
    const old = document.querySelector("[data-wp-collection-notice]"); old?.remove();
    const node = document.createElement("div");
    node.dataset.wpCollectionNotice = domain; node.setAttribute("role", "status"); node.setAttribute("aria-live", "polite");
    node.textContent = text; Object.assign(node.style, { position: "fixed", zIndex: "1200", insetInline: "max(12px,env(safe-area-inset-left))", bottom: "max(12px,env(safe-area-inset-bottom))", maxWidth: "min(520px,calc(100vw - 24px))", marginInline: "auto", padding: "14px 18px", borderRadius: "14px", background: domain === "kids" ? "#fff0a9" : "#302216", color: domain === "kids" ? "#263b28" : "#fff0dc", boxShadow: "0 8px 30px #0005", font: "600 16px/1.4 system-ui,sans-serif" });
    document.body.append(node); setTimeout(() => node.remove(), 6500);
  }
  function refreshTabletopTheme() {
    if (!document.body || !/(?:^|\/)games\/[^/]+\/?$/i.test(location.pathname)) return;
    const gameId = window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
    if (currentLaunchDomain(gameId) !== "tabletop") return;
    const state = readCollection("tabletop"), equipped = state.equipped || {};
    document.body.dataset.wpCollectionTable = equipped.table || "";
    document.body.dataset.wpCollectionCardBack = equipped.cardBack || "";
    document.body.classList.add("wp-collection-active");
    if (!document.querySelector("[data-weightplay-tabletop-bridge]")) {
      const script = document.createElement("script"); script.src = "/src/tabletop-collection-bridge.js?v=20261002-collections-v2&wp-media=b539beb8009a8325"; script.dataset.weightplayTabletopBridge = "true"; script.async = true; document.head.append(script);
    } else window.WeightPlayTabletopThemeBridge?.refresh?.();
  }
  let collectionDialog, collectionDialogContent, collectionOpener, collectionDomain, collectionHistoryState = false;
  function updateCollectionLauncher(entry, module, locale) {
    const state = readCollection(module.id);
    const { title, count, total, image, detail } = module.entrySummary(entry, { locale, state });
    const button = entry.querySelector("button");
    const [emblem, label, progress] = button.children;
    emblem.replaceChildren(image);
    label.textContent = title;
    progress.textContent = count + "/" + total;
    button.setAttribute("aria-label", [title, progress.textContent, detail].filter(Boolean).join(" · "));
    button.title = detail || title;
  }
  function ensureCollectionLauncher() {
    const domain = currentLobbyDomain(), module = domain && collectionModules.get(domain);
    const grid = document.querySelector("#gameGrid");
    const existing = document.querySelector("[data-weightplay-collection-entry]");
    if (domain && !module) ensureCollectionModule(domain).then(loaded => { if (loaded) { ensureCollectionLauncher(); syncCollectionHistory(); } });
    if (collectionDomain && collectionDomain !== domain) {
      closeCollection(false);
      discardInvalidCollectionHistory();
    }
    if (!domain || !module || !grid) {
      existing?.remove();
      return;
    }
    if (existing?.dataset.weightplayCollectionEntry === domain) {
      updateCollectionLauncher(existing, module, collectionLocale());
      return;
    }
    existing?.remove();
    const locale = collectionLocale(), copy = collectionStrings[locale], entryLabel = module.label?.(locale) || (domain === "topics" ? topicCollectionLabels[locale] : copy[domain]), entry = document.createElement("section");
    entry.dataset.weightplayCollectionEntry = domain;
    entry.setAttribute("aria-label", entryLabel);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    const emblem = document.createElement("span");
    emblem.className = "wpc-entry-icon";
    emblem.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "wpc-entry-label";
    const progress = document.createElement("bdi");
    progress.dir = "ltr";
    const arrow = document.createElement("span");
    arrow.className = "wpc-entry-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "›";
    button.append(emblem, label, progress, arrow);
    button.addEventListener("click", () => openCollection(domain, button));
    entry.append(button);
    const discovery = document.querySelector("#discoverySnapshot");
    if (discovery?.parentNode) discovery.before(entry); else grid.before(entry);
    updateCollectionLauncher(entry, module, locale);
  }
  if (document.body && typeof MutationObserver !== "undefined") {
    new MutationObserver(ensureCollectionLauncher).observe(document.body, { attributes: true, attributeFilter: ["data-game-hall", "data-audience"] });
  }
  function trapCollectionFocus(event) {
    if (event.key === "Escape") { event.preventDefault(); closeCollection(true); return; }
    if (event.key !== "Tab" || !collectionDialog) return;
    const focusable = [...collectionDialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter(node => node.offsetParent !== null);
    if (!focusable.length) { event.preventDefault(); collectionDialog.focus(); return; }
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === collectionDialog)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  function openCollection(domain, opener, { historyMode = "push" } = {}) {
    if (!collectionModules.has(domain) || currentLobbyDomain() !== domain) return;
    if (!collectionDialog) {
      collectionDialog = document.createElement("div"); collectionDialog.className = "wpc-overlay"; collectionDialog.tabIndex = -1; collectionDialog.setAttribute("role", "dialog"); collectionDialog.setAttribute("aria-modal", "true");
      Object.assign(collectionDialog.style, { position: "fixed", inset: "0", zIndex: "1190", display: "grid", placeItems: "center", padding: "max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom))", background: "#090908d9", backdropFilter: "blur(5px)" });
      const panel = document.createElement("div"); panel.className = "wpc-panel"; Object.assign(panel.style, { width: "min(920px,100%)", maxHeight: "min(94dvh,900px)", overflow: "auto", borderRadius: "20px", outline: "none" });
      collectionDialogContent = document.createElement("div"); collectionDialogContent.className = "wpc-content"; panel.append(collectionDialogContent); collectionDialog.append(panel); document.body.append(collectionDialog);
      collectionDialog.addEventListener("keydown", trapCollectionFocus);
      collectionDialog.addEventListener("click", event => { if (event.target === collectionDialog) closeCollection(true); });
    }
    collectionDomain = domain; collectionOpener = opener || document.activeElement;
    collectionHistoryState = historyMode === "push" || (historyMode === "restore" && history.state?.weightplayCollectionPushed === true);
    try {
      if (historyMode === "push") history.pushState({ ...(history.state || {}), weightplayCollection: domain, weightplayCollectionPushed: true }, "", `${location.pathname}${location.search}#collection`);
      else if (historyMode === "direct") history.replaceState({ ...(history.state || {}), weightplayCollection: domain, weightplayCollectionPushed: false }, "", `${location.pathname}${location.search}#collection`);
    } catch { collectionHistoryState = false; }
    renderCollection(); collectionDialogContent.parentElement.scrollTop = 0; collectionDialog.hidden = false; collectionDialog.style.display = "grid";
    document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => {
      if (collectionDialog.hidden || collectionDomain !== domain) return;
      const first = collectionDialog.querySelector("button:not([disabled])");
      (first || collectionDialog).focus({ preventScroll: true });
    });
  }
  function renderCollection() {
    if (!collectionDomain || !collectionDialogContent) return;
    const module = collectionModules.get(collectionDomain); if (!module) return;
    const state = readCollection(collectionDomain), locale = collectionLocale(), rtl = locale === "ar";
    collectionDialogContent.replaceChildren();
    module.render(collectionDialogContent, {
      locale, rtl, state, progress: state.eventGames.length, unlockedIds: unlockedCollectionIds(collectionDomain, state),
      onEquip: patch => saveCollectionEquipment(collectionDomain, patch).then(ok => { if (ok) renderCollection(); return ok; }),
      onLayout: layout => saveKidsAlbumLayout(layout),
      onClose: () => closeCollection(true),
      announce: message => { const live = collectionDialogContent.querySelector("[data-wpc-live]"); if (live) live.textContent = String(message || ""); },
    });
    collectionDialog.setAttribute("aria-label", module.label?.(locale) || (collectionDomain === "topics" ? topicCollectionLabels[locale] : collectionStrings[locale][collectionDomain]));
  }
  function closeCollection(useHistory) {
    if (!collectionDialog || collectionDialog.hidden) return;
    if (useHistory && collectionHistoryState && history.state?.weightplayCollection) {
      collectionHistoryState = false; history.back(); return;
    }
    if (useHistory && location.hash === "#collection") discardInvalidCollectionHistory();
    collectionDialog.hidden = true; collectionDialog.style.display = "none"; document.documentElement.style.overflow = "";
    collectionDomain = null; collectionHistoryState = false;
    collectionOpener?.focus?.({ preventScroll: true }); collectionOpener = null;
  }
  function discardInvalidCollectionHistory() {
    if (location.hash !== "#collection") return;
    try {
      const state = { ...(history.state || {}) };
      delete state.weightplayCollection;
      delete state.weightplayCollectionPushed;
      history.replaceState(state, "", `${location.pathname}${location.search}`);
    } catch { /* The collection remains closed even if history is unavailable. */ }
    collectionHistoryState = false;
  }
  function syncCollectionHistory() {
    // Direct links may arrive before the localized catalog and genre registry.
    if (document.readyState === "loading") return;
    const domain = currentLobbyDomain();
    const requested = history.state?.weightplayCollection;
    if (location.hash === "#collection" && requested && requested === domain && collectionModules.has(domain)) {
      if (!collectionDialog || collectionDialog.hidden || collectionDomain !== domain) openCollection(domain, document.querySelector(`[data-weightplay-collection-entry="${domain}"] button`), { historyMode: "restore" });
      return;
    }
    if (collectionDialog && !collectionDialog.hidden) closeCollection(false);
    if (location.hash === "#collection" && domain && collectionModules.has(domain)) {
      openCollection(domain, document.querySelector(`[data-weightplay-collection-entry="${domain}"] button`), { historyMode: "direct" });
      return;
    }
    if (location.hash === "#collection" && !domain && document.body?.classList.contains("lobby-page")) discardInvalidCollectionHistory();
  }
  window.addEventListener("popstate", () => queueMicrotask(() => syncCollectionHistory()));
  window.addEventListener("hashchange", () => queueMicrotask(() => syncCollectionHistory()));
  // A direct #collection can load before the deferred lobby catalog. Refresh
  // once it is parsed so article titles and release-gated game links are current.
  document.addEventListener("DOMContentLoaded", () => {
    if (currentLobbyDomain()) ensureCollectionLauncher();
    if (document.body?.classList.contains("lobby-page")) syncCollectionHistory();
  }, { once: true });
  window.addEventListener("storage", event => {
    const domains = Object.entries(collectionDomainConfig).filter(([, value]) => event.key === value.key).map(([domain]) => domain);
    const active = currentLobbyDomain();
    if (active && (event.key === null || domains.includes(active) || event.key?.startsWith("weightplayCastleReceiptV1:") || event.key?.startsWith("weightplayCastleObservationV1:") || collectionModules.get(active)?.sources?.includes(event.key))) {
      ensureCollectionLauncher();
      if (active === collectionDomain) renderCollection();
    }
    if (event.key === "weightplayCollectionLaunchV1") refreshTabletopTheme();
  });
  window.addEventListener("WeightPlayCollectionsUpdated", () => { if (currentLobbyDomain()) ensureCollectionLauncher(); });
  window.addEventListener("pageshow", event => {
    if (!event.persisted || !currentLobbyDomain()) return;
    ensureCollectionLauncher();
    if (collectionDomain) renderCollection();
  });
  window.addEventListener("WeightPlayTabletopThemeChanged", refreshTabletopTheme);
  function loadCollectionModules() {
    if (document.body?.classList.contains("lobby-page")) {
      const domain = currentLobbyDomain();
      if (domain) ensureCollectionModule(domain).then(() => { ensureCollectionLauncher(); syncCollectionHistory(); });
      return;
    }
    const gameId = window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
    const domain = currentLaunchDomain(gameId);
    if (domain === "tabletop" || domain === "kids" || domain === "topic") ensureCollectionModule(domain === "topic" ? "topics" : domain).then(() => { if (domain === "tabletop") refreshTabletopTheme(); });
  }
  window.WeightPlayCollections = Object.freeze({
    register: registerCollectionModule,
    read: readCollection,
    unlockedIds: unlockedCollectionIds,
    saveEquipment: saveCollectionEquipment,
    saveAlbumLayout: saveKidsAlbumLayout,
  });
  window.addEventListener("click", recordLobbyLaunch, { capture: true });
  loadCollectionModules();
  function isSuccessfulOutcome(outcome) {
    return ["complete", "win", "won", "success", "victory", "clear"].includes(String(outcome || "").toLowerCase());
  }
  function awardCompletedRound(params = {}) {
    if (roundClearReported) return { credited: false, reason: "already-reported-this-round" };
    roundClearReported = true;
    if (!roundRewardEligible) return { credited: false, reason: "round-reward-ineligible" };
    const gameId = String(params.game_id || params.gameId || window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "").trim();
    const routeGameId = window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
    if (!routeGameId || gameId.toLowerCase() !== routeGameId.toLowerCase()) return { credited: false, reason: "route-game-mismatch" };
    const stageId = reportedStageId(params);
    const normalized = stageId == null && activeStageId != null ? { ...params, stage_id: activeStageId } : params;
    const completionId = stageId == null ? "first-completion" : `stage-${String(stageId).toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 54).replace(/^stage-/, "")}`;
    if (["stage-endless", "stage-infinite", "stage-survival"].includes(completionId)) return { credited: false, reason: "non-stage-clear" };
    const domain = currentLaunchDomain(gameId);
    if (domain === "tabletop" || domain === "kids") {
      recordCollectionCompletion(domain, gameId, completionId).then(result => {
        if (result.credited && result.newItem) showCollectionNotice(domain, collectionStrings[collectionLocale()].notice);
      }).catch(() => {});
      return { credited: true, domain, completionId };
    }
    if (domain === "topic") {
      recordCollectionCompletion("topics", gameId, completionId).then(result => {
        if (result.credited && result.newItem) showCollectionNotice("topics", collectionStrings[collectionLocale()].notice);
      }).catch(() => {});
      return { credited: true, domain: "topics", completionId };
    }
    if (!domain && document.body?.dataset.audience === "kids") return { credited: false, reason: "kids-launch-context-required" };
    if (topicGameIds().has(gameId)) return { credited: false, reason: "topic-hall-excluded" };
    return creditCastleFirstClear(normalized);
  }
let castleJournalCache=null;
window.addEventListener("storage",event=>{
 if(event.key===null||event.key?.startsWith("weightplayCastleReceiptV1:")||event.key?.startsWith("weightplayCastleObservationV1:"))castleJournalCache=null;
});
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
// Receipts are immutable per identity. Keeping them after folding prevents a
// construction rollback or an older STORE write from deleting a reward.
function castleJournal(){
 const receipt="weightplayCastleReceiptV1:",observation="weightplayCastleObservationV1:";
 const valid=(g,c)=>typeof g==="string"&&typeof c==="string"&&/^[a-z0-9][a-z0-9-]{0,63}$/i.test(g)&&/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(c);
 const observedLegacy=new Set(["animal-bus-jam","animal-folded-field","animal-skybridge-rivals","shadow-wolf"]);
 const legacy=new Set(["animal-bus-jam","animal-carnival-claw","animal-dawn-shutters","animal-echo-orchard","animal-folded-field","animal-skybridge-rivals","shadow-wolf"]);
 function scan(fresh=false){
  const length=localStorage.length;
  if(!Number.isSafeInteger(length)||length<0)throw Error("invalid storage");
  if(!fresh&&castleJournalCache?.length===length)return castleJournalCache;
  castleJournalCache=null;
  const receipts=new Map(),observed=new Map();
  for(let i=0;i<length;i++){
   const key=localStorage.key(i);
   if(key==null)throw Error("storage changed");
   const prefix=key.startsWith(receipt)?receipt:key.startsWith(observation)?observation:null;
   if(!prefix)continue;
   const [g,c,stampKey,token,...extra]=key.slice(prefix.length).split(":");
   const stamp=Number(localStorage.getItem(key));
   if(extra.length||!valid(g,c)||!Number.isSafeInteger(stamp)||stamp<=0||
      ((stampKey!==undefined||token!==undefined)&&(!token||!/^[a-z0-9]+$/.test(token)||Number(stampKey)!==stamp)))throw Error("invalid receipt");
   const list=prefix===receipt?receipts:observed,id=g+":"+c,prior=list.get(id);
   if(!prior||stamp<prior[2]||(stamp===prior[2]&&key<prior[3]))list.set(id,[g,c,stamp,key]);
  }
  if(localStorage.length!==length)throw Error("storage changed");
  const sort=items=>[...items.values()].sort((a,b)=>a[2]-b[2]||a[3].localeCompare(b[3],"en"));
  return castleJournalCache={length,receipts:sort(receipts),observed:sort(observed)};
 }
 function entries(prefix){const data=scan();return prefix===receipt?data.receipts:data.observed}
 function write(prefix,g,c){
  if(!valid(g,c))throw Error("invalid receipt");
  const find=()=>entries(prefix).find(([a,b])=>a===g&&b===c);
  if(find())return false;
  const journal=scan(true);
  const latest=[...journal.receipts,...journal.observed].reduce((n,item)=>Math.max(n,item[2]),0);
  const stamp=Math.max(Date.now(),latest+1),token=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  if(!Number.isSafeInteger(stamp)||stamp<=0||!token)throw Error("invalid receipt");
  const key=prefix+g+":"+c+":"+stamp+":"+token;
  try{localStorage.setItem(key,String(stamp))}catch(error){if(localStorage.getItem(key)!==String(stamp))throw error}finally{castleJournalCache=null}
  if(localStorage.getItem(key)!==String(stamp))throw Error("unconfirmed receipt");
  return find()?.[3]===key;
 }
 function merge(s,fresh=false){
  const {receipts,observed}=scan(fresh);
  const result={...s,completions:{...s.completions},badges:[...s.badges],legacyClearObservations:{...s.legacyClearObservations}};
  const seen=new Map();
  for(const [g,c] of Object.entries(result.legacyClearObservations))seen.set(g,new Set([c]));
  for(const [g,c] of observed){
   if(seen.has(g))continue;
   seen.set(g,new Set([c]));result.legacyClearObservations[g]=c;
  }
  const times=new Map(receipts.map(([g,c,stamp])=>[g+":"+c,stamp]));
  const byGame=new Map();
  for(const [g,c] of receipts){if(!byGame.has(g))byGame.set(g,[]);byGame.get(g).push(c)}
  const add=(g,c)=>{
   const key=g+":"+c;
   if(Object.hasOwn(result.completions,key))return;
   result.completions[key]=times.get(key);
   if(!result.badges.includes(g))result.badges.push(g);
   result.ownedBlocks++;result.castleMaterials++;
   if(!Number.isSafeInteger(result.ownedBlocks)||!Number.isSafeInteger(result.castleMaterials))throw Error("invalid balance");
  };
  for(const [g,ids] of byGame){
   if(!legacy.has(g.toLowerCase())){for(const c of ids)add(g,c);continue}
   const generic=g+":first-completion",prefix=g+":stage-";
   const oldGeneric=Object.hasOwn(s.completions,generic);
   const oldStages=Object.keys(s.completions).some(key=>key.startsWith(prefix));
   const stages=ids.filter(c=>/^stage-[1-9][0-9]*$/.test(c));
   const hasGeneric=oldGeneric||(!oldStages&&ids.includes("first-completion"));
   if(hasGeneric&&!oldGeneric)add(g,"first-completion");
   let ignored=seen.get(g);
   if(observedLegacy.has(g.toLowerCase())&&hasGeneric&&!ignored&&stages.some(c=>!Object.hasOwn(s.completions,g+":"+c))){
    const first=stages.find(c=>!Object.hasOwn(s.completions,g+":"+c));
    ignored=new Set([first]);seen.set(g,ignored);result.legacyClearObservations[g]=first;
   }
   for(const c of ids){
    if(c==="first-completion")continue;
    if(ignored?.has(c))continue;
    add(g,c);
   }
  }
  if(!Object.keys(result.legacyClearObservations).length)delete result.legacyClearObservations;
  return result;
 }
 function settle(base,g,c,observeOnly=false){
  const s=merge(base,true),key=g+":"+c;
  if(Object.hasOwn(s.completions,key))return{credited:false,reason:"already-claimed",store:s};
  if(legacy.has(g.toLowerCase())){
   const generic=g+":first-completion",prefix=g+":stage-";
   if(c==="first-completion"&&Object.keys(s.completions).some(id=>id.startsWith(prefix)))
    return{credited:false,reason:"ambiguous-legacy-completion",store:s};
   if(/^stage-[1-9][0-9]*$/.test(c)&&Object.hasOwn(s.completions,generic)){
    const previous=s.legacyClearObservations?.[g];
    if(observedLegacy.has(g.toLowerCase())&&!previous&&observeOnly){
     write(observation,g,c);
     return{credited:false,reason:"legacy-clear-observed",store:merge(s)};
    }
    if(observedLegacy.has(g.toLowerCase())&&previous===c)
     return{credited:false,reason:"legacy-clear-observed",store:s};
   }
  }
  if(observeOnly)return{credited:false,reason:"observation-only",store:s};
  const written=write(receipt,g,c);
  if(!written)return{credited:false,reason:"already-claimed",store:merge(s)};
  const after=merge(s);
  if(!Object.hasOwn(after.completions,key))return{credited:false,reason:"legacy-clear-observed",store:after};
  return{credited:true,amount:1,currency:"castle-block",store:after};
 }
 return {merge,settle};
}
  function creditCastleFirstClear(params = {}) {
    const outcome = String(params.outcome || "").toLowerCase();
    if (params.cleared === false || params.success === false || params.won === false || ["fail", "failed", "loss", "lose", "defeat"].includes(outcome)) return { credited: false, reason: "not-cleared" };
    const gameId = String(params.game_id || params.gameId || window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "").trim();
    if (!/^[a-z0-9][a-z0-9-]{0,63}$/i.test(gameId)) return { credited: false, reason: "invalid-game" };
    const domain = currentLaunchDomain(gameId);
    if (domain === "tabletop" || domain === "kids" || domain === "topic" || (!domain && document.body?.dataset.audience === "kids")) return { credited: false, reason: `${domain || "kids"}-collection-owned` };
    if (topicGameIds().has(gameId)) return { credited: false, reason: "topic-hall-excluded" };
    if (window.__weightPlayTabletopGameIds.has(gameId.toLowerCase())) return { credited: false, reason: "tabletop-excluded" };
    if (window.__weightPlayCastleBlockRewardExcludedGameIds.has(gameId.toLowerCase())) return { credited: false, reason: "game-reward-excluded" };
    const rawStage = reportedStageId(params);
    const stageText = typeof rawStage === "string" || typeof rawStage === "number" ? String(rawStage).trim() : "";
    const normalizedStage = stageText.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 54);
    const completionId = stageText ? (normalizedStage.startsWith("stage-") ? normalizedStage : `stage-${normalizedStage}`) : "first-completion";
    if (["stage-", "stage-endless", "stage-infinite", "stage-survival"].includes(completionId)) return { credited: false, reason: "non-stage-clear" };
    if (window.WeightPlayCastle?.creditFirstClear) return window.WeightPlayCastle.creditFirstClear(gameId, completionId);
    if (["animal-bus-jam","animal-folded-field","animal-skybridge-rivals","shadow-wolf"].includes(gameId.toLowerCase())) {
      if (!globalThis.navigator?.locks?.request) return Promise.resolve({ credited: false, reason: "storage-unavailable" });
      return navigator.locks.request("weightplay-castle-v1", () => {
        castleJournalCache = null;
        return creditCastleFallback(gameId, completionId);
      }).catch(() => ({ credited: false, reason: "storage-unavailable" }));
    }
    return creditCastleFallback(gameId, completionId);
  }
  function creditCastleFallback(gameId, completionId) {
    try {
      const raw = localStorage.getItem("weightplayCastleV1");
      const saved = raw === null ? null : JSON.parse(raw);
      const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
      const number = value => value == null || ((typeof value === "number" || typeof value === "string") && String(value).trim() !== "" && Number.isFinite(Number(value)) && Number(value) >= 0);
      if (raw !== null && (!record(saved) || ![1, 2, 3].includes(saved.version) || (saved.worldSchema != null && saved.worldSchema !== 1)
          || ((saved.worldSchema === 1 || saved.version === 3) && saved.ownedBlocks == null)
          || (saved.completions != null && !record(saved.completions))
          || (saved.badges != null && !Array.isArray(saved.badges))
          || (saved.buildings != null && !Array.isArray(saved.buildings))
          || ![saved.castleMaterials, saved.starSand, saved.ownedBlocks, saved.worldLevel].every(number)))
        return { credited: false, reason: "invalid-castle-store" };
      if (!saved && ["weightplayBlockWorldBuilderV3", "weightplayBlockWorldBuilderV2", "weightplayBlockWorldBuilderV1", "weightplayCastleBuilderV1"].some(key => localStorage.getItem(key) !== null))
        return { credited: false, reason: "storage-unavailable" };
      // Only receipt identities are needed in this path. The Castle runtime
      // reconstructs balances from the original ledger and builder on load.
      const projection = { completions: { ...saved?.completions }, badges: [...(saved?.badges || [])],
        legacyClearObservations: { ...saved?.legacyClearObservations }, ownedBlocks: 0, castleMaterials: 0 };
      const result = castleJournal().settle(projection, gameId, completionId);
      if (!result.credited) return { credited: false, reason: result.reason };
      scheduleCastleNotice(gameId, completionId, silent => {
        window.dispatchEvent(new Event("weightplay:castle-updated"));
        announceCastleReward({ gameId, completionId, amount: 1, currency: "castle-material", silent });
      });
      return { credited: true, amount: 1, currency: "castle-material" };
    } catch { return { credited: false, reason: "storage-unavailable" }; }
  }
  let tagReady = false;
  let pageMeasured = false;
  function loadGoogleAnalytics(limited = false) {
    if (!eligible() || (!limited && !googleAnalyticsEnabled()) || tagReady) return;
    try {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
      window.gtag("consent", "default", storageConsent());
      window.gtag("set", "ads_data_redaction", true);
      tagReady = true;
      if (document.querySelector("[data-wonder-ga]")) return;
      window.gtag("js", new Date());
      window.gtag("config", gaMeasurementId, { send_page_view: false, anonymize_ip: true,
        page_location: location.origin + location.pathname, page_referrer: "",
        allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.async = true;
      script.dataset.wonderGa = "true";
      script.src = `https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`;
      document.head.append(script);
    } catch { /* Blocking the Google tag must not prevent the public game from loading. */ }
  }
  // A country decision is page-local. It never creates a consent record.
  let checkingRegion = false;
  async function measurePendingVisit() {
    if (checkingRegion || !eligible() || consent !== "pending" || pageMeasured ||
        query.has("practice") || document.body?.dataset?.forestPractice) return;
    const panel = document.querySelector("dialog.wp-choice[data-regional]");
    const gameId = location.pathname.match(/^\/(?:[a-z]{2}(?:-[a-z]{2,4})?\/)?games\/([a-z0-9-]+)(?:\/(?:index\.html)?)?$/i)?.[1];
    const generalGame = gameId && currentLaunchDomain(gameId) !== "kids" &&
      !document.querySelector('script[data-kids="1"]') &&
      (document.body?.dataset?.audience === "general" || document.querySelector('script[data-kids="0"]') ||
       document.querySelector('meta[name="weightplay-audience"][content="general"]'));
    const lobby = !gameId && document.body?.dataset?.audience === "general" &&
      document.querySelector(".general-lobby-page .lobby-topbar");
    const informed = () => panel && (panel.hasAttribute("open") || panel.dataset.regional === "informed");
    if ((!generalGame && !lobby) || !informed()) return;
    checkingRegion = true;
    try {
      const response = await fetch("/cdn-cgi/trace", {
        credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(1800),
      });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("text/plain")) return;
      const regions = (await response.text()).match(/^loc=.*$/gm);
      if (regions?.length !== 1 || regions[0] !== "loc=US" ||
          choice() !== "pending" || consent !== "pending" || !eligible() || pageMeasured || !informed()) return;
      window.dispatchEvent(new Event("wp-limited-measurement"));
      if (panel.dataset.regional !== "informed" || choice() !== "pending" || !eligible()) return;
      limitedGame = Boolean(generalGame);
      game?.collectionChanged();
      loadGoogleAnalytics(true);
      window.gtag("event", "page_view", { page_location: location.origin + location.pathname,
        page_referrer: "", send_to: gaMeasurementId });
      pageMeasured = true;
    } catch { /* No reliable country signal: wait for explicit permission. */ }
    finally { checkingRegion = false; }
  }
  function loadCastleRuntime() {
    if (!/(?:^|\/)games\/[^/]+\/?$/i.test(location.pathname) || window.WeightPlayCastle || document.querySelector("[data-weightplay-castle-runtime]")) return;
    try {
      const script = document.createElement("script");
      script.src = "/src/weightplay-castle.js?v=20261229-reward-notice-placement-v1&wp-media=0f01ddb9cc9a8750";
      script.async = true;
      script.dataset.weightplayCastleRuntime = "true";
      document.head.append(script);
    } catch { /* The optional castle feature must not interrupt game startup. */ }
  }
  function track(name, params = {}) {
    rememberActualGameStart(name, params);
    if (lifecycleOwner && ["game_start", "game_restart", "game_end"].includes(name) && !params.tracking_version) return;
    if (["game_start", "game_restart", "stage_start", "level_start", "mission_start"].includes(name)) beginReportedRound(name, params);
    let rewardResult;
    if (name === "game_complete") rewardResult = awardCompletedRound(params);
    else if (name === "game_end" && isSuccessfulOutcome(params.outcome)) rewardResult = awardCompletedRound(params);
    // Do not replace GA4's native session_id with a tab-local random identifier.
    emit(name, { page_path: location.pathname, page_title: document.title, ...params });
    return rewardResult;
  }
  function trackPrivacySafe(name, params = {}) {
    rememberActualGameStart(name, params);
    if (lifecycleOwner && ["game_start", "game_restart", "game_end"].includes(name) && !params.tracking_version) return;
    if (!/^[a-z][a-z0-9_]{0,63}$/.test(name)) return;
    if (["game_start", "game_restart", "stage_start", "level_start", "mission_start"].includes(name)) beginReportedRound(name, params);
    let rewardResult;
    if (name === "game_complete") rewardResult = awardCompletedRound(params);
    else if (name === "game_end" && isSuccessfulOutcome(params.outcome)) rewardResult = awardCompletedRound(params);
    const payload = {};
    for (const [key, value] of Object.entries(params || {})) {
      if (!privacySafeKeys.has(key)) continue;
      if (key === "screen_time_sec" || key === "active_play_time_sec") {
        if (typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 86400) payload[key] = value;
      } else if (typeof value === "number" && Number.isFinite(value)) {
        payload[key] = Math.max(-10000, Math.min(10000, Math.floor(value)));
      } else if (typeof value === "string" && (privacySafeToken.test(value)
        || (key === "interface_version" && /^\d{1,6}\.\d{1,6}$/.test(value)))) payload[key] = value;
    }
    emit(name, payload);
    return rewardResult;
  }
  function completeStage(stageId) {
    if ((typeof stageId !== "string" && typeof stageId !== "number") || !String(stageId).trim()) return { credited: false, reason: "missing-stage-id" };
    const gameId = window.WONDER_SITE?.gameIdFromPath?.() || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
    if (!gameId) return { credited: false, reason: "invalid-game" };
    return track("game_complete", { game_id: gameId, stage_id: String(stageId).trim() });
  }

  // Separate from GA4. Only dates persist locally. The request ID belongs to
  // one increment and never links players, games, tabs or calendar days.
  function createGameStats(gameId) {
    if (!productionHost || testContext || kidsPage || location.protocol !== "https:" ||
        query.has("practice") || currentLaunchDomain(gameId) === "kids" ||
        !/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?games\/[a-z0-9-]+(?:\/(?:index\.html)?)?$/i.test(location.pathname) ||
        !window.navigator?.locks?.request || !window.crypto?.randomUUID || typeof fetch !== "function") return null;
    const key = "wp.gameStats.days";
    const dayMs = 86400000, offset = 8 * 3600000;
    const dayAt = time => Math.floor((time + offset) / dayMs);
    const permitted = () => analyticsEnabled && config.enabled !== false && choice(true) === "allow"
      && document.body && document.body.dataset?.audience !== "kids" && !document.body.dataset?.forestPractice
      && document.querySelector('meta[name="weightplay-audience"]')?.content !== "kids";
    let enabled = false, generation = 0, entryDay, playDay, lastSent;
    const pending = new Map();
    function submit(day, milliseconds) {
      const epoch = generation;
      const seconds = Math.round(milliseconds) / 1000;
      const valid = () => enabled && epoch === generation && permitted();
      function transmit(entered, played, returned) {
        const body = JSON.stringify({
          day: new Date(day * dayMs).toISOString().slice(0, 10),
          id: window.crypto.randomUUID(), entered, played, returned, seconds,
        });
        const post = () => fetch("https://stats.weightplay.com/v1/collect", {
          method: "POST", body, keepalive: true, credentials: "omit",
          referrerPolicy: "no-referrer", redirect: "error", cache: "no-store",
        });
        // A lost response can be retried once using the very same packet ID.
        post().then(response => {
          if (response.status >= 500 && valid()) return post();
        }, () => { if (valid()) return post(); }).catch(() => {});
      }
      try {
        // Once the daily flags have been claimed we can start a keepalive
        // synchronously, even during pagehide, without waiting for another lock.
        if (seconds && playDay === day && valid()) return transmit(0, 0, 0);
        window.navigator.locks.request(key, () => {
          if (!valid()) return;
          const dates = JSON.parse(localStorage.getItem(key) || '{"entered":[],"played":[]}');
          const entered = Number(!dates.entered.includes(day));
          const played = Number(seconds > 0 && !dates.played.includes(day));
          const returned = Number(played && dates.played.some(d => d < day && d >= day - 30));
          if (entered || played) {
            if (entered) dates.entered.push(day);
            if (played) dates.played.push(day);
            const today = dayAt(Date.now());
            localStorage.setItem(key, JSON.stringify({
              entered: dates.entered.filter(d => d >= today - 1 && d <= today),
              played: dates.played.filter(d => d >= today - 31 && d <= today),
            }));
          }
          if (seconds) playDay = day;
          if (entered || seconds) transmit(entered, played, returned);
        }).catch(() => {});
      } catch { /* Unavailable storage, locks or transport must never affect play. */ }
    }
    function enter() {
      const today = dayAt(Date.now());
      if (!enabled || entryDay === today) return;
      entryDay = today;
      submit(today, 0);
    }
    function refresh(visible) {
      const next = Boolean(permitted());
      if (enabled !== next) {
        generation++;
        enabled = next;
        entryDay = playDay = lastSent = undefined;
        pending.clear();
      }
      if (visible) enter();
    }
    function add(duration, elapsed) {
      if (!enabled || !duration) return;
      // Input-mode activity can end before the end of this interval.
      const start = Date.now() - elapsed, day = dayAt(start);
      const before = Math.min(duration, (day + 1) * dayMs - offset - start);
      pending.set(day, (pending.get(day) || 0) + before);
      if (before < duration) pending.set(day + 1, (pending.get(day + 1) || 0) + duration - before);
      // Claim first play on the first measured input, even when a round has
      // no screen transitions before the user closes the tab.
      if (lastSent === undefined || dayAt(lastSent) !== day || before < duration) flush();
    }
    function flush(force = false) {
      if (!enabled || !pending.size) return;
      const now = Date.now(), today = dayAt(now);
      for (const [day, duration] of pending) {
        if (day === today && !force && lastSent !== undefined && dayAt(lastSent) === today &&
            now >= lastSent && now - lastSent < 60000) continue;
        if (duration < 0.5 && day === today) continue;
        pending.delete(day);
        if (day === today) lastSent = now;
        submit(day, duration);
      }
    }
    return { refresh, add, flush };
  }

  // All per-game timers and transport stay here. Scene/engine owners only notify.
  function createGameTracking() {
    const gameId = window.WONDER_SITE?.gameIdFromPath?.()
      || location.pathname.match(/(?:^|\/)games\/([^/]+)/i)?.[1] || "";
    if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(gameId)) return null;
    const screens = new Set(["main", "stage", "battle"]);
    const abort = new AbortController();
    const listen = (target, name, callback, options = {}) => target.addEventListener(name, callback, { ...options, signal: abort.signal });
    const now = () => performance.now();
    const getLocale = () => window.WonderI18n?.actualLocale?.() || window.WonderI18n?.locale?.() || document.documentElement.lang || "en";
    let locale = getLocale();
    let screen = null, entered = null, entryPending = false, screenNode = null, screenOwner = null;
    let visible = !document.hidden, suspended = false, destroyed = false;
    const stats = createGameStats(gameId);
    const refreshStats = () => stats?.refresh(visible && !suspended && !destroyed);
    if (stats && document.body) refreshStats();
    else if (stats) listen(document, "DOMContentLoaded", refreshStats, { once: true });
    let last = now(), lastInput = last, visibleMs = 0, activeMs = 0;
    let timer = null, round = null, nextRound = 0, mode = "input", idleMs = 120000;
    const pauses = new Set();
    let stateReader = null, stateQueued = false, stateReady = false, observedRound = null, observedEnded = false;
    let restartRequested = false, inputTask = null, observedReopenKey = null;
    let keyboardKeys = new Set();
    // The shared frame can remain at v7 while a game implements a later interface.
    const context = () => ({
      game_id: gameId, screen: screen || "none", locale, tracking_version: "2",
      time_model: mode === "state" ? "foreground_running" : "foreground_input",
      ...routeVersions(),
    });
    const allowed = () => analyticsEnabled && config.enabled !== false && !destroyed;
    const send = (name, params = {}) => {
      if (allowed()) trackPrivacySafe(name, { ...context(), ...params });
    };
    function settle() {
      const current = now(), delta = current - last;
      // Discard anomalous suspension intervals instead of inventing hours of play.
      if (allowed() && visible && !suspended && screen && delta >= 0 && delta <= 120000) {
        visibleMs += delta;
        if (screen === "battle" && round !== null && pauses.size === 0) {
          const duration = mode === "state" ? delta : Math.max(0, Math.min(current, lastInput + idleMs) - last);
          activeMs += duration;
          stats?.add(duration, delta);
        }
      }
      last = current;
    }
    function flush() {
      settle();
      stats?.flush();
      const screenSeconds = visibleMs / 1000, playSeconds = activeMs / 1000;
      // Clear before forwarding; visibilitychange followed by pagehide cannot resend.
      visibleMs = 0; activeMs = 0;
      if (screenSeconds > 0) send("game_screen_time", { screen_time_sec: screenSeconds });
      // Separate event identifies real players, including resumed existing runs.
      if (playSeconds > 0) send("game_play_time", { active_play_time_sec: playSeconds });
    }
    function enter() {
      if (!allowed() || !visible || suspended || !screen || !entryPending) return;
      send("game_screen_enter", { from: entered || "none" });
      entered = screen;
      entryPending = false;
    }
    function schedule() {
      if (timer !== null) clearTimeout(timer);
      timer = null;
      if (allowed() && visible && !suspended && screen) {
        timer = setTimeout(() => { timer = null; flush(); schedule(); }, 60000);
      }
    }
    function setScreen(next, options = {}) {
      if (destroyed || (next !== null && !screens.has(next))) return;
      const nextLocale = options.locale || getLocale();
      if (next === screen && nextLocale === locale) {
        if (options.node) screenNode = options.node;
        return;
      }
      flush();
      if (privacySafeToken.test(nextLocale)) locale = nextLocale;
      if (next !== screen) {
        screen = next;
        // null suspends a full-screen overlay; returning to its owner is not re-entry.
        entryPending = next !== null && next !== entered;
      }
      screenNode = options.node || null;
      enter(); schedule();
    }
    function end(outcome = "abandon", completedStageId = null, options = {}) {
      if (round === null || destroyed) return false;
      flush();
      // A consumer can report that the just-completed game save failed. Keep
      // the successful outcome for measurement but do not grant its reward.
      roundRewardEligible = roundRewardEligible && options.saveSucceeded !== false;
      if (isSuccessfulOutcome(outcome) && !roundClearReported) {
        const params = { game_id: gameId };
        const stageId = (typeof completedStageId === "string" || typeof completedStageId === "number") ? completedStageId : activeStageId;
        if (stageId != null) params.stage_id = stageId;
        awardCompletedRound(params);
      }
      send("game_end", { screen: "battle", outcome: privacySafeToken.test(outcome) ? outcome : "unknown" });
      round = null; roundRewardEligible = true; roundEligibilitySnapshotActive = false; pauses.clear();
      return true;
    }
    // Reconcile a confirmed 2048 save without opening or replacing a measured
    // round. The normal first-clear journal still owns deduplication and credit.
    function retrySavedCompletion(stageId) {
      if (!allowed() || gameId !== "animal-2048" || !Number.isInteger(stageId) || stageId < 1 || stageId > 60
        || kidsPage || testContext || query.has("practice") || document.body?.dataset?.forestPractice
        || !/\/games\/animal-2048\/?$/.test(location.pathname)) return false;
      try {
        const save = JSON.parse(localStorage.getItem("weightplay_animal_2048_v1") || "null");
        const index = stageId - 1;
        if (!save || !save.cleared || Array.isArray(save.cleared) || !Object.hasOwn(save.cleared, index)
          || save.cleared[index] !== true || !Number.isInteger(save.unlocked) || save.unlocked < stageId
          || save.unlocked > 60 || ![1, 2, 3].includes(save.stars?.[index]) || Array.isArray(save.stars)) return false;
        const domain = currentLaunchDomain(gameId);
        if (domain && domain !== "general") return false;
        return creditCastleFirstClear({ game_id: gameId, stage_id: stageId }).credited === true;
      } catch { return false; }
    }
    function start(options = {}) {
      if (!allowed()) return null;
      const key = options.roundKey ?? null;
      if (round !== null && (key === null || round === key)) return round;
      if (round !== null) end("replaced");
      flush();
      round = key ?? ++nextRound;
      roundClearReported = false;
      roundRewardEligible = options.rewardEligible !== false;
      roundEligibilitySnapshotActive = true;
      if (pendingStageId != null) activeStageId = pendingStageId;
      else if (options.stageId != null && (typeof options.stageId === "string" || typeof options.stageId === "number")) activeStageId = options.stageId;
      else activeStageId = null;
      pendingStageId = null;
      pauses.clear(); lastInput = now();
      send(options.resumed === true ? "game_resume" : "game_start", { screen: "battle" });
      return round;
    }
    function restart(options = {}) {
      if (!allowed()) return null;
      if (options.roundKey != null && round === options.roundKey) return round;
      end("restart");
      send("game_restart", { screen: "battle" });
      return start(options);
    }
    function pause(reason = "game") {
      if (destroyed || round === null || pauses.has(reason)) return;
      flush(); pauses.add(reason);
    }
    function resume(reason = "game") {
      if (destroyed || round === null || !pauses.has(reason)) return;
      flush(); pauses.delete(reason); lastInput = now();
    }
    function activity() {
      if (!allowed() || !visible || suspended || screen !== "battle" || round === null || pauses.size) return;
      settle(); lastInput = now();
    }
    function configure(options = {}) {
      // Only authored global keyboard controls may count outside the play root.
      if (Array.isArray(options.keyboardKeys)) keyboardKeys = new Set(options.keyboardKeys
        .filter(key => typeof key === "string" && key.length > 0 && key.length <= 32).slice(0, 64));
      const nextMode = ["input", "state"].includes(options.activityMode) ? options.activityMode : mode;
      const nextIdleMs = Number.isFinite(options.idleSeconds) && options.idleSeconds >= 30 && options.idleSeconds <= 600 ? options.idleSeconds * 1000 : idleMs;
      const nextLocale = options.locale && privacySafeToken.test(options.locale) ? options.locale : locale;
      if (nextMode === mode && nextIdleMs === idleMs && nextLocale === locale) return;
      flush();
      // Re-rendering/translating does not prove player activity or renew the idle cap.
      mode = nextMode; idleMs = nextIdleMs; locale = nextLocale;
    }
    function changeVisibility(isVisible, isSuspended = suspended) {
      flush();
      if (!isVisible || isSuspended) stats?.flush(true);
      const wasVisible = visible && !suspended;
      visible = isVisible; suspended = isSuspended; last = now();
      if (!wasVisible && visible && !suspended) lastInput = last;
      refreshStats();
      enter(); schedule();
    }
    // A game/engine publishes a reader from its authoritative state mutations.
    // At most one microtask is scheduled per synchronous transaction. No DOM
    // observer, polling loop, scene-name inference, or per-game timer is added.
    function hasBlockingDialog() {
      // Authored modal semantics block gameplay input; they never start/end a round.
      // No observer or layout-wide polling is installed for this guard.
      const dialogs = document.querySelectorAll?.('dialog[open], [aria-modal="true"], [role="dialog"]') || [];
      return Array.from(dialogs).some(node => !node.hidden && node.isConnected !== false
        && node.getClientRects?.().length > 0 && getComputedStyle(node).visibility !== "hidden");
    }
    function observeState(read) {
      if (destroyed || typeof read !== "function") return;
      stateReader = read;
      lifecycleOwner = true;
      if (stateQueued) return;
      stateQueued = true;
      queueMicrotask(() => {
        stateQueued = false;
        if (destroyed || !allowed()) return;
        try {
          const value = stateReader();
          if (!value || (value.screen !== null && !screens.has(value.screen))) throw new Error("INVALID_GAME_MEASUREMENT_STATE");
          const key = value.roundKey ?? null;
          // A consumer may opt into an authoritative stageId on every snapshot.
          // Only its explicit null clears a prior identity; absent/undefined and
          // all legacy nulls retain the event-based fallback used by other games.
          const authoritativeStage = value.stageIdAuthoritative === true;
          const stateStageId = authoritativeStage ? value.stageId : (value.stageId ?? value.stage_id ?? value.levelId ?? value.level_id ?? value.roomId ?? value.room_id ?? value.floorId ?? value.floor_id ?? value.chapterId ?? value.chapter_id ?? value.stage ?? value.level ?? value.room ?? value.floor ?? value.chapter);
          if ((typeof stateStageId === "string" || typeof stateStageId === "number") && String(stateStageId).trim()) {
            activeStageId = stateStageId;
            pendingStageId = stateStageId;
          } else if (authoritativeStage && Object.hasOwn(value, "stageId") && value.stageId === null) {
            activeStageId = null;
            pendingStageId = null;
          }
          if (!stateReady && value.screen === null && key === null && !value.started) return;
          stateReady = true;
          configure({ locale: value.locale || getLocale(), activityMode: value.activityMode || "input", idleSeconds: value.idleSeconds ?? 300, keyboardKeys: value.keyboardKeys || [] });
          setScreen(value.screen, { node: value.node || null, locale: value.locale || getLocale() });
          if (key !== observedRound) {
            if (round !== null) end(restartRequested || value.restart === true ? "restart" : "replaced");
            observedRound = key;
            observedEnded = false;
            observedReopenKey = null;
          }
          // Explicit successful undo may reopen the same ended board. A new
          // in-memory token is required for each reopen; rendering cannot do it.
          const reopening = key !== null && key === observedRound && observedEnded
            && value.started === true && !value.ended && value.reopenKey != null
            && value.reopenKey !== observedReopenKey;
          if (reopening) { observedReopenKey = value.reopenKey; observedEnded = false; }
          if (key !== null && value.started === true && !value.ended && !observedEnded && round === null) {
            if (restartRequested || value.restart === true) restart({ roundKey: key, rewardEligible: value.rewardEligible });
            else start({ roundKey: key, resumed: reopening || value.resumed === true, rewardEligible: value.rewardEligible });
          }
          restartRequested = false;
          if (value.ended && key !== null) {
            end(value.outcome || "complete", stateStageId, { saveSucceeded: value.saveSucceeded });
            observedEnded = true;
          } else if (key === null || value.started === false) {
            end("abandon");
          } else if (round !== null) {
            // Lifecycle pauses remain separate from tab visibility and from
            // drawing a Battle frame underneath an authored result dialog.
            if (value.paused || value.screen !== "battle") pause("adapter_state");
            else resume("adapter_state");
          }
          syncDialogPause();
        } catch {
          // Fail closed for measurement only; never keep timing a stale Battle
          // when an adapter temporarily cannot provide its authoritative state.
          pause("adapter_state"); setScreen(null);
        }
      });
    }
    function markRestart() { restartRequested = true; if (stateReader) observeState(stateReader); }
    function collectionChanged() {
      // Drop unsubmitted time across consent/collection changes, never backfill it.
      refreshStats();
      visibleMs = 0; activeMs = 0; last = now(); lastInput = last;
      if (!allowed()) { round = null; roundRewardEligible = true; roundEligibilitySnapshotActive = false; pauses.clear(); entered = null; entryPending = Boolean(screen); observedRound = null; observedEnded = false; restartRequested = false; observedReopenKey = null; }
      else if (stateReader) observeState(stateReader);
      enter(); schedule();
    }
    function syncDialogPause() {
      if (hasBlockingDialog()) pause("ui_dialog");
      else resume("ui_dialog");
    }
    function interactionChanged() {
      if (!allowed()) return;
      // The component dispatches only AFTER its state mutation.
      syncDialogPause();
      if (stateReader) observeState(stateReader);
    }
    function afterInput() {
      if (inputTask !== null || !allowed()) return;
      // Native DOM events may run a microtask checkpoint between listeners.
      // A task (not a capture microtask) is the fallback after all handlers,
      // including handlers which stop propagation. There is no polling loop.
      inputTask = setTimeout(() => { inputTask = null; interactionChanged(); }, 0);
    }
    for (const name of ["pointerdown", "pointerup", "click", "keydown", "keyup", "change"]) {
      listen(document, name, afterInput, { capture: true, passive: true });
    }
    listen(window, "weightplay:interaction-state", interactionChanged);
    listen(window, "weightplay:shell-sync", () => { if (stateReader) observeState(stateReader); });
    listen(document, "visibilitychange", () => { changeVisibility(!document.hidden); if (stateReader) observeState(stateReader); });
    listen(window, "pagehide", event => { if (event.persisted === false) end("abandon"); changeVisibility(false, true); });
    listen(window, "pageshow", () => changeVisibility(!document.hidden, false));
    listen(window, "wonder:locale-change", () => { flush(); locale = getLocale(); });
    const onInput = (event) => {
      if (!event.isTrusted || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!allowed() || !visible || suspended || screen !== "battle" || round === null) return;
      if (event.type === "pointermove" && (!event.buttons || now() - lastInput < 250)) return;
      const target = event.target;
      if (target?.closest?.("[data-wp-settings],[data-wp-preferences],.wp-shell-settings,.wp-frame-utility,[role=dialog]")) return;
      const editable = target?.isContentEditable || target?.closest?.("input,textarea,select,[contenteditable]");
      const globalKey = event.type === "keydown" && !editable && keyboardKeys.has(event.key)
        && (target === document.body || target === document.documentElement || target === document);
      if (!screenNode?.contains?.(target) && !globalKey) return;
      if (event.type === "keydown" && ["Escape", "Tab", "Control", "Alt", "Meta"].includes(event.key)) return;
      if (hasBlockingDialog()) return;
      activity();
    };
    // Capture before game handlers remove cells or stop propagation.
    for (const name of ["pointerdown", "pointermove", "keydown"]) listen(document, name, onInput, { capture: true, passive: true });
    listen(window, "weightplay:screen-change", (event) => {
      if (stateReader && stateReady) return; // The explicit game/engine state is authoritative once initialized.
      const detail = event.detail || {};
      if (detail.release) {
        if (detail.owner !== screenOwner) return;
        screenOwner = null; setScreen(null); return;
      }
      if (detail.owner) screenOwner = detail.owner;
      setScreen(detail.screen, { node: detail.node, locale: detail.locale });
    });
    return Object.freeze({
      supportsRewardEligibility: true,
      supportsSavedCompletionGate: true,
      ...(gameId === "animal-2048" ? { retrySavedCompletion } : {}),
      screen: setScreen, start, restart, pause, resume, end, activity, configure, flush, collectionChanged, observeState, markRestart,
      complete: () => end("complete"),
      snapshot: () => ({ gameId, screen, roundActive: round !== null, paused: pauses.size > 0, mode }),
      destroy() { flush(); stats?.flush(true); destroyed = true; abort.abort(); if (timer !== null) clearTimeout(timer); if (inputTask !== null) clearTimeout(inputTask); inputTask = null; timer = null; screenNode = null; screenOwner = null; round = null; roundRewardEligible = true; roundEligibilitySnapshotActive = false; stateReader = null; pauses.clear(); },
    });
  }

  loadGoogleAnalytics();
  loadCastleRuntime();
  const game = createGameTracking();
  let statsConsent = choice(true);
  let disabledByChoice = false;
  function refreshConsent(event) {
    const next = event?.detail?.failed ? "deny" : choice();
    const nextStats = event?.detail?.failed ? "deny" : choice(true);
    const statsChanged = nextStats !== statsConsent;
    statsConsent = nextStats;
    if (next === consent) {
      if (statsChanged) game?.collectionChanged();
      return;
    }
    consent = next;
    limitedGame = false;
    if (next !== "allow") {
      if (gaMeasurementId && !window[`ga-disable-${gaMeasurementId}`]) {
        disabledByChoice = true;
        window[`ga-disable-${gaMeasurementId}`] = true;
      }
      // Stop forwarding events even in tabs that already loaded the tag.
      if (tagReady) window.gtag?.("consent", "update", storageConsent());
    } else if (productionHost && !testContext) {
      if (disabledByChoice) delete window[`ga-disable-${gaMeasurementId}`];
      disabledByChoice = false;
      if (tagReady) window.gtag?.("consent", "update", storageConsent());
      loadGoogleAnalytics();
      if (!pageMeasured && googleAnalyticsEnabled()) {
        window.gtag?.("event", "page_view");
        pageMeasured = true;
      }
    }
    game?.collectionChanged();
  }
  window.addEventListener("wp-privacy-change", refreshConsent);
  window.addEventListener("storage", e => { if (!e.key || e.key === preference) refreshConsent(); });
  window.addEventListener("pageshow", refreshConsent);
  try {
    const choiceChannel = new BroadcastChannel("wp.analytics.choice");
    choiceChannel.addEventListener("message", ({data}) => {
      if (!data || !["allow", "deny"].includes(data.value)) return;
      if (data.failed || data.value === "deny") window.__wpAnalyticsChoiceDenied = true;
      else {
        window.__wpAnalyticsChoiceDenied = false;
        try { sessionStorage.removeItem("wp.analytics.denied"); } catch {}
      }
      refreshConsent();
    });
  } catch { /* Storage and pageshow still synchronize choices without BroadcastChannel. */ }
  window.WonderAnalytics = {
    track, trackPrivacySafe, completeStage, counts: loadCounts, hasGoogleAnalytics: googleAnalyticsEnabled, game,
    setEnabled(enabled) {
      analyticsEnabled = enabled === true;
      if (analyticsEnabled) loadGoogleAnalytics();
      game?.collectionChanged();
    },
  };
  track("page_view");
  pageMeasured = googleAnalyticsEnabled();
  window.addEventListener("wp-privacy-ready", measurePendingVisit, { once: true });
  if (document.readyState === "complete" || window.__wpChoiceMounted) measurePendingVisit();
  window.dispatchEvent(new Event("weightplay:analytics-ready"));
})();
