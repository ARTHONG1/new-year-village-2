/*dune45*/export function build(worldContext){let worldResult;
var Q=q("BufferGeometry");var W=q("Color");var de=q("DoubleSide");var O=q("Float32BufferAttribute");var ke=q("FrontSide");var Ie=q("IcosahedronGeometry");var Ne=q("InstancedMesh");var Ue=q("Matrix4");var ee=q("Mesh");var te=q("MeshLambertMaterial");var Oe=q("Points");var qe=q("ShaderMaterial");var ze=q("Uniform");var ae=q("Vector3");function q(e){return worldContext.T[e]}var lt=`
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
`,xt=`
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
`,ut=`
 vec2 bed45=vBed.xz;
 vec2 dx45=dFdx(bed45), dy45=dFdy(bed45);
 float pitch45=max(length(dx45),length(dy45));
 float divide45=vSlope.x, dune45=clamp(vSlope.y,0.,1.);
 float crest45=dune45*exp(-abs(divide45)*3.4)*(1.-smoothstep(.09,.75,pitch45));
 vec3 normal45=normal;
 float sparkle45=0.;
 // Iron-rich sheets under paler, freshly sorted quartz. Keep the mesh's
 // long colour gradients and the dark compression in the walking trail.
 float swath45=mottling45(.024*bed45);
 float fan45=mottling45(.005*bed45+swath45*.32);
 float oxide45=(swath45-.5)*.68+(fan45-.5)*.54;
 float tone45=1.+.13*oxide45;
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
 float span45=max(abs(dot(dx45,wind45)),abs(dot(dy45,wind45)))+.22*pitch45;
 #ifdef DUNE_LOW
  float detail45=1.-smoothstep(22.,76.,length(vViewPosition));
 #else
  float detail45=1.-smoothstep(42.,145.,length(vViewPosition));
 #endif
 detail45*=1.-smoothstep(.23,.55,pitch45);
 if(detail45>0. && dune45>0.) {
  float x=dot(bed45,wind45), z=dot(bed45,cross45);
  float scour=mottling45(vec2(.79*x,.41*z));
  float patchiness=mottling45(vec2(.24*x+.13*z,.18*z));
  float warp=x+.21*sin(.64*x-.73*z)+.20*(scour-.5)+.48*(patchiness-.5);
  float windward=smoothstep(-.35,.85,divide45);
  float mask=detail45*dune45*(.16+.84*windward);
  vec2 rolls=wave45(5.72*warp+.45*z,1.32*x-.76*z,smoothstep(.22,.78,patchiness),1.27*span45);
  vec2 ripple=vec2(0.);
  if(span45<.08) {
   float phase=25.6*warp+1.27*sin(2.24*z+.61*x)+.57*sin(3.8*x-1.12*z);
   ripple=wave45(phase,5.54*x+1.71*z+3.2*patchiness,smoothstep(.18,.82,scour),5.12*span45);
  }
  float relief=mask*(.075*rolls.x+(.15+.092*patchiness)*ripple.x);
  vec2 tilt=relief*(wind45+cross45*(.32*(scour-.5)-.12*cos(.64*x-.73*z)));
  tone45+=mask*(.052*rolls.y+.084*ripple.y+.10*(scour-.5));
  oxide45+=mask*(.24*(scour-.5)-.15*ripple.y);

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
  vec3 gradient=mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y);
  normal=normalize(normal45-gradient+normal45*dot(normal45,gradient));
 }
 diffuseColor.rgb*=tone45*(1.+dune45*oxide45*vec3(.045,-.23,-.39));
 diffuseColor.rgb+=crest45*vec3(.026,.023,.013);
`,dt=`
 vec3 dir45=mat3(viewMatrix)*dSun;
 float incidence45=dot(normal45,dir45);
 float dawn45=1.-smoothstep(.055,.41,dSun.y);
 float umbra45=smoothstep(-.33,.33,vShadow45)*smoothstep(10.,34.,-vBed.y)*
              (1.-smoothstep(.46,.7,dSun.y));
 // Recover irradiance from the existing shadowed Lambert result. No second
 // shadow lookup, and no unshadowed additive sun in the moving frustum.
 reflectedLight.directDiffuse*=(1.-umbra45)*smoothstep(-.055,.075,incidence45);
 float beam45=reflectedLight.directDiffuse.r/max(.05,diffuseColor.r);
 float lee45=1.-smoothstep(.008,.19,beam45);
 vec3 ambient45=reflectedLight.indirectDiffuse;
 float value45=dot(ambient45,vec3(.28,.60,.12));
 vec3 sky45=value45*mix(vec3(.88,.82,1.02),vec3(.78,.63,1.26),dawn45);
 reflectedLight.indirectDiffuse=mix(ambient45,sky45,lee45*(.51+.39*dawn45)*(.6+.4*dune45));
 vec3 eye45=normalize(vViewPosition);
 float grazing45=1.-clamp(dot(eye45,normal45),0.,1.);
 float forward45=pow(clamp(dot(-eye45,dir45),0.,1.),6.);
 float facet45=pow(clamp(dot(reflect(-dir45,normal),eye45),0.,1.),8.);
 float sheen45=.042*grazing45*grazing45*(.22+forward45);
 float rim45=crest45*(.046+.29*dawn45)*(.46+forward45);
 float glint45=sparkle45*(.052+.36*facet45);
 float sun45=dBeamVisible*smoothstep(0.,.027,dSun.y);
 reflectedLight.directDiffuse+=dBeam*(beam45/(1.+.55*beam45))*sun45*(rim45+sheen45+glint45);
`;function Ve(e,o,l,r){let s=new te({vertexColors:!0,dithering:!0});return s.name="적철빛 석영 모래",s.defines={SCREEN_COUNT:l.length},r&&(s.defines.DUNE_LOW=1),s.onBeforeCompile=i=>{i.uniforms.dSun={value:e.sun},i.uniforms.dBeam=e.solarRGB,i.uniforms.dScreens={value:l},i.uniforms.dBeamVisible=o,i.vertexShader=lt+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),i.fragmentShader=xt+i.fragmentShader.replace("#include <normal_fragment_maps>",ut).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+dt)},s.customProgramCacheKey=()=>`dune45-quartz-v2-${l.length}-${r?1:0}`,s}var ft=`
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
`,mt=`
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
`,He=`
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
`,ht=`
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
`;function We(e,o,l,r,s){let{root:i,light:u,random:d,low:v}=e,c={time45:u.clock,ray45:{value:u.sun},beam45:u.solarRGB,visible45:o};function f(p,h,y,T){let g=y===He,C=new qe({uniforms:c,transparent:!0,depthWrite:!1,side:g?de:ke,vertexShader:ft+y,fragmentShader:`
    varying vec4 vSand;
    ${T}
    void main(){
     gl_FragColor=vec4(vSand.rgb,vSand.a*coverage());
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});C.forceSinglePass=!0,h.computeBoundingSphere(),h.boundingSphere.radius+=7;let S=g?new ee(h,C):new Oe(h,C);return S.name=p,S.userData.noHorizon=!0,i.add(S),S}let _=v?3200:7600,G=[],M=[],N=[];for(let p=0;p<_;p++){let h=p%5===0,y=h?8+d()*59:p%2?-332+d()*542:-32+d()*80,[T,g]=h?s(y):l(y),C=h?y:T,S=h?T:y,k=.16+.31*d(),P=k*(1.1+d()*2.35),I=-P*(h?.53:.96),U=P*((h?.85:.29)+.28*(d()-.5)),V;if(h){let[z,H]=s(C+I);V=H-.604*Math.abs(S+U-z)}else V=r(C+I,S+U);G.push(C,g+.016,S),M.push(I,V-g,U),N.push(k,d())}let b=new Q;b.setAttribute("position",new O(G,3)),b.setAttribute("flight",new O(M,3)),b.setAttribute("cycle",new O(N,2));let E=f("칼등을 넘는 모래",b,mt,`
  float coverage(){
   vec2 d=gl_PointCoord*2.-1.;
   float disk=max(0.,1.-dot(d,d));
   return disk*disk;
  }`),D=new Q,B=[],F=[],A=[],a=[],n=v?7:11;function t(p,h){let y=p?8:-332,T=p?67:210,g=Math.ceil((T-y)/(v?.82:.46));for(let C=0;C<=g;C++){let S=y+(T-y)*C/g,[k,P]=p?s(S):l(S);for(let I=0;I<=n;I++){let U=B.length/3,V=U-n-1;B.push(p?S:k,P,p?k:S),F.push(I/n,S),A.push(p?1:0,h),C&&I&&a.push(V-1,V,U-1,U-1,V,U)}}}t(!1,0),t(!0,0);let x=a.length;t(!1,1),t(!0,1),D.setAttribute("position",new O(B,3)),D.setAttribute("uv",new O(F,2)),D.setAttribute("stream",new O(A,2)),D.setIndex(a),f("바람에 풀리는 모래결",D,He,ht),b.computeBoundingBox();let m=!1;return(p,h)=>{(m?p>.84:p<.74)&&(m=!m),b.setDrawRange(0,m?Math.floor(_*.55):_),D.setDrawRange(0,m?x:a.length);let y=(h??e.camera)?.position;E.visible=!y||b.boundingBox.distanceToPoint(y)<52}}var{sin:se,cos:ce,PI:je}=Math,oe=2*je,$=(e,o,l)=>new ae(e,o,l),R=(e,o,l,r)=>$(e.x+l*ce(o),e.y+r,e.z+l*se(o));function Ke(e,o){let{root:l,low:r}=e,s,i=[],u=[],d=[],v=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,c=(a,n)=>a+(n-a)*v(),f=(a,n,t=0)=>$(a,o(a,n)+t,n),_=new W,G=new te({vertexColors:!0,side:de});function M(a,n,t=1){return i.push(a.x,a.y,a.z),_.setHex(n).multiplyScalar(t),u.push(_.r,_.g,_.b),i.length/3-1}function N(a){let n=new Q;n.setAttribute("position",new O(i,3)),n.setAttribute("color",new O(u,3)),n.setIndex(d),n.computeVertexNormals();let t=new ee(n,G);t.name=a,t.castShadow=t.receiveShadow=t.userData.noHorizon=!0,l.add(t),i=[],u=[],d=[]}function b(a,n,t=5585196){let x=n[0]>.15?r?6:9:n[0]>.055?5:3,m=$(1,0,0);for(let p=0;p<a.length;p++){let h=a[Math.min(p+1,a.length-1)].clone().sub(a[Math.max(0,p-1)]).normalize();Math.abs(m.dot(h))>.98&&(m=$(0,0,1)),m.addScaledVector(h,-m.dot(h)).normalize();let y=h.clone().cross(m),T=i.length/3;for(let g=0;g<x;g++){let C=oe*g/x,S=n[p]*(g%2?.91:1.06),k=a[p].clone().addScaledVector(m,S*ce(C)).addScaledVector(y,S*se(C)),P=M(k,t,(g%2?.65:1.17)*(.78+.22*p)),I=T+(g+1)%x;p&&d.push(P-x,I-x,P,P,I-x,I)}}}function E(a,n,t){let x=r?6:9,m=c(0,oe),p=M(R(a,m,n*.2,n*.37),t,1.46),h=M(a,4538148,.74);for(let y=0;y<x;y++){let T=m+oe*y/x,g=R(a,T,n*c(.54,1.15),n*c(.04,.29)),C=M(g,t,c(.65,1.25)),S=p+2+(y+1)%x;d.push(p,S,C,h,C,S)}if(!r)for(let y=0;y<6;y++){let T=m+2.4*y,g=R(a,T,n*.37,n*.17),C=M(g,t,.78);M(R(g,T-.33,n*.57,n*.25),t,1.3),M(R(g,T,n*c(.66,1.07),n*c(.12,.48)),10064199),d.push(C,C+1,C+2)}}function D(a,n,t,x){s=x<0?4501:4519;let m=f(a,n),p=(T,g,C)=>$(a+x*t*T,m.y+g*t,n+t*C),h=[p(0,-.24,0),p(.04,.36,0),p(.33,1.22,.09),p(.2,1.93,.14),p(.59,2.68,-.1)];b(h,[.54,.35,.27,.23,.16].map(T=>T*t),4796710);for(let T=0;T<6;T++){let g=T*2.4,C=R(m,g,.56*t,0),S=R(m,g+.24,c(1,1.9)*t,0);b([h[1],f(C.x,C.z,.06),f(S.x,S.z,-.06)],[.18*t,.11*t,.018],5321508)}let y=[[2,3.82,3.16,.98],[3,-2.35,3.75,-.8],[3,.55,3.48,2.95],[4,2.94,4.42,-1.67],[4,-.7,4.96,.32],[4,.7,4.13,-2.8],[4,1.82,5.23,.67]];b([h[2],p(-.64,1.9,.37),p(-1.4,2.04,.5),p(-1.7,2.49,.51)],[.11*t,.082*t,.048*t,.009],9007194);for(let[T,g,C,S]of y){let k=h[T],P=p(g,C+(x>0?c(-.53,.24):0),S),I=k.clone().lerp(P,.46).add($(c(-.25,.25),.34*t,c(-.35,.35))),U=I.clone().lerp(P,.6).add($(.16*t,-.21*t,.12*t));b([k,I,U,P],[.15,.108,.066,.034].map(z=>z*t));let V=Math.atan2(P.z-k.z,P.x-k.x);for(let z=0;z<5;z++){let H=z<2?I:z===2?U:P,K=V+(z%2?1:-1)*c(.51,1.64),Z=R(H,K,t*c(.55,1.11),t*c(.43,1.04)),it=R(H,K+.35,t*.38,t*.28);b([H,it,Z],[.054*t,.031*t,.013*t]);let pt=v()<.45?7629874:5657898;for(let Me=0;Me<3;Me++){let Pe=K+(Me-1)*1.85,ue=R(Z,Pe,t*c(.34,.78),t*c(.14,.49));b([Z,ue],[.022*t,.006*t],6639674),v()>.14&&E(ue,t*c(.43,.88),pt),r||b([Z.clone().lerp(ue,.58),R(ue,Pe+.83,.23*t,.19*t)],[.012*t,.003])}}}}function B(a,n){for(let t=0;t<(r?10:21);t++){let x=t*2.4+v(),m=c(.09,.46)*n,p=(.58*n-m*.76)*c(.64,1.21),h=R(a,x,m*.26,-.035),y=R(a,x,m*.54,p*.72),T=R(a,x,m,p);T.x+=.13*n;let g=n*c(.012,.028),C=x+je/2,S=M(R(h,C,-g,0),6898728);M(R(h,C,g,0),8739883),M(R(y,C,-g*.64,0),13211470),M(R(y,C,g*.64,0),14593891),M(T,15980182),d.push(S,S+1,S+2,S+2,S+1,S+3,S+2,S+3,S+4),t%6===0&&(M(R(T,C,g,.07*n),15715459),M(R(T,0,.053*n,.15*n),16769954),d.push(S+4,S+5,S+6))}}function F(a,n,t){let x=t?6:10,m=c(0,oe),p=c(.36,.82),h=t?v()<.45?6309433:9790533:v()<.5?12153925:13998688,y=M(R(a,m,.14*n,t?.57*n:.023),h,t?1.24:.84);for(let T=0;T<x;T++){let g=oe*T/x,C=n*c(.61,1.24),S=C*ce(g),k=C*se(g)*p,P=a.x+S*ce(m)-k*se(m),I=a.z+S*se(m)+k*ce(m),U=M(f(P,I,t?-.12*n:.007),h,c(.72,1.08));d.push(y,y+1+(T+1)%x,U)}}function A(a,n,t){let x=[a];for(let p=1;p<=4;p++){let h=R(x[p-1],n+c(-.46,.46),t*.53,0);x.push(f(h.x,h.z,p===4?0:.046*t))}b(x,[.096,.079,.047,.032,.008].map(p=>p*t),7688507);let m=R(x[2],n+1.18,.71*t,0);b([x[2],R(x[2],n+1,.3*t,.11*t),f(m.x,m.z,.02)],[.044*t,.023*t,.006],9597523)}for(let a of[-1,1]){let n=a<0?-43:-8,t=a<0?-374:-365;D(n,t,a<0?1.07:.86,a),A(f(n+a*1.2,t+2),1.35,1.25),A(f(n,t-2.1),-1.85,.86);for(let x=0;x<(r?17:29);x++){s=93017+x*31531+a*6121;let m=f(-28+a*c(13.6,31),c(-399,-349));F(m,c(.42,1.42),!1);for(let p=0;p<(r?5:10);p++){let h=R(m,c(0,oe),c(.18,1.84),0),y=f(h.x,h.z);p<2&&x%4!==0?B(y,c(.52,1.21)):F(y,.047+v()**3*.32,!0)}}N(a<0?"낙타가시나무 · 서쪽 둔덕":"낙타가시나무 · 동쪽 둔덕")}for(let a=0;a<(r?12:24);a++){s=47124+a*9109;let n=f(c(-64,8),c(-413,-399),-.12),t=c(.39,1.24);for(let x=0;x<(r?5:8);x++){let m=R(n,2.4*x,t*c(.21,.93),t*c(.36,.91));b([n,m],[.053*t,.012*t]),E(m,t*c(.39,.71),x%2?7827520:6443821)}}N("북쪽 마른 관목")}var{sin:L,cos:J,abs:ie,max:X,min:he,exp:Y,sqrt:gt,floor:Gt,atan2:Rt,asin:Lt}=Math;function w(e,o,l){let r=X(0,he(1,(e-o)/(l-o)));return r*r*(3-2*r)}var j=e=>e*e;function le(e){let o=e.length-1;return l=>{let r=0;for(;r<o-1&&l>e[r+1][0];)r++;let s=e[r],i=e[r+1],u=e[X(0,r-1)],d=e[he(o,r+2)],v=i[0]-s[0],c=he(1,X(0,(l-s[0])/v)),f=c*(1-c),_=G=>s[G]+(i[G]-s[G])*c*c*(3-2*c)+v*f*((1-c)*(i[G]-u[G])/(i[0]-u[0])-c*(d[G]-s[G])/(d[0]-s[0]));return[_(1),_(2)]}}var Fe=le([[-445,-28,-108],[-365,-28,-98],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[160,-6,15.5],[194,-17,18.3],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]]);function re(e){let[o,l]=Fe(e),r=1-w(ie(e),20,64);return[o+r*(.061*L(e*.67)+.018*L(e*2.86)),l+r*(.028*L(e*.58)+.009*L(e*2.57))]}function Ae(e,o){let l=Math.round(o/.538),r=l&1?1:-1,s=o-.538*l-.043*J(4.56*l),i=e-.36-.14*L(o*.57)-.105*r-.06*L(2.17*l)-s*.16*r,u=j(i/.112)+j(s/.196);return u>3?0:(.011*Y(-j((u-1.12)*2))-.041*Y(-1.6*u)-.013*Y(-j(i/.079)-j((s+.1)/.081)))*(.76+.23*L(l*13.91))}function _e(e,o){let l=o+.15*e+.47*L(.71*o-.09*e)+.28*L(.28*o),r=6+2.1*L(.54*o)+1.35*J(.89*o),s=e/r,i=.16+.32*s,u=ie(L(.94*l+.19*L(2*l)))/i;return w(e,.22,1.45)*(1-w(s,.89,1.27))*(.021*Y(-j((u-1.05)*2.4))+(.078*w(s,.41,.84)-.042)*Y(-j(u)))}function Ge(e,o,l){let r=ie(e),s=e>=0,i=w(r,1,74),u=s?.315+.077*i+.02*L(o*.037):.575-.018*L(o*.057),d=gt(j(e)+.0049)-.07,v=l-u*(d-.61*(1-Y(-1.32*d))),c=w(r,12,175)*(2.25*L(.034*o+.009*e)+1.25*L(.054*o-.042*e)),f=(.085*L(o*.35+.08*e)+.027*L(.79*o-.4*e))*w(r,0,6)*(1-i),_=r<1.15&&o>-347&&o<203?Ae(e,o)*Re(o):0,G=!s&&r<12?_e(r,o)*(.68+.32*J(o*.15)):0,M=s?(.051-.033*w(r,5,13))*w(r,.92,3.6)*(1-w(r,11,24))*L(1.93*r+.62*L(.67*o)+.47*L(.31*o+.37*r)):0,N=v+c+f+_+G+M;if(N>-88||o>-225||r>95)return N;let b=Ce(e+re(o)[0],o)+.25+.073*L(o*.45)*J(e*.81),E=X(0,1-ie(N-b)/2.7),D=X(b,N)+.675*E*E;return D+(N-D)*X(w(r,46,95),w(-o,415,445))}function ge(e,o){let[l,r]=re(o);return Ge(e-l,o,r)}var Se=e=>-552+88*L(.0047*e)+42*L(.009*e+.4);function Ce(e,o){return-95+.003*e+1.26*L(.013*e+.004*o)*J(.009*o)-1.35*Y(-j((o-Se(e))/42))}function Re(e){return w(e,-347,-321)*(1-w(e,190,203))*(.7+.3*J(e*.126))}var pe=e=>re(e)[0],Xe=-392,Ze=210,$e=e=>1-w(e,-346,-251);function me(e){return pe(e)-9.4-2.7*J(e*.07)-6*w(e,-180,-40)*(1-w(e,34,105))+2.6*$e(e)}function Be(e){let o=12+4*L(.042*e)+6*w(e,90,156);return pe(e)+o-(o-3.4)*w(e,-13,1)*(1-w(e,44,78))-2*$e(e)}function Ye(e,o){return Number.isFinite(e)&&Number.isFinite(o)&&o>=Xe&&o<=Ze&&e>=me(o)-1e-7&&e<=Be(o)+1e-7}var Qe=e=>X(Xe,he(Ze,e));function St(e,o,l){let r=X(1,Math.ceil(Math.hypot(o,l)/.13));o/=r,l/=r;for(let s=0;s<r;s++){let i=e.x+o,u=Qe(e.z+l);if(i<me(u)||i>Be(u)){let d=i<me(u)?me:Be,v=(d(e.z+.05)-d(e.z-.05))*10;u=Qe(e.z+(l+v*(i-d(e.z)))/(1+v*v)),i=d(u)}e.x=i,e.z=u}}function Je(e,o,l,r){let s=Math.ceil(Math.hypot(l,r)/.12);for(let i=1;i<=s;i++)if(!Ye(e+l*i/s,o+r*i/s))return(i-1)/s;return 1}var et={valid:Ye,move:St,sight:Je},ve=[[-386,"가시나무와 사구 기슭",171,9,39],[-251,"북쪽 오르막",178,11,43],[-11.4,"바람을 가르는 붉은 등",174,-6.3,42,-1.14],[0,"일출 전망점",114.4,2.8,23],[75,"휘어진 모래 칼등",195,0,43],[194,"남쪽 봉우리",351,-7.5,41],[-154,"차우하프 건천",354,-13,38],[152,"서쪽 그늘 사면",280,-15,39,-12],[38,"동쪽 모래 갈래",123,-9,40],[-390,"낙타가시나무",137,5.2,42,-32]].map(([e,o,l,r,s,i=pe(e)])=>({x:i,z:e,title:o,az:l,pitch:r,fov:s,first:!0}));function Le(e,o){let l=o.z-e.z,r=[];if(Math.abs(l)<6&&Je(e.x,e.z,o.x-e.x,l)===1)return[o];let s=u=>{let d=r.at(-1)||e;Math.hypot(d.x-u.x,d.z-u.z)>.065&&r.push(u)};s({x:pe(e.z),z:e.z});let i=Math.ceil(ie(l)/3);for(let u=1;u<=i;u++){let d=e.z+l*(u/i);s({x:pe(d),z:d})}return r.length&&Math.hypot(r.at(-1).x-o.x,r.at(-1).z-o.z)<.07&&r.pop(),[...r,o]}var{sin:ne,cos:ot,abs:xe,min:we,max:De,exp:rt,floor:Te,atan2:Ct,asin:vt,hypot:tt}=Math,ye=e=>e*e;function be(e,o,l,r,s=!1){let i=new ee(l,r);return i.name=o,i.castShadow=s,i.receiveShadow=s,e.add(i),i}function Ee(e,o,l,r){let s=new Q;return s.setAttribute("position",new O(e,3)),s.setAttribute("color",new O(o,3)),s.setAttribute("uv",new O(l,2)),s.setIndex(r),s.computeVertexNormals(),s}function nt(e,o,l,r,s,i,u,d,v){let c=Ee(s,i,u,d.concat(v)),f=new Q;for(let[_,G]of Object.entries(c.attributes))f.setAttribute(_,G);c.setIndex(d),f.setIndex(v),be(e,o,c,r,!0),be(e,l,f,r).receiveShadow=!0}function Tt({root:e,low:o},l){let r=[],s=[],i=[],u=[],d=[],v=new W(13211749),c=new W(14582349),f=new W(15769948);function _(b){let E=[b[0]];for(let[D,B,F]of b.slice(1)){let A=E.at(-1),a=o?F:B;for(let n=1;n<=a;n++)E.push(A+(D-A)*n/a)}return E}let G=_([0,[.23,3,2],[1.3,4,3],[7,10,7],[24,14,10],[52,6,5],[425,16,13]]),M=_([0,[.86,11,8],[1.25,2,2],[9,12,10],[18,11,10],[24,5,4],[52,6,4],[425,17,14]]),N=[...G.slice(1).reverse().map(b=>-b),...M];for(let b=-7;b<=6;b++){let E=b===-7?-445:b*64,D=b===6?531:(b+1)*64,B=E>=256,F=[o?315:445,o?114:164,o?64:81,o?17:21].map((n,t)=>{let x=b===-7?t===3?24:72:B?Math.ceil((D-E)/(t===3?10:3)):n;return _([E,[D,x,x]]).map(m=>[m,...re(m)])});r.length=s.length=i.length=u.length=d.length=0;let A,a=0;for(let n of N){let t=xe(n),x=F[n>=-.1&&n<=.86?0:t<2.5?1:t<=24?2:3],m=r.length/3;for(let[p,h,y]of x){let T=Ge(n,p,y),g=1-w(-p,326,361);r.push(h+n,T,p);let C=.32+.08*ne(.081*p+.07*n)+.077*ot(.153*n-.029*p),S=t<1.1?we(0,Ae(n,p))*Re(p):0;c.setHex(13988155).lerp(f,C+.19*rt(-.65*t)).lerp(v,1-g).multiplyScalar(1+S*4.5),s.push(c.r,c.g,c.b),i.push(n,g*(1+S*11))}if(A){let p=0,h=0;for(;p<A.length-1||h<x.length-1;){let y=a+p,T=m+h,g=t<=26?u:d;h===x.length-1||p<A.length-1&&A[p+1][0]<=x[h+1][0]?(g.push(y,y+1,T),p++):(g.push(y,T+1,T),h++)}}A=x,a=m}if(nt(e,`Namib · ridge ${b}`,`Namib · flank ${b}`,l,r,s,i,u,d),D<=-64||E>=256)for(let n of e.children.slice(-2))n.userData.noHorizon=!0}}var at=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],st=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function yt({root:e,low:o},l){let r=new W,s=new W(15899221);function i(u,d,v,c,f){let _=[],G=[],M=[],N=[],b=[],E=le(c),D=c.at(-1)[0]-c[0][0],B=f===0;if(o){let F=f<6;d=Math.ceil(d*(F?.7:.61)),v=Math.ceil(v*(F?.68:.6))}for(let F of[-1,1]){let A=F===1==!!u;for(let a=0;a<=d;a++){let n=a/d,t=c[0][0]+(B?n*.17+n**3.85*.83:n)*D,[x,m]=E(t),p=u?F>0:F<0,h=(p?.604:.365)*(1+.062*ne(t*.012+f)),y=De(2,m+(B?4+we(135,t*.55):148))/h;for(let T=0;T<=v;T++){let g=(T/v)**1.48,C=g*y,S=_.length/3,k=ne((B?.17:.012)*t+2.81*f+F*g*2.5),P=x+F*C*(1+(.035+.052*g)*k),I=ne((B?.54:.043)*t+f+k+.83*g),U=g*(1-g)*h*y*(p?.064:.108)*I*(.72+.28*k),V=m-h*C*(1+(p?.028:.134)*(g-.5))+U+(p&&B&&C<12?_e(C,t)*(1-w(t,26,44)):0);if(_.push(u?t:P,V,u?P:t),G.push(p?-C:C,B?1:.65),r.setHex(14183737).lerp(s,.26+.12*k+.13*ne(.018*t+f*2.52)+.19*g),M.push(r.r,r.g,r.b),T&&a){let z=S-v-2,H=z+1,K=S-1,Z=B&&t<43&&ye(t)+ye(P)+ye(V)<2809?b:N;A?Z.push(z,H,K,H,S,K):Z.push(z,K,H,H,K,S)}}}}B?nt(e,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",l,_,M,G,b,N):be(e,`별사구 · ${f}`,Ee(_,M,G,N),l)}i(1,156,18,at,0),st.forEach(([u,d,v,c],f)=>i(u,d,v,c,f+1))}function bt({root:e,random:o,low:l},r){let s=[],i=[],u=[],d=[],v=new W,c=new W(10057825),f=l?42:74;for(let B=0;B<=f;B++)for(let F=0;F<=f;F++){let A=3070*(2*F/f-1),a=2790*(2*B/f-1),n=B*(f+1)+F,t=rt(-ye((a-Se(A))/115));s.push(A,Ce(A,a)-2.1*(1-w(xe(A),90,220))*(1-w(xe(a+385),65,180)),a),i.push(600,0),v.setHex(14001266).lerp(c,t*.68).multiplyScalar(.91+o()*.17),u.push(v.r,v.g,v.b),F&&B&&d.push(n-f-2,n-1,n,n-f-2,n,n-f-1)}be(e,"차우하프 · 옅은 충적 평원",Ee(s,u,i,d),r);function _(B,F){let A=(1+B/3070)*f*.5,a=(1+F/2790)*f*.5,n=A-Te(A),t=a-Te(a),x=Te(A)+(f+1)*Te(a),m=p=>s[(x+p)*3+1];return m(0)*(1-De(n,t))+m(f+2)*we(n,t)+m(n>t?1:f+1)*xe(n-t)}let G=l?91:196,M=l?3:4,N=new te,b=new Ne(new Ie(1),N,G*M),E=new Ue,D=(B,F,A,a,n,t,x)=>{E.makeScale(n,t,n*.84).setPosition(F,A,a),b.setMatrixAt(B,E),b.setColorAt(B,v.setHex(x))};for(let B=0;B<G;B++){let F=(o()-.5)*2690,A=B%3===0?-330+930*o():Se(F)+(o()-.5)*198,a=1.9+o()**2*5.4,n=_(F,A),t=o()>.3?6312245:4601131;if(xe(F)<85&&A>-480&&A<-215){for(let x=0;x<M;x++)D(B*M+x,F,-180,A,0,0,4469031);continue}D(B*M,F,n+a*.32,A,.114*a,a*.53,4469031);for(let x=0;x<M-1;x++){let m=x*(l?3.07:2.09)+B*.7;D(B*M+x+1,F+a*.31*ot(m),n+a*(.62+.27*o()),A+a*.31*ne(m),(.36+.32*o())*a,a*.28,t)}}b.name="건천의 가시나무",e.add(b)}function Mt(){let e=[];for(let[o,l]of[[Fe,[-370,-339,-295,-257,-213,-181,-113,-71,-34,0,24,40,75,106,160,194,242,317,389,470]],[le(st[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let r;for(let s of l){let[i,u]=o(s),d=new ae(i,u,s);r&&e.push(r,d),r=d}}return e}function Bt(){let e,o="사구 산책";function l(r,s){r.clear(),e?.remove(),e=document.createElement("dialog"),e.id="dune45Trail",e.setAttribute("aria-label","듄 45 · 붉은 모래 능선"),e.style.cssText="background:#2c1d1c;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">듄 45 · 붉은 모래 능선</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">북쪽 기슭에서 남쪽 봉우리까지 이어져요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';for(let i of[3,2,8,4,7,5,6,1,0,9,-1]){let u=document.createElement("button"),d=ve[i];if(u.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;min-height:42px;font-size:14px;padding:7px 12px;margin-top:5px",d){u.dataset.stop=i,u.textContent=d.title;let v=document.createElement("span");v.style.color="#ffd396";let c=Le(s,d).reduce((f,_,G,M)=>f+tt(_.x-(M[G-1]||s).x,_.z-(M[G-1]||s).z),0);v.textContent=c<.15?"현재 위치":`${Math.round(c)} m`,u.append(v)}else u.textContent="닫기";u.onclick=()=>{e.close(),d&&r.walk(d)},e.append(u)}document.body.append(e),e.showModal()}return{label:o,route:Le,open:l,outlook:r=>ve.find((s,i)=>i!==3&&tt(r.x-s.x,r.z-s.z)<1.3),dispose(){e?.remove()}}}function ct(e){let o=new ze(0),l=Ve(e.light,o,Mt(),e.low);Tt(e,l),yt(e,l),bt(e,l),Ke(e,(c,f)=>De(Ce(c,f)-.08,ge(c,f)));let r=Bt(),s=We(e,o,re,ge,le(at)),i=e.scene.children.find(c=>c.isDirectionalLight&&c.castShadow),u=i?.target.position.clone(),d=new ae;function v(c,f,_){i&&(d.set(c,f,_).sub(i.target.position),d.lengthSq()!==0&&(i.target.position.add(d),i.position.add(d),e.renderer.shadowMap.needsUpdate=!0))}return{height:ge,offset:4.4,photo:ve[2],nav:et,trail:r,tick({quality:c,sun:f=e.light.sun}){let{x:_,y:G,z:M}=e.camera.position;v(Math.round(_/10)*10,Math.round(G/10)*10,Math.round(M/10)*10),f.y<=0||f.y>.16?o.value=f.y>0?1:0:o.value=w(vt(f.y)-(e.site?.horizon?.(Ct(f.z,f.x))??0),-.00465,.00465),s(c,e.camera)},dispose(){u&&v(u.x,u.y,u.z),r.dispose()}}}worldResult=ct(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
