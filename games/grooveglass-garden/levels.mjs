const rooms = [
  [1, 'a_a_a_a_', [7,0,0], '-', 18],
  [2, '_b_b_b_b', [0,8,0], '-', 18],
  [3, 'c_c_c_c_', [0,0,9], '-', 19],
  [4, 'a_b_a_b_', [5,5,0], '-', 19],
  [5, '_xaxbx_x', [6,5,0], '-', 21],
  [10, 'zzbx_yct', [8,7,8], 'L', 25],
  [35, 'yztxatcy', [11,11,10], 'K6a', 31],
];

export const laneMasks = Object.freeze({ a:1,b:2,c:4,x:3,y:6,z:5,t:7,_:0 });

function createStage([id, pattern, goals, weatherCode, beats]) {
  const kind = weatherCode[0];
  const window = id <= 5 ? 305 : 220;
  const period = Number(weatherCode[1] || 0);
  const windLane = 'abc'.indexOf(weatherCode[2] ?? '');
  const delayed = 'EJKR'.includes(kind);
  const beat = (id <= 5 ? 1000 : id <= 15 ? 840 : id <= 30 ? 800 : 760) + (id % 5) * 20;
  const notes = [], weather = [];
  let active = 0;
  for (let i = 0; i < beats; i += 1) {
    const mask = laneMasks[pattern[i % pattern.length]];
    active |= mask;
    if (mask) {
      const offset = delayed && Math.floor(i / 8) % 2 === 1 && [2,5].includes(i % 8) ? beat * 0.30 : 0;
      notes.push({ time:(i+1)*beat+offset, mask, beat:i });
    }
    if (period && i >= 4 && (i + 1) % period === 0) weather.push({ time: (i + 0.48)*beat, kind, lane:windLane });
  }
  return Object.freeze({ id, goals, beats, beat, window, notes, weather, active, duration:(beats+1)*beat,
    charge:id>=6, pipes:'LGDHJKR'.includes(kind), finale:id%5===0, delayed, kind });
}

export const stages = Object.freeze(rooms.map(createStage));
export const stageById = new Map(stages.map(stage => [stage.id,stage]));
