// v3. Coalesce each actor's position and, on crowded layers, their latest
// ornament per observer. Introductions, departures and receipts are immediate.
// When the crowd stops there is no standing tick to prevent hibernation.
export class Batcher {
 constructor(delay=110){
  this.pending=new Map();this.timer=null;this.delay=delay;this.wrappers=new WeakMap();this.crowded=false
 }
 wrap(socket){
  if(this.wrappers.has(socket))return this.wrappers.get(socket)
  const adapter={
   serializeAttachment:p=>socket.serializeAttachment(p),deserializeAttachment:()=>socket.deserializeAttachment(),
   close:(...args)=>{this.remove(socket);socket.close(...args)},
   // A movement receipt is not a heartbeat fence. Don't break the batch
   // every time two moving peers exchange updates.
   ack:()=>{try{socket.send('["p"]')}catch{}},
   send:txt=>{
    if(txt.startsWith('["m",')||txt.startsWith('["w",')&&(this.crowded||this.pending.get(socket)?.has('w'+txt.slice(5,10)))){
     let queue=this.pending.get(socket)
     if(!queue){queue=new Map();this.pending.set(socket,queue)}
     // Names are five digits, guaranteed by the server. There is no client
     // frame path here. A newer pose supersedes one not sent to this peer.
     queue.set(txt[2]+txt.slice(5,10),txt)
     if(!this.timer)this.timer=setTimeout(()=>this.flush(),this.delay)
     return
    }
    if(txt.startsWith('["-",')){
     const queue=this.pending.get(socket),name=txt.slice(5,10)
     queue?.delete('m'+name);queue?.delete('w'+name)
    }
    if(txt.startsWith('["r",'))this.pending.delete(socket)
    if(txt.startsWith('["p"')||txt.startsWith('["g",'))this.drain(socket)
    socket.send(txt)
   }
  }
  this.wrappers.set(socket,adapter);return adapter
 }
 remove(socket){this.pending.delete(socket);this.wrappers.delete(socket)}
 drain(socket){
  const q=this.pending.get(socket);if(!q)return
  this.pending.delete(socket)
  if(!q.size)return
  try{socket.send(q.size===1?q.values().next().value:'["batch",['+[...q.values()].join(',')+']]')}catch{}
 }
 flush(){
  if(this.timer)clearTimeout(this.timer);this.timer=null
  for(const socket of this.pending.keys())this.drain(socket)
 }
}
