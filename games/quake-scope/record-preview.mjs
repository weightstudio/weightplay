import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, sep} from 'node:path';
import {loadTestBrowserRuntime} from '../../scripts/lib/test-browser-runtime.mjs?wp-media=fff1873ddec58b00';
import {installLocalTestNetworkPolicy, localTestBrowserArgs, localTestOrigin} from '../../scripts/local-test-network-policy.mjs?wp-media=fff1873ddec58b00';
import {stages} from './stages.mjs?wp-media=fff1873ddec58b00';

const origin = localTestOrigin();
const output = resolve(process.env.QUAKE_TEST_OUTPUT || '.');
assert(realpathSync(output).startsWith(realpathSync(tmpdir()) + sep), 'Use the owned temporary directory');
const {playwright, executablePath} = await loadTestBrowserRuntime();
const ffmpeg = process.env.WEIGHTPLAY_FFMPEG_EXECUTABLE || 'ffmpeg';
const browser = await playwright.chromium.launch({executablePath,args:[...localTestBrowserArgs,'--use-angle=metal','--enable-gpu']});
let context;
const errors = [];
const capture = join(output, 'quake-scope-raw.webm');
const delivery = join(output, 'quake-scope-battle.webm');
const snapshots = join(output, 'preview-frames');
try {
  context = await browser.newContext({viewport:{width:528,height:710},hasTouch:true,deviceScaleFactor:1,serviceWorkers:'block'});
  await installLocalTestNetworkPolicy(context);
  await context.route('**/*',route => new URL(route.request().url()).origin === origin ? route.fallback() : route.abort());
  // Seed only isolated local progression so the real Stage rail can open station 6.
  await context.addInitScript(() => localStorage.setItem('weightplay.quake-scope.v1',
    JSON.stringify({schema:1,lesson:true,stars:{1:3,2:3,3:3,4:3,5:3},kit:'stock',brass:false})));
  const page = await context.newPage();
  page.on('pageerror',error => errors.push(error.message));
  await page.goto(origin + '/en/games/quake-scope/index.html?preview=1');
  await page.locator('#startBtn').click();
  await page.locator('#stageRail button[data-stage="6"]').click();
  await page.locator('#world canvas').waitFor();
  const state = () => page.locator('#world').evaluate(el => ({
    coordinates: JSON.parse(el.dataset.coordinates), stage:Number(el.dataset.stage),
    samples:JSON.parse(el.dataset.samples), filter:el.dataset.filter, time:Number(el.dataset.time),
  }));
  const tap = (coordinates,x,z) => {
    const [left,right,top,bottom] = coordinates;
    return page.touchscreen.tap(left.x+(right.x-left.x)*(x+3)/6,top.y+(bottom.y-top.y)*(z+3)/6);
  };
  const before = await state();
  assert.equal(before.stage,6);
  await page.evaluate(() => {
    const stream = document.querySelector('#world canvas').captureStream(30);
    const recorder = new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:1700000});
    const chunks = [];
    globalThis.quakeCapture = new Promise((done,fail) => {
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onerror = event => { stream.getTracks().forEach(track => track.stop()); fail(event.error); };
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        const reader = new FileReader();
        reader.onerror = () => fail(reader.error);
        reader.onload = () => done(String(reader.result).split(',')[1]);
        reader.readAsDataURL(new Blob(chunks,{type:recorder.mimeType}));
      };
      recorder.start();
      setTimeout(() => recorder.stop(),6400);
    });
  });
  const source = stages[5].sources[0];
  await page.locator('#band').click();
  await tap(before.coordinates,source.x-1.48,source.z);
  await page.waitForFunction(() => JSON.parse(document.querySelector('#world').dataset.samples)[0]>=1);
  const middle = await state();
  await tap(middle.coordinates,source.x-1.82,source.z-.54);
  await page.waitForFunction(() => Number(document.querySelector('#world').dataset.time)>2);
  await tap(middle.coordinates,source.x-1.58,source.z+.68);
  await page.waitForFunction(() => Number(document.querySelector('#world').dataset.time)>3.75);
  await tap(middle.coordinates,source.x+1.75,source.z+.08);
  await page.waitForFunction(() => JSON.parse(document.querySelector('#world').dataset.samples)[0]>=2);
  const after = await state();
  const encoded = await page.evaluate(() => globalThis.quakeCapture);
  assert(middle.samples[0] > before.samples[0] && after.samples[0] > middle.samples[0]);
  assert(after.time-before.time<6.4 && middle.filter==='a');
  writeFileSync(capture,Buffer.from(encoded,'base64'));
  execFileSync(ffmpeg,['-y','-v','error','-i',capture,'-an','-vf',
    'crop=min(iw\\,ih):min(iw\\,ih),scale=480:480:flags=lanczos,fps=25','-c:v','libvpx-vp9','-b:v','0','-crf','29',delivery]);
  assert(statSync(delivery).size<1_000_000);
  mkdirSync(snapshots,{recursive:true});
  for (const seconds of [.28,1.25,3.25,5.05]) {
    execFileSync(ffmpeg,['-y','-v','error','-ss',String(seconds),'-i',delivery,
      '-frames:v','1','-threads','1',join(snapshots,seconds+'.png')]);
  }
  await page.route(origin+'/__quake_video.webm',route => route.fulfill({path:delivery,contentType:'video/webm'}));
  await page.route(origin+'/__quake_video',route => route.fulfill({
    body:'<!doctype html><video controls muted playsinline></video>',contentType:'text/html',
  }));
  await page.goto(origin+'/__quake_video');
  const playback = await page.evaluate(async () => {
    const video = document.querySelector('video');
    video.src = '/__quake_video.webm';
    await video.play();
    await new Promise((done,fail) => {
      const deadline = setTimeout(() => fail(Error('Playback timed out')),12000);
      video.addEventListener('ended',() => {clearTimeout(deadline);done();},{once:true});
    });
    return {rate:video.playbackRate, duration:video.duration, width:video.videoWidth,height:video.videoHeight,
      frames:video.getVideoPlaybackQuality().totalVideoFrames,dropped:video.getVideoPlaybackQuality().droppedVideoFrames};
  });
  assert.equal(playback.rate,1);
  assert(playback.duration>=5 && playback.duration<=8 && playback.width===480 && playback.height===480);
  assert.deepEqual(errors,[]);
  const result = {stage:6,before,middle,after,playback,bytes:statSync(delivery).size,delivery,errors};
  writeFileSync(join(output,'preview.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify(result));
} finally {
  await context?.close();
  await browser.close();
}
