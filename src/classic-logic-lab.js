(function () {
  "use strict";
  /* WP-GAME-ANALYTICS-ADAPTER */
  // Only replayable lifecycle signals live here; all metrics/timers/GA4 stay shared.
  const __wpMeasurement = { screen: null, roundKey: null, started: false, ended: false, restart: false, outcome: "complete" };
  const __wpReadMeasurement = () => ({ ...__wpMeasurement,
    screen: ((__wpMeasurement.screen) === "battle" && (__wpMeasurement.ended)) ? null : (__wpMeasurement.screen), ended: Boolean(__wpMeasurement.ended), outcome: __wpMeasurement.outcome,
    paused: Boolean(app?.paused || app?.suspended), node: app?.battle || document.body,
    activityMode: "input", idleSeconds: 300
  });
  function __wpNotifyMeasurement() { try { window.WonderAnalytics?.game?.observeState(__wpReadMeasurement); } catch { /* Optional telemetry. */ } }
  function __wpReopenMeasurement() {
    if (!__wpMeasurement.ended || !app?.battle || app.battle.hidden || !app.result.hidden) return;
    __wpMeasurement.ended = false;
    __wpMeasurement.started = true;
    __wpMeasurement.screen = "battle";
    __wpMeasurement.reopenKey = {};
    __wpMeasurement.resumed = true;
    __wpMeasurement.restart = false;
    __wpNotifyMeasurement();
  }
  // Explicit authored replay actions count only when a new round was actually created.
  function __wpReplayStart(action) {
    const previous = __wpMeasurement.roundKey, value = action();
    if (__wpMeasurement.roundKey !== previous) { __wpMeasurement.restart = true; __wpNotifyMeasurement(); }
    return value;
  }
  window.addEventListener("weightplay:analytics-ready", __wpNotifyMeasurement);
  __wpNotifyMeasurement();


  const LOCALES = ["en", "zh-Hant", "zh-Hans", "ja", "ko", "es", "pt-BR", "fr", "de", "it", "ru", "hi", "ar"];
  const ROUTE_LOCALES = { en: "en", "zh-tw": "zh-Hant", "zh-cn": "zh-Hans", ja: "ja", ko: "ko", es: "es", "pt-br": "pt-BR", fr: "fr", de: "de", it: "it", ru: "ru", hi: "hi", ar: "ar" };
  const LOCALE_ROUTE_SEGMENTS = Object.fromEntries(Object.entries(ROUTE_LOCALES).map(([segment, locale]) => [locale, segment]));
  const LOCALE_SELECTION_PATH_KEY = "classicLogicLocaleSelectionPath";
  const LOCALE_SELECTION_VALUE_KEY = "classicLogicLocaleSelectionValue";
  const localeLabels = { en: "English", "zh-Hant": "繁體中文", "zh-Hans": "简体中文", ja: "日本語", ko: "한국어", es: "Español", "pt-BR": "Português", fr: "Français", de: "Deutsch", it: "Italiano", ru: "Русский", hi: "हिन्दी", ar: "العربية" };
  const shared = {
    en: { settings: "Settings", sound: "Sound", on: "On", off: "Off", language: "Language", preview: "Owner Preview · Not public", start: "Start Game", back: "Back to WeightPlay", menu: "Menu", replay: "Replay", reset: "New Puzzle", hint: "Hint", undo: "Undo", moves: "Moves", time: "Time", goal: "Goal", how: "How to play", ready: "Choose a level and start.", solved: "Puzzle solved!", failed: "Try again and read the board.", win: "You cleared it!", lose: "Round over", close: "Close", easy: "Easy", medium: "Medium", hard: "Hard", submit: "Submit", clear: "Clear", rotate: "Rotate", place: "Place", readyFleet: "Ready Fleet", choose: "Choose", player: "You", opponent: "Opponent", selectSource: "Select a source", selectTarget: "Select a destination", noMoves: "No legal moves remain.", turn: "Your turn", thinking: "Thinking…", score: "Score", level: "Level", flagMode: "Flag mode", revealMode: "Reveal mode", codePick: "Pick a color", correct: "Correct", near: "Near", hit: "Hit", miss: "Miss", sunk: "Sunk", placeShip: "Place your ship", attack: "Choose a target", noRepeat: "Choose an open water cell." },
    "zh-Hant": { settings: "設定", sound: "音效", on: "開", off: "關", language: "語言", preview: "Owner Preview · 尚未公開", start: "開始遊戲", back: "返回 WeightPlay", menu: "選單", replay: "再玩一次", reset: "新謎題", hint: "提示", undo: "還原", moves: "步數", time: "時間", goal: "目標", how: "玩法提示", ready: "選擇難度後開始。", solved: "謎題完成！", failed: "再試一次，先讀懂盤面。", win: "你成功破解了！", lose: "回合結束", close: "關閉", easy: "簡單", medium: "中等", hard: "困難", submit: "送出", clear: "清除", rotate: "旋轉", place: "放置", readyFleet: "艦隊就位", choose: "選擇", player: "你", opponent: "對手", selectSource: "選擇起點", selectTarget: "選擇目標", noMoves: "沒有合法步可走。", turn: "你的回合", thinking: "思考中…", score: "分數", level: "難度", flagMode: "插旗模式", revealMode: "翻開模式", codePick: "選擇顏色", correct: "位置正確", near: "顏色正確", hit: "命中", miss: "未命中", sunk: "擊沉", placeShip: "配置你的船艦", attack: "選擇攻擊座標", noRepeat: "請選擇尚未攻擊的海域。" },
    "zh-Hans": { settings: "设置", sound: "音效", on: "开", off: "关", language: "语言", preview: "Owner Preview · 尚未公开", start: "开始游戏", back: "返回 WeightPlay", menu: "菜单", replay: "再玩一次", reset: "新谜题", hint: "提示", undo: "撤销", moves: "步数", time: "时间", goal: "目标", how: "玩法提示", ready: "选择难度后开始。", solved: "谜题完成！", failed: "再试一次，先读懂盘面。", win: "你成功破解了！", lose: "回合结束", close: "关闭", easy: "简单", medium: "中等", hard: "困难", submit: "提交", clear: "清除", rotate: "旋转", place: "放置", readyFleet: "舰队就位", choose: "选择", player: "你", opponent: "对手", selectSource: "选择起点", selectTarget: "选择目标", noMoves: "没有合法步可走。", turn: "你的回合", thinking: "思考中…", score: "分数", level: "难度", flagMode: "插旗模式", revealMode: "翻开模式", codePick: "选择颜色", correct: "位置正确", near: "颜色正确", hit: "命中", miss: "未命中", sunk: "击沉", placeShip: "配置你的船舰", attack: "选择攻击坐标", noRepeat: "请选择尚未攻击的海域。" },
    ja: { settings: "設定", sound: "サウンド", on: "オン", off: "オフ", language: "言語", preview: "Owner Preview · 未公開", start: "ゲーム開始", back: "WeightPlay に戻る", menu: "メニュー", replay: "もう一度", reset: "新しいパズル", hint: "ヒント", undo: "元に戻す", moves: "手数", time: "時間", goal: "目標", how: "遊び方", ready: "難易度を選んで開始します。", solved: "クリア！", failed: "もう一度、盤面を読みましょう。", win: "解けました！", lose: "ラウンド終了", close: "閉じる", easy: "初級", medium: "中級", hard: "上級", submit: "決定", clear: "消去", rotate: "回転", place: "配置", readyFleet: "艦隊を準備", choose: "選択", player: "あなた", opponent: "相手", selectSource: "始点を選択", selectTarget: "移動先を選択", noMoves: "合法手がありません。", turn: "あなたの番", thinking: "考え中…", score: "スコア", level: "難易度", flagMode: "旗モード", revealMode: "開くモード", codePick: "色を選ぶ", correct: "位置一致", near: "色一致", hit: "命中", miss: "外れ", sunk: "撃沈", placeShip: "艦船を配置", attack: "座標を攻撃", noRepeat: "未攻撃の海域を選んでください。" },
    ko: { settings: "설정", sound: "소리", on: "켜짐", off: "꺼짐", language: "언어", preview: "Owner Preview · 공개 전", start: "게임 시작", back: "WeightPlay로 돌아가기", menu: "메뉴", replay: "다시 하기", reset: "새 퍼즐", hint: "힌트", undo: "되돌리기", moves: "이동", time: "시간", goal: "목표", how: "플레이 방법", ready: "난이도를 고르고 시작하세요.", solved: "퍼즐 완료!", failed: "보드를 읽고 다시 도전하세요.", win: "클리어했습니다!", lose: "라운드 종료", close: "닫기", easy: "쉬움", medium: "보통", hard: "어려움", submit: "제출", clear: "지우기", rotate: "회전", place: "배치", readyFleet: "함대 준비", choose: "선택", player: "나", opponent: "상대", selectSource: "출발지 선택", selectTarget: "목적지 선택", noMoves: "가능한 수가 없습니다.", turn: "내 차례", thinking: "생각 중…", score: "점수", level: "난이도", flagMode: "깃발 모드", revealMode: "열기 모드", codePick: "색상 선택", correct: "위치 일치", near: "색상 일치", hit: "명중", miss: "빗나감", sunk: "침몰", placeShip: "배를 배치하세요", attack: "좌표를 공격하세요", noRepeat: "아직 공격하지 않은 칸을 고르세요." },
    es: { settings: "Ajustes", sound: "Sonido", on: "Activado", off: "Desactivado", language: "Idioma", preview: "Owner Preview · No público", start: "Empezar", back: "Volver a WeightPlay", menu: "Menú", replay: "Repetir", reset: "Nuevo puzzle", hint: "Pista", undo: "Deshacer", moves: "Movimientos", time: "Tiempo", goal: "Objetivo", how: "Cómo jugar", ready: "Elige una dificultad y empieza.", solved: "¡Puzzle resuelto!", failed: "Lee el tablero y vuelve a intentarlo.", win: "¡Lo has conseguido!", lose: "Fin de la ronda", close: "Cerrar", easy: "Fácil", medium: "Media", hard: "Difícil", submit: "Enviar", clear: "Borrar", rotate: "Girar", place: "Colocar", readyFleet: "Flota lista", choose: "Elegir", player: "Tú", opponent: "Rival", selectSource: "Elige un origen", selectTarget: "Elige un destino", noMoves: "No quedan movimientos legales.", turn: "Tu turno", thinking: "Pensando…", score: "Puntuación", level: "Nivel", flagMode: "Modo bandera", revealMode: "Modo revelar", codePick: "Elige un color", correct: "Posición correcta", near: "Color correcto", hit: "Impacto", miss: "Agua", sunk: "Hundido", placeShip: "Coloca tus barcos", attack: "Elige un objetivo", noRepeat: "Elige una casilla de agua sin atacar." },
    "pt-BR": { settings: "Configurações", sound: "Som", on: "Ligado", off: "Desligado", language: "Idioma", preview: "Owner Preview · Não público", start: "Começar", back: "Voltar ao WeightPlay", menu: "Menu", replay: "Jogar de novo", reset: "Novo quebra-cabeça", hint: "Dica", undo: "Desfazer", moves: "Movimentos", time: "Tempo", goal: "Objetivo", how: "Como jogar", ready: "Escolha uma dificuldade e comece.", solved: "Quebra-cabeça resolvido!", failed: "Leia o tabuleiro e tente outra vez.", win: "Você conseguiu!", lose: "Fim da rodada", close: "Fechar", easy: "Fácil", medium: "Médio", hard: "Difícil", submit: "Enviar", clear: "Limpar", rotate: "Girar", place: "Colocar", readyFleet: "Frota pronta", choose: "Escolher", player: "Você", opponent: "Oponente", selectSource: "Escolha a origem", selectTarget: "Escolha o destino", noMoves: "Não há movimentos legais.", turn: "Sua vez", thinking: "Pensando…", score: "Pontuação", level: "Nível", flagMode: "Modo bandeira", revealMode: "Modo revelar", codePick: "Escolha uma cor", correct: "Posição certa", near: "Cor certa", hit: "Acerto", miss: "Água", sunk: "Afundado", placeShip: "Posicione seus navios", attack: "Escolha um alvo", noRepeat: "Escolha uma casa ainda não atacada." },
    fr: { settings: "Réglages", sound: "Son", on: "Activé", off: "Désactivé", language: "Langue", preview: "Owner Preview · Non public", start: "Commencer", back: "Retour à WeightPlay", menu: "Menu", replay: "Rejouer", reset: "Nouveau puzzle", hint: "Indice", undo: "Annuler", moves: "Coups", time: "Temps", goal: "But", how: "Comment jouer", ready: "Choisissez une difficulté et commencez.", solved: "Puzzle terminé !", failed: "Relisez le plateau et réessayez.", win: "C'est gagné !", lose: "Fin de la manche", close: "Fermer", easy: "Facile", medium: "Moyen", hard: "Difficile", submit: "Valider", clear: "Effacer", rotate: "Tourner", place: "Placer", readyFleet: "Flotte prête", choose: "Choisir", player: "Vous", opponent: "Adversaire", selectSource: "Choisissez un départ", selectTarget: "Choisissez une destination", noMoves: "Aucun coup légal.", turn: "À vous", thinking: "Réflexion…", score: "Score", level: "Niveau", flagMode: "Mode drapeau", revealMode: "Mode révélation", codePick: "Choisissez une couleur", correct: "Bonne position", near: "Bonne couleur", hit: "Touché", miss: "À l'eau", sunk: "Coulé", placeShip: "Placez vos navires", attack: "Choisissez une cible", noRepeat: "Choisissez une case d'eau intacte." },
    de: { settings: "Einstellungen", sound: "Ton", on: "An", off: "Aus", language: "Sprache", preview: "Owner Preview · Nicht öffentlich", start: "Spiel starten", back: "Zurück zu WeightPlay", menu: "Menü", replay: "Nochmal", reset: "Neues Rätsel", hint: "Tipp", undo: "Rückgängig", moves: "Züge", time: "Zeit", goal: "Ziel", how: "So wird gespielt", ready: "Wähle eine Schwierigkeit und starte.", solved: "Rätsel gelöst!", failed: "Lies das Brett und versuche es erneut.", win: "Geschafft!", lose: "Runde beendet", close: "Schließen", easy: "Leicht", medium: "Mittel", hard: "Schwer", submit: "Senden", clear: "Löschen", rotate: "Drehen", place: "Platzieren", readyFleet: "Flotte bereit", choose: "Wählen", player: "Du", opponent: "Gegner", selectSource: "Start wählen", selectTarget: "Ziel wählen", noMoves: "Keine legalen Züge mehr.", turn: "Du bist dran", thinking: "Denkt nach…", score: "Punktzahl", level: "Stufe", flagMode: "Flaggenmodus", revealMode: "Aufdecken", codePick: "Farbe wählen", correct: "Position richtig", near: "Farbe richtig", hit: "Treffer", miss: "Wasser", sunk: "Versenkt", placeShip: "Platziere deine Schiffe", attack: "Wähle ein Ziel", noRepeat: "Wähle ein noch nicht angegriffenes Feld." },
    it: { settings: "Impostazioni", sound: "Suono", on: "Attivo", off: "Disattivo", language: "Lingua", preview: "Owner Preview · Non pubblico", start: "Inizia", back: "Torna a WeightPlay", menu: "Menu", replay: "Rigioca", reset: "Nuovo puzzle", hint: "Suggerimento", undo: "Annulla", moves: "Mosse", time: "Tempo", goal: "Obiettivo", how: "Come si gioca", ready: "Scegli una difficoltà e inizia.", solved: "Puzzle risolto!", failed: "Leggi la tavola e riprova.", win: "Ce l'hai fatta!", lose: "Fine del round", close: "Chiudi", easy: "Facile", medium: "Media", hard: "Difficile", submit: "Invia", clear: "Cancella", rotate: "Ruota", place: "Posiziona", readyFleet: "Flotta pronta", choose: "Scegli", player: "Tu", opponent: "Avversario", selectSource: "Scegli la partenza", selectTarget: "Scegli la destinazione", noMoves: "Non ci sono mosse legali.", turn: "Tocca a te", thinking: "Sta pensando…", score: "Punteggio", level: "Livello", flagMode: "Modalità bandiera", revealMode: "Modalità scopri", codePick: "Scegli un colore", correct: "Posizione corretta", near: "Colore corretto", hit: "Colpito", miss: "Acqua", sunk: "Affondato", placeShip: "Posiziona le navi", attack: "Scegli un bersaglio", noRepeat: "Scegli una casella non ancora attaccata." },
    ru: { settings: "Настройки", sound: "Звук", on: "Вкл.", off: "Выкл.", language: "Язык", preview: "Owner Preview · Не опубликовано", start: "Начать игру", back: "Вернуться в WeightPlay", menu: "Меню", replay: "Снова", reset: "Новая задача", hint: "Подсказка", undo: "Отменить", moves: "Ходы", time: "Время", goal: "Цель", how: "Как играть", ready: "Выберите сложность и начните.", solved: "Задача решена!", failed: "Изучите поле и попробуйте ещё раз.", win: "Победа!", lose: "Раунд окончен", close: "Закрыть", easy: "Легко", medium: "Средне", hard: "Сложно", submit: "Готово", clear: "Очистить", rotate: "Повернуть", place: "Поставить", readyFleet: "Флот готов", choose: "Выбрать", player: "Вы", opponent: "Соперник", selectSource: "Выберите начало", selectTarget: "Выберите цель", noMoves: "Ходов не осталось.", turn: "Ваш ход", thinking: "Думает…", score: "Счёт", level: "Уровень", flagMode: "Флажки", revealMode: "Открытие", codePick: "Выберите цвет", correct: "Верная позиция", near: "Верный цвет", hit: "Попадание", miss: "Мимо", sunk: "Потоплен", placeShip: "Расставьте корабли", attack: "Выберите цель", noRepeat: "Выберите ещё не атакованную клетку." },
    hi: { settings: "सेटिंग्स", sound: "ध्वनि", on: "चालू", off: "बंद", language: "भाषा", preview: "Owner Preview · सार्वजनिक नहीं", start: "गेम शुरू करें", back: "WeightPlay पर लौटें", menu: "मेनू", replay: "फिर खेलें", reset: "नई पहेली", hint: "संकेत", undo: "पहले जैसा", moves: "चालें", time: "समय", goal: "लक्ष्य", how: "कैसे खेलें", ready: "कठिनाई चुनकर शुरू करें।", solved: "पहेली हल हो गई!", failed: "बोर्ड पढ़ें और फिर कोशिश करें।", win: "आप जीत गए!", lose: "राउंड समाप्त", close: "बंद करें", easy: "आसान", medium: "मध्यम", hard: "कठिन", submit: "जमा करें", clear: "साफ़", rotate: "घुमाएँ", place: "रखें", readyFleet: "बेड़ा तैयार", choose: "चुनें", player: "आप", opponent: "प्रतिद्वंद्वी", selectSource: "शुरुआत चुनें", selectTarget: "गंतव्य चुनें", noMoves: "कोई वैध चाल नहीं बची।", turn: "आपकी बारी", thinking: "सोच रहा है…", score: "स्कोर", level: "स्तर", flagMode: "झंडा मोड", revealMode: "खोलने का मोड", codePick: "रंग चुनें", correct: "सही स्थान", near: "सही रंग", hit: "हिट", miss: "चूक", sunk: "डूबा", placeShip: "अपने जहाज़ रखें", attack: "लक्ष्य चुनें", noRepeat: "ऐसा खाना चुनें जिस पर हमला न हुआ हो।" },
    ar: { settings: "الإعدادات", sound: "الصوت", on: "تشغيل", off: "إيقاف", language: "اللغة", preview: "Owner Preview · غير منشورة", start: "ابدأ اللعبة", back: "العودة إلى WeightPlay", menu: "القائمة", replay: "العب مجددًا", reset: "لغز جديد", hint: "تلميح", undo: "تراجع", moves: "الحركات", time: "الوقت", goal: "الهدف", how: "طريقة اللعب", ready: "اختر الصعوبة وابدأ.", solved: "تم حل اللغز!", failed: "اقرأ اللوحة وحاول مرة أخرى.", win: "لقد نجحت!", lose: "انتهت الجولة", close: "إغلاق", easy: "سهل", medium: "متوسط", hard: "صعب", submit: "إرسال", clear: "مسح", rotate: "تدوير", place: "وضع", readyFleet: "الأسطول جاهز", choose: "اختر", player: "أنت", opponent: "الخصم", selectSource: "اختر البداية", selectTarget: "اختر الوجهة", noMoves: "لا توجد حركة قانونية.", turn: "دورك", thinking: "يفكر…", score: "النتيجة", level: "المستوى", flagMode: "وضع العلم", revealMode: "وضع الكشف", codePick: "اختر لونًا", correct: "موضع صحيح", near: "لون صحيح", hit: "إصابة", miss: "ماء", sunk: "غارقة", placeShip: "ضع سفنك", attack: "اختر هدفًا", noRepeat: "اختر مربعًا لم تهاجمه بعد." },
  };

  const L = (en, zhH, zhS, ja, ko, es, pt, fr, de, it, ru, hi, ar) => ({ en, "zh-Hant": zhH, "zh-Hans": zhS, ja, ko, es, "pt-BR": pt, fr, de, it, ru, hi, ar });
  const battleReturnCopy = L(
    "Back to menu", "返回選單", "返回菜单", "メニューに戻る", "메뉴로 돌아가기",
    "Volver al menú", "Voltar ao menu", "Retour au menu", "Zurück zum Menü", "Torna al menu",
    "Вернуться в меню", "मेन्यू पर वापस जाएँ", "العودة إلى القائمة",
  );
  const codeSlotCopy = {
    empty: L("Slot {slot}: empty. Pick a color.", "第 {slot} 格：空白。請選擇顏色。", "第 {slot} 格：空白。请选择颜色。", "スロット{slot}：空白。色を選びます。", "슬롯 {slot}: 비어 있습니다. 색상을 고르세요.", "Casilla {slot}: vacía. Elige un color.", "Espaço {slot}: vazio. Escolha uma cor.", "Case {slot} : vide. Choisissez une couleur.", "Feld {slot}: leer. Wähle eine Farbe.", "Casella {slot}: vuota. Scegli un colore.", "Ячейка {slot}: пусто. Выберите цвет.", "खाना {slot}: खाली है। रंग चुनें।", "الخانة {slot}: فارغة. اختر لونًا."),
    filled: L("Slot {slot}: color {color}. Select to remove it.", "第 {slot} 格：顏色 {color}。選擇即可移除。", "第 {slot} 格：颜色 {color}。选择即可移除。", "スロット{slot}：色{color}。選択すると外せます。", "슬롯 {slot}: 색상 {color}. 선택하면 제거합니다.", "Casilla {slot}: color {color}. Selecciónala para quitarlo.", "Espaço {slot}: cor {color}. Selecione para remover.", "Case {slot} : couleur {color}. Sélectionnez-la pour la retirer.", "Feld {slot}: Farbe {color}. Zum Entfernen auswählen.", "Casella {slot}: colore {color}. Seleziona per rimuoverlo.", "Ячейка {slot}: цвет {color}. Выберите, чтобы убрать его.", "खाना {slot}: रंग {color}। हटाने के लिए चुनें।", "الخانة {slot}: اللون {color}. اخترها لإزالته.")
  };
  const codeCampaignCopy = {
    chooseStage: L("Choose a stage", "選擇關卡", "选择关卡", "ステージを選ぶ", "스테이지 선택", "Elige una fase", "Escolha uma fase", "Choisir une étape", "Wähle eine Stufe", "Scegli una fase", "Выберите этап", "चरण चुनें", "اختر مرحلة"),
    progress: L("Stage {stage} / 30 · {cleared} cleared", "第 {stage} / 30 關 · 已通關 {cleared} 關", "第 {stage} / 30 关 · 已通关 {cleared} 关", "ステージ {stage} / 30 ・クリア {cleared}", "스테이지 {stage} / 30 · 클리어 {cleared}", "Fase {stage} / 30 · {cleared} superadas", "Fase {stage} / 30 · {cleared} concluídas", "Étape {stage} / 30 · {cleared} réussies", "Stufe {stage} / 30 · {cleared} geschafft", "Fase {stage} / 30 · {cleared} completate", "Этап {stage} / 30 · пройдено: {cleared}", "चरण {stage} / 30 · {cleared} पूरे", "المرحلة {stage} / 30 · المكتمل {cleared}"),
    stageCard: L("Stage {stage}", "第 {stage} 關", "第 {stage} 关", "ステージ {stage}", "스테이지 {stage}", "Fase {stage}", "Fase {stage}", "Étape {stage}", "Stufe {stage}", "Fase {stage}", "Этап {stage}", "चरण {stage}", "المرحلة {stage}"),
    cleared: L("Cleared", "已通關", "已通关", "クリア済み", "클리어", "Superada", "Concluída", "Réussie", "Geschafft", "Completata", "Пройдено", "पूरा", "مكتملة"),
    locked: L("Locked · clear the previous stage", "鎖定 · 先通關上一關", "锁定 · 先通关上一关", "ロック中・前のステージをクリア", "잠김 · 이전 스테이지를 클리어하세요", "Bloqueada · supera la fase anterior", "Bloqueada · conclua a fase anterior", "Verrouillée · réussissez l'étape précédente", "Gesperrt · schaffe die vorige Stufe", "Bloccata · completa la fase precedente", "Заблокировано · пройдите прошлый этап", "Зाला हुआ · पिछला चरण पूरा करें", "مقفلة · أكمل المرحلة السابقة"),
    checkpoint: L("Checkpoint", "檢查點", "检查点", "チェックポイント", "체크포인트", "Punto de control", "Checkpoint", "Point de contrôle", "Checkpoint", "Checkpoint", "Контрольная точка", "चेकपॉइंट", "نقطة تفتيش"),
    objective: L("Objective", "目標", "目标", "目標", "목표", "Objetivo", "Objetivo", "Objectif", "Ziel", "Obiettivo", "Цель", "लक्ष्य", "الهدف"),
    rule: L("Rule", "規則", "规则", "ルール", "규칙", "Regla", "Regra", "Règle", "Regel", "Regola", "Правило", "नियम", "القاعدة"),
    backToMain: L("Back to Main", "回到主畫面", "返回主画面", "メインへ戻る", "메인으로", "Volver al inicio", "Voltar ao início", "Retour à l'accueil", "Zurück zum Hauptmenü", "Torna al menu", "В главное меню", "मुख्य स्क्रीन पर वापस जाएँ", "العودة إلى الرئيسية"),
    nextStage: L("Next Stage", "下一關", "下一关", "次のステージ", "다음 스테이지", "Siguiente fase", "Próxima fase", "Étape suivante", "Nächste Stufe", "Fase successiva", "Следующий этап", "अगला चरण", "المرحلة التالية"),
    continue: L("Continue", "繼續", "继续", "続ける", "계속", "Continuar", "Continuar", "Continuer", "Weiter", "Continua", "Продолжить", "जारी रखें", "متابعة"),
    stages: L("Stages", "關卡", "关卡", "ステージ", "스테이지", "Fases", "Fases", "Étapes", "Stufen", "Fasi", "Этапы", "चरण", "المراحل"),
    replay: L("Replay", "重玩", "重玩", "もう一度", "다시 하기", "Repetir", "Jogar de novo", "Rejouer", "Nochmal", "Rigioca", "Сыграть снова", "फिर खेलें", "العب مجددًا"),
    stageStart: L("Select a stage to begin.", "選擇關卡開始。", "选择关卡开始。", "ステージを選んで開始します。", "스테이지를 골라 시작하세요.", "Elige una fase para empezar.", "Escolha uma fase para começar.", "Choisissez une étape pour commencer.", "Wähle eine Stufe zum Starten.", "Scegli una fase per iniziare.", "Выберите этап, чтобы начать.", "शुरू करने के लिए चरण चुनें।", "اختر مرحلة للبدء."),
    saved: L("Progress saved locally", "進度已儲存在本機", "进度已保存在本机", "進行状況を端末に保存しました", "진행 상황이 기기에 저장되었습니다", "Progreso guardado localmente", "Progresso salvo localmente", "Progression enregistrée localement", "Fortschritt lokal gespeichert", "Progressi salvati localmente", "Прогресс сохранён локально", "प्रगति स्थानीय रूप से सहेजी गई", "تم حفظ التقدم محليًا"),
    ready: L("Ready for Stage {stage}", "準備挑戰第 {stage} 關", "准备挑战第 {stage} 关", "ステージ {stage} の準備完了", "스테이지 {stage} 준비 완료", "Listo para la fase {stage}", "Pronto para a fase {stage}", "Prêt pour l'étape {stage}", "Bereit für Stufe {stage}", "Pronto per la fase {stage}", "Этап {stage} готов", "चरण {stage} के लिए तैयार", "جاهز للمرحلة {stage}"),
    turns: L("Guesses: {turns}", "猜測次數：{turns}", "猜测次数：{turns}", "推測回数：{turns}", "추측: {turns}", "Intentos: {turns}", "Tentativas: {turns}", "Essais : {turns}", "Versuche: {turns}", "Tentativi: {turns}", "Попытки: {turns}", "अनुमान: {turns}", "التخمينات: {turns}"),
    hints: L("Hints left: {hints}", "剩餘提示：{hints}", "剩余提示：{hints}", "残りヒント：{hints}", "남은 힌트: {hints}", "Pistas restantes: {hints}", "Dicas restantes: {hints}", "Indices restants : {hints}", "Tipps übrig: {hints}", "Suggerimenti rimasti: {hints}", "Осталось подсказок: {hints}", "बचे संकेत: {hints}", "التلميحات المتبقية: {hints}"),
    sealed: L("Sealed color", "封存顏色", "封存颜色", "封印された色", "봉인된 색", "Color sellado", "Cor selada", "Couleur scellée", "Versiegelte Farbe", "Colore sigillato", "Запечатанный цвет", "सील किया रंग", "لون مختوم"),
    anchored: L("Anchored slot", "錨定格", "锚定格", "固定スロット", "고정 슬롯", "Casilla anclada", "Espaço ancorado", "Case ancrée", "Verankertes Feld", "Spazio ancorato", "Закреплённая ячейка", "स्थिर स्लॉट", "خانة مثبتة"),
    noHints: L("No hints this stage", "本關沒有提示", "本关没有提示", "このステージはヒントなし", "이 스테이지는 힌트가 없습니다", "Sin pistas en esta fase", "Sem dicas nesta fase", "Aucun indice pour cette étape", "Keine Tipps in dieser Stufe", "Nessun suggerimento in questa fase", "На этом этапе нет подсказок", "इस चरण में संकेत नहीं", "لا تلميحات في هذه المرحلة"),
    stageWin: L("Stage {stage} cleared · progress saved.", "第 {stage} 關完成 · 進度已儲存。", "第 {stage} 关完成 · 进度已保存。", "ステージ {stage} クリア・進行状況を保存しました。", "스테이지 {stage} 클리어 · 진행 상황이 저장되었습니다.", "Fase {stage} superada · progreso guardado.", "Fase {stage} concluída · progresso salvo.", "Étape {stage} réussie · progression enregistrée.", "Stufe {stage} geschafft · Fortschritt gespeichert.", "Fase {stage} completata · progressi salvati.", "Этап {stage} пройден · прогресс сохранён.", "चरण {stage} पूरा · प्रगति सहेजी गई।", "اكتملت المرحلة {stage} · تم حفظ التقدم."),
    stageLoss: L("Stage {stage} is still locked in your progress. Replay to learn the pattern.", "第 {stage} 關尚未完成，重玩以熟悉規律。", "第 {stage} 关尚未完成，重玩以熟悉规律。", "ステージ {stage} は未クリアです。もう一度、規則を読みましょう。", "스테이지 {stage}는 아직 미완료입니다. 다시 하며 패턴을 익히세요.", "La fase {stage} aún no está superada. Repite para aprender el patrón.", "A fase {stage} ainda não foi concluída. Jogue de novo para aprender o padrão.", "L'étape {stage} n'est pas encore réussie. Rejouez pour comprendre le motif.", "Stufe {stage} ist noch nicht geschafft. Spiele erneut, um das Muster zu lernen.", "La fase {stage} non è ancora completata. Rigioca per imparare il modello.", "Этап {stage} ещё не пройден. Повторите, чтобы понять закономерность.", "चरण {stage} अभी पूरा नहीं हुआ। पैटर्न सीखने के लिए फिर खेलें।", "المرحلة {stage} لم تكتمل بعد. أعد اللعب لتتعلم النمط.")
  };
  const slidingCampaignCopy = {
    goal: L("Goal", "目標", "目标", "目標", "목표", "Objetivo", "Objetivo", "Objectif", "Ziel", "Obiettivo", "Цель", "लक्ष्य", "الهدف"),
    standard: L("Classic order", "經典順序", "经典顺序", "クラシック順", "클래식 순서", "Orden clásico", "Ordem clássica", "Ordre classique", "Klassische Ordnung", "Ordine classico", "Классический порядок", "क्लासिक क्रम", "الترتيب الكلاسيكي"),
    snake: L("Snake rows", "蛇形列", "蛇形行", "蛇行の列", "뱀 모양 행", "Filas serpenteantes", "Linhas em zigue-zague", "Lignes en serpent", "Schlangenreihen", "Righe a serpentina", "Змеиные ряды", "सर्पिल पंक्तियाँ", "صفوف متعرجة"),
    column: L("Column sweep", "直欄掃描", "直列扫描", "列スイープ", "열 훑기", "Barrido por columnas", "Varredura por colunas", "Balayage par colonnes", "Spaltensuche", "Scansione per colonne", "Сканирование столбцов", "स्तंभ क्रम", "مسح الأعمدة"),
    spiral: L("Spiral route", "螺旋路線", "螺旋路线", "らせんルート", "나선 경로", "Ruta en espiral", "Rota em espiral", "Route en spirale", "Spiralroute", "Percorso a spirale", "Спиральный маршрут", "सर्पिल मार्ग", "مسار حلزوني"),
    emptySpace: L("Empty space", "空位", "空位", "空きマス", "빈칸", "Espacio vacío", "Espaço vazio", "Case vide", "Leeres Feld", "Spazio vuoto", "Пустая клетка", "खाली स्थान", "مساحة فارغة"),
    tileName: L("Tile {tile}", "方塊 {tile}", "方块 {tile}", "タイル {tile}", "타일 {tile}", "Ficha {tile}", "Peça {tile}", "Tuile {tile}", "Kachel {tile}", "Tessera {tile}", "Плитка {tile}", "टाइल {tile}", "البلاطة {tile}"),
    anchoredTileName: L("Tile {tile}, anchored", "方塊 {tile}，固定", "方块 {tile}，固定", "タイル {tile}、固定", "타일 {tile}, 고정됨", "Ficha {tile}, anclada", "Peça {tile}, ancorada", "Tuile {tile}, ancrée", "Kachel {tile}, verankert", "Tessera {tile}, ancorata", "Плитка {tile}, закреплена", "टाइल {tile}, स्थिर", "البلاطة {tile}، مثبتة"),
    anchor: L("Anchor tile {tile} stays fixed", "錨定方塊 {tile} 保持固定", "锚定方块 {tile} 保持固定", "アンカータイル{tile}は固定", "앵커 타일 {tile} 고정", "La ficha ancla {tile} no se mueve", "A peça âncora {tile} fica fixa", "La tuile ancre {tile} reste fixe", "Ankerkachel {tile} bleibt fest", "La tessera ancora {tile} resta fissa", "Якорная плитка {tile} неподвижна", "एंकर टाइल {tile} स्थिर", "تبقى البلاطة المرساة {tile} ثابتة"),
    noBacktrack: L("No immediate backtracking", "不可立即走回頭路", "不可立即走回头路", "直前の引き返し禁止", "즉시 되돌리기 금지", "Sin retroceso inmediato", "Sem retorno imediato", "Pas de retour immédiat", "Kein sofortiges Zurück", "Niente ritorno immediato", "Без немедленного возврата", "तुरंत वापस नहीं", "لا عودة فورية"),
    checkpointRule: L("Checkpoint: protect the marked route", "檢查點：守住標記路線", "检查点：守住标记路线", "チェックポイント：印の道を守る", "체크포인트: 표시된 경로 지키기", "Punto de control: protege la ruta marcada", "Checkpoint: proteja a rota marcada", "Point de contrôle : protégez la route marquée", "Checkpoint: Schütze die markierte Route", "Checkpoint: proteggi il percorso segnato", "Контрольная точка: берегите отмеченный маршрут", "चेकपॉइंट: चिह्नित मार्ग बचाएँ", "نقطة تفتيش: احمِ المسار المحدد"),
    stageLabel: L("Stage {stage}", "第 {stage} 關", "第 {stage} 关", "ステージ{stage}", "스테이지 {stage}", "Fase {stage}", "Fase {stage}", "Étape {stage}", "Stufe {stage}", "Fase {stage}", "Этап {stage}", "चरण {stage}", "المرحلة {stage}"),
    stageTitle: L("Stage {stage} · {arc}", "第 {stage} 關 · {arc}", "第 {stage} 关 · {arc}", "ステージ{stage}・{arc}", "스테이지 {stage} · {arc}", "Fase {stage} · {arc}", "Fase {stage} · {arc}", "Étape {stage} · {arc}", "Stufe {stage} · {arc}", "Fase {stage} · {arc}", "Этап {stage} · {arc}", "चरण {stage} · {arc}", "المرحلة {stage} · {arc}"),
    progress: L("Stage {stage} / 30 · {cleared} cleared", "第 {stage} / 30 關 · 已通關 {cleared} 關", "第 {stage} / 30 关 · 已通关 {cleared} 关", "ステージ {stage} / 30 ・クリア {cleared}", "스테이지 {stage} / 30 · 클리어 {cleared}", "Fase {stage} / 30 · {cleared} superadas", "Fase {stage} / 30 · {cleared} concluídas", "Étape {stage} / 30 · {cleared} réussies", "Stufe {stage} / 30 · {cleared} geschafft", "Fase {stage} / 30 · {cleared} completate", "Этап {stage} / 30 · пройдено: {cleared}", "चरण {stage} / 30 · {cleared} पूरे", "المرحلة {stage} / 30 · المكتمل {cleared}"),
    cleared: L("Cleared", "已通關", "已通关", "クリア済み", "클리어", "Superada", "Concluída", "Réussie", "Geschafft", "Completata", "Пройдено", "पूरा", "مكتملة"),
    locked: L("Locked · clear the previous stage", "鎖定 · 先通關上一關", "锁定 · 先通关上一关", "ロック中・前のステージをクリア", "잠김 · 이전 스테이지를 클리어하세요", "Bloqueada · supera la fase anterior", "Bloqueada · conclua a fase precedente", "Verrouillée · réussissez l'étape précédente", "Gesperrt · schaffe die vorige Stufe", "Bloccata · completa la fase precedente", "Заблокировано · пройдите прошлый этап", "लॉक है · पिछला चरण पूरा करें", "مقفلة · أكمل المرحلة السابقة"),
    ready: L("Ready for Stage {stage}", "準備挑戰第 {stage} 關", "准备挑战第 {stage} 关", "ステージ{stage}の準備完了", "스테이지 {stage} 준비 완료", "Lista para la fase {stage}", "Pronto para a fase {stage}", "Prêt pour l'étape {stage}", "Bereit für Stufe {stage}", "Pronto per la fase {stage}", "Этап {stage} готов", "चरण {stage} के लिए तैयार", "جاهز للمرحلة {stage}"),
    saved: L("Progress saved locally", "進度已儲存在本機", "进度已保存在本机", "進行状況を端末に保存しました", "진행 상황이 기기에 저장되었습니다", "Progreso guardado localmente", "Progresso salvo localmente", "Progression enregistrée localement", "Fortschritt lokal gespeichert", "Progressi salvati localmente", "Прогресс сохранён локально", "प्रगति स्थानीय रूप से सहेजी गई", "تم حفظ التقدم محليًا"),
    noMove: L("That route is blocked by this stage rule.", "這條路線受到本關規則限制。", "这条路线受到本关规则限制。", "このルートはステージのルールで塞がれています。", "이 경로는 스테이지 규칙으로 막혀 있습니다.", "Esta ruta está bloqueada por la regla de la fase.", "Essa rota está bloqueada pela regra da fase.", "Cette route est bloquée par la règle de l'étape.", "Diese Route ist durch die Stufenregel blockiert.", "Questo percorso è bloccato dalla regola della fase.", "Этот путь заблокирован правилом этапа.", "यह मार्ग चरण के नियम से बंद है।", "هذا المسار محظور بقاعدة المرحلة."),
    stageWin: L("Stage {stage} cleared · progress saved.", "第 {stage} 關完成 · 進度已儲存。", "第 {stage} 关完成 · 进度已保存。", "ステージ{stage}クリア・進行状況を保存しました。", "스테이지 {stage} 클리어 · 진행 상황이 저장되었습니다.", "Fase {stage} superada · progreso guardado.", "Fase {stage} concluída · progresso salvo.", "Étape {stage} réussie · progression enregistrée.", "Stufe {stage} geschafft · Fortschritt gespeichert.", "Fase {stage} completata · progressi salvati.", "Этап {stage} пройден · прогресс сохранён.", "चरण {stage} पूरा · प्रगति सहेजी गई।", "اكتملت المرحلة {stage} · تم حفظ التقدم."),
    stageLoss: L("Stage {stage} is not complete yet. Replay and find a new route.", "第 {stage} 關尚未完成。重玩並找出新路線。", "第 {stage} 关尚未完成。重玩并找出新路线。", "ステージ{stage}は未完成です。もう一度、新しい道を探しましょう。", "스테이지 {stage}는 아직 완료되지 않았습니다. 다시 하며 새 경로를 찾으세요.", "La fase {stage} aún no está completa. Repite y busca otra ruta.", "A fase {stage} ainda não terminou. Jogue de novo e encontre outra rota.", "L'étape {stage} n'est pas terminée. Rejouez et trouvez une nouvelle route.", "Stufe {stage} ist noch nicht fertig. Spiele erneut und finde eine neue Route.", "La fase {stage} non è completa. Rigioca e trova un nuovo percorso.", "Этап {stage} ещё не завершён. Повторите и найдите новый путь.", "चरण {stage} अभी पूरा नहीं हुआ। फिर खेलें और नया मार्ग खोजें।", "المرحلة {stage} لم تكتمل بعد. أعد اللعب وابحث عن مسار جديد."),
  };
  const slidingCampaignArcs = [
    { key: "corridor", title: L("Open Corridors", "開放走廊", "开放走廊", "オープン回廊", "열린 복도", "Pasillos abiertos", "Corredores abertos", "Couloirs ouverts", "Offene Korridore", "Corridoi aperti", "Открытые коридоры", "खुले गलियारे", "ممرات مفتوحة"), rule: L("Classic order: keep the blank moving around the next target.", "經典順序：讓空位繞到下一個目標周圍。", "经典顺序：让空位绕到下一个目标周围。", "クラシック順：次の目標の周りへ空きを動かします。", "클래식 순서: 다음 목표 주변으로 빈칸을 움직입니다.", "Orden clásico: mueve el hueco alrededor del próximo objetivo.", "Ordem clássica: mova o vazio ao redor do próximo alvo.", "Ordre classique : faites circuler le vide autour de la cible.", "Klassische Ordnung: Führe die Lücke um das nächste Ziel.", "Ordine classico: porta il vuoto attorno al prossimo obiettivo.", "Классический порядок: ведите пустоту вокруг следующей цели.", "क्लासिक क्रम: अगले लक्ष्य के आसपास खाली जगह चलाएँ।", "الترتيب الكلاسيكي: حرّك الفراغ حول الهدف التالي."), index: 0 },
    { key: "zigzag", title: L("Zigzag Gallery", "鋸齒畫廊", "锯齿画廊", "ジグザグ・ギャラリー", "지그재그 갤러리", "Galería zigzag", "Galeria zigue-zague", "Galerie en zigzag", "Zickzack-Galerie", "Galleria a zigzag", "Зигзагая галерея", "ज़िगज़ैग गैलरी", "معرض متعرج"), rule: L("Snake rows: each row reverses the target direction.", "蛇形列：每一列反轉目標方向。", "蛇形行：每一行反转目标方向。", "蛇行の列：行ごとに目標方向が反転します。", "뱀 모양 행: 행마다 목표 방향이 바뀝니다.", "Filas serpenteantes: cada fila invierte el rumbo.", "Linhas em zigue-zague: cada linha troca a direção.", "Lignes en serpent : chaque ligne inverse le sens.", "Schlangenreihen: Jede Reihe wechselt die Richtung.", "Righe a serpentina: ogni riga inverte la direzione.", "Змеиные ряды: направление цели меняется в каждой строке.", "सर्पिल पंक्तियाँ: हर पंक्ति लक्ष्य दिशा बदलती है।", "صفوف متعرجة: ينعكس اتجاه الهدف في كل صف."), index: 1 },
    { key: "columns", title: L("Column Workshop", "直欄工坊", "直列工坊", "列の工房", "열 작업장", "Taller de columnas", "Oficina de colunas", "Atelier des colonnes", "Säulenwerkstatt", "Officina delle colonne", "Мастерская столбцов", "स्तंभ कार्यशाला", "ورشة الأعمدة"), rule: L("Column sweep: build the board from top to bottom by columns.", "直欄掃描：按欄由上到下建立盤面。", "直列扫描：按列从上到下建立盘面。", "列スイープ：列ごとに上から下へ組み立てます。", "열 훑기: 열마다 위에서 아래로 만듭니다.", "Barrido por columnas: construye cada columna de arriba abajo.", "Varredura por colunas: monte cada coluna de cima para baixo.", "Balayage par colonnes : construisez chaque colonne de haut en bas.", "Spaltensuche: Baue jede Spalte von oben nach unten.", "Scansione per colonne: costruisci ogni colonna dall'alto in basso.", "Сканирование столбцов: собирайте столбцы сверху вниз.", "स्तंभ क्रम: हर स्तंभ को ऊपर से नीचे बनाएँ।", "مسح الأعمدة: ابنِ كل عمود من الأعلى للأسفل."), index: 2 },
    { key: "anchors", title: L("Anchor Workshop", "錨點工坊", "锚点工坊", "アンカー工房", "앵커 작업장", "Taller de anclas", "Oficina de âncoras", "Atelier des ancres", "Ankerwerkstatt", "Officina delle ancore", "Мастерская якорей", "एंकर कार्यशाला", "ورشة المراسي"), rule: L("A marked anchor tile cannot be slid; route the blank around it.", "標記的錨定方塊不可滑動；讓空位繞過它。", "标记的锚定方块不能滑动；让空位绕过它。", "印のアンカータイルは動かせません。空きを回り込ませます。", "표시된 앵커 타일은 밀 수 없습니다. 빈칸을 돌아가세요.", "La ficha ancla no se mueve; rodea con el hueco.", "A peça âncora não se move; contorne-a com o vazio.", "La tuile ancre ne bouge pas ; contournez-la avec le vide.", "Die Ankerkachel bewegt sich nicht; führe die Lücke darum.", "La tessera ancora resta ferma; aggira con il vuoto.", "Якорная плитка неподвижна; ведите пустоту вокруг неё.", "एंकर टाइल नहीं चलती; खाली जगह उसके आसपास चलाएँ।", "لا تتحرك بلاطة المرساة؛ حرّك الفراغ حولها."), index: 3 },
    { key: "detours", title: L("Detour Circuit", "繞行迴路", "绕行回路", "迂回サーキット", "우회 회로", "Circuito de desvíos", "Circuito de desvios", "Circuit des détours", "Umleitungskreislauf", "Circuito di deviazioni", "Контур обходов", "डिटोर सर्किट", "دائرة التحويلات"), rule: L("No immediate backtracking: every move must open a new route.", "不可立即走回頭路：每一步都要開出新路線。", "不可立即走回头路：每一步都要开出新路线。", "直前の引き返しは禁止。毎手で新しい道を開きます。", "즉시 되돌아갈 수 없습니다. 매번 새 길을 여세요.", "Sin retroceso inmediato: cada movimiento abre una ruta nueva.", "Sem retorno imediato: cada movimento abre uma nova rota.", "Pas de retour immédiat : chaque coup ouvre une nouvelle route.", "Kein sofortiges Zurück: Jeder Zug öffnet eine neue Route.", "Niente ritorno immediato: ogni mossa apre un nuovo percorso.", "Без немедленного возврата: каждый ход открывает новый путь.", "तुरंत वापस नहीं: हर चाल नया मार्ग खोलती है।", "لا عودة فورية: كل حركة تفتح مسارًا جديدًا."), index: 4 },
    { key: "crown", title: L("Crown Circuit", "王冠迴路", "王冠回路", "クラウン・サーキット", "크라운 회로", "Circuito de corona", "Circuito da coroa", "Circuit de la couronne", "Kronenkreislauf", "Circuito della corona", "Королевский контур", "क्राउन सर्किट", "دائرة التاج"), rule: L("Mastery route: spiral goal, fixed anchor, and no immediate backtracking.", "精通路線：螺旋目標、固定錨點與不可立即回頭。", "精通路线：螺旋目标、固定锚点与不可立即回头。", "熟練ルート：らせん目標・固定アンカー・引き返し禁止。", "숙련 경로: 나선 목표, 고정 앵커, 즉시 되돌리기 금지.", "Ruta de dominio: meta espiral, ancla fija y sin retroceso.", "Rota de domínio: meta em espiral, âncora fixa e sem retorno.", "Route de maîtrise : objectif en spirale, ancre fixe et sans retour.", "Meisterroute: Spiralziel, feste Ankerkachel und kein Zurück.", "Percorso maestria: obiettivo a spirale, ancora fissa e niente ritorno.", "Маршрут мастерства: спиральная цель, якорь и запрет возврата.", "मास्टरी मार्ग: सर्पिल लक्ष्य, स्थिर एंकर और वापसी नहीं।", "مسار الإتقان: هدف حلزوني ومرساة ثابتة وبدون عودة."), index: 5 },
  ];
  const SLIDING_TOTAL_STAGES = 30;
  const SLIDING_SAVE_KEY = "sliding15CampaignProgress";
  function slidingGoal(mode) {
    if (mode === "snake") return [1, 2, 3, 4, 8, 7, 6, 5, 9, 10, 11, 12, 0, 15, 14, 13];
    if (mode === "column") return [1, 5, 9, 13, 2, 6, 10, 14, 3, 7, 11, 15, 4, 8, 12, 0];
    if (mode === "spiral") return [1, 2, 3, 4, 12, 13, 14, 5, 11, 0, 15, 6, 10, 9, 8, 7];
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
  }
  function slidingStageData(stage) {
    const safeStage = Math.max(1, Math.min(SLIDING_TOTAL_STAGES, Number(stage) || 1));
    const arcIndex = Math.floor((safeStage - 1) / 5);
    const arc = slidingCampaignArcs[arcIndex];
    const mode = arcIndex === 0 ? "standard" : arcIndex === 1 ? "snake" : arcIndex === 2 ? "column" : arcIndex === 3 ? "spiral" : arcIndex === 4 ? (safeStage % 2 ? "snake" : "column") : "spiral";
    const goal = slidingGoal(mode);
    const anchorIndex = arcIndex >= 3 ? (arcIndex === 5 ? 1 : 0) : null;
    const noBacktrack = arcIndex >= 1;
    const checkpoint = safeStage % 5 === 0;
    const random = rng(0x15a000 + safeStage * 7919);
    const tiles = goal.slice();
    let blank = tiles.indexOf(0);
    let previousBlank = -1;
    const reverseSolution = [];
    const shuffleSteps = 18 + safeStage * 2;
    let retries = 0;
    for (let step = 0; step < shuffleSteps; step += 1) {
      const options = neighbours(blank, 4, 4).filter((index) => index !== previousBlank && (anchorIndex === null || (index !== anchorIndex && blank !== anchorIndex)));
      // A fixed anchor can trap a non-backtracking shuffle in a corner.
      // Retry only that failed walk; already valid stage layouts stay identical.
      if (!options.length) {
        if (++retries > 32) throw new Error("Sliding stage shuffle could not find a legal route");
        tiles.splice(0, tiles.length, ...goal); blank = goal.indexOf(0);
        previousBlank = -1; reverseSolution.length = 0; step = -1;
        continue;
      }
      const next = options[Math.floor(random() * options.length)];
      reverseSolution.push(blank);
      [tiles[next], tiles[blank]] = [tiles[blank], tiles[next]];
      previousBlank = blank;
      blank = next;
    }
    if (tiles.every((value, index) => value === goal[index])) {
      const next = neighbours(blank, 4, 4).find((index) => anchorIndex === null || (index !== anchorIndex && blank !== anchorIndex));
      reverseSolution.push(blank);
      [tiles[next], tiles[blank]] = [tiles[blank], tiles[next]];
      blank = next;
    }
    const modeLabel = slidingCampaignCopy[mode] || slidingCampaignCopy.standard;
    return { stage: safeStage, arcIndex, arc, mode, goal, start: tiles, anchorIndex, noBacktrack, checkpoint, modeLabel, shuffleSteps, solution: reverseSolution.reverse() };
  }
  function readSlidingSnapshot() {
    try {
      const raw = localStorage.getItem(SLIDING_SAVE_KEY);
      const parsed = raw === null ? null : JSON.parse(raw);
      if (raw !== null && (!parsed || typeof parsed !== "object" || Array.isArray(parsed))) return { ok: false };
      const cleared = Array.isArray(parsed?.cleared) ? [...new Set(parsed.cleared.map(Number).filter((value) => Number.isInteger(value) && value >= 1 && value <= SLIDING_TOTAL_STAGES))].sort((a, b) => a - b) : [];
      const highest = Math.max(1, Math.min(SLIDING_TOTAL_STAGES, Number(parsed?.highestUnlocked) || (cleared.length ? Math.max(...cleared) + 1 : 1)));
      return { ok: true, raw, progress: { cleared, highestUnlocked: highest } };
    } catch { return { ok: false }; }
  }
  function readSlidingProgress() { return readSlidingSnapshot().progress || { cleared: [], highestUnlocked: 1 }; }
  function markSlidingStageCleared(stage) {
    const snapshot = readSlidingSnapshot();
    if (!snapshot.ok) return { ok: false };
    const progress = snapshot.progress;
    const firstClear = !progress.cleared.includes(stage);
    if (!firstClear) return { ok: true, firstClear: false, progress };
    progress.cleared.push(stage);
    progress.cleared.sort((a, b) => a - b);
    progress.highestUnlocked = Math.min(SLIDING_TOTAL_STAGES, Math.max(progress.highestUnlocked, stage + 1));
    try {
      if (localStorage.getItem(SLIDING_SAVE_KEY) !== snapshot.raw) return { ok: false };
      const next = JSON.stringify(progress);
      localStorage.setItem(SLIDING_SAVE_KEY, next);
      if (localStorage.getItem(SLIDING_SAVE_KEY) !== next) return { ok: false };
      return { ok: true, firstClear: true, progress };
    } catch { return { ok: false }; }
  }
  const codeCampaignArcs = [
    { key: "signal", title: L("Signal School", "訊號學堂", "信号学堂", "シグナル学舎", "신호 학교", "Escuela de señales", "Escola de sinais", "École des signaux", "Signalschule", "Scuola dei segnali", "Школа сигналов", "सिग्नल स्कूल", "مدرسة الإشارات"), rule: L("Read exact positions and near colors. Repeats are not used.", "讀懂正確位置與顏色提示。本段不使用重複色。", "读懂正确位置与颜色提示。本段不使用重复色。", "位置一致と色一致を読みます。重複色はありません。", "정확한 위치와 색 힌트를 읽습니다. 중복 색은 없습니다.", "Lee posiciones exactas y colores cercanos. No hay repetidos.", "Leia posições exatas e cores próximas. Sem repetições.", "Lisez les positions exactes et les couleurs proches. Sans doublons.", "Lies exakte Positionen und nahe Farben. Keine Wiederholungen.", "Leggi posizioni esatte e colori vicini. Niente ripetizioni.", "Читайте точные позиции и близкие цвета. Повторов нет.", "सही स्थान और पास के रंग पढ़ें। दोहराव नहीं है।", "اقرأ المواضع الدقيقة والألوان القريبة. لا توجد ألوان مكررة."), index: 0 },
    { key: "echo", title: L("Echo Chambers", "回聲密室", "回声密室", "エコー・チャンバー", "에코 챔버", "Cámaras de eco", "Câmaras de eco", "Chambres d'écho", "Echokammern", "Camere d'eco", "Эхо-камеры", "इको चैंबर", "غرف الصدى"), rule: L("Repeated colors can hide in the code. Count near clues carefully.", "重複顏色會藏在密碼裡，仔細計算顏色提示。", "重复颜色会藏在密码里，仔细计算颜色提示。", "重複色がコードに入ります。近い色の数を丁寧に数えます。", "코드에 중복 색이 들어갑니다. 근접 힌트를 세심히 세세요.", "Los colores repetidos pueden aparecer. Cuenta bien las pistas.", "As cores repetidas podem aparecer. Conte as dicas com cuidado.", "Les couleurs peuvent se répéter. Comptez bien les indices.", "Farben können sich wiederholen. Zähle nahe Hinweise genau.", "I colori possono ripetersi. Conta con cura gli indizi.", "Цвета могут повторяться. Внимательно считайте подсказки.", "रंग दोहराए जा सकते हैं। पास के संकेत ध्यान से गिनें।", "قد تتكرر الألوان. احسب تلميحات القرب بعناية."), index: 1 },
    { key: "shadow", title: L("Shadow Palette", "影色調色盤", "影色调色盘", "シャドウ・パレット", "그림자 팔레트", "Paleta de sombras", "Paleta de sombras", "Palette d'ombres", "Schattenpalette", "Tavolozza d'ombre", "Палитра теней", "शैडो पैलेट", "لوحة الظلال"), rule: L("One palette color is sealed. Solve with the colors that remain.", "一種顏色被封存，只能用剩下的顏色破解。", "一种颜色被封存，只能用剩下的颜色破解。", "パレットの1色が封印されます。残りの色で解きます。", "팔레트 한 색이 봉인됩니다. 남은 색으로 해결하세요.", "Un color está sellado. Resuelve con los restantes.", "Uma cor está selada. Resolva com as restantes.", "Une couleur est scellée. Résolvez avec les autres.", "Eine Farbe ist versiegelt. Löse mit den übrigen.", "Un colore è sigillato. Risolvi con gli altri.", "Один цвет запечатан. Решайте оставшимися.", "एक रंग सील है। बाकी रंगों से हल करें।", "لون واحد مختوم. حل باستخدام الألوان الباقية."), index: 2 },
    { key: "anchor", title: L("Anchor Protocol", "錨點協定", "锚点协定", "アンカー・プロトコル", "앵커 프로토콜", "Protocolo ancla", "Protocolo âncora", "Protocole d'ancrage", "Ankerprotokoll", "Protocollo ancora", "Протокол якоря", "एंकर प्रोटोकॉल", "بروتوكول المرساة"), rule: L("One slot is anchored at the start. Build around the verified position.", "開局時有一格已錨定，圍繞已確認位置組合。", "开局时有一格已锚定，围绕已确认位置组合。", "開始時に1スロットが固定されます。確定位置を軸に組み立てます。", "시작할 때 한 슬롯이 고정됩니다. 확인된 위치를 중심으로 조합하세요.", "Una casilla está anclada. Construye alrededor de ella.", "Um espaço começa ancorado. Monte ao redor dele.", "Une case est ancrée. Construisez autour de cette position.", "Ein Feld ist verankert. Baue um die bestätigte Position.", "Uno spazio è ancorato. Costruisci attorno a esso.", "Одна ячейка закреплена. Соберите код вокруг неё.", "एक स्लॉट स्थिर है। पक्के स्थान के आसपास बनाएं।", "خانة واحدة مثبتة. ابنِ الرمز حول الموضع المؤكد."), index: 3 },
    { key: "pressure", title: L("Pressure Vault", "壓力密庫", "压力密库", "プレッシャー・ヴォルト", "압박 금고", "Bóveda de presión", "Cofre de pressão", "Coffre sous pression", "Druckkammer", "Cassaforte a pressione", "Хранилище давления", "प्रेशर वॉल्ट", "خزنة الضغط"), rule: L("Fewer guesses and one hint demand a clean deduction.", "猜測次數更少，只有一次提示，必須精準推理。", "猜测次数更少，只有一次提示，必须精准推理。", "推測回数が少なく、ヒントは1回。正確な推理が必要です。", "추측 횟수가 줄고 힌트가 한 번뿐입니다. 깔끔하게 추론하세요.", "Hay menos intentos y una sola pista: deduce con precisión.", "Há menos tentativas e uma dica: deduza com precisão.", "Moins d'essais et un indice : déduisez avec précision.", "Weniger Versuche und ein Tipp: schlussfolgere sauber.", "Meno tentativi e un suggerimento: deduci con precisione.", "Меньше попыток и одна подсказка: выводите точно.", "कम अनुमान और एक संकेत: साफ़ तर्क करें।", "تخمينات أقل وتلميح واحد: استنتج بدقة."), index: 4 },
    { key: "mastery", title: L("Crown Cipher", "王冠密碼", "王冠密码", "クラウン・サイファー", "크라운 사이퍼", "Cifrado de corona", "Cifra da coroa", "Chiffre de la couronne", "Kronenchiffre", "Cifrario della corona", "Королевский шифр", "क्राउन सिफर", "شفرة التاج"), rule: L("The finale combines a sealed color, anchored slot, and no hints.", "終局結合封存顏色、錨定格與無提示挑戰。", "终局结合封存颜色、锚定格与无提示挑战。", "最終章は封印色・固定スロット・ノーヒントを組み合わせます。", "마지막은 봉인 색, 고정 슬롯, 무힌트를 결합합니다.", "El final combina color sellado, casilla anclada y sin pistas.", "O final combina cor selada, espaço ancorado e sem dicas.", "Le final combine couleur scellée, case ancrée et aucun indice.", "Das Finale verbindet versiegelte Farbe, verankertes Feld und keine Tipps.", "Il finale combina colore sigillato, spazio ancorato e niente suggerimenti.", "Финал сочетает запечатанный цвет, закреплённую ячейку и отсутствие подсказок.", "अंतिम चरण सील रंग, स्थिर स्लॉट और बिना संकेत जोड़ता है।", "تجمع النهاية بين لون مختوم وخانة مثبتة وبدون تلميحات."), index: 5 }
  ];
  const codeStageProfiles = [
    { key: "signal", maxTurns: 10, hintLimit: 3, allowRepeats: false },
    { key: "echo", maxTurns: 10, hintLimit: 2, allowRepeats: true },
    { key: "shadow", maxTurns: 9, hintLimit: 2, allowRepeats: false, blockedColorOffset: 1 },
    { key: "anchor", maxTurns: 8, hintLimit: 1, allowRepeats: false, anchorIndex: 0 },
    { key: "pressure", maxTurns: 7, hintLimit: 1, allowRepeats: true, blockedColorOffset: 2 },
    { key: "mastery", maxTurns: 6, hintLimit: 0, allowRepeats: false, blockedColorOffset: 3, anchorIndex: 1 }
  ];
  const CODE_BREAKER_TOTAL_STAGES = 30;
  const CODE_BREAKER_SAVE_KEY = "codeBreakerCampaignProgress";
  function codeStageData(stage) {
    const safeStage = Math.max(1, Math.min(CODE_BREAKER_TOTAL_STAGES, Number(stage) || 1));
    const arcIndex = Math.floor((safeStage - 1) / 5);
    const profile = codeStageProfiles[arcIndex];
    const seed = safeStage * 17 + arcIndex * 11;
    let secret = profile.allowRepeats
      ? [seed % 6, (seed + 1) % 6, (seed + 1 + (safeStage % 2)) % 6, (seed + 3) % 6]
      : Array.from({ length: 4 }, (_, index) => (seed + index * 2 + Math.floor(index / 2)) % 6);
    const blockedColor = profile.blockedColorOffset === undefined ? null : (seed + profile.blockedColorOffset) % 6;
    if (blockedColor !== null) {
      for (let index = 0; index < secret.length; index += 1) if (secret[index] === blockedColor) secret[index] = (secret[index] + 1) % 6;
    }
    if (!profile.allowRepeats) {
      const used = new Set();
      secret = secret.map((value) => {
        let candidate = value;
        while (used.has(candidate) || candidate === blockedColor) candidate = (candidate + 1) % 6;
        used.add(candidate);
        return candidate;
      });
    }
    // Two coached openings remove one known-impossible colour without changing any code.
    const coached = safeStage <= 2;
    const visibleExcluded = coached ? Array.from({ length: 6 }, (_, i) => i).find(i => !secret.includes(i)) : blockedColor;
    return { stage: safeStage, arcIndex, arc: codeCampaignArcs[arcIndex], ...profile, checkpoint: safeStage % 5 === 0, secret, blockedColor: visibleExcluded, coached };
  }
  function codeStageRule(data) {
    const base = text(data.arc.rule);
    if (data.coached) return `${base} · ${text(codeCampaignCopy.sealed)}: ${data.blockedColor + 1} ×`;
    if (data.arcIndex === 4 || data.arcIndex === 5) {
      const phrases = codeStageBriefCopy[locale] || codeStageBriefCopy.en;
      return `${base} · ${phrases[data.allowRepeats ? 2 : 1]}`;
    }
    return base;
  }
  // Compact briefing stays on one line without repeating the chapter title.
  const codeStageBriefCopy = {
    en: ["{color} blocked · no repeats", "No repeated colours", "Repeated colours allowed", "{color} blocked · no repeats", "Slot {slot} fixed · no repeats", "Repeats allowed · {turns} tries", "Fixed slot · blocked colour · no hints"],
    "zh-Hant": ["禁用 {color} 號 · 顏色不重複", "顏色不重複 · 比對黑白點", "顏色可重複 · 看黑白點", "禁用 {color} 號 · 顏色不重複", "第 {slot} 格固定 · 顏色不重複", "顏色可重複 · 最多 {turns} 次", "固定一格 · 禁用一色 · 無提示"],
    "zh-Hans": ["禁用 {color} 号 · 颜色不重复", "颜色不重复 · 比对黑白点", "颜色可重复 · 看黑白点", "禁用 {color} 号 · 颜色不重复", "第 {slot} 格固定 · 颜色不重复", "颜色可重复 · 最多 {turns} 次", "固定一格 · 禁用一色 · 无提示"],
    ja: ["{color}は使用不可・重複なし", "色の重複なし", "色の重複あり", "{color}は使用不可・重複なし", "第{slot}枠固定・重複なし", "色の重複あり・{turns}回まで", "固定枠・封印色・ヒントなし"],
    ko: ["{color}번 금지 · 색 중복 없음", "색 중복 없음", "색 중복 가능", "{color}번 금지 · 색 중복 없음", "{slot}번 칸 고정 · 중복 없음", "중복 가능 · {turns}번 도전", "고정 칸 · 색 금지 · 힌트 없음"],
    es: ["{color} sellado · sin repetir", "Sin colores repetidos", "Se puede repetir color", "{color} sellado · sin repetir", "Casilla {slot} fija · sin repetir", "Se puede repetir · {turns} intentos", "Casilla fija · color sellado · sin pistas"],
    "pt-BR": ["{color} selada · sem repetição", "Sem cores repetidas", "Cores podem se repetir", "{color} selada · sem repetição", "Casa {slot} fixa · sem repetir", "Pode repetir · {turns} tentativas", "Casa fixa · cor selada · sem dicas"],
    fr: ["{color} bloqué · sans doublon", "Pas de couleurs en double", "Couleurs répétées permises", "{color} bloqué · sans doublon", "Case {slot} fixe · sans doublon", "Doublons permis · {turns} essais", "Case fixe · couleur bloquée · sans indice"],
    de: ["{color} gesperrt · keine Dopplung", "Keine doppelten Farben", "Doppelte Farben erlaubt", "{color} gesperrt · keine Dopplung", "Feld {slot} fest · ohne Dopplung", "Dopplung erlaubt · {turns} Versuche", "Festes Feld · Sperrfarbe · keine Tipps"],
    it: ["{color} bloccato · niente doppioni", "Nessun colore doppio", "Colori ripetuti ammessi", "{color} bloccato · niente doppioni", "Casella {slot} fissa · senza doppioni", "Puoi ripetere · {turns} tentativi", "Casella fissa · colore bloccato · no aiuti"],
    ru: ["{color} закрыт · без повторов", "Без повторов цветов", "Цвета могут повторяться", "{color} закрыт · без повторов", "Ячейка {slot} задана · без повторов", "Повторы разрешены · {turns} попыток", "Ячейка задана · цвет закрыт · без подсказок"],
    hi: ["{color} बंद · रंग नहीं दोहराएँ", "रंग नहीं दोहरते", "रंग दोहर सकते हैं", "{color} बंद · रंग नहीं दोहराएँ", "खाना {slot} तय · रंग न दोहराएँ", "रंग दोहर सकते हैं · {turns} मौके", "स्थिर खाना · बंद रंग · कोई संकेत नहीं"],
    ar: ["اللون {color} مختوم · بلا تكرار", "لا تتكرر الألوان", "يمكن تكرار الألوان", "اللون {color} مختوم · بلا تكرار", "الخانة {slot} ثابتة · بلا تكرار", "التكرار مسموح · {turns} محاولات", "خانة ثابتة · لون مختوم · بلا تلميح"],
  };
  function codeStageBrief(data) {
    const phrases = codeStageBriefCopy[locale] || codeStageBriefCopy.en;
    const index = data.coached ? 0 : data.arcIndex + 1;
    return fillTemplate(phrases[index], { color: (data.blockedColor ?? 0) + 1, slot: (data.anchorIndex ?? 0) + 1, turns: data.maxTurns });
  }
  function normalizeCodeProgress(parsed) {
    const cleared = Array.isArray(parsed?.cleared) ? [...new Set(parsed.cleared.map(Number).filter((value) => Number.isInteger(value) && value >= 1 && value <= CODE_BREAKER_TOTAL_STAGES))].sort((a, b) => a - b) : [];
    const highest = Math.max(1, Math.min(CODE_BREAKER_TOTAL_STAGES, Number(parsed?.highestUnlocked) || (cleared.length ? Math.max(...cleared) + 1 : 1)));
    return { cleared, highestUnlocked: highest };
  }
  function readCodeSnapshot() {
    try {
      const raw = localStorage.getItem(CODE_BREAKER_SAVE_KEY);
      const parsed = raw === null ? null : JSON.parse(raw);
      if (raw !== null && (!parsed || typeof parsed !== "object" || Array.isArray(parsed))) return { ok: false };
      return { ok: true, raw, progress: normalizeCodeProgress(parsed) };
    } catch { return { ok: false }; }
  }
  function readCodeProgress() { return readCodeSnapshot().progress || { cleared: [], highestUnlocked: 1 }; }
  function markCodeStageCleared(stage) {
    const snapshot = readCodeSnapshot();
    if (!snapshot.ok) return { ok: false };
    const progress = snapshot.progress;
    const firstClear = !progress.cleared.includes(stage);
    if (!firstClear) return { ok: true, firstClear: false, progress };
    progress.cleared.push(stage);
    progress.cleared.sort((a, b) => a - b);
    progress.highestUnlocked = Math.min(CODE_BREAKER_TOTAL_STAGES, Math.max(progress.highestUnlocked, stage + 1));
    try {
      if (localStorage.getItem(CODE_BREAKER_SAVE_KEY) !== snapshot.raw) return { ok: false };
      const next = JSON.stringify(progress);
      localStorage.setItem(CODE_BREAKER_SAVE_KEY, next);
      if (localStorage.getItem(CODE_BREAKER_SAVE_KEY) !== next) return { ok: false };
      return { ok: true, firstClear: true, progress };
    } catch { return { ok: false }; }
  }
  const codeSaveFailure = {
    en: "Progress could not be confirmed. Please replay this stage.",
    "zh-Hant": "無法確認進度已儲存，請重新挑戰本關。",
    "zh-Hans": "无法确认进度已保存，请重新挑战本关。",
    ja: "進行状況を保存できたか確認できません。もう一度挑戦してください。",
    ko: "진행 상황의 저장을 확인할 수 없습니다. 이 스테이지를 다시 시도해 주세요.",
    es: "No se pudo confirmar el guardado. Vuelve a jugar esta etapa.",
    "pt-BR": "Não foi possível confirmar o salvamento. Jogue esta fase novamente.",
    fr: "L’enregistrement n’a pas pu être confirmé. Rejouez cette étape.",
    de: "Das Speichern konnte nicht bestätigt werden. Spiele diese Stufe erneut.",
    it: "Impossibile confermare il salvataggio. Rigioca questo livello.",
    ru: "Не удалось подтвердить сохранение. Пройдите этот этап снова.",
    hi: "प्रगति सहेजे जाने की पुष्टि नहीं हुई। कृपया यह चरण फिर से खेलें।",
    ar: "تعذر تأكيد حفظ التقدم. يرجى إعادة لعب هذه المرحلة."
  };
  const mineCopy = {
    inputSupport: L("Mouse + touch", "滑鼠＋觸控", "鼠標＋觸控", "マウス＋タッチ", "마우스 + 터치", "Ratón + táctil", "Mouse + toque", "Souris + tactile", "Maus + Touch", "Mouse + tocco", "Мышь + сенсор", "माउस + टच", "الفأرة + اللمس"),
    flags: L("Flags", "旗標", "标记", "旗", "깃발", "Banderas", "Bandeiras", "Drapeaux", "Markierungen", "Bandiere", "Флаги", "झंडे", "الأعلام"),
    cell: L("Row {row}, Column {col}: {state}", "第 {row} 行，第 {col} 列：{state}", "第 {row} 行，第 {col} 列：{state}", "{row} 行 {col} 列：{state}", "{row}행 {col}열: {state}", "Fila {row}, columna {col}: {state}", "Linha {row}, coluna {col}: {state}", "Ligne {row}, colonne {col} : {state}", "Zeile {row}, Spalte {col}: {state}", "Riga {row}, colonna {col}: {state}", "Строка {row}, столбец {col}: {state}", "पंक्ति {row}, स्तंभ {col}: {state}", "الصف {row}، العمود {col}: {state}"),
    covered: L("covered", "未翻開", "未翻开", "未開封", "닫힘", "oculta", "coberta", "cachée", "verdeckt", "coperta", "закрыта", "छिपा हुआ", "مغطاة"),
    flagged: L("flagged", "已插旗", "已插旗", "旗付き", "깃발 표시", "marcada", "marcada", "marquée", "markiert", "segnalata", "с флагом", "झंडा लगा", "عليها علم"),
    mine: L("mine", "地雷", "地雷", "地雷", "지뢰", "mina", "mina", "mine", "Mine", "mina", "мина", "माइन", "لغم"),
    safe: L("safe, no adjacent mines", "安全，周圍沒有地雷", "安全，周围没有地雷", "安全、隣接地雷なし", "안전, 인접 지뢰 없음", "segura, sin minas adyacentes", "segura, sem minas adjacentes", "sûre, aucune mine adjacente", "sicher, keine Minen daneben", "sicura, nessuna mina adiacente", "безопасно, рядом нет мин", "सुरक्षित, पास में कोई माइन नहीं", "آمنة، لا ألغام مجاورة"),
    adjacent: L("{count} adjacent mines", "附近有 {count} 顆地雷", "附近有 {count} 颗地雷", "隣接地雷 {count} 個", "인접 지뢰 {count}개", "{count} minas adyacentes", "{count} minas adjacentes", "{count} mines adjacentes", "{count} angrenzende Minen", "{count} mine adiacenti", "мин рядом: {count}", "पास की माइन {count}개", "{count} ألغام مجاورة"),
    hintGuide: L("The highlighted cell is safe. Read nearby numbers: each number counts adjacent mines, and flags help you test the next reveal.", "高亮格是安全的。先讀附近數字：每個數字代表相鄰地雷數，旗標能幫你驗證下一次翻開。", "高亮格是安全的。先读附近数字：每个数字代表相邻地雷数，标记能帮你验证下一次翻开。", "ハイライトされたマスは安全です。周囲の数字は隣接する地雷の数なので、旗と照らして次のマスを自分で開きましょう。", "강조된 칸은 안전합니다. 주변 숫자는 인접한 지뢰 수이므로 깃발과 비교해 다음 칸을 직접 여세요.", "La casilla resaltada es segura. Cada número cuenta las minas adyacentes; compara las banderas y elige tú la próxima casilla.", "A casa destacada é segura. Cada número conta as minas vizinhas; compare as bandeiras e escolha você a próxima casa.", "La case surlignée est sûre. Chaque nombre compte les mines adjacentes ; comparez les drapeaux avant de choisir vous-même la prochaine case.", "Das markierte Feld ist sicher. Jede Zahl zählt die angrenzenden Minen; vergleiche sie mit den Markierungen und öffne das nächste Feld selbst.", "La casella evidenziata è sicura. Ogni numero conta le mine adiacenti: confronta le bandiere e scegli tu la prossima casella.", "Выделенная клетка безопасна. Каждое число показывает соседние мины: сравните его с флажками и сами выберите следующую клетку.", "हाइलाइट किया गया खाना सुरक्षित है। हर संख्या पास की खानों की गिनती बताती है; झंडों से मिलाकर अगला खाना खुद खोलें।", "الخانة المميزة آمنة. كل رقم يحسب الألغام المجاورة؛ قارنها بالأعلام واختر الخانة التالية بنفسك."),
    hintContext: L("A nearby {count} touches {flags} flagged cells and {hidden} covered cells. Use that count to check the highlighted reveal yourself.", "附近的 {count} 旁有 {flags} 個旗標和 {hidden} 個未翻開格。用這個數字驗證高亮格，再自行翻開。", "附近的 {count} 旁有 {flags} 个标记和 {hidden} 个未翻开格。用这个数字验证高亮格，再自行翻开。", "近くの {count} は旗 {flags} 個と未開封マス {hidden} 個に接しています。その数字でハイライトを確かめ、自分で開きましょう。", "근처의 {count}은(는) 깃발 {flags}개와 닫힌 칸 {hidden}개에 닿아 있습니다. 그 숫자로 강조된 칸을 확인한 뒤 직접 여세요.", "Un {count} cercano toca {flags} banderas y {hidden} casillas ocultas. Usa ese número para comprobar la casilla resaltada y ábrela tú.", "Um {count} próximo toca {flags} bandeiras e {hidden} casas cobertas. Use esse número para conferir a casa destacada e abra-a você.", "Un {count} voisin touche {flags} drapeaux et {hidden} cases cachées. Utilisez ce nombre pour vérifier la case surlignée, puis ouvrez-la vous-même.", "Eine nahe {count} berührt {flags} markierte und {hidden} verdeckte Felder. Nutze diese Zahl, prüfe das markierte Feld und öffne es selbst.", "Un {count} vicino tocca {flags} bandiere e {hidden} caselle coperte. Usa quel numero per verificare la casella evidenziata e aprila tu.", "Рядом с числом {count} находятся {flags} флажков и {hidden} закрытых клеток. Проверьте выделенную клетку по этому числу и откройте её сами.", "पास का {count} {flags} झंडे और {hidden} छिपे खानों को छूता है। इस संख्या से हाइलाइट किए खाने को जाँचें और उसे खुद खोलें।", "الرقم {count} المجاور يلامس {flags} أعلام و{hidden} خانات مغطاة. استخدم هذا الرقم للتحقق من الخانة المميزة ثم افتحها بنفسك."),
    hintProof: L("A nearby {count} already has {flags} flagged cells and only the highlighted covered cell left, so that cell is safe. Reveal it yourself.", "附近的 {count} 已有 {flags} 個旗標，且只剩高亮的未翻開格，因此它是安全的。請自行翻開。", "附近的 {count} 已有 {flags} 个标记，且只剩高亮的未翻开格，因此它是安全的。请自行翻开。", "近くの {count} にはすでに旗が {flags} 個あり、残る未開封マスはハイライトだけです。安全なので自分で開きましょう。", "근처의 {count}에는 이미 깃발이 {flags}개 있고 닫힌 칸은 강조된 칸만 남았습니다. 안전하므로 직접 여세요.", "Un {count} cercano ya tiene {flags} banderas y solo queda la casilla resaltada sin abrir, así que es segura. Ábrela tú.", "Um {count} próximo já tem {flags} bandeiras e só resta a casa destacada coberta, então ela é segura. Abra-a você.", "Un {count} voisin a déjà {flags} drapeaux et il ne reste que la case surlignée cachée : elle est donc sûre. Ouvrez-la vous-même.", "Eine nahe {count} hat bereits {flags} Markierungen, und nur das markierte verdeckte Feld bleibt übrig — es ist sicher. Öffne es selbst.", "Un {count} vicino ha già {flags} bandiere e resta solo la casella coperta evidenziata: è sicura. Aprila tu.", "Рядом с числом {count} уже стоят {flags} флажков, и закрытой остаётся только выделенная клетка — она безопасна. Откройте её сами.", "पास के {count} पर पहले से {flags} झंडे हैं और केवल हाइलाइट किया खाना छिपा है, इसलिए वह सुरक्षित है। उसे खुद खोलें।", "الرقم {count} المجاور لديه بالفعل {flags} أعلام ولم تبقَ إلا الخانة المميزة المغطاة، لذا فهي آمنة. افتحها بنفسك."),
    resultSuccess: L("Safe cells: {safe} · Flags placed: {flags}/{total} · Time: {time}s · All safe cells cleared.", "安全格：{safe} · 已插旗：{flags}/{total} · 時間：{time} 秒 · 已清除所有安全格。", "安全格：{safe} · 已插旗：{flags}/{total} · 时间：{time} 秒 · 已清除所有安全格。", "安全マス：{safe} ・ 置いた旗：{flags}/{total} ・ 時間：{time}秒 ・ すべての安全マスを開きました。", "안전 칸: {safe} · 설치한 깃발: {flags}/{total} · 시간: {time}초 · 모든 안전 칸을 열었습니다.", "Casillas seguras: {safe} · Banderas colocadas: {flags}/{total} · Tiempo: {time}s · Has abierto todas las casillas seguras.", "Casas seguras: {safe} · Bandeiras colocadas: {flags}/{total} · Tempo: {time}s · Você abriu todas as casas seguras.", "Cases sûres : {safe} · Drapeaux posés : {flags}/{total} · Temps : {time}s · Toutes les cases sûres sont ouvertes.", "Sichere Felder: {safe} · Gesetzte Markierungen: {flags}/{total} · Zeit: {time}s · Alle sicheren Felder sind geöffnet.", "Caselle sicure: {safe} · Bandiere posizionate: {flags}/{total} · Tempo: {time}s · Hai aperto tutte le caselle sicure.", "Безопасные клетки: {safe} · Флаги: {flags}/{total} · Время: {time} с · Все безопасные клетки открыты.", "सुरक्षित खाने: {safe} · लगाए गए झंडे: {flags}/{total} · समय: {time} सेकंड · सभी सुरक्षित खाने खुल गए हैं।", "الخلايا الآمنة: {safe} · الأعلام الموضوعة: {flags}/{total} · الوقت: {time} ث · تم فتح كل الخلايا الآمنة."),
    resultFailure: L("Mine hit · Safe cells: {safe} · Flags placed: {flags}/{total} · Time: {time}s.", "踩到地雷 · 安全格：{safe} · 已插旗：{flags}/{total} · 時間：{time} 秒。", "踩到地雷 · 安全格：{safe} · 已插旗：{flags}/{total} · 时间：{time} 秒。", "地雷に当たりました ・ 安全マス：{safe} ・ 置いた旗：{flags}/{total} ・ 時間：{time}秒。", "지뢰를 밟았습니다 · 안전 칸: {safe} · 설치한 깃발: {flags}/{total} · 시간: {time}초.", "Has tocado una mina · Casillas seguras: {safe} · Banderas colocadas: {flags}/{total} · Tiempo: {time}s.", "Você atingiu uma mina · Casas seguras: {safe} · Bandeiras colocadas: {flags}/{total} · Tempo: {time}s.", "Mine touchée · Cases sûres : {safe} · Drapeaux posés : {flags}/{total} · Temps : {time}s.", "Mine getroffen · Sichere Felder: {safe} · Gesetzte Markierungen: {flags}/{total} · Zeit: {time}s.", "Hai colpito una mina · Caselle sicure: {safe} · Bandiere posizionate: {flags}/{total} · Tempo: {time}s.", "Вы подорвались на мине · Безопасные клетки: {safe} · Флаги: {flags}/{total} · Время: {time} с.", "माइन लग गई · सुरक्षित खाने: {safe} · लगाए गए झंडे: {flags}/{total} · समय: {time} सेकंड।", "أصبت لغمًا · الخلايا الآمنة: {safe} · الأعلام الموضوعة: {flags}/{total} · الوقت: {time} ث."),
  };
  const sudokuCopy = {
    cell: L("Row {row}, Column {col}: {state}", "第 {row} 行，第 {col} 列：{state}", "第 {row} 行，第 {col} 列：{state}", "{row}行 {col}列：{state}", "{row}행 {col}열: {state}", "Fila {row}, columna {col}: {state}", "Linha {row}, coluna {col}: {state}", "Ligne {row}, colonne {col} : {state}", "Zeile {row}, Spalte {col}: {state}", "Riga {row}, colonna {col}: {state}", "Строка {row}, столбец {col}: {state}", "पंक्ति {row}, स्तंभ {col}: {state}", "الصف {row}، العمود {col}: {state}"),
    empty: L("empty, editable", "空白，可填寫", "空白，可填写", "空欄、入力可能", "비어 있음, 입력 가능", "vacía, editable", "vazia, editável", "vide, modifiable", "leer, bearbeitbar", "vuota, modificabile", "пусто, можно ввести", "खाली, भरा जा सकता है", "فارغة، قابلة للإدخال"),
    given: L("given {value}", "題目 {value}", "题目 {value}", "問題 {value}", "주어진 숫자 {value}", "dada {value}", "dado {value}", "donnée {value}", "vorgegeben {value}", "dato {value}", "дано {value}", "दिया गया {value}", "معطاة {value}"),
    filled: L("filled {value}, editable", "已填 {value}，可修改", "已填 {value}，可修改", "入力済み {value}、変更可能", "입력됨 {value}, 수정 가능", "rellena {value}, editable", "preenchida com {value}, editável", "remplie {value}, modifiable", "ausgefüllt {value}, bearbeitbar", "compilata {value}, modificabile", "введено {value}, можно изменить", "भरा हुआ {value}, बदला जा सकता है", "مملوءة بـ {value}، قابلة للتعديل"),
    hinted: L("Hinted cell; {state}", "提示格；{state}", "提示格；{state}", "ヒントのマス；{state}", "힌트 칸; {state}", "casilla sugerida; {state}", "casa indicada; {state}", "case suggérée ; {state}", "Hinweisfeld; {state}", "casella suggerita; {state}", "клетка подсказки; {state}", "संकेत वाला खाना; {state}", "خانة التلميح؛ {state}"),
  };
  const sudokuFeedback = {
    ready: L(
      "Choose a cell, then enter a number. Hint marks a cell to review.",
      "選擇格子後輸入數字。提示會標出需要檢查的格子。",
      "选择格子后输入数字。提示会标出需要检查的格子。",
      "マスを選び、数字を入力します。ヒントは確認するマスを示します。",
      "칸을 고른 뒤 숫자를 입력하세요. 힌트는 확인할 칸을 표시합니다.",
      "Elige una casilla e introduce un número. La pista señala una casilla para revisar.",
      "Escolha uma casa e insira um número. A dica indica uma casa para revisar.",
      "Choisissez une case et saisissez un chiffre. L’indice signale une case à vérifier.",
      "Wähle ein Feld und gib eine Zahl ein. Der Tipp markiert ein Feld zum Überprüfen.",
      "Scegli una casella e inserisci un numero. Il suggerimento indica una casella da controllare.",
      "Выберите клетку и введите число. Подсказка отметит клетку для проверки.",
      "खाना चुनकर संख्या भरें। संकेत जाँचने के लिए एक खाना दिखाता है।",
      "اختر خانة ثم أدخل رقمًا. يحدد التلميح خانة لمراجعتها."
    ),
    correct: L(
      "Correct placement. {remaining} cells remain.",
      "填入正確。剩下 {remaining} 格。",
      "填入正确。还剩 {remaining} 格。",
      "正しい入力です。残り {remaining} マスです。",
      "올바른 입력입니다. {remaining}칸이 남았습니다.",
      "Colocación correcta. Quedan {remaining} casillas.",
      "Preenchimento correto. Restam {remaining} casas.",
      "Placement correct. Il reste {remaining} cases.",
      "Richtige Eingabe. {remaining} Felder bleiben.",
      "Inserimento corretto. Restano {remaining} caselle.",
      "Верное заполнение. Осталось клеток: {remaining}.",
      "सही भराव। {remaining} खाने बाकी हैं।",
      "إدخال صحيح. تبقت {remaining} خانات."
    ),
    cleared: L(
      "Cell cleared. {remaining} cells remain.",
      "已清除格子。剩下 {remaining} 格。",
      "已清除格子。还剩 {remaining} 格。",
      "マスを消去しました。残り {remaining} マスです。",
      "칸을 지웠습니다. {remaining}칸이 남았습니다.",
      "Casilla borrada. Quedan {remaining} casillas.",
      "Casa limpa. Restam {remaining} casas.",
      "Case effacée. Il reste {remaining} cases.",
      "Feld gelöscht. {remaining} Felder bleiben.",
      "Casella cancellata. Restano {remaining} caselle.",
      "Клетка очищена. Осталось клеток: {remaining}.",
      "खाना साफ़ किया। {remaining} खाने बाकी हैं।",
      "تم مسح الخانة. تبقت {remaining} خانات."
    ),
    invalid: L(
      "That number conflicts with the row, column, or box. Try another.",
      "這個數字與列、欄或宮衝突，請換一個。",
      "这个数字与行、列或宫冲突，请换一个。",
      "その数字は行・列・ブロックと重なります。別の数字を試してください。",
      "그 숫자는 행, 열 또는 박스와 충돌합니다. 다른 숫자를 시도하세요.",
      "Ese número entra en conflicto con la fila, columna o bloque. Prueba otro.",
      "Esse número entra em conflito com a linha, coluna ou bloco. Tente outro.",
      "Ce chiffre entre en conflit avec la ligne, la colonne ou le bloc. Essayez-en un autre.",
      "Diese Zahl steht im Konflikt mit Zeile, Spalte oder Block. Versuche eine andere.",
      "Quel numero entra in conflitto con riga, colonna o blocco. Provane un altro.",
      "Это число конфликтует со строкой, столбцом или блоком. Попробуйте другое.",
      "यह संख्या पंक्ति, स्तंभ या बॉक्स से टकराती है। दूसरी संख्या आज़माएँ।",
      "هذا الرقم يتعارض مع الصف أو العمود أو المربع. جرّب رقمًا آخر."
    ),
    hint: L(
      "Hint marks a cell to review. You still choose the number.",
      "提示會標出需要檢查的格子，數字仍由你選擇。",
      "提示会标出需要检查的格子，数字仍由你选择。",
      "ヒントは確認するマスを示します。数字は自分で選びます。",
      "힌트는 확인할 칸을 표시합니다. 숫자는 직접 고르세요.",
      "La pista señala una casilla para revisar. Tú eliges el número.",
      "A dica indica uma casa para revisar. Você escolhe o número.",
      "L’indice signale une case à vérifier. Vous choisissez le chiffre.",
      "Der Tipp markiert ein Feld zum Überprüfen. Die Zahl wählst du selbst.",
      "Il suggerimento indica una casella da controllare. Scegli tu il numero.",
      "Подсказка отметит клетку для проверки. Число выбираете вы.",
      "संकेत जाँचने के लिए एक खाना दिखाता है। संख्या आप चुनें।",
      "يحدد التلميح خانة لمراجعتها، وتختار أنت الرقم."
    ),
    undo: L(
      "Undo restored the previous cell. {remaining} cells remain.",
      "還原了上一格。剩下 {remaining} 格。",
      "撤销了上一格。还剩 {remaining} 格。",
      "前のマスを元に戻しました。残り {remaining} マスです。",
      "이전 칸을 되돌렸습니다. {remaining}칸이 남았습니다.",
      "Deshacer restauró la casilla anterior. Quedan {remaining} casillas.",
      "Desfazer restaurou a casa anterior. Restam {remaining} casas.",
      "Annulation effectuée. Il reste {remaining} cases.",
      "Rückgängig hat das vorherige Feld wiederhergestellt. {remaining} Felder bleiben.",
      "Annullamento eseguito. Restano {remaining} caselle.",
      "Отмена восстановила предыдущую клетку. Осталось клеток: {remaining}.",
      "पहले वाली खाना वापस आई। {remaining} खाने बाकी हैं।",
      "استعاد التراجع الخانة السابقة. تبقت {remaining} خانات."
    ),
    goal: L(
      "Next step: replay {level} in {target} moves or try {next}.",
      "下一步：用 {target} 步重玩{level}，或挑戰{next}。",
      "下一步：用 {target} 步重玩{level}，或挑战{next}。",
      "次の一手：{level}を{target}手で再挑戦するか、{next}に進みましょう。",
      "다음 목표: {target}번으로 {level}을 다시 풀거나 {next}에 도전하세요.",
      "Siguiente paso: repite {level} en {target} movimientos o prueba {next}.",
      "Próximo passo: refaça {level} em {target} movimentos ou tente {next}.",
      "Étape suivante : rejouez {level} en {target} coups ou essayez {next}.",
      "Nächster Schritt: Spiele {level} in {target} Zügen erneut oder versuche {next}.",
      "Prossimo passo: rigioca {level} in {target} mosse o prova {next}.",
      "Следующий шаг: пройдите {level} за {target} ходов или попробуйте {next}.",
      "अगला लक्ष्य: {level} को {target} चालों में फिर हल करें या {next} आज़माएँ।",
      "الخطوة التالية: أعد حل {level} خلال {target} حركات أو جرّب {next}."
    ),
    hardGoal: L(
      "Next step: replay {level} in {target} moves or fewer.",
      "下一步：用 {target} 步或更少重玩{level}。",
      "下一步：用 {target} 步或更少重玩{level}。",
      "次の一手：{level}を{target}手以下で再挑戦しましょう。",
      "다음 목표: {level}을 {target}번 이하로 다시 풀어 보세요.",
      "Siguiente paso: repite {level} en {target} movimientos o menos.",
      "Próximo passo: refaça {level} em {target} movimentos ou menos.",
      "Étape suivante : rejouez {level} en {target} coups ou moins.",
      "Nächster Schritt: Spiele {level} in höchstens {target} Zügen erneut.",
      "Prossimo passo: rigioca {level} in {target} mosse o meno.",
      "Следующий шаг: пройдите {level} за {target} ходов или меньше.",
      "अगला लक्ष्य: {level} को {target} चालों या कम में फिर हल करें।",
      "الخطوة التالية: أعد حل {level} خلال {target} حركات أو أقل."
    ),
  };
  const navalCopy = {
    cell: L("Row {row}, Column {col}: {state}", "第 {row} 行，第 {col} 列：{state}", "第 {row} 行，第 {col} 列：{state}", "{row}行 {col}列：{state}", "{row}행 {col}열: {state}", "Fila {row}, columna {col}: {state}", "Linha {row}, coluna {col}: {state}", "Ligne {row}, colonne {col} : {state}", "Zeile {row}, Spalte {col}: {state}", "Riga {row}, colonna {col}: {state}", "Строка {row}, столбец {col}: {state}", "पंक्ति {row}, स्तंभ {col}: {state}", "الصف {row}، العمود {col}: {state}"),
    emptyPlacement: L("empty placement cell", "空白配置格", "空白放置格", "配置できる空きマス", "배치 가능한 빈 칸", "casilla vacía para colocar", "casa vazia para posicionar", "case vide à placer", "leeres Feld zum Platzieren", "casella vuota da posizionare", "свободная клетка для постановки", "रखने के लिए खाली खाना", "خانة فارغة للوضع"),
    ownWater: L("unshot water", "尚未被攻擊的海水", "尚未被攻击的海水", "未攻撃の海域", "아직 공격받지 않은 물", "agua sin disparar", "água ainda não atingida", "eau non ciblée", "unbeschossenes Wasser", "acqua non attaccata", "необстрелянная вода", "अभी तक न निशाना बनाया गया पानी", "ماء لم يُستهدف بعد"),
    yourShip: L("your ship", "你的船艦", "你的舰船", "自分の艦船", "내 함선", "tu barco", "seu navio", "votre navire", "dein Schiff", "la tua nave", "ваш корабль", "आपका जहाज़", "سفينتك"),
    yourShipHit: L("your ship hit", "你的船艦已被命中", "你的舰船已被命中", "自分の艦船に命中", "내 함선 피격", "tu barco alcanzado", "seu navio atingido", "votre navire touché", "dein Schiff getroffen", "la tua nave colpita", "ваш корабль подбит", "आपके जहाज़ पर प्रहार", "أصيبت سفينتك"),
    opponentMiss: L("opponent missed water", "對手未命中的海水", "对手未命中的海水", "相手が外した海域", "상대가 빗나간 물", "agua donde el rival falló", "água onde o oponente errou", "eau où l’adversaire a manqué", "vom Gegner verfehltes Wasser", "acqua dove l’avversario ha mancato", "вода, по которой соперник промахнулся", "पानी पर प्रतिद्वंद्वी की चूक", "ماء أخطأه الخصم"),
    unknownTarget: L("unknown target", "未知目標", "未知目标", "未知の目標", "알 수 없는 목표", "objetivo desconocido", "alvo desconhecido", "cible inconnue", "unbekanntes Ziel", "bersaglio sconosciuto", "неизвестная цель", "अज्ञात लक्ष्य", "هدف مجهول"),
    hitShip: L("hit ship", "命中船艦", "命中舰船", "艦船に命中", "함선 명중", "barco alcanzado", "navio atingido", "navire touché", "Schiff getroffen", "nave colpita", "корабль поражён", "जहाज़ पर प्रहार", "إصابة سفينة"),
    missedWater: L("missed water", "未命中海水", "未命中海水", "外れた海域", "빗나간 물", "agua sin impacto", "água sem acerto", "eau manquée", "Wasser verfehlt", "acqua mancata", "мимо по воде", "पानी पर चूक", "طلقة أخطأت الماء"),
  };
  const hanoiCopy = {
    minimumMoves: L("Moves: {moves} · Minimum: {minimum}", "步數：{moves} · 最少：{minimum}", "步数：{moves} · 最少：{minimum}", "手数：{moves} ・ 最短：{minimum}", "이동: {moves} · 최소: {minimum}", "Movimientos: {moves} · Mínimo: {minimum}", "Movimentos: {moves} · Mínimo: {minimum}", "Coups : {moves} · Minimum : {minimum}", "Züge: {moves} · Minimum: {minimum}", "Mosse: {moves} · Minimo: {minimum}", "Ходы: {moves} · Минимум: {minimum}", "चालें: {moves} · न्यूनतम: {minimum}", "الحركات: {moves} · الحد الأدنى: {minimum}"),
    pegLabel: L("Peg {peg}", "第 {peg} 根柱", "第 {peg} 根柱", "ペグ {peg}", "페그 {peg}", "Poste {peg}", "Pino {peg}", "Piquet {peg}", "Stab {peg}", "Perno {peg}", "Колышек {peg}", "खूंटी {peg}", "الوتد {peg}"),
    goalPeg: L("The full tower is on Peg {peg}. Move it to the goal peg before finishing.", "完整塔目前在第 {peg} 根柱，請先移到目標柱再完成。", "完整塔目前在第 {peg} 根柱，请先移到目标柱再完成。", "すべてのディスクがペグ {peg} にあります。完成するには目標ペグへ移してください。", "전체 탑이 페그 {peg}에 있습니다. 완료하려면 목표 페그로 옮기세요.", "La torre completa está en el poste {peg}. Muévela al poste objetivo antes de terminar.", "A torre completa está no pino {peg}. Mova-a para o pino objetivo antes de concluir.", "La tour complète est sur le piquet {peg}. Déplacez-la vers le piquet cible avant de terminer.", "Der vollständige Turm steht auf Stab {peg}. Verschiebe ihn zum Zielstab, bevor du abschließt.", "La torre completa è sul perno {peg}. Spostala sul perno obiettivo prima di concludere.", "Башня целиком стоит на колышке {peg}. Переместите её на целевой колышек, чтобы завершить.", "पूरा टावर खूंटी {peg} पर है। पूरा करने से पहले इसे लक्ष्य खूंटी पर ले जाएँ।", "البرج الكامل على الوتد {peg}. انقله إلى الوتد الهدف قبل الإنهاء."),
  };
  function fillTemplate(template, values) { return Object.entries(values).reduce((value, [key, replacement]) => value.replace(`{${key}}`, String(replacement)), template); }
  function mineCellLabel(row, col, state) { return fillTemplate(text(mineCopy.cell), { row, col, state }); }
  const connectOpponentThinking = L(
    "Opponent thinking…", "對手思考中…", "对手思考中…", "相手が考えています…", "상대가 생각 중…", "El rival está pensando…", "O oponente está pensando…", "L’adversaire réfléchit…", "Der Gegner denkt nach…", "L’avversario sta pensando…", "Соперник думает…", "प्रतिद्वंद्वी सोच रहा है…", "الخصم يفكر…"
  );
  const fourPreview = L(
    "Owner Preview · Not public", "擁有者預覽 · 尚未公開", "所有者预览 · 尚未公开", "オーナー向けプレビュー · 未公開", "소유자 미리보기 · 공개 전", "Vista previa del propietario · No público", "Prévia do proprietário · Não público", "Aperçu propriétaire · Non public", "Vorschau für den Eigentümer · Nicht öffentlich", "Anteprima del proprietario · Non pubblico", "Предпросмотр для владельца · Не опубликовано", "मालिक का पूर्वावलोकन · सार्वजनिक नहीं", "معاينة المالك · غير منشورة"
  );
  const connectCellLabel = L(
    "Column {column}, Row {row}", "第 {column} 欄，第 {row} 列", "第 {column} 列，第 {row} 行", "第{column}列、第{row}行", "{column}열, {row}행", "Columna {column}, fila {row}", "Coluna {column}, linha {row}", "Colonne {column}, ligne {row}", "Spalte {column}, Zeile {row}", "Colonna {column}, riga {row}", "Столбец {column}, строка {row}", "स्तंभ {column}, पंक्ति {row}", "العمود {column}، الصف {row}"
  );
  const connectHint = {
    win: L(
      "Column {column} completes four now. You still choose whether to play it.",
      "第 {column} 欄現在能連成四子。要不要落子，仍由你決定。",
      "第 {column} 列现在能连成四子。要不要落子，仍由你决定。",
      "第 {column} 列なら今すぐ4つつながります。置くかどうかはあなたが決めます。",
      "{column}열에 놓으면 지금 네 개가 이어집니다. 둘지는 직접 결정하세요.",
      "La columna {column} completa cuatro ahora. Tú decides si jugarla.",
      "A coluna {column} completa quatro agora. Você ainda decide se vai jogar.",
      "La colonne {column} aligne quatre pions maintenant. C’est vous qui décidez de la jouer.",
      "Spalte {column} bildet jetzt vier in einer Reihe. Du entscheidest selbst, ob du sie spielst.",
      "La colonna {column} completa quattro ora. Sei tu a decidere se giocarla.",
      "Столбец {column} прямо сейчас замыкает ряд из четырёх. Решать, играть ли его, вам.",
      "कॉलम {column} अभी चार की लाइन पूरी करता है। चाल चलनी है या नहीं, यह आप तय करते हैं।",
      "العمود {column} يكمل أربعة الآن. ما زلت أنت من يقرر اللعب."
    ),
    block: L(
      "Column {column} blocks the opponent’s four-in-a-row threat. You still choose the move.",
      "第 {column} 欄能擋住對手的四子威脅。要不要落子，仍由你決定。",
      "第 {column} 列可以挡住对手的四子威胁。要不要落子，仍由你决定。",
      "第 {column} 列なら相手の4つ並びを防げます。置くかどうかはあなたが決めます。",
      "{column}열은 상대의 네 개 연결 위협을 막습니다. 둘지는 직접 결정하세요.",
      "La columna {column} bloquea la amenaza de cuatro del rival. Tú decides si jugarla.",
      "A coluna {column} bloqueia a ameaça de quatro do oponente. Você decide se vai jogar.",
      "La colonne {column} bloque la menace de quatre de l’adversaire. C’est vous qui décidez.",
      "Spalte {column} blockiert die Vierer-Drohung des Gegners. Du entscheidest selbst.",
      "La colonna {column} blocca la minaccia di quattro dell’avversario. Decidi tu se giocarla.",
      "Столбец {column} блокирует угрозу соперника собрать ряд из четырёх. Решать вам.",
      "कॉलम {column} प्रतिद्वंद्वी की चार की लाइन वाली धमकी रोकता है। चाल आप चुनते हैं।",
      "العمود {column} يصد تهديد الخصم بإكمال أربعة. وما زلت أنت من يختار الحركة."
    ),
    center: L(
      "Column {column} keeps the centre open for more lines. You still choose the move.",
      "第 {column} 欄能保留更多中央連線。要不要落子，仍由你決定。",
      "第 {column} 列可以保留更多中央连线。要不要落子，仍由你决定。",
      "第 {column} 列なら中央の連結を広げやすくなります。置くかどうかはあなたが決めます。",
      "{column}열은 중앙 연결을 열어 둡니다. 둘지는 직접 결정하세요.",
      "La columna {column} mantiene abierto el centro para más líneas. Tú decides si jugarla.",
      "A coluna {column} mantém o centro aberto para criar mais linhas. Você decide se vai jogar.",
      "La colonne {column} garde le centre ouvert pour créer d’autres lignes. C’est vous qui décidez.",
      "Spalte {column} hält die Mitte für weitere Reihen offen. Du entscheidest selbst.",
      "La colonna {column} lascia aperto il centro per altre linee. Decidi tu se giocarla.",
      "Столбец {column} оставляет центр открытым для новых линий. Решать вам.",
      "कॉलम {column} बीच की राह खुली रखता है ताकि और लाइनें बन सकें। चाल आप चुनते हैं।",
      "العمود {column} يبقي الوسط مفتوحًا لمزيد من الخطوط. وما زلت أنت من يختار."
    ),
    wait: L(
      "The opponent is thinking. Ask for a Hint after your turn returns.",
      "對手正在思考，等你的回合回來再使用提示。",
      "对手正在思考，等你的回合回来再使用提示。",
      "相手が考えています。自分の番に戻ってからヒントを使いましょう。",
      "상대가 생각 중입니다. 내 차례가 돌아오면 힌트를 사용하세요.",
      "El rival está pensando. Usa la pista cuando vuelva tu turno.",
      "O oponente está pensando. Use a dica quando sua vez voltar.",
      "L’adversaire réfléchit. Utilisez l’indice quand votre tour reviendra.",
      "Der Gegner denkt nach. Nutze den Tipp, sobald du wieder dran bist.",
      "L’avversario sta pensando. Usa il suggerimento quando torna il tuo turno.",
      "Соперник думает. Используйте подсказку, когда снова наступит ваш ход.",
      "प्रतिद्वंद्वी सोच रहा है। आपकी बारी लौटने पर संकेत लें।",
      "الخصم يفكر. استخدم التلميح بعد عودة دورك."
    ),
  };
  const connectResult = {
    win: L(
      "Replay goal: Match this {moves}-drop clear, then try {nextLevel}.",
      "再玩目標：用 {moves} 次落子完成，再挑戰{nextLevel}。",
      "重玩目标：用 {moves} 次落子完成，再挑战{nextLevel}。",
      "リプレイ目標：{moves}手でクリアしてから、{nextLevel}に挑戦しましょう。",
      "다시 하기 목표: {moves}번 놓기로 클리어한 뒤 {nextLevel}에 도전하세요.",
      "Meta de repetición: completa en {moves} jugadas y luego prueba {nextLevel}.",
      "Meta da revanche: vença em {moves} jogadas e depois tente {nextLevel}.",
      "Objectif de revanche : gagnez en {moves} coups, puis essayez {nextLevel}.",
      "Replay-Ziel: Schaffe den Sieg in {moves} Zügen und probiere dann {nextLevel}.",
      "Obiettivo replay: vinci in {moves} mosse, poi prova {nextLevel}.",
      "Цель повтора: победите за {moves} ходов, затем попробуйте {nextLevel}.",
      "फिर खेलने का लक्ष्य: {moves} चालों में जीतें, फिर {nextLevel} आज़माएँ।",
      "هدف الإعادة: حقق الفوز خلال {moves} حركات، ثم جرّب {nextLevel}."
    ),
    hard: L(
      "Replay goal: Beat this clear with {target} player drops or fewer.",
      "再玩目標：用 {target} 次落子或更少擊敗本局。",
      "重玩目标：用 {target} 次落子或更少赢下本局。",
      "リプレイ目標：{target}手以下でこの盤面に勝ちましょう。",
      "다시 하기 목표: {target}번 이하로 이 판을 이겨 보세요.",
      "Meta de repetición: gana esta partida en {target} jugadas o menos.",
      "Meta da revanche: vença esta partida em {target} jogadas ou menos.",
      "Objectif de revanche : gagnez cette partie en {target} coups ou moins.",
      "Replay-Ziel: Gewinne diese Partie in höchstens {target} Zügen.",
      "Obiettivo replay: vinci questa partita in {target} mosse o meno.",
      "Цель повтора: победите в этой партии за {target} ходов или меньше.",
      "फिर खेलने का लक्ष्य: इस गेम को {target} चालों या कम में जीतें।",
      "هدف الإعادة: اربح هذه الجولة خلال {target} حركات أو أقل."
    ),
    loss: L(
      "Replay goal: Clear this {level} board in {moves} player drops or fewer.",
      "再玩目標：在 {level} 棋盤用 {moves} 次落子或更少完成。",
      "重玩目标：在{level}棋盘用 {moves} 次落子或更少完成。",
      "リプレイ目標：{level}の盤面を{moves}手以下でクリアしましょう。",
      "다시 하기 목표: {level} 보드를 {moves}번 이하로 클리어하세요.",
      "Meta de repetición: completa este tablero {level} en {moves} jugadas o menos.",
      "Meta da revanche: complete este tabuleiro {level} em {moves} jogadas ou menos.",
      "Objectif de revanche : terminez ce plateau {level} en {moves} coups ou moins.",
      "Replay-Ziel: Schaffe dieses {level}-Brett in höchstens {moves} Zügen.",
      "Obiettivo replay: completa questa tavola {level} in {moves} mosse o meno.",
      "Цель повтора: пройдите поле {level} за {moves} ходов или меньше.",
      "फिर खेलने का लक्ष्य: इस {level} बोर्ड को {moves} चालों या कम में पूरा करें।",
      "هدف الإعادة: أكمل لوحة {level} خلال {moves} حركات أو أقل."
    ),
  };
  const codeRemaining = L(
    "Slots remaining", "剩餘欄位", "剩余栏位", "残りのスロット", "남은 칸", "Espacios restantes", "Espaços restantes", "Emplacements restants", "Verbleibende Felder", "Spazi rimanenti", "Осталось ячеек", "बाकी स्थान", "الخانات المتبقية"
  );
  const reversiDifficultyPolicy = {
    easy: L(
      "Easy captures the fewest discs it can.", "簡單：電腦會選擇翻轉最少棋子的走法。", "简单：电脑会选择翻转最少棋子的走法。", "かんたん：コンピューターは返す石が最も少ない手を選びます。", "쉬움: 컴퓨터가 가장 적은 돌을 뒤집는 수를 둡니다.", "Fácil captura la menor cantidad posible de fichas.", "Fácil captura o menor número possível de peças.", "Facile retourne le moins de pions possible.", "Leicht dreht möglichst wenige Steine um.", "Facile cattura il minor numero possibile di pedine.", "Легко: компьютер переворачивает как можно меньше фишек.", "आसान स्तर कम से कम मोहरे पलटता है।", "السهل يقلب أقل عدد ممكن من الأقراص."
    ),
    medium: L(
      "Medium captures the most discs available now.", "中等：電腦會選擇當下翻轉最多棋子的走法。", "中等：电脑会选择当前翻转最多棋子的走法。", "ふつう：今すぐ最も多くの石を返せる手を選びます。", "보통: 지금 가장 많은 돌을 뒤집는 수를 둡니다.", "Medio captura la mayor cantidad disponible ahora.", "Médio captura o maior número disponível agora.", "Moyen retourne le plus de pions possible immédiatement.", "Mittel dreht sofort möglichst viele Steine um.", "Medio cattura subito il maggior numero di pedine.", "Средне: компьютер сразу переворачивает максимум фишек.", "मध्यम स्तर अभी सबसे अधिक मोहरे पलटता है।", "المتوسط يقلب أكبر عدد متاح الآن من الأقراص."
    ),
    hard: L(
      "Hard hunts corners and safe edges, and avoids risky corner traps.", "困難：電腦會搶角落與安全邊線，並避開危險的角落陷阱。", "困难：电脑会抢角落与安全边线，并避开危险的角落陷阱。", "むずかしい：角と安全な辺を狙い、危険な角のわなを避けます。", "어려움: 모서리와 안전한 가장자리를 노리고 위험한 모서리 함정을 피합니다.", "Difícil busca esquinas y bordes seguros, y evita trampas junto a las esquinas.", "Difícil busca cantos e bordas seguras e evita armadilhas perto dos cantos.", "Difficile vise les coins et les bords sûrs, et évite les pièges près des coins.", "Schwer sucht Ecken und sichere Kanten und meidet riskante Eckfallen.", "Difficile cerca angoli e bordi sicuri ed evita le trappole vicino agli angoli.", "Сложно: компьютер стремится к углам и безопасным краям, избегая ловушек у углов.", "कठिन स्तर कोनों और सुरक्षित किनारों को चुनता है तथा कोने के जाल से बचता है।", "الصعب يطارد الزوايا والحواف الآمنة ويتجنب أفخاخ الزوايا الخطرة."
    ),
  };
  const reversiReply = L(
    "{level} AI chose {square} and captured {count}.", "{level} 電腦選擇 {square}，翻轉 {count} 枚棋子。", "{level} 电脑选择 {square}，翻转 {count} 枚棋子。", "{level} AI は {square} を選び、{count} 個返しました。", "{level} AI가 {square}을 선택해 {count}개를 뒤집었습니다.", "La IA {level} eligió {square} y capturó {count}.", "A IA {level} escolheu {square} e capturou {count}.", "L’IA {level} a choisi {square} et retourné {count} pion(s).", "KI {level} wählte {square} und drehte {count} Stein(e) um.", "L'IA {level} ha scelto {square} e catturato {count} pedina/e.", "ИИ ({level}) выбрал {square} и перевернул {count} фишек.", "{level} AI ने {square} चुना और {count} मोहरे पलटे।", "اختار الذكاء {level} الخانة {square} وقلب {count} قرصًا."
  );
  const reversiPayoff = {
    corner: L(
      "Corner secured: this disc cannot be flipped.", "角落已守住：這枚棋子無法被翻轉。", "角落已守住：这枚棋子无法被翻转。", "角を確保：この石は返されません。", "모서리 확보: 이 돌은 뒤집히지 않습니다.", "Esquina asegurada: esta ficha no puede voltearse.", "Canto garantido: esta peça não pode ser virada.", "Coin sécurisé : ce pion ne peut pas être retourné.", "Ecke gesichert: Dieser Stein kann nicht umgedreht werden.", "Angolo assicurato: questa pedina non può essere rovesciata.", "Угол закреплён: эту фишку нельзя перевернуть.", "कोना सुरक्षित: इस मोहरे को पलटा नहीं जा सकता।", "تم تأمين الزاوية: لا يمكن قلب هذا القرص."
    ),
    cornerAdjacent: L(
      "Corner-adjacent move: keep the open corner in mind.", "靠角落走法：留意仍開放的角落。", "靠角落走法：留意仍开放的角落。", "角の隣の手：空いた角を意識しましょう。", "모서리 옆 수: 열린 모서리를 염두에 두세요.", "Jugada junto a la esquina: vigila la esquina abierta.", "Jogada junto ao canto: fique de olho no canto aberto.", "Coup près du coin : gardez le coin ouvert en tête.", "Zug neben der Ecke: Behalte die offene Ecke im Blick.", "Mossa vicino all'angolo: tieni d'occhio l'angolo aperto.", "Ход рядом с углом: следите за свободным углом.", "कोने के पास चाल: खुले कोने पर ध्यान दें।", "حركة بجانب الزاوية: راقب الزاوية المفتوحة."
    ),
    edge: L(
      "Edge move: the boundary can shape your next options.", "邊線走法：邊界會影響下一步選擇。", "边线走法：边界会影响下一步选择。", "辺の手：境界が次の選択肢を形作ります。", "가장자리 수: 경계가 다음 선택지를 만들 수 있습니다.", "Jugada de borde: el límite puede orientar tus próximas opciones.", "Jogada na borda: o limite pode orientar suas próximas opções.", "Coup sur le bord : la limite peut guider vos prochains choix.", "Kantenzug: Die Grenze kann deine nächsten Optionen formen.", "Mossa sul bordo: il limite può guidare le prossime scelte.", "Ход у края: граница может повлиять на следующие варианты.", "किनारे की चाल: सीमा आपके अगले विकल्पों को आकार दे सकती है।", "حركة على الحافة: قد يوجّه الحد خياراتك التالية."
    ),
    mobilityUp: L(
      "More options opened: {count} legal moves now.", "選擇變多：現在有 {count} 個合法走法。", "选择变多：现在有 {count} 个合法走法。", "選択肢が増加：合法手は {count} 個です。", "선택지 증가: 이제 합법적인 수가 {count}개입니다.", "Más opciones: ahora hay {count} jugadas legales.", "Mais opções: agora há {count} jogadas legais.", "Plus de choix : {count} coups légaux maintenant.", "Mehr Optionen: Jetzt gibt es {count} legale Züge.", "Più opzioni: ora ci sono {count} mosse legali.", "Вариантов больше: теперь доступно ходов: {count}.", "विकल्प बढ़े: अब {count} कानूनी चालें हैं।", "خيارات أكثر: هناك الآن {count} حركات قانونية."
    ),
    mobilityDown: L(
      "Fewer options now: {count} legal moves remain.", "選擇變少：現在剩下 {count} 個合法走法。", "选择变少：现在剩下 {count} 个合法走法。", "選択肢が減少：合法手は {count} 個残っています。", "선택지 감소: 이제 합법적인 수가 {count}개 남았습니다.", "Menos opciones: quedan {count} jugadas legales.", "Menos opções: restam {count} jogadas legais.", "Moins de choix : il reste {count} coups légaux.", "Weniger Optionen: {count} legale Züge bleiben.", "Meno opzioni: restano {count} mosse legali.", "Вариантов меньше: осталось ходов: {count}.", "विकल्प घटे: अब {count} कानूनी चालें बची हैं।", "خيارات أقل: تبقى {count} حركات قانونية."
    ),
    mobilitySteady: L(
      "Position held: {count} legal moves remain.", "局勢維持：現在剩下 {count} 個合法走法。", "局势维持：现在剩下 {count} 个合法走法。", "位置を維持：合法手は {count} 個残っています。", "포지션 유지: 합법적인 수가 {count}개 남았습니다.", "Posición estable: quedan {count} jugadas legales.", "Posição mantida: restam {count} jogadas legais.", "Position stable : il reste {count} coups légaux.", "Position gehalten: {count} legale Züge bleiben.", "Posizione mantenuta: restano {count} mosse legali.", "Позиция сохранена: осталось ходов: {count}.", "स्थिति कायम: अब {count} कानूनी चालें बची हैं।", "الوضع ثابت: تبقى {count} حركات قانونية."
    ),
  };
  const quickStart = L(
    "Choose a level, read the rule above, then use Hint for one safe next idea, Undo to reverse a choice, or New Puzzle to reset the board.",
    "選擇難度、閱讀上方規則，再用提示查看一個安全方向、用還原撤回選擇，或用新謎題重設盤面。",
    "选择难度、阅读上方规则，再用提示查看一个安全方向、用撤销撤回选择，或用新谜题重置盘面。",
    "難易度を選び、上のルールを読んでから、ヒントで安全な次の手を確認し、元に戻すで選択を戻すか、新しいパズルで盤面をリセットします。",
    "난이도를 고르고 위 규칙을 읽은 뒤 힌트로 안전한 다음 수를 확인하거나 되돌리기로 선택을 취소하고 새 퍼즐로 보드를 초기화하세요.",
    "Elige una dificultad, lee la regla y usa Pista para ver una idea segura, Deshacer para revertir una elección o Nuevo puzzle para reiniciar el tablero.",
    "Escolha uma dificuldade, leia a regra e use Dica para ver uma ideia segura, Desfazer para voltar uma escolha ou Novo quebra-cabeça para reiniciar o tabuleiro.",
    "Choisissez une difficulté, lisez la règle, puis utilisez Indice pour voir une idée sûre, Annuler pour revenir en arrière ou Nouveau puzzle pour réinitialiser le plateau.",
    "Wähle eine Schwierigkeit, lies die Regel und nutze Tipp für eine sichere Idee, Rückgängig zum Zurücknehmen oder Neues Rätsel zum Zurücksetzen.",
    "Scegli una difficoltà, leggi la regola e usa Suggerimento per vedere un'idea sicura, Annulla per tornare indietro o Nuovo puzzle per azzerare la tavola.",
    "Выберите сложность, прочитайте правило и используйте подсказку для безопасной идеи, отмену для возврата хода или новую задачу для сброса поля.",
    "कठिनाई चुनें, नियम पढ़ें और सुरक्षित विचार के लिए संकेत, चुनाव पलटने के लिए पहले जैसा, या बोर्ड रीसेट करने के लिए नई पहेली इस्तेमाल करें।",
    "اختر مستوى الصعوبة واقرأ القاعدة، ثم استخدم التلميح لمعرفة فكرة آمنة، أو التراجع لعكس اختيار، أو لغز جديد لإعادة ضبط اللوحة."
  );
  const lightsCopy = {
    bestLabel: L(
      "Best: {moves} moves",
      "最佳：{moves} 步",
      "最佳：{moves} 步",
      "ベスト：{moves}手",
      "최고 기록: {moves}수",
      "Mejor marca: {moves} movimientos",
      "Melhor: {moves} movimentos",
      "Meilleur : {moves} coups",
      "Bestwert: {moves} Züge",
      "Migliore: {moves} mosse",
      "Лучший результат: {moves} ходов",
      "सर्वश्रेष्ठ: {moves} चालें",
      "الأفضل: {moves} حركة"
    ),
    hintExplanation: L(
      "Hint marks one solver step; you still choose the tile.",
      "提示會標出一步解法；仍由你選擇要按哪一格。",
      "提示会标出一步解法；仍由你选择要按哪一格。",
      "ヒントは解法の一手を示します。押すマスは自分で選びます。",
      "힌트는 해법의 한 수를 표시합니다. 누를 칸은 직접 고르세요.",
      "La pista marca un paso de la solución; tú eliges la casilla.",
      "A dica marca um passo da solução; você ainda escolhe a casa.",
      "L’indice marque une étape de la solution ; vous choisissez toujours la case.",
      "Der Tipp markiert einen Lösungsschritt; das Feld wählst du selbst.",
      "Il suggerimento indica un passo della soluzione; scegli tu la casella.",
      "Подсказка отмечает один шаг решения; клетку выбираете вы.",
      "संकेत हल का एक कदम दिखाता है; खाना आपको खुद चुनना है।",
      "يحدد التلميح خطوة من الحل؛ وما زلت تختار الخلية."
    ),
    hintedCell: L(
      "Hint: Row {row}, Column {col}: {state}",
      "提示：第 {row} 列，第 {col} 欄：{state}",
      "提示：第 {row} 行，第 {col} 列：{state}",
      "ヒント：{row}行 {col}列：{state}",
      "힌트: {row}행 {col}열: {state}",
      "Pista: fila {row}, columna {col}: {state}",
      "Dica: linha {row}, coluna {col}: {state}",
      "Indice : ligne {row}, colonne {col} : {state}",
      "Tipp: Zeile {row}, Spalte {col}: {state}",
      "Suggerimento: riga {row}, colonna {col}: {state}",
      "Подсказка: строка {row}, столбец {col}: {state}",
      "संकेत: पंक्ति {row}, स्तंभ {col}: {state}",
      "تلميح: الصف {row}، العمود {col}: {state}"
    ),
    cellOn: L(
      "Light on",
      "亮燈",
      "亮灯",
      "点灯",
      "켜짐",
      "encendida",
      "acesa",
      "allumée",
      "an",
      "accesa",
      "включена",
      "चालू",
      "مضاءة"
    ),
    cellOff: L(
      "Light off",
      "熄燈",
      "熄灯",
      "消灯",
      "꺼짐",
      "apagada",
      "apagada",
      "éteinte",
      "aus",
      "spenta",
      "выключена",
      "बंद",
      "مطفأة"
    ),
    cellLabel: L(
      "Row {row}, Column {col}: {state}",
      "第 {row} 列，第 {col} 欄：{state}",
      "第 {row} 行，第 {col} 列：{state}",
      "{row}行 {col}列：{state}",
      "{row}행 {col}열: {state}",
      "Fila {row}, columna {col}: {state}",
      "Linha {row}, coluna {col}: {state}",
      "Ligne {row}, colonne {col} : {state}",
      "Zeile {row}, Spalte {col}: {state}",
      "Riga {row}, colonna {col}: {state}",
      "Строка {row}, столбец {col}: {state}",
      "पंक्ति {row}, स्तंभ {col}: {state}",
      "الصف {row}، العمود {col}: {state}"
    )
  };
  const titles = {
    "minefield-logic": L("Minefield Logic", "地雷邏輯", "地雷逻辑", "マインフィールド・ロジック", "마인필드 로직", "Lógica del campo minado", "Lógica do Campo Minado", "Logique du champ miné", "Minenfeld-Logik", "Logica del campo minato", "Логика минного поля", "माइनफील्ड लॉजिक", "منطق حقل الألغام"),
    sudoku: L("Sudoku", "數獨", "数独", "数独", "스도쿠", "Sudoku", "Sudoku", "Sudoku", "Sudoku", "Sudoku", "Судоку", "सुडोकू", "سودوكو"),
    "lights-out": L("Lights Out", "熄燈遊戲", "熄灯游戏", "ライツアウト", "라이트 아웃", "Apaga las luces", "Apague as Luzes", "Extinction des lumières", "Licht aus", "Spegni le luci", "Погаси свет", "लाइट्स आउट", "إطفاء الأنوار"),
    "peg-solitaire": L("Peg Solitaire", "孔明棋", "孔明棋", "ペグ・ソリティア", "페그 솔리테어", "Solitario de clavijas", "Solitário de Pinos", "Solitaire à pions", "Peg-Solitaire", "Solitario con pioli", "Пег-солитер", "पेग सॉलिटेयर", "سوليتير القفز"),
    "sliding-15": L("Sliding 15", "十五滑塊", "十五滑块", "スライディング15", "15 퍼즐", "Quince deslizante", "Quinze Deslizante", "Taquin 15", "Schiebepuzzle 15", "Puzzle 15 scorrevole", "Пятнашки", "स्लाइडिंग 15", "لغز الخمسة عشر"),
    "code-breaker": L("Code Breaker", "密碼推理", "密码推理", "コードブレーカー", "코드 브레이커", "Descifra el código", "Quebra-Código", "Casse-code", "Codeknacker", "Codice segreto", "Взломщик кодов", "कोड ब्रेकर", "كاسر الشفرة"),
    "tower-of-hanoi": L("Tower of Hanoi", "河內塔", "河内塔", "ハノイの塔", "하노이 탑", "Torres de Hanói", "Torre de Hanói", "Tours de Hanoï", "Türme von Hanoi", "Torre di Hanoi", "Ханойская башня", "हनोई टावर", "برج هانوي"),
    reversi: L("Reversi", "黑白棋", "黑白棋", "リバーシ", "리버시", "Reversi", "Reversi", "Reversi", "Reversi", "Reversi", "Реверси", "रिवर्सी", "ريفيرسي"),
    "four-in-a-row": L("Four in a Row", "四子棋", "四子棋", "四目並べ", "사목", "Cuatro en línea", "Quatro em Linha", "Puissance quatre", "Vier gewinnt", "Forza quattro", "Четыре в ряд", "कनेक्ट फोर", "أربع على التوالي"),
    "naval-battle": L("Naval Battle", "海戰棋", "海战棋", "海戦ゲーム", "해전", "Batalla naval", "Batalha Naval", "Bataille navale", "Seeschlacht", "Battaglia navale", "Морской бой", "नौसैनिक युद्ध", "المعركة البحرية"),
  };
  const types = {
    "minefield-logic": L("Deduction Puzzle", "推理益智", "推理益智", "推理パズル", "추리 퍼즐", "Rompecabezas de deducción", "Quebra-cabeça de dedução", "Puzzle de déduction", "Logikrätsel", "Puzzle deduttivo", "Логическая головоломка", "तर्क पहेली", "لغز استنتاج"),
    sudoku: L("Number Logic", "數字邏輯", "数字逻辑", "数字ロジック", "숫자 논리", "Lógica numérica", "Lógica numérica", "Logique numérique", "Zahlenlogik", "Logica numerica", "Числовая логика", "संख्या तर्क", "منطق الأرقام"),
    "lights-out": L("Switch Puzzle", "開關益智", "开关益智", "スイッチパズル", "스위치 퍼즐", "Puzzle de interruptores", "Puzzle de interruptores", "Puzzle de boutons", "Schalterrätsel", "Puzzle di interruttori", "Головоломка с переключателями", "स्विच पहेली", "لغز المفاتيح"),
    "peg-solitaire": L("Jump-and-Clear Puzzle", "跳躍消除益智", "跳跃消除益智", "ジャンプ消去パズル", "점프 제거 퍼즐", "Puzzle de saltos", "Puzzle de saltos", "Puzzle de sauts", "Sprung-Puzzle", "Puzzle a salti", "Прыжковая головоломка", "कूदकर हटाने की पहेली", "لغز القفز والإزالة"),
    "sliding-15": L("Sliding Number Puzzle", "數字滑塊", "数字滑块", "数字スライドパズル", "숫자 슬라이드 퍼즐", "Puzzle numérico deslizante", "Puzzle numérico deslizante", "Taquin numérique", "Zahlen-Schiebepuzzle", "Puzzle numerico scorrevole", "Числовой пятнашки", "संख्या स्लाइड पहेली", "لغز الأرقام المنزلق"),
    "code-breaker": L("Pattern Deduction", "圖案推理", "图案推理", "パターン推理", "패턴 추리", "Deducción de patrones", "Dedução de padrões", "Déduction de motifs", "Musterlogik", "Deduzione di schemi", "Логика узора", "पैटर्न तर्क", "استنتاج الأنماط"),
    "tower-of-hanoi": L("Planning Puzzle", "規劃益智", "规划益智", "計画パズル", "계획 퍼즐", "Puzzle de planificación", "Puzzle de planejamento", "Puzzle de planification", "Planungsrätsel", "Puzzle di pianificazione", "Головоломка планирования", "योजना पहेली", "لغز التخطيط"),
    reversi: L("Strategy Board Game", "策略棋盤遊戲", "策略棋盘游戏", "戦略ボードゲーム", "전략 보드게임", "Juego de estrategia", "Jogo de estratégia", "Jeu de stratégie", "Strategiespiel", "Gioco strategico", "Стратегическая игра", "रणनीति बोर्ड गेम", "لعبة لوحية استراتيجية"),
    "four-in-a-row": L("Gravity Strategy Game", "重力策略遊戲", "重力策略游戏", "重力ストラテジー", "중력 전략 게임", "Estrategia con gravedad", "Estratégia de gravidade", "Stratégie gravitaire", "Schwerkraft-Strategie", "Strategia gravitazionale", "Стратегия с гравитацией", "गुरुत्व रणनीति", "استراتيجية الجاذبية"),
    "naval-battle": L("Hidden-Grid Strategy", "隱藏棋盤策略", "隐藏棋盘策略", "隠し盤面ストラテジー", "숨은 보드 전략", "Estrategia de cuadrícula oculta", "Estratégia de grade oculta", "Stratégie de grille cachée", "Verdeckte-Raster-Strategie", "Strategia a griglia nascosta", "Стратегия скрытой сетки", "रणनीति छिपी ग्रिड", "استراتيجية الشبكة المخفية"),
  };
  const blurbs = {
    "minefield-logic": L("Reveal safe cells, read the numbers, and mark every hidden mine.", "翻開安全格、讀懂數字，標記所有隱藏地雷。", "翻开安全格、读懂数字，标记所有隐藏地雷。", "安全なマスを開き、数字を読み、地雷を見つけます。", "안전한 칸을 열고 숫자를 읽어 지뢰를 표시하세요.", "Abre casillas seguras, lee los números y marca las minas.", "Abra casas seguras, leia os números e marque as minas.", "Ouvrez les cases sûres, lisez les chiffres et marquez les mines.", "Öffne sichere Felder, lies die Zahlen und markiere Minen.", "Apri le caselle sicure, leggi i numeri e segnala le mine.", "Открывайте безопасные клетки, читайте числа и отмечайте мины.", "सुरक्षित खाने खोलें, संख्याएँ पढ़ें और खानों को चिह्नित करें।", "افتح الخلايا الآمنة واقرأ الأرقام وحدد الألغام."),
    sudoku: L("Fill every row, column, and 3×3 box with numbers 1–9.", "讓每一行、每一列與每個 3×3 宮格都填入 1～9。", "让每一行、每一列和每个 3×3 宫格都填入 1～9。", "各行・各列・3×3ブロックに1～9を入れます。", "각 행·열·3×3 구역에 1~9를 채우세요.", "Completa filas, columnas y cajas 3×3 con 1–9.", "Preencha linhas, colunas e blocos 3×3 com 1–9.", "Remplissez les lignes, colonnes et blocs 3×3 avec 1–9.", "Fülle Zeilen, Spalten und 3×3-Blöcke mit 1–9.", "Riempi righe, colonne e blocchi 3×3 con 1–9.", "Заполните строки, столбцы и блоки 3×3 числами 1–9.", "हर पंक्ति, कॉलम और 3×3 बॉक्स में 1–9 भरें।", "املأ كل صف وعمود ومربع 3×3 بالأرقام 1–9."),
    "lights-out": L("Switch a tile and its neighbors; turn every light off in as few moves as possible.", "點擊一格與鄰近格，盡量用最少步數關掉全部燈。", "点击一格及相邻格，尽量用最少步数关掉所有灯。", "マスと上下左右を切り替え、すべての灯りを消します。", "칸과 상하좌우를 바꿔 모든 불을 끄세요.", "Cambia una casilla y sus vecinas para apagar todas las luces.", "Alterne uma casa e suas vizinhas para apagar todas as luzes.", "Basculez une case et ses voisines pour tout éteindre.", "Schalte ein Feld samt Nachbarn und lösche alle Lichter.", "Inverti una casella e le vicine per spegnerle tutte.", "Переключайте клетку и соседей, чтобы погасить все огни.", "खाने और उसके पड़ोसियों को बदलकर सभी लाइट बंद करें।", "بدّل الخلية وجيرانها لإطفاء كل الأضواء."),
    "peg-solitaire": L("Jump a peg over a neighbor into an empty hole and leave one peg.", "讓棋子跳過相鄰棋子到空洞，最後只留下 1 顆。", "让棋子跳过相邻棋子到空洞，最后只留下 1 颗。", "駒を隣の駒越しに空き穴へ跳ばし、最後に1個を残します。", "말을 이웃 말 너머 빈칸으로 뛰어 마지막 하나를 남기세요.", "Salta una ficha sobre otra hasta un hueco y deja solo una.", "Pule uma peça sobre outra até um buraco e deixe apenas uma.", "Sautez un pion par-dessus un voisin vers un trou vide.", "Springe über einen Nachbarn in ein Loch und lasse einen Stein übrig.", "Salta su una pedina vicina verso un foro vuoto e lasciane una.", "Перепрыгивайте через соседнюю фишку в пустую лунку и оставьте одну.", "गोटी को पड़ोसी गोटी के ऊपर से खाली खाने में कूदाएँ और एक छोड़ें।", "اقفز بقطعة فوق جارتها إلى حفرة فارغة واترك قطعة واحدة."),
    "sliding-15": L("Slide neighboring numbers into the empty space and restore 1–15.", "把相鄰數字滑入空位，還原 1～15 的順序。", "把相邻数字滑入空位，还原 1～15 的顺序。", "空きマスへ数字を滑らせ、1～15の順に戻します。", "빈칸으로 이웃 숫자를 밀어 1~15 순서로 맞추세요.", "Desliza números vecinos al hueco y ordena del 1 al 15.", "Deslize números vizinhos para o espaço vazio e ordene 1–15.", "Faites glisser les nombres voisins pour remettre 1–15 en ordre.", "Schiebe Nachbarzahlen in die Lücke und ordne 1–15.", "Fai scorrere i numeri vicini e riordina 1–15.", "Сдвигайте соседние числа в пустоту и соберите 1–15.", "पड़ोसी संख्याओं को खाली जगह में सरकाकर 1–15 बनाएँ।", "حرّك الأرقام المجاورة إلى الفراغ ورتب 1–15."),
    "code-breaker": L("Guess the hidden four-color code using exact-position and color-only clues.", "利用位置正確與顏色正確的提示，推理四格隱藏色碼。", "利用位置正确和颜色正确的提示，推理四格隐藏色码。", "位置一致と色一致のヒントで4色コードを推理します。", "위치와 색상 힌트로 네 칸의 비밀 색 코드를 추리하세요.", "Adivina el código de cuatro colores con pistas de posición y color.", "Adivinhe o código de quatro cores com pistas de posição e cor.", "Trouvez le code de quatre couleurs grâce aux indices de position et de couleur.", "Errate den Vierfarben-Code mit Positions- und Farbhilfen.", "Indovina il codice di quattro colori con indizi di posizione e colore.", "Угадайте код из четырёх цветов по подсказкам позиции и цвета.", "स्थान और रंग संकेतों से चार रंगों का कोड खोजें।", "خمّن رمزًا من أربعة ألوان باستخدام تلميحات الموضع واللون."),
    "tower-of-hanoi": L("Move every disk to the goal peg without putting a larger disk on a smaller one.", "把所有圓盤移到目標柱，大盤不能放在小盤上。", "把所有圆盘移到目标柱，大盘不能放在小盘上。", "大きい円盤を小さい円盤に置かず、すべてを目標へ移します。", "큰 원판을 작은 원판 위에 놓지 않고 모두 목표 기둥으로 옮기세요.", "Mueve todos los discos sin poner uno grande sobre uno pequeño.", "Mova todos os discos sem colocar um maior sobre um menor.", "Déplacez tous les disques sans poser un grand sur un petit.", "Bewege alle Scheiben, ohne eine größere auf eine kleinere zu legen.", "Sposta tutti i dischi senza mettere uno grande su uno piccolo.", "Перенесите все диски, не кладя большой на маленький.", "सभी डिस्क को छोटे पर बड़ी रखे बिना लक्ष्य खंभे पर ले जाएँ।", "انقل كل الأقراص دون وضع قرص كبير فوق صغير."),
    reversi: L("Place discs to surround the opponent; the player with more discs at the end wins.", "放置棋子夾住對手，結束時棋子較多者獲勝。", "放置棋子夹住对手，结束时棋子较多者获胜。", "相手の石を挟み、最後に石が多い方が勝ちです。", "상대 돌을 둘러싸 뒤집고 마지막에 돌이 많은 쪽이 승리합니다.", "Rodea y voltea fichas rivales; gana quien tenga más al final.", "Cerque e vire as peças rivais; vence quem tiver mais no fim.", "Encadrez les pions adverses ; le plus grand nombre gagne.", "Umschließe gegnerische Steine; am Ende gewinnt die größere Zahl.", "Circonda e rovescia le pedine rivali; vince chi ne ha di più.", "Окружайте фишки соперника; побеждает тот, у кого их больше.", "प्रतिद्वंद्वी की गोटियों को घेरें; अंत में अधिक गोटियाँ जीतती हैं।", "أحط قطع الخصم واقلبها؛ يفوز من يملك قطعًا أكثر."),
    "four-in-a-row": L("Drop discs into a column and connect four horizontally, vertically, or diagonally.", "把棋子投入直立棋盤，橫、直或斜線連成四子。", "把棋子投入直立棋盘，横、直或斜线连成四子。", "列に石を落とし、横・縦・斜めに4つ並べます。", "열에 말을 떨어뜨려 가로·세로·대각선으로 네 개를 잇세요.", "Suelta fichas y conecta cuatro en línea, columna o diagonal.", "Solte peças e conecte quatro na linha, coluna ou diagonal.", "Faites tomber les pions et alignez-en quatre.", "Lasse Steine fallen und verbinde vier waagerecht, senkrecht oder diagonal.", "Fai cadere le pedine e collegane quattro in fila.", "Опускайте фишки и соедините четыре по линии, столбцу или диагонали.", "गोटी गिराकर क्षैतिज, लंबवत या तिरछे चार जोड़ें।", "أسقط القطع ووصل أربعًا أفقيًا أو عموديًا أو قطريًا."),
    "naval-battle": L("Place your fleet, fire at hidden coordinates, and sink every enemy ship first.", "配置艦隊、攻擊隱藏座標，率先擊沉敵方所有船艦。", "配置舰队、攻击隐藏坐标，率先击沉敌方所有船舰。", "艦隊を配置し、隠れた座標を撃って敵艦を沈めます。", "함대를 배치하고 숨은 좌표를 공격해 상대 함대를 먼저 침몰시키세요.", "Coloca tu flota, dispara a coordenadas ocultas y hunde todos los barcos.", "Posicione sua frota, ataque coordenadas ocultas e afunde todos os navios.", "Placez votre flotte, tirez sur les coordonnées cachées et coulez tous les navires.", "Platziere deine Flotte, feuere auf geheime Koordinaten und versenke alle Schiffe.", "Posiziona la flotta, spara alle coordinate nascoste e affonda tutte le navi.", "Расставьте флот, стреляйте по скрытым координатам и потопите все корабли.", "बेड़ा रखें, छिपे निर्देशांकों पर गोली चलाएँ और सभी जहाज़ डुबाएँ।", "ضع أسطولك وأطلق على الإحداثيات المخفية وأغرق كل سفن العدو."),
  };
  const metadataDescriptions = {
    "minefield-logic": L(
      "Owner preview: Reveal safe cells, read the numbers, and mark every hidden mine.",
      "擁有者預覽：翻開安全格、讀懂數字，並標記所有隱藏地雷。",
      "所有者预览：翻开安全格、读懂数字，并标记所有隐藏地雷。",
      "オーナー向けプレビュー：安全なマスを開き、数字を読み、隠れた地雷すべてに印を付けます。",
      "소유자 미리보기: 안전한 칸을 열고 숫자를 읽어 숨은 지뢰를 모두 표시하세요.",
      "Vista previa del propietario: descubre casillas seguras, lee los números y marca todas las minas ocultas.",
      "Prévia do proprietário: revele casas seguras, leia os números e marque todas as minas ocultas.",
      "Aperçu propriétaire : révélez les cases sûres, lisez les chiffres et marquez toutes les mines cachées.",
      "Vorschau für den Eigentümer: Decke sichere Felder auf, lies die Zahlen und markiere alle versteckten Minen.",
      "Anteprima del proprietario: scopri le caselle sicure, leggi i numeri e segnala tutte le mine nascoste.",
      "Предпросмотр для владельца: открывайте безопасные клетки, читайте числа и отмечайте все скрытые мины.",
      "मालिक का पूर्वावलोकन: सुरक्षित खाने खोलें, संख्याएँ पढ़ें और सभी छिपी खानों को चिह्नित करें।",
      "معاينة للمالك: اكشف الخلايا الآمنة، واقرأ الأرقام، وحدد جميع الألغام المخفية."
    ),
    "code-breaker": L(
      "Owner preview: Guess the hidden four-color code using exact-position and color-only clues.",
      "擁有者預覽：利用位置正確與顏色正確的提示，推理四格隱藏色碼。",
      "所有者预览：利用位置正确和颜色正确的提示，推理四格隐藏色码。",
      "オーナー向けプレビュー：位置一致と色一致のヒントで4色の秘密コードを推理します。",
      "소유자 미리보기: 위치와 색상 힌트로 네 칸의 비밀 색 코드를 추리하세요.",
      "Vista previa del propietario: adivina el código oculto de cuatro colores con pistas de posición y color.",
      "Prévia do proprietário: adivinhe o código oculto de quatro cores usando pistas de posição e cor.",
      "Aperçu propriétaire : devinez le code caché de quatre couleurs grâce aux indices de position et de couleur.",
      "Vorschau für den Eigentümer: Errate den geheimen Vierfarben-Code mit Positions- und Farbhilfen.",
      "Anteprima del proprietario: indovina il codice segreto di quattro colori usando indizi di posizione e colore.",
      "Предпросмотр для владельца: угадайте секретный код из четырёх цветов по подсказкам позиции и цвета.",
      "मालिक का पूर्वावलोकन: स्थान और रंग संकेतों से चार रंगों का छिपा कोड खोजें।",
      "معاينة للمالك: خمّن الرمز السري من أربعة ألوان باستخدام تلميحات الموضع واللون."
    ),
    "tower-of-hanoi": L(
      "Owner preview: Move every disk to the goal peg without putting a larger disk on a smaller one.",
      "擁有者預覽：把所有圓盤移到目標柱，大盤不能放在小盤上。",
      "所有者预览：把所有圆盘移到目标柱，大盘不能放在小盘上。",
      "オーナー向けプレビュー：大きな円盤を小さな円盤に置かず、すべてを目標ペグへ移します。",
      "소유자 미리보기: 큰 원판을 작은 원판 위에 놓지 않고 모든 원판을 목표 기둥으로 옮기세요.",
      "Vista previa del propietario: mueve todos los discos al poste objetivo sin poner uno grande sobre uno pequeño.",
      "Prévia do proprietário: mova todos os discos para o pino objetivo sem colocar um maior sobre um menor.",
      "Aperçu propriétaire : déplacez tous les disques vers le piquet cible sans poser un grand sur un petit.",
      "Vorschau für den Eigentümer: Bewege alle Scheiben zum Zielstab, ohne eine größere auf eine kleinere zu legen.",
      "Anteprima del proprietario: sposta tutti i dischi sul perno obiettivo senza mettere uno grande su uno piccolo.",
      "Предпросмотр для владельца: перенесите все диски на целевой колышек, не кладя большой на маленький.",
      "मालिक का पूर्वावलोकन: बड़ी डिस्क को छोटी पर रखे बिना सभी डिस्क लक्ष्य खूंटी पर ले जाएँ।",
      "معاينة للمالك: انقل كل الأقراص إلى الوتد الهدف دون وضع قرص كبير فوق صغير."
    ),
  };

  const towerPreview = L(
    "Owner preview · Not public",
    "所有者預覽 · 尚未公開",
    "所有者预览 · 尚未公开",
    "オーナー向けプレビュー · 未公開",
    "소유자 미리보기 · 비공개",
    "Vista previa del propietario · No publicada",
    "Prévia do proprietário · Não publicada",
    "Aperçu propriétaire · Non publiée",
    "Vorschau für Eigentümer · Nicht veröffentlicht",
    "Anteprima del proprietario · Non pubblicata",
    "Предпросмотр владельца · Не опубликовано",
    "मालिक का पूर्वावलोकन · प्रकाशित नहीं",
    "معاينة المالك · غير منشورة"
  );

  const CONFIG = {
    "minefield-logic": { accent: "#73d5ff", blurb: blurbs["minefield-logic"], type: types["minefield-logic"], build: buildMines },
    sudoku: { accent: "#a997ff", blurb: blurbs.sudoku, type: types.sudoku, build: buildSudoku },
    "lights-out": { accent: "#ffd166", blurb: blurbs["lights-out"], type: types["lights-out"], build: buildLights },
    "peg-solitaire": { accent: "#6ee7b7", blurb: blurbs["peg-solitaire"], type: types["peg-solitaire"], build: buildPeg },
    "sliding-15": { accent: "#7cc7ff", blurb: blurbs["sliding-15"], type: types["sliding-15"], build: buildSliding },
    "code-breaker": { accent: "#ff9ed2", blurb: blurbs["code-breaker"], type: types["code-breaker"], build: buildCode },
    "tower-of-hanoi": { accent: "#ffae7a", blurb: blurbs["tower-of-hanoi"], type: types["tower-of-hanoi"], build: buildHanoi },
    reversi: { accent: "#71e0b5", blurb: blurbs.reversi, type: types.reversi, build: buildReversi },
    "four-in-a-row": { accent: "#ff7e8d", blurb: blurbs["four-in-a-row"], type: types["four-in-a-row"], build: buildConnect },
    "naval-battle": { accent: "#63d0d7", blurb: blurbs["naval-battle"], type: types["naval-battle"], build: buildNaval },
  };

  let locale = "en";
  let soundOn = !window.WeightPlayAudio.isMuted();
  window.addEventListener("weightplay:audio-volume-change", () => { soundOn = !window.WeightPlayAudio.isMuted(); });
  let activeGame = null;
  let app = null;

  function routeLocale() {
    const segment = window.location.pathname.split("/").filter(Boolean)[0] || "";
    return ROUTE_LOCALES[segment] || (LOCALES.includes(document.documentElement.lang) ? document.documentElement.lang : "");
  }
  function localizedGamePath(locale) {
    const segment = LOCALE_ROUTE_SEGMENTS[locale];
    const match = window.location.pathname.match(/\/games\/[^/]+(?:\/|$)/i);
    if (!segment || !match || match.index === undefined) return "";
    return `/${segment}${window.location.pathname.slice(match.index)}`;
  }
  function currentLocale(id) {
    const saved = localStorageSafe("weightPlayLocale") || localStorageSafe("weightplayLocale") || "en";
    // Localized Lights Out routes must own their locale instead of inheriting
    // a previously selected language from another route in this shared lab.
    if (["four-in-a-row", "sliding-15", "sudoku", "lights-out", "code-breaker", "minefield-logic", "tower-of-hanoi", "reversi", "peg-solitaire"].includes(id)) {
      const selectedPath = localStorageSafe(LOCALE_SELECTION_PATH_KEY);
      const selectedValue = localStorageSafe(LOCALE_SELECTION_VALUE_KEY);
      if (selectedPath === window.location.pathname && LOCALES.includes(selectedValue)) return selectedValue;
      const routed = routeLocale();
      if (LOCALES.includes(routed)) return routed;
    }
    return LOCALES.includes(saved) ? saved : "en";
  }
  function localStorageSafe(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch { return null; }
    return value;
  }
  function text(map) { return map?.[locale] ?? map?.en ?? ""; }
  function t(key) { return shared[locale]?.[key] ?? shared.en[key] ?? key; }
  function updateMetadata(id) {
    if (document.head.dataset.wpSearchLocale === locale) return;
    const descriptionMap = metadataDescriptions[id];
    if (!descriptionMap) return;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.append(description);
    }
    description.content = text(descriptionMap);
  }
  function esc(value) { return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[ch])); }
  function announce(message, kind = "") { if (!app) return; app.status.textContent = message; app.status.className = `logic-status-line ${kind}`; }
  function beep(cue = "board.move") { return window.WeightPlayAudio?.play(cue); }
  function saveBest(id, value) { const old = Number(localStorageSafe(`classicLogicBest:${id}`) || 0); if (!old || value < old) localStorageSafe(`classicLogicBest:${id}`, value); return Math.min(old || value, value); }
  function makeButton(label, className = "logic-secondary") { const button = document.createElement("button"); button.type = "button"; button.className = className; button.textContent = label; return button; }
  function selectDifficulty(value = "easy") { const select = document.createElement("select"); select.className = "logic-select"; select.setAttribute("aria-label", t("level")); for (const [valueKey, labelKey] of [["easy", "easy"], ["medium", "medium"], ["hard", "hard"]]) { const option = document.createElement("option"); option.value = valueKey; option.textContent = t(labelKey); if (valueKey === value) option.selected = true; select.append(option); } return select; }
  function neighbours(index, rows, cols) { const r = Math.floor(index / cols); const c = index % cols; return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([rr, cc]) => rr >= 0 && rr < rows && cc >= 0 && cc < cols).map(([rr, cc]) => rr * cols + cc); }
  function rng(seed) { let value = seed >>> 0; return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; }; }


  const actionTeachingCopy = {"replay": {"en": "Replay tutorial", "zh-Hant": "重玩教學", "zh-Hans": "重玩教学", "ja": "チュートリアルを再体験", "ko": "튜토리얼 다시 하기", "es": "Repetir tutorial", "pt-BR": "Repetir tutorial", "fr": "Rejouer le tutoriel", "de": "Tutorial wiederholen", "it": "Ripeti il tutorial", "ru": "Повторить обучение", "hi": "शिक्षण फिर खेलें", "ar": "أعد التدريب"}, "reversi": {"en": "Place a black disc on the outlined legal square. Trap white discs between black discs to flip them; the rival replies after this move.", "zh-Hant": "在框出的合法空格放黑棋，夾住白棋就能翻轉；完成後對手才回應。", "zh-Hans": "在框出的合法空格放黑棋，夹住白棋即可翻转；完成后对手才回应。", "ja": "枠の合法マスに黒石を置き、白石を挟んで裏返します。その後に相手が応手します。", "ko": "표시된 유효 칸에 검은 돌을 놓아 흰 돌을 뒤집으세요. 완료 후 상대가 둡니다.", "es": "Coloca una ficha negra en la casilla marcada. Encierra blancas para voltearlas; luego juega el rival.", "pt-BR": "Coloque uma peça preta na casa marcada. Cerque brancas para virá-las; depois o rival joga.", "fr": "Posez un pion noir sur la case marquée et encadrez les blancs pour les retourner. Le rival joue ensuite.", "de": "Setze Schwarz auf das markierte erlaubte Feld. Schließe Weiß ein und drehe es um; danach zieht der Gegner.", "it": "Posa il nero sulla casella indicata. Racchiudi i bianchi per girarli; poi risponde il rivale.", "ru": "Поставьте чёрную фишку в отмеченную клетку и окружите белые, чтобы перевернуть их. Затем ходит соперник.", "hi": "चिह्नित मान्य खाने में काली गोटी रखें। सफेद गोटियाँ घेरकर पलटें; फिर विरोधी खेलेगा।", "ar": "ضع قرصًا أسود في الخانة المحددة وحاصر الأبيض لقلبه. يلعب الخصم بعد هذه الحركة."}, "connect": {"en": "Choose the outlined centre column. Your disc falls to its lowest empty space. Connect four discs horizontally, vertically or diagonally.", "zh-Hant": "點框出的中央欄，棋子會落到最下方空位。橫、直或斜連成四子就能獲勝。", "zh-Hans": "点击框出的中央列，棋子会落到最下方空位。横、竖或斜连成四子即可获胜。", "ja": "枠の中央列を選ぶと石が最下の空きに落ちます。縦・横・斜めに4つつなげます。", "ko": "표시된 가운데 열을 고르면 말이 가장 아래 빈칸으로 떨어져요. 가로·세로·대각선으로 네 개를 이으세요.", "es": "Elige la columna central marcada. La ficha cae al hueco más bajo. Une cuatro en línea, columna o diagonal.", "pt-BR": "Escolha a coluna central marcada. A peça cai no espaço livre mais baixo. Ligue quatro na horizontal, vertical ou diagonal.", "fr": "Choisissez la colonne centrale marquée. Le pion tombe tout en bas. Alignez-en quatre en ligne, colonne ou diagonale.", "de": "Wähle die markierte Mitte. Der Stein fällt auf das unterste freie Feld. Verbinde vier waagerecht, senkrecht oder diagonal.", "it": "Scegli la colonna centrale indicata. La pedina cade nel posto libero più basso. Allineane quattro in ogni direzione.", "ru": "Выберите отмеченный средний столбец. Фишка падает в нижнюю пустую клетку. Соберите четыре по прямой или диагонали.", "hi": "चिह्नित बीच का कॉलम चुनें। गोटी सबसे नीचे खाली जगह गिरेगी। चार गोटियाँ सीधी या तिरछी जोड़ें।", "ar": "اختر العمود الأوسط المحدد. تسقط القطعة إلى أدنى فراغ. صِل أربع قطع أفقيًا أو عموديًا أو قطريًا."}, "place": {"en": "Place the next ship at the outlined square. Ships must fit inside your grid without overlapping.", "zh-Hant": "點框出的起點放下一艘船；船身必須在格內且不能重疊。", "zh-Hans": "点击框出的起点放下一艘船；船身必须在格内且不能重叠。", "ja": "枠の開始マスに次の艦を置きます。盤面内に収め、重ならないようにします。", "ko": "표시된 시작 칸에 다음 배를 놓으세요. 격자 안에 겹치지 않게 배치해요.", "es": "Coloca el siguiente barco desde la casilla marcada, dentro de la cuadrícula y sin solaparlo.", "pt-BR": "Posicione o próximo navio na casa marcada, dentro da grade e sem sobrepor.", "fr": "Placez le navire suivant depuis la case marquée, dans la grille et sans chevauchement.", "de": "Setze das nächste Schiff ab dem markierten Feld ins Raster, ohne Überschneidung.", "it": "Posiziona la prossima nave dalla casella indicata, dentro la griglia e senza sovrapposizioni.", "ru": "Поставьте следующий корабль от отмеченной клетки, внутри поля и без пересечений.", "hi": "चिह्नित खाने से अगला जहाज़ रखें। वह ग्रिड के अंदर हो और दूसरे से न टकराए।", "ar": "ضع السفينة التالية من الخانة المحددة داخل الشبكة دون تداخل."}, "ready": {"en": "All three ships are placed. Confirm Ready to enter the real battle.", "zh-Hant": "三艘船已配置，按「艦隊就位」進入真正戰鬥。", "zh-Hans": "三艘船已配置，按“舰队就位”进入真正战斗。", "ja": "3隻配置できました。準備完了を押して戦闘に入ります。", "ko": "세 배를 모두 놓았어요. 준비를 눌러 전투를 시작하세요.", "es": "Los tres barcos están colocados. Pulsa Listo para entrar en batalla.", "pt-BR": "Os três navios estão posicionados. Confirme Pronto para entrar na batalha.", "fr": "Les trois navires sont placés. Confirmez Prêt pour entrer en bataille.", "de": "Alle drei Schiffe stehen. Bestätige Bereit, um den Kampf zu beginnen.", "it": "Le tre navi sono posizionate. Conferma Pronto per iniziare la battaglia.", "ru": "Все три корабля расставлены. Подтвердите готовность к бою.", "hi": "तीनों जहाज़ रख दिए। तैयार दबाकर असली लड़ाई शुरू करें।", "ar": "وُضعت السفن الثلاث. أكّد الاستعداد لدخول المعركة."}, "fire": {"en": "Fire at the outlined enemy square. A hit marks a ship. After this shot, normal alternating turns begin.", "zh-Hant": "攻擊框出的敵方格子；命中會標出船身。完成這一擊後開始正常輪流作戰。", "zh-Hans": "攻击框出的敌方格子；命中会标出船身。完成这一击后开始正常轮流作战。", "ja": "枠の敵マスを攻撃します。命中すると艦が表示され、その後は通常の交互ターンです。", "ko": "표시된 적 칸을 공격하세요. 명중하면 배가 표시되고 이후 정상 교대 턴이 시작돼요.", "es": "Dispara a la casilla enemiga marcada. Un acierto marca el barco; luego comienzan los turnos normales.", "pt-BR": "Atire na casa inimiga marcada. O acerto revela o navio; depois começam os turnos normais.", "fr": "Tirez sur la case ennemie marquée. Un impact marque le navire ; les tours normaux commencent ensuite.", "de": "Schieße auf das markierte Gegnerfeld. Ein Treffer markiert das Schiff; danach wechseln die normalen Züge.", "it": "Spara alla casella nemica indicata. Un colpo segna la nave; poi iniziano i turni normali.", "ru": "Стреляйте в отмеченную клетку врага. Попадание отмечает корабль, затем начинаются обычные ходы.", "hi": "चिह्नित दुश्मन खाने पर गोली चलाएँ। लगने पर जहाज़ दिखेगा; फिर सामान्य बारी-बारी खेलें।", "ar": "أطلق على خانة العدو المحددة. تكشف الإصابة السفينة، ثم تبدأ الأدوار العادية."}};
  const teachingCompleteCopy={"en": "Controls learned. Play freely!", "zh-Hant": "學會基本操作了，現在可以自由遊玩！", "zh-Hans": "学会基本操作了，现在可以自由游玩！", "ja": "基本操作は完了！自由に遊びましょう。", "ko": "기본 조작 완료! 자유롭게 플레이하세요.", "es": "¡Controles aprendidos! Juega libremente.", "pt-BR": "Controles aprendidos! Jogue livremente.", "fr": "Commandes apprises ! Jouez librement.", "de": "Steuerung gelernt! Spiele jetzt frei.", "it": "Comandi imparati! Gioca liberamente.", "ru": "Управление освоено! Играйте свободно.", "hi": "नियंत्रण सीख लिए! अब स्वतंत्र रूप से खेलें।", "ar": "تعلمت التحكم! العب بحرية الآن."};
  function installActionTeaching(app) {
    if (!['reversi','four-in-a-row','naval-battle'].includes(app.id)) return;
    const copy = key => text(actionTeachingCopy[key]);
    const host=app.tutorial;host.textContent='';host.hidden=false;
    const step=(id,key,target)=>({id,title:app.title,instruction:()=>copy(key),target});
    const steps=app.id==='reversi'?[step('flip','reversi',()=>app.board.querySelector('.logic-reversi-board .legal'))]
      :app.id==='four-in-a-row'?[step('drop','connect',()=>app.board.querySelector('.logic-connect-board button:nth-child(39)'))]
      :[...Array.from({length:3},(_,i)=>step(`place-${i+1}`,'place',()=>app.board.querySelector(`.logic-naval-layout > div:first-child .logic-naval-board button:nth-child(${i*6+1})`))),step('ready','ready',()=>app.board.querySelector('.logic-board-toolbar .logic-primary')),step('fire','fire',()=>app.board.querySelector('.logic-naval-layout > div:nth-child(2) .logic-naval-board button'))];
    app.actionTutorial=window.WeightPlayTutorial.createActionGuide({gameId:app.id,revision:1,host,steps,onStep(){host.hidden=false;app.board.querySelectorAll('select').forEach(n=>{n.disabled=true;});app.paused=true;__wpNotifyMeasurement();},onComplete(){if(app.id==='four-in-a-row')host.hidden=true;(app.id==='four-in-a-row'?app.root.querySelectorAll('.four-difficulty select'):app.board.querySelectorAll('select')).forEach(n=>{n.disabled=false;});app.paused=false;__wpNotifyMeasurement();}});
    const replay=makeButton(copy('replay'),'logic-secondary');replay.dataset.actionTutorialReplay='';
    (document.querySelector('[data-wp-game-guide]')||app.main.querySelector('.logic-actions')||app.root.querySelector('#startButton').parentElement).append(replay);
    if(app.id==='naval-battle'){
      // The legacy no-Stage entry composes Main after mount. Move this same
      // secondary action into its existing copy/actions container once ready.
      const replayPlacement=new MutationObserver(()=>{const pane=app.main.querySelector('.wp-standard-main-copy');if(pane){pane.append(replay);replayPlacement.disconnect();}});
      replayPlacement.observe(app.main,{childList:true,subtree:true});
      const pane=app.main.querySelector('.wp-standard-main-copy');if(pane){pane.append(replay);replayPlacement.disconnect();}
      window.addEventListener('pagehide',event=>{if(!event.persisted)replayPlacement.disconnect();});
    }
    replay.addEventListener('click',()=>{if(typeof app.screenFlow?.start==='function')app.screenFlow.start();else app.startGame();app.actionTutorial.start({replay:true});});
    app.battle.addEventListener('click',event=>{if(app.actionTutorial.active&&event.target.closest('#logicHint,#logicUndo,#logicReset')){event.preventDefault();event.stopImmediatePropagation();}},true);
    window.addEventListener('pagehide',event=>{if(event.persisted)app.actionTutorial.pause(true);else app.actionTutorial.destroy();});
    window.addEventListener('pageshow',event=>{if(event.persisted)app.actionTutorial.pause(false);});
  }

  function mount(id) {
    if (!CONFIG[id]) return;
    locale = currentLocale(id);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    const cfg = CONFIG[id];
    const assetPath = (name) => ["peg-solitaire", "sliding-15"].includes(id) ? `/assets/${name}` : `../../assets/${name}`;
    document.documentElement.style.setProperty("--logic-accent", cfg.accent);
    document.body.dataset.logicGame = id;
    const search = document.head.dataset;
    const routeName = search.wpSearchLocale === locale ? search.wpSearchName : "";
    const title = routeName || text(titles[id]);
    const undoLabel = id === "tower-of-hanoi"
      ? ({ it: "Annulla", hi: "पिछली चाल पूर्ववत करें", ar: "ألغِ الحركة السابقة" }[locale] || t("undo"))
      : t("undo");
    const poster = document.documentElement.dataset.wpEntryPoster
      || window.WEIGHTPLAY_INTERFACE7_POSTERS?.[id]
      || (id === "code-breaker" ? "/assets/interface7-redrawn/code-breaker-voxel-v2.webp?wp-media=eba5a38a2a5bff21" : `/assets/interface7-redrawn/${id}.webp`);
    const initialEntry = document.documentElement.hasAttribute("data-wp-entry-initial");
    const entryClass = name => initialEntry ? ` ${name}` : "";
    const searchTitle = document.head.dataset.wpSearchLocale === locale ? document.head.dataset.wpSearchTitle : "";
    document.title = searchTitle || `${title} | WeightPlay`;
    updateMetadata(id);
    const routeDescription = id === "sliding-15" && search.wpSearchCopy === "2.0" && search.wpSearchLocale === locale
      ? document.querySelector('meta[name="description"]')?.content.trim() : "";
    const mainSummary = routeDescription || text(cfg.blurb);
    app = { id, cfg, title, root: document.querySelector("#logicApp") || document.body, teachingCompleteText:text(teachingCompleteCopy) };
    const publicPreview = {
      en: "Public play", "zh-Hant": "公開遊玩", "zh-Hans": "公开游玩", ja: "公開プレイ",
      ko: "공개 플레이", es: "Juego público", "pt-BR": "Jogo público", fr: "Jeu public",
      de: "Öffentlich spielbar", it: "Gioco pubblico", ru: "Открытая игра", hi: "सार्वजनिक खेल", ar: "لعب عام",
    };
    const preview = id === "tower-of-hanoi" ? text(towerPreview) : id === "sudoku" || id === "peg-solitaire" || id === "sliding-15" || id === "lights-out" || id === "four-in-a-row" || id === "chess"
      ? (publicPreview[locale] || publicPreview.en)
      : id === "four-in-a-row" ? text(fourPreview) : t("preview");
    app.root.innerHTML = `
      <div class="logic-lab">
          <main class="logic-main main-screen${entryClass("wp-standard-main-screen wp-standard-main-flow-owner")}" id="logicMain" data-screen="main">
          <header class="logic-header wp-main-shell-header"><a class="logic-return wp-shell-return" data-wp-return="main" href="/" aria-label="${esc(t("back"))}"><span class="wp-shell-return-arrow" aria-hidden="true">←</span><img src="${assetPath("weightplay-logo.png.webp")}" alt=""></a><h1 class="wp-shell-main-title">${esc(title)}</h1><div class="logic-header-tools wp-shell-settings"><button id="settingsButton" class="logic-icon-button wp-shell-settings-button" data-wp-settings type="button" aria-label="${esc(t("settings"))}" aria-expanded="false">⚙</button><div id="settingsPanel" class="logic-settings wp-shell-settings-popover" hidden><h2>${esc(t("settings"))}</h2><div class="logic-setting-row wp-shell-sound-row"><span>${esc(t("sound"))}</span><button id="soundButton" type="button"></button></div><label class="logic-setting-row"><span>${esc(t("language"))}</span><select id="localePicker" aria-label="${esc(t("language"))}"></select></label></div></div></header>
          <section class="logic-hero${entryClass("wp-standard-main-composition")}"><div class="logic-poster${entryClass("wp-standard-main-poster")}"><img class="main-poster${entryClass("wp-standard-main-poster-media")}" src="${poster}" alt=""></div><div class="logic-copy main-copy${entryClass("wp-standard-main-copy")}"><p class="logic-kicker${entryClass("wp-main-legacy-layout")}">${esc(preview)}</p><h2 class="${initialEntry ? "wp-main-legacy-layout" : ""}">${esc(title)}</h2><p class="${initialEntry ? "wp-standard-main-summary" : ""}">${esc(mainSummary)}</p><div class="logic-facts${entryClass("wp-main-legacy-layout")}"><span>${esc(text(cfg.type))}</span><span>${esc(t("moves"))} + ${esc(t("hint"))}</span><span>${esc(text(mineCopy.inputSupport))}</span></div><div class="logic-progress-slot${entryClass("wp-standard-main-progress")}" data-wp-main-progress>${esc(t("ready"))}</div><button id="startButton" class="logic-primary${entryClass("wp-standard-main-start")}" data-wp-main-start type="button">${esc(t("start"))}</button></div></section>
          <section class="logic-guide"><h2>${esc(t("how"))}</h2><p>${esc(text(cfg.blurb))}</p><h3>${esc(t("ready"))}</h3><p>${esc(text(quickStart))}</p></section>
        </main>
        <section id="logicStage" class="code-breaker-stage-screen wp-standard-stage-panel wp-stage-art-shell" data-screen="stage" data-wp-standard-stage-screen data-wp-logical-stage-canvas hidden aria-label="${esc(text(codeCampaignCopy.chooseStage))}" style="--wp-stage-art: url('${poster}')"><header class="wp-standard-stage-heading code-breaker-stage-heading"><button id="stageBack" class="logic-battle-back" data-wp-return="stage" type="button" aria-label="${esc(text(codeCampaignCopy.backToMain))}">←</button><div><span class="logic-kicker">${esc(text(codeCampaignCopy.chooseStage))}</span><h1>${esc(title)}</h1><p id="stageProgress" class="logic-live"></p></div><button id="stageSound" class="logic-icon-button utility-button code-breaker-stage-settings" type="button" aria-label="${esc(t("sound"))}" aria-pressed="false">🔊</button></header><p id="stageBrowseHint" class="code-breaker-stage-hint">${esc(text(codeCampaignCopy.stageStart))}</p><section id="stageRail" class="stage-grid stage-rail" data-wp-stage-rail data-wp-stage-v6-auto="true" data-wp-stage-v6-total="30" data-wp-stage-recommendation="last" data-wp-stage-total="30" data-wp-stage-settle-duration="340" data-wp-stage-settle-easing="smoothstep" aria-label="${esc(text(codeCampaignCopy.chooseStage))}"></section><nav class="stage-tabs code-breaker-stage-tabs" aria-label="${esc(text(codeCampaignCopy.stages))}"><button type="button" role="tab" aria-selected="true" tabindex="0" data-wp-stage-tab="stages">${esc(text(codeCampaignCopy.stages))}</button></nav><p id="stageStatus" class="logic-live" role="status" aria-live="polite"></p></section>
        <section class="logic-battle-screen battle-screen" id="logicBattle" data-screen="battle" data-wp-logical-battle-canvas hidden><header class="logic-battle-header"><button id="battleBack" class="logic-battle-back" data-wp-return="battle" data-wp-battle-utility type="button" aria-label="${esc(t("menu"))}">←</button><h1>${esc(title)}</h1><span id="battleChip" class="logic-status-chip">${esc(t("turn"))}</span></header><div class="logic-battle-wrap"><div id="logicTutorial" class="logic-tutorial"></div><div id="logicStatus" class="logic-status-line" role="status" aria-live="polite">${esc(t("ready"))}</div><div class="logic-board-panel"><div id="logicBoard" class="logic-board-area battle-canvas"></div></div><div class="logic-action-row"><button id="logicHint" class="logic-secondary" type="button">${esc(t("hint"))}</button><button id="logicUndo" class="logic-secondary" type="button">${esc(undoLabel)}</button><button id="logicReset" class="logic-secondary" type="button">${esc(t("reset"))}</button></div></div><div id="logicLeave" class="logic-leave" hidden role="dialog" aria-modal="true" aria-labelledby="logicLeaveTitle"><div class="logic-leave-card"><h2 id="logicLeaveTitle">${esc(text(codeCampaignCopy.stages))}</h2><p>${esc(text(codeCampaignCopy.stageStart))}</p><div class="logic-result-actions"><button id="leaveContinue" class="logic-primary" type="button">${esc(text(codeCampaignCopy.continue))}</button><button id="leaveStages" class="logic-secondary" type="button">${esc(text(codeCampaignCopy.stages))}</button></div></div></div><div class="logic-result" id="logicResult" hidden role="dialog" aria-modal="true" aria-labelledby="logicResultTitle"><div class="logic-result-card"><h2 id="logicResultTitle"></h2><p id="logicResultText"></p><div class="logic-result-actions"><button id="resultStages" class="logic-secondary" type="button" hidden>${esc(text(codeCampaignCopy.stages))}</button><button id="resultNext" class="logic-primary" type="button" hidden>${esc(text(codeCampaignCopy.nextStage))}</button><button id="resultReplay" class="logic-primary" type="button">${esc(t("replay"))}</button><button id="resultMenu" class="logic-secondary" type="button">${esc(t("menu"))}</button><button id="resultClose" class="logic-secondary" type="button">${esc(t("close"))}</button></div></div></div></section>
        <div class="battle-ad-reserve" data-wp-ad-reserve aria-hidden="true"></div></div>`;
    // The entry declares its presentation owner before the shared frame scans
    // the document. Seed only permanent Main slots, without activating a scene.
    if (initialEntry) {
      const main = app.root.querySelector("#logicMain");
      main.querySelector("header").classList.add("wp-shell-header");
      // Shared Settings adopts the locale control and replaces this launch
      // button. Keep its nodes/listeners, but do not reserve a second grid row
      // for the retired tool wrapper when the shared owner is appended.
      const legacyTools = main.querySelector(".logic-header-tools");
      legacyTools.hidden = true;
      legacyTools.style.display = "none";
      const back = main.querySelector('[data-wp-return="main"]');
      const logo = back?.querySelector("img");
      if (logo) { logo.width = 26; logo.height = 26; }
      if (app.root.hasAttribute("data-wp-game-shell-root")) {
        const frame = app.root.querySelector(".logic-lab");
        frame.dataset.wpFrame = "2"; frame.dataset.wpEntryRoot = "";
        main.dataset.wpFrameScene = "main";
        const header = main.querySelector("header");
        header.classList.add("wp-frame-header"); header.dataset.wpFrameHeader = "main";
        header.querySelector("h1").dataset.wpFrameTitle = "";
        back.classList.add("wp-frame-return");
        back.querySelector("span")?.classList.add("wp-frame-back-icon");
        if (logo) logo.classList.add("wp-frame-lobby-logo");
        main.querySelector(".logic-hero").dataset.wpFrameContent = "main";
        main.querySelector(".main-poster").dataset.wpFramePoster = "";
        const copy = main.querySelector(".logic-copy"); copy.dataset.wpFrameCopy = "";
        copy.querySelector(".wp-standard-main-summary").dataset.wpFrameSummary = "";
        copy.querySelector("[data-wp-main-progress]").dataset.wpFrameProgress = "";
        copy.querySelector("[data-wp-main-start]").dataset.wpFrameAction = "primary";
      }
    }
    app.main = app.root.querySelector("#logicMain"); app.stage = app.root.querySelector("#logicStage"); app.stageSound = app.root.querySelector("#stageSound"); app.stageRail = app.root.querySelector("#stageRail"); app.stageProgress = app.root.querySelector("#stageProgress"); app.stageStatus = app.root.querySelector("#stageStatus"); app.battle = app.root.querySelector("#logicBattle"); app.board = app.root.querySelector("#logicBoard"); app.tutorial = app.root.querySelector("#logicTutorial"); app.status = app.root.querySelector("#logicStatus"); app.result = app.root.querySelector("#logicResult"); app.resultTitle = app.root.querySelector("#logicResultTitle"); app.resultText = app.root.querySelector("#logicResultText"); app.battleChip = app.root.querySelector("#battleChip"); app.currentStage = null;
    const battleBackButton = app.root.querySelector("#battleBack");
    battleBackButton?.removeAttribute("data-wp-battle-utility");
    if (id === "sudoku") app.battle?.setAttribute("data-wp-battle-return-only", "");
    if (battleBackButton) battleBackButton.setAttribute("aria-label", text(battleReturnCopy));
    if (!(id === "code-breaker" || id === "sliding-15")) {
      app.stage?.removeAttribute("data-screen");
      app.stage?.removeAttribute("data-wp-standard-stage-screen");
      app.stage?.removeAttribute("data-wp-logical-stage-canvas");
    }
    const picker = app.root.querySelector("#localePicker"); for (const key of LOCALES) { const option = document.createElement("option"); option.value = key; option.textContent = localeLabels[key]; option.selected = key === locale; picker.append(option); }
    const settings = app.root.querySelector("#settingsPanel"); const settingsButton = app.root.querySelector("#settingsButton"); settingsButton.addEventListener("click", () => { settings.hidden = !settings.hidden; settingsButton.setAttribute("aria-expanded", String(!settings.hidden)); });
    app.root.querySelector("#soundButton").addEventListener("click", () => { soundOn = window.WeightPlayAudio.setEnabled(!soundOn); updateSoundButton(); beep("ui.click"); });
    app.stageSound?.addEventListener("click", () => { soundOn = window.WeightPlayAudio.setEnabled(!soundOn); updateSoundButton(); beep("ui.click"); });
    picker.addEventListener("change", () => {
      localStorageSafe("weightPlayLocale", picker.value);
      if (["four-in-a-row", "sliding-15", "sudoku", "tower-of-hanoi", "reversi", "lights-out", "code-breaker", "peg-solitaire"].includes(id)) {
        const nextPath = localizedGamePath(picker.value);
        if (nextPath && nextPath !== window.location.pathname) {
          localStorageSafe(LOCALE_SELECTION_PATH_KEY, "");
          localStorageSafe(LOCALE_SELECTION_VALUE_KEY, "");
          window.location.assign(`${nextPath}${window.location.hash}`);
          return;
        }
      }
      window.location.reload();
    });
    function updateSoundButton() { const soundButton = app.root.querySelector("#soundButton"); soundButton.textContent = `${t("sound")}: ${soundOn ? t("on") : t("off")}`; soundButton.setAttribute("aria-pressed", String(soundOn)); if (app.stageSound) { app.stageSound.textContent = soundOn ? "🔊" : "🔇"; app.stageSound.setAttribute("aria-pressed", String(soundOn)); } }
    updateSoundButton();
    if (id === "sliding-15") { const progress = readSlidingProgress(); app.root.querySelector("[data-wp-main-progress]").textContent = fillTemplate(text(slidingCampaignCopy.progress), { stage: Math.min(progress.highestUnlocked, SLIDING_TOTAL_STAGES), cleared: progress.cleared.length }); }
    function runScreenAction(name, fallback) {
      const action = app.screenFlow?.[name];
      if (typeof action === "function") action();
      else fallback();
    }
    app.root.querySelector("#startButton").addEventListener("click", () => runScreenAction("start", () => (id === "code-breaker" || id === "sliding-15") ? showStage() : startGame()));
    app.root.querySelector("#stageBack").addEventListener("click", showMain);
    app.root.querySelector("#battleBack").addEventListener("click", () => runScreenAction("battleBack", () => (id === "code-breaker" || id === "sliding-15") ? openLeaveDialog() : showMain()));
    app.root.querySelector("#logicHint").addEventListener("click", () => runScreenAction("hint", () => activeGame?.hint?.()));
    app.root.querySelector("#logicUndo").addEventListener("click", () => runScreenAction("undo", () => activeGame?.undo?.()));
    app.root.querySelector("#logicReset").addEventListener("click", () => runScreenAction("reset", () => __wpReplayStart(() => activeGame?.reset?.())));
    app.root.querySelector("#leaveContinue").addEventListener("click", () => runScreenAction("leaveContinue", () => { (__wpNotifyMeasurement(), app.root.querySelector("#logicLeave").hidden = true); }));
    app.root.querySelector("#leaveStages").addEventListener("click", () => runScreenAction("leaveStages", () => { (__wpNotifyMeasurement(), app.root.querySelector("#logicLeave").hidden = true); showStage(); }));
    app.root.querySelector("#resultStages").addEventListener("click", () => { (__wpNotifyMeasurement(), app.result.hidden = true); showStage(); });
    app.root.querySelector("#resultNext").addEventListener("click", () => { (__wpNotifyMeasurement(), app.result.hidden = true); const total = id === "sliding-15" ? SLIDING_TOTAL_STAGES : CODE_BREAKER_TOTAL_STAGES; startGame(Math.min(total, (app.currentStage || 1) + 1)); });
    app.root.querySelector("#resultReplay").addEventListener("click", () => runScreenAction("resultReplay", () => { (__wpNotifyMeasurement(), app.result.hidden = true); __wpReplayStart(() => activeGame?.reset?.()); }));
    app.root.querySelector("#resultMenu").addEventListener("click", () => runScreenAction("resultMenu", showMain));
    app.root.querySelector("#resultClose").addEventListener("click", () => runScreenAction("resultClose", () => { (__wpNotifyMeasurement(), app.result.hidden = true); }));
    app.showMain = showMain;
    app.startGame = startGame;
    app.getActiveGame = () => activeGame;
    app.replay = () => __wpReplayStart(() => activeGame?.reset?.());
    cfg.onMount?.(app, { showMain, startGame, getActiveGame: app.getActiveGame, replay: app.replay });
    installActionTeaching(app);
    return app;

    function resetScroll() { window.scrollTo(0, 0); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; }
    function configureStageResult() { const staged = id === "code-breaker" || id === "sliding-15"; (__wpNotifyMeasurement(), app.root.querySelector("#resultStages").hidden = !staged); (__wpNotifyMeasurement(), app.root.querySelector("#resultNext").hidden = true); (__wpNotifyMeasurement(), app.root.querySelector("#resultMenu").hidden = staged); (__wpNotifyMeasurement(), app.root.querySelector("#resultClose").hidden = staged); app.root.querySelector("#resultReplay").textContent = staged ? text(codeCampaignCopy.replay) : t("replay"); }
    function renderStageRail() {
      if (!(id === "code-breaker" || id === "sliding-15")) return;
      const sliding = id === "sliding-15";
      const total = sliding ? SLIDING_TOTAL_STAGES : CODE_BREAKER_TOTAL_STAGES;
      const progress = sliding ? readSlidingProgress() : readCodeProgress();
      const copy = sliding ? slidingCampaignCopy : codeCampaignCopy;
      app.stageProgress.textContent = fillTemplate(text(copy.progress), { stage: Math.min(progress.highestUnlocked, total), cleared: progress.cleared.length });
      if (app.stageUi) {
        app.stageUi.refresh(Math.max(0, Math.min(total, Number(app.stageSelection) || progress.highestUnlocked) - 1));
        app.stageStatus.textContent = text(copy.saved);
        window.dispatchEvent(new CustomEvent("weightplay:stage-sync"));
        return;
      }
      if (sliding) {
        const controller = window.WeightPlayStageV6;
        if (!controller?.install) {
          app.stageStatus.textContent = text(copy.saved);
          return;
        }
        const bindSlidingCard = (card, index) => {
          const stage = index + 1;
          const liveProgress = readSlidingProgress();
          const data = slidingStageData(stage);
          const unlocked = stage <= liveProgress.highestUnlocked;
          const cleared = liveProgress.cleared.includes(stage);
          card.type = "button";
          card.className = `stage-card sliding-15-stage-card ${unlocked ? "" : "is-locked"} ${cleared ? "is-cleared" : ""}`.trim();
          card.dataset.stage = String(stage);
          card.dataset.stageIndex = String(index);
          card.dataset.wpStageIndex = String(index);
          card.dataset.wpStageTitle = text(data.arc.title);
          if (stage === liveProgress.highestUnlocked) {
            card.dataset.wpStageRecommended = "true";
            card.dataset.wpStageRecommendation = "last";
          } else {
            delete card.dataset.wpStageRecommended;
            delete card.dataset.wpStageRecommendation;
          }
          card.setAttribute("aria-disabled", String(!unlocked));
          const number = document.createElement("span"); number.className = "stage-number"; number.textContent = String(stage).padStart(2, "0");
          const heading = document.createElement("strong"); heading.textContent = fillTemplate(text(slidingCampaignCopy.stageTitle), { stage, arc: text(data.arc.title) });
          const arc = document.createElement("span"); arc.className = "stage-card-arc"; arc.textContent = text(data.arc.title);
          const objective = document.createElement("small"); objective.className = "stage-card-objective"; objective.textContent = `${text(slidingCampaignCopy.goal)} · ${text(data.modeLabel)}${data.anchorIndex === null ? "" : ` · ${fillTemplate(text(slidingCampaignCopy.anchor), { tile: data.goal[data.anchorIndex] })}`}`;
          const state = document.createElement("span"); state.className = "stage-card-state"; state.textContent = cleared ? text(copy.cleared) : unlocked ? fillTemplate(text(copy.ready), { stage }) : text(copy.locked);
          card.replaceChildren(number, heading, arc, objective, state);
        };
        if (!app.slidingStageVirtualizer) {
          app.stageRail.replaceChildren();
          app.slidingStageVirtualizer = controller.install(app.stageRail, {
            total: SLIDING_TOTAL_STAGES,
            poolSize: 9,
            initialIndex: () => Math.max(0, readSlidingProgress().highestUnlocked - 1),
            bind: bindSlidingCard,
            activate: index => {
              const stage = index + 1;
              const liveProgress = readSlidingProgress();
              if (stage > liveProgress.highestUnlocked) {
                app.stageStatus.textContent = text(copy.locked);
                return;
              }
              startGame(stage);
            },
          });
        } else {
          app.slidingStageVirtualizer.refresh();
        }
        app.slidingStageVirtualizer?.center(Math.max(0, readSlidingProgress().highestUnlocked - 1));
        app.stageStatus.textContent = text(copy.saved);
        window.dispatchEvent(new CustomEvent("weightplay:stage-sync"));
        return;
      }
      app.stageRail.replaceChildren();
      for (let stage = 1; stage <= total; stage += 1) {
        const data = codeStageData(stage); const unlocked = stage <= progress.highestUnlocked; const cleared = progress.cleared.includes(stage); const card = document.createElement("button");
        card.type = "button"; card.className = `stage-card code-breaker-stage-card ${unlocked ? "" : "is-locked"} ${cleared ? "is-cleared" : ""}`; card.dataset.stage = String(stage); card.dataset.stageIndex = String(stage - 1); card.dataset.wpStageIndex = String(stage - 1); card.setAttribute("aria-disabled", String(!unlocked)); card.setAttribute("aria-posinset", String(stage)); card.setAttribute("aria-setsize", String(total)); card.setAttribute("aria-current", stage === progress.highestUnlocked ? "true" : "false"); card.dataset.wpStageTitle = text(data.arc.title);
        if (stage === progress.highestUnlocked) { card.dataset.wpStageRecommended = "true"; card.dataset.wpStageRecommendation = "last"; }
        const number = document.createElement("span"); number.className = "stage-number"; number.textContent = String(stage).padStart(2, "0");
        const heading = document.createElement("strong"); heading.textContent = fillTemplate(text(codeCampaignCopy.stageCard), { stage });
        const arc = document.createElement("span"); arc.className = "stage-card-arc"; arc.textContent = text(data.arc.title);
        const objective = document.createElement("small"); objective.className = "stage-card-objective"; objective.textContent = `${text(codeCampaignCopy.objective)} · ${text(data.arc.rule)}`;
        const state = document.createElement("span"); state.className = "stage-card-state"; state.textContent = cleared ? text(copy.cleared) : unlocked ? fillTemplate(text(copy.ready), { stage }) : text(copy.locked);
        card.append(number, heading, arc, objective, state);
        card.addEventListener("click", () => { if (!unlocked) { app.stageStatus.textContent = text(copy.locked); return; } startGame(stage); });
        app.stageRail.append(card);
      }
      app.stageStatus.textContent = text(copy.saved);
      window.dispatchEvent(new CustomEvent("weightplay:stage-sync"));
    }
    function showStage() { if (!(id === "code-breaker" || id === "sliding-15")) return showMain(); resetScroll(); activeGame?.stop?.(); activeGame = null; app.currentStage = null; app.main.hidden = true; app.battle.hidden = true; app.stage.hidden = false; (__wpNotifyMeasurement(), app.result.hidden = true); document.body.classList.remove("logic-playing"); renderStageRail(); resetScroll();
    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})["stage"] ?? null;
      if (["result"].includes("stage") && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}
    function openLeaveDialog() { (__wpNotifyMeasurement(), app.root.querySelector("#logicLeave").hidden = false); }
    function startGame(stage = null) { resetScroll(); const staged = id === "code-breaker" || id === "sliding-15"; const total = id === "sliding-15" ? SLIDING_TOTAL_STAGES : CODE_BREAKER_TOTAL_STAGES; app.currentStage = staged ? Math.max(1, Math.min(total, Number(stage) || 1)) : null; app.main.hidden = true; app.stage.hidden = true; app.battle.hidden = false; document.body.classList.add("logic-playing"); const data = id === "sliding-15" ? slidingStageData(app.currentStage) : id === "code-breaker" ? codeStageData(app.currentStage) : null; if(!app.actionTutorial) app.tutorial.textContent = app.currentStage ? `${text(data.arc.title)} · ${text(data.arc.rule)}` : text(cfg.blurb); (__wpNotifyMeasurement(), app.result.hidden = true); configureStageResult(); activeGame?.stop?.(); activeGame = cfg.build(app); activeGame.reset();if(app.actionTutorial){app.actionTutorial.stop();app.actionTutorial.start();} if (app.status.textContent === t("ready")) announce(t("turn")); resetScroll(); window.WonderAnalytics?.track?.("classic_logic_trial_start", { game_id: id, locale, stage: app.currentStage || undefined });
    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})["battle"] ?? null;
      if (["result"].includes("battle") && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}
    function showMain() { app.actionTutorial?.stop();app.paused=false;activeGame?.stop?.(); activeGame = null; app.currentStage = null; (__wpNotifyMeasurement(), app.result.hidden = true); (__wpNotifyMeasurement(), app.root.querySelector("#logicLeave").hidden = true); app.stage.hidden = true; app.battle.hidden = true; app.main.hidden = false; if (id === "sliding-15") { const progress = readSlidingProgress(); app.root.querySelector("[data-wp-main-progress]").textContent = fillTemplate(text(slidingCampaignCopy.progress), { stage: Math.min(progress.highestUnlocked, SLIDING_TOTAL_STAGES), cleared: progress.cleared.length }); } document.body.classList.remove("logic-playing"); resetScroll();
    { const __wpNextScreen = ({main:"main",stage:"stage",battle:"battle",})["main"] ?? null;
      if (["result"].includes("main") && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "complete"; }
      else if (true && (__wpNextScreen === "main" || __wpNextScreen === "stage") && __wpMeasurement.screen === "battle" && __wpMeasurement.started && !__wpMeasurement.ended) { __wpMeasurement.ended = true; __wpMeasurement.outcome = "abandon"; }
      __wpMeasurement.screen = __wpNextScreen;  __wpNotifyMeasurement(); }
}
  }

  function finish(won, detail = "") {
    if (!app) return;
    beep(won ? "result.win" : "result.lose");
    const staged = (app.id === "code-breaker" || app.id === "sliding-15") && app.currentStage;
    if (staged) {
      const stage = Number(app.currentStage); const sliding = app.id === "sliding-15"; const total = sliding ? SLIDING_TOTAL_STAGES : CODE_BREAKER_TOTAL_STAGES; const campaignCopy = sliding ? slidingCampaignCopy : codeCampaignCopy;
      const codeSave = !sliding && won && !app.codeLocalPractice ? markCodeStageCleared(stage) : null;
      const slidingSave = sliding && won && !app.slidingLocalPractice ? markSlidingStageCleared(stage) : null;
      const stageSave = sliding ? slidingSave : codeSave;
      const progress = stageSave?.progress || (sliding ? readSlidingProgress() : readCodeProgress());
      if (sliding) __wpMeasurement.saveSucceeded = Boolean(slidingSave?.ok && slidingSave.firstClear);
      else __wpMeasurement.saveSucceeded = Boolean(codeSave?.ok && codeSave.firstClear);
      app.resultTitle.textContent = won && !stageSave?.ok ? t("solved") : won ? fillTemplate(text(campaignCopy.stageWin), { stage }) : t("lose");
      app.resultText.textContent = (app.codeLocalPractice || app.slidingLocalPractice) ? detail : won && !stageSave?.ok ? (codeSaveFailure[locale] || codeSaveFailure.en) : detail || (won ? fillTemplate(text(campaignCopy.stageWin), { stage }) : fillTemplate(text(campaignCopy.stageLoss), { stage }));
      (__wpNotifyMeasurement(), app.root.querySelector("#resultStages").hidden = false);
      const nextStage = app.root.querySelector("#resultNext"); const canNextStage = won && stageSave?.ok && stage < total && stage + 1 <= progress.highestUnlocked;
      if (sliding) { (__wpNotifyMeasurement(), nextStage.hidden = false); nextStage.disabled = !canNextStage; nextStage.setAttribute("aria-disabled", String(!canNextStage)); }
      else { (__wpNotifyMeasurement(), nextStage.hidden = !canNextStage); nextStage.disabled = false; nextStage.removeAttribute("aria-disabled"); }
      (__wpNotifyMeasurement(), app.root.querySelector("#resultReplay").hidden = false);
      (__wpNotifyMeasurement(), app.root.querySelector("#resultMenu").hidden = true);
      (__wpNotifyMeasurement(), app.root.querySelector("#resultClose").hidden = true);
    } else {
      app.resultTitle.textContent = won ? t("win") : t("lose"); app.resultText.textContent = detail || (won ? t("solved") : t("failed"));
    }
    (__wpNotifyMeasurement(), app.result.hidden = false); app.battleChip.textContent = won ? t("solved") : t("lose");
    CONFIG[app.id].onResult?.(app, { won });

    __wpMeasurement.ended = true; __wpMeasurement.outcome = (won ? "win" : "lose"); if (__wpMeasurement.screen === "battle") __wpMeasurement.screen = null; __wpNotifyMeasurement();
}
  function setChip(value) { if (app) app.battleChip.textContent = value; }
  function cell(textValue, className, label, handler) { const b = document.createElement("button"); b.type = "button"; b.className = `logic-cell ${className || ""}`; b.textContent = textValue || ""; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", handler); return b; }
  function historyApi(getState, setState) { const past = []; return { save() { past.push(JSON.stringify(getState())); if (past.length > 80) past.shift(); }, undo() { const value = past.pop(); if (!value) { announce(t("ready")); return; } setState(JSON.parse(value)); } }; }

  function buildMines() {
    let difficulty = "easy", rows = 9, cols = 9, mineCount = 10, mines = new Set(), revealed = new Set(), flags = new Set(), first = true, flagMode = false, timer = 0, timerId = null, hintIndex = -1, history = [];
    const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const select = selectDifficulty(); const mode = makeButton(t("revealMode"), "logic-mini"); const flag = makeButton(t("flagMode"), "logic-mini"); const timerChip = document.createElement("span"); timerChip.className = "logic-status-chip"; const flagChip = document.createElement("span"); flagChip.className = "logic-status-chip"; toolbar.append(select, mode, flag, timerChip, flagChip); panel.append(toolbar); const board = document.createElement("div"); board.className = "logic-minesweeper-board"; panel.append(board); app.board.replaceChildren(panel);
    function configure() { const value = select.value; difficulty = value; rows = value === "easy" ? 9 : 16; cols = value === "easy" ? 9 : value === "medium" ? 16 : 30; mineCount = value === "easy" ? 10 : value === "medium" ? 40 : 99; }
    function generate() { mines = new Set(); const random = rng(0x41a7 + rows * 97 + cols); while (mines.size < mineCount) mines.add(Math.floor(random() * rows * cols)); }
    function render() { board.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`; board.replaceChildren(); for (let i = 0; i < rows * cols; i += 1) { const count = neighbours(i, rows, cols).filter((n) => mines.has(n)).length; const isMine = mines.has(i); const open = revealed.has(i); const marked = flags.has(i); const row = Math.floor(i / cols) + 1; const col = (i % cols) + 1; const state = open ? (isMine ? text(mineCopy.mine) : count ? fillTemplate(text(mineCopy.adjacent), { count }) : text(mineCopy.safe)) : marked ? text(mineCopy.flagged) : text(mineCopy.covered); const label = mineCellLabel(row, col, state); const b = cell(open ? (isMine ? "✦" : count || "") : marked ? "⚑" : "", `${open ? "is-revealed" : ""} ${isMine && open ? "is-mine" : ""} ${marked ? "is-flag" : ""} ${count ? `n${Math.min(count, 4)}` : ""}`, label, () => clickCell(i)); b.addEventListener("contextmenu", (event) => { event.preventDefault(); toggleFlag(i); }); if (i === hintIndex) b.classList.add("is-hint"); board.append(b); } timerChip.textContent = `${t("time")}: ${timer}s`; flagChip.textContent = `${text(mineCopy.flags)}: ${mineCount - flags.size}/${mineCount}`; }
    function snapshot() { return { mines: [...mines], revealed: [...revealed], flags: [...flags], first, flagMode, timer, hintIndex }; }
    function startTimer() { clearInterval(timerId); timerId = setInterval(() => { timer += 1; timerChip.textContent = `${t("time")}: ${timer}s`; }, 1000); }
    function resultDetail(won) { return fillTemplate(text(won ? mineCopy.resultSuccess : mineCopy.resultFailure), { safe: won ? revealed.size : Math.max(0, revealed.size - 1), flags: flags.size, total: mineCount, time: timer }); }
    function reveal(i) { if (revealed.has(i) || flags.has(i)) return; const previous = snapshot(); if (first) { while (mines.has(i)) { generate(); } previous.mines = [...mines]; first = false; startTimer(); } history.push(previous); if (mines.has(i)) { revealed.add(i); clearInterval(timerId); render(); finish(false, resultDetail(false)); return; } const queue = [i]; while (queue.length) { const current = queue.shift(); if (revealed.has(current) || flags.has(current)) continue; revealed.add(current); const count = neighbours(current, rows, cols).filter((n) => mines.has(n)).length; if (!count) neighbours(current, rows, cols).forEach((n) => { if (!revealed.has(n)) queue.push(n); }); } hintIndex = -1; render(); if (revealed.size >= rows * cols - mineCount) { clearInterval(timerId); finish(true, resultDetail(true)); } else announce(t("turn")); }
    function toggleFlag(i) { if (revealed.has(i) || (!flags.has(i) && flags.size >= mineCount)) return; history.push(snapshot()); if (flags.has(i)) flags.delete(i); else flags.add(i); hintIndex = -1; render(); announce(t("turn")); }
    function clickCell(i) { if (flagMode) toggleFlag(i); else reveal(i); }
    function reset() { clearInterval(timerId); configure(); mines = new Set(); revealed = new Set(); flags = new Set(); first = true; flagMode = false; timer = 0; hintIndex = -1; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); generate(); mode.textContent = t("revealMode"); flag.textContent = t("flagMode"); announce(t("turn")); render(); }
    function hintEvidence(index) {
      return neighbours(index, rows, cols).map((clue) => {
        if (!revealed.has(clue) || mines.has(clue)) return null;
        const count = neighbours(clue, rows, cols).filter((n) => mines.has(n)).length;
        const adjacentFlags = neighbours(clue, rows, cols).filter((n) => flags.has(n)).length;
        const covered = neighbours(clue, rows, cols).filter((n) => !revealed.has(n));
        const unflaggedCovered = covered.filter((n) => !flags.has(n));
        return unflaggedCovered.length === 1 && unflaggedCovered[0] === index && count === adjacentFlags ? { count, flags: adjacentFlags } : null;
      }).find(Boolean);
    }
    function hintContext(index) {
      return neighbours(index, rows, cols).map((clue) => {
        if (!revealed.has(clue) || mines.has(clue)) return null;
        const around = neighbours(clue, rows, cols);
        return {
          count: around.filter((n) => mines.has(n)).length,
          flags: around.filter((n) => flags.has(n)).length,
          hidden: around.filter((n) => !revealed.has(n)).length,
        };
      }).find(Boolean);
    }
    function hint() {
      const available = [...Array(rows * cols).keys()].filter((i) => !mines.has(i) && !revealed.has(i) && !flags.has(i));
      const proof = available.map((index) => ({ index, evidence: hintEvidence(index) })).find((entry) => entry.evidence);
      const contextual = proof || available.map((index) => ({ index, context: hintContext(index) })).find((entry) => entry.context);
      const target = contextual?.index ?? available[0];
      hintIndex = target ?? -1;
      render();
      if (proof) announce(fillTemplate(text(mineCopy.hintProof), proof.evidence));
      else if (contextual?.context) announce(fillTemplate(text(mineCopy.hintContext), contextual.context));
      else announce(text(mineCopy.hintGuide));
    }
    select.addEventListener("change", reset); mode.addEventListener("click", () => { flagMode = false; mode.classList.add("is-selected"); flag.classList.remove("is-selected"); }); flag.addEventListener("click", () => { flagMode = true; flag.classList.add("is-selected"); mode.classList.remove("is-selected"); });
    function undo() { const previous = history.pop(); if (!previous) { announce(t("ready")); return; } clearInterval(timerId); mines = new Set(previous.mines); revealed = new Set(previous.revealed); flags = new Set(previous.flags); first = previous.first; flagMode = previous.flagMode; timer = previous.timer; hintIndex = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); mode.classList.toggle("is-selected", !flagMode); flag.classList.toggle("is-selected", flagMode); if (!first) startTimer(); render(); announce(`${t("undo")} · ${t("turn")}`); if (previous) __wpReopenMeasurement(); }
    return { reset, hint, undo, stop() { clearInterval(timerId); } };
  }

  function buildSudoku() {
    const solution = [5,3,4,6,7,8,9,1,2,6,7,2,1,9,5,3,4,8,1,9,8,3,4,2,5,6,7,8,5,9,7,6,1,4,2,3,4,2,6,8,5,3,7,9,1,7,1,3,9,2,4,8,5,6,9,6,1,5,3,7,2,8,4,2,8,7,4,1,9,6,3,5,3,4,5,2,8,6,1,7,9,1,9,6,3,7,2,4,8,5,7,2,8,5,4,1,3,9,6];
    const masks = { easy: [0,4,9,16,23,30,37,42,50,57,64,71,78], medium: [0,1,4,7,9,11,16,18,23,26,28,30,35,37,40,42,47,50,52,57,59,62,64,66,71,73,76,78], hard: [0,1,2,4,7,9,11,13,16,18,20,23,26,28,30,33,35,37,40,42,45,47,50,52,54,57,59,62,64,66,69,71,73,76,78,80] }; let difficulty = "easy", values = [], given = new Set(), selected = -1, hintIndex = -1, history = []; const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const select = selectDifficulty(); toolbar.append(select); panel.append(toolbar); const board = document.createElement("div"); board.className = "logic-sudoku-board"; panel.append(board); const keypad = document.createElement("div"); keypad.className = "logic-keypad"; panel.append(keypad); app.board.replaceChildren(panel);
    const cellButtons = [];
    let practice = null;
    for (let i = 0; i < 81; i += 1) {
      const b = cell("", "", "", () => { if (practice && (practice.step !== 0 || i !== 0)) return; if (!given.has(i)) { selected = i; render(); if(practice){practice.step=1;practice.notify(1);} } });
      cellButtons.push(b);
      board.append(b);
    }
    for (let n = 1; n <= 9; n += 1) {
      const b = makeButton(String(n), "logic-mini");
      b.addEventListener("click", () => enter(n));
      keypad.append(b);
    }
    const clearButton = makeButton(t("clear"), "logic-mini");
    clearButton.addEventListener("click", () => enter(0));
    keypad.append(clearButton);
    function feedback(key, replacements = {}) { return fillTemplate(text(sudokuFeedback[key]), replacements); }
    function remainingCells() { return values.reduce((count, value, index) => count + (!given.has(index) && !value ? 1 : 0), 0); }
    function resultGoal() { const target = Math.max(1, history.length - 1); return difficulty === "hard" ? feedback("hardGoal", { level: t(difficulty), target }) : feedback("goal", { level: t(difficulty), target, next: t(difficulty === "easy" ? "medium" : "hard") }); }
    function render() { cellButtons.forEach((b, i) => { const value = values[i] || ""; const state = given.has(i) ? fillTemplate(text(sudokuCopy.given), { value }) : value ? fillTemplate(text(sudokuCopy.filled), { value }) : text(sudokuCopy.empty); const labelState = i === hintIndex ? fillTemplate(text(sudokuCopy.hinted), { state }) : state; const label = fillTemplate(text(sudokuCopy.cell), { row: Math.floor(i / 9) + 1, col: (i % 9) + 1, state: labelState }); b.className = `logic-cell ${given.has(i) ? "given" : ""} ${i === selected ? "is-selected" : ""} ${i === hintIndex ? "is-hint" : ""}`; b.textContent = value; b.setAttribute("aria-label", label); }); clearButton.textContent = t("clear"); }
    function enter(value) { if (practice && !((practice.step === 1 && value === 3) || (practice.step === 2 && value === 5))) return; if (selected < 0 || given.has(selected)) return; const previous = values[selected]; if (previous === (value || 0)) { announce(feedback("ready")); return; } values[selected] = 0; if (value && !sudokuCanPlace(values, selected, value)) { values[selected] = previous; hintIndex = -1; render(); announce(feedback("invalid"), "is-error"); beep("feedback.error"); if(practice && practice.step===1 && value===3){practice.step=2;practice.notify(2);} return; } history.push({ index: selected, value: previous }); values[selected] = value || 0; hintIndex = -1; render(); if (practice) { practice.step = 3; practice.notify(3); return; } const remaining = remainingCells(); if (sudokuComplete(values)) { finish(true, `${t("solved")} · ${resultGoal()}`); announce(`${t("solved")} · ${t("win")}`, "is-good"); } else { announce(feedback(value ? "correct" : "cleared", { remaining }), "is-good"); beep(value ? "feedback.success" : "ui.click"); } }
    function reset() { difficulty = select.value; const baseSolution = solution.slice(0, 81); values = baseSolution.map((v, i) => masks[difficulty].includes(i) ? 0 : v); given = new Set(baseSolution.map((_, i) => i).filter((i) => !masks[difficulty].includes(i))); selected = -1; hintIndex = -1; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(feedback("ready"));
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { hintIndex = values.findIndex((v, i) => !given.has(i) && v !== solution[i]); if (hintIndex >= 0) { selected = hintIndex; render(); announce(feedback("hint"), "is-good"); } }
    function undo() { const previous = history.pop(); if (!previous) { announce(feedback("ready")); return; } values[previous.index] = previous.value; selected = previous.index; hintIndex = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(feedback("undo", { remaining: remainingCells() }), "is-good"); if (previous) __wpReopenMeasurement(); }
    function beginTutorial(notify, {replay=false} = {}) {
      if (practice) return;
      practice={step:0,notify,paused:app.paused,saved:{values,given,selected,hintIndex,history}};
      app.paused=true;__wpNotifyMeasurement();if(replay){values=solution.slice(0,81);values[0]=0;given=new Set(Array.from({length:80},(_,i)=>i+1));history=[];}selected=-1;hintIndex=-1;render();notify(0);
    }
    function endTutorial({restore=true} = {}) {
      if (!practice) return;
      if(restore) ({values,given,selected,hintIndex,history}=practice.saved);app.paused=practice.paused;practice=null;render();__wpNotifyMeasurement();
    }
    select.addEventListener("change", reset); return { reset, hint, undo, beginTutorial, endTutorial };
  }

  function sudokuCanPlace(values, index, value) { const row = Math.floor(index / 9), col = index % 9; for (let i = 0; i < 9; i += 1) { if (values[row * 9 + i] === value || values[i * 9 + col] === value) return false; } const br = Math.floor(row / 3) * 3, bc = Math.floor(col / 3) * 3; for (let r = br; r < br + 3; r += 1) for (let c = bc; c < bc + 3; c += 1) if (values[r * 9 + c] === value) return false; return true; }
  function sudokuComplete(values) { if (values.length < 81 || values.slice(0, 81).some((value) => value < 1 || value > 9)) return false; for (let i = 0; i < 9; i += 1) { if (new Set(values.slice(i * 9, i * 9 + 9)).size !== 9) return false; if (new Set(Array.from({ length: 9 }, (_, r) => values[r * 9 + i])).size !== 9) return false; } for (let br = 0; br < 9; br += 3) for (let bc = 0; bc < 9; bc += 3) { const box = []; for (let r = br; r < br + 3; r += 1) for (let c = bc; c < bc + 3; c += 1) box.push(values[r * 9 + c]); if (new Set(box).size !== 9) return false; } return true; }
  function buildLights() {
    // Game-owned coaching uses this same toggle engine on an isolated board.
    // No practice move reaches finish/saveBest; the prior board and Undo survive.
    let practice = null;
    let warmup = null;
    const practiceMoves = [12, 12, 0];
    let boardState = []; let moves = 0; let teachingMoves = 0; let hintIndex = -1; let history = []; const initialMoves = [0, 2, 5, 7, 12, 14, 16, 18, 20, 22, 24]; const panel = document.createElement("div"); const board = document.createElement("div"); board.className = "logic-lights-board"; panel.append(board); const info = document.createElement("div"); info.className = "logic-live"; panel.append(info); app.board.replaceChildren(panel);
    function copy(key, replacements = {}) { return Object.entries(replacements).reduce((value, [token, replacement]) => value.replace(`{${token}}`, String(replacement)), text(lightsCopy[key])); }
    function toggle(i) { if (practice && i !== practiceMoves[practice.step]) return; if (app.cfg.canLightsPress?.(i) === false) return; history.push({ boardState: boardState.slice(), moves, teachingMoves, index: i }); const next = new Set([i, ...neighbours(i, 5, 5)]); next.forEach((n) => { boardState[n] = !boardState[n]; }); moves += 1; if (practice) teachingMoves += 1; hintIndex = -1; render(); if (practice) { practice.step += 1; practice.notify(practice.step, practiceMoves[practice.step]); return; } if (boardState.every((v) => !v)) { if (warmup) { app.cfg.onLightsWarmupSolved?.({ level: warmup.level, moves }); return; } const best = saveBest("lights-out", moves); finish(true, `${t("solved")} ${t("moves")}: ${moves} · ${copy("bestLabel", { moves: best })}`); announce(t("solved")); } else announce(t("turn")); }
    function render() { board.replaceChildren(); boardState.forEach((on, i) => { const row = Math.floor(i / 5) + 1; const col = (i % 5) + 1; const state = copy(on ? "cellOn" : "cellOff"); const label = i === hintIndex ? copy("hintedCell", { row, col, state }) : copy("cellLabel", { row, col, state }); const b = cell(on ? "●" : "", on ? "on" : "", label, () => toggle(i)); if (i === hintIndex) b.classList.add("is-hint"); app.cfg.decorateLightsCell?.(b, i); board.append(b); }); info.textContent = `${t("moves")}: ${moves}`; app.cfg.onLightsState?.(history.map(item => item.index)); }
    function reset() { warmup = app.cfg.getLightsWarmup?.() || null; boardState = Array(25).fill(false); (warmup?.moves || initialMoves).forEach((i) => { const set = [i, ...neighbours(i, 5, 5)]; set.forEach((n) => { boardState[n] = !boardState[n]; }); }); moves = 0; teachingMoves = 0; hintIndex = -1; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(t("ready"));
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { const solution = solveLights(boardState); hintIndex = solution[0] ?? -1; render(); const hinted = hintIndex >= 0 ? copy("hintedCell", { row: Math.floor(hintIndex / 5) + 1, col: (hintIndex % 5) + 1, state: copy(boardState[hintIndex] ? "cellOn" : "cellOff") }) : ""; announce(hinted ? `${text(lightsCopy.hintExplanation)} ${hinted}` : text(lightsCopy.hintExplanation)); }
    function solveLights(start) { let best = null; for (let mask = 0; mask < 32; mask += 1) { const state = start.slice(); const movesFound = []; for (let c = 0; c < 5; c += 1) if (mask & (1 << c)) { movesFound.push(c); apply(c); } for (let r = 1; r < 5; r += 1) for (let c = 0; c < 5; c += 1) if (state[(r - 1) * 5 + c]) { const index = r * 5 + c; movesFound.push(index); apply(index); } if (state.every((v) => !v) && movesFound.every(i => app.cfg.canLightsPress?.(i) !== false) && (!best || movesFound.length < best.length)) best = movesFound; function apply(i) { [i, ...neighbours(i, 5, 5)].forEach((n) => { state[n] = !state[n]; }); } } return best || []; }
    function undo() { const previous = history.pop(); if (!previous) { announce(t("ready")); return; } boardState = previous.boardState.slice(); moves = previous.moves; teachingMoves = previous.teachingMoves; hintIndex = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(`${t("undo")} · ${t("moves")}: ${moves}`); if (previous) __wpReopenMeasurement(); }
    function beginTutorial(notify, {replay=false} = {}) {
      if (practice) return;
      practice = { step: 0, notify, paused: app.paused, saved: { boardState, moves, teachingMoves, hintIndex, history } };
      app.paused = true;
      __wpNotifyMeasurement();
      if(replay){boardState = Array(25).fill(false);[0,...neighbours(0,5,5)].forEach(i=>{boardState[i]=true;});moves=0;teachingMoves=0;history=[];}hintIndex=-1;
      render(); notify(0, practiceMoves[0]);
    }
    function endTutorial({restore=true} = {}) {
      if (!practice) return;
      if(restore) ({ boardState, moves, teachingMoves, hintIndex, history } = practice.saved);
      app.paused = practice.paused;
      practice = null; render();
      __wpNotifyMeasurement();
    }
    function restoreLights(presses) {
      if (!Array.isArray(presses) || presses.length > 200) return;
      for (const i of presses) {
        if (!Number.isInteger(i) || i < 0 || i >= 25 || app.cfg.canLightsPress?.(i) === false) break;
        toggle(i);
        if (boardState.every(v => !v)) break;
      }
    }
    return { reset, hint, undo, beginTutorial, endTutorial, restoreLights, getMoveCount: () => moves, getWarmupMoveCounts: () => ({ play: moves - teachingMoves, teaching: teachingMoves }) };
  }

  function buildPeg() {
    let practice = null;
    const practiceTargets = [22,24,24,26];
    const valid = Array.from({ length: 49 }, (_, i) => { const r = Math.floor(i / 7), c = i % 7; return (r >= 2 && r <= 4) || (c >= 2 && c <= 4); }); let pegs = []; let selected = -1; let hintPair = []; let moves = 0; let history = []; const board = document.createElement("div"); board.className = "logic-peg-board"; app.board.replaceChildren(board);
    function legalMoves() { const found = []; for (let i = 0; i < 49; i += 1) if (pegs[i]) for (const n of neighbours(i, 7, 7)) { const beyond = n + (n - i); if (beyond >= 0 && beyond < 49 && Math.abs(Math.floor(beyond / 7) - Math.floor(i / 7)) + Math.abs(beyond % 7 - i % 7) === 2 && valid[beyond] && pegs[n] && !pegs[beyond]) found.push([i, n, beyond]); } return found; }
    function render() { board.replaceChildren(); for (let i = 0; i < 49; i += 1) { if (!valid[i]) { board.append(cell("", "void", "", () => {})); continue; } const b = cell(pegs[i] ? "●" : "", `${pegs[i] ? "peg" : "empty"} ${i === selected ? "is-selected" : ""} ${hintPair.includes(i) ? "is-hint" : ""}`, pegs[i] ? `Peg ${i + 1}` : `Empty hole ${i + 1}`, () => choose(i)); board.append(b); } }
    function choose(i) { if (!valid[i] || (practice && i !== practiceTargets[practice.step])) return; if (selected < 0) { if (pegs[i]) { selected = i; announce(t("selectTarget")); } } else if (pegs[i]) { selected = i; announce(t("selectTarget")); } else { const move = legalMoves().find(([from, , to]) => from === selected && to === i); if (move) { history.push({ pegs: pegs.slice(), moves }); pegs[move[0]] = false; pegs[move[1]] = false; pegs[move[2]] = true; moves += 1; selected = -1; if (!practice) { if (pegs.filter(Boolean).length === 1) finish(true, `${t("solved")} ${t("moves")}: ${moves}`); else if (!legalMoves().length) finish(false, t("noMoves")); else announce(`${t("turn")} · ${t("moves")}: ${moves}`); } } else announce(t("selectTarget")); } hintPair = []; render(); if (practice) { practice.step += 1; practice.notify(practice.step, practiceTargets[practice.step]); } }
    function reset() { pegs = valid.map((v, i) => v && i !== 24); selected = -1; hintPair = []; moves = 0; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(t("selectSource"));
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { const move = legalMoves()[0]; hintPair = move ? [move[0], move[2]] : []; render(); announce(t("hint")); }
    function undo() { const previous = history.pop(); if (!previous) { selected = -1; hintPair = []; render(); announce(t("selectSource")); return; } pegs = previous.pegs; moves = previous.moves; selected = -1; hintPair = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(`${t("undo")} · ${t("moves")}: ${moves} · ${t("selectSource")}`); if (previous) __wpReopenMeasurement(); }
    function beginTutorial(notify, {replay=false} = {}) {
      if (practice) return;
      practice={step:0,notify,paused:app.paused,saved:{pegs,selected,hintPair,moves,history}};
      app.paused=true;__wpNotifyMeasurement();if(replay){pegs=valid.map((_,i)=>[22,23,25].includes(i));moves=0;history=[];}selected=-1;hintPair=[];render();notify(0,22);
    }
    function endTutorial({restore=true} = {}) {
      if (!practice) return;
      if(restore) ({pegs,selected,hintPair,moves,history}=practice.saved);app.paused=practice.paused;practice=null;render();__wpNotifyMeasurement();
    }
    return { reset, hint, undo, beginTutorial, endTutorial };
  }

  function buildSliding() {
    let stage = app.currentStage ? slidingStageData(app.currentStage) : null;
    let tiles = [], blank = 15, lastBlank = -1, history = [], hintIndex = -1;
    let practice = null;
    const panel = document.createElement("div"); panel.className = "logic-sliding-panel";
    const meta = document.createElement("div"); meta.className = "logic-sliding-stage-meta";
    const stageTitle = document.createElement("strong"); const stageRule = document.createElement("span"); meta.append(stageTitle, stageRule);
    const board = document.createElement("div"); board.className = "logic-sliding-board"; panel.append(meta, board);
    const label = document.createElement("div"); label.className = "logic-live"; panel.append(label); app.board.replaceChildren(panel);
    function solved() { return stage ? tiles.every((value, index) => value === stage.goal[index]) : tiles.every((value, index) => value === (index === 15 ? 0 : index + 1)); }
    function render() {
      board.replaceChildren();
      tiles.forEach((value, i) => {
        const anchored = stage?.anchorIndex === i;
        const b = cell(value === 0 ? "" : String(value), `${value === 0 ? "blank" : ""} ${anchored ? "is-anchored" : ""}`, value === 0 ? text(slidingCampaignCopy.emptySpace) : fillTemplate(text(anchored ? slidingCampaignCopy.anchoredTileName : slidingCampaignCopy.tileName), { tile: value }), () => move(i));
        if (i === hintIndex) b.classList.add("is-hint");
        if (anchored) b.dataset.anchor = "true";
        board.append(b);
      });
      stageTitle.textContent = stage ? fillTemplate(text(slidingCampaignCopy.stageTitle), { stage: stage.stage, arc: text(stage.arc.title) }) : "";
      stageRule.textContent = stage ? `${text(slidingCampaignCopy.goal)}: ${text(stage.modeLabel)}${stage.anchorIndex === null ? "" : ` · ${fillTemplate(text(slidingCampaignCopy.anchor), { tile: stage.goal[stage.anchorIndex] })}`}${stage.noBacktrack ? ` · ${text(slidingCampaignCopy.noBacktrack)}` : ""}${stage.checkpoint ? ` · ${text(slidingCampaignCopy.checkpointRule)}` : ""}` : "";
      label.textContent = `${t("moves")}: ${history.length}${stage ? ` · ${text(slidingCampaignCopy.goal)}: ${text(stage.modeLabel)}` : ""}`;
    }
    function move(i) {
      if (practice && i !== practice.target) return;
      if (!neighbours(i, 4, 4).includes(blank)) { announce(t("failed")); return; }
      if (stage?.anchorIndex !== null && stage?.anchorIndex !== undefined && (i === stage.anchorIndex || blank === stage.anchorIndex)) { announce(text(slidingCampaignCopy.noMove)); return; }
      if (stage?.noBacktrack && i === lastBlank) { announce(text(slidingCampaignCopy.noMove)); return; }
      history.push({ tiles: tiles.slice(), blank, lastBlank });
      [tiles[i], tiles[blank]] = [tiles[blank], tiles[i]];
      lastBlank = blank; blank = i; hintIndex = -1; render();
      if (practice) { practice.step += 1; practice.target=neighbours(blank,4,4).find(n=>n!==lastBlank&&n!==stage?.anchorIndex);practice.notify(practice.step,practice.target); return; }
      if (solved()) {
        const solvedStatus = `${t("solved")} · ${t("moves")}: ${history.length}`;
        finish(true, solvedStatus);
        if (app.id === "sliding-15") announce(solvedStatus, "is-good");
      } else announce(`${t("turn")} · ${t("moves")}: ${history.length}`);
    }
    function reset() {
      if (stage) { const snapshot = readSlidingSnapshot(); __wpMeasurement.stageId = stage.stage; __wpMeasurement.stageIdAuthoritative = true; __wpMeasurement.rewardEligible = !app.slidingLocalPractice && snapshot.ok && !snapshot.progress.cleared.includes(stage.stage); __wpMeasurement.saveSucceeded = false; }
      tiles = stage ? stage.start.slice() : [...Array(15).keys()].map((n) => n + 1).concat(0); blank = tiles.indexOf(0); lastBlank = -1; history = [];
      if (!stage) { const random = rng(0x1571); for (let n = 0; n < 35; n += 1) { const options = neighbours(blank, 4, 4); const next = options[Math.floor(random() * options.length)]; [tiles[next], tiles[blank]] = [tiles[blank], tiles[next]]; blank = next; } }
      hintIndex = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(stage ? fillTemplate(text(slidingCampaignCopy.ready), { stage: stage.stage }) : t("ready"));

    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() {
      const target = neighbours(blank, 4, 4).find((i) => tiles[i] !== stage?.goal?.[i] && !(stage?.anchorIndex !== null && stage?.anchorIndex !== undefined && i === stage.anchorIndex) && !(stage?.noBacktrack && i === lastBlank));
      hintIndex = target ?? -1; render(); announce(stage ? `${t("hint")} · ${text(stage.modeLabel)}` : t("hint"));
    }
    function beginTutorial(notify, {replay=false} = {}) {
      if (practice) return;
      practice = {step:0,notify,paused:app.paused,saved:{stage,tiles,blank,lastBlank,history,hintIndex}};
      if(replay){tiles=tiles.slice();history=history.slice();}
      app.paused=true;__wpNotifyMeasurement();practice.target=neighbours(blank,4,4).find(n=>n!==stage?.anchorIndex&&(!stage?.noBacktrack||n!==lastBlank));hintIndex=-1;render();notify(0,practice.target);
    }
    function endTutorial({restore=true} = {}) {
      if (!practice) return;
      if(restore) ({stage,tiles,blank,lastBlank,history,hintIndex}=practice.saved);
      app.paused=practice.paused;practice=null;render();__wpNotifyMeasurement();
    }
    return { reset, hint, beginTutorial, endTutorial, undo() { const previous = history.pop(); if (!previous) { hintIndex = -1; render(); announce(t("ready")); return; } tiles = previous.tiles; blank = previous.blank; lastBlank = previous.lastBlank; hintIndex = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(`${t("undo")} · ${t("moves")}: ${history.length}`); } };
  }

  function buildCode() {
    let practice = null;
    const practiceTargets = [3, 2, 6];
    let draftUndo = [];
    const rememberDraft = () => { draftUndo.push(guess.slice()); if (draftUndo.length > 24) draftUndo.shift(); };
    let stage = app.currentStage ? codeStageData(app.currentStage) : null;
    let secret = [], guess = [], history = [], turn = 0, hintsUsed = 0;
    const colors = ["#ff6b6b", "#ffd166", "#6ee7b7", "#6ec8ff", "#b69cff", "#ff9ed2"];
    const panel = document.createElement("div"); panel.className = "logic-code-board";
    const meta = document.createElement("div"); meta.className = "logic-code-stage-meta";
    const objective = document.createElement("strong"); const rule = document.createElement("span"); const metrics = document.createElement("span");
    meta.append(objective, rule, metrics);
    const slots = document.createElement("div"); slots.className = "logic-code-slots";
    const palette = document.createElement("div"); palette.className = "logic-code-colors";
    const legend = document.createElement("p"); legend.className = "logic-live logic-code-legend";
    const submit = makeButton(t("submit"), "logic-primary");
    const historyBox = document.createElement("ol"); historyBox.className = "logic-code-history";
    const hintButton = app.root.querySelector("#logicHint");
    const undoButton = app.root.querySelector("#logicUndo");
    const slotButtons = Array.from({length: 4}, (_, i) => {
      const button = makeButton("", "logic-code-slot");
      button.addEventListener("click", () => {
        if (practice || stage?.anchorIndex === i || guess[i] === undefined) return;
        rememberDraft(); guess[i] = undefined; render(); announce(t("codePick"));
      });
      slots.append(button); return button;
    });
    const colourButtons = colors.map((colour, i) => {
      const button = makeButton("", "logic-color");
      button.dataset.color = i;
      button.style.setProperty("--code-colour", colour);
      button.addEventListener("click", () => {
        if (practice && i !== practiceTargets[practice.step]) return;
        const index = nextOpenSlot();
        if (index === undefined) { announce(t("submit")); return; }
        if (!stage?.allowRepeats && guess.includes(i)) { announce(t("noRepeat"), "is-error"); return; }
        if (!practice) rememberDraft();
        guess[index] = i; render("place", index); advancePractice();
      });
      palette.append(button); return button;
    });
    panel.append(meta, slots, palette, legend, submit, historyBox); app.board.replaceChildren(panel);
    function filledCount() { return guess.filter((value) => value !== undefined).length; }
    function nextOpenSlot() { return [...Array(4).keys()].find((index) => guess[index] === undefined && index !== stage?.anchorIndex); }
    function makeSecret() { if (stage) return stage.secret.slice(); const random = rng((Date.now() ^ Math.floor(performance.now())) >>> 0); return Array.from({ length: 4 }, () => Math.floor(random() * colors.length)); }
    function stageMetrics() { if (!stage) return ""; return [fillTemplate(text(codeCampaignCopy.turns), { turns: `${turn}/${stage.maxTurns}` }), fillTemplate(text(codeCampaignCopy.hints), { hints: Math.max(0, stage.hintLimit - hintsUsed) })].join(" · "); }
    function animate(node, name) {
      if (!node) return;
      node.classList.remove(name);
      // The animation is visual only. State and controls settle synchronously.
      void node.offsetWidth;
      node.classList.add(name);
    }
    function render(feedback, placedIndex) {
      legend.replaceChildren();
      for (const [key, icon, label] of [["exact", "●", t("correct")], ["near", "○", t("near")]]) {
        const chip = document.createElement("span");
        chip.className = `code-clue code-clue--${key}`;
        chip.textContent = `${icon} ${label}`;
        legend.append(chip);
      }
      if (stage) {
        objective.textContent = `${fillTemplate(text(codeCampaignCopy.stageCard), { stage: stage.stage })} · ${text(stage.arc.title)}`;
        rule.textContent = codeStageRule(stage); metrics.textContent = stageMetrics();
      } else { objective.textContent = ""; rule.textContent = ""; metrics.textContent = ""; }
      setChip(stage ? stageMetrics() : `${t("turn")}: ${turn}`);
      const next = nextOpenSlot();
      slotButtons.forEach((button, i) => {
        const colour = guess[i]; const anchored = stage?.anchorIndex === i;
        button.dataset.color = colour ?? "";
        button.classList.toggle("is-anchored", anchored);
        button.classList.toggle("is-next", i === next);
        button.disabled = Boolean(practice || anchored);
        button.textContent = anchored ? `${colour + 1} ◈` : colour === undefined ? "·" : String(colour + 1);
        button.setAttribute("aria-label", anchored ? `${text(codeCampaignCopy.anchored)} · ${colour + 1}` : colour === undefined ? fillTemplate(text(codeSlotCopy.empty), { slot: i + 1 }) : fillTemplate(text(codeSlotCopy.filled), { slot: i + 1, color: colour + 1 }));
      });
      colourButtons.forEach((button, i) => {
        const sealed = stage?.blockedColor === i;
        button.disabled = sealed;
        button.textContent = sealed ? `${i + 1} ×` : String(i + 1);
        button.setAttribute("aria-label", sealed ? `${text(codeCampaignCopy.sealed)} ${i + 1}` : `${t("codePick")} ${i + 1}`);
        button.classList.toggle("is-sealed", sealed);
        button.classList.toggle("is-in-draft", !stage?.allowRepeats && guess.includes(i));
      });
      submit.dataset.ready = String(filledCount() === 4);
      if (hintButton) {
        hintButton.disabled = !practice && ((stage && hintsUsed >= stage.hintLimit) || next === undefined);
        hintButton.setAttribute("aria-label", stage ? `${t("hint")} · ${fillTemplate(text(codeCampaignCopy.hints), { hints: Math.max(0, stage.hintLimit - hintsUsed) })}` : t("hint"));
      }
      if (undoButton) undoButton.disabled = !practice && !draftUndo.length && !history.length;
      historyBox.replaceChildren(...history.slice().reverse().map((row, offset) => {
        const item = document.createElement("li");
        item.className = "logic-guess-row"; item.dataset.turn = String(history.length - offset);
        const pegs = document.createElement("span"); pegs.className = "code-history-pegs";
        row.guess.forEach(i => {
          const peg = document.createElement("i");
          peg.className = "logic-code-slot"; peg.dataset.color = i; peg.textContent = String(i + 1);
          pegs.append(peg);
        });
        const clues = document.createElement("span"); clues.className = "logic-feedback";
        clues.setAttribute("aria-label", `${t("correct")}: ${row.exact}; ${t("near")}: ${row.near}`);
        clues.textContent = `${row.exact} ●  ${row.near} ○`;
        item.append(pegs, clues); return item;
      }));
      if (feedback === "submit") { historyBox.scrollTop = 0; animate(historyBox.firstElementChild, "code-new-row"); }
      if (feedback === "place") animate(slotButtons[placedIndex], "code-new-peg");
    }
    function submitGuess() {
      if (practice && practiceTargets[practice.step] !== 6) return;
      if (filledCount() !== 4) { announce(`${t("codePick")} · ${text(codeRemaining)}: ${4 - filledCount()}`); return; }
      const exact = guess.filter((value, index) => value === secret[index]).length; const counts = Array(6).fill(0);
      secret.forEach((value, index) => { if (guess[index] !== value) counts[value] += 1; });
      const near = guess.reduce((total, value, index) => total + (value !== secret[index] && counts[value] > 0 ? (counts[value] -= 1, 1) : 0), 0);
      history.push({ guess: guess.slice(), exact, near }); turn += 1; draftUndo = [];
      if (practice) { guess = Array(4).fill(undefined); render("submit"); advancePractice(); return; }
      if (exact === 4) { render("submit"); announce(t("solved")); finish(true, `${t("correct")}: 4 ● · ${stageMetrics()}`); }
      else if (turn >= (stage?.maxTurns || 10)) { render("submit"); announce(t("lose")); finish(false, `${t("failed")} ${t("correct")}: ${secret.map((value) => value + 1).join(" · ")}`); }
      else { guess = Array(4).fill(undefined); if (stage?.anchorIndex !== undefined) guess[stage.anchorIndex] = secret[stage.anchorIndex]; render("submit"); announce(`${t("correct")}: ${exact} · ${t("near")}: ${near} · ${t("turn")}`); }
    }
    function reset() { if (stage) { const snapshot = readCodeSnapshot(); __wpMeasurement.stageId = stage.stage; __wpMeasurement.stageIdAuthoritative = true; __wpMeasurement.rewardEligible = !app.codeLocalPractice && snapshot.ok && !snapshot.progress.cleared.includes(stage.stage); __wpMeasurement.saveSucceeded = false; } secret = makeSecret(); guess = Array(4).fill(undefined); if (stage?.anchorIndex !== undefined) guess[stage.anchorIndex] = secret[stage.anchorIndex]; history = []; draftUndo = []; turn = 0; hintsUsed = 0; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(); announce(stage ? fillTemplate(text(codeCampaignCopy.ready), { stage: stage.stage }) : t("ready"));
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() {
      if (practice) return;
      if (stage && hintsUsed >= stage.hintLimit) return;
      const index = nextOpenSlot();
      if (index === undefined) { announce(t("submit")); return; }
      rememberDraft();
      const colour = secret[index];
      if (stage && !stage.allowRepeats) {
        const duplicate = guess.indexOf(colour);
        // Move a misplaced copy rather than creating an illegal repeat.
        if (duplicate !== -1 && duplicate !== stage.anchorIndex) guess[duplicate] = undefined;
      }
      guess[index] = colour;
      if (stage) hintsUsed += 1;
      render("place", index);
      announce(stage ? `${t("hint")} · ${stageMetrics()}` : t("hint"));
    }
    function advancePractice() { if (practice) { practice.step += 1; practice.notify(practice.step,practiceTargets[practice.step]); } }
    function beginTutorial(notify, {replay=false} = {}) {
      if(practice)return;
      practice={step:0,notify,paused:app.paused,saved:{stage,secret,guess,history,turn,hintsUsed,draftUndo}};
      if (replay || stage?.stage !== 1) { stage = codeStageData(1); secret = stage.secret.slice(); history = []; turn = 0; hintsUsed = 0; }
      draftUndo = []; app.paused=true;__wpNotifyMeasurement();guess=[secret[0],secret[1],undefined,undefined];practiceTargets[0]=secret[3];practiceTargets[1]=secret[2];render();notify(0,practiceTargets[0]);
    }
    function endTutorial({restore=true} = {}) {
      if(!practice)return;
      if(restore) ({stage,secret,guess,history,turn,hintsUsed,draftUndo}=practice.saved);app.paused=practice.paused;practice=null;submit.disabled=false;render();__wpNotifyMeasurement();
    }
    submit.addEventListener("click", submitGuess);
    return { reset, hint, beginTutorial, endTutorial, undo() {
      if (practice) return;
      if (draftUndo.length) guess = draftUndo.pop();
      else if (history.length) { guess = history.pop().guess.slice(); turn = history.length; }
      else return;
      render(); announce(t("undo"));
    } };
  }

  function buildHanoi() {
    let practice = null; const practiceTargets = [0,1,0,1,0,2,1,2];
    let count = 3, towers = [], selected = -1, moves = 0, history = []; const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const select = selectDifficulty(); const target = document.createElement("span"); target.className = "logic-live logic-hanoi-target"; target.setAttribute("aria-live", "polite"); toolbar.append(select, target); const board = document.createElement("div"); board.className = "logic-hanoi-board"; panel.append(toolbar, board); app.board.replaceChildren(panel);
    function minimumMoves() { return (2 ** count) - 1; }
    function legalDestination(index) { if (selected < 0 || selected === index) return false; const from = towers[selected]; const disk = from?.[from.length - 1]; const to = towers[index]; return Boolean(disk) && (!to.length || to[to.length - 1] > disk); }
    function render(status = `${t("moves")}: ${moves}`) { target.textContent = fillTemplate(text(hanoiCopy.minimumMoves), { moves, minimum: minimumMoves() }); board.replaceChildren(); towers.forEach((tower, index) => { const peg = document.createElement("button"); peg.type = "button"; peg.className = `logic-tower ${selected === index ? "is-selected" : ""} ${legalDestination(index) ? "is-legal-destination" : ""}`; peg.setAttribute("aria-label", fillTemplate(text(hanoiCopy.pegLabel), { peg: index + 1 })); tower.forEach((disk) => { const diskEl = document.createElement("span"); diskEl.className = "logic-disk"; diskEl.style.width = `${30 + disk * (56 / count)}%`; diskEl.textContent = disk; peg.append(diskEl); }); peg.addEventListener("click", () => { if (practice && index !== practiceTargets[practice.step]) return; clickPeg(index); if (practice) { practice.step = practice.step===2?5:practice.step+1;practice.notify(practice.step,practiceTargets[practice.step]); } }); board.append(peg); }); announce(status); }
    function clickPeg(index) { if (selected < 0) { if (towers[index].length) { selected = index; render(t("selectTarget")); } else render(t("selectSource")); return; } if (selected === index) { selected = -1; render(t("selectSource")); return; } const from = towers[selected], to = towers[index]; const disk = from[from.length - 1]; if (disk && (!to.length || to[to.length - 1] > disk)) { history.push({ towers: towers.map((tower) => tower.slice()), moves }); from.pop(); to.push(disk); moves += 1; selected = -1; beep("board.move"); if (!practice && (app.hanoiGoal ? app.hanoiGoal(towers) : to.length === count && index === 2)) finish(true, `${t("solved")} ${t("moves")}: ${moves}`); else if (to.length === count) render(fillTemplate(text(hanoiCopy.goalPeg), { peg: index + 1 })); else render(); } else { selected = -1; render(t("failed")); } }
    function reset() { count = select.value === "easy" ? 3 : select.value === "medium" ? 4 : 5; towers = [Array.from({ length: count }, (_, i) => count - i), [], []]; selected = -1; moves = 0; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render();
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { const index = towers.findIndex((tower) => tower.length); selected = index; render(t("hint")); }
    function undo() { const previous = history.pop(); if (!previous) { selected = -1; render(t("ready")); return; } towers = previous.towers.map((tower) => tower.slice()); moves = previous.moves; selected = -1; (__wpNotifyMeasurement(), app.result.hidden = true); setChip(t("turn")); render(`${t("undo")} · ${t("moves")}: ${moves}`); if (previous) __wpReopenMeasurement(); }
    function beginTutorial(notify, {replay=false} = {}) {
      if (practice) return;
      practice={step:0,notify,paused:app.paused,saved:{count,towers,selected,moves,history}};
      app.paused=true;__wpNotifyMeasurement();if(replay){count=3;towers=[[3,2,1],[],[]];moves=0;history=[];}selected=-1;select.disabled=true;render();notify(0,0);
    }
    function endTutorial({restore=true} = {}) {
      if (!practice) return;
      if(restore) ({count,towers,selected,moves,history}=practice.saved);app.paused=practice.paused;practice=null;select.disabled=false;render();__wpNotifyMeasurement();
    }
    select.addEventListener("change", reset); return { reset, hint, undo, beginTutorial, endTutorial };
  }

  function buildReversi() {
    let aiTimer = null, aiDueAt = 0, aiRemaining = 700, paused = false, stopped = false, ended = false;
    const cancelAi = () => { clearTimeout(aiTimer); aiTimer = null; };
    const scheduleAi = (delay = 700) => { cancelAi(); aiRemaining = delay; if (paused || stopped || ended) return; aiDueAt = Date.now() + delay; aiTimer = setTimeout(() => { aiTimer = null; if (!paused && !stopped && !ended && panel.isConnected && !app.battle.hidden) aiTurn(); }, delay); };
    let boardState = [], player = 1, difficulty = "easy", locked = false, playerPayoff = null; const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const select = selectDifficulty(); toolbar.append(select); const policy = document.createElement("p"); policy.className = "logic-live logic-reversi-policy"; const reply = document.createElement("p"); reply.className = "logic-live logic-reversi-reply"; reply.setAttribute("aria-live", "polite"); const board = document.createElement("div"); board.className = "logic-reversi-board"; panel.append(toolbar, policy, board, reply); app.board.replaceChildren(panel);
    // Both messages come from complete locale dictionaries, not English fallback.
    policy.setAttribute("data-runtime-localize", "off");
    reply.setAttribute("data-runtime-localize", "off");
    function legal(color) { const moves = []; for (let i = 0; i < 64; i += 1) if (!boardState[i] && flips(i, color).length) moves.push(i); return moves; }
    function flips(i, color) { const found = []; const r = Math.floor(i / 8), c = i % 8; for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) { const line = []; let rr = r + dr, cc = c + dc; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && boardState[rr * 8 + cc] === 3 - color) { line.push(rr * 8 + cc); rr += dr; cc += dc; } if (line.length && rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && boardState[rr * 8 + cc] === color) found.push(...line); } return found; }
    const corners = new Set([0, 7, 56, 63]); const edges = new Set([...Array(8).keys(), ...Array(8).keys()].flatMap((n) => [n, 56 + n, n * 8, n * 8 + 7])); const cornerTraps = new Map([[9, 0], [14, 7], [49, 56], [54, 63], [1, 0], [8, 0], [6, 7], [15, 7], [48, 56], [57, 56], [55, 63], [62, 63]]);
    function formatPayoff(move) {
      if (!move) return "";
      if (corners.has(move.index)) return text(reversiPayoff.corner);
      const corner = cornerTraps.get(move.index);
      if (corner !== undefined && move.cornerOpen) return text(reversiPayoff.cornerAdjacent);
      if (edges.has(move.index)) return text(reversiPayoff.edge);
      // Feedback is displayed after the rival replies. Count that same board
      // which render() marks, not the obsolete intermediate player position.
      const currentMoves = legal(player).length;
      const key = currentMoves > move.beforeMoves ? "mobilityUp"
        : currentMoves < move.beforeMoves ? "mobilityDown" : "mobilitySteady";
      return fillTemplate(text(reversiPayoff[key]), { count: currentMoves });
    }
    function render() {
      const moves = new Set(legal(player));
      panel.dataset.tabletopTurn = locked ? "2" : "1";
      const turnText = `${locked ? '2P · ○' : '1P · ●'} · ${locked ? text(connectOpponentThinking) : t("turn")}`;
      policy.textContent = `${turnText} · ${text(reversiDifficultyPolicy[difficulty])}`;
      policy.setAttribute("role", "status"); policy.setAttribute("aria-live", "polite");
      if (board.children.length !== 64) {
        board.replaceChildren();
        for (let i = 0; i < 64; i += 1) board.append(cell("", "", `Row ${Math.floor(i / 8) + 1}, Column ${(i % 8) + 1}`, () => play(i)));
      }
      for (let i = 0; i < 64; i += 1) {
        const button = board.children[i], color = boardState[i];
        button.className = `logic-cell ${color === 1 ? "black" : color === 2 ? "white" : ""} ${moves.has(i) && !locked ? "legal" : ""}`;
        button.disabled = ended;
        button.setAttribute("aria-disabled", String(ended || locked || !moves.has(i)));
        if (button.dataset.discColor !== String(color)) {
          button.replaceChildren();
          if (color) { const disc = document.createElement("span"); disc.className = "disc"; button.append(disc); }
          button.dataset.discColor = String(color);
        }
      }
      setChip(`${t("player")}: ${boardState.filter((v) => v === 1).length} · ${t("opponent")}: ${boardState.filter((v) => v === 2).length}`);
    }
    function play(i) { if (paused || stopped || ended || locked || !legal(player).includes(i) || (app.actionTutorial?.active&&i!==legal(player)[0])) return; const beforeMoves = legal(player).length; boardState[i] = 1; flips(i, 1).forEach((n) => { boardState[n] = 1; }); const corner = cornerTraps.get(i); playerPayoff = { index: i, beforeMoves, afterMoves: legal(player).length, cornerOpen: corner !== undefined && boardState[corner] === 0 }; locked = true;render();announce(`2P · ${text(connectOpponentThinking)}`);app.actionTutorial?.accept('flip',{accepted:true});scheduleAi(); }
    function hardScore(i) { const row = Math.floor(i / 8), col = i % 8; let score = flips(i, 2).length * 4 + 12 - Math.abs(row - 3.5) - Math.abs(col - 3.5); if (corners.has(i)) score += 1000; else if (edges.has(i)) score += 120; const corner = cornerTraps.get(i); if (corner !== undefined && !boardState[corner]) score -= 240; return score; }
    function chooseAiMove(moves) { const ranked = moves.map((index) => ({ index, captures: flips(index, 2).length, hard: hardScore(index) })); ranked.sort((a, b) => difficulty === "easy" ? a.captures - b.captures || b.index - a.index : difficulty === "medium" ? b.captures - a.captures || a.index - b.index : b.hard - a.hard || b.captures - a.captures || a.index - b.index); return ranked[0]; }
    function formatReply(choice) { const square = `${String.fromCharCode(65 + choice.index % 8)}${Math.floor(choice.index / 8) + 1}`; return text(reversiReply).replace("{level}", t(difficulty)).replace("{square}", square).replace("{count}", String(choice.captures)); }
    function aiTurn() { if (paused || stopped || ended) return; const moves = legal(2); if (!moves.length) { if (!legal(1).length) end(); else { reply.textContent = formatPayoff(playerPayoff); playerPayoff = null; delete reply.dataset.aiChoice; delete reply.dataset.aiCaptures; locked = false; render(); announce(`1P · ${t("turn")}`); } return; } const choice = chooseAiMove(moves); boardState[choice.index] = 2; flips(choice.index, 2).forEach((n) => { boardState[n] = 2; }); reply.textContent = [formatReply(choice), formatPayoff(playerPayoff)].filter(Boolean).join(" "); playerPayoff = null; reply.dataset.aiChoice = String(choice.index); reply.dataset.aiCaptures = String(choice.captures); const playerMoves = legal(1), nextAiMoves = legal(2); if (!playerMoves.length) { render(); if (!nextAiMoves.length) end(); else { locked = true; scheduleAi(); } } else { locked = false; render(); announce(`1P · ${t("turn")}`); } }
    function end() { ended = true; cancelAi(); render(); const p = boardState.filter((v) => v === 1).length, a = boardState.filter((v) => v === 2).length; finish(p > a, `${t("score")}: ${p} – ${a}`); }
    function reset() { cancelAi(); paused = false; stopped = false; ended = false; difficulty = select.value; boardState = Array(64).fill(0); boardState[27] = 2; boardState[28] = 1; boardState[35] = 1; boardState[36] = 2; playerPayoff = null; locked = false; policy.textContent = text(reversiDifficultyPolicy[difficulty]); reply.textContent = ""; delete reply.dataset.aiChoice; delete reply.dataset.aiCaptures; render(); announce(`1P · ${t("turn")}`);
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { if (paused || stopped || ended) return; const move = legal(1)[0]; if (move !== undefined) { const target = board.children[move]; target?.classList.add("is-hint"); announce(t("hint")); } }
    select.addEventListener("change", reset); return { reset, hint, pause() { if (paused || stopped || ended) return; paused = true; if (aiTimer !== null) aiRemaining = Math.max(0, aiDueAt - Date.now()); cancelAi(); }, resume() { if (!paused || stopped || ended) return; paused = false; if (locked) scheduleAi(aiRemaining); }, stop() { cancelAi(); stopped = true; paused = false; locked = true; }, undo() { announce(t("undo")); } };
  }

  function buildConnect() {
    let grid = [], difficulty = "easy", locked = false, hintColumn = -1, playerMoves = 0, history = [], aiTimer = null, paused = false, pendingAi = false; const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const select = selectDifficulty(); toolbar.append(select); const board = document.createElement("div"); board.className = "logic-connect-board"; panel.append(toolbar, board); app.board.replaceChildren(panel);
    function render() {
      panel.dataset.tabletopTurn = locked ? "2" : "1";
      let turn = toolbar.querySelector(".logic-turn-status");
      if (!turn) { turn = document.createElement("strong"); turn.className = "logic-turn-status"; turn.setAttribute("role", "status"); turn.setAttribute("aria-live", "polite"); turn.setAttribute("data-runtime-localize", "off"); toolbar.append(turn); }
      turn.textContent = `${locked ? '2P · ●' : '1P · ●'} · ${locked ? text(connectOpponentThinking) : t("turn")}`;
      board.replaceChildren(); const hintRow = hintColumn >= 0 ? [...Array(6).keys()].reverse().find((r) => !grid[r * 7 + hintColumn]) : -1; for (let r = 0; r < 6; r += 1) for (let c = 0; c < 7; c += 1) { const value = grid[r * 7 + c]; const hintClass = hintRow === r && hintColumn === c && !value ? "is-hint" : ""; const label = fillTemplate(text(connectCellLabel), { column: c + 1, row: r + 1 }); const b = cell("", `${value === 1 ? "red" : value === 2 ? "yellow" : ""} ${hintClass}`, label, () => drop(c)); if (value) { const disc = document.createElement("span"); disc.className = "disc"; b.append(disc); } board.append(b); } setChip(`${t("player")}: ${grid.filter((v) => v === 1).length} · ${t("opponent")}: ${grid.filter((v) => v === 2).length}`); }
    function resultGoal(won) { const level = t(difficulty); const nextLevel = difficulty === "easy" ? t("medium") : t("hard"); const target = Math.max(1, playerMoves - 1); const copy = won ? (difficulty === "hard" ? connectResult.hard : connectResult.win) : connectResult.loss; return fillTemplate(text(copy), { level, moves: playerMoves, nextLevel, target }); }
    function clearAiTimer() { if (aiTimer !== null) { clearTimeout(aiTimer); aiTimer = null; } }
    function scheduleAi() { clearAiTimer(); aiTimer = setTimeout(() => { aiTimer = null; if (paused || !pendingAi) return; pendingAi = false; ai(); }, 700); }
    function pause() { paused = true; clearAiTimer(); }
    function resume() { if (!paused) return; paused = false; if (pendingAi) scheduleAi(); }
    function stop() { clearAiTimer(); paused = false; pendingAi = false; }
    function drop(column) { if (locked || paused || (app.actionTutorial?.active&&column!==3)) return; const row = [...Array(6).keys()].reverse().find((r) => !grid[r * 7 + column]); if (row === undefined) return; history.push({ grid: grid.slice(), playerMoves }); hintColumn = -1; grid[row * 7 + column] = 1;playerMoves += 1;render();app.actionTutorial?.accept('drop',{accepted:true}); if (hasFour(1)) return finish(true, resultGoal(true)); if (grid.every(Boolean)) return finish(false, resultGoal(false)); locked = true; pendingAi = true; render(); announce(text(connectOpponentThinking)); scheduleAi(); }
    function hasFour(color) { for (let r = 0; r < 6; r += 1) for (let c = 0; c < 7; c += 1) for (const [dr, dc] of [[0,1],[1,0],[1,1],[1,-1]]) { let n = 0; for (let k = 0; k < 4; k += 1) { const rr = r + dr * k, cc = c + dc * k; if (rr >= 0 && rr < 6 && cc >= 0 && cc < 7 && grid[rr * 7 + cc] === color) n += 1; } if (n === 4) return true; } return false; }
    function ai() { const available = [...new Set([...Array(7).keys()].filter((c) => grid[c] === 0))]; let column = available[Math.floor(Math.random() * available.length)]; const winning = available.find((c) => simulateWin(c, 2)); const block = available.find((c) => simulateWin(c, 1)); if (difficulty !== "easy") column = winning ?? block ?? (difficulty === "hard" ? available.sort((a, b) => Math.abs(3 - a) - Math.abs(3 - b))[0] : column); const row = [...Array(6).keys()].reverse().find((r) => !grid[r * 7 + column]); grid[row * 7 + column] = 2; locked = false; render(); if (hasFour(2) || grid.every(Boolean)) finish(false, resultGoal(false)); else announce(t("turn")); }
    function simulateWin(column, color) { const row = [...Array(6).keys()].reverse().find((r) => !grid[r * 7 + column]); if (row === undefined) return false; grid[row * 7 + column] = color; const result = hasFour(color); grid[row * 7 + column] = 0; return result; }
    function reset() { stop(); difficulty = select.value; grid = Array(42).fill(0); locked = false; hintColumn = -1; playerMoves = 0; history = []; (__wpNotifyMeasurement(), app.result.hidden = true); render(); announce(t("turn"));
    if (app && !app.battle.hidden) { __wpMeasurement.roundKey = {}; __wpMeasurement.resumed = false; __wpMeasurement.reopenKey = null; __wpMeasurement.restart = false; __wpMeasurement.started = true; __wpMeasurement.ended = false; __wpMeasurement.outcome = "complete"; __wpMeasurement.screen = "battle"; __wpNotifyMeasurement(); }
}
    function hint() { if (locked) return announce(text(connectHint.wait)); const available = [...Array(7).keys()].filter((c) => grid[c] === 0); if (!available.length) return announce(t("failed")); const winning = available.find((c) => simulateWin(c, 1)); const block = winning === undefined ? available.find((c) => simulateWin(c, 2)) : undefined; const column = winning ?? block ?? available.slice().sort((a, b) => Math.abs(3 - a) - Math.abs(3 - b) || a - b)[0]; const message = winning !== undefined ? connectHint.win : block !== undefined ? connectHint.block : connectHint.center; hintColumn = column; render(); announce(fillTemplate(text(message), { column: column + 1 })); }
    function undo() { stop(); const previous = history.pop(); hintColumn = -1; (__wpNotifyMeasurement(), app.result.hidden = true); locked = false; if (previous) { grid = previous.grid.slice(); playerMoves = previous.playerMoves; } render(); announce(previous ? `${t("undo")} · ${t("turn")}` : t("ready")); if (previous) __wpReopenMeasurement(); }
    select.addEventListener("change", reset); return { reset, hint, undo, pause, resume, stop };
  }

  function buildNaval() {
    let enemyTimer=null,stopped=false;let phase = "place", orientation = "h", playerShips = [], enemyShips = [], playerShots = new Set(), enemyShots = new Set(), currentShip = 0, locked = false; const ships = [3, 2, 2]; const panel = document.createElement("div"); const toolbar = document.createElement("div"); toolbar.className = "logic-board-toolbar"; const rotate = makeButton(t("rotate"), "logic-secondary"); const ready = makeButton(t("readyFleet"), "logic-primary"); toolbar.append(rotate, ready); const layout = document.createElement("div"); layout.className = "logic-naval-layout"; const playerSide = document.createElement("div"); const enemySide = document.createElement("div"); layout.append(playerSide, enemySide); panel.append(toolbar, layout); app.board.replaceChildren(panel);
    function cellsFor(start, length, dir) { const r = Math.floor(start / 6), c = start % 6; const cells = []; for (let k = 0; k < length; k += 1) { const rr = r + (dir === "v" ? k : 0), cc = c + (dir === "h" ? k : 0); if (rr >= 6 || cc >= 6) return []; cells.push(rr * 6 + cc); } return cells; }
    function validPlacement(cells, shipsList) { return cells.length && !cells.some((i) => shipsList.flat().includes(i)); }
    function renderBoard(host, shipsList, shots, own, clickHandler) { host.replaceChildren(); const title = document.createElement("h3"); title.textContent = own ? `${t("player")} · ${phase === "place" ? t("placeShip") : t("score")}` : `${t("opponent")} · ${t("attack")}`; host.append(title); const grid = document.createElement("div"); grid.className = "logic-naval-board"; for (let i = 0; i < 36; i += 1) { const ship = shipsList.flat().includes(i); const shot = shots.has(i); const state = own ? (shot ? (ship ? text(navalCopy.yourShipHit) : text(navalCopy.opponentMiss)) : (ship ? text(navalCopy.yourShip) : phase === "place" ? text(navalCopy.emptyPlacement) : text(navalCopy.ownWater))) : (shot ? (ship ? text(navalCopy.hitShip) : text(navalCopy.missedWater)) : text(navalCopy.unknownTarget)); const label = fillTemplate(text(navalCopy.cell), { row: Math.floor(i / 6) + 1, col: (i % 6) + 1, state }); const b = cell(shot ? (ship ? "✦" : "·") : "", `${own && ship ? "ship" : ""} ${shot && ship ? "hit" : ""} ${shot && !ship ? "miss" : ""}`, label, () => clickHandler(i)); grid.append(b); } host.append(grid); }
    function render() { const preview = phase === "place" ? playerShips : playerShips; renderBoard(playerSide, preview, enemyShots, true, (i) => place(i)); renderBoard(enemySide, enemyShips, playerShots, false, (i) => attack(i)); enemySide.hidden = phase === "place"; rotate.hidden = phase !== "place"; ready.hidden = phase !== "place"; }
    function place(i) { if (phase !== "place"||currentShip>=ships.length||(app.actionTutorial?.active&&(app.actionTutorial.stepId!==`place-${currentShip+1}`||i!==currentShip*6))) return; const cells = cellsFor(i, ships[currentShip], orientation); if (!validPlacement(cells, playerShips)) { announce(t("failed")); return; } playerShips.push(cells); currentShip += 1; if(currentShip>=ships.length)announce(t("readyFleet"));render();app.actionTutorial?.accept(`place-${currentShip}`,{accepted:true}); }
    function attack(i) { if (phase !== "battle" || stopped || locked || playerShots.has(i) || (app.actionTutorial?.active&&(app.actionTutorial.stepId!=='fire'||i!==0))) { if (phase === "battle" && playerShots.has(i)) announce(t("noRepeat")); return; } playerShots.add(i); const hit = enemyShips.flat().includes(i); render(); announce(hit ? t("hit") : t("miss")); if (enemyShips.every((ship) => ship.every((cellIndex) => playerShots.has(cellIndex)))) return finish(true, t("win")); app.actionTutorial?.accept('fire',{accepted:true});locked=true;enemyTimer=setTimeout(enemyTurn,300); }
    function enemyTurn() { enemyTimer=null;if(stopped||phase!=="battle"||app.battle.hidden)return;const choices = [...Array(36).keys()].filter((i) => !enemyShots.has(i)); const shot = choices[Math.floor(Math.random() * choices.length)]; enemyShots.add(shot); const hit = playerShips.flat().includes(shot); locked = false; render(); announce(hit ? t("hit") : t("miss")); if (playerShips.every((ship) => ship.every((cellIndex) => enemyShots.has(cellIndex)))) finish(false, t("lose")); }
    function startBattle() { if(app.actionTutorial?.active&&app.actionTutorial.stepId!=='ready')return;if (currentShip < ships.length) { announce(t("placeShip")); return; } phase = "battle"; enemyShips = [[0,1,2], [14,20], [31,32]]; render();announce(t("attack"));app.actionTutorial?.accept('ready',{accepted:true}); }
    function reset() {clearTimeout(enemyTimer);enemyTimer=null;stopped=false;phase = "place"; orientation = "h"; playerShips = []; enemyShips = []; playerShots = new Set(); enemyShots = new Set(); currentShip = 0; locked = false; render(); announce(t("placeShip")); }
    rotate.addEventListener("click", () => {if(app.actionTutorial?.active)return;orientation = orientation === "h" ? "v" : "h"; announce(`${t("rotate")}: ${orientation.toUpperCase()}`); }); ready.addEventListener("click", startBattle); return {reset,stop(){stopped=true;clearTimeout(enemyTimer);enemyTimer=null;},hint() { if (phase === "place") announce(t("hint")); else announce(t("attack")); }, undo() { announce(t("undo")); } };
  }

  window.WPClassicLogic = { mount, config: CONFIG };
  window.__Sliding15Campaign = Object.freeze({
    totalStages: SLIDING_TOTAL_STAGES,
    stage(stage) {
      const data = slidingStageData(stage);
      const progress = readSlidingProgress();
      const cleared = progress.cleared.includes(data.stage);
      const locked = data.stage > progress.highestUnlocked;
      const goal = `${text(slidingCampaignCopy.goal)}: ${text(data.modeLabel)}`;
      const details = [text(data.arc.rule), goal];
      if (data.checkpoint) details.push(text(slidingCampaignCopy.checkpointRule));
      if (data.anchorIndex !== null) details.push(fillTemplate(text(slidingCampaignCopy.anchor), { tile: data.goal[data.anchorIndex] }));
      if (data.noBacktrack) details.push(text(slidingCampaignCopy.noBacktrack));
      return {
        id: data.stage,
        kicker: fillTemplate(text(slidingCampaignCopy.stageLabel), { stage: data.stage }),
        title: text(data.arc.title),
        subtitle: text(data.modeLabel),
        status: cleared ? text(slidingCampaignCopy.cleared) : locked ? text(slidingCampaignCopy.locked) : fillTemplate(text(slidingCampaignCopy.ready), { stage: data.stage }),
        summary: `${text(data.arc.title)} · ${text(data.arc.rule)}`,
        details,
        poster: "/assets/interface7-redrawn/sliding-15.webp?wp-media=36fa5d94b93fb39d",
        locked,
        cleared,
        stage: data.stage,
        arc: data.arc.key,
        mode: data.mode,
        checkpoint: data.checkpoint,
        anchorIndex: data.anchorIndex,
        noBacktrack: data.noBacktrack,
        goal: data.goal.slice(),
        start: data.start.slice(),
        solution: data.solution.slice(),
      };
    },
    progress: () => readSlidingProgress(),
  });
  window.__CodeBreakerCampaign = Object.freeze({
    totalStages: CODE_BREAKER_TOTAL_STAGES,
    stage(stage) {
      const data = codeStageData(stage);
      const progress = readCodeProgress();
      const cleared = progress.cleared.includes(data.stage);
      const locked = data.stage > progress.highestUnlocked;
      return {
        id: data.stage,
        kicker: fillTemplate(text(codeCampaignCopy.stageCard), { stage: data.stage }),
        title: text(data.arc.title),
        subtitle: fillTemplate(text(codeCampaignCopy.objective), { stage: data.stage }),
        status: cleared ? text(codeCampaignCopy.cleared) : locked ? text(codeCampaignCopy.locked) : fillTemplate(text(codeCampaignCopy.ready), { stage: data.stage }),
        summary: codeStageBrief(data),
        details: [codeStageRule(data)],
        poster: "/assets/interface7-redrawn/code-breaker-voxel-v2.webp?wp-media=eba5a38a2a5bff21",
        locked,
        cleared,
      };
    },
    progress: () => readCodeProgress(),
  });

  if (__wpMeasurement.screen === null && !__wpMeasurement.started) { __wpMeasurement.screen = "main"; __wpNotifyMeasurement(); }
}());
