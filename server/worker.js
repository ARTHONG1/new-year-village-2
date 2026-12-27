import {gateName} from './gate.js'
import {tidePath,fuse,maxPace} from '../src/tide.js'
import {Neighbourhood} from './near.js'
import {Batcher} from './batch.js'
export {Pier} from './gate.js'
import {Square} from './room.js'
import {channel,channelV2,maxSockets} from '../src/together.js'

// The two legacy paths share an allocator. No version, room or identity headers
// supplied by a client are consulted, including on the object side.
function protocol(url){
 if(url.href.includes('?')||url.href.includes('#'))return 0
 return url.pathname===tidePath?3:url.pathname===channelV2?2:url.pathname===channel?1:0
}

export default {
 fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname==='/health'&&!url.search)return Response.json({service:'new-year-village-2-square',protocol:3,protocols:[1,2,3]},{headers:{'Cache-Control':'no-store'}})
  if(!protocol(url))return new Response(null,{status:404})
  const local=url.hostname==='127.0.0.1'||url.hostname==='localhost'
  const origin=request.headers.get('Origin')
  if(local?!['http://127.0.0.1:5192','http://localhost:5192'].includes(origin):origin!=='https://arthong1.github.io')return new Response(null,{status:403})
  if(request.method!=='GET'||request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:426})
  if(url.pathname===tidePath)return admit(request,env)
  return env.SQUARE.getByName('homigot-v1').fetch(request)
 }
}
export class Coast {
 constructor(ctx){this.ctx=ctx;this.square=new Square(ctx.getWebSockets(),Date.now())}
 fetch(request){
  const version=protocol(new URL(request.url))
  if(!version||version===3)return new Response(null,{status:404})
  const now=Date.now();this.square.sweep(now)
  if(this.square.live.size>=maxSockets)return new Response(null,{status:503})
  const [client,server]=Object.values(new WebSocketPair())
  this.ctx.acceptWebSocket(server);this.square.accept(server,now,version)
  return new Response(null,{status:101,webSocket:client})
 }
 webSocketMessage(ws,data){this.square.receive(ws,data,Date.now())}
 webSocketError(ws){this.square.drop(ws,Date.now(),1011)}
 webSocketClose(ws){try{ws.close(1000)}catch{};this.square.leave(ws,Date.now())}
}

// No client-supplied room, copy of the gift URL, cookie or other HTTP
// metadata is forwarded. A layer may refuse an optimistic reservation.
const internal='https://pier.internal/'
async function admit(request,env){
 let avoid=0
 for(let attempt=0;attempt<2;attempt++){
  const gate=env.ADMISSION.getByName(gateName)
  const ticket=await (await gate.fetch(internal,{headers:{Avoid:String(avoid)}})).json()
  if(ticket.pause){
   const [client,server]=Object.values(new WebSocketPair())
   server.accept();server.close(4012,String(ticket.pause))
   return new Response(null,{status:101,webSocket:client})
  }
  const {layer,serial,pace}=ticket
  const node=env.TIDE.getByName('homigot-v3-'+layer)
  const result=await node.fetch(new URL(request.url).origin+tidePath,{headers:{Upgrade:'websocket',
   'Sec-WebSocket-Key':request.headers.get('Sec-WebSocket-Key')||'',
   'Sec-WebSocket-Version':'13',Layer:String(layer),Serial:String(serial),Pace:String(pace)}})
  if(result.status!==503)return result
  avoid=layer
 }
 return new Response(null,{status:503})
}
export class Tide {
 constructor(ctx,env){
  this.ctx=ctx;this.env=env;this.batch=new Batcher()
  // Restore just layer metadata from hibernating sockets. No user table.
  const sockets=ctx.getWebSockets()
  const tags=sockets.length?ctx.getTags(sockets[0]):[]
  this.layer=Number(tags[0])||0;this.serial=0;this.pace=0
  for(const ws of sockets){
   const [,s,p]=ctx.getTags(ws),serial=s.slice(1),pace=p.slice(1)
   if(+serial>this.serial){this.serial=+serial;this.pace=+pace}
  }
  this.batch.delay=this.pace>=4000?350:110
  this.batch.crowded=sockets.length>=32
  this.square=new Neighbourhood(sockets.map(ws=>this.batch.wrap(ws)),Date.now(),this.layer)
  this.next=0;this.frames=0;this.busy=false
 }
 speed(pace){
  if(pace===this.pace)return
  this.pace=pace;this.batch.delay=pace>=4000?350:110
  const packet=JSON.stringify(['pace',pace])
  for(const [ws,p] of this.square.live)if(p.name)try{ws.send(packet)}catch{}
 }
 fetch(req){
  if(protocol(new URL(req.url))!==3)return new Response(null,{status:404})
  const now=Date.now();this.square.sweep(now)
  if(this.square.live.size>=fuse)return new Response(null,{status:503})
  const layer=+req.headers.get('Layer'),serial=+req.headers.get('Serial'),pace=+req.headers.get('Pace')
  if(!Number.isSafeInteger(layer)||layer<1||this.layer&&layer!==this.layer||!Number.isSafeInteger(serial)||serial<1||
      !Number.isInteger(pace)||pace<0||pace>maxPace)return new Response(null,{status:400})
  this.layer=this.square.layer=layer
  if(serial>this.serial){this.serial=serial;this.speed(pace)}
  const [client,server]=Object.values(new WebSocketPair())
  this.ctx.acceptWebSocket(server,[String(layer),'s'+serial,'p'+pace])
  this.square.accept(this.batch.wrap(server),now)
  return new Response(null,{status:101,webSocket:client})
 }
 async report(now){
  const size=this.square.live.size
  if(this.busy||size&&now<this.next&&this.frames<1600)return
  this.busy=true;this.next=now+20000
  const frames=this.frames,serial=this.serial;this.frames=0
  try{
   const gate=this.env.ADMISSION.getByName(gateName)
   // Count recent walkers locally, never send identities or coordinates to
   // admission. >2 slowest update intervals avoids classifying walkers idle.
   let walking=0
   for(const p of this.square.live.values())if(!p.name||now-p.last<42000)walking++
   const r=await gate.fetch(internal,{method:'POST',body:JSON.stringify({layer:this.layer,size,serial,frames,walking})})
   const {pace,pause}=await r.json()
   if(pause){
    for(const ws of this.ctx.getWebSockets())try{ws.close(4012,String(pause))}catch{}
   }else if(serial===this.serial)this.speed(pace)
  }catch{this.frames+=frames;this.next=now+5000;this.speed(maxPace)}
  finally{this.busy=false}
  if(size&&!this.square.live.size)await this.report(Date.now())
 }
 webSocketMessage(ws,data){
  const now=Date.now(),socket=this.batch.wrap(ws),before=this.square.live.get(socket)?.name
  this.batch.crowded=this.square.live.size>=32
  this.frames++;this.square.receive(socket,data,now)
  if(!before&&this.square.live.get(socket)?.name)socket.send(JSON.stringify(['pace',this.pace]))
  return this.report(now)
 }
 webSocketError(ws){this.square.drop(this.batch.wrap(ws),Date.now(),1011);this.batch.remove(ws);return this.report(Date.now())}
 webSocketClose(ws){
  // Older compatible runtimes require a reciprocal close; newer ones may
  // already have completed it. Never echo a client-supplied reason.
  try{ws.close(1000)}catch{}
  this.square.leave(this.batch.wrap(ws),Date.now());this.batch.remove(ws);return this.report(Date.now())
 }
}
