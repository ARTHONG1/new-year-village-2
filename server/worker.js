import {Square} from './room.js'
import {channel,channelV2,maxSockets} from '../src/together.js'

// Both paths use the same allocator. No version, room or identity headers
// supplied by a client are consulted, including on the object side.
function protocol(url){
 if(url.href.includes('?')||url.href.includes('#'))return 0
 return url.pathname===channelV2?2:url.pathname===channel?1:0
}

export default {
 fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname==='/health'&&!url.search)return Response.json({service:'new-year-village-2-square',protocol:2,protocols:[1,2]},{headers:{'Cache-Control':'no-store'}})
  if(!protocol(url))return new Response(null,{status:404})
  const local=url.hostname==='127.0.0.1'||url.hostname==='localhost'
  const origin=request.headers.get('Origin')
  if(local?!['http://127.0.0.1:5192','http://localhost:5192'].includes(origin):origin!=='https://arthong1.github.io')return new Response(null,{status:403})
  if(request.method!=='GET'||request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:426})
  return env.SQUARE.getByName('homigot-v1').fetch(request)
 }
}
export class Coast {
 constructor(ctx){this.ctx=ctx;this.square=new Square(ctx.getWebSockets(),Date.now())}
 fetch(request){
  const version=protocol(new URL(request.url))
  if(!version)return new Response(null,{status:404})
  const now=Date.now();this.square.sweep(now)
  if(this.square.live.size>=maxSockets)return new Response(null,{status:503})
  const [client,server]=Object.values(new WebSocketPair())
  this.ctx.acceptWebSocket(server);this.square.accept(server,now,version)
  return new Response(null,{status:101,webSocket:client})
 }
 webSocketMessage(ws,data){this.square.receive(ws,data,Date.now())}
 webSocketError(ws){this.square.drop(ws,Date.now(),1011)}
 webSocketClose(ws){this.square.leave(ws,Date.now())}
}
