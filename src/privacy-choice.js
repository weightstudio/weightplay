// Optional analytics only. Advertising requires its own review and consent flow.
(() => {
  const key = "wp.analytics.v1";
  const policy = document.getElementById("privacy-choice");
  const lobby = document.querySelector(".general-lobby-page .lobby-topbar");
  if (!policy && !lobby) return;
  const copy = {
    en: ["Allow Google Analytics cookies to help improve games?", "Allow", "Decline", "Privacy"],
    "zh-Hant": ["允許 Google Analytics 使用 Cookie 分析遊玩情況，協助改善遊戲嗎？", "允許", "拒絕", "隱私政策"],
    "zh-Hans": ["允许 Google Analytics 使用 Cookie 分析游玩情况，帮助改进游戏吗？", "允许", "拒绝", "隐私政策"],
    ja: ["ゲーム改善のため Google Analytics の Cookie を許可しますか？", "許可", "拒否", "プライバシー"],
    ko: ["게임 개선을 위해 Google Analytics 쿠키를 허용할까요?", "허용", "거부", "개인정보 처리방침"],
    es: ["¿Permites cookies de Google Analytics para mejorar los juegos?", "Permitir", "Rechazar", "Privacidad"],
    "pt-BR": ["Permitir cookies do Google Analytics para melhorar os jogos?", "Permitir", "Recusar", "Privacidade"],
    fr: ["Autoriser les cookies Google Analytics pour améliorer les jeux ?", "Accepter", "Refuser", "Confidentialité"],
    de: ["Google Analytics-Cookies zur Verbesserung der Spiele erlauben?", "Zulassen", "Ablehnen", "Datenschutz"],
    it: ["Consentire i cookie di Google Analytics per migliorare i giochi?", "Accetta", "Rifiuta", "Privacy"],
    ru: ["Разрешить cookie Google Analytics для улучшения игр?", "Разрешить", "Отклонить", "Конфиденциальность"],
    hi: ["गेम सुधारने के लिए Google Analytics की कुकी की अनुमति दें?", "अनुमति दें", "अस्वीकार करें", "गोपनीयता"],
    ar: ["هل تسمح بملفات تعريف ارتباط Google Analytics لتحسين الألعاب؟", "سماح", "رفض", "الخصوصية"],
  };
  const panel = policy || document.createElement("aside");
  const style = document.createElement("style");
  style.textContent = `
    .wp-choice {box-sizing:border-box;grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;
      gap:10px;padding:14px 16px;margin:12px 0;background:#102b3a;color:#f2fcff;border:1px solid #477082;
      border-radius:14px;font:500 15px/1.45 system-ui;scroll-margin-top:24px}
    .wp-choice span{flex:1 1 240px;overflow-wrap:anywhere}
    .wp-choice button{min-height:44px;padding:8px 15px;border:1px solid #82c9ce;border-radius:10px;
      color:#ebffff;background:#163a4c;cursor:pointer;font:inherit}
    .wp-choice button[aria-pressed=true]{color:#092531;background:#8ee6da}
    .wp-choice a{color:#adf7ed;text-decoration:underline}
    .wp-choice :focus-visible{outline:3px solid #ffd275;outline-offset:2px}`;
  document.head.append(style);
  panel.className = "wp-choice";
  if (lobby) lobby.after(panel);
  const question = document.createElement("span");
  const link = document.createElement("a");
  link.href = "/privacy.html#privacy-choice";
  let failed = false;
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const buttons = ["allow", "deny"].map(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.onclick = () => {
      try { localStorage.setItem(key, value); failed = read() !== value; }
      catch { failed = true; }
      window.dispatchEvent(new Event("wp-privacy-change"));
      render();
    };
    return button;
  });
  panel.append(question, ...buttons);
  if (!policy) panel.append(link);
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
    question.textContent = failed ? "Could not save. Check browser storage settings." : prompt;
    buttons[0].textContent = allow;
    buttons[0].disabled = protectedMode;
    if (protectedMode) question.textContent = "Global Privacy Control · " + deny;
    buttons[1].textContent = deny;
    link.textContent = label;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(choice === ["allow","deny"][i])));
    if (lobby) {
      const footer = document.querySelector(".site-footer");
      if (footer && ["allow","deny"].includes(choice)) footer.before(panel);
      else lobby.after(panel);
    }
  }
  render();
  window.dispatchEvent(new Event("wp-privacy-ready"));
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  window.addEventListener("storage", e => { if (!e.key || e.key === key) render(); });
  window.addEventListener("pageshow", render);
})();
