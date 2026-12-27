import * as T from 'three'
import {ground} from './ground.js'
import {walk} from './walk.js'
import {navigation} from './plan.js'
import {hands} from './hands.js'
import {buildings} from './buildings.js'
import {dawn} from './dawn.js'
const canvas=document.querySelector('canvas'),message=document.querySelector('main')
const coarse=matchMedia('(pointer: coarse)').matches
const low=coarse||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4
function run(){
 const renderer=new T.WebGLRenderer({canvas,antialias:!low,powerPreference:'high-performance',alpha:false})
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.08,2400),sun=new T.Vector3(.876,.065,.477).normalize()
 scene.fog=new T.FogExp2(0xe3b6a2,.0038)
 const key=new T.DirectionalLight(0xffbb74,3.25)
 key.target.position.set(18,0,-12);key.position.copy(key.target.position).addScaledVector(sun,460);key.castShadow=true
 const map=renderer.shadowMap;map.enabled=true;map.type=T.PCFShadowMap;map.autoUpdate=false
 const shadow=key.shadow;shadow.mapSize.set(low?1536:3072,low?768:1536);shadow.bias=-.000065;shadow.normalBias=.035;shadow.radius=1.4
 Object.assign(shadow.camera,{left:-172,right:172,top:48,bottom:-22,near:15,far:850});shadow.camera.updateProjectionMatrix()
 scene.add(key,key.target,new T.HemisphereLight(0xe2e8fa,0xb59889,1.62))
 const nav=navigation(),sea=hands(scene,low)
 ground(scene,nav,low);buildings(scene,nav.block)
 const update=dawn(scene,sun,low),walker=walk(canvas,nav),p=walker.p
 const target=new T.WebGLRenderTarget(low?256:512,low?256:512,{generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
 // Render the actual bronze silhouette once for the waves. World +Z points right, +Y up.
 function mirror(){
  const side=new T.OrthographicCamera(-6,6,5,-5,.1,40),mask=new T.Scene()
  side.position.set(100,2.3,1.79);side.lookAt(120.77,2.3,1.79)
  scene.updateMatrixWorld(true);const clone=sea.clone();clone.matrix.copy(sea.matrixWorld);clone.matrixAutoUpdate=false;mask.add(clone)
  mask.overrideMaterial=new T.MeshBasicMaterial({color:0x000000});renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.render(mask,side);renderer.setRenderTarget(null);mask.overrideMaterial.dispose();renderer.setClearColor(0,1)
  update.reflection.value=target.texture;map.needsUpdate=true
 }
 mirror()
 let previous=0,elapsed=0,frames=0,frameTime=0,scale=1,paused=false
 function resize(){
  const w=innerWidth,h=innerHeight;if(!w||!h)return
  camera.aspect=w/h;camera.fov=54+Math.max(0,Math.min(1,(1.25-w/h)*1.35))*10;camera.updateProjectionMatrix()
  const dpr=Math.min(low?1.85:1.6,devicePixelRatio,Math.sqrt((low?1.04e6:2.45e6)/(w*h)))*scale
  renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false)
 }
 addEventListener('resize',resize);resize()
 document.addEventListener('visibilitychange',()=>{previous=0})
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;walker.clear();message.textContent='그래픽 연결을 복구하는 중입니다.'})
 canvas.addEventListener('webglcontextrestored',()=>{mirror();resize();paused=false;previous=0;message.textContent=''})
 function frame(now){
  if(paused||document.hidden)return
  const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now;elapsed+=dt
  walker.advance(dt);camera.position.set(p.x,1.62,p.z);camera.rotation.set(p.pitch,-Math.PI/2-p.yaw,0,'YXZ')
  update(elapsed,camera);renderer.render(scene,camera)
  if(!frames){message.textContent='';document.body.classList.add('ready');document.querySelector('small').textContent=coarse?'왼쪽 패드로 이동 · 화면을 밀어 둘러보기':'W A S D 또는 방향키로 걷기　·　드래그로 둘러보기'}
  frames++
  if(frames>15){frameTime+=dt;if((frames-15)%75===0){
   if(frameTime>2.52&&scale>.68){scale=Math.max(.65,scale*.84);resize()}
   else if(frameTime<1.38&&scale<1){scale=Math.min(1,scale+.035);resize()}
   frameTime=0
  }}
 }
 if(navigator.webdriver)window.__homi={p,nav,renderer,scene,camera,walker,get frames(){return frames}}
 renderer.setAnimationLoop(frame)
}
try{run()}catch(e){console.error(e);message.textContent='3D 장면을 열지 못했습니다. WebGL 2와 하드웨어 가속이 켜진 브라우저에서 다시 열어 주세요.'}
