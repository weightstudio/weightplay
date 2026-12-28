// The atlas has five rows of two creatures. Every pair is wind-up then contact.
const url='/assets/animal-rune-tactics-actions.webp?v=15fbbeeda224&wp-media=e8dc7241547542d0';
const ids=['wolf','mirror-wolf','boar','ram','rune-fox','raven','archive-owl','moth','heron','salamander'];
const cells=new Map(ids.map((id,i)=>['animal-rune-tactics-enemy-'+id+'-block-v1.webp',i]));
const reduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let atlas,pending;
export function indexOf(src){
  return cells.get(src?.split('?')[0].split('/').pop())??-1;
}
export function prepare(){
  if(reduced()||atlas)return Promise.resolve(Boolean(atlas));
  if(!pending)pending=(async()=>{
    for(let i=0;i<2;i++){
      try{
        const image=new Image();
        image.decoding='async';
        image.src=url;
        await image.decode();
        if(image.naturalWidth===896&&image.naturalHeight===1120){
          atlas=image;
          return true;
        }
      }catch{ /* Keep the game's standing pose. */ }
    }
    return false;
  })().finally(()=>{pending=null;});
  return pending;
}
export function paint(ctx,src,frame,x,y,w,h){
  if(!atlas||!(frame===1||frame===2)||reduced())return false;
  const index=indexOf(src);
  if(index<0)return false;
  ctx.drawImage(atlas,(index%2*2+frame-1)*224,Math.floor(index/2)*224,224,224,x,y,w,h);
  return true;
}
const active=new WeakMap();
export function reset(img){active.get(img)?.();}
export function play(img,duration,own,frames,options){
  reset(img);
  if(!atlas||!img?.animate||indexOf(img.src)<0||reduced())return false;
  const layers=[];
  for(const frame of [1,2]){
    const layer=document.createElement('canvas');
    layer.width=layer.height=224;
    layer.setAttribute('aria-hidden','true');
    const ctx=layer.getContext('2d');
    if(!ctx||!paint(ctx,img.src,frame,0,0,224,224))return false;
    if(own)layer.className=img.className;
    else{
      const style=getComputedStyle(img);
      Object.assign(layer.style,{position:'absolute',left:img.offsetLeft+'px',top:img.offsetTop+'px',
        width:img.offsetWidth+'px',height:img.offsetHeight+'px',objectFit:'contain',scale:style.scale,
        objectPosition:style.objectPosition,filter:style.filter});
    }
    layer.style.pointerEvents='none';
    layers.push(layer);
  }
  img.after(...layers);
  const animations=[];
  const clear=()=>{
    if(active.get(img)!==clear)return;
    active.delete(img);
    for(const layer of layers)layer.remove();
    for(const a of animations)a.cancel();
  };
  active.set(img,clear);
  // The tactics board owns pause, movement cancellation, and reduced-motion changes.
  const opacity=[[0,0,0],[1,0,0],[0,1,1]];
  for(const [i,node] of [img,...layers].entries()){
    const keys=opacity[i].map((value,j)=>({opacity:value,offset:[0,.46,1][j]}));
    const timing={duration,easing:'steps(1,end)'};
    if(own){
      if(i)own(node,frames,options);
      const record=own(node,keys,timing);
      if(!i)record.done.then(clear);
    }else animations.push(node.animate(keys,timing));
  }
  if(!own)animations[0].onfinish=animations[0].oncancel=clear;
  return true;
}
