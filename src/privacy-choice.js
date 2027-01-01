// Optional analytics only. Advertising requires its own review and consent flow.
(() => {
  const key = "wp.analytics.v1";
  const denyCookie = "wp_analytics_denied";
  const denySession = "wp.analytics.denied";
  const policy = document.getElementById("privacy-choice");
  if (window.__wpChoiceMounted || window.parent !== window ||
      /\/kids(?:\/|$)/i.test(location.pathname) || document.body?.dataset?.audience === "kids" ||
      document.querySelector('meta[name="weightplay-audience"]')?.content === "kids") return;
  const game = /\/games\/[^/]+(?:\/(?:index\.html)?)?$/i.test(location.pathname);
  if (!policy && !document.querySelector(".general-lobby-page .lobby-topbar") && !game) return;
  if (!policy && (/(?:^|\/)(?:internal-test|preview|qa)(?:[./]|$)/i.test(location.pathname) ||
      ["preview","trial","qa","test","lobbyPreview","lobby-preview"].some(k => new URLSearchParams(location.search).has(k)))) return;
  window.__wpChoiceMounted = true;
  const copy = {
    en: ["Allow Google Analytics cookies and let WeightPlay save dates in this browser to measure game visits, play time and returns?", "Allow", "Decline", "Privacy"],
    "zh-Hant": ["允許 Google Analytics 使用 Cookie，並讓 WeightPlay 在瀏覽器儲存日期，統計進入遊戲的人數、遊玩時間與回訪嗎？", "允許", "拒絕", "隱私政策"],
    "zh-Hans": ["允许 Google Analytics 使用 Cookie，并让 WeightPlay 在浏览器中保存日期，统计进入游戏的人数、游玩时间和回访吗？", "允许", "拒绝", "隐私政策"],
    ja: ["Google Analytics の Cookie と、WeightPlay がブラウザに日付を保存してゲームへのアクセス、プレイ時間、再訪を集計することを許可しますか？", "許可", "拒否", "プライバシー"],
    ko: ["Google Analytics 쿠키 사용과 WeightPlay가 브라우저에 날짜를 저장해 게임 방문, 플레이 시간, 재방문을 집계하는 것을 허용할까요?", "허용", "거부", "개인정보 처리방침"],
    es: ["¿Permites las cookies de Google Analytics y que WeightPlay guarde fechas en este navegador para medir visitas a los juegos, tiempo de juego y regresos?", "Permitir", "Rechazar", "Privacidad"],
    "pt-BR": ["Permitir cookies do Google Analytics e que o WeightPlay salve datas neste navegador para medir visitas aos jogos, tempo de jogo e retornos?", "Permitir", "Recusar", "Privacidade"],
    fr: ["Autorisez-vous les cookies Google Analytics et l’enregistrement de dates dans ce navigateur par WeightPlay pour mesurer les visites, le temps de jeu et les retours ?", "Accepter", "Refuser", "Confidentialité"],
    de: ["Google Analytics-Cookies zulassen und WeightPlay erlauben, Besuchstage im Browser zu speichern, um Spielaufrufe, Spielzeit und erneute Besuche zu messen?", "Zulassen", "Ablehnen", "Datenschutz"],
    it: ["Consenti i cookie di Google Analytics e permetti a WeightPlay di salvare le date nel browser per misurare accessi ai giochi, tempo di gioco e ritorni?", "Accetta", "Rifiuta", "Privacy"],
    ru: ["Разрешить файлы cookie Google Analytics и сохранение дат в браузере, чтобы WeightPlay мог учитывать посещения игр, время игры и повторные визиты?", "Разрешить", "Отклонить", "Конфиденциальность"],
    hi: ["क्या आप Google Analytics की कुकी और WeightPlay को इस ब्राउज़र में तारीखें सहेजने की अनुमति देते हैं ताकि गेम खोलने, खेलने के समय और दोबारा आने के आँकड़े मिल सकें?", "अनुमति दें", "अस्वीकार करें", "गोपनीयता"],
    ar: ["هل تسمح بملفات تعريف ارتباط Google Analytics وبأن يحفظ WeightPlay التواريخ في هذا المتصفح لقياس زيارات الألعاب ووقت اللعب والعودة للعب؟", "سماح", "رفض", "الخصوصية"],
  };
  const panel = policy || document.createElement("dialog");
  // Same language order as copy. "Close" dismisses the notice, never authorizes storage.
  const regionalCopy = [
    ["Limited Google Analytics is on for page views, game starts and time without analytics cookies. Closing keeps it on.", "Turn off tracking"],
    ["目前已開啟 Google Analytics 有限量測，不使用分析 Cookie，只統計瀏覽、開局與時間。關閉通知會保留此設定。", "關閉追蹤"],
    ["已开启 Google Analytics 有限统计，不使用分析 Cookie，只统计浏览、开局和时间。关闭提示会保留此设置。", "关闭跟踪"],
    ["Google Analytics は分析 Cookie なしで閲覧、ゲーム開始、時間を計測中です。閉じても継続します。", "計測を停止"],
    ["Google Analytics가 분석 쿠키 없이 조회, 게임 시작 및 시간을 측정합니다. 닫아도 계속됩니다.", "추적 끄기"],
    ["Google Analytics mide visitas, partidas y tiempo sin cookies de análisis. Cerrar mantiene la medición.", "Desactivar seguimiento"],
    ["O Google Analytics mede acessos, partidas e tempo sem cookies de análise. Fechar mantém a medição.", "Desativar rastreamento"],
    ["Google Analytics mesure les vues, débuts de partie et durées sans cookies analytiques. Fermer laisse la mesure active.", "Désactiver le suivi"],
    ["Google Analytics misst Aufrufe, Spielstarts und Dauer ohne Analyse-Cookies. Schließen lässt die Messung aktiv.", "Tracking ausschalten"],
    ["Google Analytics misura visite, avvii e durata senza cookie di analisi. Chiudendo resta attivo.", "Disattiva il tracciamento"],
    ["Google Analytics считает просмотры, запуски и время без аналитических cookie. После закрытия подсчёт продолжится.", "Отключить отслеживание"],
    ["Google Analytics बिना विश्लेषण कुकी के पेज व्यू, खेल शुरू होने और समय को मापता है। सूचना बंद करने पर भी यह जारी रहेगा।", "ट्रैकिंग रोकें"],
    ["يقيس Google Analytics المشاهدات وبدء اللعب والمدة دون ملفات تعريف ارتباط للتحليلات. يستمر القياس بعد إغلاق الإشعار.", "إيقاف التتبع"]
  ];
  let limited = false;
  const style = document.createElement("style");
  style.textContent = `
    .wp-choice {box-sizing:border-box;grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;
      gap:10px;padding:14px 16px;margin:12px 0;background:#102b3a;color:#f2fcff;border:1px solid #477082;
      border-radius:14px;font:500 15px/1.45 system-ui;scroll-margin-top:24px}
    .wp-choice[hidden]{display:none!important}
    .wp-choice span{flex:1 1 230px;overflow-wrap:anywhere}
    dialog.wp-choice:not([open]){display:none}
    dialog.wp-choice[open]{position:fixed;inset:0;z-index:1000;margin:auto;display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));width:min(400px,calc(100% - 32px));
      max-height:85vh;max-height:85dvh;overflow:auto;padding:24px 20px 12px;gap:10px;
      border:1px solid #61999e;border-radius:20px;background:linear-gradient(145deg,#183d50,#0b2031);
      box-shadow:0 18px 70px #00121fa6;font-size:16px}
    dialog.wp-choice::backdrop{background:#04131fc2}
    dialog.wp-choice span{grid-column:1/-1;padding-inline-end:26px;margin-bottom:8px;font-weight:600;line-height:1.55}
    dialog.wp-choice .wp-choice-close{position:absolute;inset-inline-end:4px;top:4px;
      width:44px;padding:0;border:none;background:transparent;font-size:24px}
    dialog.wp-choice button:not(.wp-choice-close){min-width:0;height:100%;padding:8px;overflow-wrap:anywhere}
    dialog.wp-choice a,dialog.wp-choice .wp-choice-later{display:grid;place-items:center;min-height:44px;
      background:none;color:#c0ebef;border:0;font-size:14px;text-align:center;overflow-wrap:anywhere}
    dialog.wp-choice button:hover{background-color:#26546a}
    @media(prefers-reduced-motion:no-preference){
      dialog.wp-choice[open]{animation:wp-choice-in .19s ease-out}
      @keyframes wp-choice-in{from{opacity:0;transform:translateY(8px) scale(.97)}}
    }
    .wp-choice button{min-height:44px;padding:8px 15px;border:1px solid #82c9ce;border-radius:10px;
      color:#ebffff;background:#163a4c;cursor:pointer;font:inherit}
    .wp-choice button[aria-pressed=true]{color:#092531;background:#8ee6da}
    .wp-choice a{color:#adf7ed;text-decoration:underline}
    dialog.wp-choice span:focus{outline:none}
    .wp-choice :is(button,a):focus-visible{outline:3px solid #ffd275;outline-offset:2px}`;
  document.head.append(style);
  panel.className = "wp-choice";
  panel.dataset.runtimeLocalize = "off";
  panel.translate = false;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "wp-choice-close";
  close.textContent = "×";
  const closeLabels = ["Close", "關閉", "关闭", "閉じる", "닫기", "Cerrar", "Fechar", "Fermer", "Schließen", "Chiudi", "Закрыть", "बंद करें", "إغلاق"];
  const errors = ["Could not save. Check browser storage.", "無法儲存，請檢查瀏覽器儲存設定。", "无法保存，请检查浏览器存储设置。", "保存できません。ブラウザの設定をご確認ください。", "저장할 수 없습니다. 브라우저 설정을 확인하세요.", "No se pudo guardar. Revisa el almacenamiento del navegador.", "Falha ao salvar. Verifique o armazenamento do navegador.", "Échec de l’enregistrement. Vérifiez le stockage du navigateur.", "Speichern fehlgeschlagen. Browserspeicher prüfen.", "Salvataggio non riuscito. Controlla la memoria del browser.", "Не удалось сохранить. Проверьте хранилище браузера.", "सहेजा नहीं जा सका। ब्राउज़र की सेटिंग देखें।", "تعذّر الحفظ. تحقق من إعدادات تخزين المتصفح."];
  let dismissed = false;
  const later = document.createElement("button");
  later.type = "button";
  later.className = "wp-choice-later";
  const laterLabels = ["Maybe later", "稍後再說", "稍后再说", "あとで", "나중에", "Más tarde", "Mais tarde", "Plus tard", "Später", "Più tardi", "Позже", "बाद में", "لاحقًا"];
  const snoozeKey = "wp.analytics.later";
  if (!policy) {
    panel.dataset.regional = "pending";
    try { dismissed = sessionStorage.getItem(snoozeKey) === "1"; } catch {}
    window.addEventListener("wp-limited-measurement", () => {
      if (dismissed || read() || navigator.globalPrivacyControl === true) return;
      limited = true;
      try { dismissed = sessionStorage.getItem(snoozeKey) === "limited"; } catch {}
      render();
      panel.dataset.regional = "informed";
    });
    function postpone() {
      dismissed = true;
      try { sessionStorage.setItem(snoozeKey, limited ? "limited" : "1"); } catch {}
      render();
    }
    close.onclick = later.onclick = postpone;
    panel.addEventListener("cancel", event => { event.preventDefault(); postpone(); });
  }
  if (!policy) document.body.append(panel);
  const question = document.createElement("span");
  const link = document.createElement("a");
  link.href = "/privacy.html#privacy-choice";
  let failed = false;
  function readStored() {
    try {
      const raw = localStorage.getItem(key);
      if (raw === "deny") return raw;
      const record = JSON.parse(raw);
      if (record?.value === "deny") return "deny";
      const age = Date.now() - record?.at;
      if (record?.gameStats === true && record.value === "allow" &&
          Number.isSafeInteger(record.at) && age >= 0 && age < 180 * 86400000) return "allow";
    } catch { /* An undated grant cannot establish current consent. */ }
    return null;
  }
  function read() {
    if (window.__wpAnalyticsChoiceDenied) return "deny";
    try {
      if (String(document.cookie).split(";").some(part => part.trim() === `${denyCookie}=1`) ||
          sessionStorage.getItem(denySession) === "1") return "deny";
    } catch { return "deny"; }
    return readStored();
  }
  const buttons = ["allow", "deny"].map(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.onclick = () => {
      limited = false;
      try { sessionStorage.removeItem(snoozeKey); } catch {}
      try {
        localStorage.setItem(key, JSON.stringify({value, at: Date.now(), gameStats: value === "allow"}));
        failed = readStored() !== value;
        if (!failed) {
          // A previous failed withdrawal must be cleared before a new grant can take effect.
          if (String(document.cookie).split(";").some(part => part.trim() === `${denyCookie}=1`))
            document.cookie = `${denyCookie}=; Max-Age=0; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
          try { sessionStorage.removeItem(denySession); } catch {}
          if (value === "allow" && (String(document.cookie).split(";").some(part => part.trim() === `${denyCookie}=1`) ||
              sessionStorage.getItem(denySession) === "1")) failed = true;
        }
      } catch { failed = true; }
      if (failed) {
        window.__wpAnalyticsChoiceDenied = true;
        // Preserve the refusal across navigation when localStorage cannot be written.
        try { document.cookie = `${denyCookie}=1; Max-Age=34560000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`; } catch {}
        try { sessionStorage.setItem(denySession, "1"); } catch {}
        try { localStorage.removeItem(key); } catch {}
      } else {
        window.__wpAnalyticsChoiceDenied = false;
      }
      if (failed || value === "deny") {
        try { localStorage.removeItem("wp.gameStats.days"); } catch {}
      }
      window.dispatchEvent(new CustomEvent("wp-privacy-change", {detail: {failed}}));
      // Storage events do not fire when a write fails. Notify other open tabs when supported.
      try {
        const channel = new BroadcastChannel("wp.analytics.choice");
        channel.postMessage({ failed, value });
        channel.close();
      } catch {}
      render();
    };
    return button;
  });
  panel.append(question, ...buttons);
  if (!policy) {
    question.id = "wp-choice-question";
    question.tabIndex = -1;
    question.autofocus = true;
    panel.setAttribute("aria-labelledby", question.id);
    panel.append(link, later, close);
  }
  question.setAttribute("role", "status");
  function render() {
    let lang = document.documentElement.lang;
    if (policy) {
      try { lang = localStorage.getItem("weightPlayLocale") || navigator.language; } catch {}
    }
    lang = ({ "zh-TW":"zh-Hant", "zh-CN":"zh-Hans", pt:"pt-BR" })[lang] || lang;
    if (!copy[lang]) lang = lang?.split("-")[0];
    if (!copy[lang]) lang = "en";
    panel.lang = lang;
    panel.dir = lang === "ar" ? "rtl" : "ltr";
    const [prompt, allow, deny, label] = copy[lang];
    const protectedMode = navigator.globalPrivacyControl === true;
    const choice = protectedMode ? "deny" : read();
    const index = Object.keys(copy).indexOf(lang);
    later.textContent = laterLabels[index];
    close.setAttribute("aria-label", closeLabels[index]);
    question.textContent = failed ? errors[index] : prompt;
    buttons[0].textContent = allow;
    buttons[0].disabled = protectedMode;
    if (protectedMode) question.textContent = "Global Privacy Control · " + deny;
    buttons[1].textContent = deny;
    if (limited && !choice && !failed) {
      const [notice, stop] = regionalCopy[index];
      question.textContent = notice + " " + prompt;
      buttons[1].textContent = stop;
      later.textContent = closeLabels[index];
    }
    link.textContent = label;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(choice === ["allow","deny"][i])));
    if (!policy) {
      const show = !dismissed && (failed || !["allow","deny"].includes(choice));
      if (show && !panel.hasAttribute("open")) {
        if (typeof panel.showModal === "function") panel.showModal();
        else panel.setAttribute("open", "");
      } else if (!show && panel.hasAttribute("open")) {
        if (typeof panel.close === "function") panel.close();
        else panel.removeAttribute("open");
      }
    }
  }
  render();
  window.dispatchEvent(new Event("wp-privacy-ready"));
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  window.addEventListener("storage", e => { if (!e.key || e.key === key) render(); });
  window.addEventListener("pageshow", render);
})();
