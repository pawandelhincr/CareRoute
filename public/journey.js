(()=>{
const $=id=>document.getElementById(id)
const stages=[
['Journey created','Send your CR reference to the coordinator on WhatsApp.'],
['Enquiry received','Confirm your needs and ask how to share documents securely.'],
['Hospital review','Wait for the hospital to review your case.'],
['Plan and quote ready','Review the written estimate and confirm dates.'],
['Travel planning','Confirm visas, flights, accommodation and transfers.'],
['Hospital visit and follow-up','Follow your care team’s instructions and confirm follow-up arrangements.'],
['Journey complete','You can now review your coordination experience.']]
function node(type,text,parent){const n=document.createElement(type);n.textContent=text;parent.append(n);return n}
async function api(action,data){
const res=await fetch('/api/'+action,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})
const v=await res.json()

if(!res.ok)throw Error(v.error||'Please try again.')
return v
}
if($('dashboard')){
async function load(){
try{
const rows=await api('admin/list',{})
$('login').hidden=true;$('login').style.display='none';$('dashboard').hidden=false
$('msg').textContent=rows.length+' journeys'
$('cases').replaceChildren()
for(const r of rows){
const card=node('article','',$('cases'));card.dataset.ref=r.ref
node('b',r.ref,card);node('p','Last update · '+new Date(r.updated).toLocaleString(),card)
const sel=node('select','',card);stages.forEach(([label],i)=>sel.add(new Option(label,i)));sel.value=r.stage
function action(label,data){
node('button',label,card).onclick=async e=>{
e.target.disabled=true
try{await api('admin/update',{ref:r.ref,...data()});await load()}catch(err){e.target.disabled=false;alert(err.message)}
}}
action('Save stage',()=>({stage:Number(sel.value)}))
if(r.stars){
node('p',['Pending','Published','Hidden'][r.visibility]+' · '+r.stars+'/5 · '+r.feedback,card)
if(r.visibility!==1)action('Publish review',()=>({visibility:1}))
if(r.visibility!==2)action('Hide review',()=>({visibility:2}))
}
}
$('filter').oninput()
}catch(err){$('msg').textContent=err.message}
}
$('filter').oninput=()=>{for(const card of $('cases').children)card.hidden=!card.dataset.ref.includes($('filter').value.trim().toUpperCase())}
$('reload').onclick=load;load();return
}
let token=''
function steps(stage){
$('steps').replaceChildren()
stages.forEach(([title,tip],i)=>{
const item=node('li','',$('steps'));item.className=i===stage?'now':i<stage?'done':''
const text=node('div','',item);node('b',title+(stage===i?' · Current':''),text);node('small',tip,text)
})
}
steps(-1)
async function show(action,code=''){
$('notice').textContent='Checking…'
for(const id of ['begin','refresh','leave'])$(id).disabled=true
try{
const r=await api(action,{code})
token=r.code||code
$('secret').value='';$('startPanel').hidden=true;$('statusPanel').hidden=false
$('ref').textContent=r.ref;$('stageLabel').textContent='Step '+(r.stage+1)+' of 7'
$('current').textContent=stages[r.stage][0];$('nextStep').textContent=stages[r.stage][1]
$('stamp').textContent='Updated '+new Date(r.updated).toLocaleString()
$('connect').href='https://wa.me/919582189075?text='+encodeURIComponent('Hello CareRoute India, my journey reference is '+r.ref+'. Please help me with the next step.')
if(r.code){$('saveKey').hidden=false;$('privateCode').textContent=token}
const eligible=r.stage===6&&!r.stars
$('reviewForm').hidden=$('writeLink').hidden=!eligible
$('unlock').hidden=true
$('reviewHint').textContent=r.stars?['Review received for moderation.','Your review is published.','Your review is not public.'][r.visibility]:eligible?'Share your experience anonymously.':'Reviews open once your coordinator marks the journey complete.'
steps(r.stage);$('notice').textContent=''
}catch(err){$('notice').textContent=err.message}
finally{for(const id of ['begin','refresh','leave'])$(id).disabled=false}
}
$('begin').onclick=()=>show('start')
$('lookup').onsubmit=e=>{e.preventDefault();show('track',$('secret').value.trim())}
$('refresh').onclick=()=>show('track',token)
$('leave').onclick=()=>{if(!$('saveKey').hidden&&!confirm('Have you saved your private code? You will need it to return.'))return;location.reload()}
$('copyKey').onclick=async()=>{try{await navigator.clipboard.writeText(token);$('copyKey').textContent='Copied'}catch{$('notice').textContent='Select the code above and copy it manually.'}}
$('reviewForm').onsubmit=async e=>{
e.preventDefault()
try{await api('review',{code:token,stars:Number($('stars').value),feedback:$('feedback').value});$('reviewForm').hidden=true;$('reviewForm').reset();$('reviewMessage').textContent='Thank you. Your review is awaiting moderation.';await show('track',token)}
catch(err){$('reviewMessage').textContent=err.message}
}
api('reviews').then(rows=>{
const list=$('feedbackList');list.textContent=rows.length?'':'No published reviews yet. Feedback appears here after moderation.'
for(const r of rows){const card=node('article','★'.repeat(r.stars)+' '+r.stars+'/5',list);node('p',r.feedback,card);node('small','Anonymous customer',card)}
}).catch(()=>$('feedbackList').textContent='Reviews are temporarily unavailable.')
})()
