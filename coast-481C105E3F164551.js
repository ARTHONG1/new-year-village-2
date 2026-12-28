/*dune45*/export function build(worldContext){let worldResult;
var z=A("BufferGeometry");var w=A("Color");var I=A("Float32BufferAttribute");var ae=A("IcosahedronGeometry");var se=A("InstancedMesh");var ce=A("MathUtils");var ie=A("Matrix4");var pe=A("Mesh");var $=A("MeshLambertMaterial");var le=A("Points");var xe=A("ShaderMaterial");var ue=A("Uniform");var me=A("Vector3");function A(e){return worldContext.T[e]}var{sin:f,cos:U,abs:L,max:K,min:N,exp:b,sqrt:Fe,floor:W,atan2:Ge,asin:Ae}=Math,G=ce.smoothstep,v=e=>e*e;function X(e){let t=e.length-1;return n=>{let o=0;for(;o<t-1&&n>e[o+1][0];)o++;let r=e[o],a=e[o+1],p=e[K(0,o-1)],m=e[N(t,o+2)],h=a[0]-r[0],x=N(1,K(0,(n-r[0])/h)),c=x*(1-x),y=S=>r[S]+(a[S]-r[S])*x*x*(3-2*x)+h*c*((1-x)*(a[S]-p[S])/(a[0]-p[0])-x*(m[S]-r[S])/(m[0]-r[0]));return[y(1),y(2)]}}var de=X([[-445,-33,-134],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[160,-6,15.5],[194,-17,18.3],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]]);function ee(e){let[t,n]=de(e),o=1-G(L(e),20,64);return[t+o*(.061*f(e*.67)+.018*f(e*2.86)),n+o*(.028*f(e*.58)+.009*f(e*2.57))]}function fe(e,t){let n=Math.round(t/.538),o=n&1?1:-1,r=t-.538*n-.043*U(4.56*n),a=e-.36-.14*f(t*.57)-.105*o-.06*f(2.17*n)-r*.16*o,p=v(a/.112)+v(r/.196);return p>3?0:(.011*b(-v((p-1.12)*2))-.041*b(-1.6*p)-.013*b(-v(a/.079)-v((r+.1)/.081)))*(.76+.23*f(n*13.91))}function he(e,t){let n=t+.15*e+.47*f(.71*t-.09*e)+.28*f(.28*t),o=6+2.1*f(.54*t)+1.35*U(.89*t),r=e/o,a=.16+.32*r,p=L(f(.94*n+.19*f(2*n)))/a;return G(e,.22,1.45)*(1-G(r,.89,1.27))*(.021*b(-v((p-1.05)*2.4))+(.078*G(r,.41,.84)-.042)*b(-v(p)))}function ge(e,t,n){let o=L(e),r=e>=0,a=G(o,1,74),p=r?.315+.077*a+.02*f(t*.037):.575-.018*f(t*.057),m=Fe(v(e)+.0049)-.07,h=n-p*(m-.61*(1-b(-1.32*m))),x=G(o,12,175)*(2.25*f(.034*t+.009*e)+1.25*f(.054*t-.042*e)),c=(.085*f(t*.35+.08*e)+.027*f(.79*t-.4*e))*G(o,0,6)*(1-a),y=o<1.15&&L(t)<50?fe(e,t)*(1-G(L(t),25,50)):0,S=!r&&o<12?he(o,t)*(1-G(L(t),14,29)):0,M=r?.051*G(o,.92,3.6)*(1-G(o,11,24))*f(1.93*o+.62*f(.67*t)+.47*f(.31*t+.37*o)):0;return h+x+c+y+S+M}function ve(e,t){let[n,o]=ee(t);return ge(e-n,t,o)}function Q(e,t,n,o,r=!1){let a=new pe(n,o);return a.name=t,a.castShadow=r,a.receiveShadow=r,e.add(a),a}function te(e,t,n,o){let r=new z;return r.setAttribute("position",new I(e,3)),r.setAttribute("color",new I(t,3)),r.setAttribute("uv",new I(n,2)),r.setIndex(o),r.computeVertexNormals(),r}function Se(e,t,n,o,r,a,p,m,h){let x=te(r,a,p,m.concat(h)),c=new z;for(let[y,S]of Object.entries(x.attributes))c.setAttribute(y,S);x.setIndex(m),c.setIndex(h),Q(e,t,x,o,!0),Q(e,n,c,o).receiveShadow=!0}function Re({root:e,low:t},n){let o=[],r=[],a=[],p=[],m=[],h=new w(14582349),x=new w(15769948);function c(C){let T=[C[0]];for(let[s,g,u]of C.slice(1)){let i=T.at(-1),d=t?u:g;for(let l=1;l<=d;l++)T.push(i+(s-i)*l/d)}return T}let y=c([0,[.16,3,2],[1.25,6,4],[9,19,12],[19,11,7],[33,7,5],[425,19,14]]),S=c([0,[.88,18,12],[1.25,3,2],[9,13,10],[19,9,6],[33,7,5],[425,19,14]]),M=[[404,298],[101,73],[24,18]].map(([C,T])=>c([-445,[-40,27,18],[-17,16,11],[17,C,T],[40,16,11],[531,44,30]]).map(s=>[s,...ee(s)])),F,_=0;for(let C of[...y.slice(1).reverse().map(T=>-T),...S]){let T=L(C),s=M[C>=-.16&&C<=.88?0:T<=19?1:2],g=o.length/3;for(let[u,i,d]of s){let l=ge(C,u,d);o.push(i+C,l,u);let B=.28+.16*f(.106*u+.14*C)+.1*U(.29*C-.037*u),R=T<1.1?N(0,fe(C,u))*(1-G(L(u),25,50)):0;h.setHex(14448451).lerp(x,B+.22*b(-.65*T)).multiplyScalar(1+R*4.2),r.push(h.r,h.g,h.b),a.push(C,1+R*11)}if(F){let u=0,i=0;for(;u<F.length-1||i<s.length-1;){let d=_+u,l=g+i,B=T<=27&&L(s[i][0])<=30&&L(F[u][0])<=30?p:m;i===s.length-1||u<F.length-1&&F[u+1][0]<=s[i+1][0]?(B.push(d,d+1,l),u++):(B.push(d,l+1,l),i++)}}F=s,_=g}Se(e,"45 · 발자국이 난 모래 칼등","45 · 북쪽 오름과 남쪽 등",n,o,r,a,p,m)}var Ce=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],Te=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function Le({root:e,low:t},n){let o=new w,r=new w(15899221);function a(p,m,h,x,c){let y=[],S=[],M=[],F=[],_=[],C=X(x),T=x.at(-1)[0]-x[0][0],s=c===0;if(t){let g=c<6;m=Math.ceil(m*(g?.7:.61)),h=Math.ceil(h*(g?.68:.6))}for(let g of[-1,1]){let u=g===1==!!p;for(let i=0;i<=m;i++){let d=i/m,l=x[0][0]+(s?d*.17+d**3.85*.83:d)*T,[B,R]=C(l),E=p?g>0:g<0,j=(E?.604:.365)*(1+.062*f(l*.012+c)),oe=K(2,R+(s?4+N(135,l*.55):148))/j;for(let k=0;k<=h;k++){let D=(k/h)**1.48,P=D*oe,O=y.length/3,q=f((s?.17:.012)*l+2.81*c+g*D*2.5),Z=B+g*P*(1+(.035+.052*D)*q),Me=f((s?.54:.043)*l+c+q+.83*D),_e=D*(1-D)*j*oe*(E?.064:.108)*Me*(.72+.28*q),re=R-j*P*(1+(E?.028:.134)*(D-.5))+_e+(E&&s&&P<12?he(P,l)*(1-G(l,26,44)):0);if(y.push(p?l:Z,re,p?Z:l),S.push(E?-P:P,s?1:.65),o.setHex(14183737).lerp(r,.26+.12*q+.13*f(.018*l+c*2.52)+.19*D),M.push(o.r,o.g,o.b),k&&i){let Y=O-h-2,H=Y+1,V=O-1,ne=s&&l<43&&v(l)+v(Z)+v(re)<2809?_:F;u?ne.push(Y,H,V,H,O,V):ne.push(Y,V,H,H,V,O)}}}}s?Se(e,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",n,y,M,S,_,F):Q(e,`별사구 · ${c}`,te(y,M,S,F),n)}a(1,156,18,Ce,0),Te.forEach(([p,m,h,x],c)=>a(p,m,h,x,c+1))}var J=e=>-552+88*f(.0047*e)+42*f(.009*e+.4);function be(e,t){return-95+.003*e+1.26*f(.013*e+.004*t)*U(.009*t)-1.35*b(-v((t-J(e))/42))}function De({root:e,random:t,low:n},o){let r=[],a=[],p=[],m=[],h=new w,x=new w(10057825),c=n?42:74;for(let s=0;s<=c;s++)for(let g=0;g<=c;g++){let u=3070*(2*g/c-1),i=2790*(2*s/c-1),d=s*(c+1)+g,l=b(-v((i-J(u))/115));r.push(u,be(u,i),i),a.push(600,0),h.setHex(14001266).lerp(x,l*.68).multiplyScalar(.91+t()*.17),p.push(h.r,h.g,h.b),g&&s&&m.push(d-c-2,d-1,d,d-c-2,d,d-c-1)}Q(e,"차우하프 · 옅은 충적 평원",te(r,p,a,m),o);function y(s,g){let u=(1+s/3070)*c*.5,i=(1+g/2790)*c*.5,d=u-W(u),l=i-W(i),B=W(u)+(c+1)*W(i),R=E=>r[(B+E)*3+1];return R(0)*(1-K(d,l))+R(c+2)*N(d,l)+R(d>l?1:c+1)*L(d-l)}let S=n?91:196,M=n?3:4,F=new $,_=new se(new ae(1),F,S*M),C=new ie,T=(s,g,u,i,d,l,B)=>{C.makeScale(d,l,d*.84).setPosition(g,u,i),_.setMatrixAt(s,C),_.setColorAt(s,h.setHex(B))};for(let s=0;s<S;s++){let g=(t()-.5)*2690,u=s%3===0?-330+930*t():J(g)+(t()-.5)*198,i=1.9+t()**2*5.4,d=y(g,u),l=t()>.3?6312245:4601131;T(s*M,g,d+i*.32,u,.114*i,i*.53,4469031);for(let B=0;B<M-1;B++){let R=B*(n?3.07:2.09)+s*.7;T(s*M+B+1,g+i*.31*U(R),d+i*(.62+.27*t()),u+i*.31*f(R),(.36+.32*t())*i,i*.28,l)}}_.name="건천의 가시나무",e.add(_)}function Ee(){let e=[];for(let[t,n]of[[de,[-370,-257,-181,-34,75,194,317,470]],[X(Te[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let o;for(let r of n){let[a,p]=t(r),m=new me(a,p,r);o&&e.push(o,m),o=m}}return e}var we=`
 uniform vec3 dSun;
 uniform vec3 dScreens[SCREEN_COUNT];
 varying float vShadow45;
 float crossing45(vec3 p) {
  if(p.y> -10. || dSun.y<0. || dSun.y>.7) return -1.;
  vec2 ray=normalize(dSun.xz), across=vec2(-ray.y,ray.x);
  float grade=dSun.y/length(dSun.xz);
  float cover45=-1.;
  for(int i=0;i<SCREEN_COUNT;i+=2) {
   vec3 a=dScreens[i]-p,b=dScreens[i+1]-p;
   float left=dot(a.xz,across),right=dot(b.xz,across);
   if((left<0.)!=(right<0.)) {
    vec3 hit=mix(a,b,left/(left-right));
    float run=dot(hit.xz,ray);
    if(run>0.) cover45=max(cover45,(hit.y-grade*run)/max(18.,run*.031));
   }
  }
  return min(1.,cover45);
 }
`,Pe=`
varying vec3 vBed;
varying vec2 vSlope;
varying float vShadow45;
uniform float dBeamVisible;
uniform vec3 dSun;
uniform vec3 dBeam;
uniform float dTime;
float grain45(vec2 q) {
 vec3 v = fract(q.xyx*vec3(.1031,.11369,.13787));
 v += dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
float mottling45(vec2 p) {
 vec2 q=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(grain45(q),grain45(q+vec2(1,0)),f.x),
            mix(grain45(q+vec2(0,1)),grain45(q+1.),f.x),f.y);
}
`,Ie=`
 vec2 xz45=vBed.xz;
 float pitch45=max(length(dFdx(xz45)),length(dFdy(xz45)));
 float granular45=0., rim45=0.;
 vec3 normal45=normal;
 float near45=1.-smoothstep(32.,135.,length(vViewPosition));
 if(near45>0.) {
  vec2 d=vec2(.863,-.505);
  float x=dot(xz45,d), z=dot(xz45,vec2(-d.y,d.x));
  float scours=mottling45(vec2(.92*x,.47*z));
  float warp=x+.084*sin(1.81*z+.42*x)+.142*scours+.22*sin(x*.57-z*.76);
  float ridge=warp*21.7 + 1.16*sin(2.11*z+.38*x);
  float fork=smoothstep(.1,.9,scours);
  float front=mix(cos(ridge),cos(1.23*ridge+z*.84),fork);
  float high=1.-smoothstep(.026,.13,pitch45);
  float etched=(front+.38*cos(ridge*2.-.92))*(.8+.34*scours);
  float windward=smoothstep(-.28,1.16,vSlope.x);
  float rippleMask45=near45*(.28+.72*windward)*vSlope.y;
  float relief=rippleMask45*(.21*high*etched + .066*cos(6.7*warp-.72*z));
  float dust=grain45(floor(xz45*426.));
  float grit=(dust-.5)*(1.-smoothstep(.001,.021,pitch45));
  granular45=near45*grit;
  vec3 tilt=mat3(viewMatrix)*vec3(d.x*relief+grit*.066,0.,d.y*relief-grit*.074);
  normal=normalize(normal-tilt);
  // Narrow, overlapping sandfall tongues fan out below the brink of the slip face.
  float fall=max(0.,-vSlope.x);
  float rib=mottling45(vec2((xz45.y+.041*fall+.32*scours)*2.68,fall*.35));
  float flow=smoothstep(.2,1.6,fall)*(1.-smoothstep(14.,46.,fall));
  float skid=flow*(.14*(rib-.5)-.19*exp(-abs(rib-.73)*30.));
  diffuseColor.rgb*=1.+rippleMask45*(.10*front*high+.08*(scours-.5))+.23*granular45+skid*high;
  float crest=exp(-abs(vSlope.x)*3.85);
  rim45=crest*near45*(.72+.28*sin(1.29*z-1.7*dTime));
 }
 float swath=mottling45(.024*xz45);
 float fan=mottling45(.005*xz45+swath*.32);
 diffuseColor.rgb*=.90+.12*swath+.076*fan;
 if(vSlope.y<.1) {
  float trail=xz45.y+552.-88.*sin(.0047*xz45.x)-42.*sin(.009*xz45.x+.4);
  float braid=trail+26.*sin(.021*xz45.x)+14.*sin(.046*xz45.x+1.72*swath)+27.*(fan-.5);
  float channel=1.-smoothstep(4.,13.,abs(braid));
  float bank=1.-smoothstep(0.,5.,abs(abs(braid)-14.));
  diffuseColor.rgb*=.99+bank*.22-channel*.29+.11*sin(trail*.54+6.*fan)*exp(-abs(trail)*.004);
 }
`,Ne=`
 vec3 dir45=mat3(viewMatrix)*dSun;
 float incidence=dot(normal45,dir45);
 float dawn45=1.-smoothstep(.09,.56,dSun.y);
 float sun45=dBeamVisible*smoothstep(-.005,.045,dSun.y);
 float umbra45=smoothstep(-.13,.13,vShadow45)*smoothstep(10.,32.,-vBed.y)*
   (1.-smoothstep(.46,.7,dSun.y));
 float lee=max(umbra45,1.-smoothstep(-.24,.21,incidence))*(.58+.42*dawn45);
 vec3 ambient45=reflectedLight.indirectDiffuse;
 float value45=dot(ambient45,vec3(.30,.57,.13));
 vec3 cool45=value45*vec3(.67,.63,1.10);
 reflectedLight.indirectDiffuse=mix(ambient45,cool45,lee*.97);
 reflectedLight.directDiffuse*=vec3(1.17,1.05,.95)*(1.-.94*umbra45);
 vec3 eye45=normalize(vViewPosition);
 float rimLight=pow(max(0.,1.-abs(dot(normal45,eye45))),3.);
 float forward45=pow(max(0.,dot(-eye45,dir45)),6.);
 float spark=smoothstep(.42,.50,granular45)*.48;
 reflectedLight.directDiffuse+=dBeam*(spark+rim45*.48+rimLight*.066)*
   (forward45+.21)*sun45*smoothstep(-.08,.12,incidence)*(1.-umbra45);
`;function Ue(e,t){let n=Ee(),o=new $({vertexColors:!0});return o.defines={SCREEN_COUNT:n.length},o.name="적철빛 석영 모래",o.onBeforeCompile=r=>{r.uniforms.dSun={value:e.sun},r.uniforms.dBeam=e.solarRGB,r.uniforms.dTime=e.clock,r.uniforms.dScreens={value:n},r.uniforms.dBeamVisible=t,r.vertexShader=we+`varying vec3 vBed; varying vec2 vSlope;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),r.fragmentShader=Pe+r.fragmentShader.replace("#include <normal_fragment_maps>",Ie).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ne)},o.customProgramCacheKey=()=>"dune45-quartz-v1",o}function ke({root:e,light:t,random:n,low:o},r){let a=[],p=[],m=o?1210:2800,h=X(Ce);for(let M=0;M<m;M++){let F=M%7===0,_=n()<.51,C=_?9+n()*44:-19+n()*67,[T,s]=_?h(C):ee(C);a.push(_?C:T,s+.022,_?T:C),p.push(n(),n(),F?1:0,_?1:0)}let x=new z;x.setAttribute("position",new I(a,3)),x.setAttribute("launch",new I(p,4)),x.computeBoundingSphere(),x.boundingSphere.radius+=7;let c=new xe({uniforms:{time45:t.clock,ray45:{value:t.sun},beam45:t.solarRGB,visible45:r},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 launch;
   uniform float time45;
   uniform vec3 ray45;
   varying vec3 vSand;
   void main(){
    float fine=launch.z;
    float gust=sin(time45*1.74-position.z*.27-position.x*.22);
    float pulse=smoothstep(-.76,1.28,gust+.67*sin(time45*.72+position.x*.33));
    float age=fract(time45*mix(1.37,.58,fine)*(.72+launch.x*.76)+launch.y);
    float hop=4.*age*(1.-age);
    float glide=age*(.23+launch.x*1.78)*(1.+1.47*fine)*(.43+.68*pulse);
    vec3 p=position;
    p.x-=glide*(1.-.42*launch.w);
    p.z+=glide*(.29+.62*launch.w)+.075*hop*sin(launch.x*68.+age*7.);
    p.y+=hop*(.042+launch.x*(.26+.88*fine))*(.4+.6*pulse)-glide*.34;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec3 dir=normalize(p-cameraPosition);
    float shine=pow(max(0.,dot(dir,ray45)),7.);
    vSand=vec3(hop*(.07+.93*pulse)*smoothstep(.65,2.6,-mv.z),shine,fine);
    gl_PointSize=clamp((fine>.5?153.:7.)*(.65+launch.x)*projectionMatrix[1][1]/max(1.,-mv.z),1.,fine>.5?57.:2.45);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform vec3 ray45;
   uniform vec3 beam45;
   uniform float visible45;
   varying vec3 vSand;
   void main(){
    vec2 d=gl_PointCoord*2.-1.;
    float disk=max(0.,1.-dot(d,d));
    float day=smoothstep(-.105,.04,ray45.y);
    float sun=visible45*smoothstep(-.005,.06,ray45.y);
    vec3 colour=vec3(.24,.143,.105)*day+beam45*(.39+1.56*vSand.y)*sun;
    float alpha=disk*disk*vSand.x*(.3+.7*day)*mix(.71,.079,vSand.z);
    gl_FragColor=vec4(colour,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),y=new le(x,c);y.name="칼등을 넘는 모래",y.userData.noHorizon=!0,e.add(y);let S=!1;return x.setDrawRange(0,m),M=>{(S?M>.84:M<.74)&&(S=!S,x.setDrawRange(0,S?Math.round(m*.66):m))}}function ye(e){let t=new ue(0),n=Ue(e.light,t);Re(e,n),Le(e,n),De(e,n);let o=ke(e,t);return{height:ve,offset:4.4,photo:{x:-1.14,z:-11.4,az:174,pitch:-6.3,title:"바람을 가르는 붉은 등",first:!0},tick({quality:r,sun:a=e.light.sun}){if(o(r),a.y<=0||a.y>.16)t.value=a.y>0?1:0;else{let p=e.site?.horizon?.(Ge(a.z,a.x))??0;t.value=G(Ae(a.y)-p,-.00465,.00465)}}}}worldResult=ye(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
