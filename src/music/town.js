// One player per world document. Never bind the player inside go() or a scene.
import {sound} from './audio.js'

export function townMusic(){
 const meter=document.getElementById('meter'),show=document.querySelector('#worldShow section')
 const button=document.createElement('button');button.type='button';button.id='mute'
 button.innerHTML=`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path class="ring" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="off" d="m16 10 5 5m0-5-5 5"/></svg>`
 const style=document.createElement('style')
 style.textContent=`.world #meter{padding-block:0;padding-right:1px}
 .world #meter #mute,.world #worldShow #mute{display:grid;place-items:center;width:40px;height:36px;min-height:36px;pointer-events:auto;color:var(--gold);background:transparent;border:0;border-radius:10px;padding:0;touch-action:manipulation}
 .world #worldShow #mute{grid-column:2;grid-row:1/3;align-self:center;margin-left:6px}
 .world #mute[aria-pressed=true] .off,.world #mute[aria-pressed=false] .ring{display:none}
 .world #mute[aria-pressed=false]{color:#f4e7d6}.world #mute:is(:hover,:focus-visible){outline:1px solid var(--gold)}
 @media(max-width:390px){.world #meter{font-size:10px;gap:4px}.world #meter #mute{width:36px}}
 `
 document.head.append(style);meter.append(button)
 sound.changed=()=>{
  button.title=sound.playing?'소리 끄기':'소리 켜기'
  button.setAttribute('aria-label',button.title);button.setAttribute('aria-pressed',String(sound.playing))
 }
 // Original wake listeners also run on keydown and pointerup before a choice.
 // Gate only automatic starts; keep the original unlock, iOS and resume logic.
 const start=sound.start.bind(sound)
 sound.start=()=>{if(document.body.classList.contains('inside'))start()}
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-style]'))sound.start()
 })
 button.onclick=()=>sound.toggle();sound.changed()
 for(const [id,fx] of Object.entries({wave:'greet',bow:'bow',reply:'greet',shop:'pouch',atlas:'paper'})){
  document.getElementById(id).addEventListener('click',()=>sound[fx]())
 }
 return {
  sunrise(active){(active?show:meter).append(button);if(!active)sound.place({sunrise:0})},
  light(u){sound.place({sunrise:Math.min(1,Math.max(0,(u-.42)/.32))})}
 }
}
