import {kits, stages} from './stages.mjs?wp-media=8a7c16094b3300d8';

export const STEP = 1 / 120;
export const LESSON = 1;
export const WIDTH = 4.45;
export const TRACK_Z = 2.4;
const clamp = (n,low,high) => Math.min(high,Math.max(low,n));
const lerp = (a,b,t) => a + (b-a)*t;

export function readSave(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { data = null; }
  const future = Number(data?.schema) > 1;
  const stars = {};
  let unlocked = 1;
  for (const stage of stages) {
    const value = Number(data?.stars?.[stage.id]);
    if (stage.id > unlocked || !Number.isInteger(value) || value < 1 || value > 3) break;
    stars[stage.id] = value;
    unlocked = Math.min(stages.length,stage.id+1);
  }
  const kit = kits.find(item => item.id === data?.kit && (!item.unlock || stars[item.unlock]));
  return {schema:1,stars,unlocked,lesson:data?.lesson === LESSON ? LESSON : 0,kit:kit?.id ?? 'base',brass:data?.brass === true,future};
}

export function newRun(stage, kitId, tutorial) {
  return {
    stage, kit:kits.find(kit=>kit.id === kitId) ?? kits[0],
    index:0, x:0, targetX:0, time:0, elapsed:0, withBall:0, side:0,
    phase:tutorial ? 'lesson' : 'cue', tutorial, marks:[], hits:0, misses:0, second:false,
    outcome:null, contactX:0, reboundX:0, effect:'', pulse:0, launch:0, outgoing:0, lastBlocked:0,
  };
}

export function shift(run,x) {
  if (!run.outcome && Number.isFinite(x)) run.targetX = clamp(x,-WIDTH,WIDTH);
}

export function current(run) {
  return run.stage.balls[run.index];
}

export function closedWing(run) {
  const ball = current(run);
  if (run.second) return 0;
  if (run.phase === 'out') return run.lastBlocked;
  if (ball.flip && ((run.phase === 'flight' && run.time > ball.duration * .69) ||
      (run.phase === 'hold' && run.time < .88))) return -ball.closed;
  return ball.closed;
}

export function landing(run) {
  if (run.second) return run.reboundX;
  const ball = current(run);
  const progress = run.phase === 'flight' ? clamp((run.time / ball.duration-.49)/.38,0,1) :
    ['hold','out','concede','reset','done'].includes(run.phase) ? 1 : 0;
  return clamp(ball.target+ball.gust*progress,-4.1,4.1);
}

export function choose(run,side) {
  const ball = current(run);
  if (run.phase === 'hold' || run.phase === 'rebound' ||
      (run.phase === 'flight' && ball.duration-run.time <= run.kit.arm)) {
    run.side = side < 0 ? -1 : 1;
    return true;
  }
  return false;
}

function phase(run,next) {
  run.phase = next;
  run.time = 0;
}

function mark(run,saved) {
  run.marks.push(saved);
  if (saved) run.hits++;
  else run.misses++;
  run.effect = saved ? 'clear' : 'miss';
  run.pulse = 1;
  phase(run,'reset');
  return run.effect;
}

function releaseBall(run) {
  run.outgoing = run.side || (run.stage.id <= 2 || run.second ? -(closedWing(run) || -1) : (run.x < 0 ? -1 : 1));
  run.lastBlocked = closedWing(run);
  run.side = 0;
  phase(run,'out');
  run.effect = 'release';
  run.pulse = .63;
  return 'release';
}

export function advance(run) {
  if (run.outcome) return;
  const ball = current(run);
  const dx = run.targetX-run.x;
  run.x += clamp(dx,-6.8*STEP,6.8*STEP);
  if (run.phase === 'lesson') {
    if (Math.abs(run.x-ball.target) > .39) return;
    run.tutorial = false;
    phase(run,'cue');
    return 'lesson';
  }
  run.time += STEP;
  run.elapsed += STEP;
  run.pulse = Math.max(0,run.pulse - STEP*1.8);
  if (run.phase === 'cue' && run.time >= ball.cue) {
    phase(run,'flight');
    run.launch = run.elapsed;
    return 'kick';
  }
  if ((run.phase === 'flight' && run.time >= ball.duration) || (run.phase === 'rebound' && run.time >= 1.55)) {
    if (Math.abs(run.x-landing(run)) > (run.stage.id <= 5 ? .86 : .73)) {
      phase(run,'concede');
      return 'nearMiss';
    }
    run.contactX = landing(run);
    run.withBall = run.elapsed;
    run.effect = 'catch';
    run.pulse = 1;
    phase(run,'hold');
    return 'catch';
  }
  if (run.phase === 'hold' && (run.time >= run.kit.hold || (run.time >= .16 && run.side))) {
    return releaseBall(run);
  }
  if (run.phase === 'out' && run.time >= .65) {
    if (!run.second && (run.lastBlocked === run.outgoing || ball.second)) {
      run.reboundX = clamp(run.contactX - run.outgoing * (1.6 + ball.loft*.38) * run.kit.rebound,-3.78,3.78);
      run.second = true;
      run.side = 0;
      phase(run,'rebound');
      run.effect = 'rebound';
      run.pulse = .85;
      return 'rebound';
    }
    return mark(run,true);
  }
  if (run.phase === 'concede' && run.time >= .45) return mark(run,false);
  if (run.phase !== 'reset' || run.time < .56) return;
  if (run.index === run.stage.balls.length-1 || run.misses >= run.stage.maxMisses) {
    const stars = run.hits < run.stage.needed || run.misses >= run.stage.maxMisses ? 0 :
      run.misses === 0 ? 3 : run.misses === 1 ? 2 : 1;
    run.outcome = {stars,reason:run.misses >= run.stage.maxMisses ? 'tooMany' : 'short'};
    phase(run,'done');
    return 'settled';
  }
  run.index++;
  run.side = 0;
  run.second = false;
  phase(run,'cue');
}

export function location(run) {
  const ball = current(run);
  const flight = clamp(run.time/ball.duration,0,1);
  const incoming = {x:lerp(ball.from,landing(run),flight)+Math.sin(flight*Math.PI)*ball.curve,
    y:lerp(.48,1.02,flight)+Math.sin(Math.PI*flight)*ball.loft,z:lerp(-5.5,TRACK_Z,flight)};
  if (run.phase === 'cue' || run.phase === 'lesson') return {x:ball.from,y:.31,z:-5.5};
  if (run.phase === 'flight') return incoming;
  if (run.phase === 'hold') return {x:run.contactX,y:1.03,z:TRACK_Z-.08};
  if (run.phase === 'out') {
    const t = clamp(run.time/.65,0,1);
    return {x:lerp(run.contactX,run.outgoing*5.25,t),y:1+Math.sin(Math.PI*t)*.74,z:lerp(TRACK_Z,-.75,t)};
  }
  if (run.phase === 'rebound') {
    const t = clamp(run.time/1.55,0,1);
    return {x:lerp(run.outgoing*5.25,run.reboundX,t),y:lerp(.8,1.03,t)+Math.sin(Math.PI*t)*1.13,z:lerp(-.75,TRACK_Z,t)};
  }
  if (run.phase === 'concede') {
    return {x:landing(run),y:lerp(1.03,.22,clamp(run.time/.45,0,1)),z:TRACK_Z+run.time*5.5};
  }
  return null;
}
