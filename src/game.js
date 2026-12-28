
  /* WP-GAME-ANALYTICS-ADAPTER */
  // Only replayable lifecycle signals live here; all metrics/timers/GA4 stay shared.
  const __wpMeasurement = { screen: null, roundKey: null, started: false, ended: false, restart: false, outcome: "complete" };
  const __wpReadMeasurement = () => ({ ...__wpMeasurement,
    keyboardKeys: ["ArrowLeft", "ArrowRight", "a", "A", "d", "D"],
    screen: ((__wpMeasurement.screen) === "battle" && (__wpMeasurement.ended)) ? null : (__wpMeasurement.screen), ended: Boolean(__wpMeasurement.ended), outcome: __wpMeasurement.outcome,
    paused: Boolean(actionGuide?.active || !state.running || state.awaitingUpgrade || pauseReturnIntent), node: document.body,
    activityMode: "input", idleSeconds: 300
  });
  const wonderTrial=location.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('practice')==='1';
  let trialAPI,trialActive=false;
  function __wpNotifyMeasurement() { if(wonderTrial)return; try { window.WonderAnalytics?.game?.observeState(__wpReadMeasurement); } catch { /* Optional telemetry. */ } }
  // Explicit authored replay actions count only when a new round was actually created.
  function __wpReplayStart(action) {
    const previous = __wpMeasurement.roundKey, value = action();
    if (__wpMeasurement.roundKey !== previous) { __wpMeasurement.restart = true; __wpNotifyMeasurement(); }
    return value;
  }
  window.addEventListener("weightplay:analytics-ready", __wpNotifyMeasurement);
  __wpNotifyMeasurement();
const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const defenseModuleUrl = new URL('../games/wonder-crash/defense-3d.mjs?v=enemy-hit-3d-1&wp-media=7764a197579a68e7', document.currentScript.src);
const defenseModule = import(defenseModuleUrl.href).catch(() => null);
let Defense3D, defense3D = null, animationFrame = 0;
const movementKeys = new Set();
let actionGuide=null,lessonDirection=-1,lessonHeroX=0;
const defenseCopy = {
  en:['Lion roar','Drag to aim · auto-fire · Space roar · Q Pride Volley · E Wall Aegis','3D unavailable. Return to stages and retry.'],
  'zh-TW':['獅吼擊退','拖曳瞄準・自動射擊・Space 獅吼・Q 獅心齊射・E 城牆護盾','3D 暫時無法使用，請返回關卡後重試。'],
  'zh-CN':['狮吼击退','拖动瞄准・自动射击・狮吼击退逼近城墙的敌人','3D 暂时无法使用，请返回关卡后重试。'],
  ja:['獅子の咆哮','ドラッグで照準・自動射撃・咆哮で敵を押し戻す','3Dを使用できません。ステージに戻って再試行してください。'],
  ko:['사자 포효','드래그 조준 · 자동 사격 · 포효로 적 밀어내기','3D를 사용할 수 없습니다. 스테이지로 돌아가 다시 시도하세요.'],
  fr:['Rugissement','Glissez pour viser · tir automatique · rugissez pour repousser','3D indisponible. Revenez aux niveaux et réessayez.'],
  de:['Löwenbrüllen','Ziehen zum Zielen · automatisches Feuer · Brüllen stößt zurück','3D nicht verfügbar. Zurück zur Stufenauswahl und erneut versuchen.'],
  es:['Rugido','Arrastra para apuntar · disparo automático · ruge para repeler','3D no disponible. Vuelve a los niveles e inténtalo de nuevo.'],
  it:['Ruggito','Trascina per mirare · fuoco automatico · ruggisci per respingere','3D non disponibile. Torna ai livelli e riprova.'],
  'pt-BR':['Rugido','Arraste para mirar · tiro automático · ruja para repelir','3D indisponível. Volte às fases e tente novamente.'],
  ru:['Рёв льва','Тяните для прицеливания · автоогонь · рёв отталкивает врагов','3D недоступно. Вернитесь к этапам и повторите попытку.'],
  ar:['زئير الأسد','اسحب للتصويب · إطلاق تلقائي · الزئير يدفع الأعداء للخلف','العرض ثلاثي الأبعاد غير متاح. ارجع إلى المراحل وحاول مجدداً.'],
  hi:['शेर की दहाड़','निशाना लगाने के लिए खींचें · स्वतः गोलीबारी · दहाड़ से दुश्मन पीछे धकेलें','3D उपलब्ध नहीं है। चरणों पर लौटकर फिर कोशिश करें।']
};
function defenseText(index) {
  if(index===1&&window.LionTalents)return window.LionTalents.copy(locale()).short;
  const segment=location.pathname.match(/\/(en|zh-tw|zh-cn|ja|ko|es|pt-br|fr|de|it|ru|hi|ar)\/games\/wonder-crash(?:\/|$)/)?.[1];
  const current=segment ? ({'zh-tw':'zh-TW','zh-cn':'zh-CN','pt-br':'pt-BR'}[segment]||segment) : ({'zh-Hant':'zh-TW','zh-Hans':'zh-CN'}[locale()]||locale());
  return (defenseCopy[current] || defenseCopy.en)[index];
}
function disposeDefense() {
  if (typeof drag !== 'undefined') stopDrag({pointerId:drag.pointerId});
  movementKeys.clear(); defense3D?.dispose(); defense3D = null;
  canvas.dataset.renderer = 'released';
}
function prepareDefense() {
  try { if (!Defense3D) throw Error('3D module unavailable'); if (!defense3D || defense3D.contextLost) { disposeDefense(); defense3D = new Defense3D(); } canvas.dataset.renderer = 'three'; return true; }
  catch { disposeDefense(); showFloatingMessage(defenseText(2)); return false; }
}
const battleHud = document.querySelector("#battleHud");
const coinText = document.querySelector("#coinText");
const menuCoinLine = document.querySelector("#menuCoinLine");
const menuCoinText = document.querySelector("#menuCoinText");
const menuDiamondText = document.querySelector("#menuDiamondText");
const talentText = document.querySelector("#talentText");
const levelText = document.querySelector("#levelText");
const waveText = document.querySelector("#waveText");
const wallShieldText = document.querySelector("#wallShieldText");
const overlay = document.querySelector("#overlay");
const overlayText = document.querySelector("#overlayText");
const globalLocaleSelect = document.querySelector("#globalLocaleSelect");
const loadingPanel = document.querySelector("#loadingPanel");
const loadingText = document.querySelector("#loadingText");
const loadingFill = document.querySelector("#loadingFill");
const startBtn = document.querySelector("#startBtn");
const menuTabs = document.querySelector("#menuTabs");
const menuContent = document.querySelector("#menuContent");
const stagePlayPage = document.querySelector("#stagePlayPage");
const buildSectionTabs = document.querySelector("#buildSectionTabs");
const levelGrid = document.querySelector("#levelGrid");
const upgradeGrid = document.querySelector("#upgradeGrid");
const profilePanel = document.querySelector("#profilePanel");
const pausePanel = document.querySelector("#pausePanel");
const settingsBtn = document.querySelector("#settingsBtn");
const backToMenuBtn = document.querySelector("#backToMenuBtn");
const battleAdReserve = document.querySelector("#battleAdReserve");
const resumeBtn = document.querySelector("#resumeBtn");
const leaveBtn = document.querySelector("#leaveBtn");
const pauseLocaleSelect = document.querySelector("#pauseLocaleSelect");
const wonderMain = document.querySelector("#wonderMain");
const wonderMainStart = document.querySelector("#wonderMainStart");
const defenseHelp = document.createElement('p');
defenseHelp.className = 'wonder-defense-help main-summary';
defenseHelp.dataset.runtimeLocalize = 'off';
defenseHelp.textContent = defenseText(1);
wonderMainStart.before(defenseHelp);
const wonderStageBack = document.querySelector("#wonderStageBack");
const wonderMainLocaleSelect = document.querySelector("#wonderMainLocaleSelect");
const weaponModal = document.querySelector("#weaponModal");
const weaponModalClose = document.querySelector("#weaponModalClose");
const weaponModalContent = document.querySelector("#weaponModalContent");
const BOSS_FIRST_CLEAR_DIAMONDS = 2;

// Shared Localization Helper Functions
function locale() {
  return window.WonderI18n?.locale() || "en";
}

function runtimeTranslate(value) {
  return window.WeightPlayGameRuntimeLocalizer?.translate?.(value) || value;
}

const WONDER_DYNAMIC_COPY = {
  ja: { hud_stage: "ステージ", hud_wave: "ウェーブ", stage_waves: "{count}ウェーブ", stage_reward: "~{coins}コイン", stage_boss: "ボス", boss_shield: "シールド {count}", victory_stage_clear: "ステージクリア！", btn_leave: "バトルを離れる", btn_play_again: "もう一度遊ぶ" },
  ko: { hud_stage: "스테이지", hud_wave: "웨이브", stage_waves: "{count} 웨이브", stage_reward: "~{coins} 코인", stage_boss: "보스", boss_shield: "방패 {count}", victory_stage_clear: "스테이지 클리어!", btn_leave: "전투 나가기", btn_play_again: "다시 플레이" },
  "pt-BR": { hud_stage: "Estágio", hud_wave: "Onda", stage_waves: "{count} ondas", stage_reward: "~{coins} moedas", stage_boss: "Chefe", boss_shield: "Escudo {count}", victory_stage_clear: "Estágio concluído!", btn_leave: "Sair da batalha", btn_play_again: "Jogar novamente" },
  fr: { hud_stage: "Étape", hud_wave: "Vague", stage_waves: "{count} vagues", stage_reward: "~{coins} pièces", stage_boss: "Boss", boss_shield: "Bouclier {count}", victory_stage_clear: "Étape terminée !", btn_leave: "Quitter la bataille", btn_play_again: "Rejouer" },
  de: { hud_stage: "Stufe", hud_wave: "Welle", stage_waves: "{count} Wellen", stage_reward: "~{coins} Münzen", stage_boss: "Boss", boss_shield: "Schild {count}", victory_stage_clear: "Stufe geschafft!", btn_leave: "Kampf verlassen", btn_play_again: "Noch einmal spielen" },
  it: { hud_stage: "Fase", hud_wave: "Ondata", stage_waves: "{count} ondate", stage_reward: "~{coins} monete", stage_boss: "Boss", boss_shield: "Scudo {count}", victory_stage_clear: "Fase completata!", btn_leave: "Lascia battaglia", btn_play_again: "Gioca ancora" },
  ru: { hud_stage: "Этап", hud_wave: "Волна", stage_waves: "{count} волн", stage_reward: "~{coins} монет", stage_boss: "Босс", boss_shield: "Щит {count}", victory_stage_clear: "Этап пройден!", btn_leave: "Покинуть бой", btn_play_again: "Играть снова" },
  hi: { hud_stage: "चरण", hud_wave: "लहर", stage_waves: "{count} लहरें", stage_reward: "~{coins} सिक्के", stage_boss: "बॉस", boss_shield: "ढाल {count}", victory_stage_clear: "चरण पूरा!", btn_leave: "लड़ाई छोड़ें", btn_play_again: "फिर खेलें" },
};

Object.assign(WONDER_DYNAMIC_COPY["pt-BR"], {
  game_title: "Defesa do Leão Fantasia",
  browser_title: "Defesa do Leão Fantasia - WeightPlay",
});

function t(key, params = {}) {
  const activeLocale = locale();
  const search = document.head.dataset;
  if (key === "game_title" && search.wpSearchLocale === (window.WonderI18n?.actualLocale?.() || activeLocale)
    && search.wpSearchName) return search.wpSearchName;
  if (window.LionTalents) {
    const c=window.LionTalents.copy(activeLocale);
    const owned={hud_guard:c.ui[17],talent_points:c.ui[2],settlement_talent_reward:c.ui[2]+' +{count}',shield_blocked:c.ui[17],upgrade_thunder_name:c.names[5],upgrade_thunder_desc:c.battle[0],upgrade_barrier_name:c.ui[17],upgrade_barrier_desc:c.battle[1],upgrade_fury_name:c.ui[15]+' +',upgrade_fury_desc:c.battle[2]};
    if(owned[key])return Object.entries(params).reduce((s,[k,v])=>s.replaceAll('{'+k+'}',String(v)),owned[key]);
  }
  const table = { ...(dictionary[activeLocale] || {}), ...(WONDER_DYNAMIC_COPY[activeLocale] || {}) };
  const fallback = dictionary.en;
  const owned = table[key];
  let val = owned || fallback[key] || key;
  if (!owned && activeLocale !== "en") val = runtimeTranslate(val);
  return Object.entries(params).reduce((str, [name, v]) => {
    return str.replaceAll(`{${name}}`, String(v));
  }, val);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function translateStaticUI() {
  const activeLocale = window.WonderI18n?.actualLocale?.() || locale();
  document.documentElement.lang = activeLocale;
  const search = document.head.dataset;
  if (search.wpSearchLocale !== activeLocale) document.title = t("browser_title");
  for (const element of document.querySelectorAll("[data-i18n]")) {
    if (element.dataset.i18n === "game_title" && search.wpSearchLocale === activeLocale && search.wpSearchName) {
      element.dataset.runtimeLocalize = "off";
    }
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll("[data-i18n-aria]")) {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  }
  for (const element of document.querySelectorAll("[data-i18n-description]")) {
    element.setAttribute("aria-description", t(element.dataset.i18nDescription));
  }
  syncLocaleSelects();
}

function syncLocaleSelects() {
  document.querySelectorAll("#globalLocaleSelect, #pauseLocaleSelect, #localeSelect").forEach((select) => {
    if (select.value !== locale()) select.value = locale();
  });
}

function bindLocaleSelect(select) {
  if (!select || select.dataset.localeBound === "true") return;
  select.dataset.localeBound = "true";
  select.value = locale();
  const updateLocale = () => {
    window.WeightPlayAudio?.play("ui.click");
    window.WonderI18n?.setLocale(select.value);
    syncLocaleSelects();
  };
  select.addEventListener("change", updateLocale);
  select.addEventListener("input", updateLocale);
}

// Local Localization Dictionary
const dictionary = {
  en: {
    game_title: "Fantasy Lion Defense",
    menu_title: "Main Menu",
    hud_stage: "Stage",
    hud_wave: "Wave",
    hud_coins: "Coins",
    tab_character: "Hero",
    tab_equipment: "Weapons",
    tab_battle: "Stages",
    tab_wall: "Wall",
    tab_settings: "Settings",
    menu_character: "Hero Stats",
    menu_equipment: "Weapons Upgrade",
    menu_battle: "Select Stage",
    menu_wall: "Wall Upgrade",
    menu_settings: "Settings",
    hero_title: "Lion Hero Lv {lvl}",
    hero_subtitle: "Upgrade the lion hero to hold the wall and collect more coins.",
    heroCoin_title: "Pocket Money Luck Lv {lvl}",
    heroCoin_desc: "Coins Earned +{pct}%",
    heroAttack_title: "Hard Throw Lv {lvl}",
    heroAttack_desc: "Base Attack +{bonus}",
    heroCrit_title: "Weak Spot Sight Lv {lvl}",
    heroCrit_desc: "Crit Chance {pct}%",
    heroCritDamage_title: "Crit Force Lv {lvl}",
    heroCritDamage_desc: "Crit Damage x{mul}",
    heroSpeed_title: "Fast Tactility Lv {lvl}",
    heroSpeed_desc: "Projectile Speed +{bonus}",
    diamondPower_title: "Diamond Focus Lv {lvl}",
    diamondPower_desc: "Base Attack +{bonus}, paid with Diamonds",
    equip_weapons: "Equipped Weapons 8",
    equip_backpack: "Backpack",
    wallHp_title: "Wall HP Lv {lvl}",
    wallHp_desc: "Max HP {val}",
    wallGuard_title: "Wall Fortify Lv {lvl}",
    wallGuard_desc: "Wall Damage -{val}",
    wallRegen_title: "Auto Repair Lv {lvl}",
    wallRegen_desc: "Every {sec}s recover {val} HP",
    settings_progress: "Progress",
    settings_unlocked_stages: "Unlocked to Stage {count}",
    settings_pause_question: "Resume or Leave Battle?",
    language: "Language",
    language_desc: "Choose display language",
    back_lobby: "Back to Lobby",
    canvas_label: "Fantasy Lion Defense game board",
    canvas_description: "Move the lion with Left and Right Arrow keys, or drag across the game board.",
    upgrade_panel_title: "Select Upgrade",
    upgrade_wave_complete: "Wave {wave} Complete",
    settlement_title: "Battle Summary",
    settlement_new_clear: "First Clearance Challenge Complete!",
    settlement_reclear: "Cleared Stage Complete!",
    settlement_unlocked: "Level {id} unlocked!",
    settlement_no_drops: "No weapon drops this time",
    settlement_diamond_reward: "Boss first-clear bonus",
    settlement_diamond_hint: "Clear each boss stage once to earn bonus Diamonds.",
    skill_report_title: "Battle Performance",
    skill_focus: "Wall Defense",
    skill_reaction: "Beast Control",
    skill_problem_solving: "Upgrade Plan",
    skill_wall_value: "Wall {pct}%",
    skill_beasts_value: "Beasts {defeated}/{total}",
    skill_upgrades_value: "Choices {count}",
    skill_stars_aria: "{count} out of 5 stars",
    skill_report_win_message: "Great defense! The wall held and the upgrade plan paid off.",
    skill_report_defeat_message: "The wall fell this time. Adjust the build or lane coverage and try again.",
    btn_next: "Next Level",
    btn_confirm: "Back to Menu",
    btn_resume: "Resume",
    btn_leave: "Leave Battle",
    btn_start: "Start",
    btn_play_again: "Play Again",
    btn_stage_select: "Stage Select",
    stage_waves: "{count} waves",
    stage_reward: "~{coins} coins",
    stage_boss: "Boss",
    beast_guide_title: "Wild Beast Guide",
    beast_guide_hint: "Know each beast before choosing a stage.",
    beast_role_runner: "Fast runner",
    beast_role_wobbler: "Zigzag",
    beast_role_tank: "Heavy armor",
    beast_role_breaker: "Wall breaker",
    beast_role_dasher: "Dash attack",
    beast_role_caster: "Tricky path",
    beast_role_sprinter: "Very fast",
    beast_role_bruiser: "Heavy hitter",
    beast_stat_hp: "HP",
    beast_stat_speed: "Speed",
    beast_stat_damage: "DMG",
    weapon_modal_empty: "Select a weapon to view damage, cooldown and merge details.",
    weapon_upgrade_tip: "Merge matching backpack items to upgrade.",
    weapon_stats_dmg: "Damage {val}",
    weapon_stats_cd: "Cooldown {val}s",
    weapon_stats_spd: "Speed {val}",
    weapon_stats_size: "Size {val}",
    weapon_max_tier: "Already reached maximum level",
    weapon_next_tier_preview: "x{lvl} → x{next}：Damage {dmg} / Cooldown {cd}s / Size {size}",
    upgrade_preview: "{current} -> {next}",
    upgrade_none: "Not upgraded",
    defeat_title: "Wall Destroyed",
    defeat_desc: "Stage {lvl}  Coins earned: {coins}",
    victory_title: "Victory!",
    victory_challenge_success: "Challenge Complete!",
    victory_stage_clear: "Stage Clear!",
    loading_progress: "Loading {pct}%",
    load_fail: "Asset Load Fail",
    load_fail_desc: "Failed to load. Please refresh.",
    enemy_boar: "Wild Boar",
    enemy_hyena: "Hyena Trickster",
    enemy_rhino: "Armored Rhino",
    enemy_buffalo: "Charging Buffalo",
    enemy_hawk: "Sky Hawk",
    enemy_bear: "Black Bear",
    enemy_tiger: "Swift Tiger",
    enemy_crocodile: "Crocodile King",
    boss_spawned: "{name} Boss Spawned!",
    boss_label: "{name} Boss -{pct}%{shield}",
    boss_shield: "Shield {count}",
    weapon_eraser: "Eraser",
    weapon_pencil: "Pencil",
    weapon_ruler: "Ruler",
    upgrade_damage_name: "Sharp Eraser",
    upgrade_damage_desc: "Weapon Damage +1",
    upgrade_cooldown_name: "Fast Hands",
    upgrade_cooldown_desc: "Weapon Cooldown -15%",
    upgrade_double_name: "Double Throw",
    upgrade_double_desc: "Throws 1 extra weapon",
    upgrade_sideShot_name: "Side Shot",
    upgrade_sideShot_desc: "Throws 2 extra weapons diagonally",
    upgrade_burst_name: "Burst Throw",
    upgrade_burst_desc: "Each throw fires an extra wave",
    upgrade_size_name: "Giant Stationary",
    upgrade_size_desc: "Weapon Size +20%",
    upgrade_wallHp_name: "Wall Repair",
    upgrade_wallHp_desc: "Restore 12 Wall HP",
    upgrade_coinMultiplier_name: "Salary Bonus",
    upgrade_coinMultiplier_desc: "Gold Coins Earned +35%",
    upgrade_pierce_name: "Piercing Throw",
    upgrade_pierce_desc: "Weapons pass through 1 more enemy",
    upgrade_explode_name: "Bursting Stationary",
    upgrade_explode_desc: "Hits splash nearby enemies",
    upgrade_lifeSteal_name: "Guard Spirit",
    upgrade_lifeSteal_desc: "Defeats restore 3 Wall HP",
    upgrade_slow_name: "Lion Roar",
    upgrade_slow_desc: "Hits can slow beasts for a short time",
    roar_label: "ROAR!",
    crit_label: "CRIT"
  },
  "zh-Hant": {
    game_title: "奇幻獅子防衛",
    menu_title: "主選單",
    hud_stage: "關卡",
    hud_wave: "波次",
    hud_coins: "金幣",
    tab_character: "角色",
    tab_equipment: "裝備",
    tab_battle: "戰鬥",
    tab_wall: "城牆",
    tab_settings: "設定",
    menu_character: "角色狀態",
    menu_equipment: "裝備強化",
    menu_battle: "選擇關卡",
    menu_wall: "城牆強化",
    menu_settings: "設定",
    hero_title: "獅子英雄 Lv {lvl}",
    hero_subtitle: "強化獅子主角，守住城牆並獲得更多金幣。",
    heroCoin_title: "零用錢運 Lv {lvl}",
    heroCoin_desc: "金幣獲得 +{pct}%",
    heroAttack_title: "用力投擲 Lv {lvl}",
    heroAttack_desc: "基礎攻擊 +{bonus}",
    heroCrit_title: "弱點眼力 Lv {lvl}",
    heroCrit_desc: "爆擊率 {pct}%",
    heroCritDamage_title: "爆擊力道 Lv {lvl}",
    heroCritDamage_desc: "爆擊傷害 x{mul}",
    heroSpeed_title: "快速手感 Lv {lvl}",
    heroSpeed_desc: "飛行速度 +{bonus}",
    diamondPower_title: "鑽石專注 Lv {lvl}",
    diamondPower_desc: "基礎攻擊 +{bonus}，消耗鑽石升級",
    equip_weapons: "攜帶武器 8",
    equip_backpack: "背包",
    wallHp_title: "城牆血量 Lv {lvl}",
    wallHp_desc: "最大血量 {val}",
    wallGuard_title: "牆面加固 Lv {lvl}",
    wallGuard_desc: "城牆受傷 -{val}",
    wallRegen_title: "自動修補 Lv {lvl}",
    wallRegen_desc: "每 {sec} 秒回復 {val} 血量",
    settings_progress: "進度",
    settings_unlocked_stages: "已解鎖到第 {count} 關",
    settings_pause_question: "要繼續或離開戰鬥？",
    language: "語言",
    language_desc: "選擇顯示語言",
    back_lobby: "回大廳",
    upgrade_panel_title: "選擇強化",
    upgrade_wave_complete: "第 {wave} 波完成",
    settlement_title: "戰鬥結算",
    settlement_new_clear: "新關卡挑戰成功！",
    settlement_reclear: "已通關關卡完成！",
    settlement_unlocked: "解鎖第 {id} 關！",
    settlement_no_drops: "本次沒有掉落武器",
    settlement_diamond_reward: "王關首通獎勵",
    settlement_diamond_hint: "每個王關首次通關可獲得鑽石獎勵。",
    btn_next: "下一關",
    btn_confirm: "回關卡選擇",
    btn_resume: "繼續",
    btn_leave: "離開戰鬥",
    btn_start: "開始",
    btn_play_again: "再玩一次",
    btn_stage_select: "回關卡選擇",
    stage_waves: "{count} 波",
    stage_reward: "約 {coins} 金幣",
    stage_boss: "王關",
    beast_guide_title: "野獸情報",
    beast_guide_hint: "選關前先看每種野獸的特色。",
    beast_role_runner: "速度快",
    beast_role_wobbler: "左右擺動",
    beast_role_tank: "血厚護甲",
    beast_role_breaker: "破牆力強",
    beast_role_dasher: "衝刺突擊",
    beast_role_caster: "路線刁鑽",
    beast_role_sprinter: "極速突進",
    beast_role_bruiser: "高血高傷",
    beast_stat_hp: "血量",
    beast_stat_speed: "速度",
    beast_stat_damage: "傷害",
    weapon_modal_empty: "點選武器查看攻擊、冷卻和合成變化",
    weapon_upgrade_tip: "同階背包武器可合成升級",
    weapon_stats_dmg: "攻擊 {val}",
    weapon_stats_cd: "冷卻 {val}秒",
    weapon_stats_spd: "飛行 {val}",
    weapon_stats_size: "大小 {val}",
    weapon_max_tier: "已達目前最高合成階級",
    weapon_next_tier_preview: "x{lvl} → x{next}：攻擊 {dmg} / 冷卻 {cd}秒 / 大小 {size}",
    upgrade_preview: "{current} → {next}",
    upgrade_none: "尚未強化",
    defeat_title: "城牆爆了",
    defeat_desc: "關卡 {lvl}  本場金幣 {coins}",
    victory_title: "勝利！",
    victory_challenge_success: "挑戰成功！",
    victory_stage_clear: "通關成功！",
    loading_progress: "載入中 {pct}%",
    load_fail: "素材讀取失敗",
    load_fail_desc: "載入失敗，請重新整理",
    enemy_boar: "野豬衝鋒者",
    enemy_hyena: "鬣狗突襲者",
    enemy_rhino: "重甲犀牛",
    enemy_buffalo: "狂奔水牛",
    enemy_hawk: "天空猛鷹",
    enemy_bear: "黑熊猛獸",
    enemy_tiger: "迅捷老虎",
    enemy_crocodile: "鱷魚獸王",
    boss_spawned: "{name} 王出現！",
    boss_label: "{name} 王 -{pct}%{shield}",
    boss_shield: "盾 {count}",
    weapon_eraser: "橡皮擦",
    weapon_pencil: "鉛筆",
    weapon_ruler: "尺",
    upgrade_damage_name: "銳利橡皮擦",
    upgrade_damage_desc: "武器傷害 +1",
    upgrade_cooldown_name: "快速出手",
    upgrade_cooldown_desc: "武器冷卻 -15%",
    upgrade_double_name: "雙重投擲",
    upgrade_double_desc: "每次多丟 1 個",
    upgrade_sideShot_name: "左右斜射",
    upgrade_sideShot_desc: "正面攻擊時額外往左右各丟 1 個",
    upgrade_burst_name: "連續投擲",
    upgrade_burst_desc: "每次出手追加 1 波連射",
    upgrade_size_name: "大型文具",
    upgrade_size_desc: "武器變大 20%",
    upgrade_wallHp_name: "緊急修補",
    upgrade_wallHp_desc: "回復 12 點牆血量",
    upgrade_coinMultiplier_name: "零用錢加倍",
    upgrade_coinMultiplier_desc: "金幣收益提升 35%",
    upgrade_pierce_name: "穿透投擲",
    upgrade_pierce_desc: "武器可多穿透 1 隻敵人",
    upgrade_explode_name: "爆裂文具",
    upgrade_explode_desc: "命中時對附近敵人造成濺射傷害",
    upgrade_lifeSteal_name: "守城回復",
    upgrade_lifeSteal_desc: "擊敗敵人時回復 3 點牆血量",
    upgrade_slow_name: "獅吼震懾",
    upgrade_slow_desc: "命中時有機率讓野獸短暫變慢",
    roar_label: "獅吼！",
    crit_label: "暴"
  }
};

Object.assign(dictionary["zh-Hant"], {
  skill_report_title: "戰鬥表現",
  skill_focus: "城牆防守",
  skill_reaction: "野獸控制",
  skill_problem_solving: "強化規劃",
  skill_report_win_message: "守得很棒！城牆成功撐住，強化規劃也發揮效果。",
  skill_report_defeat_message: "這次城牆失守了；調整配裝或路線火力後再試一次。",
});


Object.assign(dictionary.en, {
  browser_title: "Fantasy Lion Defense - WeightPlay",
  locked: "Stage locked.",
  weapon_next_tier_preview: "x{lvl} -> x{next}: Damage {dmg} / Cooldown {cd}s / Size {size}",
  game_title: "Fantasy Lion Defense",
  hud_guard: "Guard",
  talent_points: "Talent Points",
  talent_tree_title: "Lionheart Talent Tree",
  talent_tree_hint: "Spend Talent Points between battles. Every branch feeds the same build.",
  talent_wall_hint: "Wall talents share the Lionheart tree and power the same battle build.",
  talent_branch_hero: "Lionheart",
  talent_branch_battle: "Battle Arts",
  talent_branch_wall: "Rampart",
  talent_rank: "Rank {level}/{max}",
  talent_cost: "Cost {cost}",
  talent_locked: "Unlock the previous talent first",
  talent_maxed: "Mastered",
  talent_buy: "Unlock",
  ability_volley_name: "Pride Volley",
  ability_volley_desc: "Launch a fan of empowered school-supply shots.",
  ability_aegis_name: "Wall Aegis",
  ability_aegis_desc: "Block wall hits and lash nearby beasts with thorns.",
  ability_ready: "READY",
  ability_cooldown: "{seconds}s",
  ability_volley_label: "VOLLEY!",
  ability_aegis_label: "AEGIS!",
  settlement_talent_reward: "Talent Point +{count}",
  shield_blocked: "BLOCK",
  talent_lionInstinct_name: "Lion Instinct",
  talent_lionInstinct_desc: "Base attack and crit chance rise.",
  talent_roarMastery_name: "Roar Mastery",
  talent_roarMastery_desc: "Roar reaches farther and cools down faster.",
  talent_volleyMastery_name: "Volley Mastery",
  talent_volleyMastery_desc: "Pride Volley gains extra shots and damage.",
  talent_thunderSigil_name: "Thunder Sigil",
  talent_thunderSigil_desc: "Volley shots gain a stronger chain reaction.",
  talent_wallAegis_name: "Aegis Core",
  talent_wallAegis_desc: "Wall Aegis stores more shield charges.",
  talent_thornRampart_name: "Thorn Rampart",
  talent_thornRampart_desc: "Wall impacts retaliate against nearby beasts.",
  talent_fortifiedCore_name: "Fortified Core",
  talent_fortifiedCore_desc: "Increase max wall HP and repair strength.",
  upgrade_thunder_name: "Thunder Chain",
  upgrade_thunder_desc: "Every 4 hits trigger lightning on a nearby beast.",
  upgrade_barrier_name: "Wall Charm",
  upgrade_barrier_desc: "Gain 1 wall shield and restore 8 Wall HP.",
  upgrade_fury_name: "Lionheart Fury",
  upgrade_fury_desc: "Crit Chance +8%; Roar cooldown -1s.",
});

Object.assign(dictionary["zh-Hant"], {
  browser_title: "\u5947\u5e7b\u7345\u5b50\u9632\u885b - WeightPlay",
  locked: "\u95dc\u5361\u5c1a\u672a\u89e3\u9396\u3002",
  menu_title: "\u4e3b\u9078\u55ae",
  menu_settings: "\u8a2d\u5b9a",
  language: "\u8a9e\u8a00",
});

Object.assign(dictionary["zh-Hant"], {
  game_title: "奇幻獅子防衛",
  menu_title: "主選單",
  hud_stage: "關卡",
  hud_wave: "波次",
  hud_coins: "金幣",
  tab_character: "英雄",
  tab_equipment: "武器",
  tab_battle: "關卡",
  tab_wall: "城牆",
  tab_settings: "設定",
  menu_character: "英雄能力",
  menu_equipment: "武器強化",
  menu_battle: "選擇關卡",
  menu_wall: "城牆強化",
  menu_settings: "設定",
  hero_title: "獅子英雄 Lv {lvl}",
  hero_subtitle: "升級獅子英雄，守住城牆並收集更多金幣。",
  heroCoin_title: "幸運零用錢 Lv {lvl}",
  heroCoin_desc: "金幣獲得 +{pct}%",
  heroAttack_title: "強力投擲 Lv {lvl}",
  heroAttack_desc: "基礎攻擊 +{bonus}",
  heroCrit_title: "弱點觀察 Lv {lvl}",
  heroCrit_desc: "爆擊機率 {pct}%",
  heroCritDamage_title: "爆擊力道 Lv {lvl}",
  heroCritDamage_desc: "爆擊傷害 x{mul}",
  heroSpeed_title: "快速手感 Lv {lvl}",
  heroSpeed_desc: "投射速度 +{bonus}",
  diamondPower_title: "鑽石專注 Lv {lvl}",
  diamondPower_desc: "基礎攻擊 +{bonus}，消耗鑽石升級",
  equip_weapons: "攜帶武器 8",
  equip_backpack: "背包",
  wallHp_title: "城牆生命 Lv {lvl}",
  wallHp_desc: "最大生命 {val}",
  wallGuard_title: "城牆加固 Lv {lvl}",
  wallGuard_desc: "城牆受傷 -{val}",
  wallRegen_title: "自動修復 Lv {lvl}",
  wallRegen_desc: "每 {sec} 秒恢復 {val} 生命",
  settings_progress: "進度",
  settings_unlocked_stages: "已解鎖到第 {count} 關",
  settings_pause_question: "要繼續戰鬥還是離開？",
  language: "語言",
  language_desc: "選擇顯示語言",
  back_lobby: "返回大廳",
  upgrade_panel_title: "選擇強化",
  upgrade_wave_complete: "第 {wave} 波完成",
  settlement_title: "戰鬥結算",
  settlement_new_clear: "首次通關挑戰完成！",
  settlement_reclear: "已通關關卡完成！",
  settlement_unlocked: "解鎖第 {id} 關！",
  settlement_no_drops: "這次沒有掉落武器",
  settlement_diamond_reward: "王關首通獎勵",
  settlement_diamond_hint: "每個王關首次通關都可以獲得鑽石獎勵。",
  skill_report_title: "戰鬥表現",
  skill_focus: "城牆防守",
  skill_reaction: "野獸控制",
  skill_problem_solving: "強化規劃",
  skill_wall_value: "城牆 {pct}%",
  skill_beasts_value: "擊敗 {defeated}/{total}",
  skill_upgrades_value: "強化 {count} 次",
  skill_stars_aria: "5 顆星中的 {count} 顆",
  skill_report_win_message: "守得很好！城牆成功撐住，強化規劃也發揮效果。",
  skill_report_defeat_message: "這次城牆失守了；調整配裝或路線火力後再挑戰。",
  btn_next: "下一關",
  btn_confirm: "回到選單",
  btn_resume: "繼續",
  btn_leave: "離開戰鬥",
  btn_start: "開始",
  btn_play_again: "再玩一次",
  btn_stage_select: "選擇關卡",
  stage_waves: "{count} 波",
  stage_reward: "約 {coins} 金幣",
  stage_boss: "王關",
  beast_guide_title: "野獸情報",
  beast_guide_hint: "選關前先了解每種野獸的特色。",
  beast_role_runner: "速度快",
  beast_role_wobbler: "左右擺動",
  beast_role_tank: "血厚護甲",
  beast_role_breaker: "破牆力強",
  beast_role_dasher: "衝刺突擊",
  beast_role_caster: "路線刁鑽",
  beast_role_sprinter: "極速突進",
  beast_role_bruiser: "高血高傷",
  beast_stat_hp: "生命",
  beast_stat_speed: "速度",
  beast_stat_damage: "傷害",
  weapon_modal_empty: "選擇武器查看攻擊、冷卻與合成資訊。",
  weapon_upgrade_tip: "合成相同背包武器可以升級。",
  weapon_stats_dmg: "攻擊 {val}",
  weapon_stats_cd: "冷卻 {val}秒",
  weapon_stats_spd: "飛行 {val}",
  weapon_stats_size: "大小 {val}",
  weapon_max_tier: "已達最高等級",
  weapon_next_tier_preview: "x{lvl} -> x{next}：攻擊 {dmg} / 冷卻 {cd}秒 / 大小 {size}",
  upgrade_preview: "{current} -> {next}",
  upgrade_none: "尚未升級",
  defeat_title: "城牆被攻破",
  defeat_desc: "第 {lvl} 關  獲得金幣：{coins}",
  victory_title: "勝利！",
  victory_challenge_success: "挑戰完成！",
  victory_stage_clear: "關卡完成！",
  loading_progress: "載入中 {pct}%",
  load_fail: "素材載入失敗",
  load_fail_desc: "載入時發生問題，請重新整理頁面。",
  enemy_boar: "野豬",
  enemy_hyena: "鬣狗",
  enemy_rhino: "裝甲犀牛",
  enemy_buffalo: "衝鋒水牛",
  enemy_hawk: "天空獵鷹",
  enemy_bear: "黑熊",
  enemy_tiger: "迅捷老虎",
  enemy_crocodile: "鱷魚王",
  boss_spawned: "{name} 王出現！",
  boss_label: "{name} 王 -{pct}%{shield}",
  boss_shield: "護盾 {count}",
  weapon_eraser: "橡皮擦",
  weapon_pencil: "鉛筆",
  weapon_ruler: "尺",
  upgrade_damage_name: "強力橡皮擦",
  upgrade_damage_desc: "武器傷害 +1",
  upgrade_cooldown_name: "快速出手",
  upgrade_cooldown_desc: "武器冷卻 -15%",
  upgrade_double_name: "雙重投擲",
  upgrade_double_desc: "每次多投出 1 個武器",
  upgrade_sideShot_name: "斜線支援",
  upgrade_sideShot_desc: "向兩側斜線多投出武器",
  upgrade_burst_name: "連續投擲",
  upgrade_burst_desc: "每次攻擊多發射一波",
  upgrade_size_name: "巨大文具",
  upgrade_size_desc: "武器大小 +20%",
  upgrade_wallHp_name: "城牆修復",
  upgrade_wallHp_desc: "恢復 12 點城牆生命",
  upgrade_coinMultiplier_name: "金幣加成",
  upgrade_coinMultiplier_desc: "獲得金幣 +35%",
  upgrade_pierce_name: "穿透投擲",
  upgrade_pierce_desc: "武器可多穿透 1 名敵人",
  upgrade_explode_name: "爆裂文具",
  upgrade_explode_desc: "命中時會對附近敵人造成濺射傷害",
  upgrade_lifeSteal_name: "守護精神",
  upgrade_lifeSteal_desc: "擊敗敵人時恢復 3 點城牆生命",
  upgrade_slow_name: "獅吼震懾",
  upgrade_slow_desc: "命中時有機會短暫緩速野獸",
  roar_label: "獅吼！",
  crit_label: "爆擊",
});

dictionary.es = {
  game_title:"Defensa del León Fantástico",browser_title:"Defensa del León Fantástico - WeightPlay",menu_title:"Menú principal",hud_stage:"Nivel",hud_wave:"Oleada",hud_coins:"Monedas",tab_character:"Héroe",tab_equipment:"Armas",tab_battle:"Niveles",tab_wall:"Muro",tab_settings:"Ajustes",menu_character:"Atributos del héroe",menu_equipment:"Mejorar armas",menu_battle:"Elegir nivel",menu_wall:"Mejorar muro",menu_settings:"Ajustes",
  hero_title:"Héroe león Nv.{lvl}",hero_subtitle:"Mejora al león para defender el muro y recoger más monedas.",heroCoin_title:"Suerte de bolsillo Nv.{lvl}",heroCoin_desc:"Monedas +{pct}%",heroAttack_title:"Lanzamiento fuerte Nv.{lvl}",heroAttack_desc:"Ataque base +{bonus}",heroCrit_title:"Vista de puntos débiles Nv.{lvl}",heroCrit_desc:"Probabilidad crítica {pct}%",heroCritDamage_title:"Fuerza crítica Nv.{lvl}",heroCritDamage_desc:"Daño crítico x{mul}",heroSpeed_title:"Tacto rápido Nv.{lvl}",heroSpeed_desc:"Velocidad de proyectil +{bonus}",diamondPower_title:"Concentración de diamante Nv.{lvl}",diamondPower_desc:"Ataque base +{bonus}, pagado con diamantes",
  equip_weapons:"8 armas equipadas",equip_backpack:"Mochila",wallHp_title:"Vida del muro Nv.{lvl}",wallHp_desc:"Vida máxima {val}",wallGuard_title:"Fortificar muro Nv.{lvl}",wallGuard_desc:"Daño al muro -{val}",wallRegen_title:"Reparación automática Nv.{lvl}",wallRegen_desc:"Recupera {val} de vida cada {sec} s",settings_progress:"Progreso",settings_unlocked_stages:"Desbloqueado hasta el nivel {count}",settings_pause_question:"¿Continuar o salir de la batalla?",language:"Idioma",language_desc:"Elige el idioma",back_lobby:"Volver al vestíbulo",
  upgrade_panel_title:"Elegir mejora",upgrade_wave_complete:"Oleada {wave} completada",settlement_title:"Resumen de batalla",settlement_new_clear:"¡Primer desafío completado!",settlement_reclear:"¡Nivel repetido completado!",settlement_unlocked:"¡Nivel {id} desbloqueado!",settlement_no_drops:"Esta vez no cayó ningún arma",settlement_diamond_reward:"Bono por primer jefe",settlement_diamond_hint:"Completa cada nivel de jefe una vez para ganar diamantes.",skill_report_title:"Rendimiento de batalla",skill_focus:"Defensa del muro",skill_reaction:"Control de bestias",skill_problem_solving:"Plan de mejoras",skill_wall_value:"Muro {pct}%",skill_beasts_value:"Bestias {defeated}/{total}",skill_upgrades_value:"Elecciones {count}",skill_stars_aria:"{count} de 5 estrellas",skill_report_win_message:"¡Gran defensa! El muro resistió y el plan de mejoras dio resultado.",skill_report_defeat_message:"El muro cayó esta vez. Ajusta la configuración o la cobertura de carriles e inténtalo de nuevo.",
  btn_next:"Siguiente nivel",btn_confirm:"Volver al menú",btn_resume:"Continuar",btn_leave:"Salir de la batalla",btn_start:"Empezar",btn_play_again:"Jugar otra vez",btn_stage_select:"Elegir nivel",stage_waves:"{count} oleadas",stage_reward:"~{coins} monedas",stage_boss:"Jefe",beast_guide_title:"Guía de bestias",beast_guide_hint:"Conoce cada bestia antes de elegir nivel.",beast_role_runner:"Corredor rápido",beast_role_wobbler:"Zigzag",beast_role_tank:"Armadura pesada",beast_role_breaker:"Rompe muros",beast_role_dasher:"Ataque veloz",beast_role_caster:"Ruta engañosa",beast_role_sprinter:"Muy rápido",beast_role_bruiser:"Golpe pesado",beast_stat_hp:"Vida",beast_stat_speed:"Velocidad",beast_stat_damage:"Daño",
  weapon_modal_empty:"Elige un arma para ver daño, recarga y detalles de fusión.",weapon_upgrade_tip:"Fusiona objetos iguales de la mochila para mejorar.",weapon_stats_dmg:"Daño {val}",weapon_stats_cd:"Recarga {val} s",weapon_stats_spd:"Velocidad {val}",weapon_stats_size:"Tamaño {val}",weapon_max_tier:"Nivel máximo alcanzado",weapon_next_tier_preview:"x{lvl} -> x{next}: Daño {dmg} / Recarga {cd}s / Tamaño {size}",upgrade_preview:"{current} -> {next}",upgrade_none:"Sin mejorar",defeat_title:"Muro destruido",defeat_desc:"Nivel {lvl}  Monedas: {coins}",victory_title:"¡Victoria!",victory_challenge_success:"¡Desafío completado!",victory_stage_clear:"¡Nivel completado!",loading_progress:"Cargando {pct}%",load_fail:"Error al cargar recursos",load_fail_desc:"No se pudo cargar. Actualiza la página.",locked:"Nivel bloqueado.",
  enemy_boar:"Jabalí",enemy_hyena:"Hiena embaucadora",enemy_rhino:"Rinoceronte acorazado",enemy_buffalo:"Búfalo cargador",enemy_hawk:"Halcón celeste",enemy_bear:"Oso negro",enemy_tiger:"Tigre veloz",enemy_crocodile:"Rey cocodrilo",boss_spawned:"¡Apareció el jefe {name}!",boss_label:"Jefe {name} -{pct}%{shield}",boss_shield:"Escudo {count}",weapon_eraser:"Goma",weapon_pencil:"Lápiz",weapon_ruler:"Regla",
  upgrade_damage_name:"Goma afilada",upgrade_damage_desc:"Daño de arma +1",upgrade_cooldown_name:"Manos rápidas",upgrade_cooldown_desc:"Recarga de arma -15%",upgrade_double_name:"Lanzamiento doble",upgrade_double_desc:"Lanza 1 arma adicional",upgrade_sideShot_name:"Disparo lateral",upgrade_sideShot_desc:"Lanza 2 armas adicionales en diagonal",upgrade_burst_name:"Ráfaga de lanzamientos",upgrade_burst_desc:"Cada lanzamiento dispara una oleada adicional",upgrade_size_name:"Material gigante",upgrade_size_desc:"Tamaño de arma +20%",upgrade_wallHp_name:"Reparar muro",upgrade_wallHp_desc:"Restaura 12 de vida del muro",upgrade_coinMultiplier_name:"Bono de paga",upgrade_coinMultiplier_desc:"Monedas ganadas +35%",upgrade_pierce_name:"Lanzamiento penetrante",upgrade_pierce_desc:"Las armas atraviesan 1 enemigo más",upgrade_explode_name:"Material explosivo",upgrade_explode_desc:"Los golpes dañan a enemigos cercanos",upgrade_lifeSteal_name:"Espíritu guardián",upgrade_lifeSteal_desc:"Las derrotas restauran 3 de vida del muro",upgrade_slow_name:"Rugido de león",upgrade_slow_desc:"Los golpes pueden ralentizar brevemente",roar_label:"¡RUGIDO!",crit_label:"CRÍTICO"
};

dictionary.ar = {
  game_title: "الدفاع عن الأسد الخيالي",
  browser_title: "الدفاع عن الأسد الخيالي - WeightPlay",
  menu_title: "القائمة الرئيسية",
  hud_stage: "المرحلة",
  hud_wave: "الموجة",
  hud_coins: "العملات المعدنية",
  tab_character: "البطل",
  tab_equipment: "الأسلحة",
  tab_battle: "المراحل",
  tab_wall: "الجدار",
  tab_settings: "الإعدادات",
  menu_character: "إحصائيات البطل",
  menu_equipment: "ترقية الأسلحة",
  menu_battle: "حدد المرحلة",
  menu_wall: "ترقية الجدار",
  menu_settings: "الإعدادات",
  equip_backpack: "حقيبة الظهر",
  settings_progress: "التقدم",
  settings_unlocked_stages: "مفتوح حتى المرحلة {count}",
  settings_pause_question: "استئناف المعركة أم تركها؟",
  language: "اللغة",
  language_desc: "اختر لغة العرض",
  back_lobby: "العودة إلى الردهة",
  upgrade_panel_title: "حدد ترقية",
  upgrade_wave_complete: "اكتملت الموجة {wave}",
  settlement_title: "ملخص المعركة",
  settlement_new_clear: "اكتمل تحدي الإخلاء الأول!",
  settlement_reclear: "اكتملت إعادة المرحلة!",
  settlement_unlocked: "تم فتح المرحلة {id}!",
  settlement_no_drops: "لم يسقط أي سلاح هذه المرة",
  settlement_diamond_reward: "مكافأة إتمام الزعيم أول مرة",
  settlement_diamond_hint: "أكمل كل مرحلة زعيم مرة واحدة لتحصل على ماسات إضافية.",
  skill_report_title: "أداء المعركة",
  skill_focus: "دفاع الجدار",
  skill_reaction: "السيطرة على الوحوش",
  skill_problem_solving: "خطة الترقية",
  skill_wall_value: "الجدار {pct}%",
  skill_beasts_value: "الوحوش {defeated}/{total}",
  skill_upgrades_value: "الاختيارات {count}",
  skill_stars_aria: "{count} من أصل 5 نجوم",
  skill_report_win_message: "دفاع رائع! صمد الجدار وأثمرت خطة الترقية.",
  skill_report_defeat_message: "سقط الجدار هذه المرة. عدّل البناء أو تغطية الممر وحاول مرة أخرى.",
  btn_next: "المستوى التالي",
  btn_confirm: "العودة إلى القائمة",
  btn_resume: "استئناف",
  btn_leave: "ترك المعركة",
  btn_start: "ابدأ",
  btn_play_again: "العب مرة أخرى",
  btn_stage_select: "تحديد المرحلة",
  stage_waves: "{count} موجات",
  stage_reward: "~{coins} عملات معدنية",
  stage_boss: "زعيم",
  beast_guide_title: "دليل الوحش البري",
  beast_guide_hint: "تعرّف على كل وحش قبل اختيار المرحلة.",
  beast_stat_hp: "الصحة",
  beast_stat_speed: "السرعة",
  beast_stat_damage: "الضرر",
  weapon_modal_empty: "اختر سلاحًا لعرض الضرر وفترة التهدئة وتفاصيل الدمج.",
  weapon_upgrade_tip: "ادمج عناصر الحقيبة المتطابقة للترقية.",
  weapon_stats_dmg: "الضرر {val}",
  weapon_stats_cd: "فترة التهدئة {val}ث",
  weapon_stats_spd: "السرعة {val}",
  weapon_stats_size: "الحجم {val}",
  weapon_max_tier: "تم بلوغ أعلى مستوى",
  upgrade_preview: "{current} ← {next}",
  upgrade_none: "لم تتم الترقية",
  defeat_title: "تم تدمير الجدار",
  victory_title: "النصر!",
  victory_challenge_success: "اكتمل التحدي!",
  victory_stage_clear: "اكتملت المرحلة!",
  loading_progress: "جارٍ التحميل {pct}%",
  load_fail: "فشل تحميل الأصول",
  load_fail_desc: "فشل التحميل. يرجى تحديث الصفحة.",
  enemy_boar: "الخنزير البري",
  enemy_hyena: "الضبع المحتال",
  enemy_rhino: "وحيد القرن المدرع",
  enemy_buffalo: "الجاموس المهاجم",
  enemy_hawk: "الصقر السماوي",
  enemy_bear: "الدب الأسود",
  enemy_tiger: "النمر السريع",
  enemy_crocodile: "ملك التماسيح",
  weapon_eraser: "ممحاة",
  weapon_pencil: "قلم رصاص",
  weapon_ruler: "مسطرة",
  roar_label: "زئير!",
  crit_label: "ضربة حرجة",
  locked: "المرحلة مغلقة.",
};

Object.assign(dictionary["zh-Hant"], {
  game_title: "奇幻獅子防衛",
  browser_title: "奇幻獅子防衛 - WeightPlay",
  hud_guard: "護盾",
  talent_points: "天賦點",
  talent_tree_title: "獅心天賦樹",
  talent_tree_hint: "在戰鬥之間配置天賦點，三條分支會一起影響同一套戰術。",
  talent_wall_hint: "城牆天賦和獅心天賦共用同一棵樹，會直接強化戰鬥配置。",
  talent_branch_hero: "獅心",
  talent_branch_battle: "戰鬥技",
  talent_branch_wall: "城牆",
  talent_rank: "階級 {level}/{max}",
  talent_cost: "需要 {cost}",
  talent_locked: "先解鎖前置天賦",
  talent_maxed: "已精通",
  talent_buy: "解鎖",
  ability_volley_name: "獅心齊射",
  ability_volley_desc: "扇形射出強化文具彈幕。",
  ability_aegis_name: "城牆護盾",
  ability_aegis_desc: "擋下城牆傷害，並用荊棘反擊附近野獸。",
  ability_ready: "就緒",
  ability_cooldown: "{seconds}秒",
  ability_volley_label: "齊射！",
  ability_aegis_label: "護盾！",
  settlement_talent_reward: "天賦點 +{count}",
  shield_blocked: "格擋",
  talent_lionInstinct_name: "獅王直覺",
  talent_lionInstinct_desc: "提升基礎攻擊與爆擊率。",
  talent_roarMastery_name: "獅吼精通",
  talent_roarMastery_desc: "獅吼範圍更大、冷卻更快。",
  talent_volleyMastery_name: "齊射精通",
  talent_volleyMastery_desc: "獅心齊射增加彈數與傷害。",
  talent_thunderSigil_name: "雷霆印記",
  talent_thunderSigil_desc: "齊射的連鎖電擊更強。",
  talent_wallAegis_name: "護盾核心",
  talent_wallAegis_desc: "城牆護盾儲存更多層數。",
  talent_thornRampart_name: "荊棘城垣",
  talent_thornRampart_desc: "城牆受擊時反擊附近野獸。",
  talent_fortifiedCore_name: "加固核心",
  talent_fortifiedCore_desc: "提升城牆上限與修補效果。",
  upgrade_thunder_name: "雷霆連鎖",
  upgrade_thunder_desc: "每 4 次命中會對附近野獸引發閃電。",
  upgrade_barrier_name: "城牆護符",
  upgrade_barrier_desc: "獲得 1 層城牆護盾並回復 8 點血量。",
  upgrade_fury_name: "獅心狂熱",
  upgrade_fury_desc: "爆擊率 +8%；獅吼冷卻 -1 秒。",
});

let W = canvas.width;
let H = canvas.height;
let wallY = H * (1200 / 1688);
let heroY = H * .82;
const DATA = window.WONDER_DATA;
const enemyFiles = DATA.assets.enemies;
const imageSources = DATA.assets.images;

const images = {};
let enemyImages = [];
const LEVELS = DATA.levels;
const UPGRADES = DATA.upgrades;
const WEAPONS = DATA.weapons;
const ENEMY_TYPES = DATA.enemyTypes;
const TALENTS = window.LionTalents.nodes;
registerWonderCombatUpgrades();
const SAVE_KEY = "wonderCrashHighestUnlocked";
const PROFILE_KEY = "wonderCrashProfile";
const WEAPON_COOLDOWN = 1.35;
const WEAPON_DROP_RATE = 0.5;
const DIFFICULTY = {
  enemyHp: 0.82,
  enemySpeed: 0.9,
  enemyDamage: 0.78,
};

function registerWonderCombatUpgrades() {
  if (UPGRADES.some((upgrade) => upgrade.id === "slow")) return;
  UPGRADES.push({
    id: "slow",
    name: "Lion Roar",
    desc: "Hits can slow beasts for a short time",
    icon: "assets/weightplay-character-boom-mane-lion-block-v1.webp?v=70c35d54c2fd&wp-media=d28d14e0b485c3f7",
    effect: {
      slowChance: 0.32,
      slowDuration: 1.8,
      slowMultiplier: 0.55,
    },
  });
}

// Never replace a profile that could not be read or parsed with defaults.
let profileStorageBlocked = false;
let loaded = false;
let highestUnlocked = loadHighestUnlocked();
let profile = loadProfile();
saveProfile();
let activeMenuTab = "battle";
let activeBuildTab = "equipment";
let draggedWeaponId = null;
let draggedEquipSlot = null;
let draggedBackpackIndex = null;
let selectedWeaponInfo = { source: "equip", index: 0 };
let suppressEquipmentClick = false;
let floatingMessageTimer = null;
let settlementDecisionPending = false;
let pauseReturnIntent = false;
const equipmentPointerDrag = {
  active: false,
  started: false,
  pointerId: null,
  source: "",
  startX: 0,
  startY: 0,
  ghost: null,
};

// Keep browser-facing and control labels readable even while older combat-copy
// migrations are still being completed.
Object.assign(dictionary["zh-Hant"], {
  browser_title: "\u5947\u5e7b\u7345\u5b50\u9632\u885b - WeightPlay",
  menu_title: "\u4e3b\u9078\u55ae",
  menu_settings: "\u8a2d\u5b9a",
  language: "\u8a9e\u8a00",
});

const drag = {
  active: false,
  pointerId: null,
};

let state = makeState(0);
let lastTime = performance.now();
let hudElapsed = 0;

setLoadingProgress(0);

function makeState(levelIndex) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    running: false,
    gameOver: false,
    won: false,
    awaitingUpgrade: false,
    coinsBanked: false,
    score: 0,
    coins: 0,
    maxWallHp: getMaxWallHp(),
    wallHp: getMaxWallHp(),
    time: 0,
    roarCooldown: 0,
    roarPulse: 0,
    abilityCooldowns: { roar: 6, volley: 4, aegis: 8 },
    passiveShieldRemaining: 0, passiveShieldTimer: 0,
    abilityUses: { roar: 0, volley: 0, aegis: 0 },
    wallShield: getStartingWallShield(),
    wallWardTimer: 0,
    volleyPulse: 0,
    aegisPulse: 0,
    spawnTimer: 0.7,
    waveIndex: 0,
    waveSpawnRemaining: level.waves[0].count,
    waveSpawnedCount: 0,
    waveBreakTimer: 0,
    bossSpawnedForWave: -1,
    bossMinionTimer: 2.2,
    weaponTimers: buildInitialWeaponTimers(),
    weaponCooldowns: Array.from({ length: 8 }, () => getBaseWeaponCooldown()),
    wallRegenTimer: getWallRegenInterval(),
    weaponCooldownMultiplier: 1,
    projectileDamage: getBaseWeaponDamage(),
    projectileCount: 1,
    sideShots: 0,
    burstCount: 1,
    projectileSizeMultiplier: 1,
    pierceCount: 0,
    slowChance: 0,
    slowDuration: 0,
    slowMultiplier: 1,
    splashDamage: 0,
    splashRadius: 0,
    killHeal: 0,
    coinMultiplier: 1,
    chainEvery: 0,
    chainDamage: 0,
    hitCounter: 0,
    critChanceBonus: 0,
    roarCooldownReduction: 0,
    defeatedCount: 0,
    upgradeChoices: 0,
    talentPointsEarned: 0,
    specialization: profile.specialization,
    shootPulse: 0, impactPulse: 0, fireWallTimer: 0, elementalTick: 0,
    lastShotTime: -10, shotSequence: 0,
    stormCharge: 0, bastionTimer: 0,
    hero: {
      x: W / 2,
      y: heroY,
      width: Math.min(138, H*.085),
      height: Math.min(138, H*.085),
    },
    enemies: [],
    projectiles: [],
    bossProjectiles: [],
    hits: [],
    damageTexts: [],
    bossBanner: null,
  };
}

function triggerPassive(id) {
  if (!state?.running || !state.abilityCooldowns || !Object.hasOwn(state.abilityCooldowns, id)) return false;
  const cooldown = state.abilityCooldowns[id] || 0;
  if (cooldown > 0) {
    window.WeightPlayAudio?.play("feedback.error");
    return false;
  }
  if (id === "roar") activateRoar();
  if (id === "volley") activatePrideVolley();
  if (id === "aegis") activateWallAegis();
  state.abilityUses[id] = (state.abilityUses[id] || 0) + 1;
  syncPassiveAccessibility();
  return true;
}

function activateRoar() {
  const mastery = getTalentLevel("roarMastery");
  const cooldown = getRoarCooldown();
  state.abilityCooldowns.roar = cooldown;
  state.roarCooldown = cooldown;
  state.roarPulse = 0.5;
  state.impactPulse = .12;
  if (getTalentLevel('fireWall')) state.fireWallTimer = 4;
  const range = W * 0.3;
  for (const enemy of state.enemies) {
    if (Math.abs(enemy.x - state.hero.x) >= range || enemy.y <= wallY - H * 0.3) continue;
    enemy.y -= enemy.isBoss ? H * 0.02 : H * 0.08;
    enemy.slowTimer = Math.max(enemy.slowTimer || 0, 0.8);
    enemy.slowMultiplier = Math.min(enemy.slowMultiplier || 1, 0.7);
  }
  state.hits.push({ x: state.hero.x, y: wallY - H * 0.1, radius: 120 + mastery * 30, life: 0.5, roar: true });
  if(!defense3D)state.damageTexts.push({ x: state.hero.x, y: state.hero.y - 90, value: t("roar_label"), roar: true, life: 0.72, maxLife: 0.72 });
  window.WeightPlayAudio?.play("magic.cast");
}

function activatePrideVolley() {
  const entry = getEquippedWeaponSlots().find((candidate) => candidate?.weapon)
    || { weapon: getWeapon("eraser"), level: 1 };
  const count = 3 + getTalentLevel('inferno') * 2;
  const spread = 42;
  const damageScale = 1.15 * (1 + getTalentLevel('fireVolley') * .25);
  state.abilityCooldowns.volley = getVolleyCooldown();
  state.volleyPulse = 0.65;
  for (let index = 0; index < count; index += 1) {
    const offset = (index - (count - 1) / 2) * spread;
    fireProjectile(entry, offset, -28, offset * 1.05, {
      damageScale,
      pierceBonus: 1 + Math.floor(getTalentLevel("thunderSigil") / 2),
      ability: "volley",
    });
  }
  state.hits.push({ x: state.hero.x, y: state.hero.y - 74, radius: 70 + count * 8, life: 0.42, volley: true });
  if(!defense3D)state.damageTexts.push({ x: state.hero.x, y: state.hero.y - 104, value: t("ability_volley_label"), ability: true, life: 0.72, maxLife: 0.72 });
  window.WeightPlayAudio?.play("projectile.launch");
  if (getTalentLevel('tempest')) {
    for (const enemy of state.enemies.filter(e => e.hp > 0).slice(0, 8)) {
      damageEnemy(enemy, getDamageToEnemy(enemy, 4 * getTalentLevel('tempest')), false);
      state.hits.push({x:state.hero.x,y:state.hero.y,toX:enemy.x,toY:enemy.y,lightning:true,life:.28,maxLife:.28});
    }
  }
}

function activateWallAegis() {
  const mastery = getTalentLevel("wallAegis");
  state.abilityCooldowns.aegis = getAegisCooldown();
  state.passiveShieldRemaining = Math.min(4-state.wallShield, getAegisShieldCount());
  state.wallShield += state.passiveShieldRemaining;
  state.passiveShieldTimer = 6;
  state.wallWardTimer = 1.5;
  state.aegisPulse = 0.9;
  state.bastionTimer = getTalentLevel('bastion') ? 5 : 0;
  const heal = Math.min(state.maxWallHp - state.wallHp, getTalentLevel('repair') * 8);
  state.wallHp += Math.max(0, heal);
  state.hits.push({ x: W / 2, y: wallY, radius: W * 0.42, life: 0.46, shield: true });
  if(!defense3D)state.damageTexts.push({ x: W / 2, y: wallY - 46, value: t("ability_aegis_label"), ability: true, life: 0.72, maxLife: 0.72 });
  window.WeightPlayAudio?.play("magic.shield");
}

function syncPassiveAccessibility() {
  const description=window.LionTalents.copy(locale()).passive;
  if(canvas.getAttribute('aria-description')!==description)canvas.setAttribute('aria-description',description);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function preload() {
  let loadedCount = 0;
  const entries = Object.entries(imageSources);
  const totalCount = entries.length + enemyFiles.length;
  const loadWithProgress = (src) =>
    loadImage(src).then((image) => {
      loadedCount += 1;
      setLoadingProgress(loadedCount / totalCount);
      return image;
    });

  const loadedImages = await Promise.all(entries.map(([, src]) => loadWithProgress(src)));
  entries.forEach(([key], index) => {
    images[key] = loadedImages[index];
  });
  enemyImages = await Promise.all(enemyFiles.map(loadWithProgress));
  Defense3D = (await defenseModule)?.LionDefense3D;
  loaded = true;
  loadingPanel?.classList.add("hidden");
  if(!wonderTrial)window.WonderAnalytics?.track("game_ready", { game_id: "wonder-crash" });
  showWonderMain();
  if (profileStorageBlocked && !wonderTrial) showFloatingMessage(unlockSaveWarning());
}

function setLoadingProgress(progress) {
  const pct = Math.round(progress * 100);
  if (loadingText) loadingText.textContent = `${pct}%`;
  if (loadingFill) loadingFill.style.width = `${pct}%`;
  if (!overlayText) return;
  overlayText.textContent = t("loading_progress", { pct });
}

function restart() {
    const __wpPreviousRound = __wpMeasurement.roundKey;

  __wpReplayStart(() => startLevel(state.levelIndex));

    if (__wpMeasurement.roundKey !== __wpPreviousRound) { __wpMeasurement.restart = true; __wpNotifyMeasurement(); }
}

function useShortLandscapeBattle(width, height) {
  return width / height >= 1.5 && height <= 500;
}

function syncBattleCanvasOrientation(shortLandscape) {
  const nextWidth = shortLandscape ? 1520 : 950;
  const nextHeight = shortLandscape ? 700 : 1688;
  if (canvas.width === nextWidth && canvas.height === nextHeight) return;
  const oldWidth = W;
  const oldHeight = H;
  const scalePoint = (point) => {
    if (!point) return;
    if (Number.isFinite(point.x)) point.x = point.x / oldWidth * nextWidth;
    if (Number.isFinite(point.y)) point.y = point.y / oldHeight * nextHeight;
    for (const key of ['baseX','targetX','vx']) if (Number.isFinite(point[key])) point[key] *= nextWidth/oldWidth;
    if (Number.isFinite(point.speed)) point.speed *= nextHeight/oldHeight;
  };
  scalePoint(state?.hero);
  for (const key of ["enemies", "projectiles", "bossProjectiles", "hits", "damageTexts"]) {
    state?.[key]?.forEach(scalePoint);
  }
  canvas.width = nextWidth;
  canvas.height = nextHeight;
  W = nextWidth;
  H = nextHeight;
  wallY = H * (1200 / 1688);
  heroY = H * .82;
  if (state?.hero) { state.hero.y = heroY; state.hero.width = state.hero.height = Math.min(138,H*.085); }
  canvas.dataset.orientation = shortLandscape ? "landscape" : "portrait";
}

function updateBattleShell() {
  if (!document.body.classList.contains("wonder-playing")) return;
  const width = Math.max(1, document.documentElement.clientWidth || window.innerWidth);
  const viewportHeight = Math.max(1, document.documentElement.clientHeight || window.innerHeight);
  const reserveHeight = Math.max(0, Number(window.WeightPlayLayout?.reserveHeight) || 0);
  const height = Math.max(1, viewportHeight - reserveHeight);
  const shortLandscape = useShortLandscapeBattle(width, height);
  syncBattleCanvasOrientation(shortLandscape);
}

function setBattleShellActive(active) {
  document.body.classList.toggle("wonder-playing", active);
  battleAdReserve?.toggleAttribute("data-active", active);
  if (active) {
    updateBattleShell();
    requestAnimationFrame(updateBattleShell);
  }
  window.dispatchEvent(new Event("weightplay:battle-sync"));
}

function setPauseBattleAccessibility(covered) {
  if (!canvas) return;
  canvas.inert = covered;
  if (covered) canvas.setAttribute("aria-hidden", "true");
  else canvas.removeAttribute("aria-hidden");
}

window.addEventListener("resize", updateBattleShell);

async function startLevel(levelIndex) {
  if(wonderTrial&&(!trialActive||!await trialAPI.validate()||!trialActive))return;
  actionGuide?.stop();
  if (!wonderTrial && levelIndex + 1 > highestUnlocked) {
    showFloatingMessage(t("locked"));
    window.WeightPlayAudio?.play("feedback.error");
    return;
  }
  clearFloatingMessage();
  if (!prepareDefense()) return;
  movementKeys.clear();
  pauseReturnIntent = false;
  state = makeState(levelIndex);
  state.running = true;
  scheduleGameLoop();
  setPauseBattleAccessibility(false);
  canvas.dataset.heroX = String(state.hero.x);
  setBattleShellActive(true);
  window.WonderCrashFrame?.moveOverlay("battle");
  wonderMain.classList.add("hidden");
  wonderStageBack.classList.add("hidden");
  document.body.classList.add("wonder-tutorial-hidden");
  backToMenuBtn.classList.remove("hidden");
  settingsBtn.classList.remove("hidden");
  battleHud.classList.remove("hidden");
  menuCoinLine.classList.add("hidden");
  menuTabs.classList.add("hidden");
  overlay.classList.remove("settlement-screen", "equipment-screen");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  overlay.classList.add("hidden");
  window.WonderCrashFrame?.activate("battle");
  hudElapsed = 0;
  updateHud();
  syncPassiveAccessibility();
  requestAnimationFrame(() => canvas.focus({ preventScroll: true }));
  window.WeightPlayAudio?.play("game.start");

    __wpMeasurement.roundKey = {}; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.stageId = levelIndex + 1; __wpMeasurement.stageIdAuthoritative = true; __wpMeasurement.rewardEligible = !wonderTrial && levelIndex + 1 === highestUnlocked; __wpMeasurement.saveSucceeded = false; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement();
  if(!wonderTrial)startActionLesson();
}

window.addEventListener("keydown", (event) => {
  if (state.running && ['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(event.code)) {
    event.preventDefault();
    movementKeys.add(event.code);
    return;
  }
});
window.addEventListener('keyup', event => movementKeys.delete(event.code));
window.addEventListener('blur', () => { movementKeys.clear(); if (state.running) showPauseMenu(); });
document.addEventListener('visibilitychange', () => { movementKeys.clear(); if (document.hidden && state.running) showPauseMenu(); lastTime = performance.now(); });
window.addEventListener('pagehide', () => { stopGameLoop(); disposeDefense(); });
window.addEventListener('pageshow', event => { if (event.persisted && loaded && state.running) showPauseMenu(); });

startBtn.addEventListener("click", () => {
  if (state.won && state.levelIndex + 1 < LEVELS.length) {
    startLevel(state.levelIndex + 1);
    return;
  }
  if (state.won && state.levelIndex + 1 >= LEVELS.length) {
    showMainMenu("battle");
    return;
  }
  restart();
});
menuTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-menu-tab]");
  if (!button) return;
  showMainMenu(button.dataset.menuTab === "build" ? activeBuildTab : button.dataset.menuTab);
});
buildSectionTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-build-tab]");
  if (!button) return;
  showMainMenu(button.dataset.buildTab);
});
upgradeGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-upgrade]");
  if (!button) return;
  chooseUpgrade(button.dataset.upgrade);
});
profilePanel.addEventListener("click", (event) => {
  const settlementAction = event.target.closest("[data-settlement-action]");
  if (settlementAction) {
    handleSettlementAction(settlementAction.dataset.settlementAction);
    return;
  }
  const talentButton = event.target.closest("button[data-talent]");
  if (talentButton) {
    inspectTalent(talentButton.dataset.talent);
    return;
  }
  if (event.target.closest('[data-talent-reset]')) { resetTalents(); return; }
  if (event.target.closest('[data-wall-talent]')) {
    const id=profile.specialization==='fire'?'fireWall':profile.specialization==='storm'?'stormWall':'thorns';
    showMainMenu('talents');inspectTalent(id);return;
  }
  const button = event.target.closest("button[data-profile-upgrade]");
  if (button) {
    buyProfileUpgrade(button.dataset.profileUpgrade);
    return;
  }
  if (activeMenuTab !== "equipment" || suppressEquipmentClick) return;
  const slot = event.target.closest("[data-equip-slot]");
  const backpackItem = event.target.closest("[data-backpack-index]");
  if (slot) {
    selectWeaponInfo("equip", Number(slot.dataset.equipSlot));
    return;
  }
  if (backpackItem) selectWeaponInfo("bag", Number(backpackItem.dataset.backpackIndex));
});
profilePanel.addEventListener("dragstart", (event) => {
  const item = event.target.closest("[data-backpack-weapon]");
  const slot = event.target.closest("[data-equip-slot]");
  if (item) {
    draggedWeaponId = item.dataset.backpackWeapon;
    draggedEquipSlot = null;
    draggedBackpackIndex = Number(item.dataset.backpackIndex);
    event.dataTransfer.setData("text/plain", `bag:${draggedBackpackIndex}`);
    return;
  }
  if (slot && getEquippedSlot(Number(slot.dataset.equipSlot))) {
    draggedWeaponId = null;
    draggedEquipSlot = Number(slot.dataset.equipSlot);
    draggedBackpackIndex = null;
    event.dataTransfer.setData("text/plain", `slot:${draggedEquipSlot}`);
  }
});
profilePanel.addEventListener("dragover", (event) => {
  const slot = event.target.closest("[data-equip-slot]");
  const backpack = event.target.closest("[data-backpack-drop]");
  if (!slot && !backpack) return;
  event.preventDefault();
  if (slot) slot.classList.add("drag-over");
});
profilePanel.addEventListener("dragleave", (event) => {
  const slot = event.target.closest("[data-equip-slot]");
  if (slot) slot.classList.remove("drag-over");
});
profilePanel.addEventListener("drop", (event) => {
  const slot = event.target.closest("[data-equip-slot]");
  const backpackItem = event.target.closest("[data-backpack-index]");
  const backpack = event.target.closest("[data-backpack-drop]");
  if (!slot && !backpack) return;
  event.preventDefault();
  if (slot) {
    slot.classList.remove("drag-over");
    handleEquipDrop(Number(slot.dataset.equipSlot), event.dataTransfer.getData("text/plain"));
    return;
  }
  if (backpackItem) {
    handleBackpackDrop(Number(backpackItem.dataset.backpackIndex), event.dataTransfer.getData("text/plain"));
    return;
  }
  if (backpack) unequipWeapon(draggedEquipSlot);
});
profilePanel.addEventListener("pointerdown", startEquipmentPointerDrag);
profilePanel.addEventListener("pointermove", moveEquipmentPointerDrag);
profilePanel.addEventListener("pointerup", finishEquipmentPointerDrag);
profilePanel.addEventListener("pointercancel", cancelEquipmentPointerDrag);
settingsBtn.addEventListener("click", showPauseMenu);
backToMenuBtn.addEventListener("click", () => showPauseMenu(true));
resumeBtn.addEventListener("click", resumeBattle);
leaveBtn.addEventListener("click", leaveBattle);
weaponModalClose.addEventListener("click", closeWeaponModal);
weaponModal.addEventListener("click", (event) => {
  if (event.target === weaponModal) closeWeaponModal();
});
canvas.addEventListener("pointerdown", startDrag);
canvas.addEventListener("pointermove", moveDrag);
canvas.addEventListener("pointerup", stopDrag);
canvas.addEventListener("pointercancel", stopDrag);
canvas.addEventListener("lostpointercapture", stopDrag);
document.addEventListener("pointerup", stopDrag);
document.addEventListener("pointercancel", stopDrag);

function scheduleGameLoop() {
  if (!loaded || !state.running || document.hidden || animationFrame) return;
  lastTime = performance.now();
  animationFrame = requestAnimationFrame(loop);
}

function stopGameLoop() {
  if (animationFrame) cancelAnimationFrame(animationFrame);
  animationFrame = 0;
}

function loop(now) {
  animationFrame = 0;
  if (!loaded || !state.running || document.hidden) return;
  const dt = Math.min((now - lastTime) / 1000, 0.033);
  lastTime = now;

  const helpText = defenseText(1);
  if (defenseHelp.textContent !== helpText) defenseHelp.textContent = helpText;
  update(dt);
  draw();
  if (state.running && !document.hidden && !animationFrame) animationFrame = requestAnimationFrame(loop);
}

function update(dt) {
  const direction = Number(movementKeys.has('ArrowRight') || movementKeys.has('KeyD')) - Number(movementKeys.has('ArrowLeft') || movementKeys.has('KeyA'));
  if (direction) moveHeroTo(state.hero.x + direction * W * .8 * dt);
  if(actionGuide?.active)return;
  state.time += dt;
  state.roarCooldown = Math.max(0, state.roarCooldown-dt);
  state.roarPulse = Math.max(0, state.roarPulse-dt);
  for (const id of Object.keys(state.abilityCooldowns)) {
    state.abilityCooldowns[id] = Math.max(0, state.abilityCooldowns[id] - dt);
  }
  state.roarCooldown = state.abilityCooldowns.roar;
  state.wallWardTimer = Math.max(0, state.wallWardTimer - dt);
  state.volleyPulse = Math.max(0, state.volleyPulse - dt);
  state.aegisPulse = Math.max(0, state.aegisPulse - dt);
  state.shootPulse = Math.max(0, state.shootPulse - dt);
  state.impactPulse = Math.max(0, state.impactPulse - dt);
  state.bastionTimer = Math.max(0, state.bastionTimer - dt);
  state.fireWallTimer = Math.max(0, state.fireWallTimer - dt);
  updateSpecialization(dt);
  updatePassives(dt);

  updateWeaponCooldowns(dt);
  updateWallRegen(dt);

  updateWaves(dt);

  for (const projectile of state.projectiles) {
    projectile.x += (projectile.vx || 0) * dt;
    projectile.y -= projectile.speed * dt;
    projectile.rotation += projectile.spin * dt;
  }
  for (const projectile of state.bossProjectiles) {
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.speed * dt;
    projectile.rotation += projectile.spin * dt;
  }

  for (const enemy of state.enemies) {
    enemy.hitFlash = Math.max(0, (enemy.hitFlash || 0) - dt);
    updateEnemyAbility(enemy, dt);
    if (enemy.slowTimer > 0) enemy.slowTimer = Math.max(0, enemy.slowTimer - dt);
    const slowFactor = enemy.slowTimer > 0 ? enemy.slowMultiplier : 1;
    enemy.y += enemy.speed * enemy.dashBoost * slowFactor * dt;
    if (enemy.isBoss) {
      const stopY = wallY - enemy.size * 0.58;
      enemy.y = Math.min(enemy.y, stopY);
    }
    enemy.wobble += dt * enemy.wobbleSpeed;
  }

  resolveHits();
  resolveBossProjectiles();
  damageWall();

  state.projectiles = state.projectiles.filter((projectile) => projectile.y > -100);
  state.bossProjectiles = state.bossProjectiles.filter((projectile) => !projectile.used && projectile.y < wallY + 60);
  state.enemies = state.enemies.filter((enemy) => enemy.hp > 0 && enemy.y < H + 140);
  state.hits = state.hits.filter((hit) => {
    hit.life -= dt;
    return hit.life > 0;
  });
  state.damageTexts = state.damageTexts.filter((text) => {
    text.life -= dt;
    text.y -= 70 * dt;
    return text.life > 0;
  });
  if (state.bossBanner) {
    state.bossBanner.life -= dt;
    if (state.bossBanner.life <= 0) state.bossBanner = null;
  }

  if (state.wallHp <= 0) loseLevel();

  hudElapsed += dt;
  if (hudElapsed >= 0.1) {
    hudElapsed = 0;
    updateHud();
  }
}

function buildInitialWeaponTimers() {
  const seen = {};
  return profile.equippedWeapons.map((slot) => {
    if (!slot?.id) return 0;
    const entry = { weapon: getWeapon(slot.id), level: Math.max(1, Number(slot.level) || 1) };
    if (!entry.weapon) return 0;
    const copyIndex = seen[slot.id] || 0;
    seen[slot.id] = copyIndex + 1;
    const equippedCopies = profile.equippedWeapons.filter((item) => item?.id === slot.id).length || 1;
    return getWeaponCooldown(entry) * (copyIndex / equippedCopies);
  });
}

function updateWeaponCooldowns(dt) {
  const slots = getEquippedWeaponSlots();
  for (let index = 0; index < slots.length; index += 1) {
    const entry = slots[index];
    if (!entry?.weapon) {
      state.weaponTimers[index] = 0;
      state.weaponCooldowns[index] = 0;
      continue;
    }

    const cooldown = getWeaponCooldown(entry) * state.weaponCooldownMultiplier;
    state.weaponCooldowns[index] = cooldown;
    state.weaponTimers[index] -= dt;
    if (state.weaponTimers[index] <= 0) {
      shootWeaponSlot(index, entry);
      state.weaponTimers[index] += cooldown;
      if (state.weaponTimers[index] <= 0) state.weaponTimers[index] = cooldown;
    }
  }
}

function updateWallRegen(dt) {
  const amount = getWallRegenAmount();
  if (amount <= 0 || state.wallHp <= 0 || state.wallHp >= state.maxWallHp) return;
  state.wallRegenTimer -= dt;
  if (state.wallRegenTimer > 0) return;
  state.wallHp = Math.min(state.maxWallHp, state.wallHp + amount);
  state.wallRegenTimer = getWallRegenInterval();
  state.hits.push({ x: W - 98, y: wallY - 22, radius: 22, life: 0.2 });
}

function shootWeaponSlot(slotIndex, entry) {
  const weapon = entry.weapon;
  const projectileCount = state.projectileCount;
  const spread = 36;
  window.WeightPlayAudio?.play("projectile.launch");
  for (let burst = 0; burst < state.burstCount; burst += 1) {
    for (let i = 0; i < projectileCount; i += 1) {
      const offset = (i - (projectileCount - 1) / 2) * spread;
      fireProjectile(entry, offset, burst * 24, 0);
      for (let sideIndex = 0; sideIndex < state.sideShots; sideIndex += 1) {
        const sideSpeed = 210 + sideIndex * 120;
        const sideOffset = 18 + sideIndex * 14;
        fireProjectile(entry, offset - sideOffset, burst * 24, -sideSpeed);
        fireProjectile(entry, offset + sideOffset, burst * 24, sideSpeed);
      }
    }
  }
}

function fireProjectile(entry, xOffset, yOffset, vx, options = {}) {
  const weapon = entry.weapon;
  const damageRoll = rollWeaponDamage(entry);
  state.shootPulse = .13;
  // One gesture per firing instant, including multishot/volley bursts.
  if (state.lastShotTime !== state.time) state.shotSequence += 1;
  state.lastShotTime = state.time;
  state.projectiles.push({
    x: state.hero.x + xOffset,
    y: state.hero.y - 72 + yOffset,
    vx,
    size: getWeaponSize(entry) * state.projectileSizeMultiplier,
    speed: getWeaponSpeed(entry) * H/1688,
    damage: Math.max(1, Math.ceil(damageRoll.damage * (options.damageScale || 1) * (state.bastionTimer > 0 ? 1 + getTalentLevel('bastion') * .3 : 1))),
    crit: damageRoll.crit,
    pierceLeft: state.pierceCount + (options.pierceBonus || 0),
    hitEnemies: [],
    chainUsed: false,
    ability: options.ability || "",
    rotation: 0,
    spin: 9,
    kind: weapon.projectile,
    image: images[weapon.projectile] || images.eraser,
  });
}

function updateWaves(dt) {
  if (state.waveIndex >= state.level.waves.length) {
    if (state.enemies.length === 0) winLevel();
    return;
  }

  const wave = state.level.waves[state.waveIndex];
  if (wave.boss && state.bossSpawnedForWave !== state.waveIndex) {
    spawnBoss(wave);
    state.bossSpawnedForWave = state.waveIndex;
  }
  if (state.waveSpawnRemaining > 0) {
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      spawnEnemy(wave);
      state.waveSpawnRemaining -= 1;
      state.spawnTimer = wave.spawnInterval;
    }
    return;
  }

  if (wave.boss && hasActiveBoss()) {
    state.bossMinionTimer -= dt;
    if (state.bossMinionTimer <= 0) {
      spawnBossMinions(wave);
      state.bossMinionTimer = Math.max(1.05, wave.spawnInterval * 2.65);
    }
  }

  if (state.enemies.length === 0) {
    state.waveBreakTimer -= dt;
    if (state.waveBreakTimer <= 0) {
      if (state.waveIndex + 1 < state.level.waves.length) {
        showUpgradeChoices();
        return;
      }
      state.waveIndex += 1;
    }
  }
}

function prepareNextWave() {
  state.waveIndex += 1;
  state.waveSpawnRemaining = state.level.waves[state.waveIndex].count;
  state.waveSpawnedCount = 0;
  state.spawnTimer = 0.65;
  state.waveBreakTimer = 1.1;
  state.bossMinionTimer = 2.2;
}

function hasActiveBoss() {
  return state.enemies.some((enemy) => enemy.isBoss && enemy.hp > 0);
}

function spawnEnemy(wave) {
  const availableTypes = (Array.isArray(wave.typePool) ? wave.typePool : [])
    .filter((index) => Number.isInteger(index) && index >= 0 && index <= wave.maxEnemyType && index < ENEMY_TYPES.length);
  const typeIndex = availableTypes.length
    ? availableTypes[Math.floor(random(0, availableTypes.length))]
    : Math.floor(random(0, Math.min(wave.maxEnemyType + 1, ENEMY_TYPES.length)));
  const type = ENEMY_TYPES[typeIndex];
  const spawnX = getPatternSpawnX(wave.spawnPattern, state.waveSpawnedCount);
  state.waveSpawnedCount += 1;
  addEnemy(type, wave, false, spawnX);
}

function getPatternSpawnX(pattern, ordinal) {
  const positions = {
    lanes: [W * 0.25, W * 0.5, W * 0.75],
    alternating: [W * 0.22, W * 0.78],
    edges: [W * 0.16, W * 0.84],
    center: [W * 0.38, W * 0.5, W * 0.62],
  }[pattern];
  return positions ? positions[ordinal % positions.length] : null;
}

function spawnBoss(wave) {
  const type = ENEMY_TYPES[Math.min(wave.bossType ?? wave.maxEnemyType, ENEMY_TYPES.length - 1)];
  addEnemy(type, wave, true);
  state.bossMinionTimer = 1.8;
  const activeLocale = locale();
  const bossRule = activeLocale === "zh-Hant"
    ? wave.bossRuleZh
    : activeLocale === "es"
      ? wave.bossRuleEs
      : activeLocale === "ar"
        ? wave.bossRuleAr
        : wave.bossRuleByLocale?.[activeLocale] || wave.bossRuleEn;
  state.bossBanner = { text: t("boss_spawned", { name: t("enemy_" + type.id) }), rule: bossRule || "", life: 2.6 };
  window.WeightPlayAudio?.play("alert.boss");
}

function spawnBossMinions(wave) {
  const count = state.level.id >= 20 ? 3 : state.level.id >= 10 ? 2 : 1;
  for (let i = 0; i < count; i += 1) spawnEnemy(wave);
}

function addEnemy(type, wave, isBoss, authoredX = null) {
  const image = enemyImages[type.imageIndex];
  const bossScale = isBoss ? getBossScale(type) : null;
  const size = (isBoss ? wave.sizeMax * bossScale.size : random(wave.sizeMin, wave.sizeMax)) * type.sizeScale;
  const hp = Math.max(1, Math.ceil(wave.hp * type.hpScale * DIFFICULTY.enemyHp * (bossScale?.hp || 1) * (isBoss ? getBossLevelScale() : 1)));
  state.enemies.push({
    type,
    image,
    isBoss,
    x: isBoss ? W / 2 : authoredX === null ? random(size / 2 + 20, W - size / 2 - 20) : clamp(authoredX, size / 2 + 20, W - size / 2 - 20),
    y: -size,
    baseX: 0,
    size,
    hp,
    maxHp: hp,
    bossReduction: bossScale?.reduction || 0,
    bossShieldHits: bossScale?.shieldHits || 0,
    bossAttackTimer: isBoss ? random(1.4, 2.4) : 0,
    bossAttackInterval: bossScale?.attackInterval || 2.8,
    bossBallDamage: Math.max(1, Math.ceil(wave.damage * type.damageScale * DIFFICULTY.enemyDamage * (bossScale?.ballDamage || 1.2))),
    bossPattern: isBoss ? wave.bossPattern || "pursuit" : "",
    speed: (isBoss ? wave.speedMin * 0.42 : random(wave.speedMin, wave.speedMax)) * type.speedScale * DIFFICULTY.enemySpeed * (bossScale?.speed || 1) * H/1688,
    damage: Math.max(1, Math.ceil(wave.damage * type.damageScale * DIFFICULTY.enemyDamage * (bossScale?.damage || 1))),
    coinReward: Math.max(1, Math.ceil(wave.coinReward * type.coinScale * (bossScale?.coin || 1))),
    armorUsed: false,
    slowTimer: 0,
    slowMultiplier: 1,
    dashTimer: random(0.8, 1.8),
    dashBoost: 1,
    wobble: random(0, Math.PI * 2),
    wobbleSpeed: random(2, 4) * (type.ability === "zigzag" ? 1.8 : 1) * (isBoss ? 0.65 : 1),
  });
  state.enemies[state.enemies.length - 1].baseX = state.enemies[state.enemies.length - 1].x;
}

function getBossScale(type) {
  const base = { size: 2.95, hp: 46, damage: 2.5, speed: 0.46, coin: 14, reduction: 0.22, attackInterval: 3.45, ballDamage: 1.15, shieldHits: 0 };
  if (type.role === "runner" || type.role === "sprinter") return { ...base, hp: 36, speed: 0.64, damage: 2.1, coin: 12, reduction: 0.16, attackInterval: 2.65, ballDamage: 0.98 };
  if (type.role === "tank") return { ...base, size: 3.15, hp: 66, speed: 0.36, damage: 2.4, coin: 16, reduction: 0.34, attackInterval: 3.85, ballDamage: 1.05, shieldHits: 6 };
  if (type.role === "breaker" || type.role === "bruiser") return { ...base, hp: 54, damage: 3.5, coin: 16, reduction: 0.26, attackInterval: 3.55, ballDamage: 1.55 };
  if (type.role === "dasher") return { ...base, hp: 42, speed: 0.58, damage: 2.5, coin: 15, reduction: 0.2, attackInterval: 2.45, ballDamage: 1.1 };
  if (type.role === "caster") return { ...base, hp: 50, speed: 0.42, damage: 2.8, coin: 15, reduction: 0.24, attackInterval: 2.9, ballDamage: 1.22 };
  return base;
}

function getBossLevelScale() {
  return 1 + Math.floor((state.level.id - 1) / 5) * 0.45;
}

function updateEnemyAbility(enemy, dt) {
  enemy.dashBoost = 1;
  if (enemy.isBoss) updateBossAbility(enemy, dt);

  if (enemy.type.ability === "zigzag") {
    const range = enemy.isBoss ? 74 : 42;
    enemy.x = clamp(enemy.baseX + Math.sin(enemy.wobble) * range, enemy.size / 2 + 14, W - enemy.size / 2 - 14);
  }

  if (enemy.type.ability === "dash") {
    enemy.dashTimer -= dt;
    if (enemy.dashTimer <= 0) {
      enemy.dashBoost = enemy.isBoss ? 3.15 : 2.6;
      enemy.dashTimer = enemy.isBoss ? random(0.75, 1.35) : random(1.2, 2.2);
      state.hits.push({ x: enemy.x, y: enemy.y, radius: 20, life: 0.14 });
    }
  }
}

function updateBossAbility(enemy, dt) {
  enemy.bossAttackTimer -= dt;
  if (enemy.bossAttackTimer > 0) return;
  const pattern = enemy.bossPattern;
  if (pattern === "crossfire") {
    throwBossBall(enemy, { targetOffset: -120, damageScale: 0.62, sizeScale: 0.82 });
    throwBossBall(enemy, { targetOffset: 120, damageScale: 0.62, sizeScale: 0.82 });
  } else if (pattern === "bulwark") {
    throwBossBall(enemy, { speedScale: 0.76, damageScale: 1.18, sizeScale: 1.34, jitter: 30 });
  } else if (pattern === "siege") {
    throwBossBall(enemy, { targetX: W / 2, speedScale: 0.82, damageScale: 1.5, sizeScale: 1.42, jitter: 0 });
  } else if (pattern === "dive") {
    throwBossBall(enemy, { targetOffset: -55, speedScale: 1.42, damageScale: 0.58, sizeScale: 0.74, jitter: 18 });
    throwBossBall(enemy, { targetOffset: 55, speedScale: 1.42, damageScale: 0.58, sizeScale: 0.74, jitter: 18 });
  } else if (pattern === "starfall") {
    [-125, 0, 125].forEach((targetOffset) => throwBossBall(enemy, { targetOffset, damageScale: 0.48, sizeScale: 0.78, jitter: 12 }));
  } else {
    throwBossBall(enemy, { speedScale: 1.24, damageScale: 0.86, sizeScale: 0.86, jitter: 34 });
  }
  const intervalScale = { pursuit: 0.76, crossfire: 1.04, bulwark: 1.14, siege: 1.2, dive: 0.82, starfall: 1.16 }[pattern] || 1;
  enemy.bossAttackTimer = enemy.bossAttackInterval * intervalScale;
}

function throwBossBall(enemy, options = {}) {
  const startX = enemy.x;
  const startY = enemy.y + enemy.size * 0.22;
  const jitter = options.jitter ?? 65;
  const targetX = clamp(options.targetX ?? state.hero.x + (options.targetOffset || 0) + random(-jitter, jitter), 70, W - 70);
  const speed = (440 + state.level.id * 5) * (options.speedScale || 1) * H/1688;
  const travelTime = Math.max(0.45, (wallY - startY) / speed);
  const dx = clamp((targetX - startX) / travelTime, -520, 520);
  const size = Math.max(28, Math.min(94, enemy.size * 0.18 * (options.sizeScale || 1)));
  state.bossProjectiles.push({
    x: startX,
    y: startY,
    vx: dx,
    speed,
    targetX,
    size,
    damage: Math.max(1, Math.ceil(enemy.bossBallDamage * (options.damageScale || 1))),
    rotation: 0,
    spin: 5,
    color: getBossBallColor(enemy),
  });
  state.hits.push({ x: startX, y: startY, radius: size * 0.65, life: 0.18 });
  window.WeightPlayAudio?.play("alert.boss");
}

function getBossBallColor(enemy) {
  if (enemy.type.role === "tank") return "#7cc6ff";
  if (enemy.type.role === "breaker" || enemy.type.role === "bruiser") return "#ff6b4a";
  if (enemy.type.role === "dasher" || enemy.type.role === "sprinter") return "#ffdf57";
  if (enemy.type.role === "caster") return "#b48cff";
  return "#ff8f4e";
}

function loseLevel() {
  clearFloatingMessage();
  pauseReturnIntent = false;
  window.WonderCrashFrame?.moveOverlay("battle");
  overlay.classList.remove("equipment-screen");
  overlay.classList.add("settlement-screen");
  overlay.setAttribute("data-wp-result-screen", "");
  overlay.setAttribute("role", "dialog");
  bankRunCoins();
  state.running = false;
  syncPassiveAccessibility();
  state.gameOver = true;
  settingsBtn.classList.add("hidden");
  battleHud.classList.add("hidden");
  menuCoinLine.classList.add("hidden");
  overlay.querySelector("h1").textContent = t("defeat_title");
  overlayText.textContent = t("defeat_desc", { lvl: state.level.id, coins: state.coins });
  startBtn.classList.add("hidden");
  levelGrid.classList.add("hidden");
  upgradeGrid.classList.add("hidden");
  menuContent.classList.remove("hidden");
  profilePanel.classList.remove("hidden");
  profilePanel.innerHTML = renderDefeatActions();
  decorateSettlement(false);
  overlay.classList.remove("hidden");
  window.WonderCrashFrame?.activate("battle", { covered: true });
  focusSettlementPrimary();
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  menuTabs.classList.add("hidden");
  overlay.classList.remove("hidden");
  updateHud();
  window.WeightPlayAudio?.play("feedback.error");

    __wpMeasurement.ended = true; __wpMeasurement.outcome = "lose"; if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
}

async function winLevel() {
  if (!state.running) return;
  state.running = false;
  clearFloatingMessage();
  pauseReturnIntent = false;
  window.WonderCrashFrame?.moveOverlay("battle");
  overlay.classList.remove("equipment-screen");
  overlay.classList.add("settlement-screen");
  overlay.setAttribute("data-wp-result-screen", "");
  overlay.setAttribute("role", "dialog");
  const resultSave = wonderTrial ? {ok:true,previous:0} : confirmHighestUnlock(state.levelIndex + 2);
  const wasChallenge = resultSave.ok && state.level.id === resultSave.previous;
  let drops = [], diamondReward = 0;
  state.talentPointsEarned = 0;
  if (resultSave.ok&&!wonderTrial) {
    bankRunCoins();
    drops = rollLevelDrops();
    diamondReward = await awardBossFirstClearDiamonds(wasChallenge);
    awardTalentPoints(wasChallenge);
  }
  state.running = false;
  state.won = true;
  settingsBtn.classList.add("hidden");
  battleHud.classList.add("hidden");
  menuCoinLine.classList.remove("hidden");
  state.score += state.wallHp;
  __wpMeasurement.saveSucceeded = !wonderTrial&&resultSave.ok;
  overlay.querySelector("h1").textContent = wasChallenge ? t("victory_challenge_success") : t("victory_stage_clear");
  overlayText.textContent = resultSave.ok ? buildWinText(drops, wasChallenge) : unlockSaveWarning();
  startBtn.classList.add("hidden");
  menuContent.classList.remove("hidden");
  menuTabs.classList.add("hidden");
  activeMenuTab = "battle";
  levelGrid.classList.add("hidden");
  upgradeGrid.classList.add("hidden");
  profilePanel.classList.remove("hidden");
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  profilePanel.innerHTML = renderSettlement(drops, wasChallenge, diamondReward, resultSave.ok);
  decorateSettlement(true);
  overlay.classList.remove("hidden");
  window.WonderCrashFrame?.activate("battle", { covered: true });
  focusSettlementPrimary();
  overlay.classList.remove("hidden");
  updateHud();
  window.WeightPlayAudio?.play("result.win");

    __wpMeasurement.ended = true; __wpMeasurement.outcome = "win"; if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
}

async function awardBossFirstClearDiamonds(wasChallenge) {
  if (!wasChallenge || !levelHasBoss(state.level)) return 0;
  if (!window.WeightPlayWallet?.awardOnce) return 0;
  const levelId = Number(state.level.id);
  if (profile.bossDiamondRewards.includes(levelId)) return 0;
  const credit = await window.WeightPlayWallet.awardOnce("wonder-crash:boss:" + levelId, BOSS_FIRST_CLEAR_DIAMONDS);
  if (!credit.ok) return 0;
  profile.bossDiamondRewards.push(levelId);
  profile.bossDiamondRewards.sort((a, b) => a - b);
  saveProfile();
  return credit.alreadyClaimed ? 0 : BOSS_FIRST_CLEAR_DIAMONDS;
}

function awardTalentPoints(wasChallenge) {
  const amount = wasChallenge ? 2 : 1;
  profile.talentPoints += amount;
  state.talentPointsEarned = amount;
  saveProfile();
  return amount;
}

function levelHasBoss(level) {
  return Boolean(level?.waves?.some((wave) => wave.boss));
}

function rollLevelDrops() {
  const drops = [];
  if (Math.random() < WEAPON_DROP_RATE) {
    const item = { id: getLevelDropWeaponId(state.level.id), level: 1 };
    profile.backpackItems.push(item);
    drops.push(item);
    saveProfile();
    window.WeightPlayAudio?.play("reward.coin");
  }
  return drops;
}

function getLevelDropWeaponId(levelId) {
  if (levelId >= 21) return "ruler";
  if (levelId >= 11) return "pencil";
  return "eraser";
}

function buildWinText(drops, wasChallenge) {
  const unlockText = wasChallenge && state.levelIndex + 1 < LEVELS.length ? ` ` + t("settlement_unlocked", { id: state.level.id + 1 }) : "";
  return t("victory_stage_clear") + ` ` + t("hud_stage") + ` ${state.level.id} ${unlockText}`;
}

function clearSettlementLayout() {
  overlay.classList.remove("wp-result-art");
  delete overlay.dataset.outcome;
  overlay.removeAttribute("data-wp-result-screen");
}

function decorateSettlement(won) {
  actionGuide?.stop();
  overlay.classList.add('wp-result-art');overlay.dataset.outcome=won?'win':'loss';
  for(const [action,icon] of [['stages','map'],['next','next'],['replay','retry']]) { const node=profilePanel.querySelector(`[data-settlement-action="${action}"]`);if(node)window.WeightPlayPlayUI.illustrateButton(node,icon,node.textContent.trim()); }
}

function renderResultActions(won, saveConfirmed = true) {
  const canAdvance = won && saveConfirmed && state.levelIndex + 1 < LEVELS.length;
  const preferredAction = canAdvance ? "next" : (won ? "stages" : "replay");
  const button = (action, label, { disabled = false } = {}) => `
    <button
      type="button"
      data-settlement-action="${action}"
      ${action === preferredAction ? 'class="is-primary" data-settlement-focus="true"' : ""}
      ${disabled ? 'disabled aria-disabled="true"' : ""}
    >${label}</button>
  `;
  return `
    <div class="settlement-actions" aria-label="${t("settlement_title")}">
      ${button("stages", t("btn_stage_select"))}
      ${button("next", t("btn_next"), { disabled: !canAdvance })}
      ${button("replay", t("btn_play_again"))}
    </div>
  `;
}

function focusSettlementPrimary() {
  const primary = profilePanel.querySelector('[data-settlement-focus="true"]:not([disabled])');
  primary?.focus({ preventScroll: true });
}

function renderSettlement(drops, wasChallenge, diamondReward = 0, saveConfirmed = true) {
  settlementDecisionPending = false;
  const dropItems = drops.map((item) => renderRewardItem(item)).join("");
  const diamondItem = diamondReward > 0 ? renderDiamondReward(diamondReward) : "";
  const coinItem = !wonderTrial && saveConfirmed && state.coins > 0
    ? `<div class="reward-item coin-reward" data-settlement-reward="coins"><img src="assets/wonder-prop-coin-block-v1.png.webp?wp-media=2d83b88044eb11d8" alt="" /><span>x${state.coins}</span></div>`
    : "";
  const unlockItem = wasChallenge && state.levelIndex + 1 < LEVELS.length
    ? `<div class="reward-item progress-reward" data-settlement-reward="unlock"><span>${t("settlement_unlocked", { id: state.level.id + 1 })}</span></div>`
    : "";
  const talentItem = state.talentPointsEarned > 0
    ? `<div class="reward-item talent-reward" data-settlement-reward="talent"><img src="assets/wonder-prop-crit-block-v1.png.webp?wp-media=90aea363f56dcc29" alt="" /><span>${t("settlement_talent_reward", { count: state.talentPointsEarned })}</span></div>`
    : "";
  const rewards = [coinItem, diamondItem, talentItem, dropItems, unlockItem].filter(Boolean).join("");
  return `
    <div class="settlement-panel" data-wp-result-card>
      <h2 id="wonderResultTitle" data-wp-result-title>${t(wasChallenge ? "victory_challenge_success" : "victory_stage_clear")}</h2>
      <div class="settlement-body" tabindex="0">
      <div class="settlement-row">
        <strong>${t("settlement_title")}</strong>
        <span>${saveConfirmed ? (wasChallenge ? t("settlement_new_clear") : t("settlement_reclear")) : unlockSaveWarning()}</span>
      </div>
      <div class="reward-grid">
        ${rewards || `<div class="reward-empty">${diamondReward > 0 ? t("settlement_diamond_hint") : t("settlement_no_drops")}</div>`}
      </div>
      ${renderSkillReport(true)}
      </div>
      ${renderResultActions(true, saveConfirmed)}
    </div>
  `;
}

function renderDiamondReward(amount) {
  return `
    <div class="reward-item diamond-reward">
      <img src="assets/wonder-prop-diamond-block-v1.png.webp?wp-media=82a682c62e85ce0e" alt="" />
      <span>${t("settlement_diamond_reward")} x${amount}</span>
    </div>
  `;
}

function handleSettlementAction(action) {
  if (settlementDecisionPending) return;
  if (action === "next" && state.levelIndex + 1 >= LEVELS.length) return;
  if (!["stages", "next", "replay"].includes(action)) return;
  settlementDecisionPending = true;
  if (action === "replay") {
    restart();
    return;
  }
  if (action === "next" && state.levelIndex + 1 < LEVELS.length) {
    startLevel(state.levelIndex + 1);
    return;
  }
  if (action === "stages") showMainMenu("battle");
}

function renderDefeatActions() {
  settlementDecisionPending = false;
  return `
    <div class="settlement-panel" data-wp-result-card>
      <h2 id="wonderResultTitle" data-wp-result-title>${t("defeat_title")}</h2>
      <div class="settlement-body" tabindex="0">
      <div class="settlement-row">
        <span>${t("defeat_desc", { lvl: state.level.id, coins: state.coins })}</span>
      </div>
      ${renderSkillReport(false)}
      </div>
      ${renderResultActions(false)}
    </div>
  `;
}

function renderRewardItem(item) {
  const weapon = getWeapon(item.id);
  if (!weapon) return "";
  const level = Math.max(1, Number(item.level) || 1);
  return `
    <div class="reward-item ${getWeaponTierClass(level)}">
      <img src="${getWeaponIconSrc(weapon)}" alt="" onerror="this.onerror=null;this.src='assets/wonder-prop-eraser-block-v1.png.webp?wp-media=aaa5a83464bbb969'" />
      <span>${t("weapon_" + item.id)}${level > 1 ? ` x${level}` : ""}</span>
    </div>
  `;
}

function renderSkillReport(won) {
  const report = buildSkillReport(won);
  return `
    <section class="skill-report" aria-label="${t("skill_report_title")}">
      <strong>${t("skill_report_title")}</strong>
      <div class="skill-report-list">
        ${report.items.map((item) => `
          <div class="skill-report-row">
            <span>${item.label}</span>
            <small>${item.detail}</small>
            <b aria-label="${t("skill_stars_aria", { count: item.stars })}">${renderStars(item.stars)}</b>
          </div>
        `).join("")}
      </div>
      <p>${report.message}</p>
    </section>
  `;
}

function buildSkillReport(won) {
  const expectedEnemies = Math.max(1, getExpectedEnemyCount(state.level));
  const waveProgress = clamp((state.waveIndex + 1) / Math.max(1, state.level.waves.length), 0.15, 1);
  const defeatProgress = clamp(state.defeatedCount / expectedEnemies, 0, 1);
  const wallRatio = clamp(state.wallHp / Math.max(1, state.maxWallHp), 0, 1);
  const wallPercent = Math.round(wallRatio * 100);
  const focusStars = clamp(Math.round((won ? 2.2 : 1.2) + waveProgress * 1.4 + wallRatio * 1.4), 1, 5);
  const reactionStars = clamp(Math.round(1.4 + defeatProgress * 3.2 + (won ? 0.4 : 0)), 1, 5);
  const problemStars = clamp(Math.round(1.5 + Math.min(1, state.upgradeChoices / Math.max(1, state.level.waves.length - 1)) * 2.2 + (won ? 1 : 0)), 1, 5);
  return {
    message: won ? t("skill_report_win_message") : t("skill_report_defeat_message"),
    items: [
      { label: t("skill_focus"), detail: t("skill_wall_value", { pct: wallPercent }), stars: focusStars },
      { label: t("skill_reaction"), detail: t("skill_beasts_value", { defeated: state.defeatedCount, total: expectedEnemies }), stars: reactionStars },
      { label: t("skill_problem_solving"), detail: t("skill_upgrades_value", { count: state.upgradeChoices }), stars: problemStars },
    ],
  };
}

function getExpectedEnemyCount(level) {
  return level.waves.reduce((total, wave) => total + (Number(wave.count) || 0) + (wave.boss ? 1 : 0), 0);
}

function renderStars(count) {
  const safeCount = clamp(Math.round(count), 1, 5);
  return "★".repeat(safeCount) + "☆".repeat(5 - safeCount);
}

function resolveHits() {
  for (const projectile of state.projectiles) {
    if (projectile.used) continue;
    for (const enemy of state.enemies) {
      if (enemy.hp <= 0) continue;
      const dx = projectile.x - enemy.x;
      const dy = projectile.y - enemy.y;
      const reach = projectile.size * 0.38 + enemy.size * 0.38;
      if (projectile.hitEnemies.includes(enemy)) continue;
      if (dx * dx + dy * dy <= reach * reach) {
        projectile.hitEnemies.push(enemy);
        const damage = getDamageToEnemy(enemy, projectile.damage);
        damageEnemy(enemy, damage, projectile.crit, projectile.x, projectile.y);
        applyElementalHit(projectile, enemy);
        triggerChainReaction(projectile, enemy);
        if (state.splashDamage > 0) splashDamage(projectile, enemy);
        if (projectile.pierceLeft > 0) {
          projectile.pierceLeft -= 1;
          projectile.damage = Math.max(1, Math.ceil(projectile.damage * 0.72));
        } else {
          projectile.used = true;
        }
        break;
      }
    }
  }
  state.projectiles = state.projectiles.filter((projectile) => !projectile.used);
}

function triggerChainReaction(projectile, primaryEnemy) {
  const rank = getTalentLevel('chain');
  if ((!state.chainEvery && !rank && !state.stormCharge) || projectile.chainUsed) return;
  state.hitCounter += 1;
  if (!state.stormCharge && state.hitCounter % (state.chainEvery || 4) !== 0) return;
  const targets = state.enemies
    .filter((enemy) => enemy !== primaryEnemy && enemy.hp > 0)
    .sort((a, b) => Math.abs(a.x - primaryEnemy.x) + Math.abs(a.y - primaryEnemy.y) - (Math.abs(b.x - primaryEnemy.x) + Math.abs(b.y - primaryEnemy.y))).slice(0, 1 + getTalentLevel('bounce'));
  if (!targets.length) return;
  projectile.chainUsed = true;
  let previous=primaryEnemy;
  for (const target of targets) {
  const chainDamage = getDamageToEnemy(target, Math.max(1, Math.ceil(projectile.damage * Math.max(state.chainDamage || 0, rank * .4) + state.stormCharge * 2)));
  damageEnemy(target, chainDamage, false, target.x, target.y);
  if (getTalentLevel('shock')) {target.slowTimer=1.5;target.slowMultiplier=1-getTalentLevel('shock')*.2;}
  state.hits.push({x:previous.x,y:previous.y,toX:target.x,toY:target.y,lightning:true,life:.42,maxLife:.42});
  previous=target;
  }
  state.stormCharge=0;
  state.hits.push({ x: primaryEnemy.x, y: primaryEnemy.y, radius: Math.max(26, primaryEnemy.size * 0.5), life: 0.28, lightning: true });
  state.damageTexts.push({
    x: previous.x,
    y: previous.y - previous.size * 0.42,
    value: "⚡",
    lightning: true,
    life: 0.62,
    maxLife: 0.62,
  });
}

function damageEnemy(enemy, damage, crit, hitX = enemy.x, hitY = enemy.y) {
  if (enemy.hp <= 0) return;
  enemy.hp -= damage;
  enemy.hitFlash = .09;
  if (!enemy.isBoss) enemy.y -= Math.min(3, H*.002);
  if (crit) state.impactPulse = .10;
  applyHitSlow(enemy, hitX, hitY);
  state.hits.push({ x: hitX, y: hitY, radius: crit ? 26 : 18, life: 0.18 });
  state.damageTexts.push({
    x: enemy.x + random(-14, 14),
    y: enemy.y - enemy.size * 0.28,
    value: damage,
    crit,
    life: 0.62,
    maxLife: 0.62,
  });
  if (enemy.hp <= 0) {
    defeatEnemy(enemy);
    return;
  }
  window.WeightPlayAudio?.play(crit ? "combat.critical" : "impact.soft");
}

function applyHitSlow(enemy, hitX, hitY) {
  if (state.slowChance <= 0 || enemy.hp <= 0) return;
  const bossChanceScale = enemy.isBoss ? 0.55 : 1;
  if (Math.random() > state.slowChance * bossChanceScale) return;
  enemy.slowTimer = Math.max(enemy.slowTimer || 0, state.slowDuration * (enemy.isBoss ? 0.65 : 1));
  enemy.slowMultiplier = Math.min(enemy.slowMultiplier || 1, state.slowMultiplier);
  state.hits.push({
    x: hitX,
    y: hitY,
    radius: enemy.size * 0.32,
    life: 0.34,
    slow: true,
  });
  state.damageTexts.push({
    x: enemy.x,
    y: enemy.y - enemy.size * 0.54,
    value: t("roar_label"),
    roar: true,
    life: 0.72,
    maxLife: 0.72,
  });
}

function defeatEnemy(enemy) {
  if (enemy.rewarded) return;
  enemy.rewarded = true;
  state.defeatedCount += 1;
  state.score += 10;
  state.coins += Math.ceil(enemy.coinReward * state.coinMultiplier * (1 + getHeroCoinBonus()));
  if (state.killHeal > 0 && state.wallHp < state.maxWallHp) {
    const heal = Math.min(state.killHeal, state.maxWallHp - state.wallHp);
    state.wallHp += heal;
    state.damageTexts.push({
      x: W - 100 + random(-18, 18),
      y: wallY - 38,
      value: `+${heal}`,
      heal: true,
      life: 0.72,
      maxLife: 0.72,
    });
  }
  state.hits.push({ x: enemy.x, y: enemy.y, radius: enemy.size * 0.34, life: 0.24 });
  window.WeightPlayAudio?.play("enemy.defeat");
}

function splashDamage(projectile, primaryEnemy) {
  const radius = state.splashRadius || projectile.size * 1.4;
  const splash = Math.max(1, Math.ceil(projectile.damage * state.splashDamage));
  state.hits.push({ x: primaryEnemy.x, y: primaryEnemy.y, radius, life: 0.24 });
  for (const enemy of state.enemies) {
    if (enemy === primaryEnemy || enemy.hp <= 0) continue;
    const dx = enemy.x - primaryEnemy.x;
    const dy = enemy.y - primaryEnemy.y;
    if (dx * dx + dy * dy > radius * radius) continue;
    damageEnemy(enemy, getDamageToEnemy(enemy, splash), false, enemy.x, enemy.y);
  }
}

function getDamageToEnemy(enemy, damage) {
  if (enemy.isBoss && enemy.bossShieldHits > 0) {
    enemy.bossShieldHits -= 1;
    state.hits.push({ x: enemy.x, y: enemy.y, radius: enemy.size * 0.34, life: 0.24 });
    return Math.max(1, Math.ceil(damage * 0.18));
  }
  if (enemy.isBoss) {
    damage = Math.max(1, Math.ceil(damage * (1 - (enemy.bossReduction || 0))));
  }
  if (enemy.type.ability === "armor" && !enemy.armorUsed) {
    enemy.armorUsed = true;
    return Math.max(1, Math.ceil(damage * 0.45));
  }
  return damage;
}

function resolveBossProjectiles() {
  for (const projectile of state.bossProjectiles) {
    if (projectile.used) continue;
    if (projectile.y + projectile.size * 0.45 >= wallY) {
      projectile.used = true;
      projectile.x = clamp(projectile.x, 32, W - 32);
      const damage = applyWallImpact(projectile.damage, projectile.x);
      state.wallHp = Math.max(0, state.wallHp - damage);
      if (damage <= 0) continue;
      state.hits.push({ x: projectile.x, y: wallY, radius: projectile.size * 0.9, life: 0.3 });
      state.damageTexts.push({
        x: projectile.x,
        y: wallY - 44,
        value: `-${damage}`,
        crit: false,
        life: 0.7,
        maxLife: 0.7,
      });
      window.WeightPlayAudio?.play("player.hurt");
    }
  }
}

function damageWall() {
  for (const enemy of state.enemies) {
    if (enemy.y + enemy.size * 0.38 >= wallY && !enemy.hitWall) {
      enemy.hitWall = true;
      enemy.hp = 0;
      const damage = applyWallImpact(enemy.damage, enemy.x);
      state.wallHp = Math.max(0, state.wallHp - damage);
      if (damage <= 0) continue;
      state.hits.push({ x: enemy.x, y: wallY, radius: enemy.type.ability === "breaker" ? 54 : 36, life: 0.28 });
      window.WeightPlayAudio?.play("player.hurt");
    }
  }
}

function applyWallImpact(damage, x) {
  state.impactPulse = .16;
  state.stormCharge = Math.min(6, state.stormCharge + getTalentLevel('stormWall'));
  if (state.wallShield > 0) {
    state.wallShield -= 1;
    state.passiveShieldRemaining = Math.max(0, state.passiveShieldRemaining - 1);
    state.hits.push({ x, y: wallY, radius: 62, life: 0.46, shield: true });
    state.damageTexts.push({ x, y: wallY - 44, value: t("shield_blocked"), shield: true, life: 0.72, maxLife: 0.72 });
    triggerWallThorns(x);
    if (getTalentLevel('counter')) retaliateWall(x, getTalentLevel('counter')*4);
    window.WeightPlayAudio?.play("reward.upgrade");
    return 0;
  }
  const guarded = getGuardedWallDamage(damage);
  triggerWallThorns(x);
  return guarded;
}

function triggerWallThorns(x) {
  const level = getTalentLevel("thorns");
  if (!level) return;
  const radius = 90 + level * 30;
  const thornDamage = level * 4;
  state.hits.push({ x, y: wallY - 8, radius, life: 0.36, thorn: true });
  for (const enemy of state.enemies) {
    if (enemy.hp <= 0 || enemy.hitWall || Math.abs(enemy.x - x) > radius || enemy.y < wallY - H * 0.2) continue;
    damageEnemy(enemy, getDamageToEnemy(enemy, thornDamage), false, enemy.x, enemy.y);
  }
}

function draw() {
  syncPassiveAccessibility();
  // A pointer/compositor cancellation must not carry transient canvas state
  // into the next frame. The battle scene is always rebuilt from this baseline.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.filter = "none";
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#202938";
  ctx.fillRect(0, 0, W, H);

  if (loaded) {
    ctx.drawImage(images.bg, 0, 0, W, H);
  }

  if (defense3D) {
    try {
      const rect = canvas.getBoundingClientRect();
      ctx.drawImage(defense3D.render(state,W,H,wallY,rect.width,rect.height),0,0,W,H);
    } catch { showPauseMenu(); disposeDefense(); showFloatingMessage(defenseText(2)); }
  } else {
    drawPlayAreaShade();
    drawWall();
  }
  drawWallHp();
  if (!defense3D) drawAbilityVfx();
  drawEnemies();
  if (!defense3D) { drawProjectiles(); drawBossProjectiles(); drawHero(); }
  if (!defense3D) drawHits();
  drawDamageTexts();
  drawBossUi();
  drawWeaponHud();
}

function drawPlayAreaShade() {
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, "rgba(12, 19, 32, 0.12)");
  gradient.addColorStop(0.64, "rgba(12, 19, 32, 0.02)");
  gradient.addColorStop(1, "rgba(12, 19, 32, 0.34)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
}

function drawWall() {
  const wallWidth = W * 1.02;
  const wallHeight = 250;
  ctx.save();
  ctx.globalAlpha = 0.96;
  ctx.drawImage(images.wall, (W - wallWidth) / 2, wallY - 78, wallWidth, wallHeight);
  ctx.restore();
}

function drawWallHp() {
  const width = W * 0.78;
  const height = Math.min(22,H*.022);
  const x = (W - width) / 2;
  const y = wallY + H*.02;
  drawHpBar(x, y, width, height, state.wallHp / state.maxWallHp, 6);
  if (state.wallShield > 0) {
    ctx.save();
    ctx.strokeStyle = "rgba(116, 235, 255, " + (state.wallWardTimer > 0 ? 0.95 : 0.72) + ")";
    ctx.lineWidth = Math.max(5, height * 0.42);
    ctx.font = "900 24px 'Microsoft JhengHei', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#b9f6ff";
    ctx.fillText(t("hud_guard") + " ×" + state.wallShield, W / 2, y + height + 10);
    ctx.restore();
  }
}

function drawAbilityVfx() {
  if (state.volleyPulse > 0) {
    const progress = 1 - state.volleyPulse / 0.65;
    ctx.save();
    ctx.globalAlpha = Math.max(0, state.volleyPulse / 0.65);
    ctx.strokeStyle = "#ffe27a";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(state.hero.x, state.hero.y - 70, 80 + progress * 140, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.restore();
  }
  if (state.aegisPulse > 0 || state.wallShield > 0) {
    const progress = state.aegisPulse > 0 ? 1 - state.aegisPulse / 0.9 : 0.2;
    ctx.save();
    ctx.globalAlpha = state.aegisPulse > 0 ? Math.max(0.22, state.aegisPulse / 0.9) : 0.32;
    ctx.strokeStyle = "#75ebff";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(W / 2, wallY - 12, W * (0.36 + progress * 0.08), Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.restore();
  }
}

function drawHero() {
  const hero = state.hero;
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 10;
  ctx.drawImage(images.hero, hero.x - hero.width / 2, hero.y - hero.height / 2, hero.width, hero.height);
  ctx.restore();
}

function drawEnemies() {
  for (const enemy of state.enemies) {
    const x = enemy.type.ability === "zigzag" ? enemy.x : enemy.x + Math.sin(enemy.wobble) * 6;
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.32)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 8;
    if (!defense3D) ctx.drawImage(enemy.image, x - enemy.size / 2, enemy.y - enemy.size / 2, enemy.size, enemy.size);
    ctx.restore();

    if (enemy.slowTimer > 0 && !defense3D) {
      ctx.save();
      ctx.globalAlpha = clamp(enemy.slowTimer / Math.max(0.1, state.slowDuration), 0.28, 0.78);
      ctx.strokeStyle = "rgba(105, 221, 255, 0.95)";
      ctx.lineWidth = enemy.isBoss ? 7 : 5;
      ctx.beginPath();
      ctx.arc(x, enemy.y, enemy.size * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const hpWidth = enemy.isBoss ? Math.min(W * 0.76, enemy.size * 0.86) : enemy.size * 0.72;
    const hpHeight = enemy.isBoss ? 16 : 10;
    drawHpBar(x - hpWidth / 2, enemy.y + enemy.size * 0.48, hpWidth, hpHeight, enemy.hp / enemy.maxHp, 3);
    if (enemy.isBoss) {
      ctx.save();
      ctx.font = "900 28px 'Microsoft JhengHei', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.lineWidth = 7;
      ctx.strokeStyle = "rgba(0, 0, 0, 0.76)";
      ctx.fillStyle = "#ffdf57";
      const reduction = Math.round((enemy.bossReduction || 0) * 100);
      const shieldText = enemy.bossShieldHits > 0 ? " " + t("boss_shield", { count: enemy.bossShieldHits }) : "";
      const label = t("boss_label", { name: t("enemy_" + enemy.type.id), pct: reduction, shield: shieldText });
      ctx.strokeText(label, x, enemy.y - enemy.size * 0.48);
      ctx.fillText(label, x, enemy.y - enemy.size * 0.48);
      ctx.restore();
    }
    if (enemy.type.ability === "armor" && !enemy.armorUsed) {
      ctx.strokeStyle = "rgba(160, 220, 255, 0.9)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, enemy.y, enemy.size * 0.43, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function drawBossUi() {
  if (state.bossBanner) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, state.bossBanner.life / 0.5);
    ctx.font = "900 44px 'Microsoft JhengHei', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 10;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.78)";
    ctx.fillStyle = "#ffdf57";
    ctx.strokeText(state.bossBanner.text, W / 2, H * 0.32);
    ctx.fillText(state.bossBanner.text, W / 2, H * 0.32);
    if (state.bossBanner.rule) {
      ctx.font = "900 28px 'Microsoft JhengHei', system-ui, sans-serif";
      ctx.lineWidth = 7;
      ctx.fillStyle = "#fff4bd";
      ctx.strokeText(state.bossBanner.rule, W / 2, H * 0.32 + 52);
      ctx.fillText(state.bossBanner.rule, W / 2, H * 0.32 + 52);
    }
    ctx.restore();
  }
}

function drawProjectiles() {
  for (const projectile of state.projectiles) {
    ctx.save();
    ctx.translate(projectile.x, projectile.y);
    ctx.rotate(projectile.rotation);
    drawImageContain(projectile.image || images.eraser, -projectile.size / 2, -projectile.size / 2, projectile.size, projectile.size);
    ctx.restore();
  }
}

function drawBossProjectiles() {
  for (const projectile of state.bossProjectiles) {
    ctx.save();
    ctx.translate(projectile.x, projectile.y);
    ctx.rotate(projectile.rotation);
    const radius = projectile.size / 2;
    const gradient = ctx.createRadialGradient(-radius * 0.25, -radius * 0.3, 3, 0, 0, radius);
    gradient.addColorStop(0, "#fff7b8");
    gradient.addColorStop(0.42, projectile.color);
    gradient.addColorStop(1, "rgba(70, 24, 18, 0.9)");
    ctx.fillStyle = gradient;
    ctx.shadowColor = projectile.color;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.stroke();
    ctx.restore();
  }
}

function drawHits() {
  for (const hit of state.hits) {

    const baseLife = hit.roar ? 0.5 : hit.shield ? 0.46 : hit.slow ? 0.34 : hit.thorn || hit.lightning || hit.volley ? 0.42 : 0.28;
    const progress = hit.life / baseLife;
    ctx.beginPath();
    ctx.arc(hit.x, hit.y, hit.radius * (1.4 - progress), 0, Math.PI * 2);
    if (hit.slow || hit.shield || hit.thorn || hit.lightning || hit.roar || hit.volley) {
      ctx.lineWidth = 8;
      if (hit.shield || hit.roar) ctx.lineWidth = 10;
      const color = hit.shield ? "116, 235, 255" : hit.thorn ? "255, 104, 82" : hit.lightning ? "192, 132, 255" : hit.roar || hit.volley ? "255, 218, 98" : "105, 221, 255";
      ctx.strokeStyle = "rgba(" + color + ", " + Math.max(0, progress) + ")";
      ctx.strokeStyle = `rgba(105, 221, 255, ${Math.max(0, progress)})`;
      ctx.stroke();
      if (hit.shield || hit.thorn || hit.lightning || hit.roar || hit.volley) {
        ctx.beginPath();
        ctx.arc(hit.x, hit.y, hit.radius * (1.4 - progress), 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(" + color + ", " + Math.max(0, progress) + ")";
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = `rgba(255, 219, 92, ${Math.max(0, progress)})`;
      ctx.fill();
    }
  }
}

function drawDamageTexts() {
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const text of state.damageTexts.slice(-14)) {
    const progress = clamp(text.life / text.maxLife, 0, 1);
    const scale = text.crit ? 1.18 : text.roar ? 1.08 : 1;
    ctx.globalAlpha = Math.min(1, progress * 1.4);
    ctx.font = `${text.crit || text.roar ? "900" : "800"} ${Math.round((text.crit ? 34 : text.roar ? 30 : 28) * scale)}px 'Microsoft JhengHei', system-ui, sans-serif`;
    ctx.lineWidth = text.crit || text.heal || text.roar ? 8 : 6;
    ctx.strokeStyle = text.roar ? "rgba(62, 39, 12, 0.82)" : "rgba(0, 0, 0, 0.72)";
    ctx.fillStyle = text.heal ? "#7dff8a" : text.roar ? "#ffcf48" : text.crit ? "#ffdf57" : "#fff";
    if (text.ability) ctx.fillStyle = "#ffcf48";
    if (text.shield) ctx.fillStyle = "#b9f6ff";
    if (text.lightning) ctx.fillStyle = "#d4b3ff";
    if (text.lightning || text.shield || text.ability) ctx.lineWidth = 8;
    const label = text.crit ? `✦ ${text.value}` : String(text.value);
    ctx.strokeText(label, text.x, text.y);
    ctx.fillText(label, text.x, text.y);
  }
  ctx.restore();
}

function drawWeaponHud() {
  const slotCount = 8;
  const gap = 8;
  const slotSize = Math.min((W - 48 - gap * (slotCount - 1)) / slotCount, H*.095);
  const margin = (W - slotSize*slotCount-gap*(slotCount-1))/2;
  const y = H - slotSize - H*.012;

  ctx.save();
  ctx.fillStyle = "rgba(8, 10, 14, 0.5)";
  roundRect(margin - 12, y - 12, W - (margin - 12) * 2, slotSize + 24, 10);
  ctx.fill();

  for (let i = 0; i < slotCount; i += 1) {
    const x = margin + i * (slotSize + gap);
    drawWeaponSlot(x, y, slotSize, i);
  }

  ctx.restore();
}

function drawWeaponSlot(x, y, size, index) {
  const entry = getEquippedWeaponSlots()[index];
  const weapon = entry?.weapon;
  ctx.save();
  const colors = getWeaponTierColors(entry?.level || 0);
  ctx.fillStyle = weapon ? colors.fill : "rgba(20, 22, 29, 0.62)";
  ctx.strokeStyle = weapon ? colors.stroke : "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 3;
  roundRect(x, y, size, size, 8);
  ctx.fill();
  ctx.stroke();

  if (weapon) {
    const iconSize = size * 0.8;
    const iconX = x + (size - iconSize) / 2;
    const iconY = y + (size - iconSize) / 2;
    drawImageContain(images[weapon.projectile] || images.eraser, iconX, iconY, iconSize, iconSize);
    if (entry.level > 1) {
      ctx.fillStyle = "#ffcb3f";
      ctx.font = "900 18px 'Microsoft JhengHei', system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.fillText(`x${entry.level}`, x + size - 8, y + size - 7);
    }
    const cooldown = state.weaponCooldowns[index] || getWeaponCooldown(entry);
    const timer = state.weaponTimers[index] || 0;
    drawCooldownShade(x, y, size, timer, cooldown);
    drawCooldownText(x + size / 2, y + size - 14, timer);
  }

  ctx.restore();
}

function drawCooldownShade(x, y, size, timer, cooldown) {
  const progress = 1 - clamp(timer / cooldown, 0, 1);
  if (progress >= 1) return;

  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * progress;
  const centerX = x + size / 2;
  const centerY = y + size / 2;
  const radius = size * 0.82;
  const innerX = x + 5;
  const innerY = y + 5;
  const innerSize = size - 10;

  ctx.save();
  roundRect(innerX, innerY, innerSize, innerSize, 7);
  ctx.clip();
  ctx.fillStyle = "rgba(0, 0, 0, 0.48)";

  if (progress <= 0.001) {
    ctx.fillRect(innerX, innerY, innerSize, innerSize);
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.arc(centerX, centerY, radius, end, start + Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCooldownText(x, y, timer) {
  if (timer <= 0.05) return;
  ctx.save();
  ctx.font = "900 24px 'Microsoft JhengHei', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fillStyle = "#fff";
  const text = timer.toFixed(1);
  ctx.strokeText(text, x, y);
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawImageContain(image, x, y, width, height) {
  if (!image?.width || !image?.height) {
    ctx.drawImage(image, x, y, width, height);
    return;
  }
  const scale = Math.min(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function updateHud() {
  const setText = (node, value) => {
    const next = String(value);
    if (node && node.textContent !== next) node.textContent = next;
  };
  setText(coinText, state.coins);
  setText(menuCoinText, profile.coins);
  setText(menuDiamondText, readWallet().diamonds);
  setText(talentText, profile.talentPoints);
  setText(levelText, state.level.id);
  setText(waveText, `${Math.min(state.waveIndex + 1, state.level.waves.length)}/${state.level.waves.length}`);
  setText(wallShieldText, state.wallShield || 0);
  syncPassiveAccessibility();
}

function showMainMenu(tab = activeMenuTab) {
  actionGuide?.stop();
  (__wpNotifyMeasurement(), talentDialog?.close());
  disposeDefense();
  clearFloatingMessage();
  pauseReturnIntent = false;
  if (tab === "build") tab = activeBuildTab;
  if (["equipment", "talents", "settings"].includes(tab)) activeBuildTab = tab;
  if (!["character", "battle", "equipment", "talents", "settings"].includes(tab)) tab = "battle";
  activeMenuTab = tab;
  state.running = false;
  state.won = false;
  state.gameOver = false;
  state.awaitingUpgrade = false;
  setPauseBattleAccessibility(false);
  setBattleShellActive(false);
  window.WonderCrashFrame?.moveOverlay("stage");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  wonderMain.classList.add("hidden");
  wonderStageBack.classList.remove("hidden");
  document.body.classList.remove("wonder-tutorial-hidden");
  overlay.classList.remove("settlement-screen", "equipment-screen");
  settingsBtn.classList.add("hidden");
  backToMenuBtn.classList.add("hidden");
  battleHud.classList.add("hidden");
  menuCoinLine.classList.remove("hidden");
  overlay.querySelector("h1").textContent = t("game_title");
  overlayText.textContent = getMenuTitle(tab);
  startBtn.classList.add("hidden");
  menuContent.classList.remove("hidden");
  menuTabs.classList.remove("hidden");
  profilePanel.classList.remove("hidden");
  levelGrid.classList.add("hidden");
  upgradeGrid.classList.add("hidden");
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  renderMenuTabs();
  renderMenuContent();
  overlay.classList.remove("hidden");
  window.WonderCrashFrame?.activate("stage");
  if (activeMenuTab === "battle") window.WonderCrashFrame?.refreshStage(Math.max(0, Math.min(LEVELS.length - 1, highestUnlocked - 1)));
  updateWonderMainProgress();
  updateHud();

    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})["stage"] ?? null;
      if (["result"].includes("stage") && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}

function showWonderMain() {
  actionGuide?.stop();
  disposeDefense();
  clearFloatingMessage();
  pauseReturnIntent = false;
  state.running = false;
  setPauseBattleAccessibility(false);
  setBattleShellActive(false);
  document.body.classList.remove("wonder-tutorial-hidden");
  window.WonderCrashFrame?.moveOverlay("stage");
  overlay.classList.add("hidden");
  wonderStageBack.classList.add("hidden");
  wonderMain.classList.remove("hidden");
  window.WonderCrashFrame?.activate("main");
  updateWonderMainProgress();
  battleHud.classList.add("hidden");
  settingsBtn.classList.add("hidden");
  backToMenuBtn.classList.add("hidden");
  syncPassiveAccessibility();

    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})["main"] ?? null;
      if (["result"].includes("main") && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}

function getMenuTitle(tab) {
  if(tab==='talents')return window.LionTalents.copy(locale()).tab;
  return t("menu_" + tab);
}

function renderMenuTabs() {
  const buildActive = ["equipment", "talents", "settings"].includes(activeMenuTab);
  const selectedTab = buildActive ? "build" : activeMenuTab;
  for (const button of menuTabs.querySelectorAll("button[data-menu-tab]")) {
    const selected = button.dataset.menuTab === selectedTab;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-current", selected ? "page" : "false");
    button.setAttribute("aria-pressed", String(selected));
    const label = button.querySelector("span");
    if (button.dataset.menuTab === "character") label.textContent = t("tab_character");
    if (button.dataset.menuTab === "battle") label.textContent = t("tab_battle");
    if (button.dataset.menuTab === "build") label.textContent = locale().startsWith("zh") ? "配置" : runtimeTranslate("Build");
  }
}

function renderBuildSectionTabs() {
  buildSectionTabs.setAttribute("aria-label", locale().startsWith("zh") ? "配置分頁" : runtimeTranslate("Build sections"));
  const tabs = [
    ["equipment", t("tab_equipment")],
    ["talents", window.LionTalents.copy(locale()).tab],
    ["settings", t("menu_settings")],
  ];
  buildSectionTabs.replaceChildren(...tabs.map(([id, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.buildTab = id;
    button.dataset.wpFrameAction = "tab";
    button.textContent = label;
    button.setAttribute("aria-current", id === activeMenuTab ? "page" : "false");
    button.setAttribute("aria-pressed", String(id === activeMenuTab));
    return button;
  }));
}

function renderMenuContent() {
  const isStage = activeMenuTab === "battle";
  const isBuild = ["equipment", "talents", "settings"].includes(activeMenuTab);
  menuContent.dataset.menuTab = activeMenuTab;
  menuContent.classList.toggle("equipment-mode", isBuild);
  overlay.classList.toggle("equipment-screen", isBuild);
  stagePlayPage.classList.toggle("hidden", !isStage);
  buildSectionTabs.classList.toggle("hidden", !isBuild);
  levelGrid.classList.toggle("hidden", !isStage);
  profilePanel.classList.toggle("hidden", isStage);
  if (isBuild) renderBuildSectionTabs();
  if (isStage) window.WonderCrashFrame?.refreshStage();
  else renderProfilePanel(activeMenuTab);
  window.dispatchEvent(new Event("weightplay:shell-sync"));
}

function campaignText(key, params = {}) {
  const activeLocale = locale();
  const table = activeLocale === "ar" ? {
    title: "تقدم حملة الأسد",
    next: "المرحلة التالية: المرحلة {stage}",
    complete: "اكتملت كل المراحل",
    cleared: "المكتمل {cleared}/{total}",
    boss: "الزعيم التالي: المرحلة {stage}",
    bossDone: "اكتملت كل معارك الزعماء",
    wallet: "العملات {coins} / الماسات {diamonds}",
    continue: "متابعة المرحلة {stage}",
    replay: "إعادة المرحلة الأخيرة",
  } : activeLocale === "zh-Hant" ? {
    title: "\u7345\u5b50\u6230\u5f79\u9032\u5ea6",
    next: "\u4e0b\u4e00\u95dc\uff1a\u7b2c {stage} \u95dc",
    complete: "\u6240\u6709\u95dc\u5361\u5df2\u5b8c\u6210",
    cleared: "\u5df2\u901a\u95dc {cleared}/{total}",
    boss: "\u4e0b\u4e00\u500b Boss\uff1a\u7b2c {stage} \u95dc",
    bossDone: "Boss \u6230\u5168\u90e8\u5b8c\u6210",
    wallet: "\u91d1\u5e63 {coins} / \u947d\u77f3 {diamonds}",
    continue: "\u7e7c\u7e8c\u6311\u6230\u7b2c {stage} \u95dc",
    replay: "\u91cd\u73a9\u6700\u7d42\u95dc",
  } : activeLocale === "es" ? {
    title: "Progreso de la campaña del león",
    next: "Siguiente nivel: {stage}",
    complete: "Todos los niveles completados",
    cleared: "Completados {cleared}/{total}",
    boss: "Siguiente jefe: nivel {stage}",
    bossDone: "Todos los jefes derrotados",
    wallet: "Monedas {coins} / Diamantes {diamonds}",
    continue: "Continuar con el nivel {stage}",
    replay: "Repetir el nivel final",
  } : {
    title: "Lion Campaign Progress",
    next: "Next Stage: Stage {stage}",
    complete: "All stages cleared",
    cleared: "Cleared {cleared}/{total}",
    boss: "Next Boss: Stage {stage}",
    bossDone: "All boss fights cleared",
    wallet: "Coins {coins} / Diamonds {diamonds}",
    continue: "Continue Stage {stage}",
    replay: "Replay Final Stage",
  };
  const value = table[key] || key;
  return Object.entries(params).reduce((text, [name, val]) => text.replaceAll(`{${name}}`, String(val)), value);
}

function updateWonderMainProgress() {
  const cleared = clamp(highestUnlocked - 1, 0, LEVELS.length);
  window.WonderCrashFrame?.updateMainProgress({
    title: campaignText("title"),
    label: campaignText("cleared", { cleared, total: LEVELS.length }),
    cleared,
    total: LEVELS.length,
  });
}

function renderBeastGuide() {
  const guide = document.createElement("section");
  guide.className = "beast-guide";
  guide.innerHTML = `
    <div class="beast-guide-head">
      <strong>${t("beast_guide_title")}</strong>
      <span>${t("beast_guide_hint")}</span>
    </div>
    <div class="beast-guide-list">
      ${ENEMY_TYPES.map((type) => {
        const image = enemyFiles[type.imageIndex] || "";
        return `
          <article class="beast-card">
            <img src="${image}" alt="" />
            <div>
              <strong>${t("enemy_" + type.id)}</strong>
              <span>${t("beast_role_" + type.role)}</span>
              <small>${t("beast_stat_hp")} ${formatScale(type.hpScale)} · ${t("beast_stat_speed")} ${formatScale(type.speedScale)} · ${t("beast_stat_damage")} ${formatScale(type.damageScale)}</small>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
  return guide;
}

function formatScale(value) {
  return `${Math.round(Number(value || 1) * 100)}%`;
}

function getLevelSummary(level) {
  const waves = Array.isArray(level.waves) ? level.waves : [];
  const coins = waves.reduce((total, wave) => {
    return total + Math.round((Number(wave.count) || 0) * (Number(wave.coinReward) || 0));
  }, 0);
  const enemyTypeIndexes = [];
  for (const wave of waves) {
    const maxType = clamp(Number(wave.maxEnemyType) || 0, 0, ENEMY_TYPES.length - 1);
    const bossType = clamp(Number(wave.bossType ?? maxType) || 0, 0, ENEMY_TYPES.length - 1);
    enemyTypeIndexes.push(maxType, bossType);
  }
  const enemyTypes = [...new Set(enemyTypeIndexes)]
    .slice(0, 4)
    .map((index) => ENEMY_TYPES[index])
    .filter(Boolean);
  return {
    waves: waves.length,
    coins,
    hasBoss: waves.some((wave) => wave.boss),
    enemyTypes,
  };
}

function showFloatingMessage(text) {
  clearFloatingMessage();

  const message = document.createElement("div");
  message.className = "floating-message";
  message.textContent = text;
  document.querySelector(".game-shell").append(message);
  floatingMessageTimer = setTimeout(() => {
    message.remove();
    floatingMessageTimer = null;
  }, 1500);
}

function clearFloatingMessage() {
  document.querySelectorAll(".floating-message").forEach((message) => message.remove());
  if (floatingMessageTimer) clearTimeout(floatingMessageTimer);
  floatingMessageTimer = null;
}

function showUpgradeChoices() {
  window.WonderCrashFrame?.moveOverlay("battle");
  overlay.classList.remove("equipment-screen", "settlement-screen");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  state.running = false;
  syncPassiveAccessibility();
  document.body.classList.add("wonder-tutorial-hidden");
  settingsBtn.classList.add("hidden");
  battleHud.classList.add("hidden");
  menuCoinLine.classList.add("hidden");
  state.awaitingUpgrade = true;
  overlay.querySelector("h1").textContent = t("upgrade_panel_title");
  overlayText.textContent = t("upgrade_wave_complete", { wave: state.waveIndex + 1 });
  startBtn.classList.add("hidden");
  menuContent.classList.add("hidden");
  menuTabs.classList.add("hidden");
  profilePanel.classList.add("hidden");
  levelGrid.classList.add("hidden");
  upgradeGrid.classList.remove("hidden");
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  renderUpgradeChoices();
  overlay.classList.remove("hidden");
  window.WonderCrashFrame?.activate("battle", { covered: true });
}

function renderUpgradeChoices() {
  upgradeGrid.innerHTML = "";
  for (const upgrade of pickUpgrades(3)) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.upgrade = upgrade.id;
    button.innerHTML = `<img src="${upgrade.icon}" alt="" /><span class="upgrade-copy"><strong>${t("upgrade_" + upgrade.id + "_name")}</strong><span>${t("upgrade_" + upgrade.id + "_desc")}</span></span>`;
    upgradeGrid.append(button);
  }
}

function chooseUpgrade(id) {
  const upgrade = UPGRADES.find((item) => item.id === id);
  if (!upgrade || !state.awaitingUpgrade) return;
  applyUpgrade(upgrade);
  state.upgradeChoices += 1;
  state.awaitingUpgrade = false;
  prepareNextWave();
  upgradeGrid.classList.add("hidden");
  overlay.classList.add("hidden");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  state.running = true;
  scheduleGameLoop();
  window.WonderCrashFrame?.activate("battle");
  setBattleShellActive(true);
  document.body.classList.add("wonder-tutorial-hidden");
  backToMenuBtn.classList.remove("hidden");
  settingsBtn.classList.remove("hidden");
  battleHud.classList.remove("hidden");
  menuCoinLine.classList.add("hidden");
  syncPassiveAccessibility();
  updateHud();
}

function showPauseMenu(returnIntent = false) {
  movementKeys.clear();
  stopDrag({pointerId:drag.pointerId});
  if (!state.running) return;
  actionGuide?.pause(true);
  pauseReturnIntent = returnIntent;
  window.WonderCrashFrame?.moveOverlay("battle");
  overlay.classList.remove("equipment-screen", "settlement-screen");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  state.running = false;
  stopGameLoop();
  syncPassiveAccessibility();
  document.body.classList.add("wonder-tutorial-hidden");
  backToMenuBtn.classList.add("hidden");
  settingsBtn.classList.add("hidden");
  battleHud.classList.add("hidden");
  menuCoinLine.classList.add("hidden");
  overlay.querySelector("h1").textContent = t(returnIntent ? "btn_leave" : "menu_settings");
  overlayText.textContent = t("settings_pause_question");
  startBtn.classList.add("hidden");
  menuContent.classList.add("hidden");
  menuTabs.classList.add("hidden");
  profilePanel.classList.add("hidden");
  levelGrid.classList.add("hidden");
  upgradeGrid.classList.add("hidden");
  (__wpNotifyMeasurement(), pausePanel.classList.remove("hidden"));
  overlay.classList.remove("hidden");
  window.WonderCrashFrame?.activate("battle", { covered: true });
  setPauseBattleAccessibility(true);
  requestAnimationFrame(() => {
    if (!pausePanel.classList.contains("hidden")) resumeBtn.focus({ preventScroll: true });
  });
}

function resumeBattle() {
  actionGuide?.pause(false);
  if (!prepareDefense()) return;
  pauseReturnIntent = false;
  setPauseBattleAccessibility(false);
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  overlay.classList.add("hidden");
  clearSettlementLayout();
  overlay.removeAttribute("role");
  document.body.classList.add("wonder-tutorial-hidden");
  setBattleShellActive(true);
  window.WonderCrashFrame?.activate("battle");
  backToMenuBtn.classList.remove("hidden");
  settingsBtn.classList.remove("hidden");
  battleHud.classList.remove("hidden");
  menuCoinLine.classList.add("hidden");
  state.running = true;
  scheduleGameLoop();
  requestAnimationFrame(() => canvas.focus({ preventScroll: true }));
}

function leaveBattle() {
  actionGuide?.stop();
  pauseReturnIntent = false;
  setPauseBattleAccessibility(false);
  bankRunCoins();
  (__wpNotifyMeasurement(), pausePanel.classList.add("hidden"));
  overlay.classList.add("hidden");
  battleHud.classList.add("hidden");
  showMainMenu("battle");
}

function getTalent(id) {
  return TALENTS.find((talent) => talent.id === id) || null;
}

function getTalentLevel(id) {
  id = ({wallAegis:'aegis',volleyMastery:'fireVolley',thornRampart:'thorns'}[id] || id);
  return Math.max(0, Math.min(getTalent(id)?.max || 0, Number(profile.talents?.[id]) || 0));
}

function getTalentCost(talent) {
  return 1;
}

function canBuyTalent(talent) {
  if (!talent || state.running || getTalentLevel(talent.id) >= talent.max) return false;
  if (profile.specialization && profile.specialization !== talent.branch) return false;
  if (talent.requires && getTalentLevel(talent.requires) < 2) return false;
  return profile.talentPoints >= getTalentCost(talent);
}

function buyTalent(id) {
  const talent = getTalent(id);
  if (!canBuyTalent(talent)) {
    window.WeightPlayAudio?.play("feedback.error");
    return;
  }
  const cost = getTalentCost(talent);
  profile.specialization = talent.branch;
  profile.talentPoints -= cost;
  profile.talents[talent.id] = getTalentLevel(talent.id) + 1;
  saveProfile();
  renderProfilePanel(activeMenuTab);
  updateHud();
  renderTalentDialog();
  talentDialog?.querySelector(canBuyTalent(talent)?'[data-talent-buy]':'[data-talent-close]')?.focus({preventScroll:true});
  window.WeightPlayAudio?.play("reward.upgrade");
}

function renderTalentTree(branchFilter = "all") {
  const c=window.LionTalents.copy(locale()),spec=profile.specialization;
  if(branchFilter==='wall')return `<section class="lion-wall-synergy" data-runtime-localize="off"><h3>${c.ui[12]}</h3><p>${spec?c.branches[window.LionTalents.branches.indexOf(spec)]:c.ui[8]}</p><button type="button" data-wall-talent>${c.ui[13]}</button></section>`;
  return `<section class="lion-tree talent-tree" data-talent-tree="all" data-runtime-localize="off"><header><h2>${c.ui[0]}</h2><span>◆ ${profile.talentPoints} ${c.ui[2]}</span></header><p>${c.ui[1]}</p><div class="lion-paths">${window.LionTalents.branches.map((branch,col)=>`<section class="lion-path path-${branch} ${spec===branch?'chosen':''}"><h3>${c.branches[col]}</h3>${TALENTS.filter(n=>n.branch===branch).map(node=>{const rank=getTalentLevel(node.id),locked=(spec&&spec!==branch)||(node.requires&&getTalentLevel(node.requires)<2),index=TALENTS.indexOf(node);return `${node.index?`<span class="lion-link ${getTalentLevel(node.requires)===2?'open':''}" aria-hidden="true"></span>`:''}<button type="button" class="lion-node ${locked?'locked':''} ${rank?'learned':''}" data-talent="${node.id}" aria-label="${c.names[index]} ${rank}/2"><img src="games/wonder-crash/icons/${node.id}.svg" alt=""/><strong>${c.names[index]}</strong><small>${rank}/2</small></button>`;}).join('')}</section>`).join('')}</div><button type="button" class="lion-reset" data-talent-reset ${!spec?'disabled':''}>${c.ui[4]}</button></section>`;
}

let talentDialog, selectedTalent, lionPortrait;
function inspectTalent(id) {
  if (!getTalent(id) || state.running) return;
  selectedTalent=id;
  if (!talentDialog) {
    talentDialog=document.createElement('dialog');talentDialog.className='lion-talent-dialog';talentDialog.dataset.runtimeLocalize='off';(__wpNotifyMeasurement(), talentDialog.setAttribute('aria-labelledby','lionTalentTitle'));overlay.append(talentDialog);
    talentDialog.addEventListener('click',e=>{if(e.target===talentDialog||e.target.closest('[data-talent-close]'))(__wpNotifyMeasurement(), talentDialog.close());else if(e.target.closest('[data-talent-buy]'))buyTalent(selectedTalent);});
    talentDialog.addEventListener('close',()=>profilePanel.querySelector(`[data-talent="${selectedTalent}"]`)?.focus({preventScroll:true}));
  }
  renderTalentDialog();(__wpNotifyMeasurement(), talentDialog.showModal());talentDialog.querySelector('[data-talent-close]').focus();
}
function renderTalentDialog() {
  if(!talentDialog||!selectedTalent)return;
  const n=getTalent(selectedTalent),i=TALENTS.indexOf(n),c=window.LionTalents.copy(locale()),rank=getTalentLevel(n.id);
  const reason=rank===2?c.ui[11]:profile.specialization&&profile.specialization!==n.branch?c.ui[10]:n.requires&&getTalentLevel(n.requires)<2?c.ui[9]:'';
  talentDialog.innerHTML=`<button type="button" data-talent-close aria-label="${c.ui[5]}">×</button><img src="games/wonder-crash/icons/${n.id}.svg" alt=""/><h2 id="lionTalentTitle">${c.names[i]}</h2><p>${c.descriptions[i]}</p><div class="lion-rank-preview"><span>${c.ui[6]} <b>${rank}/2</b><small>${window.LionTalents.effect(n.id,rank)}</small></span><span>${c.ui[7]} <b>${Math.min(2,rank+1)}/2</b><small>${window.LionTalents.effect(n.id,Math.min(2,rank+1))}</small></span></div><p>${reason||'◆ '+profile.talentPoints+' '+c.ui[2]}</p><button type="button" data-talent-buy ${canBuyTalent(n)?'':'disabled'}>${rank===2?c.ui[11]:c.ui[3]+' · ◆ 1'}</button>`;
}
function resetTalents() {
  if(state.running)return;
  profile.talentPoints+=TALENTS.reduce((sum,n)=>sum+getTalentLevel(n.id),0);profile.talents={};profile.specialization=null;saveProfile();renderProfilePanel(activeMenuTab);updateHud();
}

function retaliateWall(x, damage) {
  const enemy=state.enemies.filter(e=>e.hp>0).sort((a,b)=>Math.abs(a.x-x)+Math.abs(a.y-wallY)-Math.abs(b.x-x)-Math.abs(b.y-wallY))[0];
  if(enemy){damageEnemy(enemy,getDamageToEnemy(enemy,damage),false);state.hits.push({x,y:wallY,toX:enemy.x,toY:enemy.y,shield:true,life:.28,maxLife:.28});}
}
function applyElementalHit(projectile, enemy) {
  if(getTalentLevel('burn')&&enemy.hp>0){enemy.burnTimer=3;enemy.burnDamage=Math.max(enemy.burnDamage||0,projectile.damage*.2*getTalentLevel('burn'));}
  if(projectile.ability==='volley'&&getTalentLevel('blast')){
    for(const other of state.enemies){if(other===enemy||other.hp<=0||Math.hypot(other.x-enemy.x,other.y-enemy.y)>100)continue;
      damageEnemy(other,getDamageToEnemy(other,Math.max(1,Math.ceil(projectile.damage*.3*getTalentLevel('blast')))),false);
      if(getTalentLevel('inferno')){other.burnTimer=3;other.burnDamage=projectile.damage*.2*getTalentLevel('burn');}
    }
    state.hits.push({x:enemy.x,y:enemy.y,radius:80,fire:true,life:.4,maxLife:.4});
  }
}
function updatePassives(dt) {
  if(!state.running||state.awaitingUpgrade||state.gameOver||state.won)return;
  if(state.passiveShieldTimer>0){
    state.passiveShieldTimer=Math.max(0,state.passiveShieldTimer-dt);
    if(!state.passiveShieldTimer){state.wallShield=Math.max(0,state.wallShield-state.passiveShieldRemaining);state.passiveShieldRemaining=0;}
  }
  const living=state.enemies.filter(e=>e.hp>0&&!e.hitWall);
  if(!living.length)return;
  if(!state.abilityCooldowns.volley)triggerPassive('volley');
  if(!state.abilityCooldowns.roar&&living.some(e=>e.y>wallY-H*.25&&Math.abs(e.x-state.hero.x)<W*.3))triggerPassive('roar');
  if(!state.abilityCooldowns.aegis&&state.wallShield===0&&state.wallHp<state.maxWallHp&&living.some(e=>e.y>wallY-H*.3))triggerPassive('aegis');
}

function updateSpecialization(dt) {
  state.elementalTick+=dt;
  for(const e of state.enemies){
    const burning=Math.min(dt,e.burnTimer||0);
    e.burnTimer=Math.max(0,(e.burnTimer||0)-dt);
    if(e.hp<=0||!burning)continue;
    e.burnCarry=(e.burnCarry||0)+burning*(e.burnDamage||0);
    const whole=Math.floor(e.burnCarry+1e-9);
    if(whole>0){e.burnCarry-=whole;damageEnemy(e,getDamageToEnemy(e,whole),false);}
  }
  if(state.elementalTick<.5)return;state.elementalTick-=.5;
  for(const e of state.enemies){if(e.hp<=0)continue;
    if(state.fireWallTimer>0&&e.y>wallY-H*.22){damageEnemy(e,getDamageToEnemy(e,2*getTalentLevel('fireWall')),false);state.hits.push({x:e.x,y:e.y,radius:25,fire:true,life:.4,maxLife:.4});}
  }
}

function renderProfilePanel(tab = activeMenuTab) {
  if (tab === "character") {
    profilePanel.innerHTML = `
      <div class="character-panel">
        <div class="character-card">
          <img src="assets/weightplay-character-boom-mane-lion-block-v1.webp?v=70c35d54c2fd&wp-media=d28d14e0b485c3f7" alt="" />
          <div><strong>${t("hero_title", { lvl: getHeroTotalLevel() })}</strong><span>${t("hero_subtitle")}</span></div>
        </div>
        ${renderUpgradeRow("heroCoin", "assets/wonder-prop-coin-block-v1.png.webp?wp-media=2d83b88044eb11d8", t("heroCoin_title", { lvl: profile.heroCoinLevel }), getUpgradePreview("heroCoin"))}
        ${renderUpgradeRow("heroAttack", "assets/wonder-prop-damage-block-v1.png.webp?wp-media=01443f28f92d06ef", t("heroAttack_title", { lvl: profile.heroAttackLevel }), getUpgradePreview("heroAttack"))}
        ${renderUpgradeRow("heroCrit", "assets/wonder-prop-crit-block-v1.png.webp?wp-media=90aea363f56dcc29", t("heroCrit_title", { lvl: profile.heroCritLevel }), getUpgradePreview("heroCrit"))}
        ${renderUpgradeRow("heroCritDamage", "assets/wonder-prop-size-block-v1.png.webp?wp-media=e1277ea0686355a3", t("heroCritDamage_title", { lvl: profile.heroCritDamageLevel }), getUpgradePreview("heroCritDamage"))}
        ${renderUpgradeRow("heroSpeed", "assets/wonder-prop-cooldown-block-v1.png.webp?wp-media=2691a8f0102db059", t("heroSpeed_title", { lvl: profile.heroSpeedLevel }), getUpgradePreview("heroSpeed"))}
        ${renderUpgradeRow("diamondPower", "assets/wonder-prop-damage-block-v1.png.webp?wp-media=01443f28f92d06ef", t("diamondPower_title", { lvl: profile.diamondPowerLevel }), getUpgradePreview("diamondPower"), "diamond")}
      </div>
    `;
    if (Defense3D) {
      if (!lionPortrait) {
        let preview;
        try {preview=new Defense3D();lionPortrait=preview.portrait();} catch {lionPortrait=null;} finally {preview?.dispose();}
      }
      if(lionPortrait)profilePanel.querySelector('.character-card img').src=lionPortrait;
    }
    return;
  }

  if (tab === "equipment") {
    profilePanel.innerHTML = `
        <div class="equipment-panel">
        <div class="section-title">${t("equip_weapons")}</div>
        <div class="equipment-slots">${renderEquipmentSlots()}</div>
        <div class="section-title">${t("equip_backpack")}</div>
        <div class="backpack-grid" data-backpack-drop="true">${renderBackpackItems()}</div>
      </div>
    `;
    return;
  }

  if (tab === "talents") {
    const c=window.LionTalents.copy(locale());
    profilePanel.innerHTML = `<details class="lion-passive-help" data-runtime-localize="off"><summary>${c.ui[15]} · ${c.ui[16]} · ${c.ui[17]}</summary><p>${c.passive}</p></details>` + renderTalentTree();
    return;
  }

  profilePanel.innerHTML = `
    <div class="profile-row">
      <img class="profile-row-icon" src="assets/wonder-prop-settings-block-v1.png.webp?wp-media=2b7c9d25af28cc1f" alt="" />
      <div><strong>${t("settings_progress")}</strong><span>${t("settings_unlocked_stages", { count: Math.min(highestUnlocked, LEVELS.length) })}</span></div>
    </div>
    <div class="profile-row full"><div><strong>${t("game_title")}</strong><span>WeightPlay</span></div></div>
    <div class="settings-actions">
      <button id="backToLobbyBtn" type="button">${t("back_lobby")}</button>
    </div>
  `;

  const backToLobbyBtn = profilePanel.querySelector("#backToLobbyBtn");
  if (backToLobbyBtn) {
    backToLobbyBtn.addEventListener("click", () => {
      window.WeightPlayAudio?.play("ui.click");
      window.location.href = window.WonderI18n?.localizedPath?.(window.WonderI18n.actualLocale(), "/") || "/";
    });
  }
}

function renderUpgradeRow(type, icon, title, desc, currency = "coin") {
  const cost = getProfileUpgradeCost(type);
  const canBuy = currency === "diamond" ? readWallet().diamonds >= cost : profile.coins >= cost;
  const costIcon =
    currency === "diamond"
      ? `<img class="cost-diamond" src="assets/wonder-prop-diamond-block-v1.png.webp?wp-media=82a682c62e85ce0e" alt="" />`
      : `<img class="cost-coin" src="assets/wonder-prop-coin-block-v1.png.webp?wp-media=2d83b88044eb11d8" alt="" />`;
  return `
    <div class="profile-row">
      <img class="profile-row-icon" src="${icon}" alt="" />
      <div><strong>${title}</strong><span>${desc}</span></div>
      <button type="button" data-profile-upgrade="${type}" ${canBuy ? "" : "disabled"}>${costIcon}<span>${cost}</span></button>
    </div>
  `;
}

function getUpgradePreview(type) {
  const current = getUpgradeDescription(type);
  const next = withNextUpgradeLevel(type, () => getUpgradeDescription(type));
  return t("upgrade_preview", { current, next });
}

function getUpgradeDescription(type) {
  if (type === "heroCoin") {
    const pct = Math.round(getHeroCoinBonus() * 100);
    return pct > 0 ? t("heroCoin_desc", { pct }) : t("upgrade_none");
  }
  if (type === "heroAttack") {
    const bonus = getHeroAttackBonus();
    return bonus > 0 ? t("heroAttack_desc", { bonus }) : t("upgrade_none");
  }
  if (type === "heroCrit") return t("heroCrit_desc", { pct: Math.round(getCritChance() * 100) });
  if (type === "heroCritDamage") return t("heroCritDamage_desc", { mul: getCritMultiplier().toFixed(2) });
  if (type === "heroSpeed") {
    const bonus = getProjectileSpeedBonus();
    return bonus > 0 ? t("heroSpeed_desc", { bonus }) : t("upgrade_none");
  }
  if (type === "diamondPower") {
    const bonus = getDiamondAttackBonus();
    return bonus > 0 ? t("diamondPower_desc", { bonus }) : t("upgrade_none");
  }
  if (type === "wallHp") return t("wallHp_desc", { val: getMaxWallHp() });
  if (type === "wallGuard") {
    const val = getWallDamageBlock();
    return val > 0 ? t("wallGuard_desc", { val }) : t("upgrade_none");
  }
  if (type === "wallRegen") return t("wallRegen_desc", { sec: getWallRegenInterval(), val: getWallRegenAmount() });
  return "";
}

function withNextUpgradeLevel(type, readValue) {
  const property = {
    heroCoin: "heroCoinLevel",
    heroAttack: "heroAttackLevel",
    heroCrit: "heroCritLevel",
    heroCritDamage: "heroCritDamageLevel",
    heroSpeed: "heroSpeedLevel",
    diamondPower: "diamondPowerLevel",
    wallHp: "wallHpLevel",
    wallGuard: "wallGuardLevel",
    wallRegen: "wallRegenLevel",
  }[type];
  if (!property) return readValue();
  const previous = profile[property];
  profile[property] = previous + 1;
  const value = readValue();
  profile[property] = previous;
  return value;
}

function renderEquipmentSlots() {
  return profile.equippedWeapons
    .map((slot, index) => {
      const weapon = getWeapon(slot?.id);
      const level = Math.max(1, Number(slot?.level) || 1);
      const content = weapon ? `<img src="${getWeaponIconSrc(weapon)}" alt="" onerror="this.onerror=null;this.src='assets/wonder-prop-eraser-block-v1.png.webp?wp-media=aaa5a83464bbb969'" />${level > 1 ? `<span class="equip-level">x${level}</span>` : ""}` : "";
      const selected = selectedWeaponInfo?.source === "equip" && selectedWeaponInfo.index === index ? "selected" : "";
      return `<button type="button" draggable="${weapon ? "true" : "false"}" class="equip-slot ${weapon ? getWeaponTierClass(level) : "empty"} ${selected}" data-equip-slot="${index}">${content}</button>`;
    })
    .join("");
}

function renderBackpackItems() {
  const items = profile.backpackItems
    .map((item, index) => {
      const weapon = getWeapon(item?.id);
      const level = Math.max(1, Number(item?.level) || 1);
      if (!weapon) return "";
      const selected = selectedWeaponInfo?.source === "bag" && selectedWeaponInfo.index === index ? "selected" : "";
      return `<button type="button" class="backpack-item ${getWeaponTierClass(level)} ${selected}" draggable="true" data-backpack-index="${index}" data-backpack-weapon="${weapon.id}"><img src="${getWeaponIconSrc(weapon)}" alt="" onerror="this.onerror=null;this.src='assets/wonder-prop-eraser-block-v1.png.webp?wp-media=aaa5a83464bbb969'" />${level > 1 ? `<span class="equip-level">x${level}</span>` : ""}</button>`;
    })
    .filter(Boolean);
  while (items.length < 20) {
    items.push(`<div class="backpack-empty" aria-hidden="true"></div>`);
  }
  return items.join("");
}

function renderSelectedWeaponInfo() {
  const item = getSelectedWeaponItem();
  if (!item) {
    return `
      <div class="weapon-info-panel">
        <div class="weapon-info-empty">${t("weapon_modal_empty")}</div>
      </div>
    `;
  }

  const weapon = getWeapon(item.id);
  const entry = { weapon, level: item.level };
  const next = item.level < 6 ? { weapon, level: item.level + 1 } : null;
  const nextText = next
    ? t("weapon_next_tier_preview", { lvl: item.level, next: next.level, dmg: getWeaponDamage(next), cd: getWeaponCooldown(next).toFixed(2), size: Math.round(getWeaponSize(next)) })
    : t("weapon_max_tier");

  return `
    <div class="weapon-info-panel">
      <div class="weapon-info-head">
        <img class="weapon-info-icon ${getWeaponTierClass(item.level)}" src="${getWeaponIconSrc(weapon)}" alt="" onerror="this.onerror=null;this.src='assets/wonder-prop-eraser-block-v1.png.webp?wp-media=aaa5a83464bbb969'" />
        <div><strong>${t("weapon_" + weapon.id)} ${item.level > 1 ? `x${item.level}` : ""}</strong><span>${t("weapon_upgrade_tip")}</span></div>
      </div>
      <div class="weapon-info-stats">
        <span>${t("weapon_stats_dmg", { val: getWeaponDamage(entry) })}</span>
        <span>${t("weapon_stats_cd", { val: getWeaponCooldown(entry).toFixed(2) })}</span>
        <span>${t("weapon_stats_spd", { val: Math.round(getWeaponSpeed(entry)) })}</span>
        <span>${t("weapon_stats_size", { val: Math.round(getWeaponSize(entry)) })}</span>
      </div>
      <div class="weapon-info-next">${nextText}</div>
    </div>
  `;
}

function getSelectedWeaponItem() {
  if (!selectedWeaponInfo) return null;
  if (selectedWeaponInfo.source === "equip") return getEquippedSlot(selectedWeaponInfo.index);
  if (selectedWeaponInfo.source === "bag") return getBackpackItem(selectedWeaponInfo.index);
  return null;
}

function selectWeaponInfo(source, index) {
  selectedWeaponInfo = { source, index };
  openWeaponModal();
  renderProfilePanel("equipment");
}

function openWeaponModal() {
  const item = getSelectedWeaponItem();
  if (!item) return;
  weaponModalContent.innerHTML = renderSelectedWeaponInfo();
  (__wpNotifyMeasurement(), weaponModal.classList.remove("hidden"));
}

function closeWeaponModal() {
  (__wpNotifyMeasurement(), weaponModal.classList.add("hidden"));
}

function buyProfileUpgrade(type) {
  if(wonderTrial)return;
  if (window.WeightPlayWallet?.withTransaction && !window.WeightPlayWallet.inTransaction()) return window.WeightPlayWallet.withTransaction("wonder-crash:profile-upgrade", () => buyProfileUpgrade(type));
  const cost = getProfileUpgradeCost(type);
  const isDiamondUpgrade = type === "diamondPower";
  const wallet = readWallet();
  if ((isDiamondUpgrade && wallet.diamonds < cost) || (!isDiamondUpgrade && profile.coins < cost)) {
    window.WeightPlayAudio?.play("feedback.error");
    return;
  }
  if (isDiamondUpgrade) {
    wallet.diamonds -= cost;
    saveWallet(wallet);
  } else {
    profile.coins -= cost;
  }
  if (type === "heroCoin") profile.heroCoinLevel += 1;
  if (type === "heroAttack") profile.heroAttackLevel += 1;
  if (type === "heroCrit") profile.heroCritLevel += 1;
  if (type === "heroCritDamage") profile.heroCritDamageLevel += 1;
  if (type === "heroSpeed") profile.heroSpeedLevel += 1;
  if (type === "diamondPower") profile.diamondPowerLevel += 1;
  if (type === "weapon") profile.weaponLevel += 1;
  if (type === "wallHp") profile.wallHpLevel += 1;
  if (type === "wallGuard") profile.wallGuardLevel += 1;
  if (type === "wallRegen") profile.wallRegenLevel += 1;
  saveProfile();
  renderProfilePanel(activeMenuTab);
  updateHud();
  window.WeightPlayAudio?.play("reward.upgrade");
}

function pickUpgrades(count) {
  const pool = UPGRADES.filter(u=>u.id!=='thunder'||profile.specialization==='storm');
  const picks = [];
  while (picks.length < count && pool.length > 0) {
    const index = Math.floor(random(0, pool.length));
    picks.push(pool.splice(index, 1)[0]);
  }
  return picks;
}

function applyUpgrade(upgrade) {
  const effect = upgrade.effect;
  if (effect.projectileDamage) state.projectileDamage += effect.projectileDamage;
  if (effect.cooldownMultiplier) {
    state.weaponCooldownMultiplier = Math.max(effect.minCooldownMultiplier, state.weaponCooldownMultiplier * effect.cooldownMultiplier);
    for (let index = 0; index < state.weaponTimers.length; index += 1) {
      state.weaponTimers[index] = Math.min(state.weaponTimers[index], getBaseWeaponCooldown() * state.weaponCooldownMultiplier);
    }
  }
  if (effect.projectileCount) {
    state.projectileCount += effect.projectileCount;
  }
  if (effect.sideShots) {
    state.sideShots += effect.sideShots;
  }
  if (effect.burstCount) {
    state.burstCount += effect.burstCount;
  }
  if (effect.projectileSizeMultiplier) {
    state.projectileSizeMultiplier = Math.min(
      effect.maxProjectileSizeMultiplier,
      state.projectileSizeMultiplier + effect.projectileSizeMultiplier,
    );
  }
  if (effect.wallHp) state.wallHp = Math.min(state.maxWallHp, state.wallHp + effect.wallHp);
  if (effect.coinMultiplier) state.coinMultiplier += effect.coinMultiplier;
  if (effect.pierceCount) state.pierceCount += effect.pierceCount;
  if (effect.slowChance) {
    state.slowChance = Math.min(0.72, state.slowChance + effect.slowChance);
    state.slowDuration = Math.max(state.slowDuration, effect.slowDuration || 0);
    state.slowMultiplier = Math.min(state.slowMultiplier, effect.slowMultiplier || 1);
  }
  if (effect.splashDamage) {
    state.splashDamage = Math.min(0.85, state.splashDamage + effect.splashDamage);
    state.splashRadius = Math.max(state.splashRadius, effect.splashRadius || 0);
  }
  if (effect.killHeal) state.killHeal += effect.killHeal;
  if (effect.wallShield) state.wallShield = Math.min(8, state.wallShield + effect.wallShield);
  if (effect.critChance) state.critChanceBonus = Math.min(0.24, state.critChanceBonus + effect.critChance);
  if (effect.roarCooldownReduction) state.roarCooldownReduction += effect.roarCooldownReduction;
  if (effect.chainEvery) state.chainEvery = state.chainEvery ? Math.min(state.chainEvery, effect.chainEvery) : effect.chainEvery;
  if (effect.chainDamage) state.chainDamage = Math.max(state.chainDamage, effect.chainDamage);
  window.WeightPlayAudio?.play("reward.upgrade");
}

function bankRunCoins() {if(wonderTrial)return;
  if (state.coinsBanked) return;
  profile.coins += state.coins;
  state.coinsBanked = true;
  saveProfile();
}

function getMaxWallHp() {
  return 100 + (profile.wallHpLevel - 1) * 20 + getTalentLevel("fortifiedCore") * 16;
}

function getBaseWeaponDamage() {
  return profile.weaponLevel + getHeroAttackBonus();
}

function getBaseWeaponCooldownMultiplier() {
  return Math.max(0.72, 1 - (profile.weaponLevel - 1) * 0.035);
}

function getBaseWeaponCooldown() {
  return WEAPON_COOLDOWN * getBaseWeaponCooldownMultiplier();
}

function getProjectileSpeed() {
  return getWeapon("eraser").speed + getProjectileSpeedBonus();
}

function getProjectileSpeedBonus() {
  return (profile.heroSpeedLevel - 1) * 24;
}

function getHeroCoinBonus() {
  return Math.min(0.6, (profile.heroCoinLevel - 1) * 0.045);
}

function getHeroAttackBonus() {
  return profile.heroAttackLevel - 1 + getDiamondAttackBonus() + getTalentLevel("lionInstinct");
}

function getDiamondAttackBonus() {
  return Math.max(0, (profile.diamondPowerLevel - 1) * 2);
}

function getCritChance() {
  return Math.min(0.46, 0.04 + (profile.heroCritLevel - 1) * 0.018 + getTalentLevel("lionInstinct") * 0.02 + (state?.critChanceBonus || 0));
}

function getCritMultiplier() {
  return Math.min(2.35, 1.45 + (profile.heroCritDamageLevel - 1) * 0.055);
}

function getHeroTotalLevel() {
  return (
    profile.heroCoinLevel +
    profile.heroAttackLevel +
    profile.heroCritLevel +
    profile.heroCritDamageLevel +
    profile.heroSpeedLevel +
    profile.diamondPowerLevel -
    5
  );
}

function getWallRegenInterval() {
  return 5;
}

function getWallRegenAmount() {
  return 2 + (profile.wallRegenLevel - 1) * 3 + getTalentLevel("fortifiedCore");
}

function getWallDamageBlock() {
  return (profile.wallGuardLevel - 1) * 2;
}

function getGuardedWallDamage(damage) {
  return Math.max(1, Math.ceil(damage) - getWallDamageBlock());
}

function getStartingWallShield() {
  return getTalentLevel("wallAegis") > 0 ? 1 : 0;
}

function getRoarCooldown() {
  return Math.max(9, 12 - (state?.roarCooldownReduction || 0));
}

function getVolleyCooldown() {
  return 14;
}

function getAegisCooldown() {
  return 22 - getTalentLevel("aegis") * 2;
}

function getAegisShieldCount() {
  return 1 + getTalentLevel("aegis");
}

function getWeaponUpgradeCost() {
  return 35 + profile.weaponLevel * 25;
}

function getProfileUpgradeCost(type) {
  if (type === "heroCoin") return scaleCost(34, profile.heroCoinLevel, 1.28);
  if (type === "heroAttack") return scaleCost(42, profile.heroAttackLevel, 1.32);
  if (type === "heroCrit") return scaleCost(46, profile.heroCritLevel, 1.34);
  if (type === "heroCritDamage") return scaleCost(48, profile.heroCritDamageLevel, 1.35);
  if (type === "heroSpeed") return scaleCost(36, profile.heroSpeedLevel, 1.26);
  if (type === "diamondPower") return scaleCost(18, profile.diamondPowerLevel, 1.55);
  if (type === "weapon") return getWeaponUpgradeCost();
  if (type === "wallHp") return scaleCost(38, profile.wallHpLevel, 1.28);
  if (type === "wallGuard") return scaleCost(44, profile.wallGuardLevel, 1.33);
  if (type === "wallRegen") return scaleCost(36, profile.wallRegenLevel, 1.3);
  return 999999;
}

function scaleCost(base, level, growth) {
  return Math.round(base * growth ** (level - 1));
}

function getWeapon(id) {
  return WEAPONS.find((weapon) => weapon.id === id) || null;
}

function getWeaponIconSrc(weapon) {
  return weapon?.icon || "assets/wonder-prop-eraser-block-v1.png.webp?wp-media=aaa5a83464bbb969";
}

function getWeaponDamage(entry) {
  return Math.ceil(getBaseWeaponDamage() * entry.weapon.damageScale * entry.level);
}

function getBattleWeaponDamage(entry) {
  return Math.ceil(state.projectileDamage * entry.weapon.damageScale * entry.level);
}

function rollWeaponDamage(entry) {
  const crit = Math.random() < getCritChance();
  const baseDamage = getBattleWeaponDamage(entry);
  return {
    damage: Math.ceil(baseDamage * (crit ? getCritMultiplier() : 1)),
    crit,
  };
}

function getWeaponCooldown(entry) {
  return Math.max(0.45, entry.weapon.cooldown * getBaseWeaponCooldownMultiplier() * (1 - (entry.level - 1) * 0.035));
}

function getWeaponSpeed(entry) {
  return entry.weapon.speed + getProjectileSpeedBonus() + (entry.level - 1) * 18;
}

function getWeaponSize(entry) {
  return entry.weapon.size * (1 + (entry.level - 1) * 0.12);
}

function getEquippedWeaponSlots() {
  return profile.equippedWeapons.map((slot, index) => {
    const item = getEquippedSlot(index);
    if (!item) return null;
    const weapon = getWeapon(item.id);
    return weapon ? { weapon, level: item.level } : null;
  });
}

function getEquippedWeapons() {
  const weapons = profile.equippedWeapons
    .map((slot) => ({ weapon: getWeapon(slot?.id), level: Math.max(1, Number(slot?.level) || 1) }))
    .filter((entry) => entry.weapon);
  return weapons.length > 0 ? weapons : [{ weapon: getWeapon("eraser"), level: 1 }];
}

function equipBackpackItemInFirstSlot(backpackIndex) {
  const index = profile.equippedWeapons.findIndex((slot) => !slot?.id);
  equipBackpackItem(index >= 0 ? index : 0, backpackIndex);
}

function equipBackpackItem(equipIndex, backpackIndex) {
  const item = getBackpackItem(backpackIndex);
  if (!item) return;
  const current = profile.equippedWeapons[equipIndex];
  profile.equippedWeapons[equipIndex] = item;
  profile.backpackItems.splice(backpackIndex, 1);
  if (current?.id) profile.backpackItems.push(normalizeWeaponItem(current));
  saveProfile();
  renderProfilePanel("equipment");
}

function handleEquipDrop(targetIndex, payload) {
  const source = payload || (draggedEquipSlot != null ? `slot:${draggedEquipSlot}` : draggedWeaponId ? `bag:${draggedWeaponId}` : "");
  if (source.startsWith("bag:")) {
    equipBackpackItem(targetIndex, Number(source.slice(4)));
    draggedWeaponId = null;
    draggedEquipSlot = null;
    draggedBackpackIndex = null;
    return;
  }
  if (source.startsWith("slot:")) {
    moveEquippedWeapon(Number(source.slice(5)), targetIndex);
  }
  draggedWeaponId = null;
  draggedEquipSlot = null;
  draggedBackpackIndex = null;
}

function moveEquippedWeapon(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex == null) return;
  const from = getEquippedSlot(fromIndex);
  if (!from) return;
  const to = getEquippedSlot(toIndex);
  if (!to) {
    profile.equippedWeapons[toIndex] = from;
    profile.equippedWeapons[fromIndex] = null;
  } else {
    profile.equippedWeapons[toIndex] = from;
    profile.equippedWeapons[fromIndex] = to;
  }
  saveProfile();
  renderProfilePanel("equipment");
}

function unequipWeapon(index) {
  if (index == null || !getEquippedSlot(index)) return;
  profile.backpackItems.push(getEquippedSlot(index));
  profile.equippedWeapons[index] = null;
  saveProfile();
  renderProfilePanel("equipment");
  draggedWeaponId = null;
  draggedEquipSlot = null;
  draggedBackpackIndex = null;
}

function getEquippedSlot(index) {
  const slot = profile.equippedWeapons[index];
  return slot?.id ? { id: slot.id, level: Math.max(1, Number(slot.level) || 1) } : null;
}

function getUsedWeaponCopies(weaponId) {
  return profile.equippedWeapons.reduce((total, slot) => total + (slot?.id === weaponId ? getWeaponTierCost(slot.level) : 0), 0);
}

function handleBackpackDrop(targetIndex, payload) {
  const source = payload || (draggedBackpackIndex != null ? `bag:${draggedBackpackIndex}` : draggedEquipSlot != null ? `slot:${draggedEquipSlot}` : "");
  if (source.startsWith("slot:")) {
    unequipWeapon(Number(source.slice(5)));
    return;
  }
  if (!source.startsWith("bag:")) return;
  mergeOrSwapBackpackItems(Number(source.slice(4)), targetIndex);
  draggedWeaponId = null;
  draggedEquipSlot = null;
  draggedBackpackIndex = null;
}

function mergeOrSwapBackpackItems(fromIndex, toIndex) {
  if (fromIndex === toIndex || fromIndex == null) return;
  const from = getBackpackItem(fromIndex);
  const to = getBackpackItem(toIndex);
  if (!from || !to) return;
  if (from.id === to.id && from.level === to.level && to.level < 6) {
    profile.backpackItems[toIndex] = { id: to.id, level: to.level + 1 };
    profile.backpackItems.splice(fromIndex, 1);
  } else if (from.id !== to.id || from.level !== to.level) {
    profile.backpackItems[toIndex] = from;
    profile.backpackItems[fromIndex] = to;
  }
  saveProfile();
  renderProfilePanel("equipment");
}

function getBackpackItem(index) {
  return normalizeWeaponItem(profile.backpackItems[index]);
}

function startEquipmentPointerDrag(event) {
  if (activeMenuTab !== "equipment" || equipmentPointerDrag.active) return;
  const backpackItem = event.target.closest("[data-backpack-index]");
  const equipSlot = event.target.closest("[data-equip-slot]");
  if (!backpackItem && !equipSlot) return;

  if (equipSlot && !getEquippedSlot(Number(equipSlot.dataset.equipSlot))) return;

  const source = backpackItem ? `bag:${backpackItem.dataset.backpackIndex}` : `slot:${equipSlot.dataset.equipSlot}`;
  equipmentPointerDrag.active = true;
  equipmentPointerDrag.started = false;
  equipmentPointerDrag.pointerId = event.pointerId;
  equipmentPointerDrag.source = source;
  equipmentPointerDrag.startX = event.clientX;
  equipmentPointerDrag.startY = event.clientY;
  equipmentPointerDrag.ghost = null;
  profilePanel.setPointerCapture?.(event.pointerId);
}

function moveEquipmentPointerDrag(event) {
  if (!equipmentPointerDrag.active || event.pointerId !== equipmentPointerDrag.pointerId) return;
  const dx = event.clientX - equipmentPointerDrag.startX;
  const dy = event.clientY - equipmentPointerDrag.startY;

  if (!equipmentPointerDrag.started && Math.hypot(dx, dy) < 8) return;

  if (!equipmentPointerDrag.started) {
    equipmentPointerDrag.started = true;
    equipmentPointerDrag.ghost = createEquipmentDragGhost(equipmentPointerDrag.source, event.clientX, event.clientY);
  }

  event.preventDefault();
  moveEquipmentDragGhost(event.clientX, event.clientY);
  updateEquipmentDragTarget(event.clientX, event.clientY);
}

function finishEquipmentPointerDrag(event) {
  if (!equipmentPointerDrag.active || event.pointerId !== equipmentPointerDrag.pointerId) return;
  const source = equipmentPointerDrag.source;
  const didDrag = equipmentPointerDrag.started;

  cleanupEquipmentPointerDrag(event.pointerId);
  clearEquipmentDragTargets();

  suppressEquipmentClick = true;
  setTimeout(() => {
    suppressEquipmentClick = false;
  }, 0);

  if (!didDrag) {
    if (source.startsWith("slot:")) selectWeaponInfo("equip", Number(source.slice(5)));
    if (source.startsWith("bag:")) selectWeaponInfo("bag", Number(source.slice(4)));
    return;
  }

  const target = document.elementFromPoint(event.clientX, event.clientY);
  const slot = target?.closest?.("[data-equip-slot]");
  const backpackItem = target?.closest?.("[data-backpack-index]");
  const backpack = target?.closest?.("[data-backpack-drop]");

  if (slot) {
    handleEquipDrop(Number(slot.dataset.equipSlot), source);
    return;
  }
  if (backpackItem) {
    handleBackpackDrop(Number(backpackItem.dataset.backpackIndex), source);
    return;
  }
  if (backpack && source.startsWith("slot:")) {
    unequipWeapon(Number(source.slice(5)));
  }
}

function cancelEquipmentPointerDrag(event) {
  if (!equipmentPointerDrag.active || event.pointerId !== equipmentPointerDrag.pointerId) return;
  cleanupEquipmentPointerDrag(event.pointerId);
  clearEquipmentDragTargets();
}

function createEquipmentDragGhost(source, x, y) {
  const element = source.startsWith("bag:")
    ? profilePanel.querySelector(`[data-backpack-index="${source.slice(4)}"]`)
    : profilePanel.querySelector(`[data-equip-slot="${source.slice(5)}"]`);
  if (!element) return null;
  const ghost = element.cloneNode(true);
  ghost.classList.add("drag-ghost");
  document.body.append(ghost);
  moveEquipmentDragGhost(x, y);
  return ghost;
}

function moveEquipmentDragGhost(x, y) {
  if (!equipmentPointerDrag.ghost) return;
  equipmentPointerDrag.ghost.style.left = `${x}px`;
  equipmentPointerDrag.ghost.style.top = `${y}px`;
}

function updateEquipmentDragTarget(x, y) {
  clearEquipmentDragTargets();
  const target = document.elementFromPoint(x, y);
  const slot = target?.closest?.("[data-equip-slot]");
  const backpackItem = target?.closest?.("[data-backpack-index]");
  if (slot) slot.classList.add("drag-over");
  if (backpackItem) backpackItem.classList.add("drag-over");
}

function clearEquipmentDragTargets() {
  for (const item of profilePanel.querySelectorAll(".drag-over")) item.classList.remove("drag-over");
}

function cleanupEquipmentPointerDrag(pointerId) {
  if (equipmentPointerDrag.ghost) equipmentPointerDrag.ghost.remove();
  if (pointerId != null) profilePanel.releasePointerCapture?.(pointerId);
  equipmentPointerDrag.active = false;
  equipmentPointerDrag.started = false;
  equipmentPointerDrag.pointerId = null;
  equipmentPointerDrag.source = "";
  equipmentPointerDrag.ghost = null;
}

function getWeaponTierCost(level) {
  return 2 ** (Math.max(1, Math.min(6, Number(level) || 1)) - 1);
}

function getWeaponTierClass(level) {
  return `tier-${Math.max(1, Math.min(6, Number(level) || 1))}`;
}

function getWeaponTierColors(level) {
  const tier = Math.max(1, Math.min(6, Number(level) || 1));
  return {
    1: { fill: "rgba(105, 111, 124, 0.32)", stroke: "rgba(188, 195, 207, 0.92)" },
    2: { fill: "rgba(71, 171, 99, 0.34)", stroke: "rgba(102, 230, 137, 0.95)" },
    3: { fill: "rgba(59, 126, 218, 0.34)", stroke: "rgba(95, 170, 255, 0.95)" },
    4: { fill: "rgba(155, 91, 220, 0.36)", stroke: "rgba(205, 139, 255, 0.95)" },
    5: { fill: "rgba(234, 177, 45, 0.38)", stroke: "rgba(255, 222, 91, 0.98)" },
    6: { fill: "rgba(222, 62, 62, 0.38)", stroke: "rgba(255, 103, 103, 0.98)" },
  }[tier];
}

function loadHighestUnlocked() {if(wonderTrial)return 1;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw === null) return 1;
    if (!/^[1-9]\d*$/.test(raw)) throw new Error("Invalid campaign progress");
    const saved = Number(raw);
    if (!Number.isSafeInteger(saved) || saved > LEVELS.length + 1) throw new Error("Invalid campaign progress");
    return saved;
  } catch {
    profileStorageBlocked = true;
    return 1;
  }
}

function confirmHighestUnlock(target) {
  try {
    if (profileStorageBlocked) return { ok: false, previous: highestUnlocked };
    const read = () => {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw === null) return 1;
      if (!/^[1-9]\d*$/.test(raw)) throw new Error("Invalid campaign progress");
      const value = Number(raw);
      if (!Number.isSafeInteger(value) || value > LEVELS.length + 1) throw new Error("Invalid campaign progress");
      return value;
    };
    const previous = Math.max(highestUnlocked, read());
    const candidate = Math.max(previous, Math.min(LEVELS.length + 1, target));
    localStorage.setItem(SAVE_KEY, String(candidate));
    const confirmed = read();
    if (confirmed < candidate) throw new Error("Campaign progress unconfirmed");
    highestUnlocked = confirmed;
    return { ok: true, previous };
  } catch {
    return { ok: false, previous: highestUnlocked };
  }
}
function unlockSaveWarning() {
  const copy = {
    en:"Saving unavailable. Progress and rewards were not confirmed; replay this stage.",
    "zh-Hant":"無法儲存，進度與獎勵尚未確認；請重新遊玩此關。",
    "zh-Hans":"无法保存，进度和奖励尚未确认；请重新游玩此关。",
    ja:"保存できません。進行状況と報酬は未確認です。このステージを再プレイしてください。",
    ko:"저장할 수 없습니다. 진행 상황과 보상이 확인되지 않았습니다. 이 스테이지를 다시 플레이하세요.",
    es:"No se pudo guardar el progreso ni confirmar las recompensas. Repite esta fase.",
    "pt-BR":"Não foi possível salvar o progresso nem confirmar as recompensas. Jogue esta fase novamente.",
    fr:"Enregistrement impossible. Progression et récompenses non confirmées ; rejouez ce niveau.",
    de:"Speichern nicht möglich. Fortschritt und Belohnungen sind unbestätigt; spiele die Stufe erneut.",
    it:"Salvataggio non disponibile. Progressi e ricompense non confermati; ripeti il livello.",
    ru:"Не удалось сохранить прогресс и подтвердить награды. Пройдите уровень заново.",
    hi:"सहेजना संभव नहीं है। प्रगति और पुरस्कार की पुष्टि नहीं हुई; यह स्तर फिर खेलें।",
    ar:"تعذر الحفظ. لم يتأكد التقدم والمكافآت؛ أعد لعب هذه المرحلة."
  };
  return copy[locale()] || copy.en;
}

function loadProfile() {
  try {
    const raw = wonderTrial ? null : localStorage.getItem(PROFILE_KEY);
    const saved = raw === null ? {} : JSON.parse(raw);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) throw new Error("Invalid profile");
    const oldHeroLevel = Math.max(1, Number(saved.heroLevel) || 1);
    const oldWallLevel = Math.max(1, Number(saved.wallLevel) || 1);
    return {
      coins: Math.max(0, Number(saved.coins) || 0),
      heroCoinLevel: Math.max(1, Number(saved.heroCoinLevel) || oldHeroLevel),
      heroAttackLevel: Math.max(1, Number(saved.heroAttackLevel) || 1),
      heroCritLevel: Math.max(1, Number(saved.heroCritLevel) || 1),
      heroCritDamageLevel: Math.max(1, Number(saved.heroCritDamageLevel) || 1),
      heroSpeedLevel: Math.max(1, Number(saved.heroSpeedLevel) || 1),
      diamondPowerLevel: Math.max(1, Number(saved.diamondPowerLevel) || 1),
      weaponLevel: Math.max(1, Number(saved.weaponLevel) || 1),
      wallHpLevel: Math.max(1, Number(saved.wallHpLevel) || oldWallLevel),
      wallGuardLevel: Math.max(1, Number(saved.wallGuardLevel) || 1),
      wallRegenLevel: Math.max(1, Number(saved.wallRegenLevel) || 1),
      ...window.LionTalents.migrate(saved),
      bossDiamondRewards: normalizeNumberList(saved.bossDiamondRewards),
      weaponBag: normalizeWeaponBag(saved.weaponBag),
      equippedWeapons: normalizeEquippedWeapons(saved.equippedWeapons),
      backpackItems: normalizeBackpackItems(saved.backpackItems, saved.weaponBag, saved.equippedWeapons),
    };
  } catch {
    profileStorageBlocked = true;
    return createDefaultProfile();
  }
}

function saveProfile() {if(wonderTrial)return;
  if (profileStorageBlocked) return false;
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    profileStorageBlocked = true;
    if (loaded) showFloatingMessage(unlockSaveWarning());
    return false;
  }
}

function readWallet() {if(wonderTrial)return {diamonds:0};
  return window.WeightPlayWallet?.read?.() || { diamonds: 0 };
}

function saveWallet(wallet) {if(wonderTrial)return;
  window.WeightPlayWallet?.save?.(wallet);
}

function createDefaultProfile() {
  return {
    coins: 0,
    heroCoinLevel: 1,
    heroAttackLevel: 1,
    heroCritLevel: 1,
    heroCritDamageLevel: 1,
    heroSpeedLevel: 1,
    diamondPowerLevel: 1,
    weaponLevel: 1,
    wallHpLevel: 1,
    wallGuardLevel: 1,
    wallRegenLevel: 1,
    talentVersion: 2,
    specialization: null,
    talentPoints: 2,
    talents: Object.fromEntries(TALENTS.map((talent) => [talent.id, 0])),
    bossDiamondRewards: [],
    weaponBag: { eraser: 1 },
    backpackItems: [],
    equippedWeapons: [{ id: "eraser", level: 1 }, null, null, null, null, null, null, null],
  };
}

function normalizeTalents(value) {
  return Object.fromEntries(TALENTS.map((talent) => [
    talent.id,
    Math.max(0, Math.min(talent.max, Math.floor(Number(value?.[talent.id]) || 0))),
  ]));
}

function normalizeNumberList(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => Math.floor(Number(item))).filter((item) => Number.isFinite(item) && item > 0))].sort((a, b) => a - b);
}

function normalizeWeaponBag(bag) {
  return { eraser: Math.max(1, Number(bag?.eraser) || 1) };
}

function normalizeEquippedWeapons(equipped) {
  const slots = Array.isArray(equipped) ? equipped.slice(0, 8) : [{ id: "eraser", level: 1 }];
  while (slots.length < 8) slots.push("");
  return slots.map((slot) => {
    if (typeof slot === "string") return normalizeWeaponItem({ id: slot, level: 1 });
    if (slot?.id && getWeapon(slot.id)) return normalizeWeaponItem(slot);
    return null;
  });
}

function normalizeBackpackItems(items, oldBag, equipped) {
  if (Array.isArray(items)) {
    return items.map(normalizeWeaponItem).filter(Boolean);
  }
  const bag = normalizeWeaponBag(oldBag);
  const equippedItems = normalizeEquippedWeapons(equipped);
  const used = equippedItems.reduce((counts, item) => {
    if (!item) return counts;
    counts[item.id] = (counts[item.id] || 0) + getWeaponTierCost(item.level);
    return counts;
  }, {});
  const result = [];
  for (const [weaponId, count] of Object.entries(bag)) {
    const remaining = Math.max(0, count - (used[weaponId] || 0));
    for (let i = 0; i < remaining; i += 1) {
      result.push({ id: weaponId, level: 1 });
    }
  }
  return result;
}

function normalizeWeaponItem(item) {
  if (!item?.id || !getWeapon(item.id)) return null;
  return { id: item.id, level: Math.max(1, Math.min(6, Number(item.level) || 1)) };
}

function drawHpBar(x, y, width, height, percent, radius) {
  const value = clamp(percent, 0, 1);
  ctx.save();
  ctx.fillStyle = "rgba(18, 9, 11, 0.72)";
  roundRect(x, y, width, height, radius);
  ctx.fill();
  ctx.fillStyle = "#ff3030";
  roundRect(x + 3, y + 3, Math.max(0, (width - 6) * value), height - 6, Math.max(1, radius - 2));
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 2;
  roundRect(x, y, width, height, radius);
  ctx.stroke();
  ctx.restore();
}

function roundRect(x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function startDrag(event) {
  if (!state.running) return;
  const point = canvasPoint(event);
  event.preventDefault();
  drag.active = true;
  drag.pointerId = event.pointerId;
  canvas.setPointerCapture(event.pointerId);
  moveHeroTo(point.x);
}

function moveDrag(event) {
  if (!drag.active || event.pointerId !== drag.pointerId) return;
  event.preventDefault();
  moveHeroTo(canvasPoint(event).x);
}

function stopDrag(event) {
  if (event.pointerId !== drag.pointerId) return;
  const activePointerId = drag.pointerId;
  drag.active = false;
  drag.pointerId = null;
  try {
    if (canvas.hasPointerCapture(activePointerId)) {
      canvas.releasePointerCapture(activePointerId);
    }
  } catch {
    // The browser may release capture before delivering pointercancel.
  }
}

function moveHeroTo(x) {
  const previous=state.hero.x;
  if(actionGuide?.active&&Math.sign(x-previous)!==(actionGuide.stepId==='move-out'?lessonDirection:-lessonDirection))return;
  state.hero.x = clamp(x, state.hero.width / 2 + 14, W - state.hero.width / 2 - 14);
  canvas.dataset.heroX = String(state.hero.x);
  if(actionGuide?.active&&Math.abs(state.hero.x-lessonHeroX)>=18)actionGuide.accept(actionGuide.stepId,{accepted:true});
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function random(min, max) {
  return min + Math.random() * (max - min);
}

// Hook up global locale change listener
window.addEventListener("wonder:locale-change", () => {
  translateStaticUI();
  updateWonderMainProgress();
  if (window.WonderCrashFrame) renderMenuTabs();
  if (!overlay.classList.contains("hidden")) {
    if (state.awaitingUpgrade) {
      overlay.querySelector("h1").textContent = t("upgrade_panel_title");
      overlayText.textContent = t("upgrade_wave_complete", { wave: state.waveIndex + 1 });
      renderUpgradeChoices();
    } else if (state.gameOver) {
      const heading = profilePanel.querySelector("[data-wp-result-title]");
      if (heading) heading.textContent = t("defeat_title");
      overlay.querySelector("h1").textContent = t("defeat_title");
      overlayText.textContent = t("defeat_desc", { lvl: state.level.id, coins: state.coins });
      startBtn.textContent = t("btn_play_again");
    } else if (state.won) {
      const heading = profilePanel.querySelector("[data-wp-result-title]");
      if (heading) heading.textContent = t(state.level.id === highestUnlocked ? "victory_challenge_success" : "victory_stage_clear");
      overlay.querySelector("h1").textContent = state.level.id === highestUnlocked ? t("victory_challenge_success") : t("victory_stage_clear");
      // To prevent complex drops state replication, we can keep the text updated
      overlayText.textContent = t("victory_stage_clear") + ` ` + t("hud_stage") + ` ${state.level.id}`;
    } else if (!pausePanel.classList.contains("hidden")) {
      overlay.querySelector("h1").textContent = t(pauseReturnIntent ? "btn_leave" : "menu_settings");
      overlayText.textContent = t("settings_pause_question");
    } else {
      overlay.querySelector("h1").textContent = t("game_title");
      overlayText.textContent = getMenuTitle(activeMenuTab);
      renderMenuContent();
    }
  }
});

// Initialize translations
bindLocaleSelect(globalLocaleSelect);
bindLocaleSelect(pauseLocaleSelect);
bindLocaleSelect(wonderMainLocaleSelect);
translateStaticUI();

const actionHost=document.createElement('div');actionHost.className='native-teaching-host';document.body.append(actionHost);
actionGuide=window.WeightPlayTutorial.createActionGuide({gameId:'wonder-crash',revision:1,canPersist:()=>!wonderTrial,host:actionHost,steps:['move-out','move-back'].map((id,index)=>({id,title:()=>document.title.split('|')[0],instruction:()=>window.WPNativeTeachingCopy(window.WonderI18n?.actualLocale?.()||'en',(index===0?lessonDirection:-lessonDirection)<0?8:9),target:()=>canvas})),onStep:()=>{lessonHeroX=state.hero.x;movementKeys.clear();},onComplete:()=>{movementKeys.clear();__wpNotifyMeasurement();}});
function startActionLesson(replay=false){if(!state.running)return;lessonDirection=state.hero.x<W*.3?1:-1;actionGuide.start({replay});__wpNotifyMeasurement();}
const replayLesson=document.createElement('button');replayLesson.id='wonderReplayLesson';replayLesson.type='button';replayLesson.textContent=window.WPNativeTeachingCopy(window.WonderI18n?.actualLocale?.()||'en',13);resumeBtn.after(replayLesson);replayLesson.onclick=()=>{resumeBtn.click();startActionLesson(true);};
window.WeightPlayTutorial.createEmbedded({gameId:'wonder-crash',open:()=>{if(state.running)startActionLesson(true);else{startLevel(0);startActionLesson(true);}},isSeen:actionGuide.hasCompleted,canPersist:()=>false});
window.addEventListener('wonder:locale-change',()=>{replayLesson.textContent=window.WPNativeTeachingCopy(window.WonderI18n?.actualLocale?.()||'en',13);actionGuide.refresh();});
wonderMainStart.addEventListener("click", () => showMainMenu("battle"));
wonderStageBack.addEventListener("click", showWonderMain);

window.mountWonderCrashFrame({
  localeSelect: wonderMainLocaleSelect,
  labels: {
    hero: t("tab_character"),
    stages: t("tab_battle"),
    build: locale().startsWith("zh") ? "配置" : runtimeTranslate("Build"),
  },
  pauseLabel: t("menu_settings"),
  progressTitle: campaignText("title"),
  mainProgress: () => {
    const cleared = clamp(highestUnlocked - 1, 0, LEVELS.length);
    return {
      title: campaignText("title"),
      label: campaignText("cleared", { cleared, total: LEVELS.length }),
      cleared,
      total: LEVELS.length,
    };
  },
  selectedStage: () => clamp(highestUnlocked - 1, 0, LEVELS.length - 1),
  isStageActive: () => activeMenuTab === "battle",
  onStart: (index) => startLevel(index),
  stageConfig: {
    count: LEVELS.length,
    poster: "/assets/wonder-crash-cover-block-v1.webp?wp-media=a79eb8319654c086",
    background: "/assets/lobby-block-atmosphere.svg",
    stage(index) {
      const level = LEVELS[index];
      const summary = getLevelSummary(level);
      const activeLocale = locale();
      const title = activeLocale === "zh-Hant"
        ? level.titleZh
        : activeLocale === "es"
          ? level.titleEs
          : activeLocale === "ar"
            ? level.titleAr
            : activeLocale === "en"
              ? level.titleEn
              : level.titleByLocale?.[activeLocale] || runtimeTranslate(level.titleEn);
      const rule = activeLocale === "zh-Hant"
        ? level.ruleZh
        : activeLocale === "es"
          ? level.ruleEs
          : activeLocale === "ar"
            ? level.ruleAr
            : activeLocale === "en"
              ? level.ruleEn
              : level.ruleByLocale?.[activeLocale] || runtimeTranslate(level.ruleEn);
      const locked = level.id > highestUnlocked;
      const cleared = level.id < highestUnlocked;
      const waves = t("stage_waves", { count: summary.waves });
      const reward = t("stage_reward", { coins: summary.coins });
      return {
        id: level.id,
        kicker: `${t("hud_stage")} ${level.id}`,
        title: title || waves,
        subtitle: rule || waves,
        status: locked ? t("locked") : cleared ? t("victory_stage_clear") : t("btn_start"),
        summary: [waves, reward, summary.hasBoss ? t("stage_boss") : ""].filter(Boolean).join(" · "),
        details: [rule, `${waves} · ${reward}`, summary.hasBoss ? t("stage_boss") : ""],
        poster: "/assets/wonder-crash-cover-block-v1.webp?wp-media=a79eb8319654c086",
        locked,
        cleared,
      };
    },
  },
});

preload().then(async()=>{
  if(!wonderTrial)return;
  window.WeightPlayGameEntryLoader?.ready?.();
  trialAPI=(await import('/src/game-local-practice.mjs?wp-media=070e1f0cf7e3c9ed')).LocalPractice;
  await trialAPI.register({
    gameId:'wonder-crash',stageIds:LEVELS.map(level=>level.id),
    enable(enabled){
      trialActive=enabled;
      const badge=document.querySelector('[data-wp-local-practice]');
      if(badge)Object.assign(badge.style,{top:'0',padding:'0 4px',lineHeight:'11px'});
      if(!enabled)showWonderMain();
    },
    startStage:id=>startLevel(Number(id)-1)
  });
}).catch((error) => {
  if (loadingText) loadingText.textContent = t("load_fail");
  overlay.querySelector("h1").textContent = t("load_fail");
  overlayText.textContent = t("load_fail_desc");
  console.error(error);
});
