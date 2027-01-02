(function () {
  const RESERVE_HEIGHT = window.WeightPlayLayout?.reserveHeight ?? 0;
  const GUTTER = 0;
  const DESKTOP_CANVAS_MAX_WIDTH = 920;
  const games = {
    // Breakout's logical Battle surface is nested inside #battleScreen. Bind
    // the inner canvas directly so the shared fitter reads its wide envelope.
    "breakout": [".battle-canvas", 390, 788, 760, 334],
    // Canopy's shared-frame Battle uses the complete responsive envelope;
    // preserve authored touch controls instead of retaining its old native
    // top offset and portrait compression in short landscape.
    "animal-canopy-compass": ["#battleScreen", 390, 788, 844, 334],
    // Nest Weigh-In's comparison and answer lanes need the complete wide
    // short-landscape envelope so Battle controls retain their physical
    // touch target size instead of inheriting the portrait scaler.
    "animal-nest-weigh": [".battle-canvas", 390, 788, 760, 334],
    // Kite Keeper's two-column Battle keeps the authored wind controls and
    // Result actions at their physical touch sizes in compact landscape.
    "animal-kite-keeper": ["#battleScreen", 390, 788, 760, 334],
    // The five new General prototypes own native Battle shells. In compact
    // landscape, use their wide logical envelope instead of shrinking the
    // portrait shell until touch controls become non-interactive.
    "animal-trap-trail": ["#battle-screen", 390, 788, 760, 334],
    "animal-canopy-cut": ["#battle-screen", 390, 788, 760, 334],
    "animal-bounce-brawl": ["#battle-screen", 390, 788, 760, 334],
    "animal-frost-maze": ["#battle-screen", 390, 788, 760, 334],
    "animal-flip-foundry": ["#battle-screen", 390, 788, 760, 334],
    // Chameleon Blend's six color/pattern choices need the full compact-
    // landscape envelope so the controls retain their touch target size.
    "animal-chameleon-blend": ["#battle-screen", 390, 788, 760, 334],
    "animal-habitat-builder": ["#battle-screen", 390, 788, 760, 334],
    // Tide Tally's responsive answer grid needs the full wide short-landscape
    // envelope so its 44px Battle controls are not shrunk into a letterbox.
    "animal-tide-tally": [".battle-canvas", 390, 788, 760, 334],
    // Tideglass uses a native level slider. The wide short-landscape envelope
    // keeps its authored control at the physical touch-target floor.
    "animal-tideglass": ["#battleView", 390, 788, 760, 334],
    // Dewline's three valve controls and paired Battle actions need the wide
    // short-landscape envelope so the authored 44px targets remain physical
    // touch controls instead of inheriting the portrait scaler.
    "animal-dewline": ["#battleScreen", 390, 788, 760, 334],
    // Gust Garden's grid, direction pad, and paired actions need the wide
    // short-landscape envelope so the authored controls remain operable.
    "animal-gust-garden": [".battle-canvas", 390, 788, 760, 334],
    // Hoop League's aim and shot controls share this native Market Five
    // shell. Keep its short-landscape Battle in the wide envelope so the
    // scaler does not reduce 48px controls to roughly 20px at 844x390.
    "animal-hoop-league": ["#battle-screen", 390, 788, 760, 334],
    // Cloudhook owns a native 960x540 playfield; in compact landscape it
    // uses the same wide envelope so its tether controls remain operable.
    "animal-cloudhook-courier": ["#battleScreen", 390, 788, 760, 334],
    "flying-tram": [".battle-canvas", 390, 788, 760, 334],
    // Habitat Blueprint's compact-landscape Battle keeps its Reset/Swap
    // actions at the shared 44px touch-target floor inside the wide envelope.
    "animal-habitat-blueprint": [".battle-canvas", 390, 788, 760, 334],
    // Folded Field publishes the logical Battle attribute on its permanent
    // outer screen. Keep that owner on the wide envelope so flap feedback
    // cannot reapply the portrait scale to the inner board.
    "animal-folded-field": ["[data-wp-battle-canvas-root]", 390, 788, 760, 334],
    // Twin Switchyard keeps its game-local physical fallback controls, while
    // the native 960x540 playfield also needs the complete wide envelope.
    "animal-twin-switchyard": ["#battleScreen", 390, 788, 760, 334],
    // Trail Logic has a responsive marker/choice column. Keep its compact
    // landscape play surface in the wide logical envelope so the choice
    // controls and persistent return utilities do not drift when feedback
    // rerenders the record.
    "animal-footprint-folio": ["#battleScreen", 390, 788, 760, 334],
    // Meadow Difference is a direct Main -> Battle product. Its 3x3 compare
    // panels need the wide short-landscape envelope so the tile grid and
    // persistent Home/Sound controls stay inside the owning Canvas.
    "animal-meadow-difference": ["#battleView", 390, 788, 760, 334],
    "arrow-escape": [".battle-canvas", 390, 788, 760, 334],
    "block-blast": [".battle-canvas", 390, 788, 760, 334],
    // Castle Cascade's 9×9 board needs the wide logical envelope in short
    // landscape so shared scaling does not shrink its touch targets.
    "castle-cascade": ["#battle", 390, 788, 760, 334],
    "hexa-sort": [".battle-canvas", 390, 788, 760, 334],
    "animal-block-grove": [".block-grove-battle-canvas", 390, 844],
    "animal-color-springs": [".battle-canvas", 390, 788, 760, 334],
    // Rescue Trail's 5×5 board and actions stay at shared touch size in the
    // common wide envelope when Stage/Battle runs in landscape or desktop.
    "animal-rescue": ["#battleScreen", 390, 788, 760, 334],
    "animal-tangram": [".battle", 390, 788, 760, 334],
    "animal-bamboo-pipes": ["#battle", 390, 788, 760, 334],
    "animal-abyss-diver": [".battle-canvas", 390, 788, 760, 334],
    // Balance Grove's permanent shared Battle scene owns the logical Canvas;
    // its former inner .battle-canvas wrapper no longer exists after I9.
    // Keep the two-column subset tray in the wide short-landscape envelope.
    "animal-balance-grove": ["#battleScreen", 390, 788, 760, 334],
    // Layer Grove's stacked-layer actions must stay reachable in the 1280x720
    // desktop envelope as well as compact landscape.
    "animal-layer-grove": [".battle-canvas", 390, 788, 760, 334],
    "animal-auto-squad": ["#gamePanel", 382, 780],
    "animal-bubble-safari": ["#battleScreen", 390, 788],
    "animal-2048": [".battle-canvas", 390, 788, 760, 334],
    "animal-sanctuary-loop": [".battle-canvas", 390, 788, 760, 334],
    // Sunbeam Garden's authored 6x6 board needs the complete wide envelope
    // in short landscape so mirror buttons retain a confident touch size.
    "animal-sunbeam-garden": ["#battle", 390, 788, 760, 334],
    // Interface 7 owns the outer Battle scene; scale that scene so the shared
    // header and play-content track stay inside the same responsive Canvas.
    "animal-prism-battalion": ["#battle", 390, 788, 760, 334],
    "animal-prism-breakers": [".battle-canvas", 390, 788, 760, 334],
    "animal-mosaic-clues": [".battle-canvas", 390, 788, 760, 334],
    "animal-prism-garden": ["#battle", 390, 788, 760, 334],
    "animal-penalty-cup": [".battle-canvas", 390, 788, 760, 334],
    "animal-skybridge-rivals": [".battle-canvas", 390, 788, 760, 334],
    "animal-skyspire-drop": [".battle-canvas", 390, 788, 760, 334],
    "animal-spectrum-pulse": [".battle-canvas", 390, 788, 760, 334],
    // Moonlight Workshop uses the shared wide short-landscape envelope so its
    // declared 44px direction controls keep their physical touch size.
    "animal-moonlight-workshop": ["#battle-screen", 390, 788, 760, 334],
    "animal-rift-salvage": [".battle-canvas", 390, 788, 760, 334],
    "cat-color-sudoku": ["#battle", 390, 788, 760, 334],
    "animal-cafe-rush": ["#playPanel", 382, 780, 760, 360],
    "animal-crystal-survivor": ["#gamePanel", 382, 780, 760, 334],
    "animal-triple-match": [".battle-canvas", 390, 788, 760, 334],
    "animal-gearpack-expedition": [".battle-canvas", 390, 788, 760, 334],
    "animal-carnival-claw": [".battle-canvas", 390, 788, 760, 334],
    "animal-guard-yard": ["#playPanel", 390, 450],
    "animal-cratebound": [".battle-canvas", 390, 788, 760, 334],
    "animal-habitat-mahjong": [".battle-canvas", 390, 788],
    "animal-dice-bastion": [".battle-canvas", 390, 788, 760, 334],
    "animal-rune-reels": [".battle-canvas", 390, 788, 760, 334],
    "animal-honey-shield": [".battle-canvas", 390, 788, 760, 334],
    "animal-hero-trials": ["#battleView", 390, 788, 760, 334],
    "animal-hidden-safari": ["#playPanel", 382, 780, 760, 350],
    "animal-moonlight-heist": [".battle-canvas", 390, 788],
    // Interface 9 moves One Line's logical Canvas to the permanent Battle
    // scene so the shared header, playfield, and Result overlay share one
    // transform and clipping boundary.
    "animal-one-line": ["#battleScreen", 390, 788, 760, 334],
    "animal-orb-fortress": ["#gamePanel", 382, 780],
    "animal-parking-patrol": [".battle-canvas", 390, 844],
    "animal-quiz": [".animal-game", 390, 788],
    "animal-reef-fisher": [".battle-shell", 382, 780, 760, 334],
    "animal-relic-hunters": ["#gamePanel", 382, 780],
    "animal-rope-rescue": ["#gamePanel", 382, 780],
    "animal-rootvault-pins": [".battle-canvas", 390, 788, 760, 334],
    "animal-sketchwheel-rally": [".battle-canvas", 390, 788, 760, 334],
    "animal-rune-tactics": ["#runeBattleScene", 390, 788, 760, 334],
    "animal-skyport-dispatch": [".battle-canvas", 390, 788, 760, 334],
    "animal-screw-workshop": [".battle-canvas", 390, 844, 760, 360],
    "animal-starlight-trails": [".trail-battle-canvas", 390, 788, 760, 334],
    "animal-word-trails": [".battle-canvas", 382, 780],
    "animal-zoo-idle": ["#gamePanel", 382, 780, 760, 350],
    "beast-deck": ["#gamePanel", 382, 780],
    "beast-tactician": ["#gamePanel", 382, 780],
    "bubble-bakery": ["#playPanel", 382, 780, 760, 360],
    "campus-dash": [".dash-game", 382, 780, 844, 390],
    "color-lunchbox": ["#battlePanel", 382, 780, 760, 350],
    "fruit-merge": [".fixed-game-shell", 382, 780, 760, 350],
    "garden-tiles": ["#boardPanel", 390, 788, 760, 350],
    "shadow-wolf": [".game-layout", 390, 788],
    // Space Rocks has a native 960x540 playfield. Its inner frame-owned
    // envelope is the responsive root; target it directly to avoid scaling
    // both the outer section and the inner canvas in compact landscape.
    "space-rocks": ["#battleScreen .sc-envelope", 390, 788, 760, 334],
    // Signal Veil owns a no-Stage Battle shell while the body also exposes
    // data-screen="battle". Select the actual shell explicitly so the shared
    // scaler cannot claim the body and leave the mobile playfield narrow.
    "signal-veil": ["#battleShell", 390, 788, 760, 334],
    "shape-train": ["#playPanel", 362, 710],
    "snack-blocks": [".snack-game", 382, 780, 760, 350],
    "star-memory": [".memory-game", 382, 780],
    "tiny-weather-rescue": [".weather-game", 366, 764],
    "wonder-crash": ["#wonderBattleScene", 390, 788, 760, 360],
    "klondike-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "spider-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "freecell-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "pyramid-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "tripeaks-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "golf-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "yukon-solitaire": [".battle-canvas", 390, 788, 760, 334],
    "zhao-yun-a-dou": ["#battle", 390, 788, 760, 760],
    "zoo-helper-day": [".zoo-game", 374, 776, 760, 350],
    // Card-game owner previews use an inner .battle-canvas inside #battleScreen.
    // Bind the scaler to that permanent play surface so the scene wrapper is
    // never scaled a second time. The short-landscape envelope keeps the
    // table readable while still covering the complete safe width.
    "gin-rummy": [".battle-canvas", 390, 788, 760, 334],
    "casino": [".battle-canvas", 390, 788, 760, 334],
    "crazy-eights": [".battle-canvas", 390, 788, 760, 334],
    "hearts": [".battle-canvas", 390, 788, 760, 334],
    "spades": [".battle-canvas", 390, 788, 760, 334],
    "cribbage": [".battle-canvas", 390, 788, 760, 334],
    "go-fish": [".battle-canvas", 390, 788, 760, 334],
    "war": [".battle-canvas", 390, 788, 760, 334],
    "speed": [".battle-canvas", 390, 788, 760, 334],
    "old-maid": [".battle-canvas", 390, 788, 760, 334],
    // Code Breaker's compact landscape board needs a slightly taller wide
    // envelope so its 44px utility controls retain a usable physical target
    // at 844x390 instead of inheriting the compressed default floor.
    "code-breaker": ["#logicBattle", 390, 788, 760, 350],
    // Sliding 15 uses the same short-landscape control column. Keep its
    // 4×4 board and the three utility actions in a wide envelope instead of
    // scaling the portrait Canvas below the physical 44px touch-target floor.
    "sliding-15": ["#logicBattle", 390, 788, 760, 350],
    // Tic-Tac-Toe owns a responsive two-column Battle composition in compact
    // landscape. Give its permanent Battle shell the wide envelope so the
    // portrait fallback cannot shrink its controls and 3x3 board below touch
    // size at 844x390.
    "tic-tac-toe": ["#battleScreen", 390, 788, 760, 334],
  };
  const gameId = location.pathname.match(/\/games\/([^/]+)/)?.[1] || "";
  const cssViewportCardGames = new Set([
    "gin-rummy", "casino", "crazy-eights", "hearts", "spades",
    "cribbage", "go-fish", "war", "speed", "old-maid",
  ]);
  const useCssViewportCardEnvelope = cssViewportCardGames.has(gameId);
  const defaultConfig = [
    "[data-wp-battle-canvas-root],[data-wp-logical-battle-canvas],#battleScreen,#battleView,#battlePage,#battle,[data-screen='battle'],.battle-screen,.battle-shell,.battle-page",
    390,
    788,
  ];
  const config = games[gameId] || defaultConfig;
  // Habitat Builder keeps its authored control column in the wide envelope
  // on 1280x720 as well as short landscape. The 56px General reserve makes
  // that viewport's safe-area ratio just under the shared 1.5 threshold;
  // lower it only for this game so its physical controls stay >=44px.
  const landscapeRatioThresholdByGame = {
    // Breakout uses the wide envelope at short landscape and 1280x720; the
    // 920px desktop width cap keeps the latter below the shared 1.5 threshold.
    // This preserves the physical 44px action-target height.
    "breakout": 1.25,
    "animal-nest-weigh": 1.25,
    // Kite Keeper also uses the wide envelope at 1280x720, where the capped
    // safe-area ratio falls below the shared 1.5 threshold.
    "animal-kite-keeper": 1.25,
    "animal-habitat-builder": 1.25,
    "animal-folded-field": 1.25,
    // Rescue Trail keeps its square board legible on wide desktop screens
    // after the common Canvas applies the project-wide 920px width cap.
    "animal-rescue": 0.82,
    "animal-gust-garden": 1.25,
    "animal-tideglass": 1.25,
    "animal-layer-grove": 1.25,
  };
  const landscapeRatioThreshold = landscapeRatioThresholdByGame[gameId] || 1.5;
  const reserveSelector = ".battle-ad-reserve,.battle-ad,.ad-reserve,.result-ad-reserve,#battleAdReserve,#battleAd";
  const nestedPhysicalReserveGames = new Set([
    "gin-rummy", "casino", "crazy-eights", "hearts", "spades", "cribbage",
    "go-fish", "war", "speed", "old-maid", "animal-orbit-orchard",
  ]);
  const metrics = window.__weightPlayLayoutMetrics ||= {};
  metrics.battleQueued ||= 0;
  metrics.battleApplied ||= 0;

  const visible = (node) => {
    if (!node || node.hidden || node.classList.contains("hidden")) return false;
    const style = getComputedStyle(node);
    const rect = node.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0.02 && rect.width > 4 && rect.height > 4;
  };
  const findRoot = () => {
    const candidates = [...document.querySelectorAll(config[0])].filter(visible);
    // Scene state is published on <body> for shell synchronization, but the
    // body is never the playable Battle Canvas. Prefer the actual descendant
    // screen so the shared scaler cannot shrink a game into a narrow column.
    return candidates.find((node) => node.matches("[data-wp-battle-canvas-root]"))
      || candidates.find((node) => node !== document.body && node !== document.documentElement)
      || candidates[0]
      || null;
  };
  const findBack = (root) => root?.querySelector('[data-wp-return="battle"],#battleBack,#battleBackBtn,#backToStagesBtn,#backToMenuBtn')
    || (gameId === "animal-reef-fisher"
      ? document.querySelector('[data-wp-return="battle"],#battleBack,#battleBackBtn,#backToStagesBtn,#backToMenuBtn')
      : null);
  const findBattleOverlay = (root) => root && [...root.querySelectorAll('[role="dialog"],.result-panel,.result-overlay,.result-canvas,#resultPanel,#resultScreen,#resultModal,#result')].find(visible);
  const findReserve = (root) => {
    const nearby = root?.parentElement?.querySelector(reserveSelector);
    // Card-game previews keep one physical reserve beside the permanent
    // play surface. After Main -> Battle -> Main, its natural height is zero
    // until this scaler reapplies the 56px slot, so visibility cannot be the
    // lookup gate for these five owner-preview shells.
    if (nearby && (gameId === "gin-rummy" || gameId === "casino" || gameId === "crazy-eights" || gameId === "hearts" || gameId === "spades" || gameId === "cribbage" || gameId === "go-fish" || gameId === "war" || gameId === "speed" || gameId === "old-maid" || visible(nearby))) return nearby;
    return [...document.querySelectorAll(reserveSelector)]
      .find((node) => visible(node) && !node.closest("[data-wp-logical-battle-canvas]")) || null;
  };

  const savedStyles = new WeakMap();
  const savedCanvasModes = new WeakMap();
  const reserveOrigins = new WeakMap();
  let activeRoot = null;
  let activeReserve = null;
  let appliedViewportWidth = 0;
  let appliedViewportHeight = 0;
  let appliedStateSignature = "";
  let appliedRootStyleSignature = "";
  const rootStyleSignature = (node) => node ? ["position", "top", "left", "width", "height", "transform"]
    .map((property) => `${property}:${node.style.getPropertyValue(property)}!${node.style.getPropertyPriority(property)}`)
    .join("|") : "";
  const rememberAndSet = (node, declarations, priority = "important") => {
    if (!node) return;
    if (!savedStyles.has(node)) {
      const saved = {};
      Object.keys(declarations).forEach((property) => {
        saved[property] = [node.style.getPropertyValue(property), node.style.getPropertyPriority(property)];
      });
      savedStyles.set(node, saved);
    }
    Object.entries(declarations).forEach(([property, value]) => node.style.setProperty(property, value, priority));
  };
  const restore = (node) => {
    const saved = savedStyles.get(node);
    if (!node || !saved) return;
    Object.entries(saved).forEach(([property, [value, priority]]) => {
      if (value) node.style.setProperty(property, value, priority);
      else node.style.removeProperty(property);
    });
    savedStyles.delete(node);
  };
  const clearMainRootGeometry = (node) => {
    const isKnownMainRoot = gameId === "animal-quiz" || gameId === "animal-rescue";
    const isReturnedStandardMain = document.body.classList.contains("wp-shell-main-active")
      && node?.classList.contains("wp-standard-main-flow-owner");
    if (!node || (!isKnownMainRoot && !isReturnedStandardMain)) return;
    [
      "position", "inset", "left", "right", "top", "bottom",
      "width", "min-width", "max-width", "height", "min-height",
      "max-height", "margin", "overflow", "transform", "transform-origin",
    ].forEach((property) => node.style.removeProperty(property));
  };
  const restoreRoot = (node) => {
    restore(node);
    clearMainRootGeometry(node);
    if (node && savedCanvasModes.has(node)) {
      const priorMode = savedCanvasModes.get(node);
      if (priorMode === null) node.removeAttribute("data-wp-logical-battle-canvas");
      else node.setAttribute("data-wp-logical-battle-canvas", priorMode);
      savedCanvasModes.delete(node);
    }
  };
  const restoreReserve = (node) => {
    restore(node);
    const origin = reserveOrigins.get(node);
    if (origin?.parent?.isConnected && node.parentElement !== origin.parent) {
      origin.parent.insertBefore(node, origin.nextSibling?.isConnected ? origin.nextSibling : null);
    }
    reserveOrigins.delete(node);
    node?.removeAttribute("data-wp-battle-physical-reserve");
  };
  const clearCanvasVariables = () => {
    const style = document.documentElement.style;
    [
      "--wp-battle-viewport-height",
      "--wp-battle-logical-width",
      "--wp-battle-logical-height",
      "--wp-battle-canvas-scale",
      "--wp-battle-canvas-inverse-scale",
      "--wp-frame-control-size-physical",
      "--wp-battle-header-inset-physical",
      "--wp-battle-canvas-rendered-width",
      "--wp-battle-canvas-rendered-height",
      "--wp-battle-canvas-top",
    ].forEach((property) => style.removeProperty(property));
  };

  function update() {
    const root = findRoot();
    const back = findBack(root);
    const active = Boolean(root && (visible(back) || findBattleOverlay(root)));
    document.body.classList.toggle("wp-logical-battle-active", active);
    if (!active) {
      restoreRoot(activeRoot);
      clearMainRootGeometry(root);
      restoreReserve(activeReserve);
      clearCanvasVariables();
      activeRoot = null;
      activeReserve = null;
      appliedStateSignature = "";
      appliedRootStyleSignature = "";
      return;
    }

    const viewport = window.visualViewport;
    // The CSS layout viewport is the settled coordinate system used by the
    // Battle media queries. Prefer it over innerWidth/visualViewport: during
    // an embedded orientation transition either of those secondary surfaces
    // can briefly retain the previous wide value, and taking the maximum
    // would preserve a stale logical Canvas after the viewport is compact.
    const layoutWidth = Number(document.documentElement.clientWidth) || 0;
    const layoutHeight = Number(document.documentElement.clientHeight) || 0;
    const width = Math.max(1, layoutWidth || Number(viewport?.width) || Number(innerWidth) || 0);
    const height = Math.max(1, layoutHeight || Number(viewport?.height) || Number(innerHeight) || 0);
    // Fit these Interface 11 logical canvases inside the physical safe area
    // before scaling. Their frame content inherits the resulting dimensions.
    // Read CSS env values in physical pixels, outside the transformed root.
    let safe = { top: 0, right: 0, bottom: 0, left: 0 };
    if (["tic-tac-toe", "tower-of-hanoi", "lights-out", "stamp-overprint", "tideweave"].includes(gameId)) {
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
      document.documentElement.append(probe);
      try {
        const css = getComputedStyle(probe);
        safe = { top: parseFloat(css.paddingTop) || 0, right: parseFloat(css.paddingRight) || 0,
          bottom: parseFloat(css.paddingBottom) || 0, left: parseFloat(css.paddingLeft) || 0 };
      } finally { probe.remove(); }
    }
    const reserve = RESERVE_HEIGHT ? findReserve(root) : null;
    if (nestedPhysicalReserveGames.has(gameId)
      && reserve?.parentElement === root
      && root.parentElement) {
      // The card-game preview markup historically nested the physical reserve
      // inside the transformed play surface. Keep the permanent reserve as a
      // sibling so its 56px boundary is never scaled with the Canvas.
      reserveOrigins.set(reserve, { parent: root, nextSibling: reserve.nextSibling });
      root.parentElement.append(reserve);
    }
    const stateSignature = [
      document.body.className,
      Object.values(safe).join(","),
      root.className,
      root.hidden ? "hidden" : "shown",
      reserve?.className || "",
      reserve?.hidden ? "hidden" : "shown",
    ].join("|");
    if (root === activeRoot
      && reserve === activeReserve
      && Math.abs(width - appliedViewportWidth) < 0.5
      && Math.abs(height - appliedViewportHeight) < 0.5
      && stateSignature === appliedStateSignature
      && rootStyleSignature(root) === appliedRootStyleSignature) return;
    const requestedMaximumWidth = Number.parseFloat(root.dataset.wpCanvasMaxWidth || "");
    // Games with a responsive field can explicitly use the entire viewport.
    // Keep the shared desktop cap for every other canvas.
    const maximumWidth = root.hasAttribute("data-wp-canvas-fill-viewport")
      ? width
      : Number.isFinite(requestedMaximumWidth) && requestedMaximumWidth > 0
        ? Math.min(DESKTOP_CANVAS_MAX_WIDTH, requestedMaximumWidth)
        : DESKTOP_CANVAS_MAX_WIDTH;
    const availableWidth = Math.max(1, Math.min(width - safe.left - safe.right - GUTTER * 2, maximumWidth));
    const availableHeight = Math.max(1, height - safe.top - safe.bottom - RESERVE_HEIGHT - GUTTER * 2);
    const configuredPortraitWidth = Number.parseFloat(root.dataset.wpBattleMinWidth || "") || config[1];
    const configuredPortraitHeight = Number.parseFloat(root.dataset.wpBattleMinHeight || "") || config[2];
    const configuredLandscapeWidth = Number.parseFloat(root.dataset.wpBattleLandscapeWidth || "") || config[3];
    const configuredLandscapeHeight = Number.parseFloat(root.dataset.wpBattleLandscapeHeight || "") || config[4];
    const useLandscapeEnvelope = configuredLandscapeWidth && configuredLandscapeHeight
      && availableWidth / availableHeight >= landscapeRatioThreshold;
    const minimumLogicalWidth = useLandscapeEnvelope ? configuredLandscapeWidth : configuredPortraitWidth;
    const minimumLogicalHeight = useLandscapeEnvelope ? configuredLandscapeHeight : configuredPortraitHeight;
    const fittedScale = Math.max(0.01, Math.min(
      availableWidth / minimumLogicalWidth,
      availableHeight / minimumLogicalHeight
    ));
    // Full-width responsive games reflow on desktop instead of magnifying
    // their controls along with the viewport.
    const scale = root.hasAttribute("data-wp-canvas-fill-viewport")
      ? Math.min(1, fittedScale) : fittedScale;
    const logicalWidth = availableWidth / scale;
    const logicalHeight = availableHeight / scale;
    if (!savedCanvasModes.has(root)) savedCanvasModes.set(root, root.getAttribute("data-wp-logical-battle-canvas"));
    root.setAttribute("data-wp-logical-battle-canvas", `${logicalWidth.toFixed(3)}x${logicalHeight.toFixed(3)}`);
    const renderedWidth = availableWidth;
    const renderedHeight = availableHeight;
    const top = safe.top + GUTTER;
    const left = safe.left + GUTTER + Math.max(0, (width - safe.left - safe.right - GUTTER * 2 - availableWidth) / 2);
    const style = document.documentElement.style;
    style.setProperty("--wp-battle-viewport-height", `${height}px`);
    style.setProperty("--wp-battle-logical-width", `${logicalWidth}px`);
    style.setProperty("--wp-battle-logical-height", `${logicalHeight}px`);
    style.setProperty("--wp-battle-canvas-scale", String(scale));
    style.setProperty("--wp-battle-canvas-inverse-scale", String(1 / scale));
    style.setProperty("--wp-frame-control-size-physical", `${48 / scale}px`);
    style.setProperty("--wp-battle-header-inset-physical", `${8 / scale}px`);
    style.setProperty("--wp-battle-canvas-rendered-width", `${renderedWidth}px`);
    style.setProperty("--wp-battle-canvas-rendered-height", `${renderedHeight}px`);
    style.setProperty("--wp-battle-canvas-top", `${top}px`);
    if (activeRoot && activeRoot !== root) restoreRoot(activeRoot);
    activeRoot = root;
    appliedViewportWidth = width;
    appliedViewportHeight = height;
    appliedStateSignature = stateSignature;
    metrics.battleApplied += 1;
    rememberAndSet(root, {
      // Scope the physical control track to its logical Canvas. Relying on an
      // html-level value lets an inner game-frame reset or miss the inherited
      // variable after Main -> Battle; the Canvas owns the transform, so its
      // local inverse-scaled value is the stable source for every game.
      // Explicit shared Frame consumers own their physical control track.
      // The Canvas owns scaling; legacy canvases retain their fallback below.
      ...(root.dataset.wpFrameLogicalActions === "battle" ? {} : {
        "--wp-frame-control-size-physical": `${Math.max(48, 48 / scale)}px`,
      }),
      position: "fixed",
      inset: "auto",
      top: `${top}px`,
      left: `${left}px`,
      width: `${logicalWidth}px`,
      "min-width": `${logicalWidth}px`,
      "max-width": `${logicalWidth}px`,
      height: `${logicalHeight}px`,
      "min-height": `${logicalHeight}px`,
      "max-height": `${logicalHeight}px`,
      margin: "0",
      transform: `scale(${scale})`,
      "transform-origin": "top left",
      overflow: "hidden",
    }, useCssViewportCardEnvelope ? "" : "important");
    appliedRootStyleSignature = rootStyleSignature(root);
    if (activeReserve && activeReserve !== reserve) restoreReserve(activeReserve);
    activeReserve = reserve;
    if (reserve) {
      reserve.setAttribute("data-wp-battle-physical-reserve", "");
      const reserveTop = top + availableHeight;
      const reserveLeft = left;
      const reserveWidth = renderedWidth;
      rememberAndSet(reserve, {
        position: "fixed",
        inset: `${reserveTop}px auto auto ${reserveLeft}px`,
        display: "block",
        width: `${reserveWidth}px`,
        "min-width": "0",
        "max-width": `${DESKTOP_CANVAS_MAX_WIDTH}px`,
        height: `${RESERVE_HEIGHT}px`,
        "min-height": `${RESERVE_HEIGHT}px`,
        "max-height": `${RESERVE_HEIGHT}px`,
        margin: "0",
        transform: "none",
        "pointer-events": "none",
      }, useCssViewportCardEnvelope ? "" : "important");
    }
  }

  let queued = false;
  const queueUpdate = () => {
    if (queued) return;
    queued = true;
    metrics.battleQueued += 1;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  const queueSettledUpdate = () => {
    // Resize consumers can inspect control hit targets in the same task that
    // delivers the viewport change. Apply the settled layout viewport
    // synchronously before the bounded rAF recheck so a wide-to-portrait
    // transition cannot expose the previous logical Canvas coordinates for
    // one interaction.
    update();
    queueUpdate();
    // A few embedded surfaces publish the new CSS viewport one frame after
    // their resize/orientation event. Recheck once after that settled frame;
    // the idempotent update keeps this bounded and avoids a polling loop.
    requestAnimationFrame(queueUpdate);
  };
  // Scene owners that complete their own transaction need a deterministic
  // geometry checkpoint before the next synchronous interaction can inspect
  // the Battle return. Keep the observer/rAF queue for ordinary mutations,
  // while exposing the same idempotent update for an owner-level checkpoint.
  window.WeightPlayBattleCanvas ||= {};
  window.WeightPlayBattleCanvas.sync = update;
  const overlaySelector = '[role="dialog"],.result-panel,.result-overlay,.result-canvas,#resultPanel,#resultScreen,#resultModal,#result';
  const geometrySelector = `${config[0]},[data-wp-return="battle"],${reserveSelector},${overlaySelector}`;
  const containsGeometryNode = (node) => node instanceof Element
    && (node.matches(geometrySelector) || Boolean(node.querySelector(geometrySelector)));
  const mutationAffectsGeometry = (record) => {
    if (record.type === "childList") {
      return [...record.addedNodes, ...record.removedNodes].some(containsGeometryNode);
    }
    const target = record.target;
    if (!(target instanceof Element)) return false;
    if (target === document.body || target.matches(geometrySelector)) return true;
    return [...document.querySelectorAll(config[0])].some((root) => target.contains(root));
  };
  new MutationObserver((records) => {
    if (records.some(mutationAffectsGeometry)) queueUpdate();
  }).observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "hidden", "data-wp-return", "style"],
    childList: true,
  });
  window.addEventListener("resize", queueSettledUpdate, { passive: true });
  window.visualViewport?.addEventListener("resize", queueSettledUpdate, { passive: true });
  // Some embedded/mobile surfaces update the viewport and orientation without
  // delivering a second window resize after a wide-to-portrait transition.
  // Reconcile those settled geometry changes too, so a logical card-game
  // Canvas never keeps the previous desktop coordinate system on return.
  window.addEventListener("orientationchange", queueSettledUpdate, { passive: true });
  window.screen?.orientation?.addEventListener?.("change", queueSettledUpdate, { passive: true });
  window.addEventListener("pageshow", queueSettledUpdate, { passive: true });
  const logicalCanvasResizeObserver = typeof ResizeObserver === "function"
    ? new ResizeObserver(() => {
      // ResizeObserver runs after the layout viewport has committed. Apply
      // immediately here so a coalesced or late resize event cannot leave the
      // previous wide logical envelope in place for the next player click.
      if (gameId === "animal-rune-tactics") queueUpdate();
      else { update(); queueUpdate(); }
    })
    : null;
  logicalCanvasResizeObserver?.observe(document.documentElement);
  document.addEventListener("click", () => window.setTimeout(queueUpdate, 0), true);
  // Scene signals can arrive in the same task that flips hidden/inert state.
  // Defer one frame so the shared scaler measures the settled Battle root;
  // otherwise the first player click can become the first successful scale.
  window.addEventListener("weightplay:battle-sync", queueUpdate);
  window.addEventListener("weightplay:shell-sync", queueUpdate);
  window.addEventListener("weightplay:battle-open", queueUpdate);
  queueUpdate();
})();
