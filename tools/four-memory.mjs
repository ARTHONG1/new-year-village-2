import {session,launch,later,ids,sizes} from './four-browser.mjs'
import assert from 'node:assert/strict'
const [mode='after',filter='']=process.argv.slice(2),browser=await launch(),before=mode==='before'
try{for(const size of Object.keys(sizes)){
 if(filter&&!filter.split(',').includes(size))continue
 const {p,memory,click,room,exit,save,net,check}=await session(browser,size,'.shots/four/memory-'+mode,{before})
 const rec={base:await memory(),workshop:[],loops:[],first:{}}
 try{
  for(let n=0;n<3;n++){
   await click('#shop');await p.locator('#loom #dress.on').waitFor();await later(p,8);await click('#loom #leaveShop');await p.waitForFunction(()=>!document.body.classList.contains('crafting'));await later(p,15);rec.workshop.push(await memory())
  }
  if(!before)for(let n=0;n<4;n++){
   for(const id of ids){const elapsed=await room(id);if(!n)rec.first[id]=elapsed;await later(p,14);await exit()}
   rec.loops.push(await memory())
  }
  await check();assert(!net.ws);console.log(size,JSON.stringify([rec.base,rec.workshop.at(-1),rec.loops[0],rec.loops.at(-1)]))
 }catch(e){await p.screenshot({path:`.shots/four/memory-${mode}/${size}-failed.jpg`});throw e}finally{save(rec);await p.close()}
}}finally{await browser.close()}
