/*dune45*/export function build(worldContext){let worldResult;
var Wt=q("Box3");var Y=q("BufferGeometry");var z=q("Color");var Bt=q("DoubleSide");var H=q("Float32BufferAttribute");var zt=q("FrontSide");var jt=q("IcosahedronGeometry");var Kt=q("InstancedBufferAttribute");var At=q("InstancedMesh");var Ft=q("Matrix4");var st=q("Mesh");var it=q("MeshLambertMaterial");var Xt=q("PlaneGeometry");var Qt=q("Points");var Et=q("ShaderMaterial");var Zt=q("Sphere");var $t=q("Uniform");var ct=q("Vector3");function q(t){return worldContext.T[t]}var Se=`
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
`,ye=`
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
`,be=`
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
  float windward=smoothstep(-.42,.68,divide45);
  float mask=detail45*dune45;
  vec2 tilt=vec2(0.);
  float relief=0.;
  if(windward>0.) {
   // Migrating combs on the stoss face. Two oblique fields exchange
   // dominance in patches, leaving bare windows between short trains.
   float x=dot(vBed,axis45), z=dot(bed45,cross45);
   float scour=mottling45(vec2(.86*x+.16*z,.54*z));
   float pocket=mottling45(vec2(.26*x+.14*z,.22*z));
   float bend=.54*x-.76*z+2.7*pocket;
   float warp=x+.39*sin(bend)+.21*(scour-.5)+.82*(pocket-.5);
   float comb=smoothstep(.22,.68,pocket+.38*(scour-.5));
   float train=1.-smoothstep(.32,.67,abs(scour-.47)+.54*pocket);
   vec2 rolls=wave45(4.1*warp+.71*z,2.32*x-1.89*z,smoothstep(.24,.68,pocket),1.14*span45);
   vec2 ripple=vec2(0.);
   if(span45<.08) {
    float phase=21.*warp+1.56*sin(2.24*z+.61*x)+.57*sin(3.8*x-1.12*z);
    ripple=wave45(phase,6.14*x+4.6*z+3.2*pocket,smoothstep(.19,.78,scour),5.12*span45);
   }
   float w=mask*windward;
   rolls*=train;
   ripple*=.13+.87*comb;
   relief=w*(.135*rolls.x+.26*ripple.x);
   tilt=relief*(wind45+cross45*(.42*(scour-.5)-.31*cos(bend)));
   tone45+=w*(.095*rolls.y+.15*ripple.y+.17*(scour-.5));
   oxide45+=w*(.37*(scour-.5)-.25*ripple.y-.21*rolls.y);
  }
  if(windward<1.) {
   // Avalanches fall west on the main divide, south on the cross arm.
   // Register the narrow heads with sandfall(), then splay into runnels
   // and iron-rich toe rims, rather than repeating uphill wind waves.
   bool arm=vSlope.y>1.5;
   float s=arm?bed45.x:bed45.y, fall=max(0.,-divide45);
   vec2 along=arm?vec2(1.,0.):vec2(0.,1.);
   float flow=mask*(1.-windward);
   float q=s+.15*fall+.47*sin(.71*s-.09*fall)+.28*sin(.28*s);
   float t=fall/(6.+2.1*sin(.54*s)+1.35*cos(.89*s));
   float phase=.94*q+.19*sin(2.*q);
   float chute=sin(phase)/(.16+.32*t);
   float edge=abs(chute)-1.;
   float lip=exp(-8.*edge*edge), core=exp(-chute*chute);
   float fan=flow*smoothstep(.08,.74,fall)*(1.-smoothstep(.88,1.27,t))*(1.-smoothstep(.042,.18,pitch45));
   float seams=mottling45(vec2(1.35*q+.13*fall,.23*fall));
   float streak=mottling45(vec2(6.7*q+1.63*seams,.66*fall))-.5;
   streak*=1.-smoothstep(.032,.14,pitch45);
   float tongue=t+.19*abs(chute)+.16*(seams-.5);
   float toe=1.-smoothstep(.0,.13,abs(tongue-1.));
   tone45+=fan*(.14*lip+(.28*smoothstep(.42,.92,t)-.15)*core-.12*toe)
            +flow*(.19*(seams-.5)+.24*streak);
   oxide45+=flow*(.43*streak-.33*(seams-.5))+fan*(.35*toe-.3*lip);
   tilt+=along*(flow*.09*streak-fan*.44*edge*lip*sign(chute)*cos(phase));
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
`,Ce=`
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
`;function Yt(t,e,s,r){let a=new it({vertexColors:!0,dithering:!0});return a.name="적철빛 석영 모래",a.defines={SCREEN_COUNT:s.length},r&&(a.defines.DUNE_LOW=1),a.onBeforeCompile=i=>{i.uniforms.dSun={value:t.sun},i.uniforms.dBeam=t.solarRGB,i.uniforms.dScreens={value:s},i.uniforms.dBeamVisible=e,i.vertexShader=Se+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),i.fragmentShader=ye+i.fragmentShader.replace("#include <normal_fragment_maps>",be).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ce)},a.customProgramCacheKey=()=>`dune45-quartz-v4-${s.length}-${r?1:0}`,a}var Te=`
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
`,Me=`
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
`,Jt=`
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
`,Be=`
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
`;function te(t,e,s,r,a){let{root:i,light:m,random:f,low:d}=t,x={time45:m.clock,ray45:{value:m.sun},beam45:m.solarRGB,visible45:e};function u(l,g,C,T){let b=C===Jt,S=new Et({uniforms:x,transparent:!0,depthWrite:!1,side:b?Bt:zt,vertexShader:Te+C,fragmentShader:`
    varying vec4 vSand;
    ${T}
    void main(){
     gl_FragColor=vec4(vSand.rgb,vSand.a*coverage());
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});S.forceSinglePass=!0,g.computeBoundingSphere(),g.boundingSphere.radius+=7;let y=b?new st(g,S):new Qt(g,S);return y.name=l,y.userData.noHorizon=!0,i.add(y),y}let M=d?3200:7600,F=[],B=[],R=[];for(let l=0;l<M;l++){let g=l%5===0,C=g?8+f()*59:l%2?-332+f()*542:-32+f()*80,[T,b]=g?a(C):s(C),S=g?C:T,y=g?T:C,N=.16+.31*f(),k=N*(1.1+f()*2.35),I=-k*(g?.53:.96),U=k*((g?.85:.29)+.28*(f()-.5)),V;if(g){let[O,Z]=a(S+I);V=Z-.604*Math.abs(y+U-O)}else V=r(S+I,y+U);F.push(S,b+.016,y),B.push(I,V-b,U),R.push(N,f())}let h=new Y;h.setAttribute("position",new H(F,3)),h.setAttribute("flight",new H(B,3)),h.setAttribute("cycle",new H(R,2));let E=u("칼등을 넘는 모래",h,Me,`
  float coverage(){
   vec2 d=gl_PointCoord*2.-1.;
   float disk=max(0.,1.-dot(d,d));
   return disk*disk;
  }`),D=new Y,G=[],_=[],A=[],c=[],n=d?7:11;function o(l,g){let C=l?8:-332,T=l?67:210,b=Math.ceil((T-C)/(d?.82:.46));for(let S=0;S<=b;S++){let y=C+(T-C)*S/b,[N,k]=l?a(y):s(y);for(let I=0;I<=n;I++){let U=G.length/3,V=U-n-1;G.push(l?y:N,k,l?N:y),_.push(I/n,y),A.push(l?1:0,g),S&&I&&c.push(V-1,V,U-1,U-1,V,U)}}}o(!1,0),o(!0,0);let p=c.length;o(!1,1),o(!0,1),D.setAttribute("position",new H(G,3)),D.setAttribute("uv",new H(_,2)),D.setAttribute("stream",new H(A,2)),D.setIndex(c),u("바람에 풀리는 모래결",D,Jt,Be),h.computeBoundingBox();let v=!1;return(l,g)=>{(v?l>.84:l<.74)&&(v=!v),h.setDrawRange(0,v?Math.floor(M*.55):M),D.setDrawRange(0,v?p:c.length);let C=(g??t.camera)?.position;E.visible=!C||h.boundingBox.distanceToPoint(C)<52}}function ee({root:t,low:e,light:s},r){let a=e?24:44,i=new Xt(.24,.39,3,5),m=new Kt(new Float32Array(a).fill(-100),1);i.setAttribute("made",m);let f=new Et({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{now:s.clock,sun:{value:s.sun}},vertexShader:`attribute float made; uniform float now; varying vec2 q; varying float age;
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
   }`}),d=new At(i,f,a),x=new Ft;d.count=0,d.name="바람에 무뎌지는 발자국",d.frustumCulled=!1,d.userData.noHorizon=!0,t.add(d);let u,M,F=0,B=-100;return({p:R,t:h,playing:E,airborne:D})=>{if(!R)return;d.visible=!E&&h-B<11;let{x:G,z:_}=R,A=G-u,c=_-M,n=Math.hypot(A,c);if(n<.54&&!D&&!E||(u=G,M=_,E||D||!(n<1.65)||n<.54))return;let o=A/n,p=c/n,v=F%2?.091:-.091,l=G-.21*o-p*v,g=_-.21*p+o*v,C=r(l,g),T=(b,S)=>(r(l+b,g+S)-r(l-b,g-S))/.16;x.set(-p,o,0,l,T(-.08*p,.08*o),T(.08*o,.08*p),1,C+.009,o,p,0,g,0,0,0,1),d.setMatrixAt(F,x),d.instanceMatrix.needsUpdate=!0,m.setX(F,h),m.needsUpdate=!0,B=h,d.count=Math.min(a,d.count+1),F=(F+1)%a}}var{sin:ht,cos:gt,PI:oe}=Math,pt=2*oe,ot=(t,e,s)=>new ct(t,e,s),P=(t,e,s,r)=>ot(t.x+s*gt(e),t.y+r,t.z+s*ht(e));function re(t,e){let{root:s,low:r}=t,a,i=[],m=[],f=[],d=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,x=(c,n)=>c+(n-c)*d(),u=(c,n,o=0)=>ot(c,e(c,n)+o,n),M=new z,F=new it({vertexColors:!0,side:Bt});function B(c,n,o=1){return i.push(c.x,c.y,c.z),M.setHex(n).multiplyScalar(o),m.push(M.r,M.g,M.b),i.length/3-1}function R(c){let n=new Y;n.setAttribute("position",new H(i,3)),n.setAttribute("color",new H(m,3)),n.setIndex(f),n.computeVertexNormals();let o=new st(n,F);o.name=c,o.castShadow=o.receiveShadow=o.userData.noHorizon=!0,s.add(o),i=[],m=[],f=[]}function h(c,n,o=5585196){let p=n[0]>.15?r?6:9:n[0]>.055?5:3,v=ot(1,0,0);for(let l=0;l<c.length;l++){let g=c[Math.min(l+1,c.length-1)].clone().sub(c[Math.max(0,l-1)]).normalize();Math.abs(v.dot(g))>.98&&(v=ot(0,0,1)),v.addScaledVector(g,-v.dot(g)).normalize();let C=g.clone().cross(v),T=i.length/3;for(let b=0;b<p;b++){let S=pt*b/p,y=n[l]*(b%2?.91:1.06),N=c[l].clone().addScaledVector(v,y*gt(S)).addScaledVector(C,y*ht(S)),k=B(N,o,(b%2?.65:1.17)*(.78+.22*l)),I=T+(b+1)%p;l&&f.push(k-p,I-p,k,k,I-p,I)}}}function E(c,n,o){let p=r?6:9,v=x(0,pt),l=B(P(c,v,n*.2,n*.37),o,1.46),g=B(c,4538148,.74);for(let C=0;C<p;C++){let T=v+pt*C/p,b=P(c,T,n*x(.54,1.15),n*x(.04,.29)),S=B(b,o,x(.65,1.25)),y=l+2+(C+1)%p;f.push(l,y,S,g,S,y)}if(!r)for(let C=0;C<6;C++){let T=v+2.4*C,b=P(c,T,n*.37,n*.17),S=B(b,o,.78);B(P(b,T-.33,n*.57,n*.25),o,1.3),B(P(b,T,n*x(.66,1.07),n*x(.12,.48)),10064199),f.push(S,S+1,S+2)}}function D(c,n,o,p){a=p<0?4501:4519;let v=u(c,n),l=(T,b,S)=>ot(c+p*o*T,v.y+b*o,n+o*S),g=[l(0,-.24,0),l(.04,.36,0),l(.33,1.22,.09),l(.2,1.93,.14),l(.59,2.68,-.1)];h(g,[.54,.35,.27,.23,.16].map(T=>T*o),4796710);for(let T=0;T<6;T++){let b=T*2.4,S=P(v,b,.56*o,0),y=P(v,b+.24,x(1,1.9)*o,0);h([g[1],u(S.x,S.z,.06),u(y.x,y.z,-.06)],[.18*o,.11*o,.018],5321508)}let C=[[2,3.82,3.16,.98],[3,-2.35,3.75,-.8],[3,.55,3.48,2.95],[4,2.94,4.42,-1.67],[4,-.7,4.96,.32],[4,.7,4.13,-2.8],[4,1.82,5.23,.67]];h([g[2],l(-.64,1.9,.37),l(-1.4,2.04,.5),l(-1.7,2.49,.51)],[.11*o,.082*o,.048*o,.009],9007194);for(let[T,b,S,y]of C){let N=g[T],k=l(b,S+(p>0?x(-.53,.24):0),y),I=N.clone().lerp(k,.46).add(ot(x(-.25,.25),.34*o,x(-.35,.35))),U=I.clone().lerp(k,.6).add(ot(.16*o,-.21*o,.12*o));h([N,I,U,k],[.15,.108,.066,.034].map(O=>O*o));let V=Math.atan2(k.z-N.z,k.x-N.x);for(let O=0;O<5;O++){let Z=O<2?I:O===2?U:k,at=V+(O%2?1:-1)*x(.51,1.64),$=P(Z,at,o*x(.55,1.11),o*x(.43,1.04)),Tt=P(Z,at+.35,o*.38,o*.28);h([Z,Tt,$],[.054*o,.031*o,.013*o]);let Mt=d()<.45?7629874:5657898;for(let tt=0;tt<3;tt++){let et=at+(tt-1)*1.85,X=P($,et,o*x(.34,.78),o*x(.14,.49));h([$,X],[.022*o,.006*o],6639674),d()>.14&&E(X,o*x(.43,.88),Mt),r||h([$.clone().lerp(X,.58),P(X,et+.83,.23*o,.19*o)],[.012*o,.003])}}}}function G(c,n){for(let o=0;o<(r?10:21);o++){let p=o*2.4+d(),v=x(.09,.46)*n,l=(.58*n-v*.76)*x(.64,1.21),g=P(c,p,v*.26,-.035),C=P(c,p,v*.54,l*.72),T=P(c,p,v,l);T.x+=.13*n;let b=n*x(.012,.028),S=p+oe/2,y=B(P(g,S,-b,0),6898728);B(P(g,S,b,0),8739883),B(P(C,S,-b*.64,0),13211470),B(P(C,S,b*.64,0),14593891),B(T,15980182),f.push(y,y+1,y+2,y+2,y+1,y+3,y+2,y+3,y+4),o%6===0&&(B(P(T,S,b,.07*n),15715459),B(P(T,0,.053*n,.15*n),16769954),f.push(y+4,y+5,y+6))}}function _(c,n,o){let p=o?6:10,v=x(0,pt),l=x(.36,.82),g=o?d()<.45?6309433:9790533:d()<.5?12153925:13998688,C=B(P(c,v,.14*n,o?.57*n:.023),g,o?1.24:.84);for(let T=0;T<p;T++){let b=pt*T/p,S=n*x(.61,1.24),y=S*gt(b),N=S*ht(b)*l,k=c.x+y*gt(v)-N*ht(v),I=c.z+y*ht(v)+N*gt(v),U=B(u(k,I,o?-.12*n:.007),g,x(.72,1.08));f.push(C,C+1+(T+1)%p,U)}}function A(c,n,o){let p=[c];for(let l=1;l<=4;l++){let g=P(p[l-1],n+x(-.46,.46),o*.53,0);p.push(u(g.x,g.z,l===4?0:.046*o))}h(p,[.096,.079,.047,.032,.008].map(l=>l*o),7688507);let v=P(p[2],n+1.18,.71*o,0);h([p[2],P(p[2],n+1,.3*o,.11*o),u(v.x,v.z,.02)],[.044*o,.023*o,.006],9597523)}for(let c of[-1,1]){let n=c<0?-47:-6,o=c<0?-375:-373;D(n,o,c<0?1.07:.86,c),A(u(n+c*1.2,o+2),1.35,1.25),A(u(n,o-2.1),-1.85,.86);for(let p=0;p<(r?17:29);p++){a=93017+p*31531+c*6121;let v=u(-28+c*x(20.4,37),x(-399,-354));_(v,x(.42,1.42),!1);for(let l=0;l<(r?5:10);l++){let g=P(v,x(0,pt),x(.18,1.84),0),C=u(g.x,g.z);l<2&&p%4!==0?G(C,x(.52,1.21)):_(C,.047+d()**3*.32,!0)}}R(c<0?"낙타가시나무 · 서쪽 둔덕":"낙타가시나무 · 동쪽 둔덕")}for(let c=0;c<(r?12:24);c++){a=47124+c*9109;let n=u(x(-64,8),x(-413,-399),-.12),o=x(.39,1.24);for(let p=0;p<(r?5:8);p++){let v=P(n,2.4*p,o*x(.21,.93),o*x(.36,.91));h([n,v],[.053*o,.012*o]),E(v,o*x(.39,.71),p%2?7827520:6443821)}}R("북쪽 마른 관목")}var{sin:L,cos:W,abs:lt,max:Q,min:xt,exp:J,sqrt:Ae,floor:qe,atan2:Oe,asin:Ve}=Math;function w(t,e,s){let r=Q(0,xt(1,(t-e)/(s-e)));return r*r*(3-2*r)}var K=t=>t*t;function ut(t,e){let s=t.length-1;return r=>{let a=0;for(;a<s-1&&r>t[a+1][0];)a++;let i=t[a],m=t[a+1],f=t[Q(0,a-1)],d=t[xt(s,a+2)],x=m[0]-i[0],u=xt(1,Q(0,(r-i[0])/x)),M=u*(1-u),F=(R,h,E,D)=>R===2&&E[0]===e?0:(D[R]-h[R])/(D[0]-h[0]),B=R=>i[R]+(m[R]-i[R])*u*u*(3-2*u)+x*M*((1-u)*F(R,f,i,m)-u*F(R,i,m,d));return[B(1),B(2)]}}var Fe=[[-445,-28,-108],[-365,-28,-98],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-147,16.2,-14.2],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[132,-8.8,11.8],[160,-6,15.5],[194,-17,18.64],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]],Pt=ut(Fe,194);function dt(t){let[e,s]=Pt(t),r=1-w(lt(t),20,64);return[e+r*(.061*L(t*.67)+.018*L(t*2.86)),s+r*(.028*L(t*.58)+.009*L(t*2.57))]}function It(t,e){let s=Math.round(e/.538),r=s&1?1:-1,a=e-.538*s-.043*W(4.56*s),i=t-.36-.14*L(e*.57)-.105*r-.06*L(2.17*s)-a*.16*r,m=K(i/.112)+K(a/.196);return m>3?0:(.011*J(-K((m-1.12)*2))-.041*J(-1.6*m)-.013*J(-K(i/.079)-K((a+.1)/.081)))*(.76+.23*L(s*13.91))}function Nt(t,e){let s=e+.15*t+.47*L(.71*e-.09*t)+.28*L(.28*e),r=6+2.1*L(.54*e)+1.35*W(.89*e),a=t/r,i=.16+.32*a,m=lt(L(.94*s+.19*L(2*s)))/i;return w(t,.22,1.45)*(1-w(a,.89,1.27))*(.021*J(-K((m-1.05)*2.4))+(.078*w(a,.41,.84)-.042)*J(-K(m)))}function Ut(t,e,s){let r=lt(t),a=t>=0,i=w(r,1,74),m=a?.315+.077*i+.02*L(e*.037):.575-.018*L(e*.057),f=Ae(K(t)+.0049)-.07,d=s-m*(f-.61*(1-J(-1.32*f))),x=w(r,12,175)*(2.25*L(.034*e+.009*t)+1.25*L(.054*e-.042*t)),u=(.085*L(e*.35+.08*t)+.027*L(.79*e-.4*t))*w(r,0,6)*(1-i),M=r<1.15&&e>-347&&e<203?It(t,e)*qt(e):0,F=!a&&r<12?Nt(r,e)*(.68+.32*W(e*.15)):0,B=a?(.051-.033*w(r,5,13))*w(r,.92,3.6)*(1-w(r,11,24))*L(1.93*r+.62*L(.67*e)+.47*L(.31*e+.37*r)):0,R=!a&&r>7?w(r,7,36)*(1-w(r,39,116))*w(e,-355,-282)*(1-w(e,155,230))*(5.7+1.05*L(.082*e+.077*r)+.52*W(.19*e-.12*r)+.25*W(.37*e+.17*r)):0,h=d+x+u+M+F+B+R;if(h>-88||e>-225||r>95)return h;let E=St(t+dt(e)[0],e)+.25+.073*L(e*.45)*W(t*.81),D=Q(0,1-lt(h-E)/2.7),G=Q(E,h)+.675*D*D;return G+(h-G)*Q(w(r,46,95),w(-e,415,445))}function vt(t,e){let[s,r]=dt(e);return Ut(t-s,e,r)}var Rt=t=>-552+88*L(.0047*t)+42*L(.009*t+.4);function St(t,e){return-95+.003*t+1.26*L(.013*t+.004*e)*W(.009*e)-1.35*J(-K((e-Rt(t))/42))}function qt(t){let e=.5+.5*L(.29*t+.7*L(.76*t));return w(t,-347,-321)*(1-w(t,190,203))*(.69+.25*W(t*.126))*(1-.42*e*e)}var rt=t=>dt(t)[0],ae=-392,se=210,_e=ut([[-51,43,0],[-22,28,0],[-10,17,0],[-2,8,0],[5,5.4,0],[10,7.4,0],[17,15,0],[32,23,0],[44,32,0],[61,42,0]]),ie=t=>w(t,-355,-292),ce=t=>w(t,-81,-31)*(1-w(t,9,56));function wt(t){let e=11.5+ie(t)*(33+4.8*L(t*.045)+2.3*W(t*.109)),s=9.4+2.7*W(t*.07)+6*w(t,-180,-40)*(1-w(t,34,105));return rt(t)-e+(e-s)*ce(t)}function kt(t){let e=14+ie(t)*(27+4*L(t*.037)+2.4*W(t*.083)),s=xt(e,_e(t)[0]),r=12+4*L(.042*t),a=r-(r-3.4)*w(t,-13,1);return rt(t)+s+(xt(s,a)-s)*w(t,-39,-21)*(1-w(t,-10,-2))}var Gt=t=>rt(t)-(1-.65*ce(t))*w(t,-350,-242)*(1-w(t,54,166))*(27.4+2.6*W(.039*t)+1.15*L(.067*t)+5.6*J(-K((t+240)/21)));function pe(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=ae&&e<=se&&t>=wt(e)-1e-7&&t<=kt(e)+1e-7}var ne=t=>Q(ae,xt(se,t));function we(t,e,s){let r=Q(1,Math.ceil(Math.hypot(e,s)/.13));e/=r,s/=r;for(let a=0;a<r;a++){let i=t.x+e,m=ne(t.z+s);if(i<wt(m)||i>kt(m)){let f=i<wt(m)?wt:kt,d=(f(t.z+.05)-f(t.z-.05))*10;m=ne(t.z+(s+d*(i-f(t.z)))/(1+d*d)),i=f(m)}t.x=i,t.z=m}}function le(t,e,s,r){let a=Math.ceil(Math.hypot(s,r)/.12);for(let i=1;i<=a;i++)if(!pe(t+s*i/a,e+r*i/a))return(i-1)/a;return 1}var xe={valid:pe,move:we,sight:le},nt=[[-386,"가시나무와 사구 기슭",171,9,39],[-251,"북쪽 오르막",178,11,43],[-11.4,"바람을 가르는 붉은 등",174,-6.3,42,-1.14],[0,"일출 전망점",114.4,2.8,23],[75,"휘어진 모래 칼등",195,0,43],[194,"남쪽 봉우리 · 정상",114.4,2.7,32],[-154,"차우하프 건천",354,-13,38],[152,"서쪽 그늘 사면",280,-15,39,-12],[38,"동쪽 모래 갈래",123,-9,40],[-390,"낙타가시나무",137,5.2,42,-32],[-298,"첫 굽이 · 모래 발자국",166,19,47],[-232,"서쪽 부채사면",177,12,45,Gt(-232)],[-81,"그늘 아래 바람골",344,-11,49,Gt(-81)],[43,"서쪽 붉은 너울",198,9,46,Gt(43)],[-126,"아침빛 모래결",117,-15,43,rt(-126)+31],[126,"해 뜨는 동쪽 어깨",114,2.5,38,rt(126)+26],[166,"두 길이 만나는 등",194,5,44],[209,"정상 너머 안부",217,-10,48]].map(([t,e,s,r,a,i=rt(t)])=>({x:i,z:t,title:e,az:s,pitch:r,fov:a,first:!0}));function Ot(t,e){let s=e.z-t.z,r=[];if(lt(s)<6&&le(t.x,t.z,e.x-t.x,s)===1)return[e];let i=e.via==="shade"||[11,12,13].some(f=>nt[f].x===e.x&&nt[f].z===e.z)?Gt:rt,m=Q(1,Math.ceil(lt(s)/2));for(let f=0;f<=m;f++){let d=t.z+s*(f/m),x=i(d),u=r.at(-1)||t;Math.hypot(u.x-x,u.z-d)>.065&&r.push({x,z:d})}return r.length&&Math.hypot(r.at(-1).x-e.x,r.at(-1).z-e.z)<.07&&r.pop(),[...r,e]}var{sin:j,cos:bt,abs:yt,min:mt,max:Ct,exp:de,floor:Lt,atan2:Ge,asin:Re,hypot:ue}=Math,ft=t=>t*t;function Dt(t,e,s,r,a=!1){let i=new st(s,r);return i.name=e,i.castShadow=a,i.receiveShadow=a,t.add(i),i}function Vt(t,e,s,r){let a=new Y;return a.setAttribute("position",new H(t,3)),a.setAttribute("color",new H(e,3)),a.setAttribute("uv",new H(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function fe(t,e,s,r,a,i,m,f,d){let x=Vt(a,i,m,f.concat(d)),u=new Y;for(let[M,F]of Object.entries(x.attributes))u.setAttribute(M,F);x.setIndex(f),u.setIndex(d);for(let M of[x,u]){let F=new Wt,B=new ct,R=M.attributes.position;for(let h of M.index.array)F.expandByPoint(B.fromBufferAttribute(R,h));M.boundingSphere=F.getBoundingSphere(new Zt)}Dt(t,e,x,r,!0),Dt(t,s,u,r).receiveShadow=!0}function me(t,e,s,r){if(r<=52||e>-60||e<-132)return 0;let a=e-St(t,s),i=17+5*j(.062*s+.032*t)+3*bt(.078*t-.041*s),m=1-w(-a/i,.44,1);return w(r,52,91)*m*i*.2*ft(Ct(0,1-a/i))}function Le({root:t,low:e},s){let r=[],a=[],i=[],m=[],f=[],d=new z(13211749),x=new z(14582349),u=new z(15769948);function M(h){let E=[h[0]];for(let[D,G,_]of h.slice(1)){let A=E.at(-1),c=e?_:G;for(let n=1;n<=c;n++)E.push(A+(D-A)*n/c)}return E}let F=M([0,[.23,3,2],[1.3,4,3],[7,10,7],[24,14,10],[52,19,15],[425,16,13]]),B=M([0,[.86,11,8],[1.25,2,2],[9,12,10],[18,11,10],[24,5,4],[52,14,11],[425,17,14]]),R=[...F.slice(1).reverse().map(h=>-h),...B];for(let h=-7;h<=6;h++){let E=h===-7?-445:h*64,D=h===6?531:(h+1)*64,G=E>=256,_=[e?315:445,e?114:164,e?64:81,e?17:21].map((n,o)=>{let p=h===-7?o===3?24:72:G?Math.ceil((D-E)/(o===3?10:3)):n;return M([E,[D,p,p]]).map(v=>[v,...dt(v)])});r.length=a.length=i.length=m.length=f.length=0;let A,c=0;for(let n of R){let o=yt(n),p=_[n>=-.1&&n<=.86?0:o<2.5?1:o<=52?2:3],v=r.length/3;for(let[l,g,C]of p){let T=g+n,b=Ut(n,l,C),S=me(T,b,l,o),y=b+S,N=1-w(-l,326,361);r.push(T,y,l);let k=.081*l+.07*n+.48*j(.119*l+.063*n),I=.29+.115*j(k)+.079*bt(.153*n-.029*l)+.075*bt(2.5*k+.3*j(.51*n))*w(o,3,19),U=o<1.1?mt(0,It(n,l))*qt(l):0,V=0;if(n<-1&&o<105){let O=l-.18*n+1.6*j(.21*l+.08*n);V=w(o,1,9)*(.5+.5*bt(.43*O+.83*j(.19*O)))*(1-w(o,36,105))}x.setHex(13988155).lerp(u,I+.19*de(-.65*o)+.32*V).lerp(d,Ct(1-N,mt(.87,.077*S))).multiplyScalar(1+U*4.5+.08*V),a.push(x.r,x.g,x.b),i.push(n,N*(1+U*11))}if(A){let l=0,g=0;for(;l<A.length-1||g<p.length-1;){let C=c+l,T=v+g,b=o<=53?m:f;g===p.length-1||l<A.length-1&&A[l+1][0]<=p[g+1][0]?(b.push(C,C+1,T),l++):(b.push(C,T+1,T),g++)}}A=p,c=v}if(fe(t,`Namib · ridge ${h}`,`Namib · flank ${h}`,s,r,a,i,m,f),D<=-64||E>=256)for(let n of t.children.slice(-2))n.userData.noHorizon=!0}}var he=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],ge=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function De({root:t,low:e},s){let r=new z,a=new z(15899221),i=new z(13476213);function m(f,d,x,u,M){let F=[],B=[],R=[],h=[],E=[],D=ut(u),G=u.at(-1)[0]-u[0][0],_=M===0;if(e){let A=M<6;d=Math.ceil(d*(A?.7:.61)),x=Math.ceil(x*(A?.68:.6))}for(let A of[-1,1]){let c=A===1==!!f;for(let n=0;n<=d;n++){let o=n/d,p=u[0][0]+(_?o*.17+o**3.85*.83:o)*G,[v,l]=D(p),g=f?A>0:A<0,C=(g?.604:.365)*(1+.062*j(p*.012+M)),T=Ct(2,l+(_?4+mt(135,p*.55):148))/C;for(let b=0;b<=x;b++){let S=(b/x)**1.48,y=S*T,N=F.length/3,k=j((_?.17:.012)*p+2.81*M+A*S*2.5),I=v+A*y*(1+(.035+.052*S)*k),U=j((_?.54:.043)*p+M+k+.83*S),V=S*(1-S)*C*T*(g?.064:.108)*U*(.72+.28*k),O=l-C*y*(1+(g?.028:.134)*(S-.5))+V+(g&&_&&y<12?Nt(y,p)*(1-w(p,26,44)):0),Z=f?p:I,at=f?I:p,$=_?0:S*(1-S)*mt(140,C*T)*ft(.5+.5*U)*(.28+.13*k),Tt=me(Z,O+$,at,y);F.push(Z,O+$+Tt,at),B.push(g?-y:y,_?2:.65);let Mt=w(y,.2,_?5:35)*(g?-.17+.09*U:.14+.08*k);if(r.setHex(14183737).lerp(a,.29+.12*k+.13*j(.018*p+M*2.52)+.19*S+Mt).lerp(i,mt(.88,.083*Tt)).multiplyScalar(1+.32*Mt+.009*$),R.push(r.r,r.g,r.b),b&&n){let tt=N-x-2,et=tt+1,X=N-1,Ht=_&&p<43&&ft(p)+ft(I)+ft(O)<2809?E:h;c?Ht.push(tt,et,X,et,N,X):Ht.push(tt,X,et,et,X,N)}}}}_?fe(t,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",s,F,R,B,E,h):Dt(t,`별사구 · ${M}`,Vt(F,R,B,h),s)}m(1,156,18,he,0),ge.forEach(([f,d,x,u],M)=>m(f,d,x,u,M+1))}function Ee({root:t,random:e,low:s},r){let a=[],i=[],m=[],f=[],d=new z,x=new z(10057825),u=s?42:74;for(let G=0;G<=u;G++)for(let _=0;_<=u;_++){let A=3070*(2*_/u-1),c=2790*(2*G/u-1),n=G*(u+1)+_,o=de(-ft((c-Rt(A))/115));a.push(A,St(A,c)-2.1*(1-w(yt(A),90,220))*(1-w(yt(c+385),65,180)),c),i.push(600,0),d.setHex(14001266).lerp(x,o*.68).multiplyScalar(.91+e()*.17),m.push(d.r,d.g,d.b),_&&G&&f.push(n-u-2,n-1,n,n-u-2,n,n-u-1)}Dt(t,"차우하프 · 옅은 충적 평원",Vt(a,m,i,f),r);function M(G,_){let A=(1+G/3070)*u*.5,c=(1+_/2790)*u*.5,n=A-Lt(A),o=c-Lt(c),p=Lt(A)+(u+1)*Lt(c),v=l=>a[(p+l)*3+1];return v(0)*(1-Ct(n,o))+v(u+2)*mt(n,o)+v(n>o?1:u+1)*yt(n-o)}let F=s?91:196,B=s?3:4,R=new it,h=new At(new jt(1),R,F*B),E=new Ft,D=(G,_,A,c,n,o,p)=>{E.makeScale(n,o,n*.84).setPosition(_,A,c),h.setMatrixAt(G,E),h.setColorAt(G,d.setHex(p))};for(let G=0;G<F;G++){let _=(e()-.5)*2690,A=G%3===0?-330+930*e():Rt(_)+(e()-.5)*198,c=1.9+e()**2*5.4,n=M(_,A),o=e()>.3?6312245:4601131;if(yt(_)<85&&A>-480&&A<-215){for(let p=0;p<B;p++)D(G*B+p,_,-180,A,0,0,4469031);continue}D(G*B,_,n+c*.32,A,.114*c,c*.53,4469031);for(let p=0;p<B-1;p++){let v=p*(s?3.07:2.09)+G*.7;D(G*B+p+1,_+c*.31*bt(v),n+c*(.62+.27*e()),A+c*.31*j(v),(.36+.32*e())*c,c*.28,o)}}h.name="건천의 가시나무",t.add(h)}function ke(){let t=[];for(let[e,s]of[[Pt,[-370,-339,-315,-295,-257,-213,-181,-147,-113,-71,-34,-13,0,24,40,56,75,106,132,160,180,194,217,242,317,389,470]],[ut(ge[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let r;for(let a of s){let[i,m]=e(a),f=new ct(i,m,a);r&&t.push(r,f),r=f}}return t}function Pe(){let t,e="사구 산책";function s(r,a){r.clear(),t?.remove(),t=document.createElement("dialog"),t.id="dune45Trail",t.setAttribute("aria-label","듄 45 · 붉은 모래 능선"),t.style.cssText="background:#2c1d1c;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">듄 45 · 붉은 모래 능선</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">기슭에서 칼등과 그늘길이 갈라져요. 정상에서 동쪽을 바라보면 첫해가 보여요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';function i(m,f){let d=document.createElement("button"),x=f?{...nt[m],via:f}:nt[m];if(d.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",x){f?(d.dataset.loop=f,d.textContent=m===5?"그늘 사면으로 정상까지":"그늘 사면으로 기슭까지"):(d.dataset.stop=m,d.textContent=x.title);let u=document.createElement("span");u.style.color="#ffd396";let M=Ot(a,x).reduce((F,B,R,h)=>F+ue(B.x-(h[R-1]||a).x,B.z-(h[R-1]||a).z),0);u.textContent=M<.15?"현재 위치":`${Math.round(M)} m`,d.append(u)}else d.textContent="닫기";d.onclick=()=>{t.close(),x&&r.walk(x)},t.append(d)}i(0),i(5),i(a.z>166?0:5,"shade");for(let[m,f]of[["모래 칼등",[10,1,6,2,3,4,16,17]],["서쪽 그늘",[11,12,13,7]],["동쪽 바람결",[14,8,15]],["기슭",[9]]]){let d=document.createElement("h3");d.style.cssText="font-size:13px;color:#ffcb8b;margin:15px 0 5px",d.textContent=m,t.append(d);for(let x of f)i(x)}i(-1),document.body.append(t),t.showModal()}return{label:e,route:Ot,open:s,outlook:r=>nt.find((a,i)=>i!==3&&ue(r.x-a.x,r.z-a.z)<1.3),dispose(){t?.remove()}}}function ve(t){let e=new $t(0),s=Yt(t.light,e,ke(),t.low);Le(t,s),De(t,s),Ee(t,s),re(t,(u,M)=>Ct(St(u,M)-.08,vt(u,M)));let r=Pe(),a=ee(t,vt),i=te(t,e,dt,vt,ut(he)),m=t.scene.children.find(u=>u.isDirectionalLight&&u.castShadow),f=m?.target.position.clone(),d=new ct;function x(u,M,F){m&&(d.set(u,M,F).sub(m.target.position),d.lengthSq()!==0&&(m.target.position.add(d),m.position.add(d),t.renderer.shadowMap.needsUpdate=!0))}return{height:vt,offset:4.4,photo:nt[2],nav:xe,trail:r,tick(u){let{quality:M,sun:F=t.light.sun}=u;a(u);let{x:B,y:R,z:h}=t.camera.position;x(Math.round(B/10)*10,Math.round(R/10)*10,Math.round(h/10)*10),F.y<=0||F.y>.16?e.value=F.y>0?1:0:e.value=w(Re(F.y)-(t.site?.horizon?.(Ge(F.z,F.x))??0),-.00465,.00465),i(M,t.camera)},dispose(){f&&x(f.x,f.y,f.z),r.dispose()}}}worldResult=ve(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
