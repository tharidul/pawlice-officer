const $ = selector => document.querySelector(selector)
const dialog = $('dialog'), library = $('#library'), query = $('#query')
const topics = {
  privacy: ['Privacy','#ffdfec','#c04373','M12 2 4 6v6q0 6 8 10 8-4 8-10V6Z M9 12l2 2 4-5'],
  legal: ['Legal','#fff0ba','#946008','M12 3v17M5 6h14M8 21h8M5 6l-4 9q4 4 8 0ZM19 6l-4 9q4 4 8 0Z'],
  security: ['Security','#d3e7ff','#235ecc','M8 10V7a4 4 0 0 1 8 0v3M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M12 14v3'],
  performance: ['Site speed','#d6f3d3','#23734b','M3 18a10 10 0 1 1 18 0H3ZM12 15l5-6M6 12l1 1M12 6v1'],
  seo: ['SEO','#ffdcca','#ac471c','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6']
}
const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`
const allIcon = 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
const filters = [['all','All checks',allIcon], ...Object.entries(topics).map(([id,t])=>[id,t[0],t[3]])]
$('#topics').innerHTML = filters.map(([id,name,d]) =>
  `<button data-topic="${id}" aria-pressed="${id==='all'}">${icon(d)}${name}</button>`).join('')

function illustration(c,i) {
  return `<div class="art"><span class="tag">${c.id}</span>
    <svg aria-hidden="true" viewBox="0 0 160 130" style="stroke-width:4;transform:rotate(${i%2?6:-6}deg)">
      <path d="M8 68v13m-6-6h12M150 18v12m-6-6h12"/>${checkArt[c.id]}
    </svg></div>`
}
function card(c,i) {
  const [name,tint,accent] = topics[c.topic]
  return `<a class="card" href="#case-${c.id}" style="--tint:${tint};--accent:${accent}">
    ${illustration(c,i)}
    <div class="body"><p class="topic">${name}</p><h3>${c.title}</h3></div>
    <span class="arrow">${icon('M5 19 19 5M6 5h13v13')}</span></a>`
}

let filter='all', page=0
const pageSize = 9
const searchIndex = cases.map(c => [c.id,c.topic,topics[c.topic][0],c.topic==='seo'?'search engines':'',
  c.title,c.scope,c.summary,c.guide,c.bad,c.good].join(' ').toLowerCase())
function list() {
  const term = query.value.trim().toLowerCase()
  const found = cases.filter((c,i)=>(filter==='all'||filter===c.topic)&&searchIndex[i].includes(term))
  $('#count').textContent = found.length + (found.length===1 ? ' check' : ' checks')
  const start = page * pageSize
  const end = Math.min(start+pageSize,found.length)
  for(const b of document.querySelectorAll('[data-topic]')) b.setAttribute('aria-pressed',b.dataset.topic===filter)
  $('#cards').innerHTML = found.slice(start,end).map(card).join('') ||
    '<div class="empty"><h3>No checks found</h3><p>Try another word or search all topics.</p><button data-reset>Clear search and filters</button></div>'
  $('#pages').innerHTML = `<button data-page="-1" ${page?'':'disabled'}>${icon('M15 6l-6 6 6 6')}Previous</button>
    <span role="status">${found.length?start+1:0}–${end} of ${found.length}</span>
    <button data-page="1" ${end>=found.length?'disabled':''}>Next${icon('M9 6l6 6-6 6')}</button>`
}
function snippet(str){return `<div class="stack" style="gap:8px"><code>${str}</code><div class="actions compact"><button class="ink" data-copy>Copy ${str.startsWith('npx')?'command':'prompt'}</button><span role="status" class="topic"></span></div></div>`}
function show(title,body,kicker='Pawlice Officer'){
 $('#inner').innerHTML=`<p class="topic">${kicker}</p><h2 id="heading">${title}</h2>${body}`
 if(!dialog.open)dialog.showModal()
 else $('.close').focus({preventScroll:true})
 dialog.scrollTop=0
}
function openCase(c){
 show(c.title,`<div class="example" style="--tint:${topics[c.topic][1]}"><div class="actions compact"><button data-mode="bad">Example problem</button><button data-mode="good">Example fix</button></div><div class="demo" aria-live="polite"></div></div>
 <h3>What to check</h3><p>${c.summary}</p><p><b>When to use it</b><br>${c.scope}</p><details><summary>How to test</summary><p>${c.guide}</p><p>After a fix, repeat this check and compare the results. <a href="${c.source}" target="_blank" rel="noopener">Read the source ↗</a></p></details>
 <h3>Check your project</h3><p>After you install Pawlice Officer, paste this into Codex. For Claude Code, change the first $ to /.</p>
 ${snippet('$pawlice-'+c.topic+' '+c.id+' — Check my project for this issue. '+c.title+'. Confirm this applies first. Show what you found and where. Mark missing evidence for review. Explain any exceptions. Suggest the smallest fix and how to test it. Do not edit files.')}`,c.id+' · '+topics[c.topic][0])
 for(const btn of dialog.querySelectorAll('[data-mode]'))btn.onclick=()=>{
 const mode=btn.dataset.mode
 dialog.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('.demo').innerHTML=`<strong>${c[mode]}</strong>`
 }
 $('[data-mode=bad]').click()
}
const install='npx skills@1.12.2 add tharidul/pawlice-officer --skill "*" --copy'
function info(key){
 if(key==='guide'){
   show('How it works',`
    <ol>
      <li><b>Find a check.</b> Search for a problem or pick a topic. Use the list view to scan titles quickly.</li>
      <li><b>Compare the examples.</b> Open any card and switch between the problem and the fix.</li>
      <li><b>Try it on your site.</b> Open “How to test” for steps and a source. After making a change, repeat the test.</li>
    </ol>
    <p>Want help from your coding tool? Install the eight commands, then copy the prompt from a check. You can browse all 85 checks without installing anything.</p>
    <div class="actions"><button class="ink" data-open="install">Get the tools</button><a href="README.md">Read the guide</a></div>`)
   return
 }
 if(key==='install')show('Get the tools',`
 <p>Pawlice Officer gives your AI coding tool eight commands to check your website. You can read all 85 checks here without installing anything.</p>
 <div class="actions compact"><a class="btn ink" download href="pawlice-officer-2.1.0.zip">Download ZIP ↓</a><a download href="pawlice-officer-2.1.0.zip.sha256">Download checksum</a></div>
 <ol>
 <li>Check the download using the <a href="INSTALL.md">setup guide</a>. Unzip the file.</li>
 <li>Copy all eight folders inside <b>skills</b> into your project. For Codex, use <b>.agents/skills/</b>. For Claude Code, use <b>.claude/skills/</b>.</li>
 <li>Start a new chat. Type <b>$pawlice-help</b> in Codex or <b>/pawlice-help</b> in Claude Code to see the commands.</li>
 </ol>
 <details><summary>Install from GitHub</summary><p>If you have Node.js and npm, run this in your project folder to get the latest version.</p><div class="stack">${snippet(install)}</div></details>`)
 else show('Privacy',`<p>The examples are made up. Your searches stay on this page. The site does not upload your project files.</p><p>We use no tracking tools. The fonts load from this site. Our web host may keep a record of page requests. Other sites you visit have their own privacy policies.</p>`)
}
let opener
function route(){
 let hash=location.hash,c=cases.find(x=>hash==='#case-'+x.id)
 if(c){openCase(c);return}
 if(/^#case-(CHK-1[345]|GAP-02)$/.test(hash)){
   show('This check moved to Kitty', `<p>Kitty now covers design and accessibility. Your check has the same number.</p><a class="btn ink" href="https://tharidul.github.io/kitty-ui-designs/accessibility.html${hash}">Open check in Kitty ↗</a>`)
   return
 }
 if(dialog.open)dialog.close()
 if(opener){
   opener.focus({preventScroll:true})
   opener=null
   return
 }
 if(hash==='#library')library.scrollIntoView()
 else window.scrollTo(0,0)
}
dialog.onclose=()=>{
 if(!location.hash.startsWith('#case-'))return
 if(history.state?.caseId){
   history.back()
 }else{
   history.replaceState(null,'','#library')
   library.scrollIntoView()
   $('[data-topic=all]').focus({preventScroll:true})
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='/' && !dialog.open && !e.altKey && !e.ctrlKey && !e.metaKey && e.target!==query){
   e.preventDefault()
   query.focus()
   query.select()
 }
})
query.oninput=()=>{page=0;list()}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href^="#case-"]')
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
   e.preventDefault()
   opener=a
   history.pushState({caseId:a.hash.slice(6)},'',a.hash)
   route()
   return
 }
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.open)info(d.open)
 if(d.view){
   $('#cards').className=d.view
   for(const button of document.querySelectorAll('[data-view]')){
     button.setAttribute('aria-pressed',button===b)
   }
 }
 if(d.topic||'reset' in d){
   filter=d.topic||'all'
   if(!d.topic)query.value=''
   page=0
   list()
   if(!d.topic)query.focus()
 }
 if(d.page){page+=Number(d.page);list();library.scrollIntoView();$('.card').focus({preventScroll:true})}
 if('copy'in d){
 const box=b.closest('.stack'),code=box?.querySelector('code')||b.previousElementSibling,status=b.nextElementSibling
 try{await navigator.clipboard.writeText(code.textContent);b.textContent='Copied';if(status)status.textContent='Copied to clipboard.'}
 catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Copy manually';if(status)status.textContent='The text is selected. Use your device’s Copy option.'}
 }
})
window.addEventListener('hashchange',()=>{
 if(history.state?.caseId)opener=Array.from(document.querySelectorAll('.card')).find(a=>a.hash===location.hash)
 route()
})
list()
route()
