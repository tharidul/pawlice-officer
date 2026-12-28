const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path')
const {pathToFileURL}=require('node:url')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome-stable'})
try{
const p=await browser.newPage({viewport:{width:1320,height:960}}),errors=[]
p.setDefaultTimeout(3500)
p.on('pageerror',err=>errors.push(err.message))
const open=async()=>{await p.goto(pathToFileURL(path.resolve('index.html')).href);await p.evaluate(()=>document.fonts.ready)}
await open()
await p.screenshot({path:'/tmp/paw-home.png'})
await p.locator('[data-open=install]').first().click()
await p.keyboard.press('Escape')
for(let w of [360,390,768,1280]){
 await p.setViewportSize({width:w,height:850})
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 if(w===390)await p.screenshot({path:'/tmp/paw-mobile.png'})
}
await p.fill('#query','nothinghere');await p.click('[data-reset]')
await p.click('[data-topic=privacy]');assert.equal(await p.locator('.card').count(),9)
await p.click('[data-topic=all]');await p.click('[data-page="1"]')
await p.click('[data-page="-1"]')
await p.setViewportSize({width:360,height:800})
await p.fill('#query','checkout')
assert.equal(await p.locator('[href="#case-CHK-10"]').count(),1)
const ids=await p.evaluate(()=>cases.map(x=>x.id))
assert.equal(new Set(ids).size,28)
assert.deepEqual(await p.evaluate(()=>Object.keys(topics).sort()),['legal','performance','privacy','security','seo'])
for(const id of ids){
 await p.fill('#query',id)
 await p.click('.card')
 const check=await p.evaluate(i=>cases.find(c=>c.id===i),id)
 assert.equal(await p.textContent('.demo strong'),check.bad)
 assert((await p.textContent('dialog')).includes(check.summary))
 await p.click('dialog summary')
 assert.equal(await p.getAttribute('dialog details a','href'),check.source)
 assert(await p.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth))
 assert((await p.textContent('dialog code')).startsWith('$pawlice-'+check.topic+' '+id+' '))
 await p.click('[data-mode=good]')
 assert((await p.textContent('dialog code')).includes(id))
 assert.equal(await p.textContent('.demo strong'),await p.evaluate(i=>cases.find(c=>c.id===i).good,id))
 await p.keyboard.press('Escape');await p.waitForFunction(()=>!location.hash.includes('case-'))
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
console.log('Passed 28 case links, comparisons, search, paging, mobile overflow, and privacy dialog')
}finally{await browser.close()}
})()
