/*dune45*/export function build(worldContext){let worldResult;
var te=X("Box3");var at=X("BufferGeometry");var et=X("Color");var kt=X("DoubleSide");var Z=X("Float32BufferAttribute");var ee=X("FrontSide");var oe=X("InstancedBufferAttribute");var re=X("InstancedMesh");var ne=X("Matrix4");var xt=X("Mesh"),ae=X("MeshBasicMaterial");var Pt=X("MeshLambertMaterial");var se=X("PlaneGeometry");var ie=X("Points");var Wt=X("ShaderMaterial");var ce=X("Sphere");var pe=X("Uniform");var pt=X("Vector3");function X(t){return worldContext.T[t]}var Fe=`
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
`,_e=`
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
`,Ge=`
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
   // Refracted crests at the divide: old transverse combs turn and
   // peter out as the sand is swept into the lee. Local displacement
   // stays bounded over the entire dune, independent of the tile origin.
   float turn=(pocket-.5)*.74+(swath45-.5)*.9;
   float bend=.54*x-.76*z+2.7*pocket+1.3*turn;
   float shelter=smoothstep(.06,.88,abs(divide45));
   float warp=x+(.29+.21*fan45)*sin(bend)+.21*(scour-.5)+.82*(pocket-.5);
   warp+=.23*sin(.34*z-.29*x+2.*turn)*shelter;
   float comb=smoothstep(.22,.68,pocket+.38*(scour-.5));
   float train=1.-smoothstep(.32,.67,abs(scour-.47)+.54*pocket);
   vec2 rolls=wave45(4.1*warp+.71*z,2.32*x-1.89*z,smoothstep(.24,.68,pocket),1.14*span45);
   vec2 ripple=vec2(0.);
   if(span45<.08) {
    float phase=21.*warp+1.56*sin(2.24*z+.61*x+turn)+.57*sin(3.8*x-1.12*z);
    ripple=wave45(phase,6.14*x+4.6*z+3.2*pocket+3.*turn,smoothstep(.19,.78,scour),5.12*span45);
    ripple*=mix(.24,1.,shelter)*smoothstep(.04,.35,scour+.17*turn);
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
   // Keep the channels on the mesh while alternating fresh slumps
   // and subdued, partly buried toes rather than equal-width stripes.
   fan*=mix(.21,1.,smoothstep(.21,.64,mottling45(vec2(s*.17,fall*.11)+swath45)));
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
`,Re=`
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
`;function le(t,e,c,r){let s=new Pt({vertexColors:!0,dithering:!0});return s.name="적철빛 석영 모래",s.defines={SCREEN_COUNT:c.length},r&&(s.defines.DUNE_LOW=1),s.onBeforeCompile=a=>{a.uniforms.dSun={value:t.sun},a.uniforms.dBeam=t.solarRGB,a.uniforms.dScreens={value:c},a.uniforms.dBeamVisible=e,a.vertexShader=Fe+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),a.fragmentShader=_e+a.fragmentShader.replace("#include <normal_fragment_maps>",Ge).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Re)},s.customProgramCacheKey=()=>`dune45-quartz-v5-${c.length}-${r?1:0}`,s}var Le=`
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
`,De=`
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
`,ue=`
 attribute vec4 stream;
 varying vec2 vThread;
 void main(){
  float u=uv.x, s=uv.y, high=stream.y;
  float supply=smoothstep(.19,.36,stream.z);
  float travel=u*(1.25+.67*high)*mix(1.17,.87,supply);
  float t=time45-travel;
  float pulse=gust(position.xz,t);
  float curl=sin(.74*s-2.13*t+.47*sin(.33*s-t));
  float reach=(2.75+2.1*high)*(.54+.38*supply+.22*pulse+.07*curl);
  vec2 drift=mix(vec2(-.96,.29),vec2(-.53,.85),stream.x);
  vec3 p=position;
  p.xz+=u*reach*drift+vec2(drift.y,-drift.x)*(.18*u*curl);
  // The thin low sheet spills down the lee. Only the strongest updrafts
  // carry the loose upper filaments clear of the silhouette.
  float lift=(.16+.44*high)*(.26+.46*supply+.84*pulse)+.095*curl;
  float sink=mix(stream.w,.15,high);
  p.y+=.017+4.*u*(1.-u)*lift-u*u*reach*sink;
  float gustMask=smoothstep(.12+.24*high,.97,pulse);
  float opacity=mix(.115,.078,high)*mix(.12,1.16,supply)*gustMask*smoothstep(0.,.09,u)*(1.-smoothstep(.32,1.,u));
  scatter(p,opacity*(1.-smoothstep(145.,385.,distance(p,cameraPosition))));
  vThread=vec2(-t*2.8,s*1.83+.35*curl);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }
`,Ee=`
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
`;function xe(t,e,c,r,s){let{root:a,light:f,random:m,low:x}=t,M={time45:f.clock,ray45:{value:f.sun},beam45:f.solarRGB,visible45:e};function d(v,E,U,i){let n=U===ue,o=new Wt({uniforms:M,transparent:!0,depthWrite:!1,side:n?kt:ee,vertexShader:Le+U,fragmentShader:`
    varying vec4 vSand;
    ${i}
    void main(){
     gl_FragColor=vec4(vSand.rgb,vSand.a*coverage());
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});o.forceSinglePass=!0,E.computeBoundingSphere(),E.boundingSphere.radius+=7;let u=n?new xt(E,o):new ie(E,o);return u.name=v,u.userData.noHorizon=!0,a.add(u),u}let p=x?3200:7600,y=[],I=[],S=[];for(let v=0;v<p;v++){let E=v%5===0,U=E?8+m()*59:v%2?-332+m()*542:-32+m()*80,[i,n]=E?s(U):c(U),o=E?U:i,u=E?i:U,g=.16+.31*m(),h=g*(1.1+m()*2.35),C=-h*(E?.53:.96),L=h*((E?.85:.29)+.28*(m()-.5)),T;if(E){let[b,G]=s(o+C);T=G-.604*Math.abs(u+L-b)}else T=r(o+C,u+L);y.push(o,n+.016,u),I.push(C,T-n,L),S.push(g,m())}let l=new at;l.setAttribute("position",new Z(y,3)),l.setAttribute("flight",new Z(I,3)),l.setAttribute("cycle",new Z(S,2));let _=d("칼등을 넘는 모래",l,De,`
  float coverage(){
   vec2 d=gl_PointCoord*2.-1.;
   float disk=max(0.,1.-dot(d,d));
   return disk*disk;
  }`),B=new at,D=[],z=[],H=[],P=[],w=x?7:11;function R(v,E){let U=v?8:-332,i=v?67:210,n=Math.ceil((i-U)/(x?.82:.46));for(let o=0;o<=n;o++){let u=U+(i-U)*o/n,[g,h]=v?s(u):c(u),C=b=>{if(!v)return r(g-.96*b,u+.29*b);let[G,A]=s(u-.53*b),V=g+.85*b-G;return A-Math.abs(V)*(V>0?.604:.365)},L=(h-C(-6))/6,T=Math.max(.08,(h-C(3))/3);for(let b=0;b<=w;b++){let G=D.length/3,A=G-w-1;D.push(v?u:g,h,v?g:u),z.push(b/w,u),H.push(v?1:0,E,L,T),o&&b&&P.push(A-1,A,G-1,G-1,A,G)}}}R(!1,0),R(!0,0);let O=P.length;R(!1,1),R(!0,1),B.setAttribute("position",new Z(D,3)),B.setAttribute("uv",new Z(z,2)),B.setAttribute("stream",new Z(H,4)),B.setIndex(P),d("바람에 풀리는 모래결",B,ue,Ee),l.computeBoundingBox();let j=!1;return(v,E)=>{(j?v>.84:v<.74)&&(j=!j),l.setDrawRange(0,j?Math.floor(p*.55):p),B.setDrawRange(0,j?O:P.length);let U=(E??t.camera)?.position;_.visible=!U||l.boundingBox.distanceToPoint(U)<52}}function de({root:t,low:e,light:c},r){let s=e?24:44,a=new se(.24,.39,3,5),f=new oe(new Float32Array(s).fill(-100),1);a.setAttribute("made",f);let m=new Wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3,uniforms:{now:c.clock,sun:{value:c.sun}},vertexShader:`attribute float made; uniform float now; varying vec2 q; varying float age;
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
   }`}),x=new re(a,m,s),M=new ne;x.count=0,x.name="바람에 무뎌지는 발자국",x.frustumCulled=!1,x.userData.noHorizon=!0,t.add(x);let d,p,y=0,I=-100;return({p:S,t:l,playing:_,airborne:B})=>{if(!S)return;x.visible=!_&&l-I<11;let{x:D,z}=S,H=D-d,P=z-p,w=Math.hypot(H,P);if(w<.54&&!B&&!_||(d=D,p=z,_||B||!(w<1.65)||w<.54))return;let R=H/w,O=P/w,j=y%2?.091:-.091,v=D-.21*R-O*j,E=z-.21*O+R*j,U=r(v,E),i=(n,o)=>(r(v+n,E+o)-r(v-n,E-o))/.16;M.set(-O,R,0,v,i(-.08*O,.08*R),i(.08*R,.08*O),1,U+.009,R,O,0,E,0,0,0,1),x.setMatrixAt(y,M),x.instanceMatrix.needsUpdate=!0,f.setX(y,l),f.needsUpdate=!0,I=l,x.count=Math.min(s,x.count+1),y=(y+1)%s}}var{sin:St,cos:Ct,PI:fe}=Math,dt=2*fe,ft=(t,e,c)=>new pt(t,e,c),k=(t,e,c,r)=>ft(t.x+c*Ct(e),t.y+r,t.z+c*St(e));function me(t,e,{grove:c,seat:r}){let{root:s,low:a}=t,f,m=[],x=[],M=[],d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,p=(i,n)=>i+(n-i)*d(),y=(i,n,o=0)=>ft(i,e(i,n)+o,n),I=new et,S=new Pt({vertexColors:!0,side:kt});function l(i,n,o=1){return m.push(i.x,i.y,i.z),I.setHex(n).multiplyScalar(o),x.push(I.r,I.g,I.b),m.length/3-1}function _(i,n=!0){let o=new at;o.setAttribute("position",new Z(m,3)),o.setAttribute("color",new Z(x,3)),o.setIndex(M),o.computeVertexNormals();let u=new xt(o,S);u.name=i,u.castShadow=u.receiveShadow=u.userData.noHorizon=n,s.add(u),m=[],x=[],M=[]}function B(i,n,o=5585196,u=n[0]>.15?a?6:9:n[0]>.055?5:3){let g=ft(1,0,0);for(let h=0;h<i.length;h++){let C=i[Math.min(h+1,i.length-1)].clone().sub(i[Math.max(0,h-1)]).normalize();Math.abs(g.dot(C))>.98&&(g=ft(0,0,1)),g.addScaledVector(C,-g.dot(C)).normalize();let L=C.clone().cross(g),T=m.length/3;for(let b=0;b<u;b++){let G=dt*b/u,A=n[h]*(b%2?.91:1.06),V=i[h].clone().addScaledVector(g,A*Ct(G)).addScaledVector(L,A*St(G)),q=l(V,o,(b%2?.65:1.17)*(.78+.22*h)),K=T+(b+1)%u;h&&M.push(q-u,K-u,q,q,K-u,K)}}}function D(i,n,o,u=a?6:9,g=a?0:6){let h=p(0,dt),C=l(k(i,h,n*.2,n*.37),o,1.46),L=l(i,4538148,.74);for(let T=0;T<u;T++){let b=h+dt*T/u,G=k(i,b,n*p(.54,1.15),n*p(.04,.29)),A=l(G,o,p(.65,1.25)),V=C+2+(T+1)%u;M.push(C,V,A,L,A,V)}for(let T=0;T<g;T++){let b=h+2.4*T,G=k(i,b,n*.37,n*.17),A=l(G,o,.78);l(k(G,b-.33,n*.57,n*.25),o,1.3),l(k(G,b,n*p(.66,1.07),n*p(.12,.48)),10064199),M.push(A,A+1,A+2)}}function z(i,n,o,u){f=u<0?4501:4519;let g=y(i,n),h=(T,b,G)=>ft(i+u*o*T,g.y+b*o,n+o*G),C=[h(0,-.24,0),h(.04,.36,0),h(.33,1.22,.09),h(.2,1.93,.14),h(.59,2.68,-.1)];B(C,[.54,.35,.27,.23,.16].map(T=>T*o),4796710);for(let T=0;T<6;T++){let b=T*2.4,G=k(g,b,.56*o,0),A=k(g,b+.24,p(1,1.9)*o,0);B([C[1],y(G.x,G.z,.06),y(A.x,A.z,-.06)],[.18*o,.11*o,.018],5321508)}let L=[[2,3.82,3.16,.98],[3,-2.35,3.75,-.8],[3,.55,3.48,2.95],[4,2.94,4.42,-1.67],[4,-.7,4.96,.32],[4,.7,4.13,-2.8],[4,1.82,5.23,.67]];B([C[2],h(-.64,1.9,.37),h(-1.4,2.04,.5),h(-1.7,2.49,.51)],[.11*o,.082*o,.048*o,.009],9007194);for(let[T,b,G,A]of L){let V=C[T],q=h(b,G+(u>0?p(-.53,.24):0),A),K=V.clone().lerp(q,.46).add(ft(p(-.25,.25),.34*o,p(-.35,.35))),W=K.clone().lerp(q,.6).add(ft(.16*o,-.21*o,.12*o));B([V,K,W,q],[.15,.108,.066,.034].map(Q=>Q*o));let ct=Math.atan2(q.z-V.z,q.x-V.x);for(let Q=0;Q<5;Q++){let Y=Q<2?K:Q===2?W:q,$=ct+(Q%2?1:-1)*p(.51,1.64),rt=k(Y,$,o*p(.55,1.11),o*p(.43,1.04)),nt=k(Y,$+.35,o*.38,o*.28);B([Y,nt,rt],[.054*o,.031*o,.013*o]);let _t=d()<.45?7629874:5657898;for(let yt=0;yt<3;yt++){let bt=$+(yt-1)*1.85,ut=k(rt,bt,o*p(.34,.78),o*p(.14,.49));B([rt,ut],[.022*o,.006*o],6639674),d()>.14&&D(ut,o*p(.43,.88),_t),a||B([rt.clone().lerp(ut,.58),k(ut,bt+.83,.23*o,.19*o)],[.012*o,.003])}}}}function H(i,n){for(let o=0;o<(a?10:21);o++){let u=o*2.4+d(),g=p(.09,.46)*n,h=(.58*n-g*.76)*p(.64,1.21),C=k(i,u,g*.26,-.035),L=k(i,u,g*.54,h*.72),T=k(i,u,g,h);T.x+=.13*n;let b=n*p(.012,.028),G=u+fe/2,A=l(k(C,G,-b,0),6898728);l(k(C,G,b,0),8739883),l(k(L,G,-b*.64,0),13211470),l(k(L,G,b*.64,0),14593891),l(T,15980182),M.push(A,A+1,A+2,A+2,A+1,A+3,A+2,A+3,A+4),o%6===0&&(l(k(T,G,b,.07*n),15715459),l(k(T,0,.053*n,.15*n),16769954),M.push(A+4,A+5,A+6))}}function P(i,n,o){let u=o?6:10,g=p(0,dt),h=p(.36,.82),C=o?d()<.45?6309433:9790533:d()<.5?12153925:13998688,L=l(k(i,g,.14*n,o?.57*n:.023),C,o?1.24:.84);for(let T=0;T<u;T++){let b=dt*T/u,G=n*p(.61,1.24),A=G*Ct(b),V=G*St(b)*h,q=i.x+A*Ct(g)-V*St(g),K=i.z+A*St(g)+V*Ct(g),W=l(y(q,K,o?-.12*n:.007),C,p(.72,1.08));M.push(L,L+1+(T+1)%u,W)}}function w(i,n,o){let u=[i];for(let h=1;h<=4;h++){let C=k(u[h-1],n+p(-.46,.46),o*.53,0);u.push(y(C.x,C.z,h===4?0:.046*o))}B(u,[.096,.079,.047,.032,.008].map(h=>h*o),7688507);let g=k(u[2],n+1.18,.71*o,0);B([u[2],k(u[2],n+1,.3*o,.11*o),y(g.x,g.z,.02)],[.044*o,.023*o,.006],9597523)}for(let{base:i,h:n,leaf:o,crowns:u,i:g,size:h}of c){f=4109+g*31531;let C=h>(a?.03:.024),L=C||h>(a?.018:.013),T=g*.7,b=k(i,T,0,-.06*n),G=k(i,T,.075*n,.21*n),A=k(i,T+2.1,.064*n,.39*n),V=k(i,T+.65,.105*n,.57*n),q=(W,ct)=>B(W,ct.map(Q=>Q*n),4796710,3);L?q([b,G,A,V],[.086,.055,.043,.027]):q([b,A],[.091,.052]);let K=C?5:L?a?3:4:2;for(let W=0;W<K;W++){let[ct,Q]=u[W%u.length],Y=T+W*2.4+p(-.25,.25),$=!L||W<2?A:V,rt=W===4?.17:.29+.43*Q,nt=k(i,Y,n*rt,n*(ct+.035*W));if(!L){q([$,nt],[.048,.019]),D(nt,n*(.23+.3*Q),o,4,0);continue}let _t=k($,Y+.43,.17*n,(nt.y-$.y)*.64),yt=k(_t,Y-.7,.16*n,.014*n);if(C?q([$,_t,yt,nt],[.036,.027,.018,.01]):q([$,_t,nt],[.038,.025,.012]),D(nt,n*(.15+.24*Q),o,C?8:5,C?4:0),C)for(let bt of[-1,1]){let ut=bt<0?yt:nt,Ae=Y+bt*p(.88,1.96),Jt=k(ut,Ae,p(.16,.3)*n,p(.061,.16)*n);q([ut,Jt],[.017,.005]),!(W===1&&bt<0)&&D(Jt,n*p(.122,.208),W%2?o:7563058,6,3)}}}_("건천의 가시나무",!1);let R=[],O=[],j=[];function v(i,n,o,u,g){let h=R.length/3;R.push(i.x,i.y+.012,i.z),O.push(.055,.022,.014,u);for(let C=0;C<g;C++){let L=dt*C/g,T=i.x+n*Ct(L),b=i.z+.75*n*St(L);R.push(T,o(T,b)+.012,b),O.push(.055,.022,.014,0),j.push(h,h+1+(C+1)%g,h+1+C)}}for(let{base:i,h:n,size:o}of c)v(i,1.04*n,r,.45,a?5:7),o>.012&&v(i,.32*n,r,.57,a?5:7);for(let i of[-1,1]){let n=i<0?-47:-6,o=i<0?-375:-373;z(n,o,i<0?1.07:.86,i),v(y(n,o),2.35,e,.36,14),v(y(n,o),.86,e,.58,10),w(y(n+i*1.2,o+2),1.35,1.25),w(y(n,o-2.1),-1.85,.86);for(let u=0;u<(a?17:29);u++){f=93017+u*31531+i*6121;let g=y(-28+i*p(20.4,37),p(-399,-354));P(g,p(.42,1.42),!1);for(let h=0;h<(a?5:10);h++){let C=k(g,p(0,dt),p(.18,1.84),0),L=y(C.x,C.z);h<2&&u%4!==0?H(L,p(.52,1.21)):P(L,.047+d()**3*.32,!0)}}_(i<0?"낙타가시나무 · 서쪽 둔덕":"낙타가시나무 · 동쪽 둔덕")}for(let i=0;i<(a?12:24);i++){f=47124+i*9109;let n=y(p(-64,8),p(-413,-399),-.12),o=p(.39,1.24);for(let u=0;u<(a?5:8);u++){let g=k(n,2.4*u,o*p(.21,.93),o*p(.36,.91));B([n,g],[.053*o,.012*o]),D(g,o*p(.39,.71),u%2?7827520:6443821)}}_("북쪽 마른 관목");let E=new at;E.setAttribute("position",new Z(R,3)),E.setAttribute("color",new Z(O,4)),E.setIndex(j);let U=new xt(E,new ae({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));U.name="가시나무 · 뿌리 그늘",U.userData.noHorizon=!0,s.add(U)}var{sin:N,cos:tt,abs:Tt,max:st,min:Mt,exp:lt,sqrt:ke,floor:Qe,atan2:Ze,asin:$e}=Math;function F(t,e,c){let r=st(0,Mt(1,(t-e)/(c-e)));return r*r*(3-2*r)}var ot=t=>t*t;function Bt(t,e){let c=t.length-1;return r=>{let s=0;for(;s<c-1&&r>t[s+1][0];)s++;let a=t[s],f=t[s+1],m=t[st(0,s-1)],x=t[Mt(c,s+2)],M=f[0]-a[0],d=Mt(1,st(0,(r-a[0])/M)),p=d*(1-d),y=(S,l,_,B)=>S===2&&_[0]===e?0:(B[S]-l[S])/(B[0]-l[0]),I=S=>a[S]+(f[S]-a[S])*d*d*(3-2*d)+M*p*((1-d)*y(S,m,a,f)-d*y(S,a,f,x));return[I(1),I(2)]}}var Pe=[[-445,-28,-108],[-365,-28,-98],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-147,16.2,-14.2],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[132,-8.8,11.8],[160,-6,15.5],[194,-17,18.64],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]],jt=Bt(Pe,194);function wt(t){let[e,c]=jt(t),r=1-F(Tt(t),20,64);return[e+r*(.061*N(t*.67)+.018*N(t*2.86)),c+r*(.028*N(t*.58)+.009*N(t*2.57))]}function Kt(t,e){let c=Math.round(e/.538),r=c&1?1:-1,s=e-.538*c-.043*tt(4.56*c),a=t-.36-.14*N(e*.57)-.105*r-.06*N(2.17*c)-s*.16*r,f=ot(a/.112)+ot(s/.196);return f>3?0:(.011*lt(-ot((f-1.12)*2))-.041*lt(-1.6*f)-.013*lt(-ot(a/.079)-ot((s+.1)/.081)))*(.76+.23*N(c*13.91))}function Xt(t,e){let c=e+.15*t+.47*N(.71*e-.09*t)+.28*N(.28*e),r=6+2.1*N(.54*e)+1.35*tt(.89*e),s=t/r,a=.16+.32*s,f=Tt(N(.94*c+.19*N(2*c)))/a;return F(t,.22,1.45)*(1-F(s,.89,1.27))*(.021*lt(-ot((f-1.05)*2.4))+(.078*F(s,.41,.84)-.042)*lt(-ot(f)))}function Qt(t,e,c){let r=Tt(t),s=t>=0,a=F(r,1,74),f=s?.315+.077*a+.02*N(e*.037):.575-.018*N(e*.057),m=ke(ot(t)+.0049)-.07,x=c-f*(m-.61*(1-lt(-1.32*m))),M=F(r,12,175)*(2.25*N(.034*e+.009*t)+1.25*N(.054*e-.042*t)),d=(.085*N(e*.35+.08*t)+.027*N(.79*e-.4*t))*F(r,0,6)*(1-a),p=r<1.15&&e>-347&&e<203?Kt(t,e)*Zt(e):0,y=!s&&r<12?Xt(r,e)*(.68+.32*tt(e*.15)):0,I=s?(.051-.033*F(r,5,13))*F(r,.92,3.6)*(1-F(r,11,24))*N(1.93*r+.62*N(.67*e)+.47*N(.31*e+.37*r)):0,S=!s&&r>7?F(r,7,36)*(1-F(r,39,116))*F(e,-355,-282)*(1-F(e,155,230))*(5.7+1.05*N(.082*e+.077*r)+.52*tt(.19*e-.12*r)+.25*tt(.37*e+.17*r)):0,l=x+M+d+p+y+I+S;if(l>-88||e>-225||r>95)return l;let _=Rt(t+wt(e)[0],e)+.25+.073*N(e*.45)*tt(t*.81),B=st(0,1-Tt(l-_)/2.7),D=st(_,l)+.675*B*B;return D+(l-D)*st(F(r,46,95),F(-e,415,445))}function At(t,e){let[c,r]=wt(e);return Qt(t-c,e,r)}var Ut=t=>-552+88*N(.0047*t)+42*N(.009*t+.4);function Rt(t,e){return-95+.003*t+1.26*N(.013*t+.004*e)*tt(.009*e)-1.35*lt(-ot((e-Ut(t))/42))}function Zt(t){let e=.5+.5*N(.29*t+.7*N(.76*t));return F(t,-347,-321)*(1-F(t,190,203))*(.69+.25*tt(t*.126))*(1-.42*e*e)}var mt=t=>wt(t)[0],Ot=-392,qt=210,Ie=Bt([[-51,43,0],[-22,28,0],[-10,17,0],[-2,8,0],[5,5.4,0],[10,7.4,0],[17,15,0],[32,23,0],[44,32,0],[61,42,0]]),ge=t=>F(t,-355,-292),ve=t=>F(t,-81,-31)*(1-F(t,9,56));function ht(t){let e=11.5+ge(t)*(33+4.8*N(t*.045)+2.3*tt(t*.109)),c=9.4+2.7*tt(t*.07)+6*F(t,-180,-40)*(1-F(t,34,105));return mt(t)-e+(e-c)*ve(t)}function Gt(t){let e=14+ge(t)*(27+4*N(t*.037)+2.4*tt(t*.083)),c=Mt(e,Ie(t)[0]),r=12+4*N(.042*t),s=r-(r-3.4)*F(t,-13,1);return mt(t)+c+(Mt(c,s)-c)*F(t,-39,-21)*(1-F(t,-10,-2))}var Nt=t=>mt(t)-(1-.65*ve(t))*F(t,-350,-242)*(1-F(t,54,166))*(27.4+2.6*tt(.039*t)+1.15*N(.067*t)+5.6*lt(-ot((t+240)/21)));function ye(t,e){return Number.isFinite(t)&&Number.isFinite(e)&&e>=Ot&&e<=qt&&t>=ht(e)-1e-7&&t<=Gt(e)+1e-7}var he=t=>st(Ot,Mt(qt,t));function Ne(t,e,c){let r=st(1,Math.ceil(Math.hypot(e,c)/.13));e/=r,c/=r;for(let s=0;s<r;s++){let a=t.x+e,f=he(t.z+c);if(a<ht(f)||a>Gt(f)){let m=a<ht(f)?ht:Gt,x=(m(t.z+.05)-m(t.z-.05))*10;f=he(t.z+(c+x*(a-m(t.z)))/(1+x*x)),a=m(f)}t.x=a,t.z=f}}function be(t,e,c,r){let s=Math.ceil(Math.hypot(c,r)/.12);for(let a=1;a<=s;a++)if(!ye(t+c*a/s,e+r*a/s))return(a-1)/s;return 1}var Se={valid:ye,move:Ne,sight:be},gt=[[-386,"가시나무와 사구 기슭",171,9,39],[-251,"북쪽 오르막",178,11,43],[-11.4,"바람을 가르는 붉은 등",174,-6.3,42,-1.14],[0,"일출 전망점",114.4,2.8,23],[75,"휘어진 모래 칼등",195,0,43],[194,"남쪽 봉우리 · 정상",114.4,2.7,32],[-154,"차우하프 건천",354,-13,38],[152,"서쪽 그늘 사면",280,-15,39,-12],[38,"동쪽 모래 갈래",123,-9,40],[-390,"낙타가시나무",137,5.2,42,-32],[-298,"첫 굽이 · 모래 발자국",166,19,47],[-232,"서쪽 부채사면",177,12,45,Nt(-232)],[-81,"그늘 아래 바람골",344,-11,49,Nt(-81)],[43,"서쪽 붉은 너울",198,9,46,Nt(43)],[-126,"아침빛 모래결",117,-15,43,mt(-126)+31],[126,"해 뜨는 동쪽 어깨",114,2.5,38,mt(126)+26],[166,"두 길이 만나는 등",194,5,44],[209,"정상 너머 안부",217,-10,48]].map(([t,e,c,r,s,a=mt(t)])=>({x:a,z:t,title:e,az:c,pitch:r,fov:s,first:!0}));function $t(t,e){let c=e.z-t.z,r=[];if(Tt(c)<6&&be(t.x,t.z,e.x-t.x,c)===1)return[e];let a=e.via==="shade"||[11,12,13].some(m=>gt[m].x===e.x&&gt[m].z===e.z)?Nt:mt,f=st(1,Math.ceil(Tt(c)/2));for(let m=0;m<=f;m++){let x=t.z+c*(m/f),M=a(x),d=r.at(-1)||t;Math.hypot(d.x-M,d.z-x)>.065&&r.push({x:M,z:x})}return r.length&&Math.hypot(r.at(-1).x-e.x,r.at(-1).z-e.z)<.07&&r.pop(),[...r,e]}var{sin:J,cos:Lt,abs:Dt,min:vt,max:Et,exp:zt,floor:Vt,atan2:Ue,asin:Oe,hypot:Ce}=Math,it=t=>t*t;function Ht(t,e,c,r,s=!1){let a=new xt(c,r);return a.name=e,a.castShadow=s,a.receiveShadow=s,t.add(a),a}function Yt(t,e,c,r){let s=new at;return s.setAttribute("position",new Z(t,3)),s.setAttribute("color",new Z(e,3)),s.setAttribute("uv",new Z(c,2)),s.setIndex(r),s.computeVertexNormals(),s}function Te(t,e,c,r,s,a,f,m,x){let M=Yt(s,a,f,m.concat(x)),d=new at;for(let[p,y]of Object.entries(M.attributes))d.setAttribute(p,y);M.setIndex(m),d.setIndex(x);for(let p of[M,d]){let y=new te,I=new pt,S=p.attributes.position;for(let l of p.index.array)y.expandByPoint(I.fromBufferAttribute(S,l));p.boundingSphere=y.getBoundingSphere(new ce)}Ht(t,e,M,r,!0),Ht(t,c,d,r).receiveShadow=!0}function Me(t,e,c,r){if(r<=52||e>-60||e<-132)return 0;let s=e-Rt(t,c),a=17+5*J(.062*c+.032*t)+3*Lt(.078*t-.041*c),f=1-F(-s/a,.44,1);return F(r,52,91)*f*a*.2*it(Et(0,1-s/a))}function qe({root:t,low:e},c){let r=[],s=[],a=[],f=[],m=[],x=new et(13211749),M=new et(14582349),d=new et(15769948);function p(l){let _=[l[0]];for(let[B,D,z]of l.slice(1)){let H=_.at(-1),P=e?z:D;for(let w=1;w<=P;w++)_.push(H+(B-H)*w/P)}return _}let y=p([0,[.23,3,2],[1.3,4,3],[7,10,7],[24,14,10],[52,19,15],[425,16,13]]),I=p([0,[.86,11,8],[1.25,2,2],[9,12,10],[18,11,10],[24,5,4],[52,14,11],[425,17,14]]),S=[...y.slice(1).reverse().map(l=>-l),...I];for(let l=-7;l<=6;l++){let _=l===-7?-445:l*64,B=l===6?531:(l+1)*64,D=_>=256,z=[e?315:445,e?114:164,e?64:81,e?17:21].map((w,R)=>{let O=l===-7?R===3?24:72:D?Math.ceil((B-_)/(R===3?10:3)):w;return p([_,[B,O,O]]).map(j=>[j,...wt(j)])});r.length=s.length=a.length=f.length=m.length=0;let H,P=0;for(let w of S){let R=Dt(w),O=z[w>=-.1&&w<=.86?0:R<2.5?1:R<=52?2:3],j=r.length/3;for(let[v,E,U]of O){let i=E+w,n=Qt(w,v,U),o=Me(i,n,v,R),u=1-F(-v,326,361),g=.081*v+.07*w+.48*J(.119*v+.063*w),h=.29+.115*J(g)+.079*Lt(.153*w-.029*v)+.075*Lt(2.5*g+.3*J(.51*w))*F(R,3,19),C=R<1.1?vt(0,Kt(w,v))*Zt(v):0,L=0,T=0;if(w<-1&&R<105){let b=v+.16*R+2.9*J(.079*v+.052*R)+1.25*J(.21*v-.026*R),G=R/(45+16*J(.064*b)+12*Lt(.117*b)),A=.27+.57*G,V=J(.172*b+.47*J(.125*b))/A,q=G+.19*it(V),K=zt(-it(V)),W=u*F(R,1,9)*(1-F(q,.85,1.28))*(.68+.32*Lt(.105*b));L=W*(K-.42*zt(-it((q-.97)*6))),T=W*K*(1.15*F(G,.36,.92)-.38)*F(ht(v)-i,3,14)}r.push(i,n+o+T,v),M.setHex(13988155).lerp(d,h+.19*zt(-.65*R)+.32*L).lerp(x,Et(1-u,vt(.87,.077*o))).multiplyScalar(1+C*4.5+.08*L),s.push(M.r,M.g,M.b),a.push(w,u*(1+C*11))}if(H){let v=0,E=0;for(;v<H.length-1||E<O.length-1;){let U=P+v,i=j+E,n=R<=53?f:m;E===O.length-1||v<H.length-1&&H[v+1][0]<=O[E+1][0]?(n.push(U,U+1,i),v++):(n.push(U,i+1,i),E++)}}H=O,P=j}if(Te(t,`Namib · ridge ${l}`,`Namib · flank ${l}`,c,r,s,a,f,m),B<=-64||_>=256)for(let w of t.children.slice(-2))w.userData.noHorizon=!0}}var Be=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],Ft=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function Ve({root:t,low:e},c){let r=new et,s=new et(15899221),a=new et(13476213);function f(x,M,d,p,y,I){let{pos:S,uv:l,colors:_,outer:B,near:D}=I,z=Bt(p),H=p.at(-1)[0]-p[0][0],P=y===0;if(e){let w=y<6;M=Math.ceil(M*(w?.7:.61)),d=Math.ceil(d*(w?.68:.6))}for(let w of[-1,1]){let R=w===1==!!x;for(let O=0;O<=M;O++){let j=O/M,v=p[0][0]+(P?j*.17+j**3.85*.83:j)*H,[E,U]=z(v),i=x?w>0:w<0,n=(i?.604:.365)*(1+.062*J(v*.012+y)),o=Et(2,U+(P?4+vt(135,v*.55):148))/n;for(let u=0;u<=d;u++){let g=(u/d)**1.48,h=g*o,C=S.length/3,L=J((P?.17:.012)*v+2.81*y+w*g*2.5),T=E+w*h*(1+(.035+.052*g)*L),b=J((P?.54:.043)*v+y+L+.83*g),G=g*(1-g)*n*o*(i?.064:.108)*b*(.72+.28*L),A=U-n*h*(1+(i?.028:.134)*(g-.5))+G+(i&&P&&h<12?Xt(h,v)*(1-F(v,26,44)):0),V=x?v:T,q=x?T:v,K=P?0:g*(1-g)*vt(140,n*o)*it(.5+.5*b)*(.28+.13*L),W=Me(V,A+K,q,h);S.push(V,A+K+W,q),l.push(i?-h:h,P?2:.65);let ct=F(h,.2,P?5:35)*(i?-.17+.09*b:.14+.08*L);if(r.setHex(14183737).lerp(s,.29+.12*L+.13*J(.018*v+y*2.52)+.19*g+ct).lerp(a,vt(.88,.083*W)).multiplyScalar(1+.32*ct+.009*K),_.push(r.r,r.g,r.b),u&&O){let Q=C-d-2,Y=Q+1,$=C-1,rt=P&&v<43&&it(v)+it(T)+it(A)<2809?D:B;R?rt.push(Q,Y,$,Y,C,$):rt.push(Q,$,Y,Y,$,C)}}}}}function m(x,...M){let d={pos:[],uv:[],colors:[],outer:[],near:[]};M.forEach((_,B)=>f(..._,x+B,d));let{pos:p,colors:y,uv:I,near:S,outer:l}=d;x?Ht(t,`별사구 · ${x}`,Yt(p,y,I,l),c):Te(t,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",c,p,y,I,S,l)}m(0,[1,156,18,Be]),m(1,Ft[0]),m(2,Ft[1],Ft[2]);for(let x=3;x<Ft.length;x++)m(x+1,Ft[x])}function ze({root:t,random:e,low:c},r){let s=[],a=[],f=[],m=[],x=new et,M=new et(10057825),d=c?42:74;for(let S=0;S<=d;S++)for(let l=0;l<=d;l++){let _=3070*(2*l/d-1),B=2790*(2*S/d-1),D=S*(d+1)+l,z=zt(-it((B-Ut(_))/115));s.push(_,Rt(_,B)-2.1*(1-F(Dt(_),90,220))*(1-F(Dt(B+385),65,180)),B),a.push(600,0),x.setHex(14001266).lerp(M,z*.68).multiplyScalar(.91+e()*.17),f.push(x.r,x.g,x.b),l&&S&&m.push(D-d-2,D-1,D,D-d-2,D,D-d-1)}Ht(t,"차우하프 · 옅은 충적 평원",Yt(s,f,a,m),r);function p(S,l){let _=(1+S/3070)*d*.5,B=(1+l/2790)*d*.5,D=_-Vt(_),z=B-Vt(B),H=Vt(_)+(d+1)*Vt(B),P=w=>s[(H+w)*3+1];return P(0)*(1-Et(D,z))+P(d+2)*vt(D,z)+P(D>z?1:d+1)*Dt(D-z)}let y=[],I=[];for(let S=Ot;S<=qt;S+=16)for(let l of[ht(S),Gt(S)])y.push(new pt(l,At(l,S),S));for(let S=0;S<(c?91:196);S++){let l=(e()-.5)*2690,_=S%3===0?-330+930*e():Ut(l)+(e()-.5)*198,B=1.9+e()**2*5.4,D=p(l,_),z=e()>.3?6312245:4601131;if(Dt(l)<85&&_>-480&&_<-215)continue;let H=new pt(l,D,_),P=[];for(let R=0;R<(c?2:3);R++)P.push([.62+.27*e(),.36+.32*e()]);let w=B/vt(...y.map(R=>R.distanceTo(H)));I.push({base:H,h:B,leaf:z,crowns:P,i:S,size:w})}return{grove:I,seat:p}}function He(){let t=[];for(let[e,c]of[[jt,[-370,-339,-315,-295,-257,-213,-181,-147,-113,-71,-34,-13,0,24,40,56,75,106,132,160,180,194,217,242,317,389,470]],[Bt(Ft[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let r;for(let s of c){let[a,f]=e(s),m=new pt(a,f,s);r&&t.push(r,m),r=m}}return t}function We(){let t,e="사구 산책";function c(r,s){r.clear(),t?.remove(),t=document.createElement("dialog"),t.id="dune45Trail",t.setAttribute("aria-label","듄 45 · 붉은 모래 능선"),t.style.cssText="background:#2c1d1c;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",t.innerHTML='<strong style="font-size:18px">듄 45 · 붉은 모래 능선</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">기슭에서 칼등과 그늘길이 갈라져요. 정상에서 동쪽을 바라보면 첫해가 보여요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';function a(f,m){let x=document.createElement("button"),M=m?{...gt[f],via:m}:gt[f];if(x.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",M){m?(x.dataset.loop=m,x.textContent=f===5?"그늘 사면으로 정상까지":"그늘 사면으로 기슭까지"):(x.dataset.stop=f,x.textContent=M.title);let d=document.createElement("span");d.style.color="#ffd396";let p=$t(s,M).reduce((y,I,S,l)=>y+Ce(I.x-(l[S-1]||s).x,I.z-(l[S-1]||s).z),0);d.textContent=p<.15?"현재 위치":`${Math.round(p)} m`,x.append(d)}else x.textContent="닫기";x.onclick=()=>{t.close(),M&&r.walk(M)},t.append(x)}a(0),a(5),a(s.z>166?0:5,"shade");for(let[f,m]of[["모래 칼등",[10,1,6,2,3,4,16,17]],["서쪽 그늘",[11,12,13,7]],["동쪽 바람결",[14,8,15]],["기슭",[9]]]){let x=document.createElement("h3");x.style.cssText="font-size:13px;color:#ffcb8b;margin:15px 0 5px",x.textContent=f,t.append(x);for(let M of m)a(M)}a(-1),document.body.append(t),t.showModal()}return{label:e,route:$t,open:c,outlook:r=>gt.find((s,a)=>a!==3&&Ce(r.x-s.x,r.z-s.z)<1.3),dispose(){t?.remove()}}}function we(t){let e=new pe(0),c=le(t.light,e,He(),t.low);qe(t,c),Ve(t,c),me(t,(d,p)=>Et(Rt(d,p)-.08,At(d,p)),ze(t,c));let r=We(),s=de(t,At),a=xe(t,e,wt,At,Bt(Be)),f=t.scene.children.find(d=>d.isDirectionalLight&&d.castShadow),m=f?.target.position.clone(),x=new pt;function M(d,p,y){f&&(x.set(d,p,y).sub(f.target.position),x.lengthSq()!==0&&(f.target.position.add(x),f.position.add(x),t.renderer.shadowMap.needsUpdate=!0))}return{height:At,offset:4.4,photo:gt[2],nav:Se,trail:r,tick(d){let{quality:p,sun:y=t.light.sun}=d;s(d);let{x:I,y:S,z:l}=t.camera.position;M(Math.round(I/10)*10,Math.round(S/10)*10,Math.round(l/10)*10),y.y<=0||y.y>.16?e.value=y.y>0?1:0:e.value=F(Oe(y.y)-(t.site?.horizon?.(Ue(y.z,y.x))??0),-.00465,.00465),a(p,t.camera)},dispose(){m&&M(m.x,m.y,m.z),r.dispose()}}}worldResult=we(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
