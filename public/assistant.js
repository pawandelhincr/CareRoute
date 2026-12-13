(()=>{
const [idf,examples,terms]=faqModel,ids=new Map(terms.map((t,i)=>[t,i]))
function classify(q){
 let v={},s=' '+q+' '
 for(let i=0;i<s.length;i++)for(let n of [3,4]){
 if(i+n>s.length)continue
 let t=s.slice(i,i+n),k=ids.get(t)
 if(k!==undefined)v[k]=(v[k]||0)+idf[t]
 }
 let len=Math.hypot(...Object.values(v)),best=.35,intent=-1
 for(let [j,row] of examples){
 let score=Object.keys(row).reduce((a,k)=>a+row[k]*(v[k]||0),0)/len
 if(score>best){best=score;intent=j}
 }
 return intent
}
let last=-1,h=false,active=null
function reply(raw){
let q=raw.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim()
if(/\b(kya|hai|hoga|kitn[aei]|kaise|mujhe|muje|khana|namaste|batao|chahiye|ka|ki|bhi|lagega|kharcha)\b/.test(q))h=true
if(/english/.test(q))h=false
let say=(a,b)=>h?b:a
if(/emergency|chest pain|breath|bleeding|unconscious|seene me|saans/.test(q))return say('If this is happening now, call 112 in India or your local emergency number immediately. Do not wait for chat.','India mein abhi 112 ya apna local emergency number call karein. Chat ke jawab ka wait na karein.')
if(/police|safety|ambulance|embassy|consulate|fire brigade|fire station|helpline/.test(q))return {text:say("In an emergency in India call 112 now. Find local numbers and embassy contacts here.","India mein emergency ke liye abhi 112 call karein. Local aur embassy contacts yahan hain."),guide:["","Emergency contacts","safety/"]}
if(/pain|symptom|medicine|dosage|diagnos|dard|swelling|fever|safe for me|should i|risk|eligible|can i have surgery|need surgery|complication|blood|infection|dawa/.test(q))return say('Please ask a qualified clinician about symptoms, treatment or personal risks. I can help with travel and budget questions.','Symptoms aur treatment ke liye doctor se baat karein. Main travel aur budget mein madad kar sakti hoon.')
if(/fly home|after surgery|safe to fly|when can i fly/.test(q))return say("Ask your surgeon and airline for clearance before booking.","Return flight se pehle surgeon aur airline se clearance lein.")
if(/hair|scalp|baal|\b(fue|fut)\b/.test(q)||(location.pathname.includes('hair-transplant')&&/cost|price|graft|package|kitna/.test(q)&&!/visa|flight|hotel|knee/.test(q)))return {text:say('Hair transplant fees depend on graft count and technique. Ask for a written FUE or FUT quote on WhatsApp, then enter it in the travel calculator.','Hair transplant ka rate graft count aur technique par depend karta hai. WhatsApp par FUE ya FUT ka quote lein aur calculator mein daalein.'),guide:['','Hair transplant','hair-transplant-in-india/']}
if(/track|onboard|my status|my journey|review/.test(q))return {text:"Use your private code in the tracker. Do not paste it into chat. Reviews open after completion.",guide:["","Journey tracker","#journey"]}
if(/hospital/.test(q)&&/delhi|ncr|gurgaon|gurugram|noida|ghaziabad/.test(q))return {text:"The first ten Delhi NCR hospitals in the 2026 India ranking are in New Delhi and Gurugram.",guide:["","Delhi NCR hospitals","#ncr-hospitals"]}
if(/top.*hospital|best.*hospital|hospital list|hospital ranking|hospitals in india/.test(q))return {text:"Browse the 2026 Newsweek and Statista India ranking. Filter by city to see hospital websites and maps.",guide:["","Top 10 hospitals","#hospitals"]}
if(/compar|savings|cheaper/.test(q))return {text:say("Select your country and enter a local quote. You can include travel for two.","Country select karke apna local quote daalein. Travel bhi add kar sakte hain."),guide:["","Compare costs","#compare"]}
const rates=[["bypass|cabg", "Heart bypass (CABG) \u00b7 $4,500\u2013$8,000 \u00b7 \u20b93.8\u20136.8 lakh \u00b7 6\u20138 days", "cabg"], ["kidney", "Kidney transplant \u00b7 $10,000\u2013$14,500 \u00b7 \u20b98.5\u201312.5 lakh \u00b7 10\u201314 days", "kidney"], ["liver", "Liver transplant \u00b7 $22,000\u2013$32,000 \u00b7 \u20b918.5\u201327 lakh \u00b7 14\u201321 days", "liver"], ["knee|hip", "Single knee or hip replacement \u00b7 $4,000\u2013$6,500 \u00b7 \u20b93.4\u20135.5 lakh \u00b7 4\u20136 days", "joint"], ["chemo", "Chemotherapy per cycle \u00b7 $800\u2013$1,500 \u00b7 \u20b965,000\u20131.25 lakh \u00b7 Day care or 1\u20132 days", "chemo"], ["radiation|cancer surgery", "Cancer surgery or radiation \u00b7 $4,500\u2013$10,000 \u00b7 \u20b93.8\u20138.5 lakh \u00b7 5\u201310 days, varies by plan", "radiation"], ["brain tum|spine|spinal", "Brain tumour or spine surgery \u00b7 $5,000\u2013$9,500 \u00b7 \u20b94.2\u20138 lakh \u00b7 5\u20138 days", "brain"], ["ivf", "IVF per cycle \u00b7 $2,500\u2013$4,000 \u00b7 \u20b92.1\u20133.4 lakh \u00b7 Outpatient \u00b7 2\u20133 weeks locally", "ivf"], ["dental implant|tooth implant", "Dental implant per tooth \u00b7 $400\u2013$700 \u00b7 \u20b935,000\u201360,000 \u00b7 Outpatient \u00b7 7\u201310 days locally", "dental"]]
if(/visa/.test(q))return say('Budget $160 for two visas at $80 each. Check eligibility and actual fees on the Indian visa portal.','Do visas ka sample $160 hai. Actual fees Indian visa portal par check karein.')
if(/flight|airfare|ticket/.test(q)&&!/after|safe|fly home/.test(q))return say('Flights are separate. Enter the return fare for both travellers in the trip calculator.','Flights alag hain. Calculator mein dono ka return fare daalein.')
if(/both knees|bilateral/.test(q))return say('The estimate covers one joint. Request a separate quote for both knees.','Dono knees ka alag quote lein.')
let hit=rates.find(([rx])=>new RegExp(rx).test(q))
if(hit&&!/food|meal|hotel|stay cost|attendant|transport/.test(q))return {text:hit[1]+say('. Treatment estimate before travel. Confirm with the hospital.','. Travel alag hai. Hospital se confirm karein.'),guide:['','Trip budget','?procedure='+hit[2]+'#budget']}
const guides=[["heart|bypass|cabg|cardiac|angioplasty|valve", "Heart surgery", "heart-surgery-in-india/", "CABG, valve replacement, angioplasty and paediatric heart surgery"], ["kidney|liver|organ transplant|bone marrow|bmt", "Transplants", "organ-transplant-in-india/", "Kidney, liver and bone marrow transplants"], ["cancer|oncology|chemo|radiation|proton|cyberknife|leukemia", "Cancer treatment", "cancer-treatment-in-india/", "Chemotherapy, radiation therapy and cancer surgery"], ["hip|spine|spinal|orthopedic|orthopaedic", "Joint and spine care", "joint-replacement-in-india/", "Knee replacement, hip replacement and complex spine surgery"], ["brain|neuro|parkinson|dbs|stroke rehab", "Neurology and neurosurgery", "neurosurgery-in-india/", "Brain surgery, deep brain stimulation and stroke rehabilitation"], ["ivf|icsi|fertility", "Fertility and IVF", "ivf-treatment-in-india/", "IVF, ICSI and assisted reproductive treatments"], ["dental|tooth|teeth|hair|cosmetic|reconstructive|cataract|lasik|retina|eye", "Dental, eye and cosmetic care", "dental-eye-cosmetic-in-india/", "Dental reconstruction, hair transplants, eye and cosmetic surgery"], ["ayurved|wellness|panchakarma|arthritis|stress|chronic pain", "Ayurveda and wellness", "ayurveda-in-india/", "Ayurveda, stress management and recovery retreats"]]
let topic=guides.find(([rx])=>new RegExp(rx).test(q))
if(/knee/.test(q))active=null
if(topic)active=topic
let guide=topic||active||guides.find(g=>location.pathname==='/'+g[2])
if(guide&&!/visa|flight|hotel|whatsapp|human|hello|^hi$|thanks|knee/.test(q)){
 last=-1
 return {text:guide[3]+say('. Ask our team for an individual quote on WhatsApp.','. Quote ke liye WhatsApp par team se baat karein.'),guide}
}
if(guide&&/visa|flight|hotel/.test(q))return say('Travel costs depend on your route, passport and length of stay. Ask our team for a separate travel estimate.','Travel ka kharcha route, passport aur stay par depend karta hai. WhatsApp par quote maangein.')
let i=classify(q)
if(/after surgery|fly home|safe to fly/.test(q))i=10
else if(/not included|not covered|extra cost/.test(q))i=9
else if(/which hospital|hospital name/.test(q))i=12
else if(/\b(visa|passport)\b/.test(q))i=2
else if(/flight|airfare|ticket/.test(q))i=3
else if(/homestay|hotel|accommodation/.test(q))i=4
else if(/\b(food|meals|khana)\b/.test(q))i=5
else if(/\b(cost|price|total|kitna|how much)\b/.test(q)&&!/surgery cost|implant/.test(q))i=0
if(/hip|heart|dental|cancer|both knees|bilateral|ivf/.test(q))i=-1
if(last>=2&&last<=7&&/^(how much|price|cost|kitna|is it included|what about that|kitna lagega)$/.test(q))i=last
if(last===0&&/^(yes|yes please|sure|ok|haan|ha|ji|batao|please)$/.test(q))i=1
if(i>=0&&i<13)last=i
if(i>=2&&i<=7)return say('Sample for two before flights: visas $160, 14 nights $700, meals $320 and transport $180. Treatment varies by procedure.','Do logon ka sample: visa $160, 14 raat $700, khana $320 aur cab $180. Treatment aur flights alag hain.')
switch(i){
case 0:return say('The Delhi NCR example for two is $6,860 before flights. Which procedure are you considering?','Do logon ka Delhi NCR example $6,860 hai, flights alag. Kaunsa treatment chahiye?')
case 1:case 8:return say('The example includes one patient’s treatment, two visas, shared lodging, meals and local rides for two. Add flights and any extra attendant nights separately.','Sample mein ek patient ka treatment aur do logon ke visas, stay, meals aur cab hain. Flights aur extra nights alag hain.')
case 9:return say('Extra tests, complications, longer stays, outpatient medicines, additional physiotherapy, insurance and extra companion costs are separate.','Extra tests, complications, extra stay, discharge ke baad medicines, extra physio, insurance aur extra companion ka kharcha alag hai.')
case 10:return say('Please get clearance from your surgeon and airline before booking your return. The 14 nights are only a budget example.','Return flight se pehle surgeon aur airline se clearance lein. 14 raat sirf budget ka example hai.')
case 11:return say('Tap “Talk to our team on WhatsApp” below to ask about dates or a written quote. Your chat here stays on this page.','Dates ya quote ke liye neeche WhatsApp link dabayein. Yeh chat forward nahi hogi.')
case 12:return say('The example is for New Delhi, India. Please confirm the hospital and surgeon with the team before booking.','Sample New Delhi, India ka hai. Hospital aur surgeon ka naam team se confirm karein.')
case 13:return say('Hello! Would you like to start with costs, travel or accommodation?','Namaste! Aapko cost, travel ya stay ke baare mein jaanna hai?')
case 14:return say('You’re welcome! I’m here if you have another question.','Zaroor! Aap aur bhi sawaal pooch sakte hain.')
default:return say('I don’t have a confirmed answer for that. Try asking about treatment guides, visa or stay, or contact our team below.','Iska confirmed jawab mere paas nahi hai. Package, visa ya stay poochhein ya WhatsApp par team se baat karein.')
}}
if(typeof document==='undefined'){module.exports=reply;return}
document.body.insertAdjacentHTML('beforeend','<button id="ask" aria-controls="panel" aria-expanded="false">✦ Ask Mira · AI chat</button><div hidden id="panel" role="dialog" aria-label="Mira FAQ assistant"><header><div><b>Mira · AI FAQ assistant</b><small>CareRoute India · English & Hinglish</small></div><button aria-label="Close chat">✕</button></header><div id="log" role="log" aria-live="polite"></div><div id="topics"><button>Knee cost</button><button>Visa</button><button>Homestay</button><button>Flights</button></div><form><input aria-label="Your question" required maxlength="400" autocomplete="off" placeholder="Ask a question…"><button>Send</button></form><a href="https://wa.me/919582189075" target="_blank" rel="noopener noreferrer">Talk to our team on WhatsApp ↗</a></div>')
let $=s=>document.querySelector(s),panel=$('#panel'),ask=$('#ask'),log=$('#log'),input=$('#panel input')
function bubble(t,m=false){let el=document.createElement('div');if(t.guide){el.textContent=t.text;let a=document.createElement('a');a.href='/'+t.guide[2];a.textContent=t.guide[1]+' ↗';el.append(a)}else el.textContent=t;if(m)el.className='mine';log.append(el);log.scrollTop=log.scrollHeight}
bubble('Hi, I’m Mira! I can help you plan a medical trip to India. What would you like to know?')
bubble('Please keep personal and medical details private. I can’t provide medical advice.')
function toggle(show){panel.hidden=!show;ask.hidden=show;$('.chat').hidden=show;ask.setAttribute('aria-expanded',show);(show?input:ask).focus()}
ask.onclick=()=>toggle(true)
$('#panel header button').onclick=()=>toggle(false)
panel.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
function send(t){if(!t.trim())return;bubble(t,true);input.value='';bubble(reply(t));input.focus()}
$('#panel form').onsubmit=e=>{e.preventDefault();send(input.value)}
$('#topics').onclick=e=>{if(e.target.tagName==='BUTTON')send(e.target.textContent)}
})()
