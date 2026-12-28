// Pixel-scale playfield models for classic scripts and module entries.
// Bake fixed layers once per palette/pose. All anchors are tile centres.
(() => {
  const cache = new Map();
  const gold = '#ffba32', cream = '#fff2cd', ink = '#211935';
  function bake(key, paint) {
    if (cache.has(key)) return cache.get(key);
    const tile = document.createElement('canvas');
    tile.width = tile.height = 96;
    const c = tile.getContext('2d');
    c.setTransform(2, 0, 0, 2, 48, 48);
    const rect = (color, x, y, w, h) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    paint(rect, c);
    cache.set(key, tile);
    return tile;
  }

  function lantern() {
    return bake('star', (r,c) => {
      c.lineWidth=4;c.strokeStyle=gold;
      c.beginPath();c.arc(0,-13,8,Math.PI,2*Math.PI);c.stroke();
      r('#52291c',-20,-14,40,36);
      r('#ff8c09',-11,-9,28,26);
      r('#ffbb17',-8,-7,22,23);
      r('#ce540b',-18,-10,5,27);
      r('#ffcb45',-17,-6,2,19);
      for(const y of [-15,16]){
        r('#994316',-22,y,44,6);
        r('#e69119',-13,y,35,5);
        r('#ffe484',-13,y,35,2);
        for(const x of [-10,16])r('#9e4519',x,y+2,3,3);
      }
      c.fillStyle='#fffef1';c.beginPath();
      for(let i=0;i<10;i++){
        const a=i*Math.PI/5, radius=i%2?6:13;
        c.lineTo(3+Math.sin(a)*radius,4-Math.cos(a)*radius);
      }
      c.closePath();c.fill();
    });
  }

  function owl(direction, powered) {
    const side = direction==='left' ? -1 : direction==='right' ? 1 : 0;
    return bake('owl'+side+powered, r => {
      r('#714225',-14,0,28,18);
      r('#b9703f',-18,-5,36,18);
      r(cream,-15,-4,30,19);
      r('#5453bf',-12,14,24,6);
      for (const s of [-1,1]) {
        r(gold,s*7-4,19,8,4);
        r('#fff',s*7-6,-4,12,11);
        r(ink,s*7-4+side*2,-3,8,10);
        r('#fff',s*7-3+side*2,-2,3,3);
        r('#864a3c',s*16-3,9,6,9);
      }
      r('#e47c14',-3,5,6,5);
      r(gold,-4,4,8,3);
      r('#41309b',-13,-16,25,11);
      r('#8e77ff',-9,-21,14,6);
      r('#bea0ff',-14,-23,9,4);
      r('#291863',-21,-8,42,4);
      r(powered?'#71ffef':gold,-21,-10,42,3);
      r('#fff395',-2,-18,7,7);
      r('#443593',1,-19,6,5);
      r('#8d66d5',13,10,7,11);
      r(powered?'#68fff1':'#8edfff',12,9,9,7);
      r('#fff',14,9,4,3);
    });
  }

  function wisp(type, color, weak) {
    return bake(type+color+weak, r => {
      const body=weak?'#6093cd':color;
      const light=weak?'#bbdbff':'#fff';
      r(body,-16,-9,32,25);
      r(body,-19,-5,38,16);
      r('#ffffff63',-14,-9,28,4);
      r('#27165156',-16,11,32,5);
      for(const s of [-1,1]){
        r(body,s*10-4,15,8,5);
        r(light,s*7-5,-3,10,11);
        r(ink,s*6-3,0,6,8);
      }
      r(ink,-3,9,6,2);
      if(type==='direct') r(body,-7,-18,14,7);
      if(type==='predict') for(let i=0;i<4;i++) r(body,-2-i*2,-22+i*3,4+i*4,3);
      if(type==='ambush') for(let i=-2;i<=2;i++){
        const width=8-Math.abs(i)*3;
        r(body,-width,-17+i*3,width*2,3);
      }
      if(type==='wander'){
        r(body,-7,-23,14,13);
        r('#091534',-3,-20,6,7);
      }
    });
  }
  globalThis.WeightPlayStarKit = Object.freeze({lantern,owl,wisp});
})();
