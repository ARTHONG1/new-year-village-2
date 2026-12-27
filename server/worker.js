import {Square} from './room.js'
import {channel} from '../src/together.js'

export default {
 fetch(request,env){
  const url=new URL(request.url)
  if(url.pathname==='/health')return Response.json({service:'new-year-village-2-square',protocol:1},{headers:{'Cache-Control':'no-store'}})
  if(url.pathname!==channel||url.search)return new Response(null,{status:404})
  const local=url.hostname==='127.0.0.1'||url.hostname==='localhost'
  const origin=request.headers.get('Origin')
  if(local?!['http://127.0.0.1:5192','http://localhost:5192'].includes(origin):origin!=='https://arthong1.github.io')return new Response(null,{status:403})
  if(request.method!=='GET'||request.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response(null,{status:426})
  return env.SQUARE.getByName('homigot-v1').fetch(request)
 }
}
export class Coast {
 constructor(ctx){this.ctx=ctx;this.square=new Square(ctx.getWebSockets())}
 fetch(){
  const now=Date.now();this.square.sweep(now)
  if(this.square.live.size>=240)return new Response(null,{status:503})
  const [client,server]=Object.values(new WebSocketPair())
  this.ctx.acceptWebSocket(server);this.square.accept(server,now)
  return new Response(null,{status:101,webSocket:client})
 }
 webSocketMessage(ws,data){this.square.receive(ws,data,Date.now())}
 webSocketError(ws){this.square.drop(ws,Date.now(),1011)}
 webSocketClose(ws){this.square.leave(ws,Date.now())}
}
