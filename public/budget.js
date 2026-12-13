(()=>{
const $=id=>document.getElementById(id)
const fields=['care','visas','room','meals','rides','extra']
const usd=x=>'$'+x.toLocaleString('en-US',{maximumFractionDigits:2})
function update(){
const ok=fields.every(k=>$(k).value!==''&&$(k).checkValidity())
const sum=fields.reduce((t,k)=>t+Number($(k).value),0)
const flight=$('air')
const withAir=flight.value!==''&&flight.checkValidity()
if($('procedure').value==='hair'&&!$('care').value){
$('ground').textContent='Enter clinic quote'
$('full').textContent='—'
$('rupees').textContent=''
return
}
$('ground').textContent=ok?usd(sum):'Check costs'
$('full').textContent=!ok||!flight.checkValidity()?'Check costs':withAir?usd(sum+Number(flight.value)):'Add airfare'
$('rupees').textContent=ok&&$('rate').checkValidity()&&$('rate').value?'≈ ₹'+Math.round((sum+(withAir?Number(flight.value):0))*Number($('rate').value)).toLocaleString('en-IN')+(withAir?' with flights':' before flights'):''
}
function select(){
const opt=$('procedure').selectedOptions[0]
$('care').placeholder=opt.value==='hair'?'USD quote':'USD'
$('care').value=opt.dataset.amount
$('duration').textContent=opt.dataset.note
update()
}
$('procedure').onchange=select
$('tier').onchange=()=>{
const values=[[700,320,180],[375,150,80],[600,225,120],[750,300,150],[1200,450,250]][$('tier').selectedIndex]
;['room','meals','rides'].forEach((k,i)=>$(k).value=values[i])
update()
}
$('planner').oninput=update
let key=new URLSearchParams(location.search).get('procedure')
if([...$('procedure').options].some(o=>o.value===key))$('procedure').value=key
select()
})()
