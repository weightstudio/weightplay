// Y up, camera in +Z. Caller owns the scene and disposes sun.shadow on exit.
export function skyportLight(THREE,scene) {
  const sky=new THREE.HemisphereLight(0xd7f4ff,0x94a3af,1.95);
  const sun=new THREE.DirectionalLight(0xffdfac,3.05);
  sun.position.set(-7,11,-4);
  sun.castShadow=true;
  const compact=globalThis.matchMedia?.('(pointer:coarse), (max-width:760px)')?.matches;
  const size=compact?512:1024;
  sun.shadow.mapSize.set(size,size);
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:35});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.intensity=.78; sun.shadow.bias=-.0006;
  sun.shadow.normalBias=.025;
  const bounce=new THREE.DirectionalLight(0x96e9ff,1.25);
  bounce.position.set(4,3,6);
  scene.add(sky,sun,bounce);
  return sun;
}

// One small, deterministic grayscale texture. Tint per instance; dispose with the level owner.
export function deckGrain(THREE) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d');
  c.fillStyle='#f9f9f9';c.fillRect(0,0,128,128);
  for(let i=0;i<28;i++){
    const x=3+((i*37)%120),y=(i*79)%126;
    c.fillStyle=i%3===0?'#dedede':'#ececec';
    c.fillRect(x,y,2+i%3,15+i%13);
    c.fillRect(x+1,y+15+i%13,2,10);
  }
  for(const x of [40,86]){
    c.fillStyle='#c3c3c3';c.fillRect(x,0,2,128);
    c.fillStyle='#fff';c.fillRect(x+2,0,2,128);
  }
  c.strokeStyle='#a1a1a1';c.lineWidth=5;c.strokeRect(0,0,128,128);
  c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(4,4,120,120);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}
