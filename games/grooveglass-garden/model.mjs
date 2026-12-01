export const TOOL_GATES = Object.freeze({standard:0,reed:10,leaf:20,lens:40});
export const MAX_CHARGE = 5;
export const COST = 2;
export const MAX_DEW = 3;
export const BED_KEYS = ['bedA','bedB','bedC'];

export function profile(input) {
  let raw;
  try { raw = JSON.parse(input); } catch { raw = {}; }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) raw = {};
  const future = Number.isInteger(raw.schema) && raw.schema > 1;
  const best = {};
  let unlocked = 1;
  while (unlocked <= 60) {
    const stars = raw.best?.[unlocked];
    if (!Number.isInteger(stars) || stars < 1 || stars > 3) break;
    best[unlocked] = stars;
    unlocked += 1;
  }
  const gate = TOOL_GATES[raw.kit];
  const kit = Object.hasOwn(TOOL_GATES, raw.kit) && (!gate || best[gate]) ? raw.kit : 'standard';
  return { schema:1, best, kit, honey:raw.honey === true, unlocked:Math.min(60,unlocked), future };
}

export function open(stage, kit = 'standard', teaching = false) {
  return {
    stage, kit, teaching, elapsed:teaching ? stage.notes[0].time : 0,
    beds:Array.from({length:3}, (_, lane) => ({ count:0, dew:2, cover:0, active:Boolean(stage.active & (1<<lane)), hitAt:-Infinity })),
    next:0, weather:0, ending:null, last:-1, charge:0, direction:1, pulses:0, perfect:0, catches:0,
  };
}

export function windows(run) {
  return {
    wide:run.stage.window,
    sweet:(run.stage.id <= 5 ? 145 : 110)+(run.kit==='lens' ? 35 : 0),
  };
}

export function targetBeds(run, lane = run.last) {
  if (lane < 0 || !run.stage.pipes || !run.beds[lane]?.active) return [];
  const choices = [1,2].map(step => (lane+run.direction*step+6)%3).filter(target => run.beds[target].active);
  return choices.slice(0,run.kit==='reed' && !run.pulses ? 2 : 1);
}

function quotas(run, bonus = 0) {
  return run.beds.every((bed,i) => !run.stage.goals[i] || bed.count >= run.stage.goals[i])
    && run.beds.reduce((sum,bed,i) => sum + (run.stage.goals[i] ? bed.count-run.stage.goals[i] : 0),0) >= bonus;
}

export function score(run) {
  if (run.ending !== 'win') return 0;
  if (run.stage.id <= 4) return run.perfect >= 2 ? 3 : 2;
  return quotas(run,2) && run.perfect >= 2 ? 3 : run.perfect >= 2 ? 2 : 1;
}

function finishIfReady(run, expired) {
  if (run.teaching || run.ending) return;
  const bonus = run.stage.id <= 4 ? 0 : 2;
  if ((quotas(run,bonus) && run.perfect >= 2) || expired) {
    run.ending = quotas(run) ? 'win' : 'loss';
  }
}

export function advance(run, to) {
  if (run.ending || run.teaching || to < run.elapsed) return [];
  run.elapsed = Math.min(run.stage.duration,to);
  const changes = [];
  const wide = windows(run).wide;
  while (run.next < run.stage.notes.length && run.stage.notes[run.next].time + wide < run.elapsed) {
    changes.push({ kind:'miss', ...run.stage.notes[run.next] });
    run.next += 1;
  }
  while (run.weather < run.stage.weather.length && run.stage.weather[run.weather].time <= run.elapsed) {
    const event = run.stage.weather[run.weather];
    run.weather += 1;
    if (['G','H','J','K','R'].includes(event.kind)) {
      const bridgeTargets = run.beds.map((bed,i)=>bed.active?i:-1).filter(i=>i>=0);
      run.direction = event.kind==='R' ? [1,-1,2][run.weather%3] : -run.direction;
      changes.push({ kind:'pipe', targets:bridgeTargets });
    }
    if (['D','H','K','R'].includes(event.kind) && run.beds[event.lane]?.active) {
      const bed = run.beds[event.lane];
      if (bed.cover) {
        bed.cover -= 1;
        changes.push({ kind:'windstop', lane:event.lane });
      } else {
        bed.dew = Math.max(0,bed.dew-1);
        changes.push({ kind:'wind', lane:event.lane });
      }
    }
  }
  finishIfReady(run,run.elapsed>=run.stage.duration);
  return changes;
}

export function catchPollen(run, lane) {
  const bed = run.beds[lane], note = run.stage.notes[run.next];
  if (!bed?.active || run.ending) return {kind:'wrong', lane};
  if (!note) return {kind:'late', lane};
  const {wide,sweet} = windows(run);
  const delta = run.elapsed-note.time;
  if (delta < -wide) {
    const last = run.stage.notes[run.next-1];
    return {kind:last && run.elapsed-last.time <= wide+175 ? 'late' : 'early',lane};
  }
  if (delta > wide) return {kind:'late',lane};
  if (!(note.mask & (1<<lane))) return {kind:'wrong',lane};
  const perfect = Math.abs(delta) <= sweet;
  const dry = bed.dew === 0, added = perfect && !dry ? 2 : 1;
  bed.count += added;
  bed.dew = Math.min(MAX_DEW,bed.dew+(dry?2:1));
  bed.hitAt = run.elapsed;
  run.last = lane;
  run.next += 1;
  run.catches += 1;
  if (perfect) {
    run.perfect += 1;
    if (run.stage.charge) run.charge = Math.min(MAX_CHARGE,run.charge+1);
  }
  finishIfReady(run,false);
  return {kind:perfect?'perfect':'good', lane, added, dry, mask:note.mask, teaching:run.teaching};
}

export function resonate(run) {
  if (run.teaching || run.ending || !run.stage.charge || run.last < 0) return {kind:'noBed'};
  if (run.charge < COST) return {kind:'low'};
  const targets = targetBeds(run), bed = run.beds[run.last];
  run.charge -= COST;
  run.pulses += 1;
  bed.dew = Math.min(MAX_DEW,bed.dew+2);
  bed.cover = run.kit==='leaf'?2:1;
  bed.hitAt = run.elapsed;
  for (const lane of targets) {
    const neighbor = run.beds[lane];
    neighbor.count += 1;
    neighbor.dew = Math.min(MAX_DEW,neighbor.dew+1);
    neighbor.hitAt = run.elapsed;
  }
  finishIfReady(run,false);
  return {kind:'wet', lane:run.last, targets};
}

export function releaseLesson(run) {
  if (!run.teaching || !run.catches) return false;
  run.teaching = false;
  return true;
}
