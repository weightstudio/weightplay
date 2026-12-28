import {marker,travelerHead} from './traveler-head.mjs?v=34251de8130c&wp-media=6ab1048eebbfc435';
// Y up, forward +Z. Fresh cuboids [sRGB,x,y,z,width,height,depth,roll].
// Passenger and shuttle share the same route palette and silhouette marker.
export const routes=Object.freeze(['coral','sky','sun','violet']);
const ink=0x201831,ivory=0xfff7dc,walnut=0x582f29,gold=0xffba20;
const colors=[
  [0xf62d32,0xa3182c,0xffe2de,0xff7190],
  [0x008ef9,0x003aae,0x20bbff,0x99efff],
  [0xffb600,0xb65102,0xff820d,0xffeb9c],
  [0x9e40ff,0x512191,0xa452e6,0xf2a5ff]
];

export function transitModel(route,role){
  const idx=routes.indexOf(route);
  if(idx<0||!['passenger','bus'].includes(role))throw new RangeError('Unknown transit model');
  const [coat,shade,fur,inner]=colors[idx],boxes=[];
  const box=(...p)=>boxes.push(p);
  const rabbit=idx===0,fox=idx===2,cap=idx===3;
  const style={fur,inner,shade,rabbit,fox,cap};
  if(role==='passenger'){
    // Stepping boots, coat and contrasting cuffs.
    for(const s of [-1,1]){
      box(ink,s*.33,.376,0,.475,.65,.59);
      box(walnut,s*.33,.165,.144+s*.108,.524,.33,.78);
      box(coat,s*.83,1.166,0,.39,.84,.68,s*.31);
      box(shade,s*.93,.856,.04,.41,.19,.71,s*.31);
      box(fox?walnut:fur,s*1.002,.677,.074,.35,.32,.56,s*.31);
    }
    box(coat,0,1.057,0,1.35,1.214,.96);
    box(shade,0,.512,0,1.37,.136,.983);
    box(shade,0,1.49,0,1.632,.317,1.14);
    box(coat,.46,1.228,.614,.318,.608,.17,.11);
    box(walnut,-.15,1.052,.523,.155,1.28,.08,-.75);
    box(0x814221,-.569,.708,.61,.592,.498,.285);
    box(walnut,-.569,.824,.762,.607,.233,.076);
    box(gold,-.569,.764,.82,.142,.142,.08);
    box(gold,.073,.748,.494,.15,.15,.06);
    if(fox){
      box(fur,-1.056,.838,-.554,.607,.99,.587,.61);
      box(ivory,-1.387,1.312,-.554,.601,.452,.564,.61);
    }
    boxes.push(...travelerHead(style));
  }else{
    const glass=0x183055,steel=0x526884;
    box(shade,0,.661,0,2.54,.483,4.98);
    box(coat,0,1.592,0,2.64,2.082,5);
    box(coat,0,2.68,0,2.72,.221,5.04);
    box(shade,0,2.8,-.65,1.29,.128,1.67);
    box(glass,0,1.936,2.519,2.348,1.046,.131);
    box(0x3877a8,0,2.13,2.589,2.143,.48,.033);
    box(ink,0,1.948,2.618,.086,1.031,.058);
    box(ink,0,.684,2.546,2.718,.217,.234);
    box(shade,0,1.033,2.531,1.145,.288,.152);
    box(gold,0,.717,2.675,.569,.167,.048);
    marker(box,style,2.778,2.032,1.08);
    for(const s of [-1,1]){
      box(ivory,s*.917,1.091,2.573,.439,.344,.189);
      box(ink,s*1.44,1.916,2.228,.26,.507,.2);
      box(coat,s*1.45,1.939,2.318,.248,.424,.119);
      box(ivory,s*1.333,1.187,0,.057,.214,4.919);
      for(const z of [-1.761,-.609,1.801]){
        box(glass,s*1.324,1.932,z,.094,1.029,1.012);
        box(0x30688d,s*1.376,2.133,z,.033,.452,.922);
      }
      // Narrow split doors between the wheel arches, including a low step.
      box(ink,s*1.369,1.451,.59,.121,2.043,1.128);
      for(const z of [.344,.837]){
        box(0x386e92,s*1.444,1.833,z,.062,1.07,.389);
        box(steel,s*1.444,.904,z,.062,.456,.389);
      }
      box(gold,s*1.43,.462,.59,.226,.117,1.154);
      for(const z of [-1.607,1.55]){
        box(ink,s*1.291,.52,z,.439,1.04,1.03);
        box(steel,s*1.524,.52,z,.087,.605,.606);
        box(gold,s*1.586,.52,z,.07,.311,.312);
      }
    }
  }
  return boxes;
}
