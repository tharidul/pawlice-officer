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
const ids=await p.evaluate(()=>cases.map(x=>x.id))
for(const id of ids){
 await p.fill('#query',id)
 await p.click('.card')
 await p.click('[data-mode=good]')
 assert((await p.textContent('dialog code')).includes(id))
 assert.equal(await p.textContent('.demo strong'),await p.evaluate(i=>cases.find(c=>c.id===i).good,id))
 await p.keyboard.press('Escape');await p.waitForFunction(()=>!location.hash.includes('case-'))
}
await p.click('nav [href="#game"]')
for(let i=0;i<3;i++){
 await p.click('[data-start="'+i+'"]')
 let answers=await p.evaluate(i=>missions[i].items.map(x=>x[3]?x[6]:null),i)
 for(let j=0;j<answers.length;j++){
 await p.locator('[data-stop="'+j+'"]').first().click()
 await p.click('[data-action=inspect]')
 if(answers[j]!==null){await p.check('#flag');await p.selectOption('#proof',String(answers[j]))}
 }
 await p.click('[data-action=submit]')
 assert((await p.textContent('#game')).includes('100%'))
 await p.click('#game a');await p.click('.close');await p.waitForSelector('[data-action=back]')
 await p.click('[data-action=back]')
}
await p.reload()
assert((await p.textContent('#game')).includes('Chief Inspector'))
await p.click('[data-start="0"]')
await p.locator('[data-stop="3"]').first().click();await p.click('[data-action=submit]')
assert((await p.textContent('#game')).includes('Chief Inspector'))
await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}}))
await p.reload();await p.waitForSelector('#storage')
assert.deepEqual(errors,[])
console.log('Passed 32 case links, comparisons, search, paging, mobile overflow, 3 perfect games, replay, persistence and disabled storage')
}finally{await browser.close()}
})()
