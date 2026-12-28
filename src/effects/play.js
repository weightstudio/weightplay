// WeightPlay presentation only. The game owns input, hit tests, timing and rewards.
(() => {
  'use strict';
  if (window.WeightPlayFX || !document.currentScript) return;
  const {family = 'puzzle', kids} = document.currentScript.dataset;
  const gentle = kids === '1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 760px), (pointer: coarse)');
  const limited = () => gentle || small.matches || (navigator.deviceMemory || 8) <= 4;
  const palette = {
    puzzle: ['#69ebce','#fcf4ad'], action: ['#74defb','#ffe297'],
    board: ['#ffc36c','#fffae5'], nature: ['#a8ec78','#fff1a2'],
    race: ['#4ddffe','#ffde61'], magic: ['#c29cff','#adfaff']
  };
  // One vector silhouette per event, with open centres for labels and targets.
  const paths = {
    select: 'M5 34V19L19 5H34M66 5H81L95 19V34M95 66V81L81 95H66M34 95H19L5 81V66',
    locked: 'M22 30L9 50L22 70M78 30L91 50L78 70',
    score: 'M13 55L26 42L13 29L0 42Z M87 55L100 42L87 29L74 42Z M35 13L50 2L65 13 M35 97L50 86L65 97',
    heal: 'M12 27V51M0 39H24M86 46V70M74 58H98M43 10H57M50 3V17',
    hurt: 'M0 24L23 42L5 39L18 61L0 46 M100 54L82 39L95 61L77 58L100 76',
    shield: 'M9 38V19L32 9 M68 9L91 19V38M91 60Q88 79 50 96Q12 79 9 60',
    chain: 'M8 66L0 51L8 36H25M75 64H92L100 49L92 34 M31 10H69M31 90H69',
    slash: 'M6 79Q20 27 92 7L74 18Q26 37 6 79ZM38 88L87 40L70 68Z',
    lightning: 'M21 8L4 51H18L9 88L35 39H19L34 8Z M79 92L96 49H82L91 12L65 61H81L66 92Z',
    frost: 'M4 47H28M16 35V59M7 38L25 56M7 56L25 38 M72 47H96M84 35V59M75 38L93 56M75 56L93 38',
    burst: 'M50 3V21M50 79V97M3 50H21M79 50H97M13 13L29 29M71 71L87 87M13 87L29 71M71 29L87 13',
    defeat: 'M5 26L17 18L25 30L13 38Z M71 31L84 14L96 28L82 43Z M25 72L38 78L32 93L17 85Z M73 63L88 72L78 91L64 76Z',
    reward: 'M11 20L14 33L25 37L14 41L11 55L7 41L0 37L7 33Z M85 45L90 59L99 63L90 68L85 82L81 68L70 63L81 59Z M42 12L50 3L58 12L50 20Z M44 88L50 81L56 88L50 96Z'
  };
  const colours = {heal:'#72f9ae',hurt:'#ff8973',shield:'#66ddff',locked:'#ffbb72',
    reward:'#ffd56b',defeat:'#fc9757',lightning:'#ffe36b',frost:'#9fedff',slash:'#fff2a6'};
  const free = [], active = new Set(), recent = new WeakMap();
  const svgNS = 'http://www.w3.org/2000/svg';
  let emitted = 0, peak = 0;
  function createSlot() {
    const svg = document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox','0 0 100 100');
    svg.setAttribute('preserveAspectRatio','none');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('data-wp-fx','');
    svg.style.cssText='position:fixed;pointer-events:none;overflow:visible;z-index:2140;contain:layout style;user-select:none;margin:0;padding:0;border:0;max-width:none;max-height:none';
    const stroke = (width,colour) => {
      const path = document.createElementNS(svgNS,'path');
      path.setAttribute('fill','none');
      path.setAttribute('stroke',colour);
      path.setAttribute('stroke-width',width);
      path.setAttribute('stroke-linejoin','round');
      path.setAttribute('stroke-linecap','round');
      path.setAttribute('vector-effect','non-scaling-stroke');
      svg.append(path);
      return path;
    };
    return {svg,edge:stroke(3.6,'#10223999'),line:stroke(1.85,'currentColor'),motion:null};
  }
  function release(slot) {
    if (!active.delete(slot)) return;
    slot.motion.oncancel = slot.motion.onfinish = null;
    slot.motion.cancel();
    slot.motion = slot.anchor = null;
    slot.svg.remove();
    free.push(slot);
  }
  function reset() {
    active.forEach(release);
  }
  function emit(anchor,kind='select',opt={}) {
    if (!anchor?.isConnected || !document.body || document.hidden || !Object.hasOwn(paths,kind)
      || !Element.prototype.animate || anchor.closest('[hidden],[inert],[data-wp-feedback-paused]')) return false;
    const now=performance.now(), prior=recent.get(anchor);
    if (prior && prior.kind===kind && now-prior.at < (opt.quiet?220:72)) return false;
    const cap=limited()?4:8;
    const rank=opt.strong?3:opt.quiet?0:kind==='select'?1:2;
    let victim;
    for (const slot of active) {
      if (slot.anchor===anchor && slot.kind===kind && opt.x==null) { victim=slot; break; }
      if (active.size>=cap && slot.rank<rank && (!victim || slot.rank<victim.rank)) victim=slot;
    }
    if (active.size>=cap && !victim) return false;
    const r=opt.rect??anchor.getBoundingClientRect();
    if (!r.width || !r.height || r.right<=0 || r.bottom<=0 || r.x>=innerWidth || r.y>=innerHeight) return false;
    const x=r.left+r.width*(opt.x??.5), y=r.top+r.height*(opt.y??.5);
    if (!Number.isFinite(x+y)) return false;
    const border=kind==='select'||kind==='locked';
    const extent=Math.min(144,Math.max(22,opt.size??Math.min(95,r.width+9)));
    const w=border?Math.min(192,r.width+6):extent;
    const h=border?Math.min(84,r.height+6):opt.size?extent:Math.min(extent,Math.max(27,r.height+8));
    if (victim) release(victim);
    const slot=free.pop()||createSlot(), {svg,edge,line}=slot;
    const [base,high]=palette[family]||palette.puzzle;
    const colour=opt.color || colours[kind] || (opt.strong?high:base);
    edge.setAttribute('d',paths[kind]);line.setAttribute('d',paths[kind]);
    line.setAttribute('stroke',colour);
    line.setAttribute('stroke-width',opt.strong?'2.5':'1.85');
    svg.setAttribute('data-wp-fx',kind);
    Object.assign(svg.style,{left:x-w/2+'px',top:y-h/2+'px',width:w+'px',height:h+'px'});
    const still=reduced.matches||opt.still;
    const rise=kind==='heal'||kind==='reward'||kind==='score';
    const end=gentle?1.08:border?1.06:opt.strong?1.38:1.18;
    const start=border?.98:gentle?.89:.76;
    const frames=still?[{opacity:.9},{opacity:0}]:[
      {opacity:.68,transform:'scale('+start+')'},
      {opacity:1,transform:'scale(1)',offset:.26},
      {opacity:0,transform:'translateY('+(rise?(gentle?-4:-8):0)+'px) scale('+end+')'}
    ];
    (anchor.closest('dialog[open]')||document.body).append(svg);
    slot.anchor=anchor;slot.kind=kind;slot.rank=rank;
    slot.motion=svg.animate(frames,{duration:still?115:border?162:opt.strong?390:285,easing:'cubic-bezier(.19,.67,.36,1)'});
    active.add(slot);emitted++;peak=Math.max(peak,active.size);
    recent.set(anchor,{kind,at:now});
    slot.motion.oncancel=slot.motion.onfinish=()=>release(slot);
    return true;
  }
  // Canvas effects consume normalized age from the owning game's clock.
  // Four or eight tapered glints in one fill, no canvas allocation or blur.
  function glints(ctx,x,y,radius,age,colour='#fff3b4',strong=false) {
    if (!Number.isFinite(x+y+radius+age)||radius<=0||age<0||age>=1) return;
    const still=reduced.matches, n=limited()||still?4:strong?12:8;
    const t=still?.36:age, r=radius*(.58+.54*(1-(1-t)**3));
    ctx.save();ctx.translate(x,y);ctx.rotate(.34);ctx.fillStyle=colour;
    ctx.globalAlpha*=Math.min(.9,1.45*(1-age));
    ctx.beginPath();
    for(let i=0;i<n;i++){
      const h=radius*(i%2?.11:.2)*(1-.6*t);
      ctx.moveTo(r-h,0);ctx.lineTo(r,-h*.36);ctx.lineTo(r+h*1.23,0);ctx.lineTo(r,h*.36);
      ctx.closePath();ctx.rotate(Math.PI*2/n);
    }
    ctx.fill();ctx.restore();
  }
  // One overlay per requested contact. A scene change invalidates scheduled taps.
  // A single observer on the current header, never on the playfield or whole document.
  const values=new WeakMap();
  let frame=0, pending=0, scene, header, generation=0, pressFrame=0;
  const tracked='[data-wp-frame-stat],.hud-stat,.stat,[data-stat],.hud-item,.battle-stat';
  const meters='[data-wp-frame-info],.battle-hud,.game-hud,.hud,#hud,.stats,.scoreboard,.status-bar,.battle-heading,.battle-stats,.hud-bar,.battle-head-info,.battle-header-state';
  const observer=new MutationObserver(()=>{
    if (!pending && !document.hidden) pending=requestAnimationFrame(()=>{pending=0;read(false)});
  });
  function read(initial) {
    if (!header?.isConnected || document.hidden) return;
    const labels=header.querySelectorAll(tracked);
    const nodes=labels.length?labels:header.children;
    for(let i=0;i<Math.min(nodes.length,10);i++){
      const node=nodes[i];
      if(node.matches('button,nav,script,style,canvas,[hidden]'))continue;
      const str=node.textContent.trim();
      if (!str||str.length>70||/\d[:：]\d/.test(str)) continue;
      const number=str.replace(/[,，]/g,'').match(/\d+/)?.[0];
      if(number==null)continue;
      const n=Number(number),old=values.get(node);
      values.set(node,n);
      if(initial||old===undefined||old===n)continue;
      const key=(node.id+' '+node.className+' '+(node.querySelector('[id]')?.id||'')).toLowerCase();
      if (/time|clock|timer|duration|countdown|elapsed|speed|fps/.test(key))continue;
      let kind;
      if(/health|lives|heart|(^|\W)hp|playerhp/.test(key))kind=n>old?'heal':'hurt';
      else if(/shield|guard|armor/.test(key))kind=n>old?'shield':'hurt';
      else if(n<old)continue;
      else if(/combo|chain/.test(key))kind='chain';
      else if(/coin|gold|money|gem|loot|star/.test(key))kind='reward';
      else kind='score';
      emit(node,kind,{quiet:true});
    }
  }
  function connect(root,screen) {
    generation++;
    cancelAnimationFrame(pressFrame);
    reset();observer.disconnect();cancelAnimationFrame(pending);cancelAnimationFrame(frame);pending=frame=0;
    scene=root;header=null;
    if (!root || screen==='main'||document.hidden)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      header=root.querySelector('[data-wp-frame-info]')||root.querySelector(meters);
      if (header && !header.childElementCount && !header.textContent.trim()) header=root.querySelector('.battle-heading,.hud,.battle-stats');
      if (header) {
        read(true);
        observer.observe(header,{subtree:true,characterData:true,childList:true});
      }
      if(screen==='battle'||screen==='stage'){
        const target=screen==='stage'?root.querySelector('.wp-stage-centered,.stage-card.is-selected'):header?.querySelector(tracked)||header?.firstElementChild;
        if(!emit(target,'select',{quiet:true}) && screen==='battle'){
          const label=root.querySelector('#battleTitle,.battle-heading,#stageLabel,.battle-title,[data-wp-frame-title],h2');
          if(!emit(label,'select',{quiet:true})){
            const action=root.querySelector('.wp-action-guide-target,button:not(:disabled).is-next,#chooseDogBtn');
            emit(action,'select',{quiet:true});
          }
        }
      }
    });
  }
  const legacy=new MutationObserver(()=>{
    if(document.querySelector('[data-wp-frame]')){legacy.disconnect();return;}
    const battle=document.querySelector('#battleScreen:not([hidden]),[data-screen="battle"]:not(body):not([hidden]),#battle:not([hidden])');
    if(battle!==scene)connect(battle,battle?'battle':'main');
  });
  function start(){
    if(!document.querySelector('[data-wp-frame]')){
      legacy.observe(document.body,{attributes:true,attributeFilter:['data-screen']});
      document.querySelectorAll('#battleScreen,#battle,[data-screen="battle"]:not(body)').forEach(n=>legacy.observe(n,{attributes:true,attributeFilter:['hidden']}));
    }
    const root=document.querySelector('[data-wp-frame-scene="battle"]:not([hidden]),[data-screen="battle"]:not([hidden])');
    if(!scene)connect(root||document.body,root?'battle':'custom');
  }
  window.addEventListener('weightplay:screen-change',({detail})=>{
    legacy.disconnect();
    if(detail?.release||!detail?.screen) connect(null);
    else connect(detail.node,detail.screen);
  });
  document.addEventListener('visibilitychange',()=>document.hidden?connect(null):start());
  window.addEventListener('pagehide',()=>{legacy.disconnect();connect(null)});
  window.addEventListener('pageshow',event=>{if(event.persisted)start()});
  for(const name of ['scroll','resize'])window.addEventListener(name,reset,{passive:true,capture:true});
  reduced.addEventListener?.('change',reset);
  document.addEventListener('animationstart',event=>{
    if(event.animationName==='wp-result-get-enter')emit(event.target,'reward',{strong:true});
    else if(event.animationName==='wp-result-card-enter'){
      const icon=event.target.querySelector('[data-wp-result-get-icon],.result-stars,.result-reward,.result-art img');
      if(icon)emit(icon,'select');
    }
  });
  // Acknowledge the selected control only. Never infer damage or a successful
  // purchase from a pointer or use the pointer as a combat contact coordinate.
  document.addEventListener('click',event=>{
    const el=event.target.closest?.('button,[role="button"],[role="gridcell"],[role="tab"]');
    if(!el || el.closest('[data-wp-settings],[data-wp-return],.wp-choice-panel,[data-wp-frame-scene="main"],.wp-frame-settings,nav a') ||
      el.matches(':disabled,[disabled],[data-wp-main-start]'))return;
    const epoch=generation,locked=el.matches('[aria-disabled="true"],.locked,.is-locked');
    // Card and grid renderers replace the tapped node during the same event.
    // Snapshot only these controls, before their handlers rebuild the board.
    const rect=el.matches('.playing-card,.logic-cell,.signal-btn,[role="gridcell"]') ? el.getBoundingClientRect() : null;
    cancelAnimationFrame(pressFrame);
    pressFrame=requestAnimationFrame(()=>{
      if(epoch!==generation||el.closest('[hidden],[inert]'))return;
      if(!el.isConnected){
        if(rect)emit(document.body,locked?'locked':'select',{rect,quiet:true});
        return;
      }
      if(!header && !scene && !document.querySelector('[data-wp-frame]'))connect(document.body,'custom');
      const rejected=locked||el.matches('.wrong,.is-wrong,.invalid,.is-invalid');
      const matched=el.matches('.matched,.is-matched,.correct,.is-correct');
      emit(el,rejected?'locked':matched?'reward':'select');
    });
  },true);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
  window.WeightPlayFX=Object.freeze({emit,reset,glints,limited,stats:()=>({active:active.size,peak,emitted,observing:!!header})});
})();

