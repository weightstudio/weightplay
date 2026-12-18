import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, sep} from 'node:path';
import {loadTestBrowserRuntime} from '../../scripts/lib/test-browser-runtime.mjs?wp-media=aa679c7aece0fd5a';
import {installLocalTestNetworkPolicy, localTestBrowserArgs, localTestOrigin} from '../../scripts/local-test-network-policy.mjs?wp-media=aa679c7aece0fd5a';
import {routes} from './copy.mjs?wp-media=aa679c7aece0fd5a';

const output = resolve(process.env.TREAD_TEST_OUTPUT || '.');
assert(output.startsWith(resolve(tmpdir()) + sep), 'Provide TREAD_TEST_OUTPUT in the task temporary directory');
const origin = localTestOrigin();
const mode = process.argv[2] ?? 'sample';
const {playwright, executablePath} = await loadTestBrowserRuntime();
const browser = await playwright.chromium.launch({executablePath,args:[...localTestBrowserArgs,'--use-angle=metal','--enable-gpu']});
const report = {mode,errors:[],missing:[],checks:[],pictures:[]};
const SAVE = 'weightplay.tread-bench.v1';
let context;

async function open(options = {}) {
  await context?.close();
  const [width,height] = options.size ?? [390,844];
  context = await browser.newContext({
    viewport:{width,height},hasTouch:width < 600,isMobile:width < 600,deviceScaleFactor:1,
    reducedMotion:options.reduced ? 'reduce' : 'no-preference',serviceWorkers:'block',
  });
  await installLocalTestNetworkPolicy(context);
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    return ['http:','https:'].includes(url.protocol) && url.origin !== origin ? route.abort() : route.fallback();
  });
  if (options.stage > 1 || options.diamonds) {
    const stars = Object.fromEntries(Array.from({length:(options.stage ?? 1)-1},(_,i) => [i+1,3]));
    await context.addInitScript(({key,stars,diamonds}) => {
      if (!localStorage.getItem(key) && Object.keys(stars).length) {
        localStorage.setItem(key,JSON.stringify({schema:1,stars,lesson:1,kit:'stock'}));
      }
      if (diamonds && !localStorage.getItem('weightplayWallet')) {
        localStorage.setItem('weightplayWallet',JSON.stringify({schema:2,diamonds}));
      }
    },{key:SAVE,stars,diamonds:options.diamonds ?? 0});
  }
  const page = await context.newPage();
  page.on('pageerror',error => report.errors.push(error.message));
  page.on('response',response => {
    if (response.status() >= 400 && new URL(response.url()).origin === origin) {
      const path = new URL(response.url()).pathname;
      if (!report.missing.includes(path)) report.missing.push(path);
    }
  });
  return page;
}
async function picture(page, key) {
  const path = join(output,key + '.png');
  await page.screenshot({path,animations:'disabled'});
  report.pictures.push({key,path,viewport:page.viewportSize()});
}
async function click(page, selector) {
  await page.locator(selector).first().click({timeout:6500});
}
async function visible(page, kind, locale = 'en', stage = 1) {
  const dir = routes[locale];
  if (kind === 'lobby') {
    await page.goto(origin + '/' + dir + '/?preview=1');
    const card = page.locator('.upcoming-game-card[data-game-id="tread-bench"]').first();
    await card.scrollIntoViewIfNeeded({timeout:14000});
    const image = card.locator('img').first();
    const source = await image.evaluate(async node => {
      await node.decode();
      return {path:new URL(node.currentSrc).pathname,w:node.naturalWidth,h:node.naturalHeight};
    });
    assert(source.w && source.w === source.h);
    await picture(page,page.viewportSize().width + '-lobby');
    await card.click();
    await page.waitForURL(url => url.pathname==='/' + dir + '/games/tread-bench/index.html');
  } else {
    await page.goto(origin + '/' + dir + '/games/tread-bench/?preview=1');
  }
  assert.equal(await page.locator('html').getAttribute('lang'),locale);
  assert.equal(await page.locator('html').getAttribute('dir'),locale === 'ar' ? 'rtl' : 'ltr');
  await page.waitForFunction(() => !document.querySelector('#startBtn').disabled);
  if (kind === 'lobby') await picture(page,page.viewportSize().width + '-main');
  await click(page,'#startBtn');
  if (kind === 'lobby') await picture(page,page.viewportSize().width + '-stage');
  await click(page,'#stageRail button[data-stage="' + stage + '"]');
  await page.locator('#world canvas').waitFor();
}
async function instruments(page) {
  return page.locator('#battleLive').evaluate(el => {
    const byId = id => el.querySelector('#' + id);
    const zone = byId('zone'), track = byId('load');
    const format = ch => '٠١٢٣٤٥٦٧٨٩'.indexOf(ch);
    const number = id => Number(document.querySelector('#' + id).textContent.replace(/[٠-٩]/g,ch => format(ch)));
    return {lo:parseFloat(zone.style.left), width:parseFloat(zone.style.width),
      section:byId('sectionNumber').textContent, current:track.valueAsNumber,
      load:number('loadValue'), heat:number('heatValue'), wear:100-number('treadValue'),
      air:Number(document.querySelector('#airMeter').value), mist:!byId('mist').disabled,
      fan:!byId('fan').hidden,sampling:byId('bay').dataset.sampling === 'true',
      progress:byId('sampler').value, lesson:Boolean(byId('lessonHost').querySelector('.wp-action-guide')),
      finished:!document.querySelector('#resultPanel').hidden};
  });
}
async function move(page, target) {
  const box = await page.locator('#load').boundingBox();
  assert(box && box.height >= 43, 'Slider is reachable');
  const x = box.x + 12 + (box.width-24)*target/100;
  const y = box.y + box.height/2;
  if (page.viewportSize().width < 600) await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
}
async function play(page, label, options = {}) {
  const start = Date.now();
  let inputs = 0, fanMoves = 0, mistMoves = 0, fanDown = false, maxHeat = 0;
  let state = await instruments(page);
  const initial = state;
  while (!state.finished && Date.now() - start < 45500) {
    const target = Math.round(state.lo + state.width * .28);
    if (Math.abs(state.current-target) >= 2) {
      await move(page,target);
      inputs++;
    }
    if (options.mist && state.mist && state.heat >= 48) {
      await click(page,'#mist');
      mistMoves++;
    }
    const wantsFan = options.fan !== false && state.fan && state.heat > (fanDown ? 47 : 55) && state.air > .3;
    if (wantsFan !== fanDown) {
      if (wantsFan) {
        await page.locator('#load').focus();
        await page.keyboard.down('Space');
        fanMoves++;
      } else await page.keyboard.up('Space');
      fanDown = wantsFan;
    }
    maxHeat = Math.max(maxHeat,state.heat);
    await page.waitForTimeout(110);
    state = await instruments(page);
  }
  if (fanDown) await page.keyboard.up('Space');
  assert(state.finished,label + ': test did not finish');
  const result = await page.locator('#resultText').innerText();
  const outcome = await page.locator('#resultCard').getAttribute('data-outcome');
  const observation = {label,result,outcome,inputs,fanMoves,mistMoves,maxHeat,initialHeat:initial.heat,finalWear:state.wear};
  report.checks.push(observation);
  if (options.expect !== false) assert.equal(outcome,'win',JSON.stringify(observation));
  console.log(JSON.stringify(observation));
  return observation;
}
async function matrix() {
  const wanted = process.argv.slice(3).map(Number);
  for (const size of [[390,844],[320,568],[612,876],[844,390],[1280,720]]) {
    if (wanted.length && !wanted.includes(size[0])) continue;
    const page = await open({size,reduced:size[0]===844,diamonds:size[0]===390 ? 16 : 0});
    const locale = size[0]===320 ? 'ar' : 'zh-Hant';
    await visible(page, size[0]===390||size[0]===1280 ? 'lobby' : 'direct',locale);
    const before = await instruments(page);
    await move(page,3);
    await page.waitForTimeout(660);
    const same = await instruments(page);
    assert.equal(same.lesson,true);
    assert.equal(same.section,before.section);
    assert.equal(same.wear,0);
    await picture(page,size[0]+'-lesson');
    await move(page,48);
    await page.waitForFunction(() => !document.querySelector('#lessonHost .wp-action-guide'));
    await picture(page,size[0]+'-battle');
    await click(page,'#battleBack');
    await picture(page,size[0]+'-pause');
    const held = await instruments(page);
    await page.waitForTimeout(600);
    assert.equal((await instruments(page)).progress,held.progress,'Pause stops sampling');
    await click(page,'#dialogActions button');
    await play(page,size[0]+'-win');
    await picture(page,size[0]+'-result');
    if (size[0]===390) {
      for(let stage=2;stage<=5;stage++){
        await click(page,'#resultNext');
        await play(page,'earned-'+stage);
      }
      await click(page,'#resultMap');
      await click(page,'#workshopTab');
      await picture(page,'390-workshop');
      await click(page,'#kits .kit:nth-child(2) button');
      await page.waitForFunction(key => JSON.parse(localStorage.getItem(key)).kit==='valve',SAVE);
      await click(page,'#kits .kit:last-child button');
      await picture(page,'390-buy');
      await click(page,'#dialogActions button:first-child');
      const balance = () => page.evaluate(() => window.WeightPlayWallet.read().diamonds);
      assert.equal(await balance(),16);
      await click(page,'#kits .kit:last-child button');
      await click(page,'#dialogActions button:last-child');
      await page.locator('#dialog').waitFor({state:'hidden'});
      assert.equal(await balance(),8);
      await page.reload();
      await click(page,'#startBtn');
      await click(page,'#stageRail button[data-stage="6"]');
      const warm = await instruments(page);
      assert(warm.air <= 5.5 && warm.air > 5);
      const cool = await play(page,'earned-valve-6');
      assert(cool.fanMoves > 0);
      await picture(page,'390-valve-result');
    }
  }
}
async function samples() {
  for (const stage of [6,10,15,20,25,30,31,35,40,45,50,55,60]) {
    const page = await open({stage});
    await visible(page,'direct','en',stage);
    if (stage === 6) {
      const passive = await instruments(page);
      await page.waitForTimeout(1200);
      const later = await instruments(page);
      assert(later.heat < passive.heat && later.progress === 0);
      await page.waitForSelector('#resultPanel:visible',{timeout:26000});
      assert.equal(await page.locator('#resultCard').getAttribute('data-outcome'),'loss');
      report.checks.push({label:'idle failure',before:passive.heat,after:later.heat,result:await page.locator('#resultText').innerText()});
      await picture(page,'stage-6-loss');
      await click(page,'#resultRetry');
      const passivePlay = await play(page,'test-6-without-fan',{fan:false,expect:false});
      await click(page,'#resultRetry');
      const activePlay = await play(page,'test-6-with-fan');
      assert(activePlay.maxHeat < passivePlay.maxHeat && activePlay.fanMoves > 0);
    } else {
      await picture(page,'stage-'+stage+'-opening');
      await play(page,'test-'+stage,{mist:stage>=31});
      if (stage === 60) {
  assert(await page.locator('#resultNext').isVisible());
  assert(await page.locator('#resultNext').isDisabled());
        await page.reload();
        assert.equal(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).stars[60],SAVE),3);
      }
    }
  }
}
async function locales() {
  for (const locale of Object.keys(routes)) {
    const page = await open();
    await visible(page,'direct',locale);
    await move(page,49);
    await page.waitForFunction(() => !document.querySelector('#lessonHost .wp-action-guide'));
    assert.equal((await instruments(page)).sampling,true);
    report.checks.push({locale,realFirstSample:true,rtl:locale==='ar'});
  }
}
async function boundaries() {
  let page = await open({stage:30});
  await visible(page,'direct','en',30);
  const clear = await play(page,'chapter-one-certificate');
  await click(page,'#resultNext');
  assert(await page.locator('#mist').isVisible());
  assert.equal((await instruments(page)).mist,true);
  await play(page,'chapter-two-entry',{mist:true});
  await page.reload();
  const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key)),SAVE);
  assert(saved.stars[30] && saved.stars[31]);
  report.checks.push({chapterBoundary:'30 → 31',enteredWithNewTool:true,certificates:[saved.stars[30],saved.stars[31]],clear});
  page = await open({stage:2});
  await visible(page,'direct','en',2);
  await click(page,'#help');
  await click(page,'#dialogActions button:last-child');
  await page.waitForSelector('#lessonHost .wp-action-guide:visible');
  await move(page,52);
  await page.waitForFunction(() => !document.querySelector('#lessonHost .wp-action-guide'));
  await play(page,'tutorial-replay');
  assert(await page.locator('#resultNext').isVisible());
  assert(await page.locator('#resultNext').isDisabled());
  const previous = await page.evaluate(key => JSON.parse(localStorage.getItem(key)),SAVE);
  assert.deepEqual(previous.stars,{'1':3});
  report.checks.push({tutorialReplay:true,keptEarlierStars:true,entryAtStage2:true});
}
async function art() {
  for (const size of [[320,568],[390,844],[612,876],[844,390],[1280,720]]) {
    const [width] = size;
    const page = await open({size,reduced:width===844});
    await visible(page,'lobby',width===320 ? 'ar' : 'zh-Hant');
    await picture(page,width+'-lesson-final');
    await move(page,48);
    await page.waitForFunction(() => !document.querySelector('#lessonHost .wp-action-guide'));
    await picture(page,width+'-battle-final');
    const frameTiming = await page.evaluate(() => new Promise(resolve => {
      const ticks = [];
      const checkpoint = now => {
        ticks.push(now);
        if (ticks.length < 24) requestAnimationFrame(checkpoint);
        else {
          const gaps = ticks.slice(1).map((value,i) => value-ticks[i]).sort((a,b) => a-b);
          resolve({median:gaps[11],slowest:gaps.at(-1)});
        }
      };
      requestAnimationFrame(checkpoint);
    }));
    const before = await instruments(page);
    await click(page,'#battleScreen [data-wp-settings]');
    const held = await instruments(page);
    await page.waitForTimeout(500);
    assert.equal((await instruments(page)).progress,held.progress,'Settings pause the machine');
    await picture(page,width+'-settings-final');
    await click(page,'#battleScreen [data-wp-settings]');
    if (width === 320) {
      const canvas = await page.locator('#world canvas').elementHandle();
      const canRestore = await canvas.evaluate(node => {
        const recovery = node.getContext('webgl2')?.getExtension('WEBGL_lose_context');
        if (!recovery) return false;
        recovery.loseContext();
        setTimeout(() => recovery.restoreContext(),350);
        return true;
      });
      assert(canRestore);
      await page.waitForFunction(node => !node.isConnected,canvas);
      await page.locator('#world canvas').waitFor();
      await picture(page,'320-context-restored');
    }
    if (width===390 || width===844 || width===1280) {
      await play(page,width+'-final-result');
      await picture(page,width+'-result-final');
    }
    report.checks.push({viewport:size,activeSample:before.sampling,settingsPaused:true,restored:width===320,frameTiming});
  }
}
async function record() {
  const page = await open({size:[540,745],stage:6});
  await visible(page,'direct','en',6);
  await page.evaluate(() => {
    const canvas = document.querySelector('#world canvas');
    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:1800000});
    const chunks = [];
    globalThis.treadCapture = new Promise((done,fail) => {
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onerror = event => fail(event.error);
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        const reader = new FileReader();
        reader.onload = () => done(String(reader.result).split(',')[1]);
        reader.readAsDataURL(new Blob(chunks,{type:recorder.mimeType}));
      };
    });
    recorder.start();
    setTimeout(() => recorder.stop(),6400);
  });
  const initial = await instruments(page);
  await move(page,67);
  await page.waitForFunction(() => document.querySelector('#sampler').value >= 38);
  const middle = await instruments(page);
  await page.locator('#load').focus();
  await page.keyboard.down('Space');
  await page.waitForFunction(air => document.querySelector('#airMeter').value < air - 0.6,middle.air);
  await picture(page,'clip-action');
  const cooled = await instruments(page);
  await page.keyboard.up('Space');
  const encoded = await page.evaluate(() => globalThis.treadCapture);
  assert(middle.progress > initial.progress && middle.load > initial.load);
  assert(cooled.heat < middle.heat && cooled.air < middle.air);
  const raw = join(output,'bench-raw.webm');
  const delivery = join(output,'battle-preview.webm');
  writeFileSync(raw,Buffer.from(encoded,'base64'));
  execFileSync(process.env.WEIGHTPLAY_FFMPEG_EXECUTABLE || 'ffmpeg',['-y','-v','error','-i',raw,'-an','-vf',
    'crop=min(iw\\,ih):min(iw\\,ih),scale=480:480:flags=lanczos,fps=25','-c:v','libvpx-vp9','-b:v','0','-crf','30',delivery]);
  assert(statSync(delivery).size < 1e6);
  await page.route(origin + '/__tread_preview.webm',route => route.fulfill({path:delivery,contentType:'video/webm'}));
  await page.route(origin + '/__tread_video',route => route.fulfill({body:'<!doctype html><video controls muted playsinline></video>',contentType:'text/html'}));
  await page.goto(origin + '/__tread_video');
  const playback = await page.evaluate(async () => {
    const video = document.querySelector('video');
    video.src = '/__tread_preview.webm';
    await video.play();
    await new Promise((resolve,reject) => {
      video.addEventListener('ended',resolve,{once:true});
      setTimeout(() => reject(Error('Playback timed out')),12500);
    });
    return {rate:video.playbackRate,duration:video.duration,w:video.videoWidth,h:video.videoHeight,
      total:video.getVideoPlaybackQuality().totalVideoFrames,dropped:video.getVideoPlaybackQuality().droppedVideoFrames};
  });
  assert(playback.rate===1 && playback.duration>=5 && playback.duration<=8 && playback.w===480 && playback.h===480 && playback.dropped===0);
  report.checks.push({stage:6,preview:delivery,bytes:statSync(delivery).size,initial,middle,cooled,playback});
}

try {
  if (mode === 'matrix') await matrix();
  else if (mode === 'sample') await samples();
  else if (mode === 'locales') await locales();
  else if (mode === 'boundaries') await boundaries();
  else if (mode === 'art') await art();
  else if (mode === 'record') await record();
  else throw Error('Use matrix, sample, locales, boundaries, art, or record');
  assert.equal(report.errors.length,0,JSON.stringify(report.errors));
  assert.equal(report.missing.length,0,JSON.stringify(report.missing));
} catch (error) {
  report.failure = error.message;
  throw error;
} finally {
  writeFileSync(join(output,mode + '.json'),JSON.stringify(report,null,2) + '\n');
  await context?.close();
  await browser.close();
}
