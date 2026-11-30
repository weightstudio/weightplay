export const STEP = 1 / 60;
export const LIMIT = 3.53;
export const START = {x: -2.8, z: 2.65};
export const WAVE_LIMIT = 6.95;
const START_RADIUS = 1.82;

export function readSave(raw) {
  let value;
  try { value = JSON.parse(raw); } catch { value = null; }
  if (value?.schema > 1) return {schema: 1, future: true, stars: {}, unlocked: 1, kit: 'stock', brass: false, lesson: false};
  const stars = Object.fromEntries(Object.entries(value?.stars ?? {}).filter(([stage, score]) =>
    /^(?:[1-9]|[1-5][0-9]|60)$/.test(stage) && Number.isInteger(score) && score >= 1 && score <= 3));
  let unlocked = 1;
  while (unlocked < 60 && stars[unlocked]) unlocked++;
  const kit = value?.kit === 'baffle' && stars[10] || value?.kit === 'bridge' && stars[35] ? value.kit : 'stock';
  return {schema: 1, stars, unlocked, kit, brass: value?.brass === true, lesson: value?.lesson === true};
}

export function newRun(stage, kit = 'stock', lesson = false) {
  return {stage, kit, lesson, t: 0, probe: {...START}, target: {...START}, filter: 'wide',
    read: stage.sources.map(() => []), seen: new Set(), noise: 0, bridge: kit === 'bridge' ? 1 : 0,
    bridgeUntil: 0, status: 'playing', mark: null, events: []};
}

export function go(run, x, z) {
  if (run.status !== 'playing' || !Number.isFinite(x) || !Number.isFinite(z)) return;
  run.target.x = Math.min(LIMIT, Math.max(-LIMIT, x));
  run.target.z = Math.min(LIMIT, Math.max(-LIMIT, z));
}

export function filter(run) {
  if (run.status !== 'playing' || run.lesson || !run.stage.echoes && run.stage.sources.length < 2) return;
  const options = run.stage.sources.length === 2 ? ['wide', 'a', 'b'] : ['wide', 'a'];
  run.filter = options[(options.indexOf(run.filter) + 1) % options.length];
  run.events.push('filter');
}

export function bridge(run) {
  if (!run.bridge || run.lesson || run.status !== 'playing') return;
  run.bridge = 0;
  run.bridgeUntil = run.t + 2.4;
  run.events.push('bridge');
}

export function angleDifference(a, b) {
  return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
}

export function blocked(stage, direction, age) {
  if (stage.mask === 0 || age < .55) return false;
  const angle = stage.maskAngle + (stage.mask === 2 && age > 2.45 ? Math.PI : 0);
  return angleDifference(direction, angle) < .63;
}

export function waves(run) {
  if (run.lesson) return [{...run.stage.sources[0], id: 'lesson', src: 0, age: 0, r: START_RADIUS, echo: false}];
  const out = [];
  for (const [src, source] of run.stage.sources.entries()) {
    const base = run.t - source.delay;
    const keep = (x, z, delay, rate, echo) => {
      const elapsed = base - delay;
      for (let wave = Math.max(0, Math.floor(elapsed / source.period) - 2);
           wave <= Math.floor(elapsed / source.period); wave++) {
        const age = elapsed - wave * source.period;
        const r = .68 + age * rate;
        if (r <= WAVE_LIMIT) {
          out.push({id: [src, wave, echo ? 'E' : 'S'].join('-'), src, x, z, age, r, width: source.width, echo});
        }
      }
    };
    keep(source.x, source.z, 0, source.rate, false);
    if (run.stage.echoes) keep(-source.x * 1.4, source.z + 1.08,
      run.stage.echoDelay + .24 * src, source.rate * (run.stage.echoes === 2 ? 1.29 : .87), true);
  }
  return out;
}

export function progress(run) {
  return run.read.reduce((total, samples) => total + samples.length, 0);
}

export function finishGrade(run) {
  if (run.status !== 'won') return 0;
  if (run.noise === 0 && run.t <= run.stage.time * .76) return 3;
  return run.t <= run.stage.time * .94 ? 2 : 1;
}

export function advance(run, dt) {
  if (run.status !== 'playing') return;
  const dx = run.target.x - run.probe.x, dz = run.target.z - run.probe.z;
  const distance = Math.hypot(dx, dz);
  const step = distance ? Math.min(1, dt * 8.5 / distance) : 0;
  run.probe.x += dx * step;
  run.probe.z += dz * step;
  if (!run.lesson) run.t += dt;
  const extended = run.bridgeUntil > run.t;
  for (const wave of waves(run)) {
    if (wave.echo && run.seen.has(wave.id)) continue;
    if (!extended && run.filter !== 'wide' && run.filter !== (wave.src ? 'b' : 'a')) continue;
    const x = run.probe.x - wave.x, z = run.probe.z - wave.z;
    const heading = Math.atan2(z, x);
    const radius = Math.hypot(x, z);
    const width = run.lesson ? .39 : wave.width * (run.filter === 'wide' ? 1 : .67)
      - (run.kit === 'baffle' ? .06 : 0) + (extended ? .59 : 0);
    if (radius < 1.05 || Math.abs(radius - wave.r) > width) continue;
    if (!wave.echo && blocked(run.stage, heading, wave.age)) continue;
    if (wave.echo) {
      if ((!extended && run.filter !== 'wide') || run.kit === 'baffle') continue;
      run.seen.add(wave.id);
      run.noise++;
      run.mark = {type: 'noise', x: run.probe.x, z: run.probe.z, t: run.t};
      run.events.push('noise');
      continue;
    }
    const samples = run.read[wave.src];
    if (samples.length >= run.stage.goal) continue;
    if (samples.length && run.t - samples.at(-1).t < .42) continue;
    if (samples.some(sample => angleDifference(sample.heading, heading) < run.stage.bearing)) {
      if (!run.mark || run.t - run.mark.t > .75) {
        run.mark = {type: 'same', x: run.probe.x, z: run.probe.z, t: run.t};
      }
      continue;
    }
    const wasLesson = run.lesson;
    run.lesson = false;
    if (wasLesson) run.t = 1.36;
    samples.push({...run.probe, heading, t:run.t});
    run.mark = {type: 'sample', x: run.probe.x, z: run.probe.z, t: run.t};
    run.events.push(wasLesson ? 'lesson' : 'sample');
    break;
  }
  if (run.read.every(samples => samples.length >= run.stage.goal)) {
    run.status = 'won';
    run.events.push('won');
  } else if (run.t >= run.stage.time) {
    run.status = 'lost';
    run.events.push('lost');
  }
}
