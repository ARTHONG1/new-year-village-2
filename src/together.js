// Shared, versioned URL path and wire vocabulary. Display numbers are not
// reconnect credentials, and a browser never supplies a nickname or message.
export const channel='/v1/coast',capacity=24,reach=13
export const greetings=['안녕하세요!', '새해 복 많이 받으세요!', '고마워요! 새해 복 많이 받으세요!']
export const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function number(taken=new Set()){
 const start=crypto.getRandomValues(new Uint32Array(1))[0]%90000
 for(let i=0;i<90000;i++){
  const name=10000+(start+i)%90000
  if(!taken.has(name))return name
 }
 throw Error('No free number')
}
