const arcs = [
  [0, 0, 1, 2, 33], [1, 0, 1, 2, 34], [0, 1, 1, 2, 34],
  [2, 0, 1, 2, 36], [1, 2, 1, 2, 38], [2, 2, 1, 3, 42],
  [0, 0, 2, 2, 43], [1, 0, 2, 2, 44], [0, 2, 2, 2, 46],
  [2, 0, 2, 2, 46], [1, 2, 2, 2, 48], [2, 2, 2, 2, 50],
];

export const modules = Object.freeze({stock: 0, baffle: 10, bridge: 35});

export const stages = Array.from({length: 60}, (_, index) => {
  const arc = Math.floor(index / 5);
  const part = index % 5;
  const [echoes, mask, count, goal, time] = arcs[arc];
  const side = part % 2 ? 1 : -1;
  const spread = part === 4 ? 1.25 : .65 + part * .15;
  const sources = [{x: side * spread, z: part < 2 ? .1 : (part - 2) * -.42,
    rate: 1.06 + .09 * (arc % 4) + part * .05, period: 4.1 + .12 * (part % 3),
    delay: 0, width: arc === 0 ? .37 : .31}];
  if (count === 2) {
    sources.push({x: -side * (1.56 - part * .08), z: .85 - part * .12,
      rate: 1.13 + (arc % 3) * .12, period: 4.6 - part * .13,
      delay: part === 4 ? .35 : .75 + part * .53, width: .31});
  }
  return Object.freeze({id: index + 1, arc, part, sources, goal, time: time + (part === 4 ? 5 : 0),
    mask, maskAngle: side * (.25 + part * .46), echoes,
    echoDelay: 1.1 + part * .24, bearing: arc === 0 ? .7 : 1.04 + (part % 3) * .16});
});
