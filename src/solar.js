// Homigot Sunrise Square, Pohang: land hand at the scene origin (WGS84).
// https://www.openstreetmap.org/node/14408250753 — inside way 645627492.
// Use absolute Unix milliseconds for the sky; KST only for dates and labels.
export const HOMIGOT=Object.freeze({latitude:36.0767677,longitude:129.5687222})
export const DEG=Math.PI/180, RADIUS=16/60*DEG, RISE=-50/60*DEG
export const DAY=86400000
const KST=9*3600000,phi=HOMIGOT.latitude*DEG
const {sin,cos,tan,atan2,asin,sqrt,floor}=Math, sp=sin(phi),cp=cos(phi)
export const midnight=ms=>floor((ms+KST)/DAY)*DAY-KST
const two=n=>String(n).padStart(2,'0')
export function kst(ms,seconds=false){
 const s=floor((ms-midnight(ms))/1000)
 return two(floor(s/3600))+':'+two(floor(s/60)%60)+(seconds?':'+two(s%60):'')
}
export const eventLabel=ms=>kst(ms+30000)

// Meeus / NOAA solar calculator: apparent ecliptic longitude, declination
// and equation of time. The frame is east (+X), up (+Y), south (+Z).
function coordinates(ms,out){
 const days=ms/DAY-10957.5, t=days/36525
 const l=((280.46646+t*(36000.76983+.0003032*t))%360)*DEG
 const m=(357.52911+t*(35999.05029-.0001537*t))*DEG
 const e=.016708634-t*(.000042037+.0000001267*t)
 const c=sin(m)*(1.914602-t*(.004817+.000014*t))+sin(2*m)*(.019993-.000101*t)+.000289*sin(3*m)
 const omega=(125.04-1934.136*t)*DEG
 const lambda=l+(c-.00569-.00478*sin(omega))*DEG
 const epsilon=(23+(26+(21.448-t*(46.815+t*(.00059-.001813*t)))/60)/60+.00256*cos(omega))*DEG
 const v=tan(epsilon/2)**2
 const eq=v*sin(2*l)-2*e*sin(m)+4*e*v*sin(m)*cos(2*l)-.5*v*v*sin(4*l)-1.25*e*e*sin(2*m)
 const hour=((ms%DAY)/DAY*360+HOMIGOT.longitude-180)*DEG+eq
 const sd=sin(epsilon)*sin(lambda),cd=sqrt(1-sd*sd),meridian=cd*cos(hour)
 const altitude=asin(sp*sd+cp*meridian)
 if(out){
  out.yaw=atan2(sp*meridian-cp*sd,-cd*sin(hour))
  out.sidereal=((280.46061837+360.98564736629*days+HOMIGOT.longitude)%360)*DEG
 }
 return altitude
}
// Smoothly join the standard sea-level 34' correction at first contact to
// Saemundsson's refraction curve above the horizon. Never extrapolate its pole.
function bend(degrees){return 1.02/(60*tan((degrees+10.3/(degrees+5.11))*DEG))}
const correction=34/60/bend(-50/60)
function refraction(altitude){
 const h=altitude/DEG
 if(altitude<RISE){
  // Extend through twilight with the same slope at contact (~−0.14°/°).
  // This is only used to steer the glow while the entire disc is hidden.
  const d=h+50/60,u=Math.max(0,1+d/3)
  return (34/60-.14*d)*DEG*u*u*(3-2*u)
 }
 const f=1-Math.min(1,(h+50/60)/6)
 return DEG*bend(h)*(1+(correction-1)*f*f)
}
export function sunAt(ms,out={}){
 out.altitude=coordinates(ms,out)
 out.apparent=out.altitude+refraction(out.altitude)
 const flat=cos(out.apparent)
 out.x=flat*cos(out.yaw);out.y=sin(out.apparent);out.z=flat*sin(out.yaw)
 return out
}
// At this latitude each KST half-day brackets exactly one crossing. Solve for
// the centre at -50' (USNO upper limb on the sea horizon), not a rounded minute.
export function events(ms){
 const day=midnight(ms)
 function cross(morning){
  let a=morning?day:day+DAY/2,b=a+DAY/2
  while(b-a>1){
   const mid=floor((a+b)/2)
   if((coordinates(mid)>=RISE)===morning)b=mid;else a=mid
  }
  return b
 }
 return {day,rise:cross(true),set:cross(false)}
}
