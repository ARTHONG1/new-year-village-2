// A slow frame must not make the view pump. Retain single outliers for
// diagnostics, but decide from repeated load, not a first shader upload.
export function adaptive(low){
 const scales=low?[1,.87,.73,.61]:[1,.91,.8,.69]
 const high=low?34.9:20.2,headroom=low?25.6:17.9
 let tier=0,count=0,total=0,late=0,reserve=0,hold=0
 function reset(){count=total=late=reserve=hold=0}
 function measure(ms){
  if(hold>0){hold--;return false}
  total+=Math.min(ms,75);late+=+(ms>high);count++
  if(count<48)return false
  const average=total/count,over=late/count
  count=total=late=0
  if(average>high||over>.24){
   reserve=0
   if(tier===scales.length-1)return false
   tier++;hold=28;return true
  }
  // Require four fast windows to recover a single step. Avoid oscillation
  // on a steady 30 Hz mobile display, even if the GPU is lightly loaded.
  reserve=average<headroom&&over<.045?reserve+1:0
  if(reserve>=4&&tier>0){tier--;reserve=0;hold=75;return true}
  return false
 }
 return {measure,reset,get scale(){return scales[tier]}}
}
