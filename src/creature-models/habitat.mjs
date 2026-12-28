// Small terrestrial and aquatic companions, Y up and +Z forward.
// Same color-first box format as wildlifeModel. Last field is Z roll.
import {wildlifeModel} from './wildlife.mjs?v=b5c0c12c98a4&wp-media=f1c974ca9c1040b9';

const existing = {fox:'fox',hare:'rabbit',bird:'chick',whale:'whale',owl:'owl',penguin:'penguin'};
const coats = {turtle:0x66da82, ray:0x358acc, seal:0xbceaff, salamander:0xff7934,
  crab:0xff5236, moth:0xffc672, deer:0xc87b45, jelly:0x9871ee, bat:0x60428f};
const ink=0x201c39, milk=0xfff1ce, aqua=0x7ff5fc;
export function habitatModel(kind) {
  if (Object.hasOwn(existing,kind)) return wildlifeModel(existing[kind]);
  if (!Object.hasOwn(coats,kind)) throw new RangeError('Unknown habitat species '+kind);
  const c=coats[kind], parts=[];
  const box=(...part)=>parts.push(part);
  const pair=fn=>{for(const s of [-1,1])fn(s)};
  function eyes(x,y,z) {
    pair(s=>{
      box(ink,s*x,y,z,.205,.26,.1);
      box(milk,s*x-.038,y+.06,z+.05,.077,.08,.035);
    });
  }
  if(kind==='deer') {
    box(c,0,.84,-.28,1.08,.91,1.55);
    box(c,0,1.54,.43,1.38,1.12,1.06);
    box(milk,0,1.33,.99,.79,.4,.32);
    box(ink,0,1.46,1.15,.32,.19,.115);
    box(milk,0,1.17,-1.07,.38,.39,.36);
    eyes(.41,1.64,.98);
    pair(s=>{
      for(const z of [-.78,.26])box(0x653a36,s*.35,.32,z,.33,.64,.34);
      box(c,s*.8,1.92,.3,.5,.35,.23,s*.43);
      box(0xffdc83,s*.46,2.33,.25,.16,.8,.19,-s*.21);
      box(0xffdc83,s*.67,2.43,.25,.54,.16,.19,s*.39);
    });
  } else if(kind==='moth'||kind==='bat') {
    const moth=kind==='moth', edge=moth?0xdc5937:0x392551;
    box(edge,0,.81,0,.56,1.03,.53);
    box(c,0,1.3,.14,1.05,.76,.69);
    eyes(.253,1.33,.49);
    pair(s=>{
      box(c,s*.94,1.14,0,1.19,.78,.25,s*.42);
      box(edge,s*.79,.68,-.02,.78,.57,.26,-s*.47);
      box(edge,s*1.42,1.36,0,.29,.78,.27,s*.42);
      box(moth?milk:0xb897fb,s*1.02,1.27,.144,.33,.39,.06,s*.42);
      box(edge,s*.36,1.81,.11,moth?.1:.29,.55,.24,-s*.35);
      box(milk,s*.137,1.03,.495,.112,.169,.069);
    });
  } else if(kind==='jelly') {
    box(c,0,1.38,0,1.84,.86,1.56);
    box(0xd7a6ff,0,1.86,0,1.32,.27,1.17);
    box(aqua,0,1.02,0,1.96,.18,1.65);
    eyes(.43,1.4,.79);
    for(let j=-2;j<=2;j++)box(j%2?0xffa4eb:0x96e5ff,j*.372,.61,j%2?.32:-.14,.196,j%2?.8:1.11,.216,j*.09);
  } else if(kind==='crab') {
    box(c,0,.65,0,1.55,.76,1.16);
    box(milk,0,.49,.48,1.17,.27,.26);
    eyes(.405,1.16,.475);
    pair(s=>{
      box(0xffae49,s*.41,1.04,.34,.26,.42,.24);
      for(const z of [-.46,0,.46])box(0xc9312c,s*.86,.285,z,.54,.22,.23,-s*.64);
      box(c,s*1.13,.946,.62,.58,.52,.51,s*.22);
      box(c,s*1.32,1.265,.62,.235,.42,.51);
    });
  } else if(kind==='ray') {
    box(c,0,.65,0,1.48,.62,1.48);
    box(milk,0,.42,.24,1.49,.24,1.16);
    box(ink,0,.62,-1.22,.124,.13,1.4);
    eyes(.435,.755,.75);
    pair(s=>{
      box(c,s*1.12,.74,0,.97,.27,1.05,s*.31);
      box(aqua,s*1.59,.945,0,.39,.213,.53,s*.55);
      box(aqua,s*.32,.98,.2,.254,.092,.26);
    });
  } else {
    const turtle=kind==='turtle', seal=kind==='seal';
    box(c,0,.53,-.17,1.18,.83,1.65);
    box(c,0,turtle?.76:.98,.69,1.22,.92,.97);
    box(milk,0,turtle?.535:.78,1.16,.68,.31,.23);
    if(seal)box(ink,0,.95,1.28,.22,.15,.111);
    eyes(.327,turtle?.862:1.066,1.19);
    if(turtle) {
      box(0xffdd70,0,.69,-.377,1.67,.36,1.55);
      box(0x118264,0,.99,-.377,1.48,.47,1.37);
      box(0x77bd49,0,1.26,-.377,.864,.145,.824);
    } else box(c,0,.49,-1.218,.458,.463,.814);
    pair(s=>{
      box(c,s*.724,.326,.31,.63,.332,.511,-s*.45);
      box(c,s*(seal?.29:.62),.291,seal?-1.42:-.695,.61,.24,.55,s*.22);
      if(!seal&&!turtle)for(let i=0;i<3;i++)box(ink,s*.292,.958,-.699+i*.353,.201,.073,.2);
    });
  }
  return parts;
}
