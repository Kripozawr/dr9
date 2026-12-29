// Service worker for the project path, including a GitHub Pages subdirectory.
importScripts('./files.js')
const base = new URL('./', self.location)
const prefix = 'dr9-guest:' + base.pathname + ':'
const current = prefix + self.edition
const url = path => new URL(path, base).href
const files = self.paths.map(url)
self.addEventListener('install', event => event.waitUntil((async () => {
  const box = await caches.open(current)
  for(let i=0; i<files.length; i+=8){
    await box.addAll(files.slice(i,i+8).map(path=>new Request(path,{cache:'reload'})))
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for(const name of await caches.keys()) if(name.startsWith(prefix) && name!==current) await caches.delete(name)
  await self.clients.claim()
})()))
async function local(req,target){
  const res = await (await caches.open(current)).match(target)
  if(!res) return fetch(req)
  const range = req.headers.get('range')
  if(!range)return res
  const part = /^bytes=(\d+)-(\d*)$/i.exec(range)
  if(!part)return fetch(req)
  const bytes=await res.arrayBuffer(), n=bytes.byteLength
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
  const target=u.href===base.href?url('index.html'):u.href
  if(files.includes(target))event.respondWith(local(req,target))
})
