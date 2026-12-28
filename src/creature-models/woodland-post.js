// Postcard portraits shared by the bridge and costume workshops.
(() => {
  const portraits = new Map();
  for (const [name, path] of Object.entries({
    Pip: 'pip-camp.webp?v=d0717734ee26',
    Panko: 'moon-vault/animal-unblock-panda-block-v22.webp?v=eada19628cd3&wp-media=9cc382649e9d16d9',
    'Moss Shell Taro': 'woodland-post/animal-pocket-post-taro.webp?v=5b46faaa18ae&wp-media=833b588bddd8b097'
  })) {
    const art = new Image();
    portraits.set(name, art);
    art.src = '/src/creature-models/' + path;
  }

  function portrait(c, name, x, y, size, outfit) {
    const art = portraits.get(name);
    c.save();
    c.translate(x, y);
    c.scale(size / 200, size / 200);
    const [rim, fabric, seam] = ({
      sun: ['#ffe8a1','#eb9132','#963c23'],
      rain: ['#9be8ff','#2678ae','#133968'],
      snow: ['#ffeaf7','#ad77b9','#553673']
    })[outfit] || ['#ffeeaf','#2e8e7e','#14365a'];
    function ellipse(x,y,rx,ry,fill) {
      c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);c.fill();
    }
    ellipse(0,8,102,102,'#071b3099');
    ellipse(0,0,100,100,rim);
    const sky=c.createLinearGradient(0,-92,0,96);
    sky.addColorStop(0,fabric);sky.addColorStop(1,seam);
    ellipse(0,0,94,94,sky);
    c.save();c.clip();
    if (art?.naturalWidth) {
      const w=name==='Pip'?160:180;
      c.drawImage(art,-w/2,-77,w,w*art.naturalHeight/art.naturalWidth);
    } else {
      c.fillStyle=rim;c.textAlign='center';c.font='bold 80px sans-serif';c.fillText(name[0],0,24);
    }
    if (outfit) {
      // Collars and hat brims follow the portrait crop.
      ellipse(0,89,76,30,seam);
      ellipse(0,81,71,21,fabric);
      for (const side of [-1,1]) {
        c.save();c.scale(side,1);c.fillStyle=rim;
        c.beginPath();c.moveTo(0,73);c.lineTo(55,54);c.lineTo(31,88);c.fill();c.restore();
      }
      ellipse(0,76,9,9,seam);ellipse(-2,74,5,5,'#fff4bd');
      c.translate(0, name==='Moss Shell Taro'?10:0);
      if (outfit==='rain') {
        c.fillStyle=seam;c.beginPath();c.moveTo(-81,-45);c.lineTo(0,-95);c.lineTo(81,-45);c.closePath();c.fill();
        c.fillStyle=fabric;c.beginPath();c.moveTo(-74,-49);c.lineTo(0,-95);c.lineTo(69,-49);c.fill();
        ellipse(0,-49,78,6,rim);
      } else if (outfit==='snow') {
        ellipse(0,-66,50,32,fabric);ellipse(0,-50,60,11,rim);ellipse(18,-89,13,13,'#fff');
      } else {
        ellipse(0,-65,44,23,rim);ellipse(0,-56,46,11,seam);ellipse(0,-49,76,9,rim);
        ellipse(-40,-58,11,11,'#ff7344');ellipse(-41,-59,5,5,'#fff4ad');
      }
    }
    c.restore();c.restore();
  }
  window.WoodlandPost = { portrait, onReady(draw) {
    Promise.allSettled([...portraits.values()].map(img=>img.decode())).then(draw);
  }};
})();
