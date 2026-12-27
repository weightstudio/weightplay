(function () {
  const config = window.WONDER_SITE?.localization || {};
  const localeKey = "weightPlayLocale";
  const fallbackLocale = config.fallbackLocale || "en";
  const supportedLocales = config.phaseOneLocales || ["en", "zh-Hant", "zh-Hans", "ja", "ko", "es", "pt-BR", "fr", "de", "it", "ru", "hi", "ar"];
  const localeSegments = Object.freeze({ en: "en", "zh-Hant": "zh-tw", "zh-Hans": "zh-cn", ja: "ja", ko: "ko", es: "es", "pt-BR": "pt-br", fr: "fr", de: "de", it: "it", ru: "ru", hi: "hi", ar: "ar", ...(config.localeSegments || {}) });
  const localeLabels = Object.freeze({ en: "English", "zh-Hant": "繁體中文", "zh-Hans": "简体中文", ja: "日本語", ko: "한국어", es: "Español", "pt-BR": "Português", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский", hi: "हिन्दी", ar: "العربية" });
  const segmentLocales = Object.freeze(Object.fromEntries(Object.entries(localeSegments).map(([locale, segment]) => [segment, locale])));

  function localeFromPath(pathname = window.location?.pathname || "/") {
    const parts = String(pathname).split("/").filter(Boolean);
    const offset = parts[0] === "weightplay" ? 1 : 0;
    return segmentLocales[String(parts[offset] || "").toLowerCase()] || "";
  }

  function localizedPath(targetLocale, input = window.location?.pathname || "/") {
    const segment = Object.prototype.hasOwnProperty.call(localeSegments, targetLocale)
      ? localeSegments[targetLocale]
      : localeSegments[fallbackLocale] || "en";
    const sourceOrigin = /^https?:\/\//i.test(window.location?.origin || "") ? window.location.origin : "https://weightplay.com";
    const sourceUrl = new URL(String(input || "/"), sourceOrigin);
    const parts = sourceUrl.pathname.split("/").filter(Boolean);
    const projectPrefix = parts[0] === "weightplay" ? parts.shift() : "";
    if (segmentLocales[String(parts[0] || "").toLowerCase()]) parts.shift();
    const suffix = parts.length ? `/${parts.join("/")}${sourceUrl.pathname.endsWith("/") ? "/" : ""}` : "/";
    const prefix = `${projectPrefix ? `/${projectPrefix}` : ""}${segment ? `/${segment}` : ""}`;
    const previewValues = sourceUrl.searchParams.getAll("preview");
    const previewQuery = previewValues.length === 1 && previewValues[0] === "1" ? "?preview=1" : "";
    return `${prefix}${suffix}${previewQuery}`.replace(/\/{2,}/g, "/");
  }

  const dictionaries = {
    en: {
      "site.kicker": "Kids & Family Games",
      "site.featured": "Featured",
      "filter.all_ages": "All Ages",
      "filter.age_3": "3+",
      "filter.age_6": "6+",
      "filter.age_9": "9+",
      "kids.age.minimum": "Minimum suitable age: {age}",
      "filter.age_13": "13+",
      "filter.age_family": "Family",
      "filter.family": "Family",
      "filter.starter_games": "Starter",
      "filter.family_games": "Family",
      "filter.challenge_games": "13+ Challenge",
      "filter.all_topics": "All Topics",
      "filter.all_skills": "All Skills",
      "search.label": "Search games",
      "search.placeholder": "Search animal, puzzle, memory...",
      "library.all_games": "All Games",
      "library.recent": "Recent",
      "library.favorites": "Favorites",
      "card.skill_reason": "Practices {skill}",
      "section.hero_rank": "Top 5",
      "section.hero_games": "Popular Games",
      "badge.updated": "Updated",
      "recommend.title": "Recommended next",
      "recommend.start_here": "Start here",
      "recommend.based_on_activity": "Based on your play",
      "recommend.shared_skill": "More {skill} practice",
      "recommend.shared_age": "More games for {age}",
      "recommend.popular_reason": "Popular this week",
      "fresh_updates.title": "Fresh Updates",
      "fresh_updates.reason": "Recently improved",
      "mobile_picks.title": "Made for phones",
      "mobile_picks.reason": "Touch friendly",
      "mobile_picks.badge": "Phone pick",
      "mobile_picks.note": "Opens fast with simple touch controls.",
      "challenge_spotlight.title": "13+ Challenge Spotlight",
      "challenge_spotlight.reason": "Deeper games",
      "challenge_spotlight.badge": "13+",
      "challenge_spotlight.cta": "Play challenge",
      "upcoming.title": "Coming Soon",
      "upcoming.reason": "In production",
      "character_showcase.title": "WeightPlay Heroes",
      "character_showcase.reason": "Original IP",
      "character_showcase.cta": "Explore {skill}",
      "character_showcase.open": "Explore {skill} games with {name}",
      "character_showcase.toast": "Showing {skill} games with {name}.",
      "character.spark_paw_fox.name": "Spark Paw Fia",
      "character.spark_paw_fox.role": "Speed / dodge hero",
      "character.boom_mane_lion.name": "Boom Mane Leo",
      "character.boom_mane_lion.role": "Frontline leader",
      "character.moss_shell_turtle.name": "Moss Shell Taro",
      "character.moss_shell_turtle.role": "Defense planner",
      "character.moon_cap_owl.name": "Moon Cap Orla",
      "character.moon_cap_owl.role": "Strategy guide",
      "character.bubble_fin_otter.name": "Bubble Fin Nori",
      "character.bubble_fin_otter.role": "Ocean timing expert",
      "character.gear_horn_rhino.name": "Gear Horn Rux",
      "character.gear_horn_rhino.role": "Gear and upgrades",
      "character.drum_belly_panda.name": "Drum Belly Bao",
      "character.drum_belly_panda.role": "Rhythm focus coach",
      "character.rainbow_hop_rabbit.name": "Rainbow Hop Mimi",
      "character.rainbow_hop_rabbit.role": "Quick reaction guide",
      "skill_path.title": "Practice by skill",
      "skill_path.reason": "Skill paths",
      "skill_path.count": "{count} games",
      "skill_path.count_one": "1 game",
      "skill_path.cta": "View games",
      "stats.total_games": "Total Games",
      "stats.hero_games": "Hero Games",
      "stats.plays_7d_short": "7-Day Plays",
      "stats.plays_7d": "{count} plays in {days}d",
      "stats.collecting": "Collecting play stats",
      "stats.rank_label": "Popular #{rank}",
      "wallet.diamonds": "Diamonds",
      "profile.player": "Player",
      "profile.adventurer": "Adventurer",
      "daily.kicker": "WeightPlay Daily",
      "daily.title": "7-Day Login Gifts",
      "daily.desc": "Streak day {count}. Today is Day {day}: {diamonds} diamonds.",
      "daily.day": "Day {day}",
      "daily.done": "Done",
      "daily.next": "Next",
      "daily.claim": "Claim",
      "daily.claimed": "Claimed Today",
      "daily.toast": "Claimed {diamonds} diamonds. Streak day {count}!",
      "daily.toast_claimed": "Today's gift has already been claimed.",
      "trust.kicker": "Parent Friendly",
      "trust.title": "Built for short, safe skill practice",
      "trust.body": "WeightPlay games are free to start, do not require login, and use supportive progress messages instead of child-to-child comparisons.",
      "trust.report": "Report a safety, privacy, or content concern",
      "trust.no_login.title": "No login required",
      "trust.no_login.body": "Kids can play without creating an account.",
      "trust.local_progress.title": "Local progress",
      "trust.local_progress.body": "Scores and favorites stay on this device.",
      "trust.supportive.title": "Supportive reports",
      "trust.supportive.body": "Results focus on effort, skills, and personal improvement.",
      "trust.ad_separation.title": "Ads stay separate",
      "trust.ad_separation.body": "Normal display ads are kept away from game controls, rewards, and progress.",
      "status.all_games": "All games",
      "status.favorite_games": "{count} favorite games",
      "status.favorite_games_one": "1 favorite game",
      "status.no_favorites": "No favorite games yet.",
      "status.no_recent": "No recently played games yet.",
      "status.no_games": "No games match this filter yet.",
      "status.clear_filters": "Clear filters",
      "status.recent_games_one": "1 recently played game",
      "status.recent_games": "{count} recently played games",
      "status.games_found_one": "1 game found",
      "status.games_found_many": "{count} games found",
      "status.search_term": "Search: {query}",
      "availability.all": "All Status",
      "availability.playable": "Play Now",
      "availability.preview": "Coming Soon",
      "availability_hint.all": "Browse all",
      "availability_hint.playable": "Opens now",
      "availability_hint.preview": "Preview only",
      "snapshot.playable_title": "Ready to play",
      "snapshot.playable_note": "Tap a card and start now.",
      "snapshot.preview_title": "New previews",
      "snapshot.preview_note": "Coming Soon cards do not open public play yet.",
      "snapshot.mobile_title": "Phone picks",
      "snapshot.mobile_note": "Touch-first games for quick sessions.",
      "action.play": "Play",
      "action.continue": "Continue",
      "action.coming_soon": "Coming Soon",
      "action.add_favorite": "Add to favorites",
      "action.remove_favorite": "Remove from favorites",
      "action.add_favorite_title": "Add {title} to favorites",
      "action.remove_favorite_title": "Remove {title} from favorites",
      "action.continue_title": "Continue {title}",
      "toast.favorite_added": "Added {title} to favorites",
      "toast.favorite_removed": "Removed {title} from favorites",
      "toast.coming_soon": "{title} is coming soon. This preview is not public play yet.",
      "language.label": "Language",
      "topic.featured": "Featured",
      "topic.animal": "Animal Games",
      "topic.puzzle": "Puzzle",
      "topic.arcade": "Arcade",
      "topic.education": "Education",
      "category.Featured": "Featured",
      "category.Animal Games": "Animal Games",
      "category.Puzzle": "Puzzle",
      "category.Arcade": "Arcade",
      "category.Education": "Education",
      "category.Family": "Family",
      "skill.Reaction": "Reaction",
      "skill.Focus": "Focus",
      "skill.Hand-Eye Coordination": "Hand-Eye Coordination",
      "skill.Color Recognition": "Color Recognition",
      "skill.Logic": "Logic",
      "skill.Problem Solving": "Problem Solving",
      "skill.Memory": "Memory",
      "skill.Animal Knowledge": "Animal Knowledge",
      "skill.Math": "Math",
      "skill.Reading": "Reading",
      "footer.about": "About",
      "footer.privacy": "Privacy",
      "footer.contact": "Contact",
      "footer.terms": "Terms",
      "footer.advertising": "Advertising",
      "footer.copyright": "Copyright 2026 WeightStudio. All rights reserved.",
    },
    "zh-Hant": {},
  };

  dictionaries.es = window.WeightPlayI18nLocales?.es || {
    "language.label": "Idioma",
    "game.start": "Comenzar juego",
  };
  dictionaries.ja = window.WeightPlayI18nLocales?.ja || {};

  dictionaries["zh-Hant"] = {
    "site.kicker": "兒童與親子遊戲",
    "site.featured": "精選",
    "filter.all_ages": "全部年齡",
    "filter.family": "親子",
    "filter.starter_games": "入門",
    "filter.family_games": "親子",
    "filter.challenge_games": "13+挑戰",
    "filter.all_topics": "全部主題",
    "filter.all_skills": "全部能力",
    "search.label": "搜尋遊戲",
    "search.placeholder": "搜尋動物、益智、記憶...",
    "library.all_games": "全部遊戲",
    "library.recent": "最近遊玩",
    "library.favorites": "我的最愛",
    "section.hero_rank": "前五名",
    "section.hero_games": "熱門遊戲",
    "stats.total_games": "總遊戲數",
    "stats.hero_games": "主打遊戲",
    "stats.plays_7d_short": "7 日遊玩",
    "stats.plays_7d": "{days} 日內 {count} 次遊玩",
    "stats.collecting": "統計資料收集中",
    "stats.rank_label": "熱門 #{rank}",
    "wallet.diamonds": "鑽石",
    "profile.player": "玩家",
    "profile.adventurer": "冒險者",
    "daily.kicker": "WeightPlay 每日",
    "daily.title": "七日登入禮物",
    "daily.desc": "連續第 {count} 天。今天是第 {day} 天：{diamonds} 顆鑽石。",
    "daily.day": "第 {day} 天",
    "daily.done": "已完成",
    "daily.next": "下一天",
    "daily.claim": "領取",
    "daily.claimed": "今日已領",
    "daily.toast": "已領取 {diamonds} 顆鑽石。連續第 {count} 天！",
    "daily.toast_claimed": "今天的禮物已經領取過了。",
    "status.all_games": "全部遊戲",
    "status.favorite_games": "{count} 款最愛遊戲",
    "status.favorite_games_one": "1 款最愛遊戲",
    "status.no_favorites": "還沒有加入最愛的遊戲。",
    "status.no_recent": "還沒有最近遊玩的遊戲。",
    "status.no_games": "目前沒有符合條件的遊戲。",
    "status.recent_games_one": "1 款最近遊戲",
    "status.recent_games": "{count} 款最近遊戲",
    "status.games_found_one": "找到 1 款遊戲",
    "status.games_found_many": "找到 {count} 款遊戲",
    "action.play": "開始玩",
    "action.coming_soon": "敬請期待",
    "action.add_favorite": "加入最愛",
    "action.remove_favorite": "移除最愛",
    "action.add_favorite_title": "將 {title} 加入最愛",
    "action.remove_favorite_title": "將 {title} 從最愛移除",
    "toast.favorite_added": "已加入最愛：{title}",
    "toast.favorite_removed": "已移除最愛：{title}",
    "toast.coming_soon": "{title} 敬請期待",
    "language.label": "語言",
    "topic.featured": "精選",
    "topic.animal": "動物遊戲",
    "topic.puzzle": "益智",
    "topic.arcade": "街機",
    "topic.education": "教育",
    "category.Featured": "精選",
    "category.Animal Games": "動物遊戲",
    "category.Puzzle": "益智",
    "category.Arcade": "街機",
    "category.Education": "教育",
    "category.Family": "親子",
    "skill.Reaction": "反應",
    "skill.Focus": "專注",
    "skill.Hand-Eye Coordination": "手眼協調",
    "skill.Color Recognition": "顏色辨識",
    "skill.Logic": "邏輯",
    "skill.Problem Solving": "問題解決",
    "skill.Memory": "記憶",
    "skill.Animal Knowledge": "動物知識",
    "skill.Math": "數學",
    "skill.Reading": "閱讀",
    "footer.about": "關於我們",
    "footer.privacy": "隱私權",
    "footer.contact": "聯絡我們",
    "footer.terms": "使用條款",
    "footer.advertising": "廣告原則",
    "footer.copyright": "Copyright 2026 WeightStudio. All rights reserved.",
  };

  Object.assign(dictionaries["zh-Hant"], {
    "trust.kicker": "家長友善",
    "trust.title": "適合短時間、安全的能力練習",
    "trust.body": "WeightPlay 遊戲可以免費開始，不需要登入，並使用鼓勵式進步訊息，不把孩子拿來互相比較。",
    "trust.report": "回報安全、隱私或內容問題",
    "trust.no_login.title": "不用登入",
    "trust.no_login.body": "孩子可以不用建立帳號就開始玩。",
    "trust.local_progress.title": "本機進度",
    "trust.local_progress.body": "分數與收藏會保存在這台裝置上。",
    "trust.supportive.title": "鼓勵式報告",
    "trust.supportive.body": "結果重點放在努力、能力練習與自己的進步。",
    "trust.ad_separation.title": "廣告與遊戲分開",
    "trust.ad_separation.body": "一般顯示廣告會與遊戲控制、獎勵和進度分開。",
    "recommend.title": "推薦下一款",
    "recommend.start_here": "從這裡開始",
    "recommend.based_on_activity": "依你的遊玩推薦",
    "recommend.shared_skill": "更多「{skill}」練習",
    "recommend.shared_age": "更多 {age} 遊戲",
    "recommend.popular_reason": "本週熱門",
    "skill_path.title": "依能力練習",
    "skill_path.reason": "能力路線",
    "skill_path.count": "{count} 款遊戲",
    "skill_path.count_one": "1 款遊戲",
    "skill_path.cta": "查看遊戲",
  });

  const lobbyAriaCopy = {
    en: ["Game filters", "Game library tabs", "Topic filters", "Game availability filters", "Player status", "Game list"],
    "zh-Hant": ["遊戲篩選", "遊戲庫分頁", "主題篩選", "遊戲狀態篩選", "玩家狀態", "遊戲清單"],
    "zh-Hans": ["游戏筛选", "游戏库标签页", "主题筛选", "游戏状态筛选", "玩家状态", "游戏列表"],
    ja: ["ゲームフィルター", "ゲームライブラリのタブ", "トピックフィルター", "ゲーム提供状況フィルター", "プレイヤー状況", "ゲーム一覧"],
    ko: ["게임 필터", "게임 라이브러리 탭", "주제 필터", "게임 이용 가능 여부 필터", "플레이어 상태", "게임 목록"],
    es: ["Filtros de juegos", "Pestañas de la biblioteca de juegos", "Filtros de temas", "Filtros de disponibilidad de juegos", "Estado del jugador", "Lista de juegos"],
    "pt-BR": ["Filtros de jogos", "Abas da biblioteca de jogos", "Filtros de temas", "Filtros de disponibilidade de jogos", "Status do jogador", "Lista de jogos"],
    fr: ["Filtres de jeux", "Onglets de la bibliothèque de jeux", "Filtres de thèmes", "Filtres de disponibilité des jeux", "Statut du joueur", "Liste des jeux"],
    de: ["Spielfilter", "Registerkarten der Spielebibliothek", "Themenfilter", "Verfügbarkeitsfilter für Spiele", "Spielerstatus", "Spieleliste"],
    it: ["Filtri dei giochi", "Schede della raccolta giochi", "Filtri degli argomenti", "Filtri di disponibilità dei giochi", "Stato del giocatore", "Elenco dei giochi"],
    ru: ["Фильтры игр", "Вкладки библиотеки игр", "Фильтры тем", "Фильтры доступности игр", "Статус игрока", "Список игр"],
    hi: ["गेम फ़िल्टर", "गेम लाइब्रेरी टैब", "विषय फ़िल्टर", "गेम उपलब्धता फ़िल्टर", "खिलाड़ी की स्थिति", "गेम सूची"],
    ar: ["مرشحات الألعاب", "علامات تبويب مكتبة الألعاب", "مرشحات المواضيع", "مرشحات توفر الألعاب", "حالة اللاعب", "قائمة الألعاب"],
  };
  const availabilityAriaCopy = {
    en: ["All Status", "Play Now", "Coming Soon", "Browse all games", "Games available now", "Upcoming games"],
    "zh-Hant": ["全部狀態", "立即遊玩", "即將推出", "顯示所有遊戲", "目前可遊玩的遊戲", "即將推出的遊戲"],
    "zh-Hans": ["全部状态", "立即游玩", "即将推出", "显示所有游戏", "当前可玩的游戏", "即将推出的游戏"],
    ja: ["すべての状態", "今すぐプレイ", "近日公開", "すべてのゲームを表示", "今すぐ遊べるゲーム", "公開予定のゲーム"],
    ko: ["모든 상태", "지금 플레이", "출시 예정", "모든 게임 표시", "지금 플레이할 수 있는 게임", "출시 예정 게임"],
    es: ["Todos los estados", "Jugar ahora", "Próximamente", "Mostrar todos los juegos", "Juegos disponibles ahora", "Próximos juegos"],
    "pt-BR": ["Todos os status", "Jogar agora", "Em breve", "Mostrar todos os jogos", "Jogos disponíveis agora", "Próximos jogos"],
    fr: ["Tous les statuts", "Jouer maintenant", "Bientôt disponible", "Afficher tous les jeux", "Jeux disponibles maintenant", "Jeux à venir"],
    de: ["Alle Status", "Jetzt spielen", "Demnächst", "Alle Spiele anzeigen", "Jetzt verfügbare Spiele", "Kommende Spiele"],
    it: ["Tutti gli stati", "Gioca ora", "Prossimamente", "Mostra tutti i giochi", "Giochi disponibili ora", "Giochi in arrivo"],
    ru: ["Все статусы", "Играть сейчас", "Скоро", "Показать все игры", "Игры, доступные сейчас", "Предстоящие игры"],
    hi: ["सभी स्थितियाँ", "अभी खेलें", "जल्द आ रहा है", "सभी गेम दिखाएँ", "अभी उपलब्ध गेम", "आने वाले गेम"],
    ar: ["كل الحالات", "العب الآن", "قريبًا", "عرض جميع الألعاب", "الألعاب المتاحة الآن", "الألعاب القادمة"],
  };
  Object.entries(lobbyAriaCopy).forEach(([locale, copy]) => {
    const [gameFilters, libraryTabs, topicFilters, availabilityFilters, playerStatus, gameList] = copy;
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "aria.game_filters": gameFilters,
      "aria.library_tabs": libraryTabs,
      "aria.topic_filters": topicFilters,
      "aria.availability_filters": availabilityFilters,
      "aria.player_status": playerStatus,
      "aria.game_list": gameList,
    };
  });
  Object.assign(dictionaries.ar, {
    "filter.all_topics": "جميع المواضيع",
    "library.all_games": "جميع الألعاب",
    "library.recent": "لُعبت مؤخرًا",
    "library.favorites": "المفضلة",
    "topic.featured": "مميزة",
    "topic.animal": "ألعاب الحيوانات",
    "topic.puzzle": "ألغاز",
    "topic.strategy": "استراتيجية",
    "topic.arcade": "أركيد",
    "category.Featured": "مميزة",
    "category.Animal Games": "ألعاب الحيوانات",
    "category.Puzzle": "ألغاز",
    "category.Strategy": "استراتيجية",
    "category.Arcade": "أركيد",
    "status.all_games": "جميع الألعاب",
    "status.games_found_one": "تم العثور على لعبة واحدة",
    "status.games_found_many": "تم العثور على {count} لعبة",
    "status.no_games": "لا توجد ألعاب تطابق عوامل التصفية الحالية.",
    "status.clear_filters": "مسح عوامل التصفية",
    "status.search_term": "البحث: {query}",
    "availability.all": "كل الحالات",
    "availability.playable": "العب الآن",
    "availability.preview": "قريبًا",
    "availability_hint.all": "عرض جميع الألعاب",
    "availability_hint.playable": "الألعاب المتاحة الآن",
    "availability_hint.preview": "الألعاب القادمة",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "action.continue": "繼續玩",
    "action.continue_title": "繼續玩 {title}",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "badge.updated": "\u5df2\u66f4\u65b0",
    "card.skill_reason": "\u7df4\u7fd2\uff1a{skill}",
    "fresh_updates.title": "\u6700\u65b0\u512a\u5316",
    "fresh_updates.reason": "\u6700\u8fd1\u6539\u597d\u7684\u904a\u6232",
    "challenge_spotlight.title": "13+挑戰精選",
    "challenge_spotlight.reason": "更深入的遊戲",
    "challenge_spotlight.badge": "13+",
    "challenge_spotlight.cta": "開始挑戰",
    "upcoming.title": "\u65b0\u904a\u6232\u9810\u544a",
    "upcoming.reason": "\u88fd\u4f5c\u4e2d",
    "status.clear_filters": "\u6e05\u9664\u7be9\u9078",
    "status.search_term": "\u641c\u5c0b\uff1a{query}",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "site.kicker": "兒童與家庭遊戲",
    "site.featured": "精選",
    "filter.all_ages": "所有年齡",
    "filter.family": "家庭",
    "filter.starter_games": "入門",
    "filter.family_games": "親子",
    "filter.challenge_games": "13+挑戰",
    "filter.all_topics": "所有主題",
    "filter.all_skills": "所有能力",
    "search.label": "搜尋遊戲",
    "search.placeholder": "搜尋動物、益智、記憶...",
    "library.all_games": "所有遊戲",
    "library.recent": "最近遊玩",
    "library.favorites": "我的最愛",
    "card.skill_reason": "練習：{skill}",
    "section.hero_rank": "前 5 名",
    "section.hero_games": "熱門遊戲",
    "badge.updated": "已更新",
    "recommend.title": "下一款推薦",
    "recommend.start_here": "從這裡開始",
    "recommend.based_on_activity": "根據你的遊玩",
    "recommend.shared_skill": "更多{skill}練習",
    "recommend.shared_age": "更多 {age} 遊戲",
    "recommend.popular_reason": "本週熱門",
    "fresh_updates.title": "最新優化",
    "fresh_updates.reason": "最近改好的遊戲",
    "challenge_spotlight.title": "13+挑戰精選",
    "challenge_spotlight.reason": "更深入的遊戲",
    "challenge_spotlight.badge": "13+",
    "challenge_spotlight.cta": "開始挑戰",
    "skill_path.title": "依能力練習",
    "skill_path.reason": "能力路線",
    "skill_path.count": "{count} 款遊戲",
    "skill_path.count_one": "1 款遊戲",
    "skill_path.cta": "查看遊戲",
    "stats.total_games": "總遊戲數",
    "stats.hero_games": "主打遊戲",
    "stats.plays_7d_short": "7 日遊玩",
    "stats.plays_7d": "{days} 日內 {count} 次遊玩",
    "stats.collecting": "正在收集遊玩數據",
    "stats.rank_label": "熱門 #{rank}",
    "wallet.diamonds": "鑽石",
    "daily.kicker": "WeightPlay 每日",
    "daily.title": "7 日登入禮",
    "daily.desc": "連續第 {count} 天。今天是第 {day} 天：{diamonds} 顆鑽石。",
    "daily.day": "第 {day} 天",
    "daily.done": "完成",
    "daily.next": "下一個",
    "daily.claim": "領取",
    "daily.claimed": "今日已領",
    "daily.toast": "已領取 {diamonds} 顆鑽石。連續第 {count} 天！",
    "daily.toast_claimed": "今天的禮物已經領過了。",
    "trust.kicker": "家長友善",
    "trust.title": "為短時間、安全的能力練習而設計",
    "trust.body": "WeightPlay 遊戲可免費開始，不需要登入，並使用鼓勵式進度訊息，而不是孩子之間的比較。",
    "trust.report": "回報安全、隱私或內容問題",
    "trust.no_login.title": "不需要登入",
    "trust.no_login.body": "孩子不必建立帳號就能開始遊玩。",
    "trust.local_progress.title": "本機進度",
    "trust.local_progress.body": "分數與最愛會保留在這台裝置上。",
    "trust.supportive.title": "鼓勵式報告",
    "trust.supportive.body": "結果重點放在努力、能力與個人進步。",
    "trust.ad_separation.title": "廣告保持分離",
    "trust.ad_separation.body": "一般顯示廣告會遠離遊戲控制、獎勵與進度。",
    "status.all_games": "所有遊戲",
    "status.favorite_games": "{count} 款最愛遊戲",
    "status.favorite_games_one": "1 款最愛遊戲",
    "status.no_favorites": "還沒有加入最愛的遊戲。",
    "status.no_recent": "還沒有最近遊玩的遊戲。",
    "status.no_games": "目前沒有符合這個篩選的遊戲。",
    "status.clear_filters": "清除篩選",
    "status.recent_games_one": "1 款最近遊玩",
    "status.recent_games": "{count} 款最近遊玩",
    "status.games_found_one": "找到 1 款遊戲",
    "status.games_found_many": "找到 {count} 款遊戲",
    "status.search_term": "搜尋：{query}",
    "action.play": "開始玩",
    "action.continue": "繼續玩",
    "action.coming_soon": "敬請期待",
    "action.add_favorite": "加入最愛",
    "action.remove_favorite": "移除最愛",
    "action.add_favorite_title": "將 {title} 加入最愛",
    "action.remove_favorite_title": "將 {title} 移除最愛",
    "action.continue_title": "繼續玩 {title}",
    "toast.favorite_added": "已加入最愛：{title}",
    "toast.favorite_removed": "已移除最愛：{title}",
    "toast.coming_soon": "{title} 敬請期待",
    "language.label": "語言",
    "topic.featured": "精選",
    "topic.animal": "動物遊戲",
    "topic.puzzle": "益智",
    "topic.arcade": "街機",
    "topic.education": "教育",
    "category.Featured": "精選",
    "category.Animal Games": "動物遊戲",
    "category.Puzzle": "益智",
    "category.Arcade": "街機",
    "category.Education": "教育",
    "category.Family": "家庭",
    "skill.Reaction": "反應",
    "skill.Focus": "專注",
    "skill.Hand-Eye Coordination": "手眼協調",
    "skill.Color Recognition": "顏色辨識",
    "skill.Logic": "邏輯",
    "skill.Problem Solving": "問題解決",
    "skill.Memory": "記憶",
    "skill.Animal Knowledge": "動物知識",
    "skill.Math": "數學",
    "skill.Reading": "閱讀",
    "footer.about": "關於",
    "footer.privacy": "隱私",
    "footer.contact": "聯絡",
    "footer.terms": "條款",
    "footer.advertising": "廣告原則",
    "footer.copyright": "Copyright 2026 WeightStudio. All rights reserved.",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "character_showcase.title": "WeightPlay 英雄角色",
    "character_showcase.reason": "原創 IP",
    "character.spark_paw_fox.name": "閃爪菲亞",
    "character.spark_paw_fox.role": "速度 / 閃避英雄",
    "character.boom_mane_lion.name": "爆鬃雷歐",
    "character.boom_mane_lion.role": "前線隊長",
    "character.moss_shell_turtle.name": "苔甲太郎",
    "character.moss_shell_turtle.role": "防禦規劃",
    "character.moon_cap_owl.name": "月帽歐拉",
    "character.moon_cap_owl.role": "策略引導",
    "character.bubble_fin_otter.name": "泡鰭諾里",
    "character.bubble_fin_otter.role": "海洋節奏專家",
    "character.gear_horn_rhino.name": "齒角魯克斯",
    "character.gear_horn_rhino.role": "裝備與升級",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "site.kicker": "兒童與家庭遊戲",
    "site.featured": "精選",
    "filter.all_ages": "所有年齡",
    "filter.family": "家庭",
    "filter.starter_games": "入門",
    "filter.family_games": "家庭",
    "filter.challenge_games": "13+ 挑戰",
    "filter.all_topics": "所有主題",
    "filter.all_skills": "所有技能",
    "search.label": "搜尋遊戲",
    "search.placeholder": "搜尋動物、益智、記憶...",
    "library.all_games": "全部遊戲",
    "library.recent": "最近玩過",
    "library.favorites": "我的最愛",
    "card.skill_reason": "練習：{skill}",
    "section.hero_rank": "前 5 名",
    "section.hero_games": "熱門遊戲",
    "badge.updated": "已更新",
    "recommend.title": "下一款推薦",
    "recommend.start_here": "從這裡開始",
    "recommend.based_on_activity": "根據你的遊玩",
    "recommend.shared_skill": "更多 {skill} 練習",
    "recommend.shared_age": "更多 {age} 遊戲",
    "recommend.popular_reason": "本週熱門",
    "fresh_updates.title": "最新優化",
    "fresh_updates.reason": "最近改善",
    "challenge_spotlight.title": "13+ 挑戰精選",
    "challenge_spotlight.reason": "更深入的遊戲",
    "challenge_spotlight.badge": "13+",
    "challenge_spotlight.cta": "開始挑戰",
    "upcoming.title": "新遊戲預告",
    "upcoming.reason": "製作中",
    "skill_path.title": "依技能練習",
    "skill_path.reason": "技能路線",
    "skill_path.count": "{count} 款遊戲",
    "skill_path.count_one": "1 款遊戲",
    "skill_path.cta": "查看遊戲",
    "stats.total_games": "遊戲總數",
    "stats.hero_games": "主打遊戲",
    "stats.plays_7d_short": "7 日遊玩",
    "stats.plays_7d": "{days} 天內 {count} 次遊玩",
    "stats.collecting": "正在收集遊玩資料",
    "stats.rank_label": "熱門 #{rank}",
    "wallet.diamonds": "鑽石",
    "daily.kicker": "WeightPlay 每日",
    "daily.title": "7 日登入禮",
    "daily.desc": "連續第 {count} 天。今天是第 {day} 天：{diamonds} 顆鑽石。",
    "daily.day": "第 {day} 天",
    "daily.done": "完成",
    "daily.next": "下一天",
    "daily.claim": "領取",
    "daily.claimed": "今日已領",
    "daily.toast": "已領取 {diamonds} 顆鑽石。連續第 {count} 天！",
    "daily.toast_claimed": "今天的禮物已經領取過了。",
    "trust.kicker": "家長友善",
    "trust.title": "為短時間、安全的技能練習而設計",
    "trust.body": "WeightPlay 遊戲可以免費開始，不需要登入，並使用支持性的進步訊息，而不是孩子之間的比較。",
    "trust.report": "回報安全、隱私或內容問題",
    "trust.no_login.title": "不需要登入",
    "trust.no_login.body": "孩子可以不用建立帳號就開始遊玩。",
    "trust.local_progress.title": "本機進度",
    "trust.local_progress.body": "分數與我的最愛會保存在這台裝置上。",
    "trust.supportive.title": "支持性報告",
    "trust.supportive.body": "結果重視努力、技能與個人進步。",
    "trust.ad_separation.title": "廣告保持分離",
    "trust.ad_separation.body": "一般顯示廣告會遠離遊戲控制、獎勵與進度。",
    "status.all_games": "全部遊戲",
    "status.favorite_games": "{count} 款最愛遊戲",
    "status.favorite_games_one": "1 款最愛遊戲",
    "status.no_favorites": "還沒有加入最愛的遊戲。",
    "status.no_recent": "還沒有最近玩過的遊戲。",
    "status.no_games": "目前沒有符合這個篩選的遊戲。",
    "status.clear_filters": "清除篩選",
    "status.recent_games_one": "1 款最近玩過的遊戲",
    "status.recent_games": "{count} 款最近玩過的遊戲",
    "status.games_found_one": "找到 1 款遊戲",
    "status.games_found_many": "找到 {count} 款遊戲",
    "status.search_term": "搜尋：{query}",
    "action.play": "開始玩",
    "action.continue": "繼續",
    "action.coming_soon": "敬請期待",
    "action.add_favorite": "加入最愛",
    "action.remove_favorite": "移除最愛",
    "action.add_favorite_title": "將 {title} 加入最愛",
    "action.remove_favorite_title": "將 {title} 移出最愛",
    "action.continue_title": "繼續 {title}",
    "toast.favorite_added": "已將 {title} 加入最愛",
    "toast.favorite_removed": "已將 {title} 移出最愛",
    "toast.coming_soon": "{title} 敬請期待",
    "language.label": "語言",
    "topic.featured": "精選",
    "topic.animal": "動物遊戲",
    "topic.puzzle": "益智",
    "topic.arcade": "街機",
    "topic.education": "教育",
    "category.Featured": "精選",
    "category.Animal Games": "動物遊戲",
    "category.Puzzle": "益智",
    "category.Arcade": "街機",
    "category.Education": "教育",
    "category.Family": "家庭",
    "skill.Reaction": "反應",
    "skill.Focus": "專注",
    "skill.Hand-Eye Coordination": "手眼協調",
    "skill.Color Recognition": "顏色辨識",
    "skill.Logic": "邏輯",
    "skill.Problem Solving": "問題解決",
    "skill.Memory": "記憶",
    "skill.Animal Knowledge": "動物知識",
    "skill.Math": "數學",
    "skill.Reading": "閱讀",
    "footer.about": "關於",
    "footer.privacy": "隱私",
    "footer.contact": "聯絡",
    "footer.terms": "條款",
    "footer.advertising": "廣告",
    "footer.copyright": "Copyright 2026 WeightStudio. All rights reserved.",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "character_showcase.title": "WeightPlay 英雄角色",
    "character_showcase.reason": "原創 IP",
    "character.spark_paw_fox.name": "閃爪菲亞",
    "character.spark_paw_fox.role": "速度 / 閃避英雄",
    "character.boom_mane_lion.name": "爆鬃雷歐",
    "character.boom_mane_lion.role": "前線隊長",
    "character.moss_shell_turtle.name": "苔甲太郎",
    "character.moss_shell_turtle.role": "防禦規劃",
    "character.moon_cap_owl.name": "月帽歐拉",
    "character.moon_cap_owl.role": "策略引導",
    "character.bubble_fin_otter.name": "泡鰭諾里",
    "character.bubble_fin_otter.role": "海洋節奏專家",
    "character.gear_horn_rhino.name": "齒角魯克斯",
    "character.gear_horn_rhino.role": "裝備與升級",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "character_showcase.title": "\u0057\u0065\u0069\u0067\u0068\u0074\u0050\u006c\u0061\u0079 \u82f1\u96c4\u89d2\u8272",
    "character_showcase.reason": "\u539f\u5275 IP",
    "character_showcase.cta": "\u63a2\u7d22{skill}",
    "character_showcase.open": "\u8ddf{name}\u4e00\u8d77\u63a2\u7d22{skill}\u904a\u6232",
    "character_showcase.toast": "\u5df2\u986f\u793a{name}\u63a8\u85a6\u7684{skill}\u904a\u6232\u3002",
    "mobile_picks.title": "\u624b\u6a5f\u597d\u73a9\u7cbe\u9078",
    "mobile_picks.reason": "\u89f8\u63a7\u53cb\u5584",
    "mobile_picks.badge": "\u624b\u6a5f\u63a8\u85a6",
    "mobile_picks.note": "\u9069\u5408\u7528\u624b\u6a5f\u5feb\u901f\u958b\u59cb\uff0c\u64cd\u4f5c\u7c21\u55ae\u6e05\u695a\u3002",
    "character.spark_paw_fox.name": "\u9583\u722a\u83f2\u4e9e",
    "character.spark_paw_fox.role": "\u901f\u5ea6 / \u9583\u907f\u82f1\u96c4",
    "character.boom_mane_lion.name": "\u7206\u9b03\u96f7\u6b50",
    "character.boom_mane_lion.role": "\u524d\u7dda\u968a\u9577",
    "character.moss_shell_turtle.name": "\u82d4\u7532\u592a\u90ce",
    "character.moss_shell_turtle.role": "\u9632\u79a6\u898f\u5283",
    "character.moon_cap_owl.name": "\u6708\u5e3d\u6b50\u62c9",
    "character.moon_cap_owl.role": "\u7b56\u7565\u5f15\u5c0e",
    "character.bubble_fin_otter.name": "\u6ce1\u9c2d\u8afe\u91cc",
    "character.bubble_fin_otter.role": "\u6d77\u6d0b\u7bc0\u594f\u5c08\u5bb6",
    "character.gear_horn_rhino.name": "\u9f52\u89d2\u9b6f\u514b\u65af",
    "character.gear_horn_rhino.role": "\u88dd\u5099\u8207\u5347\u7d1a",
    "character.drum_belly_panda.name": "\u9f13\u809a\u5305\u5305",
    "character.drum_belly_panda.role": "\u7bc0\u594f\u5c08\u6ce8\u6559\u7df4",
    "character.rainbow_hop_rabbit.name": "\u5f69\u8df3\u54aa\u54aa",
    "character.rainbow_hop_rabbit.role": "\u5feb\u901f\u53cd\u61c9\u5f15\u5c0e",
    "availability.all": "\u5168\u90e8\u72c0\u614b",
    "availability.playable": "\u73fe\u5728\u53ef\u73a9",
    "availability.preview": "\u65b0\u904a\u6232\u9810\u544a",
    "availability_hint.all": "\u5168\u90e8\u700f\u89bd",
    "availability_hint.playable": "\u7acb\u5373\u9032\u5165",
    "availability_hint.preview": "\u50c5\u4f9b\u9810\u544a",
    "snapshot.playable_title": "\u53ef\u7acb\u523b\u73a9",
    "snapshot.playable_note": "\u9ede\u64ca\u5361\u7247\u5c31\u80fd\u9032\u5165\u904a\u6232\u3002",
    "snapshot.preview_title": "\u65b0\u904a\u6232\u9810\u544a",
    "snapshot.preview_note": "\u656c\u8acb\u671f\u5f85\u5361\u7247\u9084\u4e0d\u6703\u516c\u958b\u904a\u73a9\u3002",
    "snapshot.mobile_title": "\u624b\u6a5f\u63a8\u85a6",
    "snapshot.mobile_note": "\u9069\u5408\u89f8\u63a7\u8207\u77ed\u56de\u5408\u904a\u73a9\u3002",
    "toast.coming_soon": "{title} \u656c\u8acb\u671f\u5f85\uff0c\u76ee\u524d\u9084\u6c92\u6709\u958b\u653e\u516c\u958b\u904a\u73a9\u3002",
  });

  const lifetimeStatsCopy = {
    en: {
      "stats.plays_total": "{count} total plays",
      "stats.lobby_visits_total_short": "Lobby Visits",
    },
    "zh-Hant": {
      "stats.plays_total": "\u7d2f\u8a08\u904a\u73a9 {count} \u6b21",
      "stats.lobby_visits_total_short": "\u7d2f\u8a08\u9032\u5165\u5927\u5ef3",
    },
    "zh-Hans": {
      "stats.plays_total": "\u7d2f\u8ba1\u6e38\u73a9 {count} \u6b21",
      "stats.lobby_visits_total_short": "\u7d2f\u8ba1\u8fdb\u5165\u5927\u5385",
    },
    ja: {
      "stats.plays_total": "\u7d2f\u8a08 {count} \u56de\u30d7\u30ec\u30a4",
      "stats.lobby_visits_total_short": "\u30ed\u30d3\u30fc\u8a2a\u554f\u6570",
    },
    ko: {
      "stats.plays_total": "\ub204\uc801 \ud50c\ub808\uc774 {count}\ud68c",
      "stats.lobby_visits_total_short": "\ub204\uc801 \ub85c\ube44 \ubc29\ubb38",
    },
    es: {
      "stats.plays_total": "{count} partidas totales",
      "stats.lobby_visits_total_short": "Visitas al lobby",
    },
    "pt-BR": {
      "stats.plays_total": "{count} partidas no total",
      "stats.lobby_visits_total_short": "Visitas ao lobby",
    },
    fr: {
      "stats.plays_total": "{count} parties au total",
      "stats.lobby_visits_total_short": "Visites du lobby",
    },
    de: {
      "stats.plays_total": "{count} Spiele insgesamt",
      "stats.lobby_visits_total_short": "Lobby-Besuche",
    },
    it: {
      "stats.plays_total": "{count} partite totali",
      "stats.lobby_visits_total_short": "Visite alla lobby",
    },
    ru: {
      "stats.plays_total": "\u0412\u0441\u0435\u0433\u043e \u0437\u0430\u043f\u0443\u0441\u043a\u043e\u0432: {count}",
      "stats.lobby_visits_total_short": "\u041f\u043e\u0441\u0435\u0449\u0435\u043d\u0438\u044f \u043b\u043e\u0431\u0431\u0438",
    },
    hi: {
      "stats.plays_total": "\u0915\u0941\u0932 {count} \u092c\u093e\u0930 \u0916\u0947\u0932\u093e",
      "stats.lobby_visits_total_short": "\u0915\u0941\u0932 \u0932\u0949\u092c\u0940 \u0935\u093f\u091c\u093c\u093f\u091f",
    },
    ar: {
      "stats.plays_total": "\u0625\u062c\u0645\u0627\u0644\u064a \u0645\u0631\u0627\u062a \u0627\u0644\u0644\u0639\u0628: {count}",
      "stats.lobby_visits_total_short": "\u0625\u062c\u0645\u0627\u0644\u064a \u0632\u064a\u0627\u0631\u0627\u062a \u0627\u0644\u0631\u062f\u0647\u0629",
    },
  };
  const upcomingReasonCountCopy = {
    en: "In production · {count} games",
    "zh-Hant": "製作中 · {count} 款遊戲",
    "zh-Hans": "制作中 · {count} 款游戏",
    ja: "制作中 · {count}本のゲーム",
    ko: "제작 중 · 게임 {count}개",
    es: "En producción · {count} juegos",
    "pt-BR": "Em produção · {count} jogos",
    fr: "En production · {count} jeux",
    de: "In Produktion · {count} Spiele",
    it: "In produzione · {count} giochi",
    ru: "В производстве · {count} игр",
    hi: "निर्माणाधीन · {count} गेम",
    ar: "قيد الإنتاج · العدد {count}",
  };
  function getSavedLocale() {
    const routedLocale = localeFromPath();
    if (routedLocale && supportedLocales.includes(routedLocale)) return routedLocale;
    try {
      const saved = localStorage.getItem(localeKey);
      if (saved && supportedLocales.includes(saved)) return saved;
    } catch {
      // Locale storage is optional.
    }
    return config.defaultLocale || fallbackLocale;
  }

  let currentLocale = getSavedLocale();

  Object.assign(dictionaries.en, {
    "quick_pick.action": "Pick for me",
    "quick_pick.label": "Pick a playable game from the current filters",
    "game.start": "Start Game",
  });
  Object.assign(dictionaries["zh-Hant"], {
    "quick_pick.action": "\u5e6b\u6211\u9078\u904a\u6232",
    "quick_pick.label": "\u5f9e\u76ee\u524d\u7be9\u9078\u7d50\u679c\u4e2d\u6311\u9078\u4e00\u6b3e\u53ef\u73a9\u7684\u904a\u6232",
  });
  Object.assign(dictionaries.en, { "game.start": "Start Game" });
  Object.assign(dictionaries["zh-Hant"], { "game.start": "\u958b\u59cb\u904a\u6232" });
  Object.assign(dictionaries["zh-Hans"], { "game.start": "\u5f00\u59cb\u6e38\u620f" });
  Object.assign(dictionaries.ja, { "game.start": "\u30b2\u30fc\u30e0\u958b\u59cb" });
  Object.assign(dictionaries.ko, { "game.start": "\uac8c\uc784 \uc2dc\uc791" });
  Object.assign(dictionaries.es, { "game.start": "Iniciar partida" });
  Object.assign(dictionaries["pt-BR"], { "game.start": "Iniciar jogo" });
  Object.assign(dictionaries.fr, { "game.start": "Commencer" });
  Object.assign(dictionaries.de, { "game.start": "Spiel starten" });
  Object.assign(dictionaries.it, { "game.start": "Inizia partita" });
  Object.assign(dictionaries.ru, { "game.start": "\u041d\u0430\u0447\u0430\u0442\u044c \u0438\u0433\u0440\u0443" });
  Object.assign(dictionaries.hi, { "game.start": "\u0916\u0947\u0932 \u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902" });
  Object.assign(dictionaries.ar, { "game.start": "\u0627\u0628\u062f\u0623 \u0627\u0644\u0644\u0639\u0628\u0629" });

  const languageLabelCopy = {
    ko: "언어",
    "pt-BR": "Idioma",
    fr: "Langue",
    de: "Sprache",
    it: "Lingua",
    ru: "Язык",
    hi: "भाषा",
    ar: "اللغة",
  };
  Object.entries(languageLabelCopy).forEach(([locale, label]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "language.label": label };
  });

  Object.assign(dictionaries.en, { "topic.strategy": "Strategy", "category.Strategy": "Strategy" });
  Object.assign(dictionaries["zh-Hant"], { "topic.strategy": "\u7b56\u7565", "category.Strategy": "\u7b56\u7565" });

  Object.assign(dictionaries["zh-Hant"], {
    "filter.age_3": "3+",
    "filter.age_6": "6+",
    "filter.age_9": "9+",
    "filter.age_13": "13+",
    "filter.age_family": "\u5bb6\u5ead",
  });

  Object.assign(dictionaries.en, {
    "site.title": "WeightPlay - Free Mobile Web Games for Kids and Families",
    "filter.more_filters": "More filters",
    "filter.active_count": "{count} active filters",
    "aria.platform_status": "Platform status",
    "aria.daily_reward": "Daily reward",
    "aria.parent_trust_highlights": "Parent trust highlights",
    "aria.skills_trained": "Skills trained",
    "aria.game_quick_facts": "Game quick facts",
    "aria.site_links": "Site links",
    "skill.Planning": "Planning",
    "skill.Spatial Reasoning": "Spatial Reasoning",
    "skill.Risk Assessment": "Risk Assessment",
    "continue_playing.title": "Continue playing",
    "continue_playing.reason": "Your latest games",
    "general.play.kicker": "Ready when you are",
    "general.play.title": "Choose your next game",
    "general.challenge.title": "Challenge Spotlight",
    "kids.site.kicker": "Pick a game and play!",
    "kids.site.subtitle": "Choose your age, meet animal heroes, and start playing. No ads or sign-in.",
    "kids.play.kicker": "Choose your age",
    "kids.play.title": "Games for you",
    "kids.challenge.title": "Bigger Challenges",
    "kids.promise.kicker": "WeightPlay Kids Promise",
    "kids.promise.title": "Play without ads",
    "kids.promise.body": "Every game in WeightPlay Kids is selected for younger players and opens without display ads, pop-ups, or ad breaks.",
    "kids.promise.local": "Progress stays on this device",
    "kids.promise.no_account": "No account required",
    "kids.portal.kicker": "For younger players",
    "kids.portal.title": "WeightPlay Kids",
    "kids.portal.body": "Open a separate ad-free game lobby with 3+, 6+, and 9+ collections.",
    "kids.portal.action": "Enter Kids Games",
    "kids.back_general": "Back to game lobby",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "site.title": "WeightPlay - \u514d\u8cbb\u5152\u7ae5\u8207\u5bb6\u5ead\u624b\u6a5f\u7db2\u9801\u904a\u6232",
    "filter.more_filters": "\u66f4\u591a\u7be9\u9078",
    "filter.active_count": "\u5df2\u555f\u7528 {count} \u500b\u7be9\u9078",
    "language.label": "\u8a9e\u8a00",
    "aria.platform_status": "\u5e73\u53f0\u72c0\u614b",
    "aria.daily_reward": "\u6bcf\u65e5\u7c3d\u5230\u734e\u52f5",
    "aria.parent_trust_highlights": "\u5bb6\u9577\u5b89\u5fc3\u91cd\u9ede",
    "aria.skills_trained": "\u57f9\u990a\u80fd\u529b",
    "aria.game_quick_facts": "\u904a\u6232\u91cd\u9ede",
    "aria.site_links": "\u7db2\u7ad9\u9023\u7d50",
    "skill.Planning": "\u898f\u5283\u80fd\u529b",
    "skill.Spatial Reasoning": "\u7a7a\u9593\u63a8\u7406",
    "skill.Risk Assessment": "\u98a8\u96aa\u5224\u65b7",
    "continue_playing.title": "\u7e7c\u7e8c\u904a\u73a9",
    "continue_playing.reason": "\u6700\u8fd1\u73a9\u904e\u7684\u904a\u6232",
    "general.play.kicker": "\u96a8\u6642\u958b\u59cb",
    "general.play.title": "\u6311\u9078\u4f60\u7684\u4e0b\u4e00\u6b3e\u904a\u6232",
    "general.challenge.title": "\u6311\u6230\u7cbe\u9078",
    "kids.site.kicker": "\u6311\u4e00\u6b3e\u904a\u6232\uff0c\u99ac\u4e0a\u958b\u59cb\uff01",
    "kids.site.subtitle": "\u9078\u64c7\u5e74\u9f61\uff0c\u548c\u52d5\u7269\u82f1\u96c4\u4e00\u8d77\u73a9\u3002\u4e0d\u7528\u767b\u5165\uff0c\u4e5f\u6c92\u6709\u5ee3\u544a\u3002",
    "kids.play.kicker": "\u9078\u64c7\u5e74\u9f61",
    "kids.play.title": "\u9069\u5408\u4f60\u7684\u904a\u6232",
    "kids.challenge.title": "\u9032\u968e\u6311\u6230",
    "kids.promise.kicker": "WeightPlay Kids \u627f\u8afe",
    "kids.promise.title": "\u7121\u5ee3\u544a\u5b89\u5fc3\u904a\u73a9",
    "kids.promise.body": "WeightPlay Kids \u7684\u6bcf\u6b3e\u904a\u6232\u90fd\u70ba\u5e74\u5e7c\u73a9\u5bb6\u7be9\u9078\uff0c\u4e0d\u986f\u793a\u5ee3\u544a\u3001\u5f48\u7a97\u6216\u904a\u6232\u4e2d\u65b7\u5ee3\u544a\u3002",
    "kids.promise.local": "\u9032\u5ea6\u53ea\u4fdd\u5b58\u5728\u9019\u53f0\u88dd\u7f6e",
    "kids.promise.no_account": "\u4e0d\u9700\u5efa\u7acb\u5e33\u865f",
    "kids.portal.kicker": "\u7d66\u5e74\u5e7c\u73a9\u5bb6",
    "kids.portal.title": "WeightPlay Kids",
    "kids.portal.body": "\u9032\u5165\u7368\u7acb\u7121\u5ee3\u544a\u904a\u6232\u5927\u5ef3\uff0c\u700f\u89bd 3+\u30016+\u30019+ \u904a\u6232\u3002",
    "kids.portal.action": "\u9032\u5165 Kids \u904a\u6232",
    "kids.back_general": "\u8fd4\u56de\u904a\u6232\u5927\u5ef3",
  });

  dictionaries["zh-Hans"] = {
    "site.kicker": "儿童与家庭游戏",
    "site.featured": "精选",
    "site.title": "WeightPlay - 免费儿童与家庭手机网页游戏",
    "filter.all_ages": "所有年龄",
    "filter.age_3": "3+",
    "filter.age_6": "6+",
    "filter.age_9": "9+",
    "filter.age_13": "13+",
    "filter.age_family": "家庭",
    "filter.family": "家庭",
    "filter.starter_games": "入门",
    "filter.family_games": "家庭",
    "filter.challenge_games": "13+ 挑战",
    "filter.all_topics": "所有主题",
    "filter.all_skills": "所有能力",
    "filter.more_filters": "更多筛选",
    "filter.active_count": "已启用 {count} 个筛选",
    "search.label": "搜索游戏",
    "search.placeholder": "搜索动物、益智、记忆……",
    "library.all_games": "所有游戏",
    "library.recent": "最近玩过",
    "library.favorites": "收藏",
    "card.skill_reason": "练习：{skill}",
    "section.hero_rank": "前 5 名",
    "section.hero_games": "热门游戏",
    "badge.updated": "已更新",
    "recommend.title": "接下来推荐",
    "recommend.start_here": "从这里开始",
    "recommend.based_on_activity": "根据你的游玩记录",
    "recommend.shared_skill": "更多{skill}练习",
    "recommend.shared_age": "更多适合{age}的游戏",
    "recommend.popular_reason": "本周热门",
    "fresh_updates.title": "最新优化",
    "fresh_updates.reason": "最近改进的游戏",
    "mobile_picks.title": "手机好玩精选",
    "mobile_picks.reason": "触控友好",
    "mobile_picks.badge": "手机推荐",
    "mobile_picks.note": "适合在手机上快速开始，触控简单清楚。",
    "challenge_spotlight.title": "13+ 挑战精选",
    "challenge_spotlight.reason": "更有深度的游戏",
    "challenge_spotlight.badge": "13+",
    "challenge_spotlight.cta": "开始挑战",
    "upcoming.title": "新游戏预告",
    "upcoming.reason": "制作中",
    "character_showcase.title": "WeightPlay 英雄角色",
    "character_showcase.reason": "原创 IP",
    "character_showcase.cta": "探索{skill}",
    "character_showcase.open": "和{name}一起探索{skill}游戏",
    "character_showcase.toast": "已显示{name}推荐的{skill}游戏。",
    "character.spark_paw_fox.name": "闪爪菲娅",
    "character.spark_paw_fox.role": "速度 / 闪避英雄",
    "character.boom_mane_lion.name": "爆鬃雷欧",
    "character.boom_mane_lion.role": "前线队长",
    "character.moss_shell_turtle.name": "苔甲太郎",
    "character.moss_shell_turtle.role": "防御规划",
    "character.moon_cap_owl.name": "月帽欧拉",
    "character.moon_cap_owl.role": "策略引导",
    "character.bubble_fin_otter.name": "泡鳍诺里",
    "character.bubble_fin_otter.role": "海洋节奏专家",
    "character.gear_horn_rhino.name": "齿角鲁克斯",
    "character.gear_horn_rhino.role": "装备与升级",
    "character.drum_belly_panda.name": "鼓肚包包",
    "character.drum_belly_panda.role": "节奏专注教练",
    "character.rainbow_hop_rabbit.name": "彩跳咪咪",
    "character.rainbow_hop_rabbit.role": "快速反应引导",
    "skill_path.title": "按能力练习",
    "skill_path.reason": "能力路线",
    "skill_path.count": "{count} 款游戏",
    "skill_path.count_one": "1 款游戏",
    "skill_path.cta": "查看游戏",
    "stats.total_games": "游戏总数",
    "stats.hero_games": "英雄游戏",
    "stats.plays_7d_short": "7 天游玩次数",
    "stats.plays_7d": "{days} 天内游玩 {count} 次",
    "stats.collecting": "正在收集游玩数据",
    "stats.rank_label": "热门第 {rank} 名",
    "wallet.diamonds": "钻石",
    "profile.player": "玩家",
    "profile.adventurer": "冒险者",
    "daily.kicker": "WeightPlay 每日奖励",
    "daily.title": "7 天登录礼物",
    "daily.desc": "连续登录第 {count} 天。今天是第 {day} 天：{diamonds} 颗钻石。",
    "daily.day": "第 {day} 天",
    "daily.done": "已完成",
    "daily.next": "下一个",
    "daily.claim": "领取",
    "daily.claimed": "今天已领取",
    "daily.toast": "已领取 {diamonds} 颗钻石，连续登录第 {count} 天！",
    "daily.toast_claimed": "今天的礼物已经领取过了。",
    "trust.kicker": "家长安心",
    "trust.title": "适合短时、安全的能力练习",
    "trust.body": "WeightPlay 游戏可以免费开始，不要求登录，并以鼓励个人进步的反馈取代儿童之间的比较。",
    "trust.report": "报告安全、隐私或内容问题",
    "trust.no_login.title": "无需登录",
    "trust.no_login.body": "儿童无需创建账号即可游玩。",
    "trust.local_progress.title": "本机进度",
    "trust.local_progress.body": "分数与收藏保存在这台设备上。",
    "trust.supportive.title": "鼓励式报告",
    "trust.supportive.body": "结果关注投入、能力和个人进步。",
    "trust.ad_separation.title": "广告与操作分开",
    "trust.ad_separation.body": "普通展示广告会远离游戏操作、奖励与进度区域。",
    "status.all_games": "所有游戏",
    "status.favorite_games": "{count} 款收藏游戏",
    "status.favorite_games_one": "1 款收藏游戏",
    "status.no_favorites": "还没有收藏游戏。",
    "status.no_recent": "还没有最近玩过的游戏。",
    "status.no_games": "没有符合当前筛选条件的游戏。",
    "status.clear_filters": "清除筛选",
    "status.recent_games_one": "最近玩过 1 款游戏",
    "status.recent_games": "最近玩过 {count} 款游戏",
    "status.games_found_one": "找到 1 款游戏",
    "status.games_found_many": "找到 {count} 款游戏",
    "status.search_term": "搜索：{query}",
    "availability.all": "所有状态",
    "availability.playable": "现在可玩",
    "availability.preview": "新游戏预告",
    "availability_hint.all": "浏览全部",
    "availability_hint.playable": "立即进入",
    "availability_hint.preview": "仅供预览",
    "snapshot.playable_title": "可以马上玩",
    "snapshot.playable_note": "点击卡片即可进入游戏。",
    "snapshot.preview_title": "新游戏预告",
    "snapshot.preview_note": "敬请期待卡片目前不会开放公开游玩。",
    "snapshot.mobile_title": "手机推荐",
    "snapshot.mobile_note": "适合触控与短回合游玩。",
    "action.play": "开始玩",
    "action.continue": "继续",
    "action.coming_soon": "敬请期待",
    "action.add_favorite": "加入收藏",
    "action.remove_favorite": "取消收藏",
    "action.add_favorite_title": "将{title}加入收藏",
    "action.remove_favorite_title": "将{title}移出收藏",
    "action.continue_title": "继续玩{title}",
    "toast.favorite_added": "已将{title}加入收藏",
    "toast.favorite_removed": "已将{title}移出收藏",
    "toast.coming_soon": "{title}敬请期待，目前还没有开放公开游玩。",
    "language.label": "语言",
    "topic.featured": "精选",
    "topic.animal": "动物游戏",
    "topic.puzzle": "益智",
    "topic.arcade": "街机",
    "topic.education": "教育",
    "topic.strategy": "策略",
    "category.Featured": "精选",
    "category.Animal Games": "动物游戏",
    "category.Puzzle": "益智",
    "category.Arcade": "街机",
    "category.Education": "教育",
    "category.Family": "家庭",
    "category.Strategy": "策略",
    "skill.Reaction": "反应",
    "skill.Focus": "专注",
    "skill.Hand-Eye Coordination": "手眼协调",
    "skill.Color Recognition": "颜色辨认",
    "skill.Logic": "逻辑",
    "skill.Problem Solving": "解决问题",
    "skill.Memory": "记忆",
    "skill.Animal Knowledge": "动物知识",
    "skill.Math": "数学",
    "skill.Reading": "阅读",
    "skill.Planning": "规划能力",
    "skill.Spatial Reasoning": "空间推理",
    "skill.Risk Assessment": "风险判断",
    "footer.about": "关于我们",
    "footer.privacy": "隐私",
    "footer.contact": "联系我们",
    "footer.terms": "使用条款",
    "footer.advertising": "广告说明",
    "footer.copyright": "Copyright 2026 WeightStudio. All rights reserved.",
    "quick_pick.action": "帮我选游戏",
    "quick_pick.label": "从当前筛选结果中选择一款可玩的游戏",
    "game.start": "开始游戏",
    "aria.platform_status": "平台状态",
    "aria.daily_reward": "每日登录奖励",
    "aria.parent_trust_highlights": "家长安心重点",
    "aria.skills_trained": "培养能力",
    "aria.game_quick_facts": "游戏重点",
    "aria.site_links": "网站链接",
    "continue_playing.title": "继续游玩",
    "continue_playing.reason": "最近玩过的游戏",
    "general.play.kicker": "随时开始",
    "general.play.title": "选择你的下一款游戏",
    "general.challenge.title": "挑战精选",
    "kids.site.kicker": "选一款游戏，马上开始！",
    "kids.site.subtitle": "选择年龄，和动物英雄一起玩。无需登录，也没有广告。",
    "kids.play.kicker": "选择年龄",
    "kids.age.minimum": "最低适宜年龄：{age}",
    "kids.play.title": "适合你的游戏",
    "kids.challenge.title": "进阶挑战",
    "kids.promise.kicker": "WeightPlay Kids 承诺",
    "kids.promise.title": "无广告安心游玩",
    "kids.promise.body": "WeightPlay Kids 的每款游戏都为低龄玩家筛选，不显示广告、弹窗或游戏中断广告。",
    "kids.promise.local": "进度只保存在这台设备",
    "kids.promise.no_account": "无需创建账号",
    "kids.portal.kicker": "为低龄玩家准备",
    "kids.portal.title": "WeightPlay Kids",
    "kids.portal.body": "进入独立的无广告游戏大厅，浏览 3+、6+ 和 9+ 游戏。",
    "kids.portal.action": "进入 Kids 游戏",
    "kids.back_general": "返回游戏大厅",
  };

  const kidsFilterControlCopy = {
    en: { "filter.more_filters": "More filters", "filter.fewer_filters": "Collapse filters", "filter.hide_sidebar": "Hide sidebar", "filter.show_sidebar": "Show sidebar" },
    "zh-Hant": { "filter.more_filters": "更多篩選", "filter.fewer_filters": "收起篩選", "filter.hide_sidebar": "收起側欄", "filter.show_sidebar": "展開側欄" },
    "zh-Hans": { "filter.more_filters": "更多筛选", "filter.fewer_filters": "收起筛选", "filter.hide_sidebar": "收起侧栏", "filter.show_sidebar": "展开侧栏" },
    ja: { "filter.more_filters": "さらに絞り込む", "filter.fewer_filters": "絞り込みを閉じる", "filter.hide_sidebar": "サイドバーを閉じる", "filter.show_sidebar": "サイドバーを開く" },
    ko: { "filter.more_filters": "더 많은 필터", "filter.fewer_filters": "필터 접기", "filter.hide_sidebar": "사이드바 숨기기", "filter.show_sidebar": "사이드바 열기" },
    es: { "filter.more_filters": "Más filtros", "filter.fewer_filters": "Ocultar filtros", "filter.hide_sidebar": "Ocultar barra lateral", "filter.show_sidebar": "Mostrar barra lateral" },
    "pt-BR": { "filter.more_filters": "Mais filtros", "filter.fewer_filters": "Recolher filtros", "filter.hide_sidebar": "Ocultar painel lateral", "filter.show_sidebar": "Mostrar painel lateral" },
    fr: { "filter.more_filters": "Plus de filtres", "filter.fewer_filters": "Masquer les filtres", "filter.hide_sidebar": "Masquer le panneau", "filter.show_sidebar": "Afficher le panneau" },
    de: { "filter.more_filters": "Mehr Filter", "filter.fewer_filters": "Filter einklappen", "filter.hide_sidebar": "Seitenleiste ausblenden", "filter.show_sidebar": "Seitenleiste anzeigen" },
    it: { "filter.more_filters": "Altri filtri", "filter.fewer_filters": "Riduci filtri", "filter.hide_sidebar": "Nascondi barra laterale", "filter.show_sidebar": "Mostra barra laterale" },
    ru: { "filter.more_filters": "Другие фильтры", "filter.fewer_filters": "Свернуть фильтры", "filter.hide_sidebar": "Скрыть боковую панель", "filter.show_sidebar": "Показать боковую панель" },
    hi: { "filter.more_filters": "और फ़िल्टर", "filter.fewer_filters": "फ़िल्टर समेटें", "filter.hide_sidebar": "साइडबार छिपाएँ", "filter.show_sidebar": "साइडबार दिखाएँ" },
    ar: { "filter.more_filters": "مزيد من عوامل التصفية", "filter.fewer_filters": "طيّ عوامل التصفية", "filter.hide_sidebar": "إخفاء الشريط الجانبي", "filter.show_sidebar": "إظهار الشريط الجانبي" },
  };
  Object.entries(kidsFilterControlCopy).forEach(([locale, copy]) => Object.assign(dictionaries[locale], copy));

  const zhHansPhraseMap = Object.freeze([
    ["點選", "点击"],
    ["點擊", "点击"],
    ["接著", "接着"],
    ["沿著", "沿着"],
    ["跟著", "跟着"],
    ["紀錄", "记录"],
    ["纪录", "记录"],
    ["取得", "获得"],
    ["圖卡", "卡片"],
    ["图卡", "卡片"],
    ["物件", "物品"],
    ["儲存", "保存"],
    ["储存", "保存"],
    ["滑鼠", "鼠标"],
    ["行動裝置", "移动设备"],
    ["儲存在這台裝置", "保存在此设备"],
    ["儲存在本機", "保存在本设备"],
    ["儲存於本機", "保存在本设备"],
    ["本機", "本设备"],
    ["本机", "本设备"],
    ["載入", "加载"],
    ["重新整理", "刷新"],
    ["列印", "打印"],
    ["影片", "视频"],
    ["資訊", "信息"],
    ["资料", "数据"],
    ["網路", "网络"],
    ["帳號", "账号"],
    ["登入", "登录"],
    ["登出", "退出登录"],
    ["回饋", "反馈"],
    ["預設", "默认"],
    ["品質", "质量"],
    ["資料", "数据"],
    ["透過", "通过"],
    ["支援", "支持"],
    ["智慧型手機", "智能手机"],
    ["觸控", "触控"],
    ["大廳", "大厅"],
    ["選單", "菜单"],
    ["选单", "菜单"],
    ["分頁", "标签页"],
    ["分页", "标签页"],
  ].sort((a, b) => b[0].length - a[0].length));

  const zhHansCharMap = Object.freeze({
  "丟": "丢",
  "並": "并",
  "乾": "干",
  "亂": "乱",
  "亞": "亚",
  "佔": "占",
  "併": "并",
  "來": "来",
  "係": "系",
  "俠": "侠",
  "個": "个",
  "們": "们",
  "側": "侧",
  "偵": "侦",
  "偽": "伪",
  "傘": "伞",
  "備": "备",
  "傳": "传",
  "傷": "伤",
  "僅": "仅",
  "價": "价",
  "儀": "仪",
  "優": "优",
  "儲": "储",
  "兒": "儿",
  "內": "内",
  "兩": "两",
  "冊": "册",
  "別": "别",
  "刪": "删",
  "則": "则",
  "剛": "刚",
  "創": "创",
  "劃": "划",
  "劍": "剑",
  "動": "动",
  "務": "务",
  "勝": "胜",
  "勞": "劳",
  "勢": "势",
  "勳": "勋",
  "勵": "励",
  "匯": "汇",
  "區": "区",
  "協": "协",
  "卻": "却",
  "參": "参",
  "叢": "丛",
  "員": "员",
  "問": "问",
  "啟": "启",
  "喚": "唤",
  "單": "单",
  "嗎": "吗",
  "嘗": "尝",
  "噴": "喷",
  "嚮": "向",
  "嚴": "严",
  "國": "国",
  "圍": "围",
  "園": "园",
  "圓": "圆",
  "圖": "图",
  "團": "团",
  "執": "执",
  "堅": "坚",
  "報": "报",
  "場": "场",
  "塊": "块",
  "塵": "尘",
  "墊": "垫",
  "壇": "坛",
  "壓": "压",
  "壘": "垒",
  "壞": "坏",
  "夠": "够",
  "夥": "伙",
  "夾": "夹",
  "奧": "奥",
  "奪": "夺",
  "娛": "娱",
  "學": "学",
  "宮": "宫",
  "實": "实",
  "審": "审",
  "寫": "写",
  "寬": "宽",
  "寵": "宠",
  "寶": "宝",
  "將": "将",
  "專": "专",
  "尋": "寻",
  "對": "对",
  "導": "导",
  "層": "层",
  "屬": "属",
  "島": "岛",
  "峽": "峡",
  "嶼": "屿",
  "師": "师",
  "帳": "帐",
  "帶": "带",
  "幣": "币",
  "幫": "帮",
  "幾": "几",
  "庫": "库",
  "廂": "厢",
  "廚": "厨",
  "廠": "厂",
  "廣": "广",
  "廳": "厅",
  "張": "张",
  "強": "强",
  "彈": "弹",
  "彎": "弯",
  "彙": "汇",
  "後": "后",
  "徑": "径",
  "從": "从",
  "復": "复",
  "徵": "征",
  "愛": "爱",
  "態": "态",
  "慣": "惯",
  "慮": "虑",
  "慶": "庆",
  "憶": "忆",
  "應": "应",
  "懲": "惩",
  "戰": "战",
  "戲": "戏",
  "戶": "户",
  "拋": "抛",
  "捨": "舍",
  "捲": "卷",
  "掃": "扫",
  "掛": "挂",
  "採": "采",
  "換": "换",
  "揮": "挥",
  "損": "损",
  "搖": "摇",
  "搶": "抢",
  "撈": "捞",
  "撐": "撑",
  "撫": "抚",
  "撲": "扑",
  "撿": "捡",
  "擁": "拥",
  "擇": "择",
  "擊": "击",
  "擋": "挡",
  "擔": "担",
  "據": "据",
  "擠": "挤",
  "擬": "拟",
  "擴": "扩",
  "擺": "摆",
  "擾": "扰",
  "攜": "携",
  "攝": "摄",
  "攤": "摊",
  "敗": "败",
  "敵": "敌",
  "數": "数",
  "斷": "断",
  "於": "于",
  "時": "时",
  "暈": "晕",
  "暢": "畅",
  "暫": "暂",
  "書": "书",
  "會": "会",
  "東": "东",
  "桿": "杆",
  "條": "条",
  "梟": "枭",
  "棄": "弃",
  "棲": "栖",
  "楓": "枫",
  "業": "业",
  "極": "极",
  "構": "构",
  "樂": "乐",
  "標": "标",
  "樣": "样",
  "樹": "树",
  "橋": "桥",
  "機": "机",
  "橫": "横",
  "檔": "档",
  "檢": "检",
  "檯": "台",
  "檻": "槛",
  "櫃": "柜",
  "欄": "栏",
  "權": "权",
  "歐": "欧",
  "歡": "欢",
  "歲": "岁",
  "歸": "归",
  "殘": "残",
  "殺": "杀",
  "殼": "壳",
  "毀": "毁",
  "氣": "气",
  "決": "决",
  "沒": "没",
  "沖": "冲",
  "況": "况",
  "洩": "泄",
  "涼": "凉",
  "淨": "净",
  "淵": "渊",
  "淺": "浅",
  "減": "减",
  "測": "测",
  "湊": "凑",
  "準": "准",
  "溝": "沟",
  "溫": "温",
  "滾": "滚",
  "滿": "满",
  "漁": "渔",
  "漢": "汉",
  "漸": "渐",
  "潔": "洁",
  "潛": "潜",
  "澤": "泽",
  "濃": "浓",
  "濕": "湿",
  "濘": "泞",
  "濟": "济",
  "濺": "溅",
  "濾": "滤",
  "瀏": "浏",
  "灘": "滩",
  "灣": "湾",
  "為": "为",
  "烏": "乌",
  "無": "无",
  "煉": "炼",
  "煙": "烟",
  "熱": "热",
  "燈": "灯",
  "燒": "烧",
  "營": "营",
  "燼": "烬",
  "爍": "烁",
  "爐": "炉",
  "爭": "争",
  "牆": "墙",
  "狀": "状",
  "狹": "狭",
  "獅": "狮",
  "獎": "奖",
  "獨": "独",
  "獲": "获",
  "獵": "猎",
  "獸": "兽",
  "獺": "獭",
  "現": "现",
  "環": "环",
  "產": "产",
  "甦": "苏",
  "畫": "画",
  "異": "异",
  "當": "当",
  "疊": "叠",
  "療": "疗",
  "癒": "愈",
  "發": "发",
  "盜": "盗",
  "盞": "盏",
  "盡": "尽",
  "監": "监",
  "盤": "盘",
  "確": "确",
  "碼": "码",
  "礎": "础",
  "礙": "碍",
  "礦": "矿",
  "祕": "秘",
  "禦": "御",
  "禮": "礼",
  "稅": "税",
  "稜": "棱",
  "種": "种",
  "稱": "称",
  "積": "积",
  "穩": "稳",
  "競": "竞",
  "筆": "笔",
  "節": "节",
  "範": "范",
  "築": "筑",
  "篩": "筛",
  "簡": "简",
  "籃": "篮",
  "籠": "笼",
  "籤": "签",
  "紀": "纪",
  "約": "约",
  "紅": "红",
  "紋": "纹",
  "納": "纳",
  "純": "纯",
  "紙": "纸",
  "級": "级",
  "紛": "纷",
  "細": "细",
  "紹": "绍",
  "終": "终",
  "組": "组",
  "結": "结",
  "絕": "绝",
  "絡": "络",
  "給": "给",
  "絨": "绒",
  "統": "统",
  "經": "经",
  "綜": "综",
  "綠": "绿",
  "維": "维",
  "網": "网",
  "綻": "绽",
  "緊": "紧",
  "線": "线",
  "緣": "缘",
  "編": "编",
  "緩": "缓",
  "練": "练",
  "縛": "缚",
  "縮": "缩",
  "縱": "纵",
  "總": "总",
  "績": "绩",
  "繞": "绕",
  "繩": "绳",
  "繪": "绘",
  "繼": "继",
  "繽": "缤",
  "續": "续",
  "纏": "缠",
  "罰": "罚",
  "羅": "罗",
  "義": "义",
  "習": "习",
  "聖": "圣",
  "聞": "闻",
  "聯": "联",
  "聲": "声",
  "職": "职",
  "聽": "听",
  "脅": "胁",
  "脈": "脉",
  "脹": "胀",
  "腦": "脑",
  "腳": "脚",
  "臨": "临",
  "與": "与",
  "舊": "旧",
  "芻": "刍",
  "荊": "荆",
  "莖": "茎",
  "葉": "叶",
  "蒼": "苍",
  "蓋": "盖",
  "蓮": "莲",
  "蔔": "卜",
  "蕩": "荡",
  "薦": "荐",
  "藍": "蓝",
  "藥": "药",
  "蘆": "芦",
  "蘋": "苹",
  "蘚": "藓",
  "蘿": "萝",
  "處": "处",
  "虛": "虚",
  "號": "号",
  "蝕": "蚀",
  "蝦": "虾",
  "螢": "萤",
  "蟲": "虫",
  "蠑": "蝾",
  "蠻": "蛮",
  "術": "术",
  "衛": "卫",
  "衝": "冲",
  "補": "补",
  "裝": "装",
  "裡": "里",
  "製": "制",
  "複": "复",
  "襲": "袭",
  "見": "见",
  "規": "规",
  "視": "视",
  "親": "亲",
  "覺": "觉",
  "覽": "览",
  "觀": "观",
  "觸": "触",
  "訂": "订",
  "計": "计",
  "訊": "讯",
  "討": "讨",
  "訓": "训",
  "記": "记",
  "訪": "访",
  "設": "设",
  "許": "许",
  "診": "诊",
  "評": "评",
  "詛": "诅",
  "詞": "词",
  "詢": "询",
  "試": "试",
  "詩": "诗",
  "話": "话",
  "該": "该",
  "誌": "志",
  "認": "认",
  "誘": "诱",
  "語": "语",
  "誤": "误",
  "說": "说",
  "誰": "谁",
  "課": "课",
  "調": "调",
  "談": "谈",
  "請": "请",
  "論": "论",
  "諾": "诺",
  "謎": "谜",
  "謐": "谧",
  "證": "证",
  "識": "识",
  "譜": "谱",
  "議": "议",
  "護": "护",
  "讀": "读",
  "變": "变",
  "讓": "让",
  "豐": "丰",
  "豬": "猪",
  "貓": "猫",
  "貝": "贝",
  "負": "负",
  "貨": "货",
  "責": "责",
  "貴": "贵",
  "買": "买",
  "費": "费",
  "貼": "贴",
  "資": "资",
  "賦": "赋",
  "質": "质",
  "賴": "赖",
  "賺": "赚",
  "購": "购",
  "賽": "赛",
  "跡": "迹",
  "蹤": "踪",
  "躍": "跃",
  "車": "车",
  "軌": "轨",
  "軍": "军",
  "軸": "轴",
  "較": "较",
  "載": "载",
  "輔": "辅",
  "輕": "轻",
  "輝": "辉",
  "輪": "轮",
  "輯": "辑",
  "輸": "输",
  "轉": "转",
  "辦": "办",
  "農": "农",
  "迴": "回",
  "這": "这",
  "連": "连",
  "週": "周",
  "進": "进",
  "遊": "游",
  "運": "运",
  "過": "过",
  "達": "达",
  "遠": "远",
  "適": "适",
  "遷": "迁",
  "選": "选",
  "遺": "遗",
  "還": "还",
  "邊": "边",
  "邏": "逻",
  "鄰": "邻",
  "醫": "医",
  "釋": "释",
  "針": "针",
  "釣": "钓",
  "鈕": "钮",
  "鈴": "铃",
  "鉛": "铅",
  "鉤": "钩",
  "銀": "银",
  "銜": "衔",
  "銳": "锐",
  "銷": "销",
  "鋒": "锋",
  "鋼": "钢",
  "錄": "录",
  "錘": "锤",
  "錦": "锦",
  "錨": "锚",
  "錯": "错",
  "鍊": "炼",
  "鍋": "锅",
  "鍛": "锻",
  "鍵": "键",
  "鎖": "锁",
  "鎧": "铠",
  "鎮": "镇",
  "鏈": "链",
  "鏡": "镜",
  "鏽": "锈",
  "鐘": "钟",
  "鐵": "铁",
  "鑄": "铸",
  "鑑": "鉴",
  "鑰": "钥",
  "鑽": "钻",
  "長": "长",
  "門": "门",
  "閃": "闪",
  "閉": "闭",
  "開": "开",
  "閒": "闲",
  "間": "间",
  "閱": "阅",
  "闊": "阔",
  "闖": "闯",
  "關": "关",
  "陣": "阵",
  "陰": "阴",
  "陸": "陆",
  "陽": "阳",
  "隊": "队",
  "階": "阶",
  "際": "际",
  "隨": "随",
  "險": "险",
  "隱": "隐",
  "隻": "只",
  "雖": "虽",
  "雙": "双",
  "雜": "杂",
  "雞": "鸡",
  "離": "离",
  "難": "难",
  "雲": "云",
  "電": "电",
  "霧": "雾",
  "靈": "灵",
  "靜": "静",
  "韌": "韧",
  "響": "响",
  "頁": "页",
  "頂": "顶",
  "項": "项",
  "順": "顺",
  "須": "须",
  "預": "预",
  "頓": "顿",
  "領": "领",
  "頭": "头",
  "頸": "颈",
  "頻": "频",
  "顆": "颗",
  "題": "题",
  "額": "额",
  "顏": "颜",
  "願": "愿",
  "類": "类",
  "顧": "顾",
  "顯": "显",
  "風": "风",
  "飄": "飘",
  "飛": "飞",
  "飢": "饥",
  "飯": "饭",
  "飲": "饮",
  "飾": "饰",
  "餅": "饼",
  "養": "养",
  "餌": "饵",
  "餓": "饿",
  "餘": "余",
  "館": "馆",
  "餵": "喂",
  "饋": "馈",
  "馬": "马",
  "駕": "驾",
  "騎": "骑",
  "驅": "驱",
  "驗": "验",
  "驚": "惊",
  "驟": "骤",
  "體": "体",
  "髮": "发",
  "鬆": "松",
  "鬚": "须",
  "鬥": "斗",
  "鬧": "闹",
  "魚": "鱼",
  "魟": "𫚉",
  "魯": "鲁",
  "魷": "鱿",
  "鮮": "鲜",
  "鯊": "鲨",
  "鯛": "鲷",
  "鯨": "鲸",
  "鰓": "鳃",
  "鰭": "鳍",
  "鱷": "鳄",
  "鳥": "鸟",
  "鳴": "鸣",
  "鴉": "鸦",
  "鵝": "鹅",
  "鵬": "鹏",
  "鷲": "鹫",
  "鷹": "鹰",
  "鷺": "鹭",
  "麵": "面",
  "麼": "么",
  "黃": "黄",
  "點": "点",
  "齊": "齐",
  "齒": "齿",
  "齡": "龄",
  "龍": "龙",
  "龜": "龟"
});

  const petCareLabels = {
    en: "Pet Care", "zh-Hant": "寵物養成", "zh-Hans": "宠物养成", ja: "ペット育成",
    ko: "펫 키우기", es: "Cuidado de mascotas", "pt-BR": "Cuidar de pets",
    fr: "Animaux de compagnie", de: "Tierpflege", it: "Animali domestici",
    ru: "Забота о питомцах", hi: "पालतू जानवरों की देखभाल", ar: "رعاية الحيوانات الأليفة",
  };
  Object.entries(petCareLabels).forEach(([locale, label]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "category.Pet Care": label };
  });

  // Gameplay facets are shared by desktop, phone and every hall. Editorial
  // labels, themes and trained skills remain separate from these genres.
  const gameplayGenreKeys = ["RPG", "Tower Defense", "Simulation", "Management", "Racing", "Sports", "Reaction"];
  const gameplayGenreCopy = {
    en: ["All genres", "RPG", "Tower Defense", "Simulation", "Management", "Racing", "Sports", "Reaction"],
    "zh-Hant": ["全部類型", "RPG", "塔防", "模擬", "經營", "競速", "運動", "反應"],
    "zh-Hans": ["全部类型", "RPG", "塔防", "模拟", "经营", "竞速", "运动", "反应"],
    ja: ["すべてのジャンル", "RPG", "タワーディフェンス", "シミュレーション", "経営", "レース", "スポーツ", "反射神経"],
    ko: ["모든 장르", "RPG", "타워 디펜스", "시뮬레이션", "경영", "레이싱", "스포츠", "반응"],
    es: ["Todos los géneros", "Rol", "Defensa de torres", "Simulación", "Gestión", "Carreras", "Deportes", "Reflejos"],
    "pt-BR": ["Todos os gêneros", "RPG", "Defesa de torres", "Simulação", "Gestão", "Corrida", "Esportes", "Reflexos"],
    fr: ["Tous les genres", "Jeu de rôle", "Défense de tours", "Simulation", "Gestion", "Course", "Sports", "Réflexes"],
    de: ["Alle Genres", "Rollenspiel", "Tower Defense", "Simulation", "Management", "Rennen", "Sport", "Reaktion"],
    it: ["Tutti i generi", "Gioco di ruolo", "Difesa della torre", "Simulazione", "Gestione", "Corse", "Sport", "Riflessi"],
    ru: ["Все жанры", "Ролевая игра", "Защита башни", "Симулятор", "Управление", "Гонки", "Спорт", "Реакция"],
    hi: ["सभी शैलियाँ", "रोल-प्लेइंग", "टावर डिफेंस", "सिमुलेशन", "प्रबंधन", "रेसिंग", "खेल", "त्वरित प्रतिक्रिया"],
    ar: ["كل الأنواع", "تقمص الأدوار", "دفاع الأبراج", "محاكاة", "إدارة", "سباق", "رياضة", "سرعة الاستجابة"],
  };
  Object.entries(gameplayGenreCopy).forEach(([locale, [all, ...labels]]) => {
    dictionaries[locale]["filter.all_genres"] = all;
    gameplayGenreKeys.forEach((key, index) => { dictionaries[locale][`category.${key}`] = labels[index]; });
  });
  const firstPersonLabels = {
    "en": "First Person",
    "zh-Hant": "第一人稱",
    "zh-Hans": "第一人称",
    "ja": "一人称",
    "ko": "1인칭",
    "es": "Primera persona",
    "pt-BR": "Primeira pessoa",
    "fr": "Première personne",
    "de": "Ego-Perspektive",
    "it": "Prima persona",
    "ru": "От первого лица",
    "hi": "प्रथम व्यक्ति",
    "ar": "منظور الشخص الأول",
  };
  Object.entries(firstPersonLabels).forEach(([locale, label]) => {
    dictionaries[locale]["category.First Person"] = label;
  });
  const firstPersonHallCopy = {
    "en": ["AAA Games", "Step into the adventure","Explore, adventure and solve puzzles through your own eyes"],
    "zh-Hant": ["3A 大作", "親身走進冒險世界","以自己的視角探索、冒險與解謎"],
    "zh-Hans": ["3A 大作", "亲身走进冒险世界","以自己的视角探索、冒险与解谜"],
    "ja": ["AAAタイトル", "冒険の世界へ踏み出そう","自分の視点で探索・冒険・謎解き"],
    "ko": ["AAA 게임", "모험 속으로 들어가세요","내 시점으로 탐험하고 모험하며 퍼즐을 푸세요"],
    "es": ["Juegos AAA", "Entra en la aventura","Explora y resuelve puzles desde tu propia perspectiva"],
    "pt-BR": ["Jogos AAA", "Entre na aventura","Explore e resolva desafios pelo seu próprio olhar"],
    "fr": ["Jeux AAA", "Entrez dans l’aventure","Explorez et résolvez des énigmes à travers votre regard"],
    "de": ["AAA-Spiele", "Tauche ins Abenteuer ein","Erkunde und löse Rätsel aus deiner eigenen Perspektive"],
    "it": ["Giochi AAA", "Entra nell’avventura","Esplora e risolvi enigmi dal tuo punto di vista"],
    "ru": ["AAA-игры", "Шагните навстречу приключениям","Исследуйте мир и решайте головоломки своими глазами"],
    "hi": ["AAA गेम", "रोमांच में कदम रखें","अपने नज़रिए से खोजें, रोमांच करें और पहेलियाँ सुलझाएँ"],
    "ar": ["ألعاب AAA", "ادخل عالم المغامرة","استكشف وخض المغامرات وحل الألغاز من منظورك"],
  };
  Object.entries(firstPersonHallCopy).forEach(([locale, [label, title, note]]) => {
    Object.assign(dictionaries[locale], {
      "hall.first-person": label,
      "hall.first-person_title": title,
      "hall.first-person_note": note,
    });
  });
  const gameplaySearchCopy = {
    en: "Search games or genres…", "zh-Hant": "搜尋遊戲或類型……", "zh-Hans": "搜索游戏或类型……",
    ja: "ゲーム名やジャンルで検索…", ko: "게임 또는 장르 검색…", es: "Busca juegos o géneros…",
    "pt-BR": "Buscar jogos ou gêneros…", fr: "Rechercher un jeu ou un genre…", de: "Spiele oder Genres suchen…",
    it: "Cerca giochi o generi…", ru: "Поиск игр или жанров…", hi: "गेम या शैलियाँ खोजें…", ar: "ابحث عن لعبة أو نوع…",
  };
  Object.entries(gameplaySearchCopy).forEach(([locale, label]) => {
    dictionaries[locale]["search.games_or_genres"] = label;
  });

  const vehicleGameLabels = {
    en: "Vehicle Games", "zh-Hant": "載具遊戲", "zh-Hans": "载具游戏",
    ja: "乗り物ゲーム", ko: "탈것 게임", es: "Juegos de vehículos",
    "pt-BR": "Jogos de veículos", fr: "Jeux de véhicules", de: "Fahrzeugspiele",
    it: "Giochi di veicoli", ru: "Игры с транспортом", hi: "वाहन गेम", ar: "ألعاب المركبات",
  };
  Object.entries(vehicleGameLabels).forEach(([locale, label]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "category.Vehicle Games": label };
  });

const essentialLobbyCopy = {
    ja: ["すべてのゲーム", "最近プレイ", "お気に入り", "すべてのテーマ", "注目", "どうぶつゲーム", "パズル", "ストラテジー", "アーケードゲーム", "学び"],
    ko: ["모든 게임", "최근 플레이", "즐겨찾기", "모든 주제", "추천", "동물 게임", "퍼즐", "전략", "아케이드 게임", "교육"],
    es: ["Todos los juegos", "Jugados recientemente", "Favoritos", "Todos los temas", "Destacados", "Juegos de animales", "Rompecabezas", "Juegos de estrategia", "Juegos arcade", "Educación"],
    "pt-BR": ["Todos os jogos", "Jogados recentemente", "Favoritos", "Todos os temas", "Destaques", "Jogos de animais", "Quebra-cabeças", "Estratégia", "Jogos arcade", "Educação"],
    fr: ["Tous les jeux", "Jeux récents", "Favoris", "Tous les thèmes", "À la une", "Jeux d’animaux", "Jeux de réflexion", "Stratégie", "Jeux d’arcade", "Éducation"],
    de: ["Alle Spiele", "Kürzlich gespielt", "Favoriten", "Alle Themen", "Empfohlen", "Tierspiele", "Rätsel", "Strategie", "Arcade-Spiele", "Lernen"],
    it: ["Tutti i giochi", "Giocati di recente", "Preferiti", "Tutti i temi", "In evidenza", "Giochi di animali", "Rompicapi", "Strategia", "Giochi arcade", "Educazione"],
    ru: ["Все игры", "Недавние", "Избранное", "Все темы", "Рекомендуемые", "Игры с животными", "Головоломки", "Стратегии", "Аркадные игры", "Обучение"],
    hi: ["सभी गेम", "हाल में खेले गए", "पसंदीदा", "सभी विषय", "विशेष गेम", "जानवरों के गेम", "पहेलियाँ", "रणनीति", "आर्केड गेम", "शिक्षा"],
    ar: ["كل الألعاب", "لُعبت مؤخرًا", "المفضلة", "كل المواضيع", "مختارة", "ألعاب الحيوانات", "ألغاز", "استراتيجية", "ألعاب أركيد", "تعليم"],
  };
  Object.entries(essentialLobbyCopy).forEach(([locale, copy]) => {
    const [allGames, recent, favorites, allTopics, featured, animal, puzzle, strategy, arcade, education] = copy;
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "library.all_games": allGames,
      "library.recent": recent,
      "library.favorites": favorites,
      "filter.all_topics": allTopics,
      "topic.featured": featured,
      "topic.animal": animal,
      "topic.puzzle": puzzle,
      "topic.strategy": strategy,
      "topic.arcade": arcade,
      "topic.education": education,
      "category.Featured": featured,
      "category.Animal Games": animal,
      "category.Puzzle": puzzle,
      "category.Strategy": strategy,
      "category.Arcade": arcade,
      "category.Education": education,
    };
  });

  const recentPlayCopy = {
    en: ["Recently played", "Games you opened recently", "Play again"],
    "zh-Hant": ["最近玩過", "最近開啟的遊戲", "再玩一次"],
    "zh-Hans": ["最近玩过", "最近打开的游戏", "再玩一次"],
    ja: ["最近遊んだゲーム", "最近開いたゲーム", "もう一度遊ぶ"],
    ko: ["최근 플레이", "최근 연 게임", "다시 플레이"],
    es: ["Jugados recientemente", "Juegos que abriste hace poco", "Jugar otra vez"],
    "pt-BR": ["Jogos recentes", "Jogos que você abriu recentemente", "Jogar novamente"],
    fr: ["Joués récemment", "Jeux ouverts récemment", "Rejouer"],
    de: ["Kürzlich gespielt", "Zuletzt geöffnete Spiele", "Erneut spielen"],
    it: ["Giocati di recente", "Giochi aperti di recente", "Gioca di nuovo"],
    ru: ["Недавно играли", "Недавно открытые игры", "Играть снова"],
    hi: ["हाल ही में खेले गए", "हाल ही में खोले गए गेम", "फिर से खेलें"],
    ar: ["لُعبت مؤخرًا", "ألعاب فتحتها مؤخرًا", "العب مجددًا"],
  };
  Object.entries(recentPlayCopy).forEach(([locale, [title, reason, action]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "recent_play.title": title,
      "recent_play.reason": reason,
      "recent_play.action": action,
    };
  });

  const extendedTopicCopy = {
    en: ["Card Games", "Block Puzzles", "Board Games"],
    "zh-Hant": ["紙牌遊戲", "方塊", "棋盤遊戲"],
    "zh-Hans": ["纸牌游戏", "方块", "棋盘游戏"],
    ja: ["カードゲーム", "ブロックパズル", "ボードゲーム"],
    ko: ["카드 게임", "블록 퍼즐", "보드게임"],
    es: ["Juegos de cartas", "Puzles de bloques", "Juegos de mesa"],
    "pt-BR": ["Jogos de cartas", "Quebra-cabeças de blocos", "Jogos de tabuleiro"],
    fr: ["Jeux de cartes", "Puzzles de blocs", "Jeux de plateau"],
    de: ["Kartenspiele", "Blockpuzzles", "Brettspiele"],
    it: ["Giochi di carte", "Puzzle a blocchi", "Giochi da tavolo"],
    ru: ["Карточные игры", "Головоломки с блоками", "Настольные игры"],
    hi: ["कार्ड गेम", "ब्लॉक पहेलियाँ", "बोर्ड गेम"],
    ar: ["ألعاب البطاقات", "ألغاز الكتل", "ألعاب الطاولة"],
  };
  Object.entries(extendedTopicCopy).forEach(([locale, [card, block, board]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "topic.card": card,
      "topic.block": block,
      "topic.board": board,
      "category.Card": card,
      "category.Block": block,
      "category.Board": board,
    };
  });

  const discoveryHeroCopy = {
    "en": "Small breaks.\nBig adventures.",
    "zh-Hant": "休息一下，\n展開大冒險。",
    "zh-Hans": "休息一下，\n展开大冒险。",
    "ja": "ひと休みに、\n大きな冒険を。",
    "ko": "잠깐의 휴식,\n커다란 모험.",
    "es": "Una pausa.\nUna gran aventura.",
    "pt-BR": "Uma pausa.\nGrandes aventuras.",
    "fr": "Petite pause.\nGrande aventure.",
    "de": "Kleine Pause.\nGroße Abenteuer.",
    "it": "Una pausa.\nGrandi avventure.",
    "ru": "Короткий отдых.\nБольшие приключения.",
    "hi": "छोटा सा विराम।\nबड़ा रोमांच।",
    "ar": "استراحة قصيرة.\nمغامرات كبيرة."
};
  Object.entries(discoveryHeroCopy).forEach(([locale, title]) => {
    dictionaries[locale]["discovery.hero_title"] = title;
  });

  const gameHallCopy = {
    en: ["Game sections", "Game World", "Adventures, puzzles and action", "Cards & Board", "Solitaire, card and board games", "Choose a card or board game", "Hot Topics Playground", "Fresh ideas, playful twists", "Jump into a playful new idea", "No Hot Topics games are playable right now."],
    "zh-Hant": ["遊戲館別", "遊戲世界", "冒險、益智與動作", "棋牌館", "接龍、紙牌與棋盤遊戲", "挑選一款棋牌遊戲", "熱梗遊樂場", "熱門靈感，趣味新玩法", "走進熱門靈感，玩點新花樣", "目前沒有可遊玩的熱梗遊戲。"],
    "zh-Hans": ["游戏馆别", "游戏世界", "冒险、益智与动作", "棋牌馆", "接龙、纸牌与棋盘游戏", "挑选一款棋牌游戏", "热梗游乐场", "热门灵感，趣味新玩法", "走进热门灵感，玩点新花样", "目前没有可游玩的热梗游戏。"],
    ja: ["ゲームセクション", "ゲームワールド", "冒険・パズル・アクション", "カード＆ボード", "ソリティア・カード・ボードゲーム", "カードやボードゲームを選ぼう", "話題のあそび場", "話題のアイデアを楽しくアレンジ", "話題のアイデアから新しい遊びを見つけよう", "現在プレイできる話題のゲームはありません。"],
    ko: ["게임 구역", "게임 월드", "모험, 퍼즐, 액션", "카드 & 보드", "솔리테어, 카드, 보드게임", "카드나 보드게임을 골라 보세요", "핫토픽 놀이터", "요즘 아이디어로 즐기는 색다른 게임", "새로운 발상으로 즐겁게 시작해 보세요", "지금은 플레이할 수 있는 핫토픽 게임이 없어요."],
    es: ["Secciones de juegos", "Mundo de juegos", "Aventuras, puzles y acción", "Cartas y mesa", "Solitarios, cartas y juegos de mesa", "Elige un juego de cartas o de mesa", "Patio de ideas populares", "Ideas actuales con un giro divertido", "Entra y prueba una idea diferente", "Ahora mismo no hay juegos de tendencias disponibles."],
    "pt-BR": ["Seções de jogos", "Mundo dos jogos", "Aventuras, quebra-cabeças e ação", "Cartas e tabuleiro", "Paciência, cartas e jogos de tabuleiro", "Escolha um jogo de cartas ou tabuleiro", "Playground de tendências", "Ideias atuais com um toque divertido", "Entre e experimente uma nova ideia", "No momento, não há jogos de tendências disponíveis."],
    fr: ["Espaces de jeux", "Monde des jeux", "Aventures, puzzles et action", "Cartes et plateau", "Patiences, cartes et jeux de plateau", "Choisissez un jeu de cartes ou de plateau", "Terrain de jeu des tendances", "Des idées du moment revisitées avec humour", "Entrez et découvrez une idée originale", "Aucun jeu tendance n’est jouable pour le moment."],
    de: ["Spielbereiche", "Spielewelt", "Abenteuer, Rätsel und Action", "Karten & Brett", "Solitär-, Karten- und Brettspiele", "Wähle ein Karten- oder Brettspiel", "Trendthemen-Spielplatz", "Aktuelle Ideen mit verspieltem Dreh", "Entdecke eine neue spielerische Idee", "Im Moment sind keine Trendthemen-Spiele spielbar."],
    it: ["Sezioni di gioco", "Mondo dei giochi", "Avventure, puzzle e azione", "Carte e tavolo", "Solitari, carte e giochi da tavolo", "Scegli un gioco di carte o da tavolo", "Parco delle idee del momento", "Spunti attuali con un tocco giocoso", "Entra e prova una nuova idea", "Al momento non ci sono giochi di tendenza disponibili."],
    ru: ["Разделы игр", "Мир игр", "Приключения, головоломки и экшен", "Карты и доска", "Пасьянсы, карточные и настольные игры", "Выберите карточную или настольную игру", "Игровая площадка трендов", "Свежие идеи с игривым поворотом", "Попробуйте новую игровую идею", "Сейчас нет доступных игр на актуальные темы."],
    hi: ["गेम अनुभाग", "गेम वर्ल्ड", "रोमांच, पहेलियाँ और एक्शन", "कार्ड और बोर्ड", "सॉलिटेयर, कार्ड और बोर्ड गेम", "कार्ड या बोर्ड गेम चुनें", "ट्रेंड्स का खेल का मैदान", "आज के विचारों में मज़ेदार नया मोड़", "एक नया मज़ेदार विचार आज़माएँ", "अभी खेलने के लिए कोई ट्रेंडिंग गेम उपलब्ध नहीं है।"],
    ar: ["أقسام الألعاب", "عالم الألعاب", "مغامرات وألغاز وأكشن", "البطاقات والطاولة", "سوليتير وبطاقات وألعاب طاولة", "اختر لعبة بطاقات أو لعبة طاولة", "ساحة الأفكار الرائجة", "أفكار جديدة بلمسة مرحة", "اكتشف فكرة لعب جديدة", "لا توجد ألعاب رائجة قابلة للعب حاليًا."],
  };
  Object.entries(gameHallCopy).forEach(([locale, [label, games, gamesNote, tabletop, tabletopNote, tabletopTitle, topics, topicsNote, topicsTitle, topicsEmpty]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "hall.label": label,
      "hall.games": games,
      "hall.games_note": gamesNote,
      "hall.tabletop": tabletop,
      "hall.tabletop_note": tabletopNote,
      "hall.tabletop_title": tabletopTitle,
      "hall.topics": topics,
      "hall.topics_note": topicsNote,
      "hall.topics_title": topicsTitle,
      "hall.topics_empty": topicsEmpty,
    };
  });

  const topicShortLabels = {
    en: "Topics", "zh-Hant": "熱梗", "zh-Hans": "热梗", ja: "話題", ko: "화제",
    es: "Temas", "pt-BR": "Temas", fr: "Tendances", de: "Themen", it: "Temi",
    ru: "Темы", hi: "विषय", ar: "موضوعات",
  };
  Object.entries(topicShortLabels).forEach(([locale, label]) => {
    dictionaries[locale]["hall.topics_short"] = label;
  });

  const topicPreviewCopy = {
    en: ["Topic Games", "Coming Soon"], "zh-Hant": ["熱梗遊戲", "敬請期待"],
    "zh-Hans": ["热梗游戏", "敬请期待"], ja: ["話題のゲーム", "近日公開"],
    ko: ["화제의 게임", "출시 예정"], es: ["Juegos de tendencias", "Próximamente"],
    "pt-BR": ["Jogos de tendências", "Em breve"], fr: ["Jeux tendance", "Bientôt"],
    de: ["Trendspiele", "Demnächst"], it: ["Giochi di tendenza", "Prossimamente"],
    ru: ["Игры на актуальные темы", "Скоро"], hi: ["ट्रेंडिंग गेम", "जल्द"],
    ar: ["ألعاب رائجة", "قريبًا"],
  };
  Object.entries(topicPreviewCopy).forEach(([locale, [title, preview]]) => {
    dictionaries[locale]["hall.topics_games_title"] = title;
    dictionaries[locale]["hall.topics_preview"] = preview;
  });

  const extendedCategoryCopy = {
    en: ["Action", "Animals", "Classic", "Word"],
    "zh-Hant": ["動作", "動物", "經典", "文字"],
    "zh-Hans": ["动作", "动物", "经典", "文字"],
    ja: ["アクション", "動物", "クラシック", "ワード"],
    ko: ["액션", "동물", "클래식", "단어"],
    es: ["Acción", "Animales", "Clásicos", "Palabras"],
    "pt-BR": ["Ação", "Animais", "Clássicos", "Palavras"],
    fr: ["Action", "Animaux", "Classique", "Mots"],
    de: ["Action", "Tiere", "Klassiker", "Wörter"],
    it: ["Azione", "Animali", "Classici", "Parole"],
    ru: ["Экшен", "Животные", "Классика", "Слова"],
    hi: ["एक्शन", "जानवर", "क्लासिक", "शब्द"],
    ar: ["أكشن", "حيوانات", "كلاسيكي", "كلمات"],
  };
  Object.entries(extendedCategoryCopy).forEach(([locale, [action, animal, classic, word]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "category.Action": action,
      "category.Animal": animal,
      "category.Classic": classic,
      "category.Word": word,
    };
  });

  const topicsCategoryCopy = {
    en: ["Casual", "Logic"],
    "zh-Hant": ["休閒", "邏輯"],
    "zh-Hans": ["休闲", "逻辑"],
    ja: ["カジュアル", "論理"],
    ko: ["캐주얼", "논리"],
    es: ["Casuales", "Lógica"],
    "pt-BR": ["Casual", "Lógica"],
    fr: ["Détente", "Logique"],
    de: ["Entspannt", "Logik"],
    it: ["Svago", "Logica"],
    ru: ["Казуальные", "Логика"],
    hi: ["हल्के-फुल्के", "तर्क"],
    ar: ["خفيفة", "منطق"],
  };
  Object.entries(topicsCategoryCopy).forEach(([locale, [casual, logic]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "category.Casual": casual,
      "category.Logic": logic,
    };
  });

  const extendedSkillCopy = {
    en: ["Timing", "Reaction"],
    "zh-Hant": ["時機", "反應"],
    "zh-Hans": ["时机", "反应"],
    ja: ["タイミング", "反応"],
    ko: ["타이밍", "반응"],
    es: ["Tiempo", "Reacción"],
    "pt-BR": ["Timing", "Reação"],
    fr: ["Timing", "Réaction"],
    de: ["Timing", "Reaktion"],
    it: ["Tempismo", "Reazione"],
    ru: ["Тайминг", "Реакция"],
    hi: ["समय-साधना", "प्रतिक्रिया"],
    ar: ["التوقيت", "رد الفعل"],
  };
  Object.entries(extendedSkillCopy).forEach(([locale, [timing, reaction]]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "skill.Timing": timing,
      "skill.Reaction": reaction,
    };
  });

  dictionaries["zh-Hant"] = {
    ...(dictionaries["zh-Hant"] || {}),
    "upcoming.title": "\u5373\u5c07\u63a8\u51fa",
  };
  dictionaries["zh-Hans"] = {
    ...(dictionaries["zh-Hans"] || {}),
    "upcoming.title": "\u5373\u5c06\u63a8\u51fa",
  };

  Object.entries(lifetimeStatsCopy).forEach(([locale, copy]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), ...copy };
  });
  Object.entries(upcomingReasonCountCopy).forEach(([locale, value]) => {
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "upcoming.reason_count": value,
    };
  });
  Object.entries(lobbyAriaCopy).forEach(([locale, copy]) => {
    const [gameFilters, libraryTabs, topicFilters, availabilityFilters, playerStatus, gameList] = copy;
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "aria.game_filters": gameFilters,
      "aria.library_tabs": libraryTabs,
      "aria.topic_filters": topicFilters,
      "aria.availability_filters": availabilityFilters,
      "aria.player_status": playerStatus,
      "aria.game_list": gameList,
    };
  });
  Object.entries(availabilityAriaCopy).forEach(([locale, copy]) => {
    const [all, playable, preview, allHint, playableHint, previewHint] = copy;
    dictionaries[locale] = {
      ...(dictionaries[locale] || {}),
      "availability.all": all,
      "availability.playable": playable,
      "availability.preview": preview,
      "availability_hint.all": allHint,
      "availability_hint.playable": playableHint,
      "availability_hint.preview": previewHint,
    };
  });

  // Lobby pagination is localized UI, not per-game copy or a catalog limit.
  const catalogPaginationCopy = {
    en: ["Show more games", "Showing {shown} of {total} games"],
    "zh-Hant": ["顯示更多遊戲", "已顯示 {shown}／{total} 款遊戲"],
    "zh-Hans": ["显示更多游戏", "已显示 {shown}／{total} 款游戏"],
    ja: ["もっとゲームを表示", "{total} 件中 {shown} 件を表示"],
    ko: ["게임 더 보기", "전체 {total}개 중 {shown}개 표시"],
    es: ["Mostrar más juegos", "Mostrando {shown} de {total} juegos"],
    "pt-BR": ["Mostrar mais jogos", "Exibindo {shown} de {total} jogos"],
    fr: ["Afficher plus de jeux", "{shown} jeux affichés sur {total}"],
    de: ["Weitere Spiele anzeigen", "{shown} von {total} Spielen angezeigt"],
    it: ["Mostra altri giochi", "Visualizzati {shown} giochi su {total}"],
    ru: ["Показать ещё игры", "Показано игр: {shown} из {total}"],
    hi: ["और गेम दिखाएँ", "{total} में से {shown} गेम दिखाए गए"],
    ar: ["عرض المزيد من الألعاب", "عرض {shown} من أصل {total} لعبة"],
  };
  Object.entries(catalogPaginationCopy).forEach(([locale, [more, showing]]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "catalog.show_more": more, "catalog.showing": showing };
  });

  Object.assign(dictionaries.en, {
    "general.site.kicker": "WeightPlay Block World",
    "general.play.kicker": "Pick up and play",
    "general.play.title": "Choose a game and jump in",
    "general.search.placeholder": "Search game titles or play styles...",
    "general.trust.kicker": "About the games",
    "general.trust.title": "Choose a game and start playing",
    "general.trust.body": "Browse block-style adventures, action and puzzle games, plus card and board games—all playable in your browser.",
    "general.trust.report": "Report a game or website issue",
    "general.trust.no_login.title": "No sign-in needed",
    "general.trust.no_login.body": "Open a game and start playing without creating an account.",
    "general.trust.local_progress.title": "Your library stays here",
    "general.trust.local_progress.body": "Recent games and favorites are saved on this device.",
    "general.trust.supportive.title": "Different ways to play",
    "general.trust.supportive.body": "Pick from adventures, puzzles, action, strategy, cards, and board games.",
    "general.trust.ad_separation.title": "Clear play space",
    "general.trust.ad_separation.body": "Display ads stay separate from game controls, rewards, and progress.",
    "general.skill_path.title": "Browse by play style",
    "general.skill_path.reason": "Find a game that fits your mood",
    "kids.back_general": "Back to General Lobby",
    "kids.portal.kicker": "Separate kids' game lobby",
    "kids.site.subtitle": "Choose an age group and find block-style puzzle, adventure, and casual games. No ads or sign-in.",
    "kids.search.placeholder": "Search games by name or activity...",
    "kids.promise.kicker": "WeightPlay Kids",
    "kids.promise.title": "Play without ads",
    "kids.promise.body": "Games in WeightPlay Kids open without display ads, pop-ups, or ad breaks.",
    "kids.promise.local": "Progress stays on this device",
    "kids.promise.no_account": "No account required",
    "kids.trust.kicker": "For parents",
    "kids.trust.title": "Choose by age, then pick a game",
    "kids.trust.body": "Browse the 3+, 6+, and 9+ groups, then choose a game from its cover.",
    "kids.trust.report": "Report a content or privacy concern",
    "kids.trust.no_login.title": "Age groups",
    "kids.trust.no_login.body": "Browse games grouped for ages 3+, 6+, and 9+.",
    "kids.trust.local_progress.title": "Block-style characters",
    "kids.trust.local_progress.body": "Meet WeightPlay's block-style animal characters in the games.",
    "kids.trust.supportive.title": "A mix of activities",
    "kids.trust.supportive.body": "Choose from puzzles, memory games, action, and adventures.",
    "kids.trust.ad_separation.title": "Contact us",
    "kids.trust.ad_separation.body": "Use the contact page to ask about a game or report a concern.",
    "kids.skill_path.title": "What would you like to play?",
    "kids.skill_path.reason": "Choose an activity you enjoy",
  });

  Object.assign(dictionaries["zh-Hant"], {
    "site.featured": "精選遊戲",
    "site.kicker": "方塊遊戲大廳",
    "topic.animal": "動物主題",
    "category.Animal Games": "動物主題",
    "stats.hero_games": "精選遊戲",
    "stats.collecting": "遊玩統計暫時無法顯示",
    "daily.title": "七日連續獎勵",
    "fresh_updates.title": "最近更新",
    "fresh_updates.reason": "看看有哪些新變化",
    "challenge_spotlight.reason": "進階玩法",
    "character_showcase.title": "WeightPlay 方塊夥伴",
    "character_showcase.reason": "認識登場角色",
    "character.spark_paw_fox.role": "跑得快，也很會閃避",
    "character.boom_mane_lion.role": "帶頭守住前線",
    "character.moss_shell_turtle.role": "穩穩擋住攻擊",
    "character.moon_cap_owl.role": "觀察局勢，找出策略",
    "character.bubble_fin_otter.role": "掌握水下行動時機",
    "character.gear_horn_rhino.role": "搭配裝備，強化隊伍",
    "general.site.kicker": "WeightPlay 方塊世界",
    "general.play.kicker": "打開就能玩",
    "general.play.title": "挑一款遊戲開始",
    "general.search.placeholder": "搜尋遊戲名稱或玩法……",
    "general.trust.kicker": "WeightPlay 方塊世界",
    "general.trust.title": "挑好遊戲，直接開玩",
    "general.trust.body": "從方塊冒險、動作與益智遊戲，到紙牌和棋盤對局，都能在瀏覽器中開始。",
    "general.trust.report": "回報遊戲或網站問題",
    "general.trust.no_login.title": "免登入",
    "general.trust.no_login.body": "打開遊戲即可開始，不必建立帳號。",
    "general.trust.local_progress.title": "本機收藏",
    "general.trust.local_progress.body": "最近玩過的遊戲和收藏會保存在這台裝置。",
    "general.trust.supportive.title": "多種玩法",
    "general.trust.supportive.body": "闖關、解謎、策略與經典牌局，都能在大廳挑選。",
    "general.trust.ad_separation.title": "遊戲操作清楚",
    "general.trust.ad_separation.body": "一般顯示廣告與遊戲操作、獎勵和進度區分開。",
    "general.skill_path.title": "依玩法挑選",
    "general.skill_path.reason": "找一款合胃口的遊戲",
    "kids.site.kicker": "挑一款喜歡的遊戲，開始玩！",
    "kids.site.subtitle": "依年齡挑選方塊世界裡的益智、冒險與休閒遊戲。無廣告、免登入，打開就能玩。",
    "kids.back_general": "返回一般大廳",
    "kids.portal.kicker": "獨立兒童遊戲大廳",
    "kids.portal.body": "進入獨立的 Kids 大廳，依 3+、6+、9+ 年齡挑選無廣告遊戲。",
    "kids.portal.action": "查看 Kids 遊戲",
    "kids.play.kicker": "先選年齡",
    "kids.age.minimum": "最低適齡年齡：{age}",
    "kids.play.title": "挑一款喜歡的遊戲",
    "kids.search.placeholder": "搜尋遊戲名稱或玩法……",
    "kids.promise.kicker": "WeightPlay Kids 遊玩說明",
    "kids.promise.title": "無廣告，安心玩",
    "kids.promise.body": "Kids 大廳的遊戲不會顯示廣告、彈窗，也不會在遊玩過程中插播廣告。",
    "kids.promise.local": "進度保存在這台裝置",
    "kids.promise.no_account": "不需要建立帳號",
    "kids.trust.kicker": "給家長的資訊",
    "kids.trust.title": "先選年齡，再挑遊戲",
    "kids.trust.body": "依 3+、6+、9+ 年齡分級瀏覽，從封面挑一款開始。",
    "kids.trust.report": "回報內容或隱私問題",
    "kids.trust.no_login.title": "年齡分級",
    "kids.trust.no_login.body": "依 3+、6+、9+ 分區查看遊戲。",
    "kids.trust.local_progress.title": "方塊動物夥伴",
    "kids.trust.local_progress.body": "在遊戲裡認識 WeightPlay 的方塊角色。",
    "kids.trust.supportive.title": "多種遊戲玩法",
    "kids.trust.supportive.body": "從益智、記憶到動作與冒險，挑選喜歡的挑戰。",
    "kids.trust.ad_separation.title": "家長聯絡管道",
    "kids.trust.ad_separation.body": "對遊戲內容有疑問，歡迎透過聯絡頁告訴我們。",
    "kids.skill_path.title": "想玩哪種挑戰？",
    "kids.skill_path.reason": "挑一種你喜歡的玩法",
    "discovery.hero_title": "走進方塊世界，\n開始一場新冒險。",
    "hall.label": "遊戲分類",
    "hall.games": "方塊世界",
    "hall.games_note": "冒險、動作、益智與策略遊戲",
    "hall.tabletop": "紙牌棋盤",
    "hall.tabletop_note": "接龍、紙牌、麻將與棋類遊戲",
    "hall.tabletop_title": "挑一款紙牌或棋盤遊戲",
  });

  const generalLobbyIntroCopy = {
    en: "Pick a free game and play in your browser on your phone or computer. No download needed.",
    "zh-Hant": "挑一款免費網頁遊戲，手機和電腦都能直接玩，免下載。",
    "zh-Hans": "挑一款免费网页游戏，手机和电脑都能直接玩，无需下载。",
    ja: "好きな無料ブラウザゲームを、スマホやPCですぐに遊べます。ダウンロードは不要です。",
    ko: "무료 웹게임을 골라 휴대폰이나 컴퓨터에서 바로 즐기세요. 다운로드가 필요 없습니다.",
    es: "Elige un juego gratuito y juega en el navegador de tu móvil u ordenador, sin descargar nada.",
    "pt-BR": "Escolha um jogo grátis e jogue no navegador do celular ou computador, sem baixar nada.",
    fr: "Choisissez un jeu gratuit et jouez dans le navigateur de votre téléphone ou de votre ordinateur, sans téléchargement.",
    de: "Wähle ein kostenloses Spiel und spiele direkt im Browser auf dem Handy oder Computer, ohne Download.",
    it: "Scegli un gioco gratuito e gioca nel browser del telefono o del computer, senza scaricare nulla.",
    ru: "Выберите бесплатную игру и играйте в браузере на телефоне или компьютере без скачивания.",
    hi: "कोई मुफ़्त गेम चुनें और फ़ोन या कंप्यूटर के ब्राउज़र में खेलें। डाउनलोड की ज़रूरत नहीं है।",
    ar: "اختر لعبة مجانية والعب مباشرة في متصفح هاتفك أو حاسوبك دون تنزيل.",
  };
  Object.entries(generalLobbyIntroCopy).forEach(([locale, intro]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "general.site.subtitle": intro };
  });

  const kidsLandingKeys = [
    "kids.site.kicker", "kids.back_general", "kids.play.kicker", "kids.play.title",
    "kids.promise.title", "kids.promise.body", "kids.promise.local", "kids.promise.no_account",
    "trust.kicker", "trust.title", "trust.body", "trust.report",
    "trust.no_login.title", "trust.no_login.body", "trust.local_progress.title", "trust.local_progress.body", "trust.supportive.title", "trust.supportive.body",
  ];
  const kidsLandingCopy = {
    "ko": [
      "게임을 골라 바로 시작하세요!", "일반 게임 대기실로 돌아가기", "나이 선택", "좋아하는 게임을 골라 보세요",
      "광고 없이 플레이", "WeightPlay Kids에는 화면 광고, 팝업, 중간 광고가 없습니다.", "진행 상황은 이 기기에 저장됩니다.", "계정이 필요하지 않습니다.",
      "보호자 안내", "짧게 즐기는 놀이와 연습", "무료로 시작할 수 있고 로그인이 필요 없습니다. 결과는 아이의 진행을 격려합니다.", "안전, 개인정보 또는 콘텐츠 문제 알리기",
      "로그인 필요 없음", "계정을 만들지 않고 시작할 수 있습니다.", "기기에 저장", "점수와 즐겨찾기는 이 기기에 남습니다.", "노력과 진행을 응원", "결과는 다른 아이와의 비교 없이 노력과 향상을 보여 줍니다.",
    ],
    "pt-BR": [
      "Escolha um jogo e comece!", "Voltar ao salão de jogos", "Escolha a idade", "Escolha um jogo de que você goste",
      "Jogue sem anúncios", "O WeightPlay Kids não exibe anúncios, pop-ups nem intervalos publicitários.", "O progresso fica neste dispositivo.", "Não é preciso criar uma conta.",
      "Para responsáveis", "Atividades curtas para aprender brincando", "Os jogos são gratuitos para começar e não exigem cadastro. Os resultados incentivam o progresso.", "Relatar uma questão de segurança, privacidade ou conteúdo",
      "Sem cadastro", "As crianças podem jogar sem criar uma conta.", "Progresso local", "Pontuações e favoritos ficam neste dispositivo.", "Incentivo ao progresso", "Os resultados destacam o esforço e a evolução.",
    ],
    "fr": [
      "Choisissez un jeu et commencez !", "Retour à l’accueil des jeux", "Choisissez l’âge", "Choisissez un jeu qui vous plaît",
      "Jouez sans publicité", "WeightPlay Kids ne diffuse ni publicité, ni fenêtre publicitaire, ni coupure publicitaire.", "La progression reste sur cet appareil.", "Aucun compte n’est nécessaire.",
      "Pour les parents", "De courtes activités pour apprendre en jouant", "Les jeux sont gratuits pour commencer et ne demandent pas de compte. Les résultats encouragent les progrès.", "Signaler un problème de sécurité, de confidentialité ou de contenu",
      "Sans inscription", "Les enfants peuvent jouer sans créer de compte.", "Progression sur cet appareil", "Les scores et les favoris restent sur cet appareil.", "Des résultats encourageants", "Les résultats mettent en avant les efforts et les progrès.",
    ],
    "de": [
      "Wähle ein Spiel und leg los!", "Zurück zur Spielübersicht", "Alter wählen", "Wähle ein Spiel, das dir gefällt",
      "Spielen ohne Werbung", "WeightPlay Kids zeigt keine Anzeigen, Werbe-Pop-ups oder Werbeunterbrechungen.", "Der Fortschritt bleibt auf diesem Gerät.", "Kein Konto erforderlich.",
      "Für Eltern", "Kurze Übungen, die Spaß machen", "Die Spiele lassen sich kostenlos und ohne Anmeldung starten. Die Ergebnisse ermutigen zum Weiterspielen.", "Ein Problem mit Sicherheit, Datenschutz oder Inhalten melden",
      "Keine Anmeldung", "Kinder können ohne Konto spielen.", "Fortschritt auf diesem Gerät", "Punktestände und Favoriten bleiben auf diesem Gerät.", "Ermutigende Ergebnisse", "Die Ergebnisse zeigen Einsatz und Fortschritt.",
    ],
    "it": [
      "Scegli un gioco e comincia!", "Torna alla pagina dei giochi", "Scegli l’età", "Scegli un gioco che ti piace",
      "Gioca senza pubblicità", "WeightPlay Kids non mostra annunci, pop-up o interruzioni pubblicitarie.", "I progressi restano su questo dispositivo.", "Non serve un account.",
      "Per i genitori", "Brevi attività per imparare giocando", "I giochi si avviano gratis e senza registrazione. I risultati incoraggiano i progressi.", "Segnala un problema di sicurezza, privacy o contenuti",
      "Nessuna registrazione", "I bambini possono giocare senza creare un account.", "Progressi sul dispositivo", "Punteggi e preferiti restano su questo dispositivo.", "Risultati incoraggianti", "I risultati valorizzano l’impegno e i progressi.",
    ],
    "ru": [
      "Выберите игру и начните!", "Вернуться к списку игр", "Выберите возраст", "Выберите игру по душе",
      "Играйте без рекламы", "В WeightPlay Kids нет рекламных баннеров, всплывающих окон и рекламных пауз.", "Прогресс сохраняется на этом устройстве.", "Аккаунт не нужен.",
      "Для родителей", "Короткие игровые занятия", "Игры запускаются бесплатно и без регистрации. Результаты помогают замечать свой прогресс.", "Сообщить о проблеме с безопасностью, конфиденциальностью или содержанием",
      "Без регистрации", "Дети могут играть без создания аккаунта.", "Прогресс на устройстве", "Очки и избранное хранятся на этом устройстве.", "Поддержка и прогресс", "Результаты отмечают старание и улучшения.",
    ],
    "hi": [
      "कोई गेम चुनें और खेलें!", "सभी गेम की सूची में लौटें", "उम्र चुनें", "अपनी पसंद का गेम चुनें",
      "बिना विज्ञापन खेलें", "WeightPlay Kids में बैनर विज्ञापन, पॉप-अप या विज्ञापन के लिए रुकावट नहीं होती।", "प्रगति इसी डिवाइस पर सहेजी जाती है।", "खाता बनाने की ज़रूरत नहीं है।",
      "अभिभावकों के लिए", "खेलते हुए थोड़ी देर अभ्यास", "गेम मुफ़्त शुरू होते हैं और साइन-इन नहीं माँगते। नतीजे बच्चों को अपनी प्रगति देखने में मदद करते हैं।", "सुरक्षा, निजता या सामग्री की समस्या बताएँ",
      "साइन-इन ज़रूरी नहीं", "बच्चे खाता बनाए बिना खेल सकते हैं।", "इसी डिवाइस पर प्रगति", "स्कोर और पसंदीदा गेम इसी डिवाइस पर रहते हैं।", "हौसला बढ़ाने वाले नतीजे", "नतीजे कोशिश और सुधार पर ध्यान देते हैं।",
    ],
    "ar": [
      "اختر لعبة وابدأ اللعب!", "العودة إلى قائمة الألعاب", "اختر العمر", "اختر لعبة تعجبك",
      "العب بلا إعلانات", "لا يعرض WeightPlay Kids إعلانات أو نوافذ منبثقة أو فواصل إعلانية.", "يُحفظ التقدم على هذا الجهاز.", "لا حاجة إلى إنشاء حساب.",
      "لأولياء الأمور", "أنشطة قصيرة للتدرّب باللعب", "يمكن بدء الألعاب مجانًا ومن دون تسجيل دخول. وتساعد النتائج الطفل على ملاحظة تقدّمه.", "أبلغ عن مشكلة في السلامة أو الخصوصية أو المحتوى",
      "لا حاجة لتسجيل الدخول", "يمكن للأطفال اللعب من دون إنشاء حساب.", "التقدم على الجهاز", "تُحفظ النقاط والألعاب المفضلة على هذا الجهاز.", "نتائج مشجّعة", "تُبرز النتائج الجهد والتحسّن.",
    ],
  };
  for (const [locale, values] of Object.entries(kidsLandingCopy)) {
    kidsLandingKeys.forEach((key, index) => { dictionaries[locale][key] ??= values[index]; });
  }

  const kidsAgeCopy = {
    en: ["Minimum suitable age: {age}", "Recommended age group: {age}", "Min {age}", "Group", "Independent play from {age}; younger children may play with adult help.", "Solo {age}"],
    "zh-Hant": ["最低適齡年齡：{age}", "推薦年齡組：{age}", "最低 {age}", "推薦", "建議 {age} 以上獨立遊玩；年幼孩子可由成人讀題陪玩。", "獨立 {age}"],
    "zh-Hans": ["最低适宜年龄：{age}", "推荐年龄组：{age}", "最低 {age}", "推荐", "建议 {age} 以上独立游玩；年幼孩子可由成人读题陪玩。", "独立 {age}"],
    ja: ["対象年齢の目安：{age}", "おすすめ年齢グループ：{age}", "最小 {age}", "おすすめ", "一人で遊ぶ場合は{age}以上。小さな子は大人がヒントを読み上げて一緒に遊べます。", "一人 {age}"],
    ko: ["최소 권장 연령: {age}", "추천 연령대: {age}", "최소 {age}", "추천", "혼자 플레이는 {age} 이상 권장합니다. 어린이는 어른이 단서를 읽어 주며 함께 할 수 있습니다.", "혼자 {age}"],
    es: ["Edad mínima adecuada: {age}", "Grupo de edad recomendado: {age}", "Mín. {age}", "Grupo", "Juego independiente desde {age}; los más pequeños pueden jugar con ayuda adulta.", "Solo {age}"],
    "pt-BR": ["Idade mínima adequada: {age}", "Faixa etária recomendada: {age}", "Mín. {age}", "Grupo", "Jogo independente a partir de {age}; crianças menores podem jogar com ajuda de um adulto.", "Sozinho {age}"],
    fr: ["Âge minimum conseillé : {age}", "Groupe d’âge recommandé : {age}", "Min. {age}", "Groupe", "Jeu autonome dès {age} ; les plus jeunes peuvent jouer avec l’aide d’un adulte.", "Seul {age}"],
    de: ["Mindestalter: {age}", "Empfohlene Altersgruppe: {age}", "Min. {age}", "Gruppe", "Allein spielen ab {age}; jüngere Kinder können mit Hilfe eines Erwachsenen mitspielen.", "Allein {age}"],
    it: ["Età minima consigliata: {age}", "Fascia d’età consigliata: {age}", "Min. {age}", "Gruppo", "Gioco autonomo dai {age}; i più piccoli possono giocare con l’aiuto di un adulto.", "Da soli {age}"],
    ru: ["Минимальный подходящий возраст: {age}", "Рекомендуемая возрастная группа: {age}", "Мин. {age}", "Группа", "Самостоятельная игра с {age}; младшим детям может помочь взрослый.", "Самостоятельно {age}"],
    hi: ["न्यूनतम उपयुक्त आयु: {age}", "सुझाया गया आयु समूह: {age}", "न्यूनतम {age}", "समूह", "अकेले खेलने के लिए {age}+; छोटे बच्चे वयस्क की मदद से खेल सकते हैं।", "अकेले {age}"],
    ar: ["الحد الأدنى للعمر المناسب: {age}", "الفئة العمرية المقترحة: {age}", "الحد الأدنى {age}", "مقترحة", "اللعب المستقل من عمر {age}؛ ويمكن للأطفال الأصغر اللعب بمساعدة شخص بالغ.", "مستقل {age}"],
  };
  Object.entries(kidsAgeCopy).forEach(([locale, [minimum, recommended, minimumShort, group, independent, independentShort]]) => {
    dictionaries[locale] = { ...(dictionaries[locale] || {}), "kids.age.minimum": minimum, "kids.age.recommended": recommended, "kids.age.minimumShort": minimumShort, "kids.age.group": group, "kids.age.independent": independent, "kids.age.independentShort": independentShort };
  });

  function simplifyChineseText(value) {
    if (typeof value !== "string" || !value) return value;
    // A routed game's approved title is already localized-exact. Preserve
    // that token when the legacy bridge converts surrounding ordinary copy.
    // Build-time callers have no window and retain the original conversion.
    const gameId = typeof window !== "undefined" ? window.location?.pathname?.match(/\/games\/([^/]+)/)?.[1] : "";
    const names = typeof window !== "undefined" ? window.WEIGHTPLAY_GAME_TITLES?.[gameId] : null;
    const exactTitle = names?.__localizedExact === true && typeof names["zh-Hans"] === "string" ? names["zh-Hans"] : "";
    return (exactTitle ? value.split(exactTitle) : [value]).map((part) => {
      let output = part;
      zhHansPhraseMap.forEach(([source, replacement]) => {
        output = output.replaceAll(source, replacement);
      });
      return Array.from(output, (character) => zhHansCharMap[character] || character).join("");
    }).join(exactTitle);
  }

  function simplifyChineseValue(value) {
    if (typeof value === "string") return simplifyChineseText(value);
    if (Array.isArray(value)) return value.map(simplifyChineseValue);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, simplifyChineseValue(entry)]));
  }

  function interpolate(value, params) {
    return Object.entries(params || {}).reduce((text, [key, replacement]) => {
      return text.replaceAll(`{${key}}`, String(replacement));
    }, value);
  }

  function t(key, params) {
    const dictionary = dictionaries[currentLocale] || dictionaries[fallbackLocale] || {};
    const fallback = dictionaries[fallbackLocale] || {};
    return interpolate(dictionary[key] || fallback[key] || key, params);
  }

  function getLocalized(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value;
    return value[currentLocale] || value[fallbackLocale] || Object.values(value)[0] || "";
  }

  function setLocale(locale, options = {}) {
    if (!supportedLocales.includes(locale)) return;
    if (locale === currentLocale) return;
    const navigate = options.navigate !== false;
    const dispatch = options.dispatch !== false;
    try {
      localStorage.setItem(localeKey, locale);
    } catch {
      // Locale storage is optional.
    }
    const nextPath = localizedPath(locale, `${window.location.pathname}${window.location.search}${window.location.hash}`);
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.WonderAnalytics?.track("locale_change", { locale, route: nextPath });
    const canUseLocaleRoute = /^https?:$/i.test(window.location.protocol);
    if (navigate && config.useLocaleRoutes !== false && canUseLocaleRoute && nextPath !== currentPath && typeof window.location.assign === "function") {
      window.location.assign(nextPath);
      return;
    }
    currentLocale = locale;
    document.documentElement.lang = locale;
    if (dispatch) window.dispatchEvent(new CustomEvent("wonder:locale-change", { detail: { locale, legacyLocale: legacyLocale(locale) } }));
  }

  function locale() {
    return legacyLocale(currentLocale);
  }

  function legacyLocale(value = currentLocale) {
    return value === "zh-Hans" ? "zh-Hant" : value;
  }

  function actualLocale() {
    return currentLocale;
  }

  function localizeLegacyText(value) {
    return currentLocale === "zh-Hans" ? simplifyChineseText(value) : value;
  }

  const translatedTextNodes = new Map();
  const translatedAttributes = new Map();
  const translatedAttributeNames = ["aria-label", "title", "placeholder", "content", "alt"];

  function translateTextNode(node) {
    if (!node?.parentElement || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(node.parentElement.tagName)) return;
    if (node.parentElement.tagName === "TITLE" && document.head.dataset.wpSearchLocale === currentLocale) return;
    if (node.parentElement.getAttribute("data-wp-game-summary") === currentLocale) return;
    // Locale names are self-identifying labels and must keep the approved
    // spelling in every language selector, including Simplified Chinese.
    if (node.parentElement.tagName === "OPTION" && node.parentElement.closest("select")) return;
    const previousSource = translatedTextNodes.get(node);
    if (previousSource !== undefined && node.data === simplifyChineseText(previousSource)) return;
    const source = node.data;
    const translated = simplifyChineseText(source);
    if (translated === source) return;
    translatedTextNodes.set(node, source);
    node.data = translated;
  }

  function translateElementAttributes(element) {
    if (!(element instanceof Element)) return;
    if (element.getAttribute("data-runtime-localize-attributes") === "off") return;
    if (element.tagName === "META" && element.parentElement === document.head
      && document.head.dataset.wpSearchLocale === currentLocale) return;
    translatedAttributeNames.forEach((name) => {
      if (!element.hasAttribute(name)) return;
      const records = translatedAttributes.get(element) || new Map();
      const previousSource = records.get(name);
      const current = element.getAttribute(name) || "";
      if (previousSource !== undefined && current === simplifyChineseText(previousSource)) return;
      const translated = simplifyChineseText(current);
      if (translated === current) return;
      records.set(name, current);
      translatedAttributes.set(element, records);
      element.setAttribute(name, translated);
    });
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) translateTextNode(root);
    if (root.nodeType === Node.ELEMENT_NODE) translateElementAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
      else translateElementAttributes(node);
    }
  }

  function restoreTranslatedDom() {
    translatedTextNodes.forEach((source, node) => {
      if (node.isConnected && node.data === simplifyChineseText(source)) node.data = source;
    });
    translatedTextNodes.clear();
    translatedAttributes.forEach((records, element) => {
      if (!element.isConnected) return;
      records.forEach((source, name) => {
        if (element.getAttribute(name) === simplifyChineseText(source)) element.setAttribute(name, source);
      });
    });
    translatedAttributes.clear();
  }

  function syncLocaleCompatibility() {
    if (document.documentElement.lang !== currentLocale) document.documentElement.lang = currentLocale;
    document.documentElement.dir = currentLocale === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.weightPlayLocale = currentLocale;
    document.querySelectorAll("select").forEach((select) => {
      const isLanguageSelect = select.querySelector('option[value="en"]') &&
        (select.id.toLowerCase().includes("locale") || select.id.toLowerCase().includes("language") || select.closest(".language-picker") || select.getAttribute("aria-label")?.toLowerCase() === "language");
      if (isLanguageSelect) {
        const options = new Map(Array.from(select.options, (option) => [option.value, option]));
        Array.from(select.options).forEach((option) => {
          if (!supportedLocales.includes(option.value)) option.remove();
        });
        supportedLocales.forEach((locale, index) => {
          const option = options.get(locale) || document.createElement("option");
          if (option.value !== locale) option.value = locale;
          const label = localeLabels[locale] || locale;
          if (option.textContent !== label) option.textContent = label;
          const current = select.options[index];
          if (current !== option) select.insertBefore(option, current || null);
        });
      }
      if (select.value !== currentLocale && select.querySelector(`option[value="${currentLocale}"]`)) select.value = currentLocale;
    });
    if (currentLocale === "zh-Hans") translateTree(document.documentElement);
    else restoreTranslatedDom();
  }

  function localizeInternalLinks(root = document) {
    if (!/^https?:$/i.test(window.location.protocol)) return;
    root.querySelectorAll?.("a[href]").forEach((anchor) => {
      const raw = anchor.getAttribute("href") || "";
      if (!raw || raw.startsWith("#") || /^(?:mailto:|tel:|javascript:)/i.test(raw)) return;
      let url;
      try { url = new URL(raw, document.baseURI); } catch { return; }
      if (url.origin !== window.location.origin) return;
      const path = url.pathname;
      // The lobby builds this same-page shortcut from the current filter URL.
      if (url.hash === "#catalogHeading" && path === window.location.pathname
          && url.search === window.location.search && anchor.classList.contains("catalog-jump")) return;
      const isLocalizedSurface = path === "/" || path === "/kids/" || /^\/(?:en|zh-tw|zh-cn|ja|ko|es|pt-br|fr|de|it|ru|hi|ar)\/(?:kids\/)?$/i.test(path) || /^\/(?:en|zh-tw|zh-cn|ja|ko|es|pt-br|fr|de|it|ru|hi|ar)\/games\/[a-z0-9-]+\/$/i.test(path) || /^\/games\/[a-z0-9-]+\/$/i.test(path);
      if (!isLocalizedSurface) return;
      // The Castle runtime uses this one lobby fragment to open its world.
      // Keep the general localizedPath query/fragment allowlist unchanged.
      const castleLobby = url.hash === "#castle" && (path === "/" || /^\/(?:en|zh-tw|zh-cn|ja|ko|es|pt-br|fr|de|it|ru|hi|ar)\/$/i.test(path));
      const localized = localizedPath(currentLocale, `${path}${url.search}${url.hash}`);
      anchor.href = new URL(localized + (castleLobby ? "#castle" : ""), window.location.origin).href;
    });
  }

  function installCanvasLocaleBridge() {
    const prototype = window.CanvasRenderingContext2D?.prototype;
    if (!prototype || prototype.__weightPlayZhHansBridge) return;
    ["fillText", "strokeText", "measureText"].forEach((method) => {
      const original = prototype[method];
      if (typeof original !== "function") return;
      prototype[method] = function (value, ...args) {
        return original.call(this, localizeLegacyText(value), ...args);
      };
    });
    Object.defineProperty(prototype, "__weightPlayZhHansBridge", { value: true });
  }

  function syncStandardMainStartLabels() {
    document.querySelectorAll("[data-wp-main-start], #mainStartBtn, #startBtn, #startGameBtn, #showStageBtn, #wonderMainStart").forEach((node) => {
      if (node.closest?.('[data-runtime-localize="off"]')) return;
      const rect = node.getBoundingClientRect();
      const style = window.getComputedStyle(node);
      const active = style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      if (!active) return;
      const label = t("game.start");
      if (node.textContent.trim() !== label) node.textContent = label;
    });
  }

  document.documentElement.lang = currentLocale;
  document.documentElement.dir = currentLocale === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.weightPlayLocale = currentLocale;

  window.WonderI18n = {
    t,
    getLocalized,
    locale,
    actualLocale,
    legacyLocale,
    setLocale,
    simplifyChineseText,
    simplifyChineseValue,
    localizeLegacyText,
    supportedLocales,
    localeLabels,
    fallbackLocale,
    localeFromPath,
    localizedPath,
    localeSegment(locale = currentLocale) { return localeSegments[locale] || localeSegments.en; },
  };

  window.dispatchEvent(new Event("wonder:i18n-ready"));

  function initializeLocaleDom() {
    installCanvasLocaleBridge();
    syncLocaleCompatibility();
    window.setTimeout(syncLocaleCompatibility, 250);
    window.setTimeout(syncLocaleCompatibility, 1000);
    localizeInternalLinks();
    window.setTimeout(syncStandardMainStartLabels, 0);
    const observer = new MutationObserver(() => window.setTimeout(syncStandardMainStartLabels, 0));
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    const localeBridgeObserver = new MutationObserver((records) => {
      window.setTimeout(() => localizeInternalLinks(), 0);
      if (currentLocale !== "zh-Hans") return;
      records.forEach((record) => {
        if (record.type === "characterData") translateTextNode(record.target);
        else if (record.type === "attributes") translateElementAttributes(record.target);
        else record.addedNodes.forEach(translateTree);
      });
      if (document.documentElement.lang !== currentLocale) document.documentElement.lang = currentLocale;
      window.setTimeout(syncLocaleCompatibility, 0);
      window.setTimeout(() => localizeInternalLinks(), 0);
    });
    localeBridgeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang", ...translatedAttributeNames],
      childList: true,
      characterData: true,
      subtree: true,
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeLocaleDom, { once: true });
  } else {
    initializeLocaleDom();
  }
  window.addEventListener("wonder:locale-change", () => {
    window.setTimeout(syncStandardMainStartLabels, 0);
    window.setTimeout(syncLocaleCompatibility, 0);
    window.setTimeout(() => localizeInternalLinks(), 0);
  });
})();
