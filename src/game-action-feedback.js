// Opt-in presentation helpers. The caller owns simulation, labels and input.
(() => {
  "use strict";
  const symbols = new Set(["attack", "defense", "potion", "chain"]);
  function changes(before, after, fields) {
    const result = [];
    for (const key of fields) {
      if (!Number.isFinite(before[key]) || !Number.isFinite(after[key])) continue;
      const delta = after[key] - before[key];
      if (Number.isFinite(delta) && delta !== 0) result.push([key, delta]);
    }
    return result;
  }

  // An overlay never changes the meter's committed value or accessible name.
  function forecast(meter, current, next, max) {
    const valid = [current, next, max].every(Number.isFinite) && max > 0;
    const clamp = value => valid ? Math.min(max, Math.max(0, value)) : 0;
    const from = clamp(current), to = clamp(next);
    meter.classList.toggle("wp-forecast", from !== to);
    meter.classList.toggle("wp-forecast-gain", to > from);
    if (from === to) {
      meter.style.removeProperty("--wp-forecast-start");
      meter.style.removeProperty("--wp-forecast-size");
      return;
    }
    meter.style.setProperty("--wp-forecast-start", Math.min(from, to) / max * 100 + "%");
    meter.style.setProperty("--wp-forecast-size", Math.abs(to - from) / max * 100 + "%");
  }

  function clearSignals(root) {
    root.querySelectorAll(".wp-source-signal").forEach(node => node.remove());
  }

  function signal(source, kind, {linked = false, delay = 0} = {}) {
    if (!symbols.has(kind)) throw new RangeError("Unknown feedback icon");
    // Replace a repeated event, but allow a simultaneous heal and block.
    source.querySelectorAll(':scope > .wp-source-signal[data-effect="' + kind + '"]').forEach(node => node.remove());
    const node = source.ownerDocument.createElement("i");
    node.className = "wp-source-signal";
    node.dataset.effect = kind;
    if (linked) node.dataset.linked = "";
    node.setAttribute("aria-hidden", "true");
    node.style.animationDelay = Math.min(200, Math.max(0, Number(delay) || 0)) + "ms";
    const finish = event => {
      if (event.target === node) node.remove();
    };
    node.addEventListener("animationend", finish);
    node.addEventListener("animationcancel", finish);
    source.append(node);
    // Respect the original stagger and clearSignals cancellation.
    node.addEventListener('animationstart',event=>{
      if(event.target===node && node.isConnected && !node.closest('[data-wp-feedback-paused]'))
        window.WeightPlayFX?.emit(source,linked?'chain':({attack:'slash',defense:'shield',potion:'heal',chain:'chain'})[kind]);
    },{once:true});
    return node;
  }

  window.WeightPlayActionFeedback = Object.freeze({changes, forecast, signal, clearSignals});
})();
