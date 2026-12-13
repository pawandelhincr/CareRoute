(()=>{
const $=id=>document.getElementById(id),fields=['display','country','language','city']
const steps=['Journey created','Enquiry received','Hospital review','Plan and quote ready','Travel planning','Hospital visit and follow-up','Journey complete']
async function api(path='',data={}){
const r=await fetch('/api/profile'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),cache:'no-store'})
if(r.status===401){$('member').hidden=$('signout').hidden=true;$('guest').hidden=false;$('status').textContent='';$('heading').textContent=location.search?'Create account':'My profile';return null}
if(!r.ok&&r.headers.get('content-type')?.includes('text/html'))throw Error('Sign in again to continue.')
const v=await r.json();if(!r.ok)throw Error(v.error||'Please retry.');return v
}
async function load(refresh=false){
const data=await api();if(!data)return
const {profile,journeys,email}=data
$('member').hidden=$('signout').hidden=false;$('guest').hidden=true;$('status').textContent=''
$('email').textContent=email
$('heading').textContent=profile?'My profile':'Create your profile'
$('badge').textContent=profile?Array.from(profile.display)[0].toUpperCase():'＋'
if(!profile)return
if(!refresh)fields.forEach(f=>$(f).value=profile[f])
$('save').textContent='Save changes';$('tools').hidden=false
$('empty').textContent=journeys.length?'':'No linked journeys yet.'
$('cases').replaceChildren()
for(const j of journeys){
const el=document.createElement('div');el.textContent=j.ref+' · '+steps[j.stage]
const small=document.createElement('small');small.textContent='Step '+(j.stage+1)+' of 7 · '+new Date(j.updated).toLocaleString()
el.append(small);$('cases').append(el)
}}
$('edit').onsubmit=async e=>{e.preventDefault();try{if(await api('/save',Object.fromEntries(fields.map(f=>[f,$(f).value])))){await load();$('note').textContent='Profile saved.'}}catch(err){$('note').textContent=err.message}}
$('link').onsubmit=async e=>{e.preventDefault();try{if(await api('/link',{code:$('private').value})){$('private').value='';await load(true);$('message').textContent='Journey linked.'}}catch(err){$('message').textContent=err.message}}
$('refresh').onclick=()=>load(true).catch(err=>$('message').textContent=err.message)
window.onpageshow=e=>{if(e.persisted)location.reload()}
load().catch(()=>{$('status').textContent='Could not load your account. Please sign in or retry.';$('guest').hidden=false})
})()
