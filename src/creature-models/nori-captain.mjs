// ImageGen parts based on the existing Bubble Fin Nori art. Boxes are in
// atlas pixels, with a transparent edge around each joint for clean rotations.
const parts = {
  head: [9, 13, 253, 228], torso: [269, 21, 230, 211],
  arm: [531, 32, 218, 202], foot: [53, 266, 148, 230],
  tail: [263, 296, 238, 174], vial: [593, 293, 88, 170],
};
const poses = {
  sample: [0.12, -1.34, .18, 4, .19], net: [-.10, -1.81, -.13, 1, -.25],
  culture: [-.12, -1.62, -.14, 9, .30], divert: [.14, -1.18, .14, 4, -.34],
  anchor: [.15, -.63, .12, 1, -.25], watch: [.08, -.38, .20, 2, -.15],
  worry: [-.10, -.46, -.21, 0, -.24], cheer: [-.08, -1.52, -.11, 16, .34],
};

export function mountCaptain(host, reducedMotion, paused, className='reef-captain') {
  const canvas = document.createElement('canvas');
  canvas.className = className;
  canvas.width = 200;
  canvas.height = 208;
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return { act() {}, dispose() {}, get ready() { return false; } };
  const atlas = new Image();
  let fallback = false;
  let animation = 0, previous = 0, elapsed = 0, pose = null, ready = false;
  const piece = (name, x, y, width, height) => ctx.drawImage(atlas, ...parts[name], x, y, width, height);
  const joint = (x, y, angle, mirror, draw) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (mirror) ctx.scale(-1, 1);
    draw();
    ctx.restore();
  };
  function paint(strength = 0) {
    if (!ready) return;
    if (fallback) {
      ctx.clearRect(0,0,200,208);
      const size=184/Math.max(atlas.naturalWidth,atlas.naturalHeight);
      const w=atlas.naturalWidth*size,h=atlas.naturalHeight*size;
      ctx.drawImage(atlas,100-w/2,202-h,w,h);
      return;
    }
    const [lean, arm, nod, lift, tail] = pose ?? [0, 0, 0, 0, 0];
    const still = reducedMotion();
    const amount = still ? strength * .38 : strength;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(100, 116 - (still ? 0 : lift * amount));
    ctx.rotate(lean * amount);
    joint(-29, 25, tail * amount, false, () => piece('tail', -56, -22, 72, 49));
    joint(-20, 36, -.09 * amount, false, () => piece('foot', -17, -5, 32, 48));
    joint(17, 36, .12 * amount, true, () => piece('foot', -17, -5, 32, 48));
    joint(-31, -7, .27 + arm * amount * (pose === poses.cheer ? .93 : .38), true,
      () => piece('arm', -12, -9, 49, 44));
    piece('torso', -44, -25, 88, 74);
    joint(30, -8, -.12 + arm * amount, false, () => {
      piece('arm', -10, -8, 53, 46);
      if (pose === poses.sample || pose === poses.culture) piece('vial', 23, 6, 20, 37);
    });
    joint(0, -22, nod * amount, false, () => piece('head', -58, -79, 116, 100));
    ctx.restore();
    // Keep the sample readable even when the vial passes behind the goggles.
    if (!still && (pose===poses.sample || pose===poses.culture)) {
      ctx.strokeStyle='#bafff6';
      ctx.lineWidth=3;
      for(const [x,y,size] of [[173,76,6],[184,58,4],[166,43,3]]){
        ctx.strokeRect(x,y-23*amount,size*amount,size*amount);
      }
    }
  }
  function tick(now) {
    if (!paused()) elapsed += Math.min(45, now - previous);
    previous = now;
    const duration = reducedMotion() ? 310 : 730;
    if (elapsed >= duration) {
      pose = null;
      animation = 0;
      delete canvas.dataset.pose;
      paint();
      return;
    }
    const progress = elapsed / duration;
    const strength = reducedMotion() ? 1 : Math.sin(Math.PI * Math.min(1, progress * 1.1));
    paint(strength);
    animation = requestAnimationFrame(tick);
  }
  atlas.onload = () => {
    ready = true;
    host.append(canvas);
    paint();
  };
  atlas.onerror = () => {
    atlas.onerror = null;
    fallback = true;
    atlas.src = '/assets/weightplay-character-bubble-fin-otter-block-v1.webp?v=c549a817ad8f&wp-media=52d8e0ad11f87021';
  };
  atlas.src = '/assets/nori-joints.webp?v=1e0fb940f32f&wp-media=f3c1f86ea87f3363';
  return {
    act(name) {
      cancelAnimationFrame(animation);
      pose = poses[name];
      if (!pose) return;
      canvas.dataset.pose = name;
      previous = performance.now();
      elapsed = 0;
      paint(reducedMotion() ? 1 : .18);
      animation = requestAnimationFrame(tick);
    },
    get ready() { return ready; },
    dispose() {
      cancelAnimationFrame(animation);
      atlas.onload = atlas.onerror = null;
      ready = false;
      canvas.remove();
    },
  };
}
