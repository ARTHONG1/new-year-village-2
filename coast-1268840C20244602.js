/*bromo*/export function build(worldContext){let worldResult;
var ht=Object.defineProperty;var gt=(e,t,o)=>t in e?ht(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Se=(e,t,o)=>gt(e,typeof t!="symbol"?t+"":t,o);var Ve=z("BoxGeometry");var We=z("BufferAttribute"),je=z("BufferGeometry");var ee=z("Color");var Ke=z("Data3DTexture");var Xe=z("DataTexture");var ce=z("DoubleSide");var $e=z("Float32BufferAttribute");var Qe=z("Frustum");var Ae=z("LinearFilter");var Ze=z("Matrix4");var Ge=z("Mesh");var se=z("MeshLambertMaterial");var Ye=z("PlaneGeometry");var Je=z("RGFormat");var et=z("RedFormat");var tt=z("RepeatWrapping");var ot=z("ShaderMaterial");var De=z("Vector2"),te=z("Vector3");function z(e){return worldContext.T[e]}var N=Math.PI/180,$=2*Math.PI,D=(e,t,o)=>e+o*(t-e),ge=e=>Math.max(0,Math.min(e,1)),V=e=>Math.exp(-e*e);function T(e,t,o){let a=ge((o-e)/(t-e));return a*a*(3-2*a)}function oe(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:D(t[o-1],t[o+1],ge((e-t[o-2])/(t[o]-t[o-2])))}function xe(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Le(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),a=Math.imul(o^o>>>14,2146121005);return(Math.imul(a^a>>>15,2221713035)>>>0)/2147483648-1}function _(e,t){let o=Math.floor(e),a=Math.floor(t),s=T(o,o+1,e),c=T(a,a+1,t);return D(D(Le(o,a),Le(o+1,a),s),D(Le(o,a+1),Le(o+1,a+1),s),c)}var q=(e,t=e,o=0,a=1)=>new ee(e).lerp(new ee(t),ge(o)).multiplyScalar(a),I=class{constructor(){Se(this,"p",[]);Se(this,"c",[]);Se(this,"f",[]);Se(this,"data",[])}v(t,o,a,s,c){let r=this.p.length/3;return this.p.push(t,o,a),typeof s=="number"&&(s=new ee(s)),this.c.push(s.r,s.g,s.b),c!==void 0&&this.data.push(c),r}patch(t,o,a,s=!1){let c=t+1;for(let r=0;r<=o;r++)for(let f=0;f<=t;f++){if(a(f/t,r/o,f,r),!f||!r)continue;let d=this.p.length/3-1,n=d-(s?1:c),u=d-(s?c:1);this.f.push(d,n,u,n,d-c-1,u)}}pole(t,o,a,s,c,r=5,f=!1){let d=new te(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),n=Math.abs(d.z)<.91?new te(0,0,1):new te(1,0,0);n.cross(d).normalize();let u=new te().crossVectors(d,n),p=this.p.length/3;for(let x=0;x<r;x++){let M=$*x/r,i=Math.cos(M),g=Math.sin(M),m=n.x*i+u.x*g,b=n.y*i+u.y*g,y=n.z*i+u.z*g,C=this.v(t[0]+m*a,t[1]+b*a,t[2]+y*a,c);this.v(o[0]+m*s,o[1]+b*s,o[2]+y*s,c);let F=p+2*((x+1)%r);this.f.push(C,F,C+1),s>0&&this.f.push(F,F+1,C+1),f&&x>0&&x+1<r&&this.f.push(p,F,C,p+1,C+1,F+1)}}mesh(t,o,a,s=!1){let c=new je,r=(n,u,p)=>c.setAttribute(n,new $e(u,p));r("position",this.p,3),r("color",this.c,3),this.data.length&&r("field",this.data,1),c.setIndex(this.f),c.computeVertexNormals();let f=c.attributes.normal;for(let n=0;n<f.count;n++)f.getX(n)===0&&f.getY(n)===0&&f.getZ(n)===0&&f.setXYZ(n,0,1,0);let d=new Ge(c,a??new se({vertexColors:!0,side:ce}));return d.name=o,d.receiveShadow=d.castShadow=s,t.add(d),d}},yt=`
  float mottledHash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x+q.y)*q.z);
  }
  float marble(vec2 p) {
    vec2 u = fract(p), i = floor(p); u = u*u*(3.-2.*u);
    return mix(mix(mottledHash(i),mottledHash(i+vec2(1.,0.)),u.x),
               mix(mottledHash(i+vec2(0.,1.)),mottledHash(i+1.),u.x),u.y);
  }
  float grit(vec2 p) {
    float w = max(length(dFdx(p)),length(dFdy(p)));
    return (marble(p)-.5) * (1.-smoothstep(.4,1.35,w));
  }
`;function ie(e,t,{field:o=!1,surface:a="",motion:s="",uniforms:c={},declarations:r=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=f=>{Object.assign(f.uniforms,c);let d=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${r}
`;f.vertexShader=d+(o?`attribute float field;
`:"")+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${s}`),f.fragmentShader=d+yt+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}`)},e}function be(){return ie(new se({vertexColors:!0,side:ce}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{min:rt,max:Pe,abs:Ee,hypot:nt,sin:we,cos:Ct,PI:Me}=Math,re=-89,Q=153;function H(e){if(e>9){let t=(e-9)/138;return 72*t-5.3*we(4*Me*t)+2.9*we(7*Me*t)}if(e<-12){let t=(-e-12)/71;return-3-77*t+5*we(4*Me*t)-3*we(2*Me*t)}return(e-9)/7}function ye(e,t,o){return Ee(e-t)<o?.5+.5*Ct(Me*(e-t)/o):0}var Y=e=>3.4+10.9*ye(e,-2,26)+4.4*ye(e,-13,11)+5.4*ye(e,-47,10)+6.2*ye(e,-83,11)+5*ye(e,69,12)+6.6*ye(e,147,13);function at(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&-t>=re&&-t<=Q&&Ee(e-H(-t))<=Y(-t)+1e-7}function Tt(e,t,o){let a=Pe(1,Math.ceil(nt(t,o)/.16));t/=a,o/=a;for(let s=0;s<a;s++){let c=rt(Q,Pe(re,-e.z-o)),r=e.x+t,f=r-H(c),d=Math.sign(f);if(Ee(f)>Y(c)){let n=-e.z,u=x=>H(x)+d*Y(x),p=(u(n+.05)-u(n-.05))*10;c=rt(Q,Pe(re,n+(p*(r-u(n))-o)/(1+p*p))),r=H(c)+d*Y(c)}e.x=r,e.z=-c}}function st(e,t,o,a){let s=Math.ceil(nt(o,a)/.14);for(let c=1;c<=s;c++)if(!at(e+o*c/s,t+a*c/s))return(c-1)/s;return 1}var ct={valid:at,move:Tt,sight:st},ve=[[-83,"서쪽 모래 바다",177,-6],[-47,"바톡 침식골",183,-5],[-11.6,"분화구 포토존",181.4,-5.8],[0,"일출 전망점",109.2,1],[69,"운해 마루",182,-6],[147,"페난자칸 전망대",185,-7]].map(([e,t,o,a])=>({x:e===0?0:e===-11.6?-3.45:H(e),z:-e,az:o,pitch:a,title:t}));function Ie(e,t){let o=[],a=Math.sign(e.z-t.z),s=(c,r)=>o.push({x:c,z:r});if(Math.abs(t.z-e.z)>1||st(e.x,e.z,t.x-e.x,t.z-e.z)<1){Math.abs(e.x-H(-e.z))>1.5&&s(H(-e.z),e.z);for(let c=-e.z+a*1.5;a&&a*(c+t.z)<0;c+=a*1.5)s(H(c),-c);Math.abs(t.x-H(-t.z))>1.5&&s(H(-t.z),t.z)}return s(t.x,t.z),o}var{sin:G,cos:W,tan:_e,abs:Ne,min:Z,max:Fe,hypot:ze,pow:St}=Math,X=3.24,bt=2606.65,pe=(e,t=X)=>1.65+(e-bt)/t,ke=(e,t)=>2124+8*_(e/760,t/530)+3*_(e/142,t/184)+9*G(t*.0019+e*.001)+14*T(1200,3300,-e)-637*T(4300,6120,e),it=(e,t,o)=>D(2112,o,T(153,368,ze(e-459,.84*(t-2816))));function Mt({root:e,low:t}){let o=new I,a=new I,s=[0,2429,54,2426,86,2431,108,2436,153,2413,222,2371,305,2312,410,2243,500,2194,596,2145,768,2110,930,2086];a.patch(t?154:264,t?29:47,(d,n)=>{let u=(d-.5)*$,p=u-.35*G(u),x=G(p),M=W(p),i=930*(.53*n+.47*n*n),g=i/470,b=11*(p+.047*G(3*p+1.6*g)+.026*G(7*p+1.1*g)+.011*G(16*p-2.4*g))+.49*G(6*p+2*g)+.2*G(8*p+4*g),y=Ne(W(b)),C=.51*T(535,165,i),F=V((y-C)/(.12+.075*g)),h=St(y,.83),S=.5+.5*W(4*b+2.3*G(7*p+g)),l=T(99,330,i)*T(818,533,i),v=_(41*x+1.7*g,41*M-1.9*g),R=i*(1+.079*G(3*p+1.1)+.053*G(5*p)+.037*_(4*x+g,M*6)+.068*(h-.5)*l),B=-294+R*x,A=2974-R*M,L=F*l,P=V(y*2.3)*T(395,602,i)*T(831,631,i),w=T(155,534,i)*T(824,628,i)*(12-15*M-9*x),k=Z(2440,oe(i,s)+w-L*(13+5*v)+P*6+(6*G(4*p)+4*G(9*p))*T(31,109,i)*T(200,120,i)+l*(44*(h-.56)+11*(S-.5)+6*v)+4*_(B*.02,A*.021)),E=.51+.37*_(.012*B,.012*A)-.43*l*h+.17*G(3*p),U=q(8804156,5003315,E,.69+.21*v+.52*h).lerp(new ee(3156018),(.74-.67*h)*l).lerp(new ee(12753253),.32*S*h*l+.46*P).lerp(new ee(2697520),.48*L);a.v(B/X,pe(it(B,A,k)),A/X,U,-1-l*S)},!0);let c=[0,2141,105,2154,163,2196,207,2240,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],r=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];o.patch(t?145:228,t?34:51,(d,n)=>{let u=$*(d-.5),p=G(u),x=W(u),M=oe(n,r),i=T(50,267,M)*T(760,293,M),g=T(.72,-1,x+.37*p),m=.88*_(7*p,6*x)+.36*_(19*p,19*x),b=30*u+.021*M+2.5*G(4*u+M*.002),y=.65*G(b)+.45*G(2.4*b)+.54*_(31*p+M*.004,34*x),C=T(319,468,M)*T(1210,794,M),F=oe(u/N,[-180,500,-135,485,-90,290,-45,230,0,215,45,230,90,245,135,410,180,500]),S=(M+(F-281)*Z(1,M/281)*T(1170,286,M))*(1+.026*G(3*u+.82)+.037*m+.012*C*y),l=328+S*p,v=3788-S*x,R=i*(-35+g*91+12*m+5*G(12*u)),B=T(312,498,M)*T(1064,569,M)*(53*G(3*u+1.7)+19*m),A=M+9*m+4*G(8*u)+5*y,L=V((A-253)/13)+.72*V((A-322)/16),P=V((A-234)/12)+.65*V((A-349)/16),w=T(327,210,M)*T(85,204,M)*y,k=Z(2398,oe(M,c)+R+B+(10*y+7*m)*C+6*w+5*_(l*.047,v*.04)+8*L-6*P),E=T(327,176,M),U=_(l*.018,v*.016)+.25*y,j=q(5720392,14204057,.54+.28*U+.14*m,.8+.23*C*y).lerp(new ee(14997136),E*ge(.49+.51*U)).lerp(new ee(4340036),.72*T(252,140,M)+.48*P).lerp(new ee(15650696),L*ge(.32+.27*U));o.v(l/X,pe(it(l,v,k)),v/X,j,i+C*.46)},!0);let f=ie(new se({vertexColors:!0,side:ce}),"bromo-scree-v1",{field:!0,surface:`
      vec2 p = vStoneP.xz;
      vec2 q = p - (vField < 0. ? vec2(-90.74,917.9) : vec2(101.23,1169.14));
      float erosion = vField < 0. ? -1.-vField : vField;
      vec2 run = q * (98. / max(10.,length(q)) + .035);
      run += .75*grit(p*.052);
      float bars = grit(run + grit(p*.16))+.5*grit(2.7*run);
      float gritA = grit(.77*p)+.55*grit(p*2.24);
      float rind = grit(vec2(p.x*.048+p.y*.059, vStoneP.y*.87+.19*bars));
      float beds = grit(vec2(dot(p,vec2(.06,.042)),vStoneP.y*.45+bars*.24));
      diffuseColor.rgb *= 1. + (.38*bars+.34*rind)*erosion+.32*gritA;
      diffuseColor.rgb *= 1. + (vField < 0. ? .16 : .55)*beds;
      // Diffuse skylight catches exposed facets even before the direct beam clears the rim.
      diffuseColor.rgb *= (vField < 0. ? 1.08 : 1.26) * (1.+.17*dot(normalize(inverseTransformDirection(normalize(vNormal),viewMatrix)),vec3(.75,.5,.4)));
    `});a.mesh(e,"바톡 · 방사상 침식곡",f),o.mesh(e,"브로모 · 북벽과 유황 화구",f)}function vt({root:e,low:t}){let o=new I,a=new I,s=new I,c=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];o.patch(t?126:192,t?25:38,(i,g)=>{let m=D(-3800,2500,i),b=D(3170,6410,g),y=_(m*.007+2.4*g,b*.0027)+.45*_(m*.023+b*.012,b*.005),C=g+.059*y+.07*W(m*.0037),F=T(.07,.36,C)*T(1,.55,C),h=V((m+877)/726)*V((b-4574)/695),S=ze((m+1125)/710,(b-4519)/646),l=T(382,789,ze((m-328)*.81,b-3788)),v=2068+(oe(m,c)-2068+44*y)*F*l+h*(98*V((S-.79)/.17)-232*V(S/.59)),R=q(4603202,12489838,.44+.32*y+.18*F).lerp(new ee(4347449),T(1200,2320,-m)*.8);o.v(m/X,pe(v),b/X,R)});let r=187.7*N,f=G(r),d=-W(r),n=X,u=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];a.patch(t?106:172,t?22:35,(i,g)=>{let m=(i-.5)*$,b=G(m),y=W(m),C=9340*g**1.52,F=22430-C*y,h=b*C*(1+.086*G(3*m)+.078*G(5*m+.4)),S=f*F-d*h,l=d*F+f*h,v=.65*G(17*m+C*9e-4)+.36*G(38*m)+_(S*.003,l*.003),R=Ne(G(12*m+1.4*G(3*m)+C*6e-4)),B=T(90,720,C)*T(5280,2110,C),A=oe(C,u)+B*(55*(R-.61)+24*v)+T(260,1580,C)*(28*v+33*G(m*7)+139*_(59e-5*S,53e-5*l));a.v(S/n,pe(A-(S*S+l*l)/147e5,n),l/n,q(2503758,9667198,.23+.24*v+.21*T(2500,3450,A)+.17*R*B))});for(let i=0;i<3;i++){let g=[[66,157],[70,228],[122,269]][i];s.patch(t?106:170,t?6:10,(m,b)=>{let y=D(...g,m),C=G(y*N),F=-W(y*N),h=_(43*C+2*b,43*F)+.54*_(98*C-b*4,F*92)+.26*_(261*C,261*F),S=i===0?-1.42+1.57*V((y-95.32)/4.13)+1.105*V((y-101.43)/2.18)+.17*h:i===1?-2.2+1.05*V((y-82)/9)+1.97*V((y-141)/11)+.41*h:oe(y,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*h,l=[2970,2340,2040][i]+91*h+611*(b-.61),v=(b-.61-.051*h)**2*(18+3*h)+.17*h,R=S-v-7*T(.06,0,Z(m,1-m)),B=q(2505300,7626853,.35+.26*h,.75+.33*b);s.v(l*C,1.65+l*_e(R*N),l*F,B)},!0)}s.patch(t?80:127,t?8:13,(i,g)=>{let m=D(199,344,i),b=G(m*N),y=-W(m*N),C=_(19*b+g*2.8,21*y)+.49*_(57*b-3*g,55*y+g),F=1150+875*g+85*C+126*G(m*.216),h=oe(m,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*C,S=T(0,.61,g+.063*C)*T(1,.72,g);s.v(F*b,D(-229,1.65+F*_e(h*N),S),F*y,q(1783606,6713684,.39+.34*C))},!0);let p=be();o.mesh(e,"위도다렌 · 오래된 화구",p);let x=be(),M=x.onBeforeCompile;x.customProgramCacheKey=()=>"tengger-semeru",x.onBeforeCompile=i=>{M(i),i.vertexShader=i.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .392;
      #endif`)},a.mesh(e,"스메루 · 22 km 너머",x),s.mesh(e,"이양·라웅과 남쪽 안부",p)}function Ft({root:e,low:t}){let o=new I,a=new I,s=new I,c=xe(3804);o.patch(t?48:66,t?39:52,(n,u)=>{let p=D(-6800,6400,n),x=D(-5200,7760,u),M=ke(p,x),i=.52+.33*_(.004*p,.0025*x)+.18*_(p*.022,x*.017);o.v(p/X,pe(M),x/X,q(6050126,11440512,i))});let r=ie(new se({vertexColors:!0}),"bromo-plain-v1",{surface:`
      vec2 p = vStoneP.xz;
      float lane = grit(.04*p+vec2(0.,3.*grit(p*.009)));
      float fan = grit(vec2(p.x*.009,p.y*.042+lane*.47))+.64*grit(p*.13)+.41*grit(.33*p);
      // Aeolian bands across the basin, cut by braided seasonal channels.
      vec2 wash=p*vec2(.004,.013);
      float bank=grit(wash+lane*.3)+.33*grit(.028*p)+.085*fan;
      float runnel=1.-smoothstep(.006,.06,abs(bank));
      float dune=grit(vec2(p.x*.024,p.y*.24+bank*3.));
      diffuseColor.rgb *= .98 + .42*fan+.21*lane+.19*dune-.21*runnel;
      diffuseColor.rgb += vec3(.03,.022,.014)*smoothstep(.15,.37,bank);
    `});o.mesh(e,"라웃 파시르 · 모래바다",r);for(let n=0;n<(t?8:14);n++){let u=41*c()-24,p=n%3===1;a.patch(t?44:72,1,(x,M)=>{let i=(p?1180:3390)*(1-x)+395*x+121*G(5*x)+u*G(7*x)+3*M+3*n,g=(p?690:1740)*(1-x)+2825*x+73*G(9*x+n*.04)+6*M+8*n;a.v(i/X,pe(ke(i,g)+2.1+c()),g/X,n%3?5851201:12426621)},!0)}a.mesh(e,"모래에 남은 타이어 자국");let f=ke(459,2816)+3;function d(n,u,p,x,M,i,g,m=1){s.patch(4,1,(b,y)=>{let C=b*$+Math.PI*.25,F=y?m:1;s.v((459+n+p*W(C)*F*.707)/X,pe(f+M+y*i),(2816+u+x*G(C)*F*.707)/X,g)})}d(0,0,124,164,-13,13,4801088),d(0,0,124,164,0,.1,9799032,0);for(let n of[-1,1])d(61*n,0,3,162,0,4,3748659),d(0,81*n,124,3,0,4,3748659),d(10*n,-80,8,9,0,14,6377540,.37);for(let n=0;n<10;n++){let u=(n%2?1:-1)*36,p=(n>>1)*31-61;d(u,p,12,12,0,6,5585713);for(let x=0;x<(n===6?6:2);x++)d(u,p,23-3*x,21-3*x,6+4*x,6,2433830,.42)}s.mesh(e,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function _t({root:e,low:t,light:o}){let a=new I,s=new I,c=new I,r=xe(1177),f=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],d=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function n(i,g,m){let b=G(g*N),y=-W(g*N),C=_(21*b+1.4*m,23*y-m)+.46*_(57*b,57*y+3*m)+.21*_(b*103,y*103),F=(i?945:1450)+(i?670:810)*m+125*C+113*G(8*g*N),h=oe(g,i?f:d),S=m-.53+.11*C+.05*G(g*.58),l=h-(S<0?26:11)*S*S+.42*C-.33*W(g*.21+2*m)-17*T(10,0,Z(g-63,160-g));return[b*F,1.65+_e(l*N)*F,F*y,C]}for(let i=0;i<2;i++)a.patch(t?114:180,t?11:19,(g,m)=>{let[b,y,C,F]=n(i,D(63,160,g),m),h=_(.025*b,.025*C)+.34*_(.046*b,.046*C);a.v(b,y,C,q(i?1848373:2569546,i?7763532:6903890,.34+.22*F+.29*h,.72+.47*m))},!0);let u=[7439183,9729874,5588281,5267004,10197086,5851186];for(let i=0;i<(t?46:94);i++){let g=106+r()*24,m=.27+r()*.29,b=.41+r()*1.45,y=u[i%6];s.patch(3,4,(C,F)=>{let[h,S,l]=n(1,g+b*(C+.11*F),m+.075*F);s.v(h,S+2.4,l,q(y,5065259,.13+.11*W(4*$*C),.74+.16*W(2*$*F)))},!0)}for(let i=0;i<(t?54:104);i++){let g=114+11*r(),[m,b,y]=n(1,g,.46+.085*G(.74*g)+.093*r()),C=1.45+2.3*r(),F=b+2.2,h=[6835e3,13679e3,10309174,5721673,6505020][i%5],S=c.v(m,F+C*.75,y,h);for(let l=0;l<4;l++){let v=m+(l>1?1:-1)*C,R=y+(l===0||l===3?1:-1)*C*.67;c.v(v,F,R,h),c.v(v,F-4,R,4340534);let B=S+1+l*2,A=S+1+(l+1)%4*2;c.f.push(S,B,A,B,A,B+1,B+1,A,A+1)}}a.mesh(e,"깔데라 동쪽 벼랑 · 겹능선",be()),s.mesh(e,"능선 밭뙈기"),c.mesh(e,"점점이 흩어진 동쪽 지붕");let p=new I;for(let i=0;i<2;i++)p.patch(t?52:76,4,(g,m)=>{let b=D(75,148,g)*N,y=G(b),C=-W(b),F=_(33*y+i,C*33+m*.5)+.36*_(95*y,94*C+m),h=(i?1540:2080)+m*190+57*F,S=(i?-4.69:-1.77)+.53*F+.27*G(12*b+2*i)+(.34+.24*F)*(m-.5),l=1.65+h*_e(S*N),v=T(0,.15,Z(g,1-g))*G(m*Math.PI)*(.45+.36*_(12*y+4*i,C*11));p.v(y*h,l,C*h,16769736,v)},!0);let x=ie(new se({transparent:!0,vertexColors:!0,side:ce,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:o.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});x.forceSinglePass=!0;let M=p.mesh(e,"동녘 골짜기에 고인 운무",x);M.userData.noHorizon=!0}function Bt({root:e,low:t}){let o=new I,a=[740,1120,1620,2140,2760,3900],s=[[2521,2458,2440,2366,2108,2038],[2418,2334,2216,2087,1992,1972],[2520,2467,2331,2238,2065,1793],[2558,2387,2205,2082,2019,1780],[2506,2468,2400,2159,1898,1818],[2573,2497,2198,2219,2169,1841],[2630,2396,2406,2180,2132,1827],[2617,2522,2488,2381,2149,1983],[2564,2635,2501,2410,2268,2083],[2628,2692,2633,2463,2432,2105],[2658,2707,2679,2562,2523,2093],[2691,2705,2606,2557,2379,2299],[2659,2670,2586,2525,2354,2249],[2585,2469,2697,2558,2486,2151],[2455,2345,2683,2646,2505,2208],[2371,2296,2508,2663,2436,2382],[2303,2280,2277,2502,2230,2202]];o.patch(t?104:176,t?17:26,(c,r)=>{let f=D(280,440,c)*N,d=G(f),n=-W(f),u=D(688,3900,.68*r+.32*r*r),p=u*d,x=u*n,M=Z(15,Math.floor(16*c)),i=[];for(let y=0;y<a.length;y++)i.push(a[y],D(s[M][y],s[M+1][y],16*c-M));let g=_(d*29+r*4,n*29-r*2)+.5*_(p*.009,x*.009)+.21*_(p*.021,x*.021),m=oe(u,i)+45*g,b=T(0,.088,r)*T(0,.088,Z(c,1-c));o.v(p/X,D(-202,pe(m),b),x/X,q(1650482,7766087,.35+.28*g+.17*_(p*.035,x*.035)))},!0),o.patch(t?90:144,t?7:11,(c,r)=>{let f=D(255,454,c)*N,d=G(f),n=-W(f),u=_(21*d+r,21*n)+.42*_(d*67+r*4,n*67)+.24*_(d*138,n*138),p=1050+1260*r+75*u,x=1.05*G(5*f)-1.8+1.12*u,M=1.65+p*_e(N*(x-17*(r-.63)**2));o.v(p*d,D(-278,M,T(0,.1,Z(c,1-c))),p*n,q(2569544,5529176,.47+.32*u))},!0),o.mesh(e,"페난자칸 · 북사면 깊은 골",be())}function At(e,t){let o=new Uint8Array(t*t),a=t/4608;for(let{geometry:c}of e){let r=c.attributes.position.array,f=c.index.array;for(let d=0;d<f.length;d+=3){let n=3*f[d],u=3*f[d+1],p=3*f[d+2],x=(r[n]+2304)*a-.5,M=(r[n+2]+1728)*a-.5,i=(r[u]-r[n])*a,g=(r[u+2]-r[n+2])*a,m=(r[p]-r[n])*a,b=(r[p+2]-r[n+2])*a,y=i*b-m*g;if(Ne(y)<1e-7)continue;let C=Fe(0,Math.ceil(x+Z(0,i,m))),F=Z(t-1,x+Fe(0,i,m)),h=Fe(0,Math.ceil(M+Z(0,g,b))),S=Z(t-1,M+Fe(0,g,b));for(let l=h;l<=S;l++)for(let v=C;v<=F;v++){let R=((v-x)*b-(l-M)*m)/y,B=(i*(l-M)-g*(v-x))/y;if(R<0||B<0||R+B>1)continue;let A=r[n+1]+R*(r[u+1]-r[n+1])+B*(r[p+1]-r[n+1]),L=v+l*t;o[L]=Fe(o[L],Z(255,Math.round((A+220)*.7)))}}}let s=new Xe(o,t,t,et);return s.magFilter=s.minFilter=Ae,s.needsUpdate=!0,s}function Gt(e,t,o){let a=At(e,o?512:896),s=new te().copy(t.sun),c=o?15:23;for(let r of new Set(e.map(f=>f.material))){let f=r.onBeforeCompile,d=r.customProgramCacheKey();r.reliefHeight=a,r.customProgramCacheKey=()=>d+":tengger:"+c,r.onBeforeCompile=function(n,u){f.call(this,n,u),n.uniforms.tenggerHeight={value:a},n.uniforms.tenggerSun={value:s},n.vertexShader=`
        uniform sampler2D tenggerHeight;
        uniform vec3 tenggerSun;
        varying float vTenggerLight;
        float tenggerLight(vec3 p) {
          if(tenggerSun.y < -.05 || p.y > 125.) return 1.;
          vec3 ray=tenggerSun/max(.1,length(tenggerSun.xz));
          float exposure=1.;
          float d=${o?"14.":"8."};
          for(int i=0;i<${c};i++) {
            vec3 q=p+d*ray;
            vec2 uv=(q.xz+vec2(2304.,1728.))/4608.;
            if(q.y>145. || any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) break;
            float h=texture2D(tenggerHeight,uv).r*(255./.7)-220.;
            float blur=3.+.008*d;
            exposure=min(exposure,smoothstep(-blur,blur,q.y+3.-h));
            if(exposure<.01) break;
            d=d*${o?"1.34":"1.21"}+${o?"7.":"5."};
          }
          return mix(1.,exposure,smoothstep(-.05,.001,tenggerSun.y));
        }
      `+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vTenggerLight=tenggerLight(position);`),n.fragmentShader=`varying float vTenggerLight;
`+n.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= mix(.06,1.,vTenggerLight);
        reflectedLight.indirectDiffuse *= mix(vec3(.85,.89,.96),vec3(1.),vTenggerLight);`)}}return({sun:r=t.sun})=>{s.copy(r)}}function pt(e){let t=e.root.children.length;Mt(e),vt(e),Ft(e),_t(e),Bt(e);let o=e.root.children.slice(t).filter(a=>!a.material.transparent);return Gt(o,e.light,e.low)}var ne=3.24,Oe=(e,t=ne)=>1.65+(e-2606.65)/t,Ue=new De(-294/ne,2974/ne),Be=new De(328/ne,3788/ne);function Rt(){let e=xe(47329),t=new Uint8Array(32**3*2);for(let a=0;a<t.length;a++)t[a]=e()*256;let o=new Ke(t,32,32,32);return o.format=Je,o.wrapS=o.wrapT=o.wrapR=tt,o.magFilter=o.minFilter=Ae,o.needsUpdate=!0,o}var qe=`
  uniform highp sampler3D cells;
  uniform vec3 beam, spectrum;
  uniform float seconds;
  varying vec3 world;
  vec2 curlField(vec3 p){
    vec3 f=fract(p);
    return textureLod(cells,(floor(p)+f*f*(3.-2.*f)+.5)/32.,0.).rg-.5;
  }
  vec3 skyFill(){
    vec3 blue=mix(vec3(.009,.016,.036),vec3(.22,.29,.44),smoothstep(-.18,.035,beam.y));
    return blue+vec3(.23,.24,.23)*smoothstep(.025,.33,beam.y);
  }
  vec3 sunTint(float h){
    return spectrum*(.24*smoothstep(-.049,.022,h)+.65*smoothstep(.005,.23,h));
  }
`,xt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function ut(e,t,o,a,s,c,r){let f=new ot({uniforms:a,vertexShader:s,fragmentShader:c,transparent:!0,depthWrite:!1}),d=new Ge(o,f);return d.name=t,d.userData.noHorizon=!0,d.renderOrder=r,e.add(d),d}function Lt({root:e,low:t},o){let a=new Ye(3020,1700,t?56:86,t?36:54);a.rotateX(-Math.PI/2).translate(0,0,1020);let s=a.attributes.position,c=new Float32Array(s.count*4);for(let n=0;n<s.count;n++){let u=s.getX(n),p=s.getZ(n),x=u*ne,M=p*ne,i=Oe(2124+8*_(x/760,M/530)+3*_(x/142,M/184)+9*Math.sin(M*.0019+x*.001)+14*T(1200,3300,-x)-637*T(4300,6120,x)),g=Math.hypot(u-Ue.x,p-Ue.y),m=Math.hypot((u-Be.x)*.87,(p-Be.y)*1.1),b=T(138,230,g)*T(212,342,m),y=T(40,152,Math.hypot(u-459/ne,p-2816/ne)),C=T(0,275,1510-Math.abs(u))*T(0,245,850-Math.abs(p-1020)),F=T(0,290,1220-p+Math.max(0,-u-640)*.65+Math.max(0,u-360)*.69),h=133*Math.exp(-g*g/114e3)+178*Math.exp(-m*m/145e3),S=p-.22*u+h+47*_(u*.004,p*.005),l=.23+.77*Math.max(V((S-596)/159),V((S-1030)/235)),v=T(20,111,Math.abs(u-.163*p))*T(0,1,y),R=C*b*F*(.13+.87*v)*T(-174,-152,i);c.set([R,l,h,i],4*n),s.setY(n,Math.min(Oe(2146),i+6))}a.setAttribute("basin",new We(c,4)),a.computeBoundingSphere(),a.boundingSphere.radius+=52;let r=qe+`
    attribute vec4 basin;
    uniform float layer;
    uniform vec2 cone,vent;
    varying vec4 flow;
    varying float lighting;
    // Project tapered shadows downwind of the two summits as sunlight rises.
    float shade(vec2 delta,float height,float radius){
      float run=max(0.,dot(delta,beam.xz));
      float drop=run*max(0.,beam.y);
      float width=radius*clamp(1.-drop/height,.08,1.);
      return (1.-smoothstep(.32,1.28,length(delta-run*beam.xz)/width))
        *(1.-smoothstep(.55,1.15,drop/height))*(1.-smoothstep(120.,970.,run));
    }
    void main(){
      vec2 xz=position.xz;
      vec2 uvFlow=vec2(xz.x-1.44*seconds,xz.y-.22*xz.x+basin.z);
      vec2 billow=curlField(vec3(uvFlow*vec2(.006,.012),.012*seconds));
      float bank=basin.y+.62*billow.x+.25*billow.y;
      float lift=clamp(.29+.65*bank,.12,1.);
      float y=min(-100.,position.y+(5.+layer*32.)*lift+5.*billow.y);
      float shadow=max(shade(cone-xz,79.,173.),shade(vent-xz,58.,235.));
      flow=vec4(uvFlow,basin.x*smoothstep(0.,12.,y-basin.w),bank);
      world=(modelMatrix*vec4(xz.x,y,xz.y,1.)).xyz;
      lighting=1.-.83*shadow;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }
  `,f=qe+`
    uniform float layer;
    varying vec4 flow;
    varying float lighting;
    void main(){
      if(flow.z<.008) discard;
      vec3 p=vec3(flow.xy*vec2(.012,.024),layer*.69+seconds*.016);
      vec2 roll=curlField(p);
      p.xy+=roll*.71;
      vec2 fold=curlField(p.yxz*2.13+vec3(0.,-.035*seconds,1.));
      float lace=curlField(p*5.31+fold.x).r;
      ${t?"":"lace+=.46*curlField(p.zxy*11.47+fold.y).g;"}
      float shape=.54*flow.w+.65*roll.x+.32*fold.y+.21*lace;
      float density=smoothstep(-.16+.43*layer,.65+.39*layer,shape);
      float alpha=flow.z*density*(.71-.18*layer);
      if(alpha<.003) discard;
      float blocker=curlField(p+vec3(beam.x*.36,beam.z*.67,0.)).x;
      float top=clamp(.25+.43*layer+.39*shape+.56*(roll.x-blocker)+.19*fold.x,0.,1.);
      vec3 colour=skyFill()*(.54+.62*top)+sunTint(beam.y-.034+.025*layer)*lighting*(.17+1.14*top);
      gl_FragColor=vec4(colour,alpha);
      ${xt}
    }
  `,d=t?2:3;for(let n=0;n<d;n++){let u={...o,layer:{value:n/(d-1)},cone:{value:Ue},vent:{value:Be}};ut(e,"라웃 파시르 · 골짜기 운해",a,u,r,f,2+n)}}function lt({root:e,low:t},o,a,s){let c=s?t?7:10:t?12:21,r={value:c},f=ut(e,s?"스메루 · 정상의 옅은 연기":"브로모 · 유황 증기",new Ve(270,188,192),{...o,samples:r},`
      varying vec3 world,local;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,qe+`
      varying vec3 local;
      uniform int samples;
      void main(){
        vec3 ray=normalize(world-cameraPosition);
        vec3 face=(sign(ray)*vec3(135.,94.,96.)-local)/(ray+vec3(1e-7));
        float ds=min(face.x,min(face.y,face.z))/float(samples);
        vec3 entry=local+vec3(43.,94.,0.);
        float t=${s?"seconds*.61+89.":"seconds"};
        float mass=0.,glow=0.;
        for(int i=0;i<${c};i++){
          if(i>=samples || mass>3.5) break;
          vec3 pos=entry+ray*((float(i)+.5)*ds);
          float h=clamp(pos.y/188.,0.,1.);
          float age=t-pos.y/4.6;
          vec2 wind=vec2(92.*h*h+8.*h,13.*h)+h*vec2(18.*sin(.32*age),12.*cos(.53*age));
          vec2 q=pos.xz-wind;
          float radius=13.+39.*h+2.8*sin(age*.75);
          if(length(q)>radius*1.85) continue;
          vec3 p=vec3(q.x,-4.6*age,q.y)*vec3(.039,.031,.039);
          vec2 spin=curlField(p+vec3(t*.023,0.,0.));
          vec2 tuft=curlField(2.27*p.yzx+vec3(spin,spin.y)*.91);
          float lace=curlField(p*5.2+tuft.y).x;
          vec2 edge=q/radius+(.55+.52*h)*spin+.27*tuft;
          float r=length(edge);
          float vapour=1.-r-.49*h+.69*spin.y+.41*tuft.x+.22*lace;
          float density=smoothstep(-.25,.48,vapour)*smoothstep(0.,.08,h)*(1.-smoothstep(.36,1.,h));
          float d=density*ds*.039;
          glow+=d*clamp(.52+.45*dot(beam.xz,edge)+.41*tuft.x+.37*h,.1,1.);
          mass+=d;
        }
        if(mass<.002) discard;
        float sheen=glow/mass;
        vec3 rgb=skyFill()*(1.14+.65*sheen)+sunTint(beam.y+.018)*(.38+1.1*sheen);
        gl_FragColor=vec4(rgb,(1.-exp(-mass))*${s?".31":".92"});
        ${xt}
      }
    `,1);return f.scale.setScalar(s?.64*8.27/ne:1),f.position.copy(a).addScaledVector(new te(43,94,0),f.scale.x),d=>{r.value=d?Math.ceil(c*.68):c}}function mt(e){let{light:t}=e,o={seconds:t.clock,beam:{value:t.sun},spectrum:t.solarRGB,cells:{value:Rt()}};Lt(e,o);let a=lt(e,o,new te(Be.x,-108,Be.y),!1),s=187.7*N,c=ne,r=22430,f=new te(Math.sin(s)*r/c,Oe(3676-r*r/147e5,c)-3,-Math.cos(s)*r/c),d=lt(e,o,f,!0),n=!1;return function({quality:p=1}){let x=p<(n?.82:.73);x!==n&&(n=x,a(n),d(n))}}var{abs:ae,min:le,max:Ce,cos:dt,sin:me,hypot:He}=Math;function wt(e){let t=Ce(0,le(138,e-9)),o=Ce(0,le(65,-e-16));return 47.8*(t/138-me(t*$/69)/(2*$))-8*(o/65-me(o*$/32.5)/(2*$))+.065*me(e*.31)-.008*e*T(23,13,ae(e))}function ue(e,t){let o=Ce(re,le(Q,-t)),a=Y(o),s=e-H(o),c=ae(s)-a,r=He(Ce(0,c),o+t),f=wt(o)-.012*e+.012*H(o)*T(0,14,ae(o))+.018*me(.63*e)*me(.47*t);if(!r)return f;let d=_(.041*e,.055*t)+.4*_(.145*e,.15*t)+.1*_(.8*e,.74*t),n=(.65+.26*d)*r*T(0,8,r);return D(f-Ce(0,n),-167+12*d,T(115,235,r))}function Dt({root:e,low:t,stone:o,rock:a,light:s}){let c=ie(o(16777215,1.1),"tengger-spine-4",{field:!0,surface:`
  vec2 p=vStoneP.xz;
  float dust=grit(p*3.)+.58*grit(p*15.)+.33*grit(p*47.);
  float scuff=grit(vec2(vField*3.4,p.y*.55));
  diffuseColor.rgb*=.97+.27*dust+.23*scuff;
  float groove=1.-smoothstep(.02,.22,abs(abs(vField)-.53+.10*scuff));
  diffuseColor.rgb*=1.-.19*groove*(1.-smoothstep(7.,28.,distance(cameraPosition,vStoneP)));
 `}),r=xe(78291),f=[],d=[],n=[],u=new I,p=new I,x=new Map,M=t?16:28,i=t?16:25,g=M+2*i;function m(h,S,l,v=0){let R=new I;R.patch(g,l,(A,L,P)=>{let w=D(h,S,L),k=w+v*285*(v<0?(1-L)**2:L*L),E=Y(w)+.86,U=H(w),j=P<i?-E-285*((i-P)/i)**2:P>i+M?E+285*((P-M-i)/i)**2:E*(2*(P-i)/M-1),K=U+j,O=-k,de=ue(K,O),J=_(K*.38,O*.43)+.55*_(2*K,1.6*O),fe=Ce(ae(j)-E+.86,ae(k-w)),Te=T(1.18,le(4,E*.83),ae(j)+.47*J)*.36+.64*T(-1.27,.54,fe+J*.6),he=q(6834228,14858883,.45+.18*J,.9+.1*J).lerp(q(2110245,9797698,.47+.32*J+.12*_(K*.05,O*.04)),le(1,Te*1.18));he.lerp(q(2369328,6705727,.55+.24*J),T(3,16,fe)*T(-.65,.4,_(K*.088,O*.041))),R.v(K,de,O,he,j)},!0);let B=R.mesh(e,"페난자칸 · 화산재 능선",c);B.receiveShadow=!0,B.geometry.computeBoundingBox(),n.push(B)}m(re,re,22,-1),m(Q,Q,22,1);for(let h=re;h<Q;h+=22)m(h,le(Q,h+22),le(Q-h,22)*2);function b(h,S,l){return ve.some((v,R)=>{let B=h-v.x,A=S-v.z;return R===3?B>0&&ae(A-.4*B)<.43*B+l:A>0&&ae(B+.08*A)<.47*A+l})}for(let h=0;h<(t?520:1050);h++){let S=D(re,Q,r()),l=H(S)+(r()<.5?-1:1)*(Y(S)+5+100*r()**1.7),v=-S,R=ue(l,v)-.68,B=2+r()*9;if(b(l,v,B*.38)||R<-125)continue;if(ae(l-H(S))>Y(S)+19){let w=q(1255715,5134643,r());p.pole([l,R,v],[l+.7,R+B,v],B*.26,.08,w,4);continue}let A=Math.floor(S/52);x.has(A)||x.set(A,[new I,new I]);let[L,P]=x.get(A);L.pole([l,R,v],[l+.35,R+B,v],B*.028,.03,4797990);for(let w=0;w<(t?10:17);w++){let k=w*2.4+l,E=.3+.68*r(),U=B*(.24+.18*r())*(1.21-E),j=R+B*E,K=U*dt(k),O=U*me(k),de=q(1583905,7372864,E*.55+r()*.32);L.pole([l+.3*E,j,v],[l+K,j+U*.24,v+O],.064,.01,4666666,3);for(let J=0;J<3;J++)P.pole([l+K*.43,j-.2,v+O*.43],[l+K+r()-.5,j+U*(.2+.4*r()),v+O+r()-.5],.19*U+.08,.017,de,3)}}p.p.length&&p.mesh(e,"계곡 · 산림선");let y=ie(new se({vertexColors:!0,side:ce}),"tengger-wind",{uniforms:{wind:s.clock},declarations:"uniform float wind;",motion:"transformed.x+=.049*sin(.84*wind+position.x*.34+position.z*.18)*sin(position.y);"});for(let[h,S]of x.values())for(let l of[h.mesh(e,"능선 · 카수아리나 수피"),S.mesh(e,"솔바람 · 가지 끝",y)])l.geometry.computeBoundingBox(),l.geometry.boundingBox.expandByScalar(.1),n.push(l);for(let h=re;h<Q;h+=22){let S=new I,l=le(Q,h+22);for(let R of[-1,1]){let B;for(let A=h;A<=l;A+=1){let L=H(A)+R*(Y(A)+.63),P=-A,w=ue(L,P),k=.7+.075*r(),E=[L,w+k,P];if((A%2===0||A===h||A===l)&&(u.pole([L,w-.21,P],[L,w+k+.115,P],.059,.047,7619622,6,!0),u.pole([L,w+k-.06,P],[L,w+k+.034,P],.062,.062,A%8===0?15117399:4402724,5)),B){let U=E.map((j,K)=>(j+B[K])*.5-(K===1?.047:0));u.pole(B,U,.021,.021,9069890,4),u.pole(U,E,.021,.021,11832409,4)}B=E}for(let A=0;A<(t?128:308);A++){let L=D(h,l,r()),P=Y(L)+.39+r()**1.6*5,w=H(L)+R*P,k=-L,E=ue(w,k)-.065,U=.17+r()**2*.62;if(A%18===0){let O=.12+.63*r();P-Y(L)>O*2.3&&d.push([w,E-.14*O,k,O,.8*O,O*.8,A%4?6705734:9006679,r()*$])}let j=q(3556131,13214558,r()*.87),K=j.clone().multiplyScalar(.34);for(let O=0;O<(t?3:6);O++){let de=r()*$,J=U*(.27+.7*r()),fe=dt(de),Te=me(de),he=S.v(w-.048*Te,E,k+.048*fe,K);S.v(w+.048*Te,E,k-.048*fe,K),S.v(w+J*fe,E+U*(.59+.55*r()),k+J*Te,j),S.f.push(he,he+1,he+2)}}}let v=S.mesh(e,"능선 · 억새와 에델바이스");v.userData.noHorizon=!0,f.push([h,v])}for(let h of[re,Q]){let S=H(h),l=Y(h);for(let v=0;v<=8;v++){let R=S-l+2*l*v/8,B=-h-Math.sign(h)*.57,A=ue(R,B);u.pole([R,A-.2,B],[R,A+.74,B],.066,.05,7817260),v&&u.pole([R-l/4,ue(R-l/4,B)+.65,B],[R,A+.65,B],.032,.032,12355920)}}u.mesh(e,"대나무 말뚝과 마디 · 삼줄",void 0,!0),a(d);let C=new Qe,F=new Ze;return({quality:h},S)=>{C.setFromProjectionMatrix(F.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));for(let l of n)l.visible=C.intersectsBox(l.geometry.boundingBox);for(let[l,v]of f)v.visible=ae(S.position.z+l+11)<(h<.75?36:t?50:72)+(v.visible?5:0)}}function Pt(){let e;function t(a,s){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="bromoTrail",e.setAttribute("aria-label","페난자칸 능선 산책"),e.style.cssText="color:#ffefd3;background:#0f2535f7;border:1px solid #d9c99766;border-radius:20px;max-height:84dvh;overflow:auto;padding:18px;width:min(356px,89vw);box-sizing:border-box;margin:auto",e.innerHTML='<strong style="font-size:18px">페난자칸 능선 산책</strong><p style="font-size:13px;line-height:1.5;color:#cddedc">조망점을 누르면 길을 따라 걸어요.<br>직접 이동하거나 능선 산책을 누르면 멈춰요.</p>';for(let[c,r]of[...ve,null].entries()){let f=document.createElement("button");if(f.style.cssText="background:#ffffff10;border:1px solid #ffffff28;color:inherit;border-radius:11px;min-height:41px;width:100%;display:flex;align-items:center;justify-content:space-between;padding:5px 13px;margin:5px 0;font-size:14px",r){f.dataset.stop=c,f.textContent=r.title;let d=document.createElement("span");d.style.color="#ffce8d",d.textContent=`${Math.round(Ie(s,r).reduce((n,u,p,x)=>n+He(u.x-(x[p-1]||s).x,u.z-(x[p-1]||s).z),0))} m`,f.append(d)}else f.textContent="닫기";f.onclick=()=>{e.close(),r&&a.walk(r)},e.append(f)}e.querySelector("p").append(" 현재 위치에서 길을 따라 잰 거리예요."),document.body.append(e),e.showModal()}function o(a){return ve.find((s,c)=>c!==3&&He(a.x-s.x,a.z-s.z)<1.3)}return{open:t,route:Ie,outlook:o,dispose(){e?.remove()}}}function ft(e){let t=pt(e),o=Dt(e),a=mt(e),s=Pt(),c={...ve[2],first:!0};return{nav:ct,height:ue,trail:s,offset:-4.1,photo:c,dispose:s.dispose,tick(r){t?.(r),o(r,e.camera),a(r)}}}worldResult=ft(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
