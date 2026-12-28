// Points are percentages of the untrimmed portrait. Keep one body per source
// and crop the moving pieces to their own bounds. No clock outside simulation.
(() => {
  "use strict";
  const joint = (x, y, arc, points, phase = 0) => ({x, y, arc, points, phase});
  const mirrored = (x, y, arc, points, phase = 0) => [
    joint(x, y, arc, points),
    joint(100-x, y, -arc, points.map((p,i) => i%2 ? p : 100-p), phase)
  ];
  const plans = {
    bee: [joint(46,36,.30,[14,0,60,0,58,33,54,34,49,33,46,38,41,41,29,38,14,38])],
    pip: [joint(18,65,.25,[0,47,10,48,18,51,22,63,18,65,15,72,0,73])],
    wisp: [
      joint(53,44,.11,[12,0,57,0,60,42,52,46,38,43,16,32]),
      joint(76,44,-.11,[61,0,94,0,94,43,81,48,69,43],.7)
    ],
    beetle: mirrored(21,60,.09,[0,26,16,32,23,57,16,82,0,89],Math.PI),
    healer: [
      joint(29,44,.12,[0,0,24,0,27,23,33,34,28,37,28,49,10,52,0,50]),
      joint(55,44,-.12,[62,0,100,0,100,59,59,52,54,49,60,41,55,39])
    ],
    boss0: [
      joint(27,22,.04,[0,0,28,0,39,17,30,19,24,32,19,45,0,41]),
      joint(49,23,-.04,[42,0,81,0,80,39,63,38,49,30,47,18])
    ],
    boss1: [
      joint(36,46,.10,[0,0,37,0,34,32,39,35,34,45,42,51,39,60,25,68,18,77,0,77]),
      joint(70,48,-.10,[76,0,100,0,100,78,75,79,64,59,73,50,71,42])
    ],
    boss2: [joint(76,56,-.09,[74,20,100,20,100,78,81,72,74,57])],
    boss3: mirrored(22,44,.07,[0,20,21,26,25,49,19,73,0,74],Math.PI),
    boss4: [joint(73,60,.14,[72,36,100,30,100,78,82,74,73,62])],
    boss5: mirrored(38,27,.06,[0,0,41,0,42,23,34,31,0,27])
  };
  const cache = new WeakMap();
  function canvas(w,h) {
    const c=document.createElement("canvas");
    c.width=w; c.height=h;
    return c;
  }
  function prepare(image, key) {
    const scale=256/Math.max(image.naturalWidth,image.naturalHeight);
    const w=Math.round(image.naturalWidth*scale), h=Math.round(image.naturalHeight*scale);
    const body=canvas(w,h), base=body.getContext("2d");
    base.imageSmoothingQuality="high";
    base.drawImage(image,0,0,w,h);
    const parts=plans[key].map(({x,y,arc,points,phase})=>{
      const xs=[],ys=[],path=new Path2D();
      for(let i=0;i<points.length;i+=2){
        const px=points[i]*w/100, py=points[i+1]*h/100;
        xs.push(px); ys.push(py);
        if(i)path.lineTo(px,py); else path.moveTo(px,py);
      }
      path.closePath();
      const left=Math.floor(Math.min(...xs)), top=Math.floor(Math.min(...ys));
      const layer=canvas(Math.ceil(Math.max(...xs))-left,Math.ceil(Math.max(...ys))-top);
      const cut=layer.getContext("2d");
      cut.imageSmoothingQuality="high";
      cut.translate(-left,-top); cut.clip(path); cut.drawImage(image,0,0,w,h);
      base.globalCompositeOperation="destination-out"; base.fill(path);
      // Overlap the hinge at the pivot to hide the cut during rotation.
      base.save(); base.globalCompositeOperation="destination-over";
      base.clip(path); base.beginPath(); base.arc(x*w/100,y*h/100,5,0,Math.PI*2);
      base.clip(); base.drawImage(image,0,0,w,h); base.restore();
      return {layer,left,top,px:x*w/100,py:y*h/100,arc,phase};
    });
    return {body,parts};
  }
  function paint(ctx,image,key,x,y,width,height,clock,still=false) {
    if(still || !plans[key]) {
      ctx.drawImage(image,x,y,width,height);
      return;
    }
    let model=cache.get(image);
    if(model?.key!==key){
      model={key,...prepare(image,key)};
      cache.set(image,model);
    }
    const {body,parts}=model;
    ctx.save();ctx.translate(x,y);ctx.scale(width/body.width,height/body.height);
    for(const p of parts){
      ctx.save();ctx.translate(p.px,p.py);
      ctx.rotate(p.arc*Math.sin(clock+p.phase));
      ctx.drawImage(p.layer,p.left-p.px,p.top-p.py);
      ctx.restore();
    }
    ctx.drawImage(body,0,0);ctx.restore();
  }
  window.WeightPlayJointSprites=Object.freeze({paint});
})();
