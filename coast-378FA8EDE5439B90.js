/*dune45*/export function build(worldContext){let worldResult;
var Ot=U("Box3");var Z=U("BufferGeometry");var j=U("Color");var ht=U("DoubleSide");var O=U("Float32BufferAttribute");var Vt=U("FrontSide");var Ht=U("IcosahedronGeometry");var Wt=U("InstancedBufferAttribute");var gt=U("InstancedMesh");var vt=U("Matrix4");var rt=U("Mesh");var nt=U("MeshLambertMaterial");var zt=U("PlaneGeometry");var jt=U("Points");var _t=U("ShaderMaterial");var Kt=U("Sphere");var Xt=U("Uniform");var at=U("Vector3");function U(t){return worldContext.T[t]}var ge=`
uniform vec3 dSun;
uniform vec3 dScreens[SCREEN_COUNT];
varying vec3 vBed;
varying vec2 vSlope;
varying float vShadow45;
float crossing45(vec3 p) {
 if(p.y> -10. || dSun.y<=0. || dSun.y>.7) return -1.;
 float horizontal=length(dSun.xz);
 vec2 ray=dSun.xz/horizontal, across=vec2(-ray.y,ray.x);
 float grade=dSun.y/horizontal, cover=-1.;
 for(int i=0;i<SCREEN_COUNT;i+=2) {
  vec3 a=dScreens[i]-p, b=dScreens[i+1]-p;
  float left=dot(a.xz,across), right=dot(b.xz,across);
  if((left<0.)!=(right<0.)) {
   vec3 hit=mix(a,b,left/(left-right));
   float run=dot(hit.xz,ray);
   if(run>0.) cover=max(cover,(hit.y-grade*run)/max(12.,run*.022));
  }
 }
 return min(1.,cover);
}
`,ve=`
varying vec3 vBed;
varying vec2 vSlope;
varying float vShadow45;
uniform float dBeamVisible;
uniform vec3 dSun;
uniform vec3 dBeam;
float grain45(vec2 q) {
 vec3 v=fract(q.xyx*vec3(.1031,.11369,.13787));
 v+=dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
float mottling45(vec2 p) {
 vec2 q=floor(p), f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(grain45(q),grain45(q+vec2(1,0)),f.x),
            mix(grain45(q+vec2(0,1)),grain45(q+1.),f.x),f.y);
}
// Blend in quadrature: destructive interference ends a crest without a
// discontinuous phase jump. The second harmonic sharpens only resolved lips.
vec2 wave45(float phase, float slip, float fork, float footprint) {
 vec2 a=vec2(cos(phase),sin(phase));
 vec2 b=vec2(cos(phase+slip),sin(phase+slip));
 vec2 w=mix(a,b,fork);
 float lip=(w.x*w.x-w.y*w.y)*(1.-smoothstep(.065,.20,footprint));
 return vec2(w.x+.32*lip,w.y)*(1.-smoothstep(.14,.41,footprint));
}
`,Se=`
 vec2 bed45=vBed.xz;
 vec3 dx45=dFdx(vBed), dy45=dFdy(vBed);
 float pitch45=max(length(dx45),length(dy45));
 float range45=length(vViewPosition);
 float divide45=vSlope.x, dune45=clamp(vSlope.y,0.,1.);
 float crest45=dune45*exp(-abs(divide45)*3.4)*(1.-smoothstep(.09,.75,pitch45));
 vec3 normal45=normal;
 float sparkle45=0.;
 // Iron-rich sheets under paler, freshly sorted quartz. Keep the mesh's
 // long colour gradients and the dark compression in the walking trail.
 float swath45=mottling45(.024*bed45);
 float fan45=mottling45(.005*bed45+swath45*.32);
 // Abrasion sorts light quartz along the divide, leaving redder flanks.
 float shoulder45=1.-smoothstep(.1,4.+9.*swath45,abs(divide45));
 float oxide45=.28+.87*(swath45-.5)+.69*(fan45-.5)-.52*shoulder45;
 float tone45=1.+.11*(swath45-.5)+.065*shoulder45*dune45;
 if(dune45<1.) {
  float trail=bed45.y+552.-88.*sin(.0047*bed45.x)-42.*sin(.009*bed45.x+.4);
  float braid=trail+26.*sin(.021*bed45.x)+14.*sin(.046*bed45.x+1.72*swath45)+27.*(fan45-.5);
  float channel=1.-smoothstep(4.,13.,abs(braid));
  float bank=1.-smoothstep(0.,5.,abs(abs(braid)-14.));
  float silt=sin(trail*.54+6.*fan45)*exp(-abs(trail)*.004)*(1.-smoothstep(1.,5.,pitch45));
  tone45+=(1.-dune45)*(.19*bank-.27*channel+.09*silt);
 }
 const vec2 wind45=vec2(.863,-.505);
 const vec2 cross45=vec2(.505,.863);
 // Project the pixel onto the wave normal. At grazing angles a long pixel
 // along a crest can still resolve adjacent crests across the frame.
 // Cut an inclined wave field with the actual terrain. Height bends the
 // phase round each spur without restarting the pattern at a tile seam.
 vec3 axis45=vec3(wind45.x,-.56,wind45.y);
 float span45=max(abs(dot(dx45,axis45)),abs(dot(dy45,axis45)))+.24*pitch45;
 #ifdef DUNE_LOW
  float detail45=1.-smoothstep(22.,76.,range45);
 #else
  float detail45=1.-smoothstep(42.,145.,range45);
 #endif
 detail45*=1.-smoothstep(.23,.55,pitch45);
 if(detail45>0. && dune45>0.) {
  float x=dot(vBed,axis45), z=dot(bed45,cross45);
  float scour=mottling45(vec2(.79*x,.41*z));
  float patchiness=mottling45(vec2(.24*x+.13*z,.18*z));
  float bend=.54*x-.76*z+1.65*patchiness;
  float warp=x+.32*sin(bend)+.17*(scour-.5)+.57*(patchiness-.5);
  float windward=smoothstep(-.56,.73,divide45);
  float mask=detail45*dune45*(.12+.88*windward);
  vec2 rolls=wave45(4.48*warp+.66*z,1.71*x-1.12*z,smoothstep(.22,.78,patchiness),1.12*span45);
  vec2 ripple=vec2(0.);
  if(span45<.08) {
   float phase=22.8*warp+1.27*sin(2.24*z+.61*x)+.57*sin(3.8*x-1.12*z);
   ripple=wave45(phase,5.54*x+1.71*z+3.2*patchiness,smoothstep(.18,.82,scour),5.12*span45);
  }
  // Coarse trains give way to finer combs in sheltered pockets.
  float pocket=smoothstep(.23,.82,patchiness);
  float relief=mask*((.115-.057*pocket)*rolls.x+(.105+.16*pocket)*ripple.x);
  vec2 tilt=relief*(wind45+cross45*(.34*(scour-.5)-.24*cos(bend)));
  tone45+=mask*(.076*rolls.y+.107*ripple.y+.13*(scour-.5));
  oxide45+=mask*(.32*(scour-.5)-.18*ripple.y-.15*rolls.y);

  // Follow the widening chutes of sandfall() down the negative face.
  float fall=max(0.,-divide45);
  float flow=detail45*dune45*smoothstep(.16,1.1,fall)*(1.-smoothstep(12.,38.,fall));
  if(flow>0.) {
   float s=bed45.y;
   float q=s+.15*fall+.47*sin(.71*s-.09*fall)+.28*sin(.28*s);
   float t=fall/(6.+2.1*sin(.54*s)+1.35*cos(.89*s));
   float chute=sin(.94*q+.19*sin(2.*q))/(.16+.32*t);
   float edge=abs(chute)-1.;
   float lip=exp(-8.*edge*edge);
   float core=exp(-chute*chute);
   float fan=flow*(1.-smoothstep(.88,1.27,t))*(1.-smoothstep(.042,.18,pitch45));
   float streak=mottling45(vec2(3.8*q+.48*scour,.29*fall))-.5;
   tone45+=fan*(.084*lip+(.16*smoothstep(.42,.92,t)-.095)*core)+.14*flow*streak;
   oxide45+=flow*.32*streak-fan*.18*lip;
   tilt.y-=fan*.38*edge*lip*sign(chute)*cos(.94*q+.19*sin(2.*q));
  }
  // World-locked grain clusters, not frame noise. Fade each population
  // before a pixel can skip a cell, including the sparse reflecting facets.
  if(pitch45<.014) {
   float coarse=mottling45(bed45*68.)-.5;
   float grit=coarse*(1.-smoothstep(.003,.014,pitch45));
   #ifndef DUNE_LOW
    float fine=mottling45(bed45*192.+17.);
    float resolved=1.-smoothstep(.0013,.0051,pitch45);
    grit+=(fine-.5)*resolved;
    sparkle45=resolved*smoothstep(.82,.98,fine)*smoothstep(.06,.38,coarse);
   #endif
   tone45+=.25*grit;
   tilt+=grit*vec2(.088,-.067);
  }
  vec3 gradient=mat3(viewMatrix)*vec3(tilt.x,axis45.y*relief,tilt.y);
  normal=normalize(normal45-gradient+normal45*dot(normal45,gradient));
 }
 diffuseColor.rgb*=tone45*(1.+dune45*oxide45*vec3(.068,-.34,-.46));
 diffuseColor.rgb+=crest45*vec3(.042,.038,.019);
`,ye=`
 vec3 dir45=mat3(viewMatrix)*dSun;
 float incidence45=dot(normal45,dir45);
 float dawn45=smoothstep(-.115,.006,dSun.y)*(1.-smoothstep(.062,.39,dSun.y));
 float umbra45=smoothstep(-.33,.33,vShadow45)*smoothstep(10.,34.,-vBed.y)*
              (1.-smoothstep(.46,.7,dSun.y));
 // Recover irradiance from the existing shadowed Lambert result. No second
 // shadow lookup, and no unshadowed additive sun in the moving frustum.
 reflectedLight.directDiffuse*=(1.-umbra45)*smoothstep(-.055,.075,incidence45);
 float beam45=reflectedLight.directDiffuse.r/max(.05,diffuseColor.r);
 float lee45=1.-smoothstep(.008,.19,beam45);
 vec3 ambient45=reflectedLight.indirectDiffuse;
 float value45=dot(ambient45,vec3(.28,.60,.12));
 vec3 sky45=value45*mix(vec3(.88,.82,1.02),vec3(.64,.55,1.14),dawn45);
 float shade45=lee45*(.51+.43*dawn45)*(.62+.38*dune45);
 reflectedLight.indirectDiffuse=mix(ambient45,sky45,shade45)*(1.-.17*umbra45*dawn45);
 vec3 eye45=normalize(vViewPosition);
 float grazing45=1.-clamp(dot(eye45,normal45),0.,1.);
 float forward45=pow(clamp(dot(-eye45,dir45),0.,1.),6.);
 float glint45=0.;
 #ifndef DUNE_LOW
  float facet45=pow(clamp(dot(reflect(-dir45,normal),eye45),0.,1.),8.);
  glint45=sparkle45*(.052+.36*facet45);
 #endif
 float sheen45=(.038+.092*dawn45)*grazing45*grazing45*(.22+forward45);
 float rim45=crest45*(.046+.35*dawn45)*(.46+forward45);
 float sun45=dBeamVisible*smoothstep(0.,.027,dSun.y);
 vec3 quartz45=dBeam*vec3(1.,.77,.49);
 reflectedLight.directDiffuse+=quartz45*(beam45/(1.+.55*beam45))*sun45*(rim45+sheen45+glint45);
 // Low dust settles into the pan; retain clear near silhouettes. Fade to
 // the scene's ordinary fog outside twilight, never light the night floor.
 float dust45=dawn45*smoothstep(45.,540.,range45);
 dust45*=.068+.16*smoothstep(0.,145.,-vBed.y)+.17*smoothstep(500.,2300.,range45);
 vec3 air45=mix(vec3(.147,.124,.181),vec3(.52,.242,.135),sun45*(.13+.87*forward45));
 reflectedLight.directDiffuse*=1.-dust45;
 reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,air45,dust45);
`;function Qt(t,e,c,r){let a=new nt({vertexColors:!0,dithering:!0});return a.name="적철빛 석영 모래",a.defines={SCREEN_COUNT:c.length},r&&(a.defines.DUNE_LOW=1),a.onBeforeCompile=p=>{p.uniforms.dSun={value:t.sun},p.uniforms.dBeam=t.solarRGB,p.uniforms.dScreens={value:c},p.uniforms.dBeamVisible=e,p.vertexShader=ge+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),p.fragmentShader=ve+p.fragmentShader.replace("#include <normal_fragment_maps>",Se).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+ye)},a.customProgramCacheKey=()=>`dune45-quartz-v3-${c.length}-${r?1:0}`,a}var Ce=`
 uniform float time45;
 uniform vec3 ray45, beam45;
 uniform float visible45;
 varying vec4 vSand;
 float gust(vec2 p,float t){
  float a=dot(p,vec2(-.115,.156))-.74*t;
  float b=dot(p,vec2(.237,.31))-1.26*t;
  return smoothstep(-.35,1.52,sin(a+.51*sin(b))+.64*sin(b)+.34*sin(2.7*b-a));
 }
 void scatter(vec3 p,float density){
  vec3 view=p-cameraPosition;
  float d=length(view);
  float forward=pow(max(0.,dot(view,ray45)/max(.01,d)),9.);
  float day=smoothstep(-.105,.04,ray45.y);
  float sun=visible45*smoothstep(-.005,.048,ray45.y);
  vec3 tint=vec3(.26,.144,.086)*day+beam45*sun*(.36+1.72*forward);
  vSand=vec4(tint,density*smoothstep(.55,2.7,d)*(.23+.77*day));
 }
`,Te=`
 attribute vec3 flight;
 attribute vec2 cycle;
 void main(){
  float life=cycle.x;
  float age=fract(time45/life+cycle.y);
  float pulse=gust(position.xz,time45-age*life);
  float hop=4.*age*(1.-age);
  vec3 p=position+flight*age;
  p.y+=1.226*life*life*hop;
  float nearFade=1.-smoothstep(19.,49.,distance(cameraPosition,p));
  scatter(p,nearFade*hop*(.035+.76*pulse*pulse));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp((3.+12.*life)*projectionMatrix[1][1]/max(1.,-mv.z),1.,2.25);
  gl_Position=projectionMatrix*mv;
 }
`,Zt=`
 attribute vec2 stream;
 varying vec2 vThread;
 void main(){
  float u=uv.x, s=uv.y, high=stream.y;
  float travel=u*(1.25+.67*high);
  float t=time45-travel;
  float pulse=gust(position.xz,t);
  float curl=sin(.74*s-2.13*t+.47*sin(.33*s-t));
  float reach=(2.75+2.1*high)*(.89+.12*sin(.29*s-.61*t)+.07*curl);
  vec2 drift=mix(vec2(-.96,.29),vec2(-.53,.85),stream.x);
  vec3 p=position;
  p.xz+=u*reach*drift+vec2(drift.y,-drift.x)*(.18*u*curl);
  // The thin low sheet spills down the lee. Only the strongest updrafts
  // carry the loose upper filaments clear of the silhouette.
  float lift=(.16+.44*high)*(.38+1.1*pulse)+.095*curl;
  p.y+=.017+4.*u*(1.-u)*lift-u*u*reach*(.36-.21*high);
  float gustMask=smoothstep(.12+.24*high,.97,pulse);
  float opacity=mix(.115,.078,high)*gustMask*smoothstep(0.,.09,u)*(1.-smoothstep(.32,1.,u));
  scatter(p,opacity*(1.-smoothstep(145.,385.,distance(p,cameraPosition))));
  vThread=vec2(-t*2.8,s*1.83+.35*curl);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`,be=`
 varying vec2 vThread;
 float hash45(vec2 p){
  vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
  h+=dot(h,h.yzx+33.33);
  return fract((h.x+h.y)*h.z);
 }
 float field(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash45(i),hash45(i+vec2(1,0)),f.x),
             mix(hash45(i+vec2(0,1)),hash45(i+1.),f.x),f.y);
 }
 float coverage(){
  float a=field(vThread);
  float b=field(vThread*vec2(1.7,4.6)+a*1.8);
  return smoothstep(.31,.81,.61*a+.39*b);
 }
`;function $t(t,e,c,r,a){let{root:p,light:m,random:f,low:d}=t,l={time45:m.clock,ray45:{value:m.sun},beam45:m.solarRGB,visible45:e};function x(i,v,M,C){let S=M===Zt,y=new _t({uniforms:l,transparent:!0,depthWrite:!1,side:S?ht:Vt,vertexShader:Ce+M,fragmentShader:`
    varying vec4 vSand;
    ${C}
    void main(){
     gl_FragColor=vec4(vSand.rgb,vSand.a*coverage());
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});y.forceSinglePass=!0,v.computeBoundingSphere(),v.boundingSphere.radius+=7;let T=S?new rt(v,y):new jt(v,y);return T.name=i,T.userData.noHorizon=!0,p.add(T),T}let A=d?3200:7600,F=[],b=[],w=[];for(let i=0;i<A;i++){let v=i%5===0,M=v?8+f()*59:i%2?-332+f()*542:-32+f()*80,[C,S]=v?a(M):c(M),y=v?M:C,T=v?C:M,P=.16+.31*f(),I=P*(1.1+f()*2.35),N=-I*(v?.53:.96),q=I*((v?.85:.29)+.28*(f()-.5)),H;if(v){let[V,z]=a(y+N);H=z-.604*Math.abs(T+q-V)}else H=r(y+N,T+q);F.push(y,S+.016,T),b.push(N,H-S,q),w.push(P,f())}let h=new Z;h.setAttribute("position",new O(F,3)),h.setAttribute("flight",new O(b,3)),h.setAttribute("cycle",new O(w,2));let E=x("칼등을 넘는 모래",h,Te,`
  float coverage(){
   vec2 d=gl_PointCoord*2.-1.;
   float disk=max(0.,1.-dot(d,d));
   return disk*disk;
  }`),D=new Z,B=[],_=[],G=[],s=[],n=d?7:11;function o(i,v){let M=i?8:-332,C=i?67:210,S=Math.ceil((C-M)/(d?.82:.46));for(let y=0;y<=S;y++){let T=M+(C-M)*y/S,[P,I]=i?a(T):c(T);for(let N=0;N<=n;N++){let q=B.length/3,H=q-n-1;B.push(i?T:P,I,i?P:T),_.push(N/n,T),G.push(i?1:0,v),y&&N&&s.push(H-1,H,q-1,q-1,H,q)}}}o(!1,0),o(!0,0);let u=s.length;o(!1,1),o(!0,1),D.setAttribute("position",new O(B,3)),D.setAttribute("uv",new O(_,2)),D.setAttribute("stream",new O(G,2)),D.setIndex(s),x("바람에 풀리는 모래결",D,Zt,be),h.computeBoundingBox();let g=!1;return(i,v)=>{(g?i>.84:i<.74)&&(g=!g),h.setDrawRange(0,g?Math.floor(A*.55):A),D.setDrawRange(0,g?u:s.length);let M=(v??t.camera)?.position;E.visible=!M||h.boundingBox.distanceToPoint(M)<52}}function Yt({root:t,low:e,light:c},r){let a=e?24:44,p=new zt(.24,.39,3,5),m=new Wt(new Float32Array(a).fill(-100),1);p.setAttribute("made",m);let f=new _t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{now:c.clock,sun:{value:c.sun}},vertexShader:`attribute float made; uniform float now; varying vec2 q; varying float age;
   void main(){ q=uv*2.-1.; age=max(0.,now-made);
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 q; varying float age; uniform vec3 sun;
   void main(){
    float w=smoothstep(.15,11.,age);
    vec2 p=q+vec2((.12+.04*sin(q.y*13.))*w,0.);
    float boot=length(vec2(p.x*(1.41-.17*p.y+.34*exp(-38.*p.y*p.y)),p.y*1.24));
    float edge=.095+.34*w+fwidth(boot);
    float lip=smoothstep(.69,.96,boot)*(1.-smoothstep(.96,1.24,boot));
    float hollow=1.-smoothstep(.78-edge,.78+edge,boot);
    float tread=.88+.12*cos(23.*p.y)*(1.-w);
    float lit=lip*(1.-w)*smoothstep(-.06,.08,sun.y);
    gl_FragColor=vec4(mix(vec3(.061,.023,.014),vec3(.96,.44,.18),lit),
     (.43*hollow*tread+.29*lit)*(1.-w));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),d=new gt(p,f,a),l=new vt;d.count=0,d.name="바람에 무뎌지는 발자국",d.frustumCulled=!1,d.userData.noHorizon=!0,t.add(d);let x,A,F=0,b=-100;return({p:w,t:h,playing:E,airborne:D})=>{if(!w)return;d.visible=!E&&h-b<11;let{x:B,z:_}=w,G=B-x,s=_-A,n=Math.hypot(G,s);if(n<.54&&!D&&!E||(x=B,A=_,E||D||!(n<1.65)||n<.54))return;let o=G/n,u=s/n,g=F%2?.091:-.091,i=B-.21*o-u*g,v=_-.21*u+o*g,M=r(i,v),C=(S,y)=>(r(i+S,v+y)-r(i-S,v-y))/.16;l.set(-u,o,0,i,C(-.08*u,.08*o),C(.08*o,.08*u),1,M+.009,o,u,0,v,0,0,0,1),d.setMatrixAt(F,l),d.instanceMatrix.needsUpdate=!0,m.setX(F,h),m.needsUpdate=!0,b=h,d.count=Math.min(a,d.count+1),F=(F+1)%a}}var{sin:xt,cos:ut,PI:Jt}=Math,st=2*Jt,tt=(t,e,c)=>new at(t,e,c),k=(t,e,c,r)=>tt(t.x+c*ut(e),t.y+r,t.z+c*xt(e));function te(t,e){let{root:c,low:r}=t,a,p=[],m=[],f=[],d=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=(s,n)=>s+(n-s)*d(),x=(s,n,o=0)=>tt(s,e(s,n)+o,n),A=new j,F=new nt({vertexColors:!0,side:ht});function b(s,n,o=1){return p.push(s.x,s.y,s.z),A.setHex(n).multiplyScalar(o),m.push(A.r,A.g,A.b),p.length/3-1}function w(s){let n=new Z;n.setAttribute("position",new O(p,3)),n.setAttribute("color",new O(m,3)),n.setIndex(f),n.computeVertexNormals();let o=new rt(n,F);o.name=s,o.castShadow=o.receiveShadow=o.userData.noHorizon=!0,c.add(o),p=[],m=[],f=[]}function h(s,n,o=5585196){let u=n[0]>.15?r?6:9:n[0]>.055?5:3,g=tt(1,0,0);for(let i=0;i<s.length;i++){let v=s[Math.min(i+1,s.length-1)].clone().sub(s[Math.max(0,i-1)]).normalize();Math.abs(g.dot(v))>.98&&(g=tt(0,0,1)),g.addScaledVector(v,-g.dot(v)).normalize();let M=v.clone().cross(g),C=p.length/3;for(let S=0;S<u;S++){let y=st*S/u,T=n[i]*(S%2?.91:1.06),P=s[i].clone().addScaledVector(g,T*ut(y)).addScaledVector(M,T*xt(y)),I=b(P,o,(S%2?.65:1.17)*(.78+.22*i)),N=C+(S+1)%u;i&&f.push(I-u,N-u,I,I,N-u,N)}}}function E(s,n,o){let u=r?6:9,g=l(0,st),i=b(k(s,g,n*.2,n*.37),o,1.46),v=b(s,4538148,.74);for(let M=0;M<u;M++){let C=g+st*M/u,S=k(s,C,n*l(.54,1.15),n*l(.04,.29)),y=b(S,o,l(.65,1.25)),T=i+2+(M+1)%u;f.push(i,T,y,v,y,T)}if(!r)for(let M=0;M<6;M++){let C=g+2.4*M,S=k(s,C,n*.37,n*.17),y=b(S,o,.78);b(k(S,C-.33,n*.57,n*.25),o,1.3),b(k(S,C,n*l(.66,1.07),n*l(.12,.48)),10064199),f.push(y,y+1,y+2)}}function D(s,n,o,u){a=u<0?4501:4519;let g=x(s,n),i=(C,S,y)=>tt(s+u*o*C,g.y+S*o,n+o*y),v=[i(0,-.24,0),i(.04,.36,0),i(.33,1.22,.09),i(.2,1.93,.14),i(.59,2.68,-.1)];h(v,[.54,.35,.27,.23,.16].map(C=>C*o),4796710);for(let C=0;C<6;C++){let S=C*2.4,y=k(g,S,.56*o,0),T=k(g,S+.24,l(1,1.9)*o,0);h([v[1],x(y.x,y.z,.06),x(T.x,T.z,-.06)],[.18*o,.11*o,.018],5321508)}let M=[[2,3.82,3.16,.98],[3,-2.35,3.75,-.8],[3,.55,3.48,2.95],[4,2.94,4.42,-1.67],[4,-.7,4.96,.32],[4,.7,4.13,-2.8],[4,1.82,5.23,.67]];h([v[2],i(-.64,1.9,.37),i(-1.4,2.04,.5),i(-1.7,2.49,.51)],[.11*o,.082*o,.048*o,.009],9007194);for(let[C,S,y,T]of M){let P=v[C],I=i(S,y+(u>0?l(-.53,.24):0),T),N=P.clone().lerp(I,.46).add(tt(l(-.25,.25),.34*o,l(-.35,.35))),q=N.clone().lerp(I,.6).add(tt(.16*o,-.21*o,.12*o));h([P,N,q,I],[.15,.108,.066,.034].map(V=>V*o));let H=Math.atan2(I.z-P.z,I.x-P.x);for(let V=0;V<5;V++){let z=V<2?N:V===2?q:I,Q=H+(V%2?1:-1)*l(.51,1.64),J=k(z,Q,o*l(.55,1.11),o*l(.43,1.04)),me=k(z,Q+.35,o*.38,o*.28);h([z,me,J],[.054*o,.031*o,.013*o]);let he=d()<.45?7629874:5657898;for(let Ft=0;Ft<3;Ft++){let qt=Q+(Ft-1)*1.85,mt=k(J,qt,o*l(.34,.78),o*l(.14,.49));h([J,mt],[.022*o,.006*o],6639674),d()>.14&&E(mt,o*l(.43,.88),he),r||h([J.clone().lerp(mt,.58),k(mt,qt+.83,.23*o,.19*o)],[.012*o,.003])}}}}function B(s,n){for(let o=0;o<(r?10:21);o++){let u=o*2.4+d(),g=l(.09,.46)*n,i=(.58*n-g*.76)*l(.64,1.21),v=k(s,u,g*.26,-.035),M=k(s,u,g*.54,i*.72),C=k(s,u,g,i);C.x+=.13*n;let S=n*l(.012,.028),y=u+Jt/2,T=b(k(v,y,-S,0),6898728);b(k(v,y,S,0),8739883),b(k(M,y,-S*.64,0),13211470),b(k(M,y,S*.64,0),14593891),b(C,15980182),f.push(T,T+1,T+2,T+2,T+1,T+3,T+2,T+3,T+4),o%6===0&&(b(k(C,y,S,.07*n),15715459),b(k(C,0,.053*n,.15*n),16769954),f.push(T+4,T+5,T+6))}}function _(s,n,o){let u=o?6:10,g=l(0,st),i=l(.36,.82),v=o?d()<.45?6309433:9790533:d()<.5?12153925:13998688,M=b(k(s,g,.14*n,o?.57*n:.023),v,o?1.24:.84);for(let C=0;C<u;C++){let S=st*C/u,y=n*l(.61,1.24),T=y*ut(S),P=y*xt(S)*i,I=s.x+T*ut(g)-P*xt(g),N=s.z+T*xt(g)+P*ut(g),q=b(x(I,N,o?-.12*n:.007),v,l(.72,1.08));f.push(M,M+1+(C+1)%u,q)}}function G(s,n,o){let u=[s];for(let i=1;i<=4;i++){let v=k(u[i-1],n+l(-.46,.46),o*.53,0);u.push(x(v.x,v.z,i===4?0:.046*o))}h(u,[.096,.079,.047,.032,.008].map(i=>i*o),7688507);let g=k(u[2],n+1.18,.71*o,0);h([u[2],k(u[2],n+1,.3*o,.11*o),x(g.x,g.z,.02)],[.044*o,.023*o,.006],9597523)}for(let s of[-1,1]){let n=s<0?-47:-6,o=s<0?-375:-373;D(n,o,s<0?1.07:.86,s),G(x(n+s*1.2,o+2),1.35,1.25),G(x(n,o-2.1),-1.85,.86);for(let u=0;u<(r?17:29);u++){a=93017+u*31531+s*6121;let g=x(-28+s*l(20.4,37),l(-399,-354));_(g,l(.42,1.42),!1);for(let i=0;i<(r?5:10);i++){let v=k(g,l(0,st),l(.18,1.84),0),M=x(v.x,v.z);i<2&&u%4!==0?B(M,l(.52,1.21)):_(M,.047+d()**3*.32,!0)}}w(s<0?"낙타가시나무 · 서쪽 둔덕":"낙타가시나무 · 동쪽 둔덕")}for(let s=0;s<(r?12:24);s++){a=47124+s*9109;let n=x(l(-64,8),l(-413,-399),-.12),o=l(.39,1.24);for(let u=0;u<(r?5:8);u++){let g=k(n,2.4*u,o*l(.21,.93),o*l(.36,.91));h([n,g],[.053*o,.012*o]),E(g,o*l(.39,.71),u%2?7827520:6443821)}}w("북쪽 마른 관목")}var{sin:L,cos:W,abs:it,max:X,min:ct,exp:$,sqrt:Me,floor:Ne,atan2:Ue,asin:qe}=Math;function R(t,e,c){let r=X(0,ct(1,(t-e)/(c-e)));return r*r*(3-2*r)}var K=t=>t*t;function pt(t,e){let c=t.length-1;return r=>{let a=0;for(;a<c-1&&r>t[a+1][0];)a++;let p=t[a],m=t[a+1],f=t[X(0,a-1)],d=t[ct(c,a+2)],l=m[0]-p[0],x=ct(1,X(0,(r-p[0])/l)),A=x*(1-x),F=(w,h,E,D)=>w===2&&E[0]===e?0:(D[w]-h[w])/(D[0]-h[0]),b=w=>p[w]+(m[w]-p[w])*x*x*(3-2*x)+l*A*((1-x)*F(w,f,p,m)-x*F(w,p,m,d));return[b(1),b(2)]}}var Be=[[-445,-28,-108],[-365,-28,-98],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-147,16.2,-14.2],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[132,-8.8,11.8],[160,-6,15.5],[194,-17,18.64],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]],wt=pt(Be,194);function lt(t){let[e,c]=wt(t),r=1-R(it(t),20,64);return[e+r*(.061*L(t*.67)+.018*L(t*2.86)),c+r*(.028*L(t*.58)+.009*L(t*2.57))]}function Rt(t,e){let c=Math.round(e/.538),r=c&1?1:-1,a=e-.538*c-.043*W(4.56*c),p=t-.36-.14*L(e*.57)-.105*r-.06*L(2.17*c)-a*.16*r,m=K(p/.112)+K(a/.196);return m>3?0:(.011*$(-K((m-1.12)*2))-.041*$(-1.6*m)-.013*$(-K(p/.079)-K((a+.1)/.081)))*(.76+.23*L(c*13.91))}function Lt(t,e){let c=e+.15*t+.47*L(.71*e-.09*t)+.28*L(.28*e),r=6+2.1*L(.54*e)+1.35*W(.89*e),a=t/r,p=.16+.32*a,m=it(L(.94*c+.19*L(2*c)))/p;return R(t,.22,1.45)*(1-R(a,.89,1.27))*(.021*$(-K((m-1.05)*2.4))+(.078*R(a,.41,.84)-.042)*$(-K(m)))}function Dt(t,e,c){let r=it(t),a=t>=0,p=R(r,1,74),m=a?.315+.077*p+.02*L(e*.037):.575-.018*L(e*.057),f=Me(K(t)+.0049)-.07,d=c-m*(f-.61*(1-$(-1.32*f))),l=R(r,12,175)*(2.25*L(.034*e+.009*t)+1.25*L(.054*e-.042*t)),x=(.085*L(e*.35+.08*t)+.027*L(.79*e-.4*t))*R(r,0,6)*(1-p),A=r<1.15&&e>-347&&e<203?Rt(t,e)*Et(e):0,F=!a&&r<12?Lt(r,e)*(.68+.32*W(e*.15)):0,b=a?(.051-.033*R(r,5,13))*R(r,.92,3.6)*(1-R(r,11,24))*L(1.93*r+.62*L(.67*e)+.47*L(.31*e+.37*r)):0,w=!a&&r>7?R(r,7,36)*(1-R(r,39,116))*R(e,-355,-282)*(1-R(e,155,230))*(5.7+1.05*L(.082*e+.077*r)+.52*W(.19*e-.12*r)+.25*W(.37*e+.17*r)):0,h=d+l+x+A+F+b+w;if(h>-88||e>-225||r>95)return h;let E=bt(t+lt(e)[0],e)+.25+.073*L(e*.45)*W(t*.81),D=X(0,1-it(h-E)/2.7),B=X(E,h)+.675*D*D;return B+(h-B)*X(R(r,46,95),R(-e,415,445))}function dt(t,e){let[c,r]=lt(e);return Dt(t-c,e,r)}var Tt=t=>-552+88*L(.0047*t)+42*L(.009*t+.4);function bt(t,e){return-95+.003*t+1.26*L(.013*t+.004*e)*W(.009*e)-1.35*$(-K((e-Tt(t))/42))}function Et(t){let e=.5+.5*L(.29*t+.7*L(.76*t));return R(t,-347,-321)*(1-R(t,190,203))*(.69+.25*W(t*.126))*(1-.42*e*e)}var et=t=>lt(t)[0],oe=-392,re=210,Ae=pt([[-51,43,0],[-22,28,0],[-10,17,0],[-2,8,0],[5,5.4,0],[10,7.4,0],[17,15,0],[32,23,0],[44,32,0],[61,42,0]]),ne=t=>R(t,-355,-292),ae=t=>R(t,-81,-31)*(1-R(t,9,56));function yt(t){let e=11.5+ne(t)*(33+4.8*L(t*.045)+2.3*W(t*.109)),c=9.4+2.7*W(t*.07)+6*R(t,-180,-40)*(1-R(t,34,105));return et(t)-e+(e-c)*ae(t)}function Gt(t){let e=14+ne(t)*(27+4*L(t*.037)+2.4*W(t*.083)),c=ct(e,Ae(t)[0]),r=12+4*L(.042*t),a=r-(r-3.4)*R(t,-13,1);return et(t)+c+(ct(c,a)-c)*R(t,-39,-21)*(1-R(t,-10,-2))}var Ct=t=>et(t)-(1-.65*ae(t))*R(t,-350,-242)*(1-R(t,54,166))*(27.4+2.6*W(.039*t)+1.15*L(.067*t)+5.6*$(-K((t+240)/21)));function se(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=oe&&e<=re&&t>=yt(e)-1e-7&&t<=Gt(e)+1e-7}var ee=t=>X(oe,ct(re,t));function Fe(t,e,c){let r=X(1,Math.ceil(Math.hypot(e,c)/.13));e/=r,c/=r;for(let a=0;a<r;a++){let p=t.x+e,m=ee(t.z+c);if(p<yt(m)||p>Gt(m)){let f=p<yt(m)?yt:Gt,d=(f(t.z+.05)-f(t.z-.05))*10;m=ee(t.z+(c+d*(p-f(t.z)))/(1+d*d)),p=f(m)}t.x=p,t.z=m}}function ie(t,e,c,r){let a=Math.ceil(Math.hypot(c,r)/.12);for(let p=1;p<=a;p++)if(!se(t+c*p/a,e+r*p/a))return(p-1)/a;return 1}var ce={valid:se,move:Fe,sight:ie},ot=[[-386,"가시나무와 사구 기슭",171,9,39],[-251,"북쪽 오르막",178,11,43],[-11.4,"바람을 가르는 붉은 등",174,-6.3,42,-1.14],[0,"일출 전망점",114.4,2.8,23],[75,"휘어진 모래 칼등",195,0,43],[194,"남쪽 봉우리 · 정상",114.4,2.7,32],[-154,"차우하프 건천",354,-13,38],[152,"서쪽 그늘 사면",280,-15,39,-12],[38,"동쪽 모래 갈래",123,-9,40],[-390,"낙타가시나무",137,5.2,42,-32],[-298,"첫 굽이 · 모래 발자국",166,19,47],[-232,"서쪽 부채사면",177,12,45,Ct(-232)],[-81,"그늘 아래 바람골",344,-11,49,Ct(-81)],[43,"서쪽 붉은 너울",198,9,46,Ct(43)],[-126,"아침빛 모래결",117,-15,43,et(-126)+31],[126,"해 뜨는 동쪽 어깨",114,2.5,38,et(126)+26],[166,"두 길이 만나는 등",194,5,44],[209,"정상 너머 안부",217,-10,48]].map(([t,e,c,r,a,p=et(t)])=>({x:p,z:t,title:e,az:c,pitch:r,fov:a,first:!0}));function kt(t,e){let c=e.z-t.z,r=[];if(it(c)<6&&ie(t.x,t.z,e.x-t.x,c)===1)return[e];let p=e.via==="shade"||[11,12,13].some(f=>ot[f].x===e.x&&ot[f].z===e.z)?Ct:et,m=X(1,Math.ceil(it(c)/2));for(let f=0;f<=m;f++){let d=t.z+c*(f/m),l=p(d),x=r.at(-1)||t;Math.hypot(x.x-l,x.z-d)>.065&&r.push({x:l,z:d})}return r.length&&Math.hypot(r.at(-1).x-e.x,r.at(-1).z-e.z)<.07&&r.pop(),[...r,e]}var{sin:Y,cos:Pt,abs:ft,min:It,max:Nt,exp:le,floor:Mt,atan2:_e,asin:Ge,hypot:pe}=Math,Bt=t=>t*t;function At(t,e,c,r,a=!1){let p=new rt(c,r);return p.name=e,p.castShadow=a,p.receiveShadow=a,t.add(p),p}function Ut(t,e,c,r){let a=new Z;return a.setAttribute("position",new O(t,3)),a.setAttribute("color",new O(e,3)),a.setAttribute("uv",new O(c,2)),a.setIndex(r),a.computeVertexNormals(),a}function xe(t,e,c,r,a,p,m,f,d){let l=Ut(a,p,m,f.concat(d)),x=new Z;for(let[A,F]of Object.entries(l.attributes))x.setAttribute(A,F);l.setIndex(f),x.setIndex(d);for(let A of[l,x]){let F=new Ot,b=new at,w=A.attributes.position;for(let h of A.index.array)F.expandByPoint(b.fromBufferAttribute(w,h));A.boundingSphere=F.getBoundingSphere(new Kt)}At(t,e,l,r,!0),At(t,c,x,r).receiveShadow=!0}function we({root:t,low:e},c){let r=[],a=[],p=[],m=[],f=[],d=new j(13211749),l=new j(14582349),x=new j(15769948);function A(h){let E=[h[0]];for(let[D,B,_]of h.slice(1)){let G=E.at(-1),s=e?_:B;for(let n=1;n<=s;n++)E.push(G+(D-G)*n/s)}return E}let F=A([0,[.23,3,2],[1.3,4,3],[7,10,7],[24,14,10],[52,19,15],[425,16,13]]),b=A([0,[.86,11,8],[1.25,2,2],[9,12,10],[18,11,10],[24,5,4],[52,14,11],[425,17,14]]),w=[...F.slice(1).reverse().map(h=>-h),...b];for(let h=-7;h<=6;h++){let E=h===-7?-445:h*64,D=h===6?531:(h+1)*64,B=E>=256,_=[e?315:445,e?114:164,e?64:81,e?17:21].map((n,o)=>{let u=h===-7?o===3?24:72:B?Math.ceil((D-E)/(o===3?10:3)):n;return A([E,[D,u,u]]).map(g=>[g,...lt(g)])});r.length=a.length=p.length=m.length=f.length=0;let G,s=0;for(let n of w){let o=ft(n),u=_[n>=-.1&&n<=.86?0:o<2.5?1:o<=52?2:3],g=r.length/3;for(let[i,v,M]of u){let C=Dt(n,i,M),S=1-R(-i,326,361);r.push(v+n,C,i);let y=.081*i+.07*n+.48*Y(.119*i+.063*n),T=.29+.115*Y(y)+.079*Pt(.153*n-.029*i)+.075*Pt(2.5*y+.3*Y(.51*n))*R(o,3,19),P=o<1.1?It(0,Rt(n,i))*Et(i):0;l.setHex(13988155).lerp(x,T+.19*le(-.65*o)).lerp(d,1-S).multiplyScalar(1+P*4.5),a.push(l.r,l.g,l.b),p.push(n,S*(1+P*11))}if(G){let i=0,v=0;for(;i<G.length-1||v<u.length-1;){let M=s+i,C=g+v,S=o<=53?m:f;v===u.length-1||i<G.length-1&&G[i+1][0]<=u[v+1][0]?(S.push(M,M+1,C),i++):(S.push(M,C+1,C),v++)}}G=u,s=g}if(xe(t,`Namib · ridge ${h}`,`Namib · flank ${h}`,c,r,a,p,m,f),D<=-64||E>=256)for(let n of t.children.slice(-2))n.userData.noHorizon=!0}}var ue=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],de=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function Re({root:t,low:e},c){let r=new j,a=new j(15899221);function p(m,f,d,l,x){let A=[],F=[],b=[],w=[],h=[],E=pt(l),D=l.at(-1)[0]-l[0][0],B=x===0;if(e){let _=x<6;f=Math.ceil(f*(_?.7:.61)),d=Math.ceil(d*(_?.68:.6))}for(let _ of[-1,1]){let G=_===1==!!m;for(let s=0;s<=f;s++){let n=s/f,o=l[0][0]+(B?n*.17+n**3.85*.83:n)*D,[u,g]=E(o),i=m?_>0:_<0,v=(i?.604:.365)*(1+.062*Y(o*.012+x)),M=Nt(2,g+(B?4+It(135,o*.55):148))/v;for(let C=0;C<=d;C++){let S=(C/d)**1.48,y=S*M,T=A.length/3,P=Y((B?.17:.012)*o+2.81*x+_*S*2.5),I=u+_*y*(1+(.035+.052*S)*P),N=Y((B?.54:.043)*o+x+P+.83*S),q=S*(1-S)*v*M*(i?.064:.108)*N*(.72+.28*P),H=g-v*y*(1+(i?.028:.134)*(S-.5))+q+(i&&B&&y<12?Lt(y,o)*(1-R(o,26,44)):0);if(A.push(m?o:I,H,m?I:o),F.push(i?-y:y,B?1:.65),r.setHex(14183737).lerp(a,.26+.12*P+.13*Y(.018*o+x*2.52)+.19*S),b.push(r.r,r.g,r.b),C&&s){let V=T-d-2,z=V+1,Q=T-1,J=B&&o<43&&Bt(o)+Bt(I)+Bt(H)<2809?h:w;G?J.push(V,z,Q,z,T,Q):J.push(V,Q,z,z,Q,T)}}}}B?xe(t,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",c,A,b,F,h,w):At(t,`별사구 · ${x}`,Ut(A,b,F,w),c)}p(1,156,18,ue,0),de.forEach(([m,f,d,l],x)=>p(m,f,d,l,x+1))}function Le({root:t,random:e,low:c},r){let a=[],p=[],m=[],f=[],d=new j,l=new j(10057825),x=c?42:74;for(let B=0;B<=x;B++)for(let _=0;_<=x;_++){let G=3070*(2*_/x-1),s=2790*(2*B/x-1),n=B*(x+1)+_,o=le(-Bt((s-Tt(G))/115));a.push(G,bt(G,s)-2.1*(1-R(ft(G),90,220))*(1-R(ft(s+385),65,180)),s),p.push(600,0),d.setHex(14001266).lerp(l,o*.68).multiplyScalar(.91+e()*.17),m.push(d.r,d.g,d.b),_&&B&&f.push(n-x-2,n-1,n,n-x-2,n,n-x-1)}At(t,"차우하프 · 옅은 충적 평원",Ut(a,m,p,f),r);function A(B,_){let G=(1+B/3070)*x*.5,s=(1+_/2790)*x*.5,n=G-Mt(G),o=s-Mt(s),u=Mt(G)+(x+1)*Mt(s),g=i=>a[(u+i)*3+1];return g(0)*(1-Nt(n,o))+g(x+2)*It(n,o)+g(n>o?1:x+1)*ft(n-o)}let F=c?91:196,b=c?3:4,w=new nt,h=new gt(new Ht(1),w,F*b),E=new vt,D=(B,_,G,s,n,o,u)=>{E.makeScale(n,o,n*.84).setPosition(_,G,s),h.setMatrixAt(B,E),h.setColorAt(B,d.setHex(u))};for(let B=0;B<F;B++){let _=(e()-.5)*2690,G=B%3===0?-330+930*e():Tt(_)+(e()-.5)*198,s=1.9+e()**2*5.4,n=A(_,G),o=e()>.3?6312245:4601131;if(ft(_)<85&&G>-480&&G<-215){for(let u=0;u<b;u++)D(B*b+u,_,-180,G,0,0,4469031);continue}D(B*b,_,n+s*.32,G,.114*s,s*.53,4469031);for(let u=0;u<b-1;u++){let g=u*(c?3.07:2.09)+B*.7;D(B*b+u+1,_+s*.31*Pt(g),n+s*(.62+.27*e()),G+s*.31*Y(g),(.36+.32*e())*s,s*.28,o)}}h.name="건천의 가시나무",t.add(h)}function De(){let t=[];for(let[e,c]of[[wt,[-370,-339,-315,-295,-257,-213,-181,-147,-113,-71,-34,-13,0,24,40,56,75,106,132,160,180,194,217,242,317,389,470]],[pt(de[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let r;for(let a of c){let[p,m]=e(a),f=new at(p,m,a);r&&t.push(r,f),r=f}}return t}function Ee(){let t,e="사구 산책";function c(r,a){r.clear(),t?.remove(),t=document.createElement("dialog"),t.id="dune45Trail",t.setAttribute("aria-label","듄 45 · 붉은 모래 능선"),t.style.cssText="background:#2c1d1c;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">듄 45 · 붉은 모래 능선</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">기슭에서 칼등과 그늘길이 갈라져요. 정상에서 동쪽을 바라보면 첫해가 보여요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';function p(m,f){let d=document.createElement("button"),l=f?{...ot[m],via:f}:ot[m];if(d.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",l){f?(d.dataset.loop=f,d.textContent=m===5?"그늘 사면으로 정상까지":"그늘 사면으로 기슭까지"):(d.dataset.stop=m,d.textContent=l.title);let x=document.createElement("span");x.style.color="#ffd396";let A=kt(a,l).reduce((F,b,w,h)=>F+pe(b.x-(h[w-1]||a).x,b.z-(h[w-1]||a).z),0);x.textContent=A<.15?"현재 위치":`${Math.round(A)} m`,d.append(x)}else d.textContent="닫기";d.onclick=()=>{t.close(),l&&r.walk(l)},t.append(d)}p(0),p(5),p(a.z>166?0:5,"shade");for(let[m,f]of[["모래 칼등",[10,1,6,2,3,4,16,17]],["서쪽 그늘",[11,12,13,7]],["동쪽 바람결",[14,8,15]],["기슭",[9]]]){let d=document.createElement("h3");d.style.cssText="font-size:13px;color:#ffcb8b;margin:15px 0 5px",d.textContent=m,t.append(d);for(let l of f)p(l)}p(-1),document.body.append(t),t.showModal()}return{label:e,route:kt,open:c,outlook:r=>ot.find((a,p)=>p!==3&&pe(r.x-a.x,r.z-a.z)<1.3),dispose(){t?.remove()}}}function fe(t){let e=new Xt(0),c=Qt(t.light,e,De(),t.low);we(t,c),Re(t,c),Le(t,c),te(t,(x,A)=>Nt(bt(x,A)-.08,dt(x,A)));let r=Ee(),a=Yt(t,dt),p=$t(t,e,lt,dt,pt(ue)),m=t.scene.children.find(x=>x.isDirectionalLight&&x.castShadow),f=m?.target.position.clone(),d=new at;function l(x,A,F){m&&(d.set(x,A,F).sub(m.target.position),d.lengthSq()!==0&&(m.target.position.add(d),m.position.add(d),t.renderer.shadowMap.needsUpdate=!0))}return{height:dt,offset:4.4,photo:ot[2],nav:ce,trail:r,tick(x){let{quality:A,sun:F=t.light.sun}=x;a(x);let{x:b,y:w,z:h}=t.camera.position;l(Math.round(b/10)*10,Math.round(w/10)*10,Math.round(h/10)*10),F.y<=0||F.y>.16?e.value=F.y>0?1:0:e.value=R(Ge(F.y)-(t.site?.horizon?.(_e(F.z,F.x))??0),-.00465,.00465),p(A,t.camera)},dispose(){f&&l(f.x,f.y,f.z),r.dispose()}}}worldResult=fe(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
