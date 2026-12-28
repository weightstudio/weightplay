// Y-up, +Z forward. Tuples are RGB, center, dimensions and optional Z roll.
// Atlas rows correspond to neutral, anticipation and impact poses.
export const shadowKinds = Object.freeze(['squirrel', 'wolf', 'boar', 'badger', 'golem']);

export function shadowBeast(kind, pose = 0) {
  if (!shadowKinds.includes(kind) || ![0, 1, 2].includes(pose)) throw new RangeError('Unknown shadow or pose');
  const squirrel = kind === 'squirrel', wolf = kind === 'wolf', boar = kind === 'boar';
  const golem = kind === 'golem', badger = kind === 'badger';
  const hide = 0x513584, shade = 0x281c51, edge = 0x8a58cc, stripe = 0xcaabfc;
  const fire = 0x21eed5, frost = 0xb1fffa, iris = 0xff3566, bone = 0xffefc2;
  const parts = [];
  const add = (...p) => parts.push(p);
  const attack = +(pose === 2), brace = +(pose === 1);
  const reach = attack - brace * .62;
  const y = (golem ? .91 : badger ? .42 : squirrel ? .56 : .68) - brace * .12 + attack * .055;
  const depth = golem ? .62 : squirrel ? .72 : 1.07;
  const width = golem ? 1 : boar ? .83 : badger ? .77 : .58;
  const height = golem ? .83 : squirrel ? .45 : boar ? .7 : .54;
  add(hide, 0, y, 0, width, height, depth);
  add(shade, 0, y - height*.36, 0, width*.91, height*.41, depth*.88);
  const z = golem ? .09 : depth*.51 + .08*reach;
  const h = y + (golem ? .54 : badger ? .045 : boar ? .1 : .29) - .095*brace;
  const face = (...p) => {
    const [color,x,dy,dz,...rest] = p;
    add(color,x,h+dy,z+dz,...rest);
  };
  face(golem ? shade : hide,0,0,0,.72,.55,.59);
  if (badger) face(stripe,0,.013,0,.21,.575,.61);
  if (wolf || boar) {
    for (let i=0;i<4;i++) {
      add(i===0 ? fire : edge,0,y+height*.49+.08-i*.04,.25-i*.19,.29,.38-i*.05,.21);
    }
  }
  if (squirrel) {
    for (const [dy,dz,size,color] of [[0,-.41,.29,shade],[.21,-.53,.36,hide],
      [.46,-.61,.46,edge],[.68,-.49,.43,edge],[.73,-.30,.28,fire],[.56,-.22,.16,frost]]) {
      add(color,0,y+dy-.14*attack,dz-.135*attack,.38,size,size);
    }
  } else if (wolf) {
    add(hide,0,y+.08,-.68,.29,.3,.47);
    add(fire,0,y+.18-.12*attack,-.93,.26,.25,.25);
  }
  for (const s of [-1,1]) {
    const x = s*width*.34;
    const l = .12 - s*reach*.115;
    for (const k of golem ? [1] : [-1,1]) {
      const p = golem ? .04 : k*(depth*.34 + reach*.1*s);
      const foot = Math.max(.08,l);
      add(shade,x,(foot+y)/2,p,golem?.32:.2,y-foot+.07,golem?.34:.22);
      add(hide,x,foot,p+.04,golem?.38:.24,.18,golem?.46:.29);
      add(golem ? fire : stripe,x,foot-.035,p+(golem?.27:.18),golem?.32:.2,.07,.055);
    }
    if (golem) {
      const punch = attack && s===1;
      const arm = y + (punch?.25:brace?.16:-.13);
      add(edge,s*.57,y+.22,0,.42,.44,.59);
      add(fire,s*.59,y+.37,.014,.42,.08,.605);
      add(shade,s*.64,arm,.23,.33,.42,.68);
      add(hide,s*.65,arm-.1,punch?.7:.42,.44,.53,.48);
      for (let j=-1;j<=1;j++) add(edge,s*.65+j*.135,arm-.11,punch?.95:.67,.115,.29,.06);
    } else {
      const ear = wolf?.34:squirrel?.24:.15;
      face(shade,s*.252,.24+ear*.32,-.08,.185,ear,.2,-s*.17);
      face(edge,s*.253,.24+ear*.32,.022,.105,ear*.64,.03,-s*.17);
      face(badger ? shade : edge,s*.31,-.085,.126,.16,.216,.32);
      add(shade,s*width*.498,y+.025,.12,.04,height*.84,.215);
      add(fire,s*width*.51,y+.02,.12,.052,height*.67,.101);
      add(frost,s*(width*.51+.024),y+.02,.12,.022,.096,.096,.785);
      if (!squirrel) {
        add(edge,s*width*.5,y+height*.23,-.28,.04,height*.43,.12);
        add(edge,s*width*.5,y+height*.3,-.104,.04,height*.28,.085);
      }
      if (wolf) face(stripe,s*.294,-.169,.186,.16,.09,.2,s*.27);
      if (boar) face(bone,s*.258,.009,.484,.052,.08,.067,-s*.13);
    }
    face(shade,s*.186,.03,.293,.225,.204,.047);
    face(iris,s*.18,.027,.321,.135,.106,.032);
    face(bone,s*.154,.043,.34,.05,.056,.016);
    face(golem ? fire : edge,s*.17,.11,.337,.25,.065,.06,s*.33);
    if (boar) {
      face(bone,s*.221,-.16,.373,.122,.15,.225);
      face(bone,s*.253,-.06,.47,.085,.134,.08,-s*.22);
    }
  }
  if (golem) {
    add(shade,0,y+.06,.311,.38,.38,.09,.785);
    add(fire,0,y+.06,.364,.259,.259,.05,.785);
    add(frost,0,y+.06,.395,.122,.122,.03,.785);
  } else {
    const snout = wolf || badger ? .29 : .18;
    face(boar ? edge : stripe,0,-.133,.27+snout/2,.34,.182,snout);
    if (boar) for (const s of [-1,1]) face(shade,s*.087,-.13,.452,.065,.095,.04);
    else face(shade,0,-.074,.27+snout,.17,.087,.056);
    if (wolf || squirrel) face(bone,0,-.232,.23+snout,.14,.078,.047);
    face(fire,0,-.284,.11,.59,.08,.33);
  }
  return parts;
}
