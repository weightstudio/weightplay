import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {loadTestBrowserRuntime} from '../../scripts/lib/test-browser-runtime.mjs?wp-media=d6d10112172c1ae8';
import {installLocalTestNetworkPolicy,localTestBrowserArgs,localTestOrigin} from '../../scripts/local-test-network-policy.mjs?wp-media=d6d10112172c1ae8';

const origin = localTestOrigin();
const output = process.env.BOX_CLEARANCE_VIDEO_WORK;
if (!output) throw new Error('Provide the task-owned temporary recording directory');
const {playwright,executablePath} = await loadTestBrowserRuntime();
const browser = await playwright.chromium.launch({executablePath,args:[...localTestBrowserArgs,'--use-angle=metal','--enable-gpu']});
let context;
try {
  context = await browser.newContext({viewport:{width:480,height:765},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'block'});
  await installLocalTestNetworkPolicy(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror',error => errors.push(error.message));
  await context.addInitScript(() => {
    const stars = Object.fromEntries(Array.from({length:30},(_,i)=>[i+1,3]));
    localStorage.setItem('weightplay.box-clearance.v1',JSON.stringify({schema:1,lesson:1,stars,kit:'base',brass:false}));
  });
  await page.goto(origin+'/en/games/box-clearance/index.html?preview=1');
  await page.locator('#startBtn:not([disabled])').tap();
  await page.locator('[data-stage-index="30"]').tap();
  await page.locator('#world canvas').waitFor();
  const history = [];
  const clip = page.evaluate(() => {
    const stream = document.querySelector('#world canvas').captureStream(30);
    const recorder = new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:930000});
    return new Promise(resolve => {
      const chunks = [];
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1]);
        reader.readAsDataURL(new Blob(chunks,{type:'video/webm'}));
      };
      recorder.start();
      setTimeout(() => recorder.stop(),6540);
    });
  });
  const seen = new Set();
  const started = Date.now();
  let score = '', aimed = false;
  while (Date.now()-started < 6400) {
    const p = await page.evaluate(() => {
      const marker = document.querySelector('#landingMarker');
      return {
        phase:document.querySelector('#pitch').dataset.stagePhase,
        target:marker.hidden ? null : marker.getBoundingClientRect().toJSON(),
        leftClosed:document.querySelector('#left').dataset.closed==='true',
        score:document.querySelector('#score').textContent,
      };
    });
    if (p.phase !== history.at(-1)?.phase) {
      history.push({atMs:Date.now()-started,phase:p.phase,score:p.score});
      if (p.phase==='hold') aimed = false;
    }
    if (p.target) {
      const x = p.target.x+p.target.width/2, y = p.target.y+p.target.height/2;
      const key = p.phase+':'+Math.round(x);
      if (!seen.has(key)) {
        seen.add(key);
        await page.touchscreen.tap(x,y);
      }
    }
    if (p.phase==='hold' && !aimed) {
      await page.locator(p.leftClosed ? '#right' : '#left').tap();
      aimed = true;
    }
    score = p.score;
    await page.waitForTimeout(33);
  }
  assert(history.some(p=>p.phase==='rebound'),'Clip needs a real second ball');
  assert.notEqual(score.split(' / ')[0],'0','A clearance must be visible by the end');
  const raw = join(output,'box-raw.webm'), delivery = join(output,'box-clearance-battle.webm');
  writeFileSync(raw,Buffer.from(await clip,'base64'));
  execFileSync(process.env.WEIGHTPLAY_FFMPEG_EXECUTABLE ?? 'ffmpeg',[
    '-nostdin','-hide_banner','-loglevel','error','-y','-i',raw,
    '-vf',"crop='min(iw,ih)':'min(iw,ih)',scale=480:480:flags=lanczos,fps=25",
    '-an','-c:v','libvpx-vp9','-crf','30','-b:v','0','-pix_fmt','yuv420p',delivery,
  ]);
  const player = origin+'/__local-test-preview/box-clearance-player';
  const media = origin+'/__local-test-preview/box-clearance.webm';
  await page.route(player,request=>request.fulfill({contentType:'text/html',body:'<!doctype html><title>Local box clearance preview</title><video muted playsinline></video>'}));
  await page.route(media,request=>request.fulfill({contentType:'video/webm',path:delivery}));
  await page.goto(player);
  const playback = await page.evaluate(async url => {
    const video = document.querySelector('video');
    video.src = url;
    video.playbackRate = 1;
    await video.play();
    await new Promise((resolve,reject) => {
      const timer = setTimeout(()=>reject(Error('Video did not reach its end')),12000);
      video.addEventListener('ended',()=>{clearTimeout(timer);resolve();},{once:true});
    });
    const quality = video.getVideoPlaybackQuality();
    return {duration:video.duration,time:video.currentTime,width:video.videoWidth,height:video.videoHeight,
      rate:video.playbackRate,frames:quality.totalVideoFrames,dropped:quality.droppedVideoFrames};
  },media);
  assert(playback.duration>=5 && playback.duration<=8 && playback.width===480 && playback.height===480);
  assert.equal(playback.rate,1);
  assert.equal(playback.time,playback.duration);
  assert.deepEqual(errors,[]);
  const size = statSync(delivery).size;
  assert(size<1000000);
  const result = {round:31,isolatedStagePrerequisite:true,history,score,size,playback,
    sha256:createHash('sha256').update(readFileSync(delivery)).digest('hex')};
  writeFileSync(join(output,'preview-verification.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
} finally {
  await context?.close();
  await browser.close();
}
