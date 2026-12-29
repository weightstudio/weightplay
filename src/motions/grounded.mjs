// Normalized movement, independent of the game clock. Radians and tile units.
// Reuse the result between frames. No transform survives rest or reduced motion.
export function sampleEffort(out, phase, kind, reduced = false) {
  const t = reduced || phase <= 0 || phase >= 1 ? 0 : phase;
  const pull = kind === 'pull';
  const working = pull || kind === 'push';
  const drive = Math.sin(Math.PI * t);
  const load = working ? Math.sin(Math.PI * Math.min(1, t * 1.28)) : 0;
  const settle = working ? Math.sin(Math.PI * Math.max(0, (t - .72) / .28)) : 0;
  out.brace = load;
  out.lean = (pull ? -.23 : .21) * (load - .16 * settle);
  out.squash = 1 - .085 * load + .024 * settle;
  out.lift = Math.abs(Math.sin(t * Math.PI * 2)) * (working ? .012 : .025);
  out.rock = working ? .052 * load - .018 * settle : .025 * drive;
  return out;
}
