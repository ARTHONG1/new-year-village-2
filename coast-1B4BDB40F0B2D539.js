/*dune45*/export function build(worldContext){let worldResult;
var z=G("BufferGeometry");var L=G("Color");var E=G("Float32BufferAttribute");var ne=G("IcosahedronGeometry");var ae=G("InstancedMesh");var se=G("MathUtils");var ce=G("Matrix4");var ie=G("Mesh");var Z=G("MeshLambertMaterial");var pe=G("Points");var le=G("ShaderMaterial");var xe=G("Uniform");var ue=G("Vector3");function G(e){return worldContext.T[e]}var{sin:C,cos:K,abs:R,max:V,min:I,exp:D,sqrt:Me,floor:H,atan2:_e,asin:Be}=Math,b=se.smoothstep,v=e=>e*e;function Q(e){let t=e.length-1;return n=>{let o=0;for(;o<t-1&&n>e[o+1][0];)o++;let r=e[o],a=e[o+1],x=e[V(0,o-1)],d=e[I(t,o+2)],f=a[0]-r[0],p=I(1,V(0,(n-r[0])/f)),c=p*(1-p),y=S=>r[S]+(a[S]-r[S])*p*p*(3-2*p)+f*c*((1-p)*(a[S]-x[S])/(a[0]-x[0])-p*(d[S]-r[S])/(d[0]-r[0]));return[y(1),y(2)]}}var me=Q([[-445,-33,-134],[-339,-25,-87],[-257,25,-49],[-181,29,-19],[-113,5,-11],[-71,9,-6.4],[-34,2,-2.5],[-13,-1.48,-.87],[-5,-.42,-.34],[0,0,0],[6,-.14,.31],[24,4.51,1.31],[40,5.45,2.46],[75,-9.3,5.4],[106,-14.8,8.76],[160,-6,15.5],[194,-17,18.3],[242,-60,7],[317,-102,-17],[389,-74,-55],[531,-92,-143]]);function $(e){let[t,n]=me(e),o=1-b(R(e),20,64);return[t+o*(.061*C(e*.67)+.018*C(e*2.86)),n+o*(.028*C(e*.58)+.009*C(e*2.57))]}function de(e,t){let n=Math.round(t/.538),o=n&1?1:-1,r=t-.538*n-.043*K(4.56*n),a=e-.36-.14*C(t*.57)-.105*o-.06*C(2.17*n)-r*.16*o,x=v(a/.112)+v(r/.196);return x>3?0:(.011*D(-v((x-1.12)*2))-.041*D(-1.6*x)-.013*D(-v(a/.079)-v((r+.1)/.081)))*(.76+.23*C(n*13.91))}function fe(e,t,n){let o=R(e),r=e>=0,a=b(o,1,74),x=r?.315+.077*a+.02*C(t*.037):.575-.018*C(t*.057),d=Me(v(e)+.0049)-.07,f=n-x*(d-.61*(1-D(-1.32*d))),p=b(o,12,175)*(2.25*C(.034*t+.009*e)+1.25*C(.054*t-.042*e)),c=(.085*C(t*.35+.08*e)+.027*C(.79*t-.4*e))*b(o,0,6)*(1-a),y=o<1.15&&R(t)<50?de(e,t)*(1-b(R(t),25,50)):0;return f+p+c+y}function Fe(e,t){let[n,o]=$(t);return fe(e-n,t,o)}function W(e,t,n,o,r=!1){let a=new ie(n,o);return a.name=t,a.castShadow=r,a.receiveShadow=r,e.add(a),a}function J(e,t,n,o){let r=new z;return r.setAttribute("position",new E(e,3)),r.setAttribute("color",new E(t,3)),r.setAttribute("uv",new E(n,2)),r.setIndex(o),r.computeVertexNormals(),r}function he(e,t,n,o,r,a,x,d,f){let p=J(r,a,x,d.concat(f)),c=new z;for(let[y,S]of Object.entries(p.attributes))c.setAttribute(y,S);p.setIndex(d),c.setIndex(f),W(e,t,p,o,!0),W(e,n,c,o).receiveShadow=!0}function Ge({root:e,low:t},n){let o=[],r=[],a=[],x=[],d=[],f=new L(14582349),p=new L(15769948);function c(g){let T=[g[0]];for(let[s,h,l]of g.slice(1)){let i=T.at(-1),u=t?l:h;for(let m=1;m<=u;m++)T.push(i+(s-i)*m/u)}return T}let y=c([0,[.16,3,2],[1.25,6,4],[9,14,10],[19,11,7],[33,7,5],[425,19,14]]),S=c([0,[.88,18,12],[1.25,3,2],[9,13,10],[19,9,6],[33,7,5],[425,19,14]]),M=[[404,298],[101,73],[24,18]].map(([g,T])=>c([-445,[-40,27,18],[-17,16,11],[17,g,T],[40,16,11],[531,44,30]]).map(s=>[s,...$(s)])),F,_=0;for(let g of[...y.slice(1).reverse().map(T=>-T),...S]){let T=R(g),s=M[g>=-.16&&g<=.88?0:T<=19?1:2],h=o.length/3;for(let[l,i,u]of s){let m=fe(g,l,u);o.push(i+g,m,l);let B=.28+.16*C(.106*l+.14*g)+.1*K(.29*g-.037*l),A=T<1.1?I(0,de(g,l))*(1-b(R(l),25,50)):0;f.setHex(14448451).lerp(p,B+.22*D(-.65*T)).multiplyScalar(1+A*4.2),r.push(f.r,f.g,f.b),a.push(g,1+A*11)}if(F){let l=0,i=0;for(;l<F.length-1||i<s.length-1;){let u=_+l,m=h+i,B=T<=27&&R(s[i][0])<=30&&R(F[l][0])<=30?x:d;i===s.length-1||l<F.length-1&&F[l+1][0]<=s[i+1][0]?(B.push(u,u+1,m),l++):(B.push(u,m+1,m),i++)}}F=s,_=h}he(e,"45 · 발자국이 난 모래 칼등","45 · 북쪽 오름과 남쪽 등",n,o,r,a,x,d)}var ge=[[3,6,-6],[7,5.4,-1],[12,6.45,-.7],[18,8.24,-.38],[26,13.2,.38],[34,21.8,.63],[41,28.5,-.7],[48,32,-2.85],[67,39,-10.3],[110,75,-33],[160,128,-54],[230,157,-91],[308,185,-138]],Se=[[0,110,14,[[26,1473,-128],[345,1490,-68],[495,1410,-21],[645,1394,17],[810,1406,43],[978,1350,94],[1152,1425,159],[1282,1468,131],[1480,1330,93],[1720,1360,29],[2060,1180,-130]]],[1,69,10,[[646,1034,-130],[886,971,-59],[1035,984,5],[1208,1070,68],[1426,1152,158],[1610,1140,109],[1914,1314,36],[2304,1250,-132]]],[1,66,9,[[868,747,-122],[1025,676,-77],[1191,652,-31],[1372,785,33],[1473,815,25],[1770,859,-43],[1970,781,-125]]],[0,95,12,[[-513,2443,-145],[-190,2431,-24],[53,2514,46],[267,2485,25],[475,2362,63],[706,2290,23],[961,2316,78],[1147,2255,122],[1305,2300,76],[1478,2198,97],[1921,2308,-136]]],[1,66,9,[[1540,796,-124],[1810,871,-18],[1970,918,40],[2139,1018,78],[2253,1151,119],[2476,1148,64],[2826,1089,-132]]],[0,59,8,[[-338,1903,-126],[-103,1821,-44],[116,1900,-8],[313,1898,41],[511,1815,18],[610,1745,26],[782,1784,-16],[1080,1763,-126]]],[1,65,8,[[175,300,-124],[386,229,-81],[559,295,-72],[695,288,-66],[848,351,-80],[1092,556,-126]]],[0,53,7,[[-80,432,-128],[167,352,-88],[333,386,-73],[541,402,-60],[741,512,-77],[957,434,-127]]],[1,56,8,[[20,495,-132],[195,558,-85],[407,673,-59],[540,647,-71],[736,736,-73],[878,918,-128]]],[0,86,11,[[280,-74,-133],[400,-95,-49],[533,-157,3],[662,-167,23],[811,-215,4],[977,-172,-48],[1204,-142,-134]]],[1,59,9,[[-533,558,-128],[-386,605,-65],[-243,660,2],[-158,663,22],[4,738,-14],[179,702,-62],[450,814,-132]]],[0,75,9,[[522,142,-129],[831,182,-48],[1031,125,16],[1209,141,45],[1434,18,67],[1663,-51,38],[2096,95,-127]]],[1,85,9,[[-1608,1390,-123],[-1275,1344,13],[-1026,1378,68],[-798,1247,23],[-496,1256,-24],[-157,1422,36],[74,1396,65],[405,1388,28],[778,1549,56],[1241,1524,-134]]],[0,69,9,[[347,-1252,-126],[677,-1175,-26],[964,-1231,11],[1220,-1115,53],[1399,-1026,67],[1666,-964,4],[2038,-1075,-139]]],[1,122,9,[[-2585,-1280,-123],[-2258,-1400,-21],[-1957,-1521,31],[-1530,-1625,4],[-1283,-1764,48],[-893,-1937,66],[-584,-1922,88],[-382,-2013,60],[-99,-2024,34],[140,-2179,42],[392,-2202,12],[747,-2144,51],[1188,-2070,47],[1572,-1890,-14],[1882,-1917,-132]]],[0,75,8,[[-2132,-928,-128],[-1949,-810,55],[-1723,-701,36],[-1525,-740,-13],[-1267,-633,-41],[-1076,-675,-132]]],[0,67,9,[[-2084,1538,-128],[-1567,1448,41],[-1170,1530,24],[-852,1436,-41],[-651,1547,-127]]]];function Ae({root:e,low:t},n){let o=new L,r=new L(15899221);function a(x,d,f,p,c){let y=[],S=[],M=[],F=[],_=[],g=Q(p),T=p.at(-1)[0]-p[0][0],s=c===0;if(t){let h=c<6;d=Math.ceil(d*(h?.7:.61)),f=Math.ceil(f*(h?.68:.6))}for(let h of[-1,1]){let l=h===1==!!x;for(let i=0;i<=d;i++){let u=i/d,m=p[0][0]+(s?u*.17+u**3.85*.83:u)*T,[B,A]=g(m),w=x?h>0:h<0,ee=(w?.604:.365)*(1+.062*C(m*.012+c)),Te=V(2,A+(s?4+I(135,m*.55):148))/ee;for(let N=0;N<=f;N++){let P=(N/f)**1.48,U=P*Te,k=y.length/3,te=C((s?.17:.012)*m+2.81*c+h*P*2.5),X=B+h*U*(1+(.035+.052*P)*te),oe=A-ee*U*(1+(w?.028:.134)*(P-.5));if(y.push(x?m:X,oe,x?X:m),S.push(w?-U:U,s?1:.65),o.setHex(14183737).lerp(r,.26+.12*te+.13*C(.018*m+c*2.52)+.19*P),M.push(o.r,o.g,o.b),N&&i){let j=k-f-2,O=j+1,q=k-1,re=s&&m<43&&v(m)+v(X)+v(oe)<2809?_:F;l?re.push(j,O,q,O,k,q):re.push(j,q,O,O,q,k)}}}}s?he(e,"45 · 동남쪽 바람 혀","45 · 골짜기로 드는 사면",n,y,M,S,_,F):W(e,`별사구 · ${c}`,J(y,M,S,F),n)}a(1,138,16,ge,0),Se.forEach(([x,d,f,p],c)=>a(x,d,f,p,c+1))}var Y=e=>-552+88*C(.0047*e)+42*C(.009*e+.4);function ve(e,t){return-95+.003*e+1.26*C(.013*e+.004*t)*K(.009*t)-1.35*D(-v((t-Y(e))/42))}function Re({root:e,random:t,low:n},o){let r=[],a=[],x=[],d=[],f=new L,p=new L(10057825),c=n?42:74;for(let s=0;s<=c;s++)for(let h=0;h<=c;h++){let l=3070*(2*h/c-1),i=2790*(2*s/c-1),u=s*(c+1)+h,m=D(-v((i-Y(l))/115));r.push(l,ve(l,i),i),a.push(600,0),f.setHex(14001266).lerp(p,m*.68).multiplyScalar(.91+t()*.17),x.push(f.r,f.g,f.b),h&&s&&d.push(u-c-2,u-1,u,u-c-2,u,u-c-1)}W(e,"차우하프 · 옅은 충적 평원",J(r,x,a,d),o);function y(s,h){let l=(1+s/3070)*c*.5,i=(1+h/2790)*c*.5,u=l-H(l),m=i-H(i),B=H(l)+(c+1)*H(i),A=w=>r[(B+w)*3+1];return A(0)*(1-V(u,m))+A(c+2)*I(u,m)+A(u>m?1:c+1)*R(u-m)}let S=n?91:196,M=n?3:4,F=new Z,_=new ae(new ne(1),F,S*M),g=new ce,T=(s,h,l,i,u,m,B)=>{g.makeScale(u,m,u*.84).setPosition(h,l,i),_.setMatrixAt(s,g),_.setColorAt(s,f.setHex(B))};for(let s=0;s<S;s++){let h=(t()-.5)*2690,l=s%3===0?-330+930*t():Y(h)+(t()-.5)*198,i=1.9+t()**2*5.4,u=y(h,l),m=t()>.3?6312245:4601131;T(s*M,h,u+i*.32,l,.114*i,i*.53,4469031);for(let B=0;B<M-1;B++){let A=B*(n?3.07:2.09)+s*.7;T(s*M+B+1,h+i*.31*K(A),u+i*(.62+.27*t()),l+i*.31*C(A),(.36+.32*t())*i,i*.28,m)}}_.name="건천의 가시나무",e.add(_)}function Le(){let e=[];for(let[t,n]of[[me,[-370,-257,-181,-34,75,194,317,470]],[Q(Se[0][3]),[220,495,810,978,1152,1282,1480,1720,2030]]]){let o;for(let r of n){let[a,x]=t(r),d=new ue(a,x,r);o&&e.push(o,d),o=d}}return e}var be=`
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
`,De=`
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
`,Ee=`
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
`,we=`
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
`;function Pe(e,t){let n=Le(),o=new Z({vertexColors:!0});return o.defines={SCREEN_COUNT:n.length},o.name="적철빛 석영 모래",o.onBeforeCompile=r=>{r.uniforms.dSun={value:e.sun},r.uniforms.dBeam=e.solarRGB,r.uniforms.dTime=e.clock,r.uniforms.dScreens={value:n},r.uniforms.dBeamVisible=t,r.vertexShader=be+`varying vec3 vBed; varying vec2 vSlope;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBed=position; vSlope=uv; vShadow45=crossing45(position);`),r.fragmentShader=De+r.fragmentShader.replace("#include <normal_fragment_maps>",Ee).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+we)},o.customProgramCacheKey=()=>"dune45-quartz-v1",o}function Ie({root:e,light:t,random:n,low:o},r){let a=[],x=[],d=o?1210:2800,f=Q(ge);for(let M=0;M<d;M++){let F=M%7===0,_=n()<.51,g=_?9+n()*44:-19+n()*67,[T,s]=_?f(g):$(g);a.push(_?g:T,s+.022,_?T:g),x.push(n(),n(),F?1:0,_?1:0)}let p=new z;p.setAttribute("position",new E(a,3)),p.setAttribute("launch",new E(x,4)),p.computeBoundingSphere(),p.boundingSphere.radius+=7;let c=new le({uniforms:{time45:t.clock,ray45:{value:t.sun},beam45:t.solarRGB,visible45:r},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),y=new pe(p,c);y.name="칼등을 넘는 모래",y.userData.noHorizon=!0,e.add(y);let S=!1;return p.setDrawRange(0,d),M=>{(S?M>.84:M<.74)&&(S=!S,p.setDrawRange(0,S?Math.round(d*.66):d))}}function Ce(e){let t=new xe(0),n=Pe(e.light,t);Ge(e,n),Ae(e,n),Re(e,n);let o=Ie(e,t);return{height:Fe,offset:4.4,photo:{x:-1.14,z:-11.4,az:174,pitch:-6.3,title:"바람을 가르는 붉은 등",first:!0},tick({quality:r,sun:a=e.light.sun}){if(o(r),a.y<=0||a.y>.16)t.value=a.y>0?1:0;else{let x=e.site?.horizon?.(_e(a.z,a.x))??0;t.value=b(Be(a.y)-x,-.00465,.00465)}}}}worldResult=Ce(worldContext);worldResult.schedule={dawn:1798775291443,rise:1798776731443,contact:1798777487521,full:1798777636653,end:1798777991196};
return worldResult}
