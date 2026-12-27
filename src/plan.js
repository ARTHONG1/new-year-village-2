// Local tangent plane, metres east/south of the land hand. Simplified OSM survey, see README.
export const coast=[[-510,-300],[-255,-238],[-152,-210],[-45,-189],[9,-169],[73,-130],[97,-101],[108,-95],[140,-103],[109,-51],[92,-43],[90,-38],[89,31],[72,56],[68,65],[67,77],[68,96],[74,158],[76,177],[109,268],[190,390],[72,495],[-490,560]]
export const edge=[[106,-77],[105,-69],[99,-59],[90,-51],[81,-44],[81,-24],[81,28],[78,34],[64,55],[62,73],[62,88],[69,151]]
export const road=[[68,180],[56,84],[57,66],[62,32],[61,25],[56,10],[56,-6],[62,-28],[61,-44],[78,-48],[90,-55],[99,-65],[102,-75],[100,-84],[95,-90],[-3,-162],[-64,-184]]
export const piers=[[104,-77,146,-77],[146,-77,170.5,-64.7]]
export const decks=[[146,-77,4.35],[170.5,-64.7,6.5]]
// A real spot in the opening between railings, looking through the fingers.
export const start={x:78.8,z:-20.16,yaw:.499,pitch:.018}
// The azimuth of first light moves by about 60 degrees through the year.
// Choose a real spot on the existing seafront only on entry. Leave enough
// clearance to see the first limb beside the palm, including in portrait.
export function sunriseView(yaw){
 const z=Math.min(31,1.79-(120.77-start.x)*Math.tan(yaw-.081))
 return {...start,z,yaw:yaw-.041}
}
export function distance(x,z,[a,b,c,d]){
 const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
 return Math.hypot(x-a-u*t,z-b-v*t)
}
export function inside(x,z,points){
 let within=false
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [a,b]=points[i],[c,d]=points[j]
  if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)within=!within
 }
 return within
}
const land=[[-210,-100],[61,-100],[87,-93],[101,-85],[106,-78],...edge,[-210,151]]
export function navigation(){
 const boxes=[],circles=[[0,0,5.55]]
 const block=(x,z,w,d)=>boxes.push([x,z,w*.5+.32,d*.5+.32])
 const round=(x,z,r)=>circles.push([x,z,r+.3])
 function valid(x,z){
  if(!inside(x,z,land)&&!piers.some(p=>distance(x,z,p)<1.48)&&!decks.some(([a,b,r])=>Math.hypot(x-a,z-b)<r-.38))return false
  return clear(x,z)
 }
 // Camera rays can pass over the sea but never behind a building or tree.
 function clear(x,z){
  return !boxes.some(([a,b,u,v])=>Math.abs(x-a)<u&&Math.abs(z-b)<v)&&!circles.some(([a,b,r])=>(x-a)**2+(z-b)**2<r*r)
 }
 function sight(x,z,dx,dz){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.18))
  for(let i=1;i<=n;i++)if(!clear(x+dx*i/n,z+dz*i/n))return (i-1)/n
  return 1
 }
 function move(pos,dx,dz){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.14));dx/=n;dz/=n
  for(let i=0;i<n;i++){
   if(valid(pos.x+dx,pos.z+dz)){pos.x+=dx;pos.z+=dz}
   else if(valid(pos.x+dx,pos.z))pos.x+=dx
   else if(valid(pos.x,pos.z+dz))pos.z+=dz
  }
 }
 return {block,round,valid,move,sight}
}
