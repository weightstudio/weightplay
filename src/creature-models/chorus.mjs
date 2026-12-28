import {blockMesh} from './block-mesh.mjs?v=5664f1b940a9&wp-media=bddb3c18f50eb6f3';

// The twelve birds share three feather palettes. Crest height and tilt
// distinguish cards even on a muted display. Wings pivot at the shoulders.
export function chorus(T,cube) {
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.69});
  const bodies=new Map(),wings=new Map();
  function singer(index,tone,coat){
    const accent=[0xffdf80,0x8df4dd,0xe0b8ff,0xffaf9e][Math.floor(index/3)];
    const trim=[0xeeb273,0x8fd7dd,0xc4b0f5][tone];
    if(!bodies.has(index)){
      const crest=1.005+(index%4)*.012;
      const parts=[[coat,0,.34,-.035,.57,.47,.49],[0xffdfaf,0,.34,.211,.39,.34,.025],
        [coat,0,.712,.033,.51,.42,.44],[0xf9d9a0,0,.712,.248,.4,.31,.042],
        [tone===1?0xde9357:0xf3ac57,0,.663,.327,.181,.084,.18],
        [0xab4b37,0,.598,.316,.134,.042,.13],
        [accent,0,crest,-.074,.18+(index%3)*.055,.15+(index%4)*.043,.193,(index%3-1)*.22],
        [trim,0,.913,-.17,.33,.112,.22]];
      for(const sign of [-1,1]){
        parts.push([0x241f33,sign*.145,.754,.283,.092,.112,.036],
          [0xffffff,sign*.145-.016,.781,.307,.032,.03,.019],
          [0xff9767,sign*.193,.673,.264,.077,.036,.028],
          [0xbb8054,sign*.132,.093,.117,.122,.154,.24]);
      }
      if(tone===2)parts.push([0xd2b3ff,0,.36,-.336,.301,.175,.296]);
      bodies.set(index,blockMesh(T,cube,parts));
    }
    if(!wings.has(tone)){
      wings.set(tone,blockMesh(T,cube,[[coat,0,-.11,0,.177,.35,.415],
        [trim,.065,-.13,.11,.064,.159,.281],[accentForTip(tone),.018,-.235,-.099,.151,.14,.29]]));
    }
    const bird=new T.Group(),body=new T.Mesh(bodies.get(index),material);
    bird.add(body);
    const pair=[-1,1].map(sign=>{
      const wing=new T.Mesh(wings.get(tone),material);
      wing.scale.x=sign;
      wing.position.set(sign*.345,.489,-.07);
      wing.rotation.z=-sign*(tone===2?.32:.18);
      bird.add(wing);
      return wing;
    });
    return {bird,body,wings:pair};
  }
  function accentForTip(tone){return [0xc64d32,0x1074ab,0x54339d][tone];}
  function dispose(){
    for(const geometry of [...bodies.values(),...wings.values()])geometry.dispose();
    bodies.clear();wings.clear();material.dispose();
  }
  return {singer,dispose};
}
