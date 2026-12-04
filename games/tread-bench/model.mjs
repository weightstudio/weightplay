import {equipment, phases, stages} from './stages.mjs?wp-media=f278fa259547644e';

export const STEP = 1 / 60;
export const LESSON = 1;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function newRun(stage, kitId = 'stock', tutorial = false) {
  const kit = equipment.find(item => item.id === kitId) ?? equipment[0];
  return {
    stage, kit, tutorial, t: 0, elapsed: 0, section: 0, samples: stage.route.map(() => 0),
    target: 0, load: 0, heat: stage.id === 6 ? 49 : 33, wear: 0, grip: 100, air: kit.capacity,
    fan: false, mist: 0, charge: Number(stage.id >= 31), spin: 0, effect: 0,
    sliding: false, sampling: false, lessonProgress: 0, outcome: null, fanSpin: 0,
  };
}

export function band(run, section = run.section, time = run.t) {
  const code = run.stage.route[section];
  if (!code) return null;
  const [start, end, duration, heat, wear, water, cooling] = phases[code];
  const drift = code === 'S' ? (run.stage.id % 2 ? 1 : -1) * 14 * time / duration : 0;
  const fall = code === 'F' && time >= duration / 2 ? -20 : 0;
  const room = run.stage.id <= 2 ? 5 : 0;
  return {code, lo: start + drift + fall - room, hi: end + drift + fall + room, duration, heat, wear, water, cooling};
}

export function mist(run) {
  if (run.tutorial || run.outcome || !run.charge || run.heat < 42) return false;
  run.charge--;
  run.heat -= 23;
  run.mist = 1.7;
  run.effect = 0.7;
  return true;
}

export function advance(run, dt = STEP) {
  if (run.outcome) return null;
  const phase = band(run);
  const delta = clamp(run.target - run.load, -110 * dt, 110 * dt);
  run.load += delta;
  run.spin += (0.85 + run.load * 0.105) * dt;
  run.effect = Math.max(0, run.effect - dt);
  if (run.tutorial) {
    const inside = run.load >= phase.lo && run.load <= phase.hi && run.target >= phase.lo && run.target <= phase.hi;
    run.sampling = inside;
    run.lessonProgress = inside ? run.lessonProgress + dt : 0;
    if (run.lessonProgress < 0.38) return null;
    run.tutorial = false;
    run.effect = 0.5;
    return 'lesson';
  }
  const canFan = run.stage.id >= 6 && run.fan && run.air > 0.03;
  if (canFan) run.fanSpin += 18 * dt;
  const cooling = canFan ? run.kit.cool * (run.kit.id === 'duct' ? Math.max(0.85, phase.cooling) : phase.cooling) : 0;
  run.air = clamp(run.air + (canFan ? -1 : run.kit.recharge + (phase.code === 'B' ? 0.47 : 0)) * dt, 0, run.kit.capacity);
  run.heat = clamp(run.heat + (0.13 * run.load + phase.heat - 5.6 - cooling) * dt, 12, 100);
  run.mist = Math.max(0, run.mist - dt);
  const wet = Math.max(0, phase.water - (run.kit.id === 'sensor' ? 9 : 0)) + (run.mist ? 15 : 0);
  run.grip = 100 - wet - Math.max(0, run.heat - 57) * 0.72 - run.wear * 0.22;
  const slipping = Math.max(0, run.load - run.grip);
  const wasSliding = run.sliding;
  run.sliding = slipping > 0;
  run.wear = clamp(run.wear + (run.load * 0.019 * phase.wear + slipping * 0.33 + Math.max(0, run.heat - 76) * 0.15) * dt, 0, 100);
  run.sampling = !run.sliding && run.load >= phase.lo && run.load <= phase.hi && run.heat < 83;
  if (run.sampling) run.samples[run.section] += dt;
  run.elapsed += dt;
  run.t += dt;
  if (run.wear >= 100) {
    run.outcome = {stars: 0, reason: 'treadOut'};
    return 'end';
  }
  if (run.t + 1e-6 >= phase.duration) {
    run.effect = 0.42;
    run.t = 0;
    run.section++;
    if (run.section >= run.stage.route.length) {
      run.outcome = rating(run);
      return 'end';
    }
    return 'phase';
  }
  return run.sliding && !wasSliding ? 'slip' : null;
}

export function rating(run) {
  const ratios = run.samples.map((quantity, i) => quantity / phases[run.stage.route[i]][2]);
  const floor = Math.min(...ratios);
  if (floor < run.stage.required) return {stars: 0, reason: 'fewSamples'};
  const stars = floor >= run.stage.excellent && run.wear <= 57 ? 3 :
    floor >= run.stage.required + 0.08 && run.wear <= 76 ? 2 : 1;
  return {stars, reason: 'win'};
}

export function readSave(raw) {
  const standard = {schema: 1, stars: {}, unlocked: 1, lesson: 0, kit: 'stock', brass: false};
  let data;
  try { data = JSON.parse(raw); } catch { return standard; }
  if (!data || typeof data !== 'object') return standard;
  if (data.schema > 1) return {...standard, future: true};
  for (const stage of stages) {
    const value = data.stars?.[stage.id];
    if (Number.isInteger(value) && value > 0 && value <= 3) standard.stars[stage.id] = value;
  }
  const firstLocked = stages.find(stage => !standard.stars[stage.id]);
  standard.unlocked = firstLocked?.id ?? stages.length;
  const kit = equipment.find(item => item.id === data.kit);
  if (kit && (!kit.unlock || standard.stars[kit.unlock])) standard.kit = kit.id;
  standard.lesson = data.lesson === LESSON ? LESSON : 0;
  standard.brass = data.brass === true;
  return standard;
}
