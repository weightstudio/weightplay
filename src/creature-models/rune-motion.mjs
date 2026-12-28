// Optional action frames. The original full-body image remains visible until
// the entire shared atlas is decoded, and throughout reduced-motion play.
const atlasURL='/assets/animal-rune-reels/block-v1/rune-actions.webp?v=f38f27e7be20&wp-media=f5b864149894c781';
const entries=['root-guardian','armored-boar','crystal-crow','rift-wolf','rift-raven'];
const motions=new WeakMap();
let atlas=null, pending=null;
const reduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function rowOf(src) {
  const name=src.split('?')[0].split('/').pop();
  return entries.findIndex(id=>name==='enemy-'+id+'-block-v1.webp');
}

export function prepare() {
  if (reduced() || atlas) return Promise.resolve(Boolean(atlas));
  if (pending) return pending;
  pending=(async()=>{
    for(let attempt=0;attempt<2;attempt++){
      const image=new Image();
      image.decoding='async';
      image.src=atlasURL;
      try {
        await image.decode();
        if (image.naturalWidth===448 && image.naturalHeight===1120) {
          atlas=image;
          return true;
        }
      } catch { /* Keep the static pose if decoding fails twice. */ }
    }
    return false;
  })().finally(()=>{pending=null;});
  return pending;
}

export function paint(ctx,src,frame,x,y,width,height) {
  const row=rowOf(src);
  if (!atlas || row<0 || (frame!==1 && frame!==2) || reduced()) return false;
  ctx.drawImage(atlas,(frame-1)*224,row*224,224,224,x,y,width,height);
  return true;
}

export function reset(img) {
  motions.get(img)?.();
}

// Use two complete poses over the same square image bounds. The outer unit
// still owns approach, recoil, tint, timing and all of the hit indicators.
export function play(img,duration) {
  reset(img);
  if (!atlas || !img?.animate || reduced() || rowOf(img.src)<0) return;
  const style=getComputedStyle(img);
  const frames=[];
  for (const frame of [1,2]) {
    const layer=document.createElement('canvas');
    layer.width=layer.height=224;
    layer.setAttribute('aria-hidden','true');
    const ctx=layer.getContext('2d');
    if (!ctx || !paint(ctx,img.src,frame,0,0,224,224)) return;
    Object.assign(layer.style,{
      position:'absolute',pointerEvents:'none',left:img.offsetLeft+'px',top:img.offsetTop+'px',
      width:img.offsetWidth+'px',height:img.offsetHeight+'px',objectFit:'contain',
      objectPosition:style.objectPosition,scale:style.scale,filter:style.filter
    });
    frames.push(layer);
  }
  img.after(...frames);
  const timing={duration,easing:'steps(1,end)'};
  const animations=[
    img.animate([{opacity:0},{opacity:0}],timing),
    frames[0].animate([{opacity:1},{opacity:0,offset:.46},{opacity:0}],timing),
    frames[1].animate([{opacity:0},{opacity:1,offset:.46},{opacity:1}],timing)
  ];
  const clear=()=>{
    if (motions.get(img)!==clear) return;
    motions.delete(img);
    for(const layer of frames) layer.remove();
    for(const animation of animations) animation.cancel();
  };
  motions.set(img,clear);
  animations[0].onfinish=animations[0].oncancel=clear;
}

