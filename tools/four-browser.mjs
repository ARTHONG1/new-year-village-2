// Browser-only measurements. No instrumentation is shipped in the game.
import assert from 'node:assert/strict'
import {readdirSync,mkdirSync,writeFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {homedir} from 'node:os'
const root=homedir()+'/Library/VibeCoding/AgentTools/playwright/'
function api(){try{return createRequire(import.meta.url)('playwright-core')}catch{return createRequire(root+readdirSync(root).filter(x=>!x.startsWith('.')).sort().at(-1)+'/node_modules/')('playwright-core')}}
export const launch=()=>api().chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
export const sizes={pc:[1440,810],compact:[1366,768],phone:[390,844],wide:[844,390]}
export const ids=['astro','yi','tarot','saju'],dawn=Date.parse('2027-01-01T07:44:58+09:00'),canary='동백나침반92736'
export const pose=()=>{const h=__homi,{x,z,yaw,pitch}=h.p;return [x,z,yaw,pitch,h.walker.zoom,h.view.third,h.view.home.worn]}
export const later=(p,n=2)=>p.evaluate(async n=>{while(n-->0)await new Promise(requestAnimationFrame)},n)
export async function session(browser,size,out,{before=false,solo=true,video=false,share=false,url,style=0}={}){
 mkdirSync(out,{recursive:true});const [width,height]=sizes[size],mobile=width<900
 const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:mobile?3:1,isMobile:mobile,hasTouch:mobile,acceptDownloads:true,...(video?{recordVideo:{dir:out,size:{width,height}}}:{})})
 const net={errors:[],warnings:0,unexpected:0,private:0,modules:0,ws:0,sent:{},roomFailures:0}
 const inspect=text=>{if([canary,encodeURIComponent(canary),'1996-08-17','19960817','14:36','14%3A36'].some(q=>String(text).includes(q)))net.private++}
 p.on('request',r=>{inspect(r.url());inspect(r.postData());const u=new URL(r.url());if(u.protocol==='file:'||u.protocol==='blob:')return
  if(u.origin!=='http://127.0.0.1:5192'||r.method()!=='GET'||!/^\/(?:\.shots\/four\/before\/)?(?:(?:coast|workshop)-[a-zA-Z0-9]+\.js)?$/.test(u.pathname)||!['','?solo'].includes(u.search))net.unexpected++
  if(u.pathname.endsWith('.js'))net.modules++})
 p.on('websocket',s=>{net.ws++;s.on('framereceived',f=>inspect(f.payload));if(!s.url().startsWith('ws://127.0.0.1:8787/'))net.unexpected++;s.on('framesent',f=>{inspect(f.payload);let k='other';try{k=JSON.parse(f.payload)[0]}catch{};if(typeof k!=='string'||!/^(hi|m|g|p|w|t)$/.test(k))k='other';net.sent[k]=(net.sent[k]||0)+1;try{const [op,...v]=JSON.parse(f.payload);if(op==='t'&&v.length===3&&Array.isArray(v[0])&&v[0].length<=192&&v.flat().every(Number.isFinite))return;if(v.length!==({hi:4,m:3,g:2,p:0,w:1})[op]||!v.every(Number.isFinite))net.unexpected++}catch{net.unexpected++}})})
 p.on('pageerror',e=>{inspect(e.message);net.errors.push(e.name+':'+e.stack?.split('\n')[1]?.slice(-90))});p.on('console',m=>{inspect(m.text());if(m.type()==='warning')net.warnings++;if(m.type()==='error')net.errors.push(m.text().includes('THREE')?'WebGL':'console')})
 p.setDefaultTimeout(13000)
 await p.addInitScript(({dawn,share})=>{
  window.testDate=dawn;Date.now=()=>window.testDate;window.sharedImages=[]
  // Never open an actual OS sharing sheet in a test. Capture the outgoing file only.
  Object.defineProperty(navigator,'canShare',{value:()=>share})
  Object.defineProperty(navigator,'share',{value:async obj=>{sharedImages.push([Object.keys(obj).join(','),obj.files.length,obj.files[0].type,obj.files[0].size]);throw new DOMException('cancel','AbortError')}})
 },{dawn,share})
 const start=url||'http://127.0.0.1:5192/'+(before?'.shots/four/before/':'')+(solo?'?solo':'')
 assert(start.startsWith('http://127.0.0.1:5192/')||start.startsWith('file:///'))
 const click=async sel=>{const l=p.locator(sel).first();if(mobile)await l.tap();else await l.click()}
 const shot=name=>p.screenshot({path:`${out}/${size}-${name}.jpg`,type:'jpeg',quality:93,scale:'css'})
 async function room(id,via='map'){
  if(via==='map'&&!await p.locator('#reading[open]').count())await click('#atlas')
  const a=await p.evaluate(()=>performance.now())
  await click(via==='map'?`.rChoices [data-place="${id}"]`:'#atDoor');await p.locator(`#reading[data-place="${id}"] .rGlass[data-drawn],.rError`).waitFor()
  if(await p.locator('.rError').count()){net.roomFailures++;throw Error('mount '+id)}
  return Math.round(await p.evaluate(()=>performance.now())-a)
 }
 async function exit(){await click('#rExit');await p.waitForFunction(()=>!document.querySelector('#reading[open]')&&!history.state?.reading);await later(p,5)}
 async function check(){
  inspect(await p.evaluate(()=>JSON.stringify([location.href,history.state,localStorage,sessionStorage])))
  assert.deepEqual(net.errors,[]);for(const k of ['unexpected','private','roomFailures'])assert.equal(net[k],0,k)
  assert.equal(await p.evaluate(()=>__homi.renderer.getContext().getError()),0)
 }
 await p.goto(start)
 if(video){await p.locator(`[data-style="${style}"]`).waitFor();await later(p,70)}
 await click(`[data-style="${style}"]`);await p.waitForFunction(()=>window.__homi?.view.active&&__homi.complete);await later(p,8)
 const cdp=await p.context().newCDPSession(p);await cdp.send('Performance.enable')
 async function memory(){await later(p,10);await cdp.send('HeapProfiler.collectGarbage');const {metrics}=await cdp.send('Performance.getMetrics');const get=k=>metrics.find(x=>x.name===k).value
  const gpu=await p.evaluate(()=>{const {memory,programs}=__homi.renderer.info;return {...memory,programs:programs.length}})
  return {heapMB:+(get('JSHeapUsedSize')/1048576).toFixed(2),nodes:get('Nodes'),listeners:get('JSEventListeners'),...gpu}}
 return {p,cdp,net,check,click,shot,room,exit,memory,save:data=>writeFileSync(`${out}/${size}.json`,JSON.stringify({...data,net},null,2))}
}
