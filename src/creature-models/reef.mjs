import { blockMesh } from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

// +X forward. The lip touches (.635,.025,0). Tail coordinates are local to
// the peduncle, so a swimming animation cannot separate the fin from the body.
export const hinge = -.46;
export function reefParts(kind) {
  const shark = kind === 'shark', mint = kind === 'mint';
  const ink = 0x10263e, pearl = 0xfff3cf;
  const [skin, dark, light] = shark ? [0x209aa6,0x115472,0x67ead4]
    : mint ? [0x44dfbf,0x126c91,0xabfff1] : [0xffa02c,0xb34424,0xffdb55];
  const body = [
    [skin,.035,.012,0,.91,.46,.43],
    [skin,-.405,.018,0,.225,.29,.3],
    [light,.085,.223,0,.63,.109,.35],
    [pearl,.136,-.213,0,.72,.123,.368],
    [skin,.51,.039,0,.205,.267,.35],
    [ink,.589,.024,0,.092,.041,.27],
    [pearl,.512,-.086,0,.193,.121,.31]
  ];
  const tail = [[skin,-.073,0,0,.226,.21,.195],[dark,-.206,0,0,.152,.172,.117]];
  if (shark) {
    body.push([dark,-.121,.322,0,.241,.252,.104,.42],
      [dark,-.21,.457,0,.112,.178,.081,.32],
      [skin,.505,.153,0,.29,.131,.337,-.14],
      [dark,-.326,.214,0,.212,.085,.304]);
    for (const x of [.562,.607]) body.push([0xffffff,x,.014,0,.023,.048,.294]);
  } else {
    body.push([dark,-.063,.287,0,.5,.15,.116],
      [light,-.118,.362,0,.336,.077,.09],
      [skin,-.11,-.262,0,.238,.123,.118,.28]);
    for (const x of [-.273,.161]) {
      body.push([ink,x,.011,0,.157,.465,.438],[pearl,x,.011,0,.105,.477,.448]);
    }
  }
  for (const s of [-1,1]) {
    body.push([pearl,.379,.095,s*.216,.184,.191,.041],
      [ink,.397,.092,s*.239,.123,.145,.028],
      [0xffffff,.421,.129,s*.256,.047,.052,.012],
      [dark,-.093,-.094,s*.259,.302,.099,shark?.238:.139,.35],
      [light,-.049,-.068,s*.32,.195,.057,shark?.14:.044,.35]);
    if (shark) {
      body.push([dark,.346,.194,s*.232,.235,.045,.058,-.25]);
      for (const x of [.054,.12,.186]) body.push([dark,x,.007,s*.213,.027,.154,.022,.18]);
    } else {
      body.push([light,-.039,.129,s*.217,.075,.069,.028]);
    }
    const long = shark && s===1;
    tail.push([dark,-.289,s*.098,0,.151,long?.356:.245,.091,s*.53],
      [skin,long?-.392:-.362,s*(long?.255:.19),0,.111,long?.197:.135,.078,s*.49],
      [light,long?-.435:-.39,s*(long?.329:.24),0,.103,.066,.081,s*.49]);
  }
  return {body,tail};
}

// Each factory belongs to one renderer. Multiple fish share buffers but
// never share their transform or the tail joint.
export function reefSchool(T, unit) {
  const material = new T.MeshStandardMaterial({vertexColors:true,roughness:.55});
  const cache = new Map();
  function create(kind='gold') {
    if (!cache.has(kind)) {
      const {body,tail} = reefParts(kind);
      cache.set(kind,[blockMesh(T,unit,body),blockMesh(T,unit,tail)]);
    }
    const [a,b] = cache.get(kind);
    const root = new T.Group(), body = new T.Mesh(a,material), tail = new T.Mesh(b,material);
    tail.position.x = hinge;
    root.add(body,tail);
    return {root,tail};
  }
  function dispose() {
    for (const pair of cache.values()) for (const geometry of pair) geometry.dispose();
    cache.clear();
    material.dispose();
  }
  return {create,dispose};
}
