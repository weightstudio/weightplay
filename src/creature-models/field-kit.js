// Shared by the DOM pitch and the canvas green. Bake one small, transparent
// sprite at startup, leaving movement, rotation and contact to the host game.
(() => {
  function ball(kind) {
    const sprite=document.createElement('canvas');
    sprite.width=sprite.height=96;
    const c=sprite.getContext('2d');
    c.translate(48,48);
    function disc(x,y,r,color) {
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
    }
    disc(0,0,48,'#123a3b');
    const surface=c.createRadialGradient(-17,-20,6,-9,-12,58);
    surface.addColorStop(0,'#fff');surface.addColorStop(.56,'#fffce8');
    surface.addColorStop(.84,'#ccdddc');surface.addColorStop(1,'#7797a2');
    disc(0,0,43,surface);c.clip();
    if(kind==='football'){
      c.rotate(.19);c.translate(-4,-3);
      c.fillStyle='#0c2c42';c.strokeStyle='#54818a';c.lineWidth=2.5;
      c.beginPath();
      for(let i=0;i<5;i++){
        const a=i*2*Math.PI/5;
        c.lineTo(17*Math.sin(a),-17*Math.cos(a));
      }
      c.closePath();c.fill();
      for(let i=0;i<5;i++){
        c.beginPath();c.moveTo(0,-16);c.lineTo(0,-34);c.stroke();
        c.beginPath();c.moveTo(0,-31);c.lineTo(15,-39);c.lineTo(12,-56);
        c.lineTo(-14,-56);c.lineTo(-15,-39);c.closePath();c.fill();
        c.rotate(2*Math.PI/5);
      }
    }else{
      for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
        const x=i*15+(j%2)*7,y=j*14;
        if(Math.hypot(x,y)>37)continue;
        disc(x,y,4,'#fcfff7');disc(x,y-1.6,3.6,'#8da7b599');
      }
    }
    disc(-18,-21,8,'#ffffff80');
    return sprite;
  }
  window.WeightPlayFieldKit=Object.freeze({ball});
})();
