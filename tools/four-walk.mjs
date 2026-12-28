// Follow a line-of-sight smoothed grid on the actual loaded collision map.
// No teleport or pose assignment: short navigation.move steps and the normal
// keyboard for the last metre, followed by the proximity button.
import {session,launch,later,ids,pose,dawn} from './four-browser.mjs'
import assert from 'node:assert/strict'
const stops=[[45,-48,-Math.PI/2,-.13],[71,17,0,-.21],[38.86,40,Math.PI/2,.045],[11.45,40,Math.PI/2,.055]]
async function approach(goal){
 const {p,nav,walker}=__homi,[x,z,yaw,pitch]=goal
 const h=.5,dx=[1,0,-1,0,1,-1,-1,1],dz=[0,1,0,-1,1,1,-1,-1]
 const valid=(a,b)=>{const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.07);for(let i=1;i<=n;i++)if(!nav.valid(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true}
 const start=[p.x,p.z],target=[x-Math.cos(yaw)*1.22,z-Math.sin(yaw)*1.22]
 const at=([u,v])=>[start[0]+u*h,start[1]+v*h],q=[[0,0,-1]],seen=new Set([0]);let path
 for(let i=0;i<q.length&&i<120000;i++){
  const [u,v]=q[i],a=at(q[i]);if(Math.hypot(a[0]-target[0],a[1]-target[1])<3&&valid(a,target)){
   path=[target];for(let j=i;j>=0;j=q[j][2])path.push(at(q[j]));path.reverse();break
  }
  for(let d=0;d<8;d++){
   const b=[u+dx[d],v+dz[d],i],k=2000*b[0]+b[1];if(seen.has(k)||!valid(a,at(b)))continue
   seen.add(k);q.push(b)
  }
 }
 if(!path)throw Error('no route')
 let steps=0,metres=0,bends=0;walker.clear()
 for(let i=0;i<path.length-1;){let j=path.length-1;while(j>i+1&&!valid(path[i],path[j]))j--
  const [u,v]=path[j],dist=Math.hypot(u-p.x,v-p.z),n=Math.ceil(dist/.092),a=(u-p.x)/n,b=(v-p.z)/n
  p.yaw=Math.atan2(b,a);p.pitch=-.024;bends++
  for(let k=0;k<n;k++){
   nav.move(p,a,b);if(!nav.valid(p.x,p.z))throw Error('collision');steps++
   if(!(steps%6))await new Promise(requestAnimationFrame)
  }
  if(Math.hypot(p.x-u,p.z-v)>.001)throw Error('route divergence');metres+=dist;i=j
 }
 p.yaw=yaw;p.pitch=pitch;return {steps,bends,metres:+metres.toFixed(2)}
}
const [size='pc',mode='walk']=process.argv.slice(2),out='.shots/four/'+mode,b=await launch()
try{
 const {p,shot,room,click,exit,check,net,save}=await session(b,size,out),routes={}
 try{
  await p.evaluate(ms=>window.testDate=ms,dawn+4*36e5);await click('#view')
  for(const [i,id] of ids.entries()){
   const path=await p.evaluate(approach,stops[i]);await p.keyboard.down('KeyW')
   await p.waitForFunction(([x,z])=>Math.hypot(__homi.p.x-x,__homi.p.z-z)<.22,stops[i]);await p.keyboard.up('KeyW');await later(p,28);await p.evaluate(()=>__homi.walker.clear())
   const pos=await p.evaluate(pose);assert(Math.hypot(pos[0]-stops[i][0],pos[1]-stops[i][1])<.42)
   await p.locator('#atDoor').waitFor();await shot(id+'-outside');const first=await room(id,'door');await later(p,9);await exit()
   assert.deepEqual(await p.evaluate(pose),pos);routes[id]={...path,first,pose:pos};console.log(id,path,first)
  }
  await check();assert.equal(net.ws,0)
 }catch(e){await shot('failed');throw e}finally{save({routes})}
}finally{await b.close()}
