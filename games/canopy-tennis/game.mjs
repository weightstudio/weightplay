import {create,gesture,hud,position,projectShot,shoot,tick} from './model.mjs?wp-media=487cca87e885165d'
import {createScene} from './scene.mjs?v=97ae2496cfac&wp-media=93ab65786862bce1'

export function start(canvas,opts){
  const s=create(opts)
  const sound=window.WeightPlayAudio.createScope()
  const controller=new AbortController()
  const bind=(target,type,fn)=>target.addEventListener(type,fn,{signal:controller.signal})
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let scene,paused=false,closed=false,frame=0,previous='',last=performance.now(),debt=0
  let drag=null,key=null,inputMode='pointer'
  const arrows=new Set()
  const clear=()=>{drag=key=null;arrows.clear();s.aim=s.queue=null;s.move=null}
  function pause(value){
    // The shared settings popover also reports closing when already closed.
    if(paused===Boolean(value))return
    paused=value
    last=performance.now()
    clear()
    if(value)sound.stop()
  }
  function dispose(){
    if(closed)return
    closed=true
    cancelAnimationFrame(frame)
    controller.abort()
    sound.dispose()
    scene?.dispose()
  }
  function fail(error){
    console.error('Tennis renderer',error)
    dispose()
    queueMicrotask(()=>opts.onError?.())
  }
  const api={dispose,pause,stats:()=>scene?.stats()}
  try{scene=createScene(canvas)}catch(e){fail(e);return api}
  bind(canvas,'webglcontextlost',e=>{e.preventDefault();fail('Context lost')})
  canvas.style.touchAction='none'
  bind(canvas,'pointerdown',e=>{
    if(paused||drag||e.button!==0)return
    inputMode='pointer'
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}
  })
  function aim(e){
    return gesture(e.clientX-drag.x,drag.y-e.clientY,canvas.clientWidth,canvas.clientHeight,e.timeStamp-drag.t)
  }
  function swing(p){
    const firstServe=s.phase==='serve'&&s.me+s.cpu===0
    if(shoot(s,p)&&firstServe)opts.onFirstServe?.()
  }
  bind(canvas,'pointermove',e=>{
    if(drag?.id===e.pointerId&&(!s.queue||s.racket===3))s.aim=projectShot(s,aim(e))
  })
  bind(canvas,'pointerup',e=>{
    if(drag?.id!==e.pointerId)return
    const p=aim(e)
    if(p)swing(p)
    else if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<12){
      const at=scene.pick(e.clientX,e.clientY)
      if(at)position(s,at)
    }
    s.aim=s.queue
    drag=null
  })
  for(const event of ['lostpointercapture','pointercancel'])bind(canvas,event,e=>{
    if(e.pointerId===drag?.id){drag=null;s.aim=s.queue}
  })
  bind(window,'blur',clear)
  function stroke(code,ms){
    const side=code==='KeyA'?-1:code==='KeyD'?1:Number(arrows.has('ArrowRight'))-Number(arrows.has('ArrowLeft'))
    return {x:side*4.3,z:ms>360?-9.3:arrows.has('ArrowDown')?-3.4:-8.6,lift:ms>360}
  }
  bind(window,'keydown',e=>{
    if(paused||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('button,input,select,textarea'))return
    if(e.code.startsWith('Arrow')){
      inputMode='keyboard'
      e.preventDefault();arrows.add(e.code)
      if(!key&&e.code==='ArrowUp')position(s,{x:s.player.x,z:2.8})
    }else if(['Space','KeyA','KeyS','KeyD'].includes(e.code)){
      inputMode='keyboard'
      e.preventDefault()
      if(!key&&!e.repeat)key={code:e.code,t:performance.now()}
    }
  })
  bind(window,'keyup',e=>{
    arrows.delete(e.code)
    if(key?.code!==e.code)return
    swing(stroke(e.code,performance.now()-key.t))
    s.aim=s.queue;key=null
  })
  function draw(now){
    if(closed)return
    const dt=Math.max(0,Math.min(.1,(now-last)/1000))
    last=now
    if(!paused){
      s.reduced=motion.matches
      if(key&&(!s.queue||s.racket===3))s.aim=projectShot(s,stroke(key.code,now-key.t))
      debt+=dt
      while(debt>=1/120){tick(s,1/120);debt-=1/120}
      for(const cue of s.events.splice(0)){
        if(cue==='learned')opts.onTutorialComplete?.()
        else sound.play(cue)
      }
      try{scene.draw(s)}catch(e){fail(e);return}
      const info={...hud(s),inputMode},signature=JSON.stringify(info)
      if(signature!==previous){previous=signature;opts.onHud?.(info)}
      if(s.phase==='end'){
        opts.onEnd?.({win:s.me>s.cpu,me:s.me,cpu:s.cpu,rally:s.best,reason:s.reason,inputMode})
        return
      }
    }
    if(!closed)frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
  return api
}
