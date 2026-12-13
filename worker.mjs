function reply(obj,status=200){return Response.json(obj,{status,headers:{'Cache-Control':'private, no-store'}})}
const fail=(msg,status=400)=>reply({error:msg},status)
const cacheFor=mime=>/^image\//.test(mime)?'public, max-age=604800':/javascript|css/.test(mime)?'public, max-age=300, stale-while-revalidate=86400':'no-cache'
// Fixed-window counter in D1. Fails open (returns true) if the table is missing or D1 errors, so a late migration never takes the site down.
async function allow(db,key,max,windowSec){
 try{
 const nowSec=Math.floor(Date.now()/1000),w=Math.floor(nowSec/windowSec)
 const row=await db.prepare('INSERT INTO ratelimit(k,w,n,exp) VALUES(?,?,1,?) ON CONFLICT(k,w) DO UPDATE SET n=n+1 RETURNING n').bind(key,w,(w+1)*windowSec).first()
 if(Math.random()<.02)await db.prepare('DELETE FROM ratelimit WHERE exp<?').bind(nowSec).run()
 return row.n<=max
 }catch{return true}
}
async function hash(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),v=>v.toString(16).padStart(2,'0')).join('')}
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname
 if(!path.startsWith('/api/')){
 if(!files[path]&&files[path+'/'])return Response.redirect(url.origin+path+'/'+url.search,302)
 const file=files[path]
 if(!file)return new Response('Page not found',{status:404})
 const [mime,data,etag]=file
 const headers={'Content-Type':mime+(mime.startsWith('image')?'':'; charset=utf-8'),'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Cache-Control':cacheFor(mime)}
 if(etag){headers.ETag='"'+etag+'"';if(req.headers.get('if-none-match')===headers.ETag)return new Response(null,{status:304,headers})}
 return new Response(mime==='image/webp'?Uint8Array.from(atob(data),c=>c.charCodeAt(0)):data,{headers})
 }
 try{
 const db=env.DB,now=new Date().toISOString()
 if(path==='/api/reviews')return reply((await db.prepare('SELECT stars,feedback FROM journeys WHERE visibility=1 ORDER BY updated DESC LIMIT 50').all()).results)
 if(req.method!=='POST'||req.headers.get('content-type')!=='application/json'||req.headers.get('origin')!==url.origin)return fail('Invalid request',403)
 const body=await req.text()
 if(body.length>3000)return fail('Request too long')
 let data
 try{data=JSON.parse(body)}catch{return fail('Invalid request')}
 if(!data||typeof data!=='object'||Array.isArray(data))return fail('Invalid request')
 const {code,stars,feedback,ref,stage,visibility}=data
 const ip=req.headers.get('cf-connecting-ip')||(req.headers.get('x-forwarded-for')||'').split(',')[0].trim()
 const ipKey=ip?(await hash(ip)).slice(0,16):'unknown',scale=ip?1:40
 const throttled=(name,max,sec)=>allow(db,name+':'+ipKey,max*scale,sec).then(ok=>ok?null:fail('Too many requests. Please wait a few minutes and try again.',429))
 const uid=req.headers.get('oai-authenticated-user-id')
 const account=uid?await hash(uid):null
 const profile=account?await db.prepare('SELECT display,country,language,city FROM profiles WHERE owner=?').bind(account).first():null
 if(path.startsWith('/api/profile')){
 if(!account)return fail('Sign in to continue.',401)
 if(path==='/api/profile/save'){
 const {display,country,language,city}=data
 if(![display,country,language,city].every(v=>typeof v==='string'&&v.length<=80)||!display.trim())return fail('Enter a display name and use up to 80 characters per field.')
 await db.prepare('INSERT INTO profiles(owner,display,country,language,city) VALUES(?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET display=excluded.display,country=excluded.country,language=excluded.language,city=excluded.city').bind(account,display.trim(),country.trim(),language.trim(),city.trim()).run()
 return reply({ok:true})
 }
 if(path==='/api/profile/link'){
 if(!profile||typeof code!=='string')return fail('Save your profile first.')
 const slow=await throttled('link',20,600);if(slow)return slow
 const r=await db.prepare('UPDATE journeys SET account=? WHERE digest=? AND (account IS NULL OR account=?)').bind(account,await hash(code.trim().toLowerCase()),account).run()
 return r.meta.changes?reply({ok:true}):fail('Invalid code or journey already linked to another account.')
 }
 const journeys=profile?(await db.prepare('SELECT ref,stage,updated FROM journeys WHERE account=? ORDER BY updated DESC').bind(account).all()).results:[]
 return reply({profile,journeys,email:req.headers.get('oai-authenticated-user-email')||''})
 }
 if(path.startsWith('/api/admin/')){
 const email=req.headers.get('oai-authenticated-user-email')
 if(!email||!env.COORDINATOR||email.toLowerCase()!==env.COORDINATOR.toLowerCase())return fail('Sign in with the authorised coordinator account.',403)
 if(path==='/api/admin/list')return reply((await db.prepare('SELECT ref,stage,updated,stars,feedback,visibility FROM journeys ORDER BY updated DESC').all()).results)
 if(Number.isInteger(stage)&&stage>=0&&stage<=6)await db.prepare('UPDATE journeys SET stage=?,updated=? WHERE ref=?').bind(stage,now,ref).run()
 else if([1,2].includes(visibility))await db.prepare('UPDATE journeys SET visibility=? WHERE ref=? AND stars IS NOT NULL').bind(visibility,ref).run()
 else return fail('Invalid change')
 return reply({ok:true})
 }
 if(path==='/api/start'){
 const slow=await throttled('start',5,3600);if(slow)return slow
 const token=crypto.randomUUID(),id='CR-'+crypto.randomUUID().slice(0,13).replace('-','').toUpperCase()
 await db.prepare('INSERT INTO journeys(ref,digest,updated,account) VALUES(?,?,?,?)').bind(id,await hash(token),now,profile?account:null).run()
 return reply({code:token,ref:id,stage:0,updated:now})
 }
 if(typeof code!=='string')return fail('Enter your private code')
 const slow=await throttled('code',30,600);if(slow)return slow
 const key=await hash(code.trim().toLowerCase())
 const row=await db.prepare('SELECT ref,stage,updated,stars,visibility FROM journeys WHERE digest=?').bind(key).first()
 if(!row)return fail('Code not found. Check your private code, not the CR reference.',404)
 if(path==='/api/track')return reply(row)
 if(path==='/api/review'&&row.stage===6&&Number.isInteger(stars)&&stars>=1&&stars<=5&&typeof feedback==='string'&&feedback.trim().length>=5&&feedback.length<=500){
 const res=await db.prepare('UPDATE journeys SET stars=?,feedback=?,visibility=0 WHERE digest=? AND stage=6 AND stars IS NULL').bind(stars,feedback.trim(),key).run()
 return res.meta.changes?reply({ok:true}):fail('Review already submitted.')
 }
 return fail('Reviews open once your coordinator completes your journey.')
 }catch{return fail('Service temporarily unavailable. Please retry.',503)}
}}
