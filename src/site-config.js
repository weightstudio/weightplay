// BEGIN generated from src/lobby-data.js?wp-media=f76c9dce60d25340 audiences.tabletopGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=aa6dbc56680cdd83
if (!window.__weightPlayTabletopGameIds) window.__weightPlayTabletopGameIds = new Set(["klondike-solitaire","spider-solitaire","freecell-solitaire","pyramid-solitaire","tripeaks-solitaire","golf-solitaire","yukon-solitaire","hearts","spades","gin-rummy","crazy-eights","cribbage","go-fish","war","speed","old-maid","casino","checkers","tic-tac-toe","peg-solitaire","reversi","four-in-a-row","chess","mahjong-solitaire","hearthloop","perchweave","harbor-stacks"]);
// END generated tabletop classification
// BEGIN generated from src/lobby-data.js?wp-media=f76c9dce60d25340 audiences.castleBlockRewardExcludedGameIds; run scripts/sync-tabletop-classification.mjs?wp-media=aa6dbc56680cdd83
if (!window.__weightPlayCastleBlockRewardExcludedGameIds) window.__weightPlayCastleBlockRewardExcludedGameIds = new Set(["animal-crownfall"]);
// END generated Castle Block reward exclusions

window.WONDER_SITE = {
  version: "v0.48.62",
  localization: {
    defaultLocale: "en",
    fallbackLocale: "en",
    localeSegments: {},
    phaseOneLocales: ["en", "zh-Hant", "zh-Hans", "ja", "ko", "es", "pt-BR", "fr", "de", "it", "ru", "hi", "ar"],
    plannedLocales: [],
    useLocaleRoutes: true,
  },
  isTabletopGameId(gameId) { return window.__weightPlayTabletopGameIds?.has(String(gameId || "").trim()) === true; },
  gameIdFromPath(pathname = location.pathname) {
    const match = String(pathname).match(/(?:^|\/)games\/([^/]+)/i);
    return match?.[1] || "";
  },
  analytics: {
    gaMeasurementId: "G-PP4XJGHCD3",
    debug: false,
  },
};

// Every lobby and game that loads the shared site configuration also owns the
// same anti-selection and anti-double-tap boundary. Individual pages may still
// include edge-guard.js?wp-media=e0d626d81f6288a4 explicitly; the guard is idempotent.
if (typeof document !== "undefined" && !window.__weightPlayEdgeGuardRequested) {
  window.__weightPlayEdgeGuardRequested = true;
  const currentScript = document.currentScript;
  const guard = document.createElement("script");
  guard.src = new URL("edge-guard.js?wp-media=e0d626d81f6288a4", currentScript?.src || document.baseURI).href;
  guard.dataset.wpSharedEdgeGuard = "true";
  document.head.append(guard);
}

// Interface 7 is a route-wide contract.  The game bootstrap is deliberately
// loaded from the shared site config so canonical and localized pages cannot
// drift merely because one generated shell omitted a legacy link/script.
if (typeof document !== "undefined" && /(?:^|\/)games\/[^/]+(?:\/|$)/i.test(location.pathname)
  && !window.__weightPlaySharedInterfaceRequested) {
  window.__weightPlaySharedInterfaceRequested = true;
  const currentScript = document.currentScript;
  const bootstrap = document.createElement("script");
  bootstrap.src = new URL("shared-interface-bootstrap.js?v=20261022-registered-poster-fallback1&wp-media=e2c1078f1cdd0809", currentScript?.src || document.baseURI).href;
  bootstrap.dataset.wpSharedInterface = "7";
  document.head.append(bootstrap);
}

// Game entries share the same collector, including routes without a legacy
// analytics script tag. Wait for parsing so existing ordered tags retain ownership.
if (typeof document !== "undefined" && /(?:^|\/)games\/[^/]+(?:\/|$)/i.test(location.pathname)) {
  const ensureGameAnalytics = () => {
    if (!/^https?:$/.test(location.protocol)) return;
    // Existing collectors still need the shared controls on a direct game visit.
    const kids = /(?:^|\/)kids(?:\/|$)/i.test(location.pathname)
      || document.body?.dataset?.audience === "kids"
      || document.querySelector('meta[name="weightplay-audience"]')?.content === "kids";
    if (!kids && !window.__wpChoiceRequested && !document.querySelector('script[src*="/privacy-choice.js?wp-media=aa6dbc56680cdd83"]')) {
      window.__wpChoiceRequested = true;
      const controls = document.createElement("script");
      controls.src = new URL("/src/privacy-choice.js?v=20261218-shared&wp-media=d85e12542cb1fc69", location.origin).href;
      document.head.append(controls);
    }
    if (window.WonderAnalytics || window.__weightPlayAnalyticsRequested
      || document.querySelector('script[data-wp-analytics-loader]')) return;
    window.__weightPlayAnalyticsRequested = true;
    const script = document.createElement("script");
    script.src = new URL("/src/analytics.js?wp-media=39a785c1ab6ca2e1", location.origin).href;
    script.async = true;
    script.dataset.wpAnalyticsLoader = "true";
    document.head.append(script);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensureGameAnalytics, { once: true });
  else ensureGameAnalytics();
}
