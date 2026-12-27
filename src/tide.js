// One layer expands into another through the admission service. These are
// independent per-screen, per-layer target and last-resort socket bounds.
export const tidePath='/v3/coast', neighbours=16, seats=200, fuse=224, radius=38
export const maxPoints=96, burst=12, maxPace=19000
export const stride=800, maxChord=2.84
// Do not decimate blindly: at 6 m/s the 3.5 m authoritative step limit
// is reached in 583 ms. Leave room for a whole 100 ms render tick.
export function sample(last,now,x,z,yaw){
 const d=Math.hypot(x-last.x,z-last.z),dt=now-last.at
 const turn=Math.abs(Math.atan2(Math.sin(yaw-last.yaw),Math.cos(yaw-last.yaw)))
 const delta=Math.hypot(x-last.px,z-last.pz)
 if(delta>.0007)last.changed=now
 last.px=x;last.pz=z
 if(d<=.004&&turn<=.016)return false
 const stopped=d>.004&&now-last.changed>=85
 const sharp=turn>1.1&&d>.24
 return d>=maxChord||dt>=stride||dt>=245&&(stopped||sharp)
}
