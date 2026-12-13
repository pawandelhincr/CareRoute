(()=>{
const codes={"AC": "SHP", "AD": "EUR", "AE": "AED", "AF": "AFN", "AG": "XCD", "AI": "XCD", "AL": "ALL", "AM": "AMD", "AO": "AOA", "AR": "ARS", "AS": "USD", "AT": "EUR", "AU": "AUD", "AW": "AWG", "AX": "EUR", "AZ": "AZN", "BA": "BAM", "BB": "BBD", "BD": "BDT", "BE": "EUR", "BF": "XOF", "BG": "EUR", "BH": "BHD", "BI": "BIF", "BJ": "XOF", "BL": "EUR", "BM": "BMD", "BN": "BND", "BO": "BOB", "BQ": "USD", "BR": "BRL", "BS": "BSD", "BT": "BTN", "BV": "NOK", "BW": "BWP", "BY": "BYN", "BZ": "BZD", "CA": "CAD", "CC": "AUD", "CD": "CDF", "CF": "XAF", "CG": "XAF", "CH": "CHF", "CI": "XOF", "CK": "NZD", "CL": "CLP", "CM": "XAF", "CN": "CNY", "CO": "COP", "CR": "CRC", "CU": "CUP", "CV": "CVE", "CW": "XCG", "CX": "AUD", "CY": "EUR", "CZ": "CZK", "DE": "EUR", "DG": "USD", "DJ": "DJF", "DK": "DKK", "DM": "XCD", "DO": "DOP", "DZ": "DZD", "EA": "EUR", "EC": "USD", "EE": "EUR", "EG": "EGP", "EH": "MAD", "ER": "ERN", "ES": "EUR", "ET": "ETB", "EU": "EUR", "FI": "EUR", "FJ": "FJD", "FK": "FKP", "FM": "USD", "FO": "DKK", "FR": "EUR", "GA": "XAF", "GB": "GBP", "GD": "XCD", "GE": "GEL", "GF": "EUR", "GG": "GBP", "GH": "GHS", "GI": "GIP", "GL": "DKK", "GM": "GMD", "GN": "GNF", "GP": "EUR", "GQ": "XAF", "GR": "EUR", "GS": "GBP", "GT": "GTQ", "GU": "USD", "GW": "XOF", "GY": "GYD", "HK": "HKD", "HM": "AUD", "HN": "HNL", "HR": "EUR", "HT": "HTG", "HU": "HUF", "IC": "EUR", "ID": "IDR", "IE": "EUR", "IL": "ILS", "IM": "GBP", "IO": "USD", "IQ": "IQD", "IR": "IRR", "IS": "ISK", "IT": "EUR", "JE": "GBP", "JM": "JMD", "JO": "JOD", "JP": "JPY", "KE": "KES", "KG": "KGS", "KH": "KHR", "KI": "AUD", "KM": "KMF", "KN": "XCD", "KP": "KPW", "KR": "KRW", "KW": "KWD", "KY": "KYD", "KZ": "KZT", "LA": "LAK", "LB": "LBP", "LC": "XCD", "LI": "CHF", "LK": "LKR", "LR": "LRD", "LS": "ZAR", "LT": "EUR", "LU": "EUR", "LV": "EUR", "LY": "LYD", "MA": "MAD", "MC": "EUR", "MD": "MDL", "ME": "EUR", "MF": "EUR", "MG": "MGA", "MH": "USD", "MK": "MKD", "ML": "XOF", "MM": "MMK", "MN": "MNT", "MO": "MOP", "MP": "USD", "MQ": "EUR", "MR": "MRU", "MS": "XCD", "MT": "EUR", "MU": "MUR", "MV": "MVR", "MW": "MWK", "MX": "MXN", "MY": "MYR", "MZ": "MZN", "NA": "NAD", "NC": "XPF", "NE": "XOF", "NF": "AUD", "NG": "NGN", "NI": "NIO", "NL": "EUR", "NO": "NOK", "NP": "NPR", "NR": "AUD", "NU": "NZD", "NZ": "NZD", "OM": "OMR", "PA": "PAB", "PE": "PEN", "PF": "XPF", "PG": "PGK", "PH": "PHP", "PK": "PKR", "PL": "PLN", "PM": "EUR", "PN": "NZD", "PR": "USD", "PS": "ILS", "PT": "EUR", "PW": "USD", "PY": "PYG", "QA": "QAR", "RE": "EUR", "RO": "RON", "RS": "RSD", "RU": "RUB", "RW": "RWF", "SA": "SAR", "SB": "SBD", "SC": "SCR", "SD": "SDG", "SE": "SEK", "SG": "SGD", "SH": "SHP", "SI": "EUR", "SJ": "NOK", "SK": "EUR", "SL": "SLE", "SM": "EUR", "SN": "XOF", "SO": "SOS", "SR": "SRD", "SS": "SSP", "ST": "STN", "SV": "USD", "SX": "XCG", "SY": "SYP", "SZ": "SZL", "TA": "GBP", "TC": "USD", "TD": "XAF", "TF": "EUR", "TG": "XOF", "TH": "THB", "TJ": "TJS", "TK": "NZD", "TL": "USD", "TM": "TMT", "TN": "TND", "TO": "TOP", "TR": "TRY", "TT": "TTD", "TV": "AUD", "TW": "TWD", "TZ": "TZS", "UA": "UAH", "UG": "UGX", "UM": "USD", "US": "USD", "UY": "UYU", "UZ": "UZS", "VA": "EUR", "VC": "XCD", "VE": "VES", "VG": "USD", "VI": "USD", "VN": "VND", "VU": "VUV", "WF": "XPF", "WS": "WST", "XK": "EUR", "YE": "YER", "YT": "EUR", "ZA": "ZAR", "ZM": "ZMW", "ZW": "ZWG"}
const $=id=>document.getElementById(id),names=new Intl.DisplayNames('en',{type:'region'})
const countries=Object.keys(codes).sort((a,b)=>names.of(a).localeCompare(names.of(b)))
for(const c of countries)$('country').add(new Option(names.of(c),c))
$('country').value='US'
for(const c of [...new Set(Object.values(codes))].sort())$('currency').add(new Option(c,c))
$('currency').value='USD'
$('pick').innerHTML=$('procedure').innerHTML
let prices,manual=false,requested=false
function currency(){
 const c=$('currency').value
 $('fxwrap').hidden=c==='USD'
 $('fxlabel').textContent=c+' per US dollar'
 $('fx').value=c==='USD'?1:prices?.rates[c]||''
 $('source').textContent=prices?.rates[c]?'Reference rate · '+prices.time_last_update_utc.slice(5,16)+' · editable':'Enter your bank’s exchange rate.'
 if(c!=='USD'&&!requested){
 requested=true
 fetch('https://open.er-api.com/v6/latest/USD',{referrerPolicy:'no-referrer'}).then(r=>r.json()).then(data=>{
 if(data.result==='success'){prices=data;if(!manual)currency()}
 }).catch(()=>{})
 }
 render()
}
const valid=k=>$(k).value!==''&&$(k).validity.valid
function compare(home,india){
 const difference=Math.round((home-india)*100)/100
 return {difference,percentage:home?Math.abs(difference/home*100):null,scale:Math.max(home,india)||1}
}
function render(){
 const c=$('currency').value,rate=+$('fx').value,travel=$('trip').checked
 const money=x=>new Intl.NumberFormat('en-US',{style:'currency',currency:c,currencyDisplay:'code',maximumFractionDigits:2}).format(x)
 const local=+$('quote').value,fields=['visas','room','meals','rides','extra']
 const extras=fields.reduce((s,k)=>s+Number($(k).value),0)
 const amount=(+$('care').value+(travel?extras+Number($('air').value):0))*rate
 const error=!valid('care')?'Enter the India quote':!valid('fx')||rate<=0?'Enter the exchange rate':travel&&!fields.every(valid)?'Check travel costs':travel&&!valid('air')?'Enter return airfare':''
 $('travelbox').hidden=!travel
 $('editTrip').textContent='Edit visas, stay, meals, transfers and extras ($'+extras.toLocaleString('en-US')+') ↓'
 $('origin').textContent=names.of($('country').value)
 $('indiaLabel').textContent=travel?'India with travel':'India'
 $('homePrice').textContent=valid('quote')?money(local):'—'
 $('indiaPrice').textContent=error?'—':money(amount)
 $('scope').textContent=travel?'Includes the India budget for one patient and one attendant, including flights. Review the sample stay and other costs below.':'Treatment only. Select travel to include visas, stay, meals, transport, extras and airfare.'
 const missing=error||(!valid('quote')?'Enter your local quote':'')
 const {difference,percentage,scale}=compare(local,amount)
 $('homeBar').style.width=missing?'0%':100*local/scale+'%'
 $('indiaBar').style.width=missing?'0%':100*amount/scale+'%'
 $('result').textContent=missing||(difference===0?'Same estimated cost':money(Math.abs(difference))+(difference>0?' less in India':' more in India'))
 $('percent').textContent=missing?'Compare both costs in '+c:percentage===null?'Your local quote is zero.':percentage.toLocaleString('en-US',{maximumFractionDigits:2})+'% '+(difference===0?'difference':difference>0?'below your local quote':'above your local quote')
}
function sync(){
 if($('pick').value!==$('procedure').value)$('quote').value=''
 $('pick').value=$('procedure').value
 $('indiaFee').value=$('care').value
 $('feeNote').textContent=$('duration').textContent.replace('Midpoint prefilled','Edit to match your clinic quote')
 $('fare').value=$('air').value
 render()
}
$('country').onchange=()=>{$('currency').value=codes[$('country').value];$('currency').onchange()}
$('currency').onchange=()=>{manual=false;$('quote').value='';currency()}
$('pick').onchange=()=>{$('quote').value='';$('procedure').value=$('pick').value;$('procedure').onchange();sync()}
$('controls').oninput=e=>{
 const k=e.target.id
 if(k==='fx'){manual=true;$('source').textContent='Your rate'}
 if(k==='indiaFee'||k==='fare'){$(k==='fare'?'air':'care').value=e.target.value;$('planner').oninput()}
 render()
}
$('planner').addEventListener('input',sync)
$('planner').addEventListener('change',sync)
currency();sync()
})()
