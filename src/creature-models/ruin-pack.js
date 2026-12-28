// +Y up, +Z forward. Same cuboids drive the arena and Blender's joint passes.
// Each tuple is [x,y,z,width,height,depth,hex]. The arena supplies moving feet.
(() => {
  const defaults = {wolf:'#bb73ff',boar:'#ff9846',jaguar:'#d073fa'};
  const ink='#21152d',ivory='#ffedba';
  function build(species, mark=defaults[species], elite=false) {
    if(!Object.hasOwn(defaults,species))throw new RangeError('Unknown ruin beast');
    const boar=species==='boar',wolf=species==='wolf';
    const skin=boar?'#806452':wolf?'#463669':'#373054';
    const shade=boar?'#45343b':wolf?'#281e49':'#211d38';
    const ridge=boar?'#a59a8e':wolf?'#7055aa':'#634790';
    const snout=boar?'#ef9b7c':wolf?'#ada6dc':'#cda5db';
    const badge=elite?'#ffcb4b':mark;
    const body=[[0,5.85,0,7,5,10.6,skin],[0,4.65,1,6.5,2.4,8.6,shade],
      [0,7.93,.45,7.6,1.75,2.15,badge],[0,6.65,3,8,4.5,3.4,ridge]];
    const head=[[0,7.2,5,7.55,5.7,5,skin],[0,6.08,7.91,boar?5:4.25,2.4,2.4,snout],
      [0,6.74,9.03,boar?4.85:2,boar?2.18:1.07,.8,boar?'#d57364':ink]];
    const tail=boar?[[0,7,-5.58,1.27,1.28,2.4,shade],[0,7.88,-6.69,1.33,2.04,1.22,skin]]:
      [[0,6.56,-5.72,1.8,2,2.75,shade],[0,7.52,-7.37,2.03,2.23,2.25,ridge],
       [0,8.72,-8.26,1.75,1.52,1.82,mark]];
    for(const s of [-1,1]){
      head.push([s*2.56,10.35,4.26,2.04,wolf?2.9:1.94,1.9,shade],
        [s*2.56,10.57,5.22,1.08,wolf?1.85:.97,.38,mark],
        [s*2.38,7.85,7.51,1.9,1.83,.51,ink],[s*2.32,7.86,7.81,1.02,1.12,.26,mark],
        [s*3.8,7.96,6.31,.54,1.68,1.85,ink],[s*3.99,7.92,6.52,.4,1.2,1.27,mark]);
      if(boar){
        head.push([s*1.24,6.82,9.48,.87,1.12,.25,ink],
          [s*3.03,5.85,8.19,1.2,1.26,2.57,ivory],[s*3.4,6.99,9.15,.96,2.66,.94,ivory],
          [s*2.37,9.59,6.5,3.37,1.24,2.9,ridge]);
        body.push([s*3.37,7.34,-2.33,1.7,3.08,4.63,ridge],[s*4.2,7.43,-2.3,.32,1.06,2.54,shade]);
      }else{
        head.push([s*3.64,6.27,4.27,1.55,2.08,3.47,ridge],[s*1.56,5.17,8.4,.66,1.48,.8,ivory]);
        if(wolf)head.push([s*1.74,6.66,9.15,.83,.96,1.52,snout],[s*2.8,12.11,4.06,1.32,1.1,1.5,ridge]);
        else for(const z of [-3.8,-1.9])body.push([s*3.51,6.24,z,.36,1.61,1.04,ridge],[s*1.94,8.38,z,1.3,.54,1.19,ridge]);
      }
      body.push([s*3.91,6.94,1.8,.74,2.59,1.54,badge]);
    }
    if(boar)for(let j=0;j<3;j++)body.push([0,8.54+j*.41,-3.84+2.2*j,2.87,2,2.24,shade]);
    return {body,head,tail,skin,shade};
  }
  const cache=new Map();
  function pose(species,mark,elite,block,foot,y,swing,release){
    const key=species+mark+Number(!!elite);
    let shape=cache.get(key);
    if(!shape){shape=build(species,mark,elite);cache.set(key,shape)}
    for(const side of [-1,1])for(const end of [-1,1])
      foot(side*2.3,end*3,side*end,shape.skin,shape.shade);
    for(const [x,h,z,w,b,d,c] of shape.body)block(x,h+y,z,w,b,d,c);
    for(const [x,h,z,w,b,d,c] of shape.head)block(x,h+y+release,z,w,b,d,c);
    for(const [x,h,z,w,b,d,c] of shape.tail)block(x-swing*(z+5)*.61,h+y,z,w,b,d,c);
  }
  function guardian(kind,block,foot,eyes,{bodyY,release,swing,now,reduced}) {
    const gold='#efad38', bone='#fff0b3', cyan='#5efbff', ink='#281e2a';
    const y=bodyY+7;
    const flying=kind==='echo'||kind==='moon';
    const flutter=reduced?0:Math.sin(now*.2);
    if(flying){
      const moth=kind==='moon',plume=moth?'#464497':'#bc711d';
      const alt=moth?'#b0dcff':bone,hover=y+1.5+flutter*.5;
      block(0,hover,0,5,10,5,plume);
      block(0,hover+3.2,1,6.7,5,5,plume);
      block(0,hover+.6,2.6,3.2,3.1,1.4,alt);
      block(0,hover+.6,3.37,1.83,1.83,.5,moth?cyan:gold);
      eyes(hover+3.7,3.55,1.75,alt);
      block(0,hover+2,4,1.7,1.7,1.6,gold);
      for(const sign of [-1,1]){
        for(let i=0;i<4;i++){
          const wing=hover+1+i*(.58+flutter*.72+release*.8);
          block(sign*(4+i*2.1),wing,-1-i*.35,2.35,8-i*.75,3.4,i===3?gold:plume);
          block(sign*(4+i*2.1),wing+1,.83-i*.35,2,.95,.65,alt);
          if(i===2)block(sign*8.2,wing-1,.95,1.9,1.92,.94,moth?cyan:gold);
          if(moth)block(sign*(4+i*1.5),hover-3-i,-2,1.8,3.7,3,i===3?gold:plume);
        }
        block(sign*2.9,hover+5.7,0,1.4,3.2,1.8,gold);
        block(sign*1.55,hover-5,1,2,2,3,gold);
      }
    } else if(kind==='moss'){
      for(const sign of [-1,1]){
        foot(sign*2.65,-3,-sign,'#694929',gold);foot(sign*2.65,3,sign,'#694929',gold);
        block(sign*3.2,y+1,-2,2.9,5.8,6,'#3d8648');
        block(sign*3.55,y+4.1,3.5,2,1.8,2.4,'#a0ca52');
        block(sign*3.7,y+4.9,-2.4,1.7,2.25,1.87,'#9abe39');
        for(let i=0;i<3;i++){
          block(sign*(3+i*2.5),y+7+i*.62,4,3.2,1.1,1.4,'#866327');
          block(sign*(3+i*2.5),y+7.9+i*.62,4,1,2.6,1,gold);
          block(sign*(3+i*2.5),y+7+i*.62,4,2.1,1.7,2,'#64972e');
        }
      }
      block(0,y,0,7.8,6.5,11,'#687636');
      block(0,y+3.6,4,6.5,6,5,'#7b542e');eyes(y+4.1,6.6,1.8,cyan);
      block(0,y+2.1,7,3.7,2,2,bone);block(0,y+2.65,8.2,1.6,1,1,ink);
    } else if(kind==='mire'){
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4+now*(reduced?0:.015);
        block(Math.cos(a)*5,2.6,Math.sin(a)*5,4.8,4.3,4.8,i%2?'#1e6455':'#27866b');
      }
      for(const sign of [-1,0,1]){
        const h=y+6+release*1.4-Math.abs(sign)*2+(reduced?0:Math.sin(now*.13+sign)*.6);
        block(sign*4,7,0,3.7,8,4,'#217555');
        block(sign*5,h,2,4.1,4.5,5,'#31895b');block(sign*5,h+1.9,2,4.2,1.15,5.6,gold);
        block(sign*5,h,4.6,3,1,.7,'#edfa65');
        block(sign*5,h,5.03,.71,1.16,.4,ink);
        for(const s of [-1,1])block(sign*5+s*1.1,h-1.48,5.88,.66,1.92,.65,bone);
        block(sign*5,h-1.6,4.9,3.5,1.4,2,'#14423c');
      }
    } else {
      const king=kind==='crown',armor=king?'#362a48':'#495979',jewel=king?'#ef4163':'#42dcff';
      block(0,y+1,0,9,9,6,armor);block(0,y+1,3.35,4.5,4.1,1.2,gold);block(0,y+1,4.25,2.8,2.7,1.2,jewel);
      block(0,y+6,1,7,5,5,armor);eyes(y+6.4,3.6,1.9,king?'#fa5756':cyan);
      for(const sign of [-1,1]){
        block(sign*3.9,y+1,3,1.18,7,1.1,king?gold:'#89dfff');
        block(sign*6,y+.7+release*2.5+sign*swing+2,2.62,2.16,2.04,1.2,jewel);
        block(sign*2.7,y+4.42,3.46,1.93,1,1.32,king?gold:'#60cbff');
        foot(sign*2.8,0,sign,armor,gold,1.55);
        const arm=y+.7+release*2.5+sign*swing;
        block(sign*6,arm,0,4.4,8,5,armor);block(sign*6,arm+3,0,4.8,2.7,5.2,king?gold:'#2589da');
        block(sign*6,arm-3,2+release*3,4.6,3.5,5.2,king?'#55454d':'#54c8fd');
        if(king)block(sign*2.4,y+9,0,1.8,3.3,2.5,gold);
      }
      if(king){
        block(0,y+8.2,1,7.5,1.4,5.4,gold);
        block(0,y+9,3.3,2.1,2.4,1.3,jewel);
        block(-8,y,2,1,16,1.2,gold);block(-8,y+8,2,3.8,3.8,3.8,cyan);
      } else for(const sign of [-1,0,1])block(sign*3,y+8,-1,2.9,5-Math.abs(sign),3.7,'#2ca3eb');
    }
  }
  globalThis.WeightPlayRuinPack=Object.freeze({build,pose,guardian});
})();
