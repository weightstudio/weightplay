export const kits = [
  {id:'base', unlock:0, arm:1.05, hold:.78, rebound:1},
  {id:'quick', unlock:5, arm:2.55, hold:.52, rebound:1},
  {id:'steady', unlock:20, arm:.82, hold:1.38, rebound:1},
  {id:'soft', unlock:30, arm:1.05, hold:.72, rebound:.45},
];

const arcs = [
  {title:"門前熱身", counts:[3, 3, 3, 4, 4]},
  {title:"兩邊出球", counts:[4, 4, 4, 5, 5]},
  {title:"高低來球", counts:[4, 4, 5, 5, 6]},
  {title:"落點變向", counts:[5, 5, 5, 5, 6]},
  {title:"爭頂與出口", counts:[5, 5, 5, 6, 6]},
  {title:"終場禁區", counts:[5, 5, 6, 6, 7]},
  {title:"第二點", counts:[5, 5, 5, 6, 6]},
  {title:"雙角來球", counts:[5, 5, 5, 6, 6]},
  {title:"混戰封線", counts:[6, 6, 6, 6, 7]},
  {title:"燈下客場", counts:[6, 6, 6, 6, 7]},
  {title:"尾段壓力", counts:[6, 6, 6, 7, 7]},
  {title:"決勝之夜", counts:[7, 7, 7, 7, 8]},
];

function ballFor(id, arc, offset, number) {
  const seed = id * 149 + 701 + number * 937;
  const sign = (number + offset) % 2 ? -1 : 1;
  const target = arc === 0 ? sign * (1.35 + (seed % 9) * .22) : sign * (1.05 + (seed % 26) * .105);
  const from = (arc === 0 || arc % 3 === 0 ? -sign : seed % 3 ? sign : -sign) * 4.8;
  const high = arc >= 2 && (seed % 4 === 0 || (number + offset) % 3 === 0);
  const late = arc >= 3 && (seed % 3 !== 0 || offset === 4);
  const curve = late ? sign * (.7 + seed % 5 * .16) : sign * .23;
  const side = offset % 2 ? -sign : sign;
  const closed = (id === 2 && number > 0) || (arc >= 1 && (number > 0 || arc > 1)) ? side : 0;
  const flip = arc >= 4 && (seed % 6 > 2 || offset === 4);
  const second = arc >= 6 && (number === 1 || (number + offset) % 4 === 0);
  const gust = arc >= 9 && (offset === 4 || number % 3 === offset % 3)
    ? (number % 2 ? -sign : sign) * (.68 + seed % 4 * .08) : 0;
  const duration = high ? 2.34 : arc >= 9 ? 1.52 + (seed % 6) * .08 : 1.89 + (seed % 5) * .08;
  const loft = high ? 2.65 : .72 + (seed % 3) * .3;
  return {target, from, curve, duration, closed, flip, second, gust, loft, cue:arc < 2 ? 1.08 : .73 + (seed % 4) * .10};
}

export const stages = Object.freeze(arcs.flatMap((arc, arcIndex) => arc.counts.map((count, offset) => {
  const id = arcIndex * 5 + offset + 1;
  return Object.freeze({
    id, arc:arcIndex, chapter:Math.floor(arcIndex / 6) + 1,
    needed:Math.ceil(count * (id < 6 ? .60 : .64)),
    maxMisses:id < 6 ? 2 : 3,
    balls:Object.freeze(Array.from({length:count}, (_, n) => Object.freeze(ballFor(id,arcIndex,offset,n)))),
  });
})));
