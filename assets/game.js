// Each record pairs a fictional surface with two possible pieces of evidence.
// A null check denotes legitimate behavior.
const missions=[
 {name:'PawMart',type:'Pet supply store',tag:'One last basket before launch',color:'#ffedb7',items:[
 ['Basket','Catnip mouse · $24','Pay $31','CHK-10','A required $7 fee first appears on the payment receipt.','The mouse comes in three colors.',0],
 ['Delivery','Free shipping','Orders over $40 only',null,'The minimum is shown beside the offer and in the cart.','The shop offers delivery.',0],
 ['Flash sale','Ends in 00:10','Refresh the offer','CHK-09','The discount is 15%.','Every refresh restarts the timer. The offer never ends.',1],
 ['Checkout','Get weekly offers','☑ Subscribe me','CHK-06','The receipt has an order number.','Marketing is preselected on every fresh checkout.',1]
 ]},
 {name:'MeowCloud',type:'Storage subscription',tag:'Follow the data behind the free trial',color:'#d8eaff',items:[
 ['Plans','Pro · $8 monthly','Cancel any time',null,'The price is monthly.','A test cancellation ends renewal without a call.',1],
 ['Preferences','Only essential storage','Reject optional cookies','CHK-05','An advertising identifier persists after rejection in the opt-in flow.','A session cookie keeps the account signed in.',0],
 ['Newsletter','Enter your details','Email · birthday · full name','CHK-07','The form accepts an email address.','Birth date is mandatory despite having no documented purpose.',1],
 ['Account','Delete my account','Request completed','CHK-20','The profile disappears but the job never queues a deletion or retention review.','The app asks for confirmation.',0],
 ['Sign in','Reset password','View message',null,'The reset email has no marketing content or unsubscribe link.','The link expires in ten minutes.',0],
 ['Trial','Accept terms','Read agreement','CHK-02','The agreement opens in a separate tab.','The live agreement still names [COMPANY] as the seller.',1]
 ]},
 {name:'PurrAI',type:'AI writing studio',tag:'Compare the fine print to the product',color:'#e8dfff',items:[
 ['Support','Mia · Human specialist','Ask about my draft','GAP-11','Mia responds in under a second.','This is a fully automated bot explicitly described as human.',1],
 ['Gallery','Staff picks','Cover photo 018','CHK-19','The only record is an expired preview license with no publication rights.','The exported file lacks camera metadata.',0],
 ['Preview','Indexing disabled','Release candidate',null,'Only the staging hostname carries noindex. Production is indexable.','The preview has a different logo.',0],
 ['Policy','All drafts stay on device','Read privacy notice','CHK-01','The notice has a revision date.','A disclosed engineering trace shows full drafts sent to an unnamed external processor.',1],
 ['Press','Rated 5.0 by 80 clients','Read reviews','CHK-11','All 80 published reviews came from the demo generator.','Review text is stored in the repository.',0],
 ['Editor','Decorative sparkle','Inspect icon',null,'The sparkle has no link.','Empty alt hides a purely decorative image beside a complete text label.',1],
 ['Reports','Download failed','Inspect error','GAP-08','The response shows another customer’s email and a private trace.','The error page has a support link.',0],
 ['Growth','Guaranteed 3× more sales','Read study','CHK-12','The landing page uses large type.','The cited study measured writing speed only.',1]
 ]}
]
const saveKey='pawlice.career.v1'
let persistent=true,active=-1,tab=0,result=null
function loadCareer(){
 const blank=()=>missions.map(()=>({best:0,done:false,flags:{}}))
 try{
 const stored=JSON.parse(localStorage.getItem(saveKey))
 if(!stored)return blank()
 if(Array.isArray(stored)&&stored.length===3&&stored.every((x,i)=>typeof x?.done==='boolean'&&Number.isFinite(x.best)&&x.best>=0&&x.best<=100&&(x.stop===undefined||Number.isInteger(x.stop)&&x.stop>=0&&x.stop<missions[i].items.length)&&x.flags&&typeof x.flags==='object'&&!Array.isArray(x.flags)&&Object.entries(x.flags).every(([key,value])=>Object.hasOwn(missions[i].items,key)&&key!=='length'&&['','0','1'].includes(value))))return stored
 }catch{persistent=false}
 return blank()
}
const career=loadCareer()
function save(){
 try{localStorage.setItem(saveKey,JSON.stringify(career))}catch{persistent=false}
 const note=document.querySelector('#storage')
 if(note)note.hidden=persistent
}
function evaluateCase(mission,flags){
 let points=0,total=0
 const rows=mission.items.map(([place,,,id,,,answer],i)=>{
 const flag=Object.hasOwn(flags,i)
 if(id)total+=150
 const value=flag?(id?100+(String(answer)===flags[i]?50:0):-50):0
 points+=value
 return {place,id,value,label:flag?(id?(value===150?'Verified':'Found · evidence missing or incorrect'):'False alarm'):(id?'Missed':'Correctly cleared')}
 })
 return {rows,points:Math.max(0,points),total,score:Math.max(0,points)*100/total}
}
function rank(score){return score>=95?'Chief Inspector':score>=80?'Inspector':score>=60?'Detective':score>=25?'Patrol Officer':'Rookie'}
const pct=n=>Math.floor(n*10)/10+'%'
function renderGame(){
 const avg=career.reduce((s,x)=>s+x.best,0)/3
 const head=`<div class="row"><h1 tabindex="-1" style="font-size:clamp(40px,4.3vw,46px);line-height:1.04;letter-spacing:-.012em">Detective game</h1><span class="tag">Career · ${rank(avg)} · ${pct(avg)}</span></div><p id="storage" role="status" ${persistent?'hidden':''}>Storage unavailable. Progress lasts only for this visit.</p>`
 let html=''
 if(active<0){
 html=`<div class="stack"><p>Inspect each fictional site. Flag misleading behavior and attach the evidence that proves it. Submit a report to unlock the next site.</p>
 <details><summary>Scoring and ranks</summary><p>Earn 100 per correct flag and 50 for matching evidence. False alarms cost 50. Your score cannot drop below zero. Your career averages three personal bests, including zero for unplayed sites. Reach Patrol Officer at 25%, Detective at 60%, Inspector at 80% and Chief Inspector at 95%.</p></details>
 <div class="grid">${missions.map((m,i)=>`<article class="paper" style="background:${m.color}"><p class="topic">0${i+1} · ${m.type}</p><h3>${m.name}</h3><p>${m.tag}</p><p>${m.items.length} stops · Best ${pct(career[i].best)}</p><button data-start="${i}" ${i&&!career[i-1].done?'disabled':''}>${i&&!career[i-1].done?'Locked':career[i].done?'Replay case':Object.keys(career[i].flags).length?'Resume':'Investigate'} →</button></article>`).join('')}</div></div>`
 }else{
 const m=missions[active],flags=career[active].flags
 const [place,line,action,id,a,b]=m.items[tab],marked=Object.hasOwn(flags,tab)
 html=`<button data-action="back">← Investigations</button><div class="scene" style="--tint:${m.color}"><div class="row"><h3>${m.name}</h3><b>${result?'Inspection report':'Fictional site · '+(tab+1)+' / '+m.items.length}</b></div>`
 if(result){
 html+=`<div class="stack"><h3>${result.points} / ${result.total} points · ${pct(result.score)}</h3>${result.rows.map(({place,id,label,value},i)=>`<div class="paper"><b>${place} · ${label} (${value>0?'+':''}${value})</b><p>${m.items[i][4+m.items[i][6]]}</p>${id?`<a href="#case-${id}">Review ${id} · ${cases.find(c=>c.id===id).title}</a>`:''}</div>`).join('')}<div class="actions"><button data-start="${active}">Retry</button>${active<2?`<button class="ink" data-start="${active+1}">Next investigation →</button>`:'<button class="ink" data-action="back">View career</button>'}</div></div></div>`
 }else{
 html+=`<div class="actions compact">${m.items.map(([name],i)=>`<button data-stop="${i}" aria-pressed="${i===tab}">${name}${Object.hasOwn(flags,i)?' ⚑':''}</button>`).join('')}</div>
 <div class="inspection"><div class="paper storefront"><div class="address"><span aria-hidden="true">● ● ●</span> ${m.name.toLowerCase()}.example / ${place}</div>
 <div class="shop shop-${active}">${['PawMart','MeowCloud','PurrAI'][active]}</div><h3>${line}</h3><button class="ink" data-action="inspect">${action}</button></div>
 <div class="paper"><h3>Officer’s notes</h3><p id="hint">Use the control on the sample page to inspect its behavior.</p><div id="clues" class="stack" hidden><p>① ${a}</p><p>② ${b}</p></div>
 <label><input type="checkbox" id="flag" ${marked?'checked':''}> Flag a violation</label>
 <label>Attach evidence<select id="proof" ${marked?'':'disabled'}><option value="">No evidence</option><option value="0">Observation 1</option><option value="1">Observation 2</option></select></label></div></div>
 <div class="row"><b id="tally">${Object.keys(flags).length} flagged</b>${tab<m.items.length-1?`<button data-stop="${tab+1}">Next stop →</button>`:'<button class="ink" data-action="submit">Submit report</button>'}</div></div>`
 }}
 game.innerHTML=head+html
 if($('#proof')){
 $('#proof').value=career[active].flags[tab]??''
 if($('#flag').checked)inspect()
 }
}
function inspect(){$('#clues').hidden=false;$('#hint').hidden=true}
document.addEventListener('change',e=>{
 if(!['flag','proof'].includes(e.target.id))return
 const flags=career[active].flags
 $('#proof').disabled=!$('#flag').checked
 if($('#flag').checked){flags[tab]=$('#proof').value;inspect()}
 else{delete flags[tab];$('#proof').value=''}
 $('#tally').textContent=Object.keys(flags).length+' flagged'
 $('[data-stop="'+tab+'"]').textContent=missions[active].items[tab][0]+($('#flag').checked?' ⚑':'')
 save()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('#game button')
 if(!b)return
 const {start,stop,action}=b.dataset
 if(action==='inspect'){inspect();$('#clues').scrollIntoView({block:'nearest'});return}
 if(action==='back'){active=-1;result=null}
 if(start!==undefined){active=Number(start);tab=career[active].stop||0;result=null}
 if(stop!==undefined){tab=Number(stop);career[active].stop=tab;save()}
 if(action==='submit'){
 const record=career[active]
 result=evaluateCase(missions[active],record.flags)
 record.best=Math.max(record.best,result.score);record.done=true;record.stop=0;record.flags={};save()
 }
 renderGame()
 const focus=stop!==undefined?$('.storefront button'):$('#game h1')
 focus.focus({preventScroll:true});if(stop!==undefined)focus.closest('.inspection').scrollIntoView({block:'start'});else window.scrollTo(0,0)
})
