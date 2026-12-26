// Run with a supervised loopback server in WEIGHTPLAY_TEST_ORIGIN.
import {mkdtempSync,rmSync,statSync,existsSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {loadTestBrowserRuntime} from '../../scripts/lib/test-browser-runtime.mjs?wp-media=b69e6cb5cfa616f7'
import {installLocalTestNetworkPolicy,localTestBrowserArgs,localTestOrigin} from '../../scripts/local-test-network-policy.mjs?wp-media=b69e6cb5cfa616f7'

const output=resolve(process.argv[2]||'games/canopy-tennis/preview.webm')
assert(!existsSync(output),'Check the existing clip before recording again')
const {playwright,executablePath}=await loadTestBrowserRuntime()
const dir=mkdtempSync(join(tmpdir(),'canopy-tennis-film-'))
let browser,ctx
try{
  browser=await playwright.chromium.launch({executablePath,args:localTestBrowserArgs})
  const size={width:560,height:650}
  ctx=await browser.newContext({viewport:size,recordVideo:{dir,size},serviceWorkers:'block'})
  await installLocalTestNetworkPolicy(ctx)
  const page=await ctx.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const start=Date.now()
  await page.goto(localTestOrigin()+'/games/canopy-tennis/index.html?preview=1')
  await page.locator('#startBtn').click()
  await page.locator('#stageRail button[data-stage="1"]').click()
  await page.locator('#pitch').waitFor()
  await page.waitForTimeout(650)
  const begin=(Date.now()-start)/1000
  const swipe=async(x,y,dx,dy)=>{
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+dx,y+dy,{steps:6})
    await page.mouse.up()
  }
  await swipe(255,475,82,-115)
  await page.waitForTimeout(900)
  await swipe(275,460,-52,-138)
  await page.waitForTimeout(1950)
  await swipe(240,480,111,-88)
  await page.waitForTimeout(1800)
  await swipe(330,500,-115,-85)
  await page.waitForTimeout(2100)
  const raw=await page.video().path()
  await ctx.close()
  ctx=null
  assert.deepEqual(errors,[])
  execFileSync(process.env.WEIGHTPLAY_FFMPEG_EXECUTABLE||'ffmpeg',
    ['-loglevel','error','-ss',String(begin),'-i',raw,'-t','6.1','-an','-c:v','libvpx-vp9',
    '-crf','29','-b:v','0','-pix_fmt','yuv420p',output])
  const bytes=statSync(output).size
  assert(bytes>0&&bytes<=1000000)
  console.log({output,bytes,begin})
}finally{
  try{await ctx?.close()}finally{
    try{await browser?.close()}finally{rmSync(dir,{recursive:true,force:true})}
  }
}
