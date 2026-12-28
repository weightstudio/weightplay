// Small reusable underlays. The caller owns the sprite's center, alpha and rotation.
(() => {
  const tones = { fruit:'#d6ff97', hazard:'#f94172', pilot:'#fff2ae', lantern:'#ffc056', hook:'#5cebf2' };
  const cache = new Map();
  function makeLight(tone) {
    const glow=document.createElement('canvas');
    glow.width=glow.height=128;
    const pen=glow.getContext('2d');
    const ramp=pen.createRadialGradient(64,64,0,64,64,64);
    const color=tones[tone];
    ramp.addColorStop(0,color+'ee');
    ramp.addColorStop(.46,color+(tone==='lantern'?'cf':'66'));
    ramp.addColorStop(1,color+'00');
    pen.fillStyle=ramp;pen.fillRect(0,0,128,128);
    pen.fillStyle='#10163377';
    pen.beginPath();pen.ellipse(64,99,31,6,0,0,Math.PI*2);pen.fill();
    return glow;
  }
  window.WeightPlaySpriteLight = function(ctx,tone,size) {
    if(!cache.has(tone))cache.set(tone,makeLight(tone));
    const width=size*(tone==='lantern'?1.72:1.28);
    ctx.drawImage(cache.get(tone),-width/2,-width/2,width,width);
  };
})();
