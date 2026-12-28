const $=s=>document.querySelector(s), dialog=$('dialog'), library=$('#library'), game=$('#game')
const topics={accessibility:['Accessibility','#e4dcff'],privacy:['Privacy','#ffdfec'],legal:['Legal & trust','#fff0ba'],security:['Security','#d3e7ff'],performance:['Performance','#d6f3d3'],seo:['SEO','#ffdcca']}
const art={
accessibility:'<rect x="26" y="22" width="108" height="83" rx="10" fill="white"/><path d="M26 43H134M37 33h1m9 0h1"/><text x="80" y="90" text-anchor="middle" stroke="none" fill="#171821" font-size="47" font-weight="900">Aa</text>',
privacy:'<path fill="#f9b968" d="M93 19A48 48 0 1 0 129 69Q109 70 107 51Q84 50 93 19Z"/><path stroke-width="11" d="M61 41h1M79 66h1M51 81h1M97 91h1M113 27h1M132 45h1"/>',
legal:'<path d="M42 13H118V113L105 105L92 113L80 105L68 113L55 105L42 113Z" fill="white"/><path d="M57 35H99M57 49H86M57 64H103M57 83H65M75 83H102"/><circle cx="115" cy="89" r="22" fill="#ffce55"/><text x="115" y="98" text-anchor="middle" stroke="none" fill="#171821" font-size="27" font-weight="900">$</text>',
security:'<rect x="56" y="16" height="72" width="48" rx="24" fill="white"/><rect x="40" y="49" height="60" width="80" rx="11" fill="#ffdc75"/><circle cx="80" cy="74" r="7" fill="#171821"/><path d="M80 76V90"/>',
performance:'<path d="M28 92A54 54 0 1 1 132 92Z" fill="white"/><path d="M39 72h8M51 44l6 6M80 30v9M112 44l-6 6M121 72h-8"/><path d="M69 84L102 54L85 85Z" fill="#ff94a0"/>',
seo:'<circle cx="70" cy="56" r="40" fill="white"/><path d="M100 84L128 110" stroke-width="18"/><path d="M47 56H93M70 32Q43 56 70 80Q97 56 70 32Z"/>'}
function illustration(c,i){
 return `<div class="art" style="--tint:${topics[c.topic][1]}"><span class="tag">${c.id}</span><svg aria-hidden="true" viewBox="0 0 160 130" style="stroke-width:4;transform:rotate(${i%2?7:-7}deg)"><path d="M16 66v18m-9-9h18M143 16v15m-8-7h16"/>${art[c.topic]}</svg></div>`
}
let filter='all',page=0
function list(){
 const term=$('#query').value.trim().toLowerCase()
 const found=cases.filter(c=>(filter==='all'||filter===c.topic)&&[c.id,c.topic,c.title,c.guide,c.bad,c.good].join(' ').toLowerCase().includes(term))
 $('#topics').innerHTML=Object.entries({all:['All cases'],...topics}).map(([key,[label]])=>`<button data-topic="${key}" aria-pressed="${key===filter}">${label}</button>`).join('')
 $('#cards').innerHTML=found.slice(page*9,page*9+9).map((c,i)=>`<a class="card" href="#case-${c.id}">${illustration(c,i)}<div class="body"><div><p class="topic">${topics[c.topic][0]}</p><h3>${c.title}</h3></div><b aria-hidden="true">↗</b></div></a>`).join('')||'<p>No matches. <button data-reset>Clear filters</button></p>'
 $('#pages').innerHTML=`<button data-page="-1" ${page?'':'disabled'}>Previous</button><span role="status">${found.length?1+page*9:0}–${Math.min(found.length,9*page+9)} of ${found.length}</span><button data-page="1" ${(page+1)*9>=found.length?'disabled':''}>Next</button>`
}
function snippet(str){return `<div class="stack" style="gap:8px"><code>${str}</code><div class="actions compact"><button class="ink" data-copy>Copy ${str.startsWith('npx')?'command':'prompt'}</button><span role="status" class="topic"></span></div></div>`}
function show(title,body,kicker='Pawlice Officer'){
 $('#inner').innerHTML=`<p class="topic">${kicker}</p><h2 id="heading">${title}</h2>${body}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function openCase(c){
 const [question,answer,explanation]=practice[c.id]
 show(c.title,`<div class="actions compact"><button data-mode="bad">Problem</button><button data-mode="good">Correction</button></div><div class="demo" aria-live="polite" style="--tint:${topics[c.topic][1]}"></div>
 <section class="quiz stack"><h3>Make the call</h3><p>${question}</p><div class="actions compact"><button data-answer="true">Yes</button><button data-answer="false">No</button></div><p role="status" id="reason"></p></section>
 <h3>Check the evidence</h3><p>${c.guide} <a href="${c.source}" target="_blank" rel="noopener">Reference ↗</a></p>
 ${snippet('$pawlice-'+c.topic+' '+c.id+' — Review '+c.title.toLowerCase()+' in this project. Cite evidence and exceptions, suggest a minimal fix and explain how to verify it. Do not edit files.')}`,c.id+' · '+topics[c.topic][0])
 for(const btn of dialog.querySelectorAll('[data-answer]'))btn.onclick=()=>{
 dialog.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#reason').textContent=(String(answer)===btn.dataset.answer?'Correct. ':'Take another look. ')+explanation
 }
 for(const btn of dialog.querySelectorAll('[data-mode]'))btn.onclick=()=>{
 const mode=btn.dataset.mode
 dialog.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('.demo').innerHTML=`<strong>${c[mode]}</strong>${c.id==='CHK-14'?`<p style="background:white;color:${mode==='bad'?'#aaa':'#555'};font:16px Arial;padding:12px" aria-hidden="true">Delivery address</p><p>${mode==='bad'?'2.32:1 · Fails':'7.46:1 · Passes'} for this label</p>`:''}`
 }
 $('[data-mode=bad]').click()
}
const install='npx skills@1.12.2 add tharidul/pawlice-officer --skill "*" --copy'
function info(key){
 if(key==='install')show('Install the pack',`<p>Download the ZIP, extract it and copy all nine folders from skills into your project’s .agents/skills directory for Codex or .claude/skills for Claude Code.</p><div class="actions compact"><a class="btn yellow" download href="pawlice-officer-1.0.0.zip">Download ZIP ↓</a><a download href="pawlice-officer-1.0.0.zip.sha256">SHA-256 checksum</a></div><p>Start a fresh session and try <b>$pawlice-help</b> or <b>/pawlice-help</b>.</p><details><summary>GitHub install after publication</summary><div class="stack">${snippet(install)}</div></details><a href="INSTALL.md">Setup and verification</a>`)
 else show('Privacy',`<p>This site uses fictional examples. It sends no project files or game results to a server. Your browser stores case progress, active flags and best scores locally under <code>pawlice.career.v1</code> on this device. Clearing site data removes them.</p><p>There are no analytics scripts or third-party fonts. When hosted, the hosting provider can process request logs. External references have their own policies.</p>`)
}
let returnHash='#library',opener,pushedCase=false,skipScrollOnce=false
function route(){
 let hash=location.hash,c=cases.find(x=>hash==='#case-'+x.id)
 if(c){openCase(c);return}
 if(dialog.open)dialog.close()
 const playing=hash==='#game'
 $('.hero').hidden=library.hidden=playing
 game.hidden=!playing
 if(skipScrollOnce){skipScrollOnce=false;if(playing)renderGame();return}
 if(playing){renderGame();window.scrollTo(0,0)}
 else if(hash==='#library')library.scrollIntoView()
 else window.scrollTo(0,0)
}
dialog.onclose=()=>{
 if(location.hash.startsWith('#case-')){
 if(pushedCase){pushedCase=false;skipScrollOnce=true;history.back()}
 else history.replaceState(null,'',returnHash)
 opener?.focus({preventScroll:true})
 if(!opener)library.scrollIntoView()
 }}
$('#query').oninput=()=>{page=0;list()}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href^="#case-"]')
 if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();returnHash=game.hidden?'#library':'#game';opener=a;pushedCase=true;history.pushState({caseId:a.hash.slice(6)},'',a.hash);route();return}
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.open)info(d.open)
 if(d.topic||'reset'in d){filter=d.topic||'all';if(!d.topic)$('#query').value='';page=0;list();$('[data-topic='+filter+']').focus({preventScroll:true})}
 if(d.page){page+=Number(d.page);list();library.scrollIntoView();$('.card').focus({preventScroll:true})}
 if('copy'in d){
 const box=b.closest('.stack'),code=box?.querySelector('code')||b.previousElementSibling,status=b.nextElementSibling
 try{await navigator.clipboard.writeText(code.textContent);b.textContent='Copied ✓';if(status)status.textContent='Copied to clipboard.'}
 catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected · copy manually';if(status)status.textContent='Selected. Copy manually.'}
 }
})
window.addEventListener('popstate',e=>{pushedCase=Boolean(e.state?.caseId);if(!location.hash.startsWith('#case-')&&opener)skipScrollOnce=true;route();if(!location.hash.startsWith('#case-')&&opener){opener.focus({preventScroll:true});opener=null}})
window.addEventListener('hashchange',route)
list();route()
