// An update installs the small application first. Videos and narration are independent.
importScripts('./files.js')
const base=new URL('./',self.location)
const prefix='dr9-guest:'+base.pathname+':'
const current=prefix+self.edition
const library=prefix+'media'
const url=path=>new URL(path,base).href
const core=self.paths.filter(p=>!p.startsWith('assets/')||p.endsWith('.ttf'))
const media=self.paths.filter(p=>!core.includes(p))
const targets=new Map(self.paths.map(p=>[url(p),p]))
const key=p=>url(p)+'?v='+self.sums[p]
const filesToKeep=new Set(media.map(key))
let busy,available=false
async function verified(response,p){
 if(!response?.ok||response.status!==200)return false
 const digest=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer())
 const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
 return hash.startsWith(self.sums[p])
}
async function download(p){
 const res=await fetch(key(p),{cache:'reload'})
 if(!await verified(res,p))throw Error('Incomplete file: '+p)
 return res
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const box=await caches.open(current)
 await Promise.all(core.map(async p=>box.put(url(p),await download(p))))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
async function broadcast(status){
 const clients=await self.clients.matchAll({type:'window'})
 for(const client of clients)client.postMessage({dr9:status,edition:self.edition})
}
async function saveMedia(){
 const box=await caches.open(library)
 const names=(await caches.keys()).filter(n=>n.startsWith(prefix)&&n!==library&&n!==current)
 const legacy=await Promise.all(names.map(n=>caches.open(n)))
 const existing=new Set((await box.keys()).map(r=>r.url))
 const missing=media.filter(p=>!existing.has(key(p)))
 if(missing.length)await broadcast('saving')
 let failed=0
 async function save(p){
  // Copy one old asset at a time and verify it before reusing or releasing its space.
  for(const old of legacy){
   const res=await old.match(url(p))
   if(res&&await verified(res,p)){
    await box.put(key(p),res)
    await old.delete(url(p))
    return
   }
  }
  await box.put(key(p),await download(p))
 }
 for(let i=0;i<missing.length;i+=4){
  const result=await Promise.allSettled(missing.slice(i,i+4).map(save))
  failed+=result.filter(r=>r.status==='rejected').length
 }
 if(failed)return broadcast('partial')
 for(const name of names)await caches.delete(name)
 for(const req of await box.keys())if(!filesToKeep.has(req.url))await box.delete(req)
 available=true
 await broadcast('saved')
}
function prepare(){
 if(available)return broadcast('saved')
 if(!busy)busy=saveMedia().catch(()=>broadcast('partial')).finally(()=>{busy=null})
 return busy
}
self.addEventListener('message',event=>{
 if(event.data==='DR9_CHECK')event.source?.postMessage({dr9:'active',edition:self.edition})
 if(event.data==='DR9_SYNC')event.waitUntil(prepare())
})
async function local(req,p){
 const asset=filesToKeep.has(key(p))
 const res=await (await caches.open(asset?library:current)).match(asset?key(p):url(p))
 if(!res)return fetch(req)
 const range=req.headers.get('range')
 if(!range)return res
 const part=/^bytes=(\d+)-(\d*)$/i.exec(range)
 if(!part)return fetch(req)
 const bytes=await res.arrayBuffer(),n=bytes.byteLength
 const start=Number(part[1]),end=part[2]?Math.min(Number(part[2]),n-1):n-1
 if(start>=n||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
  'Content-Type':res.headers.get('Content-Type')||'audio/mpeg',
  'Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Range':'bytes '+start+'-'+end+'/'+n
 }})
}
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==base.origin)return
 u.hash='';u.search=''
 const p=targets.get(u.href===base.href?url('index.html'):u.href)
 if(p)event.respondWith(local(req,p))
})

