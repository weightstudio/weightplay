// Compact overhead variants. Local +Z is forward. The fifth block is the
// nose anchor for heading checks. Keep each actor at or below 38 instances.
(() => {
  const ink='#241d39',cream='#fff0bf',white='#fff9e0';
  const coats={
    player:['#ff7819',cream,'#12dafa'],prowler:['#424569','#b5bbdc','#ff576d'],
    runner:['#247baf','#b8f5ff','#5befff'],tank:['#805146','#ffe3bd','#ffb746'],
    sentry:['#743d96','#ebbcff','#50ffe9'],root:['#456462','#b6d69a','#92ee74'],
    boar:['#833639','#da8b62','#ffcf91'],roc:['#313056','#6c9cfd','#ffbb54'],
    cinder:['#c05023','#ffba54','#ff5136'],moth:['#623d85','#fddeff','#ff88de'],
    eclipse:['#373452','#bd95fc','#ffc343']
  };
  const cache=new Map();
  function quadruped(key,part,body,stride,wave,charge,stun){
    const boar=key==='boar', [fur,mask,trim]=coats[key];
    if(!cache.has(key)){
      const shape=WeightPlayRuinPack.build(boar?'boar':'wolf',trim);
      // Cull thin side glints and the lower chest hidden from the overhead camera.
      const {head,tail}=shape;
      const blocks=shape.body.filter(([x,y,z,w])=>w>.4&&y>5&&(!boar||y<9.3));
      const [skull,snout,nose,...features]=head;
      const detail=features.filter(([x,y,z,w,h])=>w>.5&&h>.95);
      cache.set(key,{blocks,skull,snout,nose,detail,tail,skin:shape.skin,shade:shape.shade});
    }
    const {blocks,skull,snout,nose,detail,tail,skin,shade}=cache.get(key);
    const draw=([x,y,z,w,h,d,c],front=false,sway=0)=>{
      const color=c===skin?fur:c===shade?ink:c;
      const eyes=front&&y>7.7&&y<8.1;
      part(x*.262+sway,body+y*.264,z*.235+(front&&charge?.25:0),w*.262,h*.264*(eyes&&stun?.17:1),d*.235,color);
    };
    draw(blocks[0]);draw(blocks[1]);draw(skull,true);draw(snout,true);draw(nose,true);
    for(let i=2;i<blocks.length;i++)draw(blocks[i]);
    for(const b of detail)draw(b,true);
    for(const b of tail)draw(b,false,wave*.17);
    for(const side of [-1,1]){
      // Eyes and trim are also visible from directly behind the hunter.
      part(side*.57,body+2.745,1.17,.43,.09,.54,stun?ink:trim);
      for(const end of [-1,1]){
        const beat=stride*side*end;
        part(side*.63,.53+Math.max(0,beat)*.4,end*.77+beat*.4,.59,1.04,.7,ink);
      }
    }
  }
  function pose(key,part,{body,wave,stride,charge,stun,breath}){
    if((key==='boar'||key==='prowler'||key==='runner')&&globalThis.WeightPlayRuinPack){
      quadruped(key,part,body,stride,wave,charge,stun);
      return;
    }
    const [fur,mask,trim]=coats[key];
    const bird=key==='roc',moth=key==='moth',player=key==='player',ram=key==='tank';
    const rhino=key==='root',lion=key==='cinder',crown=key==='eclipse';
    const y=2.04+body,z=1.06+(charge?.27:0);
    part(0,1.21+body,-.41,1.71,1.28,2.09,fur);
    part(0,1.55+body,.16,1.9,1.14,.53,trim);
    part(0,y,z,2.2,1.75,1.6,fur);
    part(0,y-.08,z+.9,1.35,.75,.67,bird?trim:mask);
    part(0,y+.09,z+1.27,bird?.34:.47,bird?.58:.32,.35,bird?'#f58433':ink);
    for(const side of [-1,1]){
      part(side*.67,y+.39,z+.79,.51,stun?.12:.64,.29,ink);
      if(!stun)part(side*.62,y+.54,z+.96,.22,.22,.12,player?white:trim);
      part(side*.79,y-.13,z+.76,.56,.33,.31,mask);
      if(bird||moth){
        const flap=wave*.61;
        part(side*1.39,1.6+body,-.48,1.58,.4,1.43,trim,side*.26);
        for(let j=0;j<3;j++){
          part(side*(1.72+j*.49),1.82+body+flap*(j+1)/3,-.72+j*.17,.62,.45,
            (moth?2.3:1.58)-j*.28,j===2?fur:mask,side*.32);
        }
        part(side*2.16,2.08+body+flap*.67,-.66,.56,.1,.66,trim);
        if(moth)part(side*.55,y+1.1,z+.28,.21,.83,.24,mask);
        else part(side*.53,y+.83,z-.18,.39,.4,1.06,mask);
        part(side*.34,1.11+body,-1.66,.68,.31,1.27,mask,side*.21);
      }else{
        part(side*.84,y+.95,z-.34,.61,.77,.59,fur);
        part(side*.89,y+1.43,z-.4,.39,.35,.42,ink);
        part(side*.84,y+1.11,z-.08,.33,.52,.31,mask);
        for(const end of [-1,1]){
          const beat=side*end*stride;
          part(side*.66,.48+Math.max(0,beat)*.39,end*.79-.32+beat*.44,.51,.94,.61,ink);
        }
      }
      if(ram){
        part(side*1.06,y+.55,z-.31,.71,1.21,1.45,trim);
        part(side*1.14,y+.97,z+.22,.57,.66,.69,mask);
        part(side*1.2,y+.45,z+.51,.53,.7,.48,'#bd722d');
      }else if(lion){
        part(side*1.03,y+.21,z-.15,.78,2.07,1.49,trim);
        part(side*.69,y+.95,z+.1,.86,.78,1.23,'#ff913b');
        part(side*1.21,y+.32,z+.65,.49,.71,.56,mask);
      }else if(rhino||crown){
        part(side*.7,body+1.93,-.86,.79,.52,1.28,mask);
        part(side*.66,body+2.27,-.9,.42,.37,.64,trim);
      }else if(player||key==='sentry'){
        part(side*.91,y+.17,z+.42,.54,.53,.62,mask);
        part(side*.63,y+.86,z+.49,.49,.105,.41,player?'#e6510d':trim);
      }
    }
    if(crown){
      part(0,y+1.07,z,1.91,.43,1.13,trim);
      for(let j=-1;j<=1;j++)part(j*.63,y+1.52,z,.36,j?.69:1.06,.46,j?trim:'#52fbff');
    }else if(rhino){
      part(0,y+.83,z+.94,.62,1.17,.69,white);
      part(0,y+1.54,z+1.04,.33,.42,.4,cream);
    }else if(player||key==='sentry'){
      part(-.1,y+.921,z-.03,.34,.13,.75,player?'#ffe833':trim,-.44);
      part(.14,y+.926,z+.33,.29,.14,.51,player?'#fff482':mask,-.46);
    }
    if(!bird&&!moth){
      const sway=wave*.25+breath;
      part(sway,1.58+body,-1.71,1.14,1.02,1.12,fur,-sway);
      part(sway*2,1.9+body,-2.29,.93,.83,.69,mask,-sway);
      if(player){
        part(.61,1.93+body,-.76,.46,.23,1.58,trim,-.22);
        part(.75,2.06+body,-1.29,.53,.15,.34,'#13a7dd',-.22);
      }
    }
  }
  globalThis.WeightPlayTrailPack=Object.freeze({pose});
})();
