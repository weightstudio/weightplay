// Front elevation in 120 x 16 design units, ordered from back to front.
// Only the inset lens changes when the owner equips a new finish.
export const paddleParts=[
  ['edge',0,0,120,12],['rim',0,0,116,16],['shell',0,0,112,13],
  ['edge',0,0,78,12],['lens',0,0,68,6],['light',0,-2,58,2],
  ...[-1,1].flatMap(s=>[
    ['edge',s*50,0,12,16],['shell',s*50,0,8,12],['light',s*50,-4,8,2],
    ['lens',s*50,1,4,4],['rim',s*40,0,3,14],['edge',s*28,0,2,6]
  ]),
  ['edge',0,0,16,14],['rim',0,0,12,12],['lens',0,0,8,8],['light',0,0,4,4],
];

export function paddleSprite(color){
  const canvas=document.createElement('canvas');
  canvas.width=240;canvas.height=32;
  const ctx=canvas.getContext('2d');
  ctx.translate(120,16);ctx.scale(2,2);
  const palette={edge:'#081936',rim:color,shell:'#405978',lens:color,light:'#fffde3'};
  for(const [part,x,y,w,h] of paddleParts){
    ctx.fillStyle=palette[part];ctx.fillRect(x-w/2,y-h/2,w,h);
  }
  return canvas;
}

// Pixel crests use mirrored ears, cheek markings and a team jersey.
// Build once so the rally loop can animate each whole crest with a single blit.
export function rallyCrest(fox){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=120;
  const c=canvas.getContext('2d');c.scale(5,5);c.translate(12,0);
  function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  const ink='#061731',fur=fox?'#ff8c32':'#fff7e6',shade=fox?'#cc4924':'#a8c5df';
  const shirt=fox?'#ee4741':'#08c9bd';
  rect(ink,-7,18,14,5);rect(shirt,-6,19,12,3);
  rect('#ffe16a',-1,21,2,2);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    if(fox){
      rect(ink,8,1,3,10);rect(ink,6,3,3,7);rect(ink,4,5,3,4);
      rect(fur,9,2,1,7);rect(fur,7,4,2,5);rect('#ffaaa1',8,5,1,4);
    }else{
      rect(ink,4,1,5,10);rect(ink,5,0,3,2);rect(fur,5,1,3,9);
      rect('#ff91ac',6,2,2,7);
    }
    rect(ink,0,6,7,15);rect(ink,6,8,3,12);rect(ink,9,11,2,7);
    rect(shade,0,7,6,13);rect(shade,6,9,2,10);rect(shade,8,12,2,5);
    rect(fur,0,7,5,12);rect(fur,5,9,3,9);rect(fur,8,12,1,4);
    rect('#fff4db',0,15,8,3);rect('#fff4db',0,17,5,3);
    rect('#ff8777',6,15,2,1);
    rect(ink,3,12,2,4);rect('#ffffff',3,12,1,1);
    rect(ink,0,16,2,1);rect(ink,0,17,1,1);rect(ink,1,18,1,1);
    rect(shirt,0,8,7,2);rect('#fff3bb',0,8,2,1);
    if(fox)rect('#ffce69',4,11,2,1);
    c.restore();
  }
  return canvas;
}
