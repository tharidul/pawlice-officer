const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path')
const {pathToFileURL}=require('node:url')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome-stable'})
try{
const p=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:1320,height:960}}),errors=[]
const root=pathToFileURL(path.resolve('.')+path.sep).href
await p.route('**/*',route=>route.request().url().startsWith(root)?route.continue():route.abort())
p.setDefaultTimeout(7000)
p.on('pageerror',err=>errors.push(err.message))
const open=async()=>{await p.goto(pathToFileURL(path.resolve('index.html')).href);await p.evaluate(()=>document.fonts.ready)}
await open()
await p.screenshot({path:'/tmp/paw-home.png'})
await p.locator('[data-open=install]').first().click()
await p.keyboard.press('Escape')
for(let w of [320,360,390,540,700,768,940,1024,1280]){
 await p.setViewportSize({width:w,height:850})
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 if(w===390)await p.screenshot({path:'/tmp/paw-mobile.png'})
}
await p.keyboard.press('/')
assert(await p.locator('#query').evaluate(q=>q===document.activeElement))
await p.fill('#query','nothinghere');await p.click('[data-reset]')
for(const [topic,count] of Object.entries({security:20,seo:20,performance:15,privacy:15,legal:15})){
 await p.click('[data-topic='+topic+']')
 assert.equal(await p.textContent('#pages span'),'1–9 of '+count)
}
await p.click('[data-topic=all]');await p.click('[data-page="1"]')
await p.click('[data-page="-1"]')
for(const width of [360,1280]){
 await p.setViewportSize({width,height:800})
 await p.emulateMedia({reducedMotion:width===360?'reduce':'no-preference'})
 await p.fill('#query','cookie')
 await p.click('[data-topic=privacy]')
 const before=await p.locator('.card h3').allTextContents()
 await p.click('[data-view=list]')
 assert.deepEqual(await p.locator('.list .card h3').allTextContents(),before)
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 const first=p.locator('.card').first()
 await first.focus()
 await p.keyboard.press('Enter')
 await p.waitForSelector('dialog[open]')
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!location.hash.includes('case-'))
 await p.waitForFunction(()=>document.activeElement.matches('.card'))
 await p.click('[data-view=grid]')
 await p.click('[data-topic=all]')
 await p.locator('footer [data-open=guide]').click()
 await p.click('dialog [data-open=install]')
 await p.waitForSelector('dialog a[download]')
 await p.keyboard.press('Escape')
}
await p.setViewportSize({width:360,height:800})
await p.emulateMedia({reducedMotion:'reduce'})
await p.fill('#query','checkout')
assert.equal(await p.locator('[href="#case-CHK-10"]').count(),1)
const ids=await p.evaluate(()=>cases.map(x=>x.id))
assert.equal(new Set(ids).size,85)
assert.deepEqual(await p.evaluate(()=>Object.keys(topics).sort()),['legal','performance','privacy','security','seo'])
const illustrations=new Set()
for(const id of ids){
 await p.fill('#query',id)
 const art=p.locator('.card .art svg')
 assert.equal(await art.count(),1)
 const drawing=await art.innerHTML()
 assert(!drawing.includes('undefined'))
 illustrations.add(drawing)
 await p.click('.card')
 const check=await p.evaluate(i=>cases.find(c=>c.id===i),id)
 assert.equal(await p.textContent('.demo strong'),check.bad)
 assert((await p.textContent('dialog')).includes(check.summary))
 assert((await p.textContent('dialog')).includes(check.scope))
 assert.equal(await p.locator('dialog details summary').textContent(),'How to test')
 await p.click('dialog summary')
 assert.equal(await p.getAttribute('dialog details a','href'),check.source)
 assert(await p.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth))
 assert((await p.textContent('dialog code')).startsWith('$pawlice-'+check.topic+' '+id+' '))
 await p.click('[data-mode=good]')
 assert((await p.textContent('dialog code')).includes(id))
 assert.equal(await p.textContent('.demo strong'),await p.evaluate(i=>cases.find(c=>c.id===i).good,id))
 await p.keyboard.press('Escape');await p.waitForFunction(()=>!location.hash.includes('case-'))
}
assert.equal(illustrations.size,ids.length)
assert.deepEqual(await p.evaluate(()=>Object.keys(checkArt).sort()),ids.slice().sort())
for(const width of [360,1280]){
 await p.setViewportSize({width,height:800})
 await p.fill('#query','')
 await p.click('[data-topic=all]')
 const seen=[]
 while(true){
  const cards=await p.locator('.art .tag').allTextContents()
  seen.push(...cards)
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
  if(await p.locator('[data-page="1"]').isDisabled())break
  await p.click('[data-page="1"]')
 }
 assert.deepEqual(seen,ids)
}
for(const id of ['CHK-13','CHK-14','CHK-15','GAP-02']){
 await p.goto(pathToFileURL(path.resolve('index.html')).href+'#case-'+id)
 const link=p.locator('dialog a[href*="accessibility.html"]')
 await link.waitFor()
 assert.equal(await link.getAttribute('href'),'https://tharidul.github.io/kitty-ui-designs/accessibility.html#case-'+id)
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>location.hash==='#library')
}
await p.click('[data-open=privacy]')
assert.equal(await p.textContent('#heading'),'Privacy')
assert.deepEqual(errors,[])
console.log('Passed 85 case links, comparisons, search, paging, mobile overflow, and privacy dialog')
}finally{await browser.close()}
})()
