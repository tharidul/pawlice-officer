const $=s=>document.querySelector(s), dialog=$('dialog'), library=$('#library')
const topics={privacy:['Privacy','#ffdfec'],legal:['Legal','#fff0ba'],security:['Security','#d3e7ff'],performance:['Site speed','#d6f3d3'],seo:['Search engines (SEO)','#ffdcca']}
function illustration(c,i){
 return `<div class="art" style="--tint:${topics[c.topic][1]}"><span class="tag">${c.id}</span><svg aria-hidden="true" viewBox="0 0 160 130" style="stroke-width:4;transform:rotate(${i%2?7:-7}deg)"><path d="M8 68v13m-6-6h12M150 18v12m-6-6h12"/>${checkArt[c.id]}</svg></div>`
}
let filter='all',page=0
function list(){
 const term=$('#query').value.trim().toLowerCase()
 const found=cases.filter(c=>(filter==='all'||filter===c.topic)&&[c.id,c.topic,topics[c.topic][0],c.title,c.scope,c.summary,c.guide,c.bad,c.good].join(' ').toLowerCase().includes(term))
 $('#topics').innerHTML=Object.entries({all:['All checks'],...topics}).map(([key,[label]])=>`<button data-topic="${key}" aria-pressed="${key===filter}">${label}</button>`).join('')
 $('#cards').innerHTML=found.slice(page*9,page*9+9).map((c,i)=>`<a class="card" href="#case-${c.id}">${illustration(c,i)}<div class="body"><div><p class="topic">${topics[c.topic][0]}</p><h3>${c.title}</h3></div><b aria-hidden="true">↗</b></div></a>`).join('')||'<p>No checks match. Try another word. <button data-reset>Clear search and filters</button></p>'
 $('#pages').innerHTML=`<button data-page="-1" ${page?'':'disabled'}>Previous</button><span role="status">${found.length?1+page*9:0}–${Math.min(found.length,9*page+9)} of ${found.length}</span><button data-page="1" ${(page+1)*9>=found.length?'disabled':''}>Next</button>`
}
function snippet(str){return `<div class="stack" style="gap:8px"><code>${str}</code><div class="actions compact"><button class="ink" data-copy>Copy ${str.startsWith('npx')?'command':'prompt'}</button><span role="status" class="topic"></span></div></div>`}
function show(title,body,kicker='Pawlice Officer'){
 $('#inner').innerHTML=`<p class="topic">${kicker}</p><h2 id="heading">${title}</h2>${body}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function openCase(c){
 show(c.title,`<div class="actions compact"><button data-mode="bad">Example problem</button><button data-mode="good">Example fix</button></div><div class="demo" aria-live="polite" style="--tint:${topics[c.topic][1]}"></div>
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
 if(key==='install')show('Get the tools',`
 <p>Pawlice Officer gives your AI coding tool eight commands to check your website. You can read all 85 checks here without installing anything.</p>
 <div class="actions compact"><a class="btn yellow" download href="pawlice-officer-2.1.0.zip">Download ZIP ↓</a><a download href="pawlice-officer-2.1.0.zip.sha256">Download checksum</a></div>
 <ol>
 <li>Check the download using the <a href="INSTALL.md">setup guide</a>. Unzip the file.</li>
 <li>Copy all eight folders inside <b>skills</b> into your project. For Codex, use <b>.agents/skills/</b>. For Claude Code, use <b>.claude/skills/</b>.</li>
 <li>Start a new chat. Type <b>$pawlice-help</b> in Codex or <b>/pawlice-help</b> in Claude Code to see the commands.</li>
 </ol>
 <details><summary>Install from GitHub</summary><p>If you have Node.js and npm, run this in your project folder to get the latest version.</p><div class="stack">${snippet(install)}</div></details>`)
 else show('Privacy',`<p>The examples are made up. Your searches stay on this page. The site does not upload your project files.</p><p>We use no tracking tools. The fonts load from this site. Our web host may keep a record of page requests. Other sites you visit have their own privacy policies.</p>`)
}
let opener,pushedCase=false,skipScrollOnce=false
function route(){
 let hash=location.hash,c=cases.find(x=>hash==='#case-'+x.id)
 if(c){openCase(c);return}
 if(/^#case-(CHK-1[345]|GAP-02)$/.test(hash)){
   show('This check moved to Kitty', `<p>Kitty now covers design and accessibility. Your check has the same number.</p><a class="btn yellow" href="https://tharidul.github.io/kitty-ui-designs/accessibility.html${hash}">Open check in Kitty ↗</a>`)
   return
 }
 if(dialog.open)dialog.close()
 if(skipScrollOnce){skipScrollOnce=false;return}
 if(hash==='#library')library.scrollIntoView()
 else window.scrollTo(0,0)
}
dialog.onclose=()=>{
 if(location.hash.startsWith('#case-')){
 if(pushedCase){pushedCase=false;skipScrollOnce=true;history.back()}
 else history.replaceState(null,'','#library')
 opener?.focus({preventScroll:true})
 if(!opener)library.scrollIntoView()
 }}
$('#query').oninput=()=>{page=0;list()}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href^="#case-"]')
 if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();opener=a;pushedCase=true;history.pushState({caseId:a.hash.slice(6)},'',a.hash);route();return}
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.open)info(d.open)
 if(d.topic||'reset'in d){filter=d.topic||'all';if(!d.topic)$('#query').value='';page=0;list();$('[data-topic='+filter+']').focus({preventScroll:true})}
 if(d.page){page+=Number(d.page);list();library.scrollIntoView();$('.card').focus({preventScroll:true})}
 if('copy'in d){
 const box=b.closest('.stack'),code=box?.querySelector('code')||b.previousElementSibling,status=b.nextElementSibling
 try{await navigator.clipboard.writeText(code.textContent);b.textContent='Copied';if(status)status.textContent='Copied to clipboard.'}
 catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Copy manually';if(status)status.textContent='The text is selected. Use your device’s Copy option.'}
 }
})
window.addEventListener('popstate',e=>{pushedCase=Boolean(e.state?.caseId);if(!location.hash.startsWith('#case-')&&opener)skipScrollOnce=true;route();if(!location.hash.startsWith('#case-')&&opener){opener.focus({preventScroll:true});opener=null}})
window.addEventListener('hashchange',route)
list();route()
