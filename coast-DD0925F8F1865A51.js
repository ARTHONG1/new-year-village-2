/*bromo*/export function build(worldContext){let worldResult;
var Ot=Object.defineProperty;var Ht=(e,t,o)=>t in e?Ot(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var De=(e,t,o)=>Ht(e,typeof t!="symbol"?t+"":t,o);var xt=j("BoxGeometry");var ut=j("BufferAttribute"),ft=j("BufferGeometry");var J=j("Color");var mt=j("Data3DTexture");var dt=j("DataTexture");var ve=j("DoubleSide");var ht=j("Float32BufferAttribute");var gt=j("Frustum");var He=j("LinearFilter");var yt=j("Matrix4");var Ve=j("Mesh");var ge=j("MeshLambertMaterial");var bt=j("PlaneGeometry");var Ct=j("RGFormat");var vt=j("RedFormat");var Tt=j("RepeatWrapping");var St=j("ShaderMaterial");var Je=j("Vector2"),se=j("Vector3");function j(e){return worldContext.T[e]}var O=Math.PI/180,ee=2*Math.PI,k=(e,t,o)=>e+o*(t-e),Ge=e=>Math.max(0,Math.min(e,1)),H=e=>Math.exp(-e*e);function T(e,t,o){let a=Ge((o-e)/(t-e));return a*a*(3-2*a)}function ce(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:k(t[o-1],t[o+1],Ge((e-t[o-2])/(t[o]-t[o-2])))}function ue(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function je(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),a=Math.imul(o^o>>>14,2146121005);return(Math.imul(a^a>>>15,2221713035)>>>0)/2147483648-1}function B(e,t){let o=Math.floor(e),a=Math.floor(t),p=T(o,o+1,e),y=T(a,a+1,t);return k(k(je(o,a),je(o+1,a),p),k(je(o,a+1),je(o+1,a+1),p),y)}var U=(e,t=e,o=0,a=1)=>new J(e).lerp(new J(t),Ge(o)).multiplyScalar(a),I=class{constructor(){De(this,"p",[]);De(this,"c",[]);De(this,"f",[]);De(this,"data",[])}v(t,o,a,p,y){let n=this.p.length/3;return this.p.push(t,o,a),typeof p=="number"&&(p=new J(p)),this.c.push(p.r,p.g,p.b),y!==void 0&&this.data.push(y),n}patch(t,o,a,p=!1){let y=t+1;for(let n=0;n<=o;n++)for(let h=0;h<=t;h++){if(a(h/t,n/o,h,n),!h||!n)continue;let f=this.p.length/3-1,r=f-(p?1:y),i=f-(p?y:1);this.f.push(f,r,i,r,f-y-1,i)}}pole(t,o,a,p,y,n=5,h=!1){let f=new se(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),r=Math.abs(f.z)<.91?new se(0,0,1):new se(1,0,0);r.cross(f).normalize();let i=new se().crossVectors(f,r),l=this.p.length/3;for(let g=0;g<n;g++){let M=ee*g/n,s=Math.cos(M),m=Math.sin(M),c=r.x*s+i.x*m,b=r.y*s+i.y*m,C=r.z*s+i.z*m,x=this.v(t[0]+c*a,t[1]+b*a,t[2]+C*a,y);this.v(o[0]+c*p,o[1]+b*p,o[2]+C*p,y);let v=l+2*((g+1)%n);this.f.push(x,v,x+1),p>0&&this.f.push(v,v+1,x+1),h&&g>0&&g+1<n&&this.f.push(l,v,x,l+1,x+1,v+1)}}mesh(t,o,a,p=!1){let y=new ft,n=(r,i,l)=>y.setAttribute(r,new ht(i,l));n("position",this.p,3),n("color",this.c,3),this.data.length&&n("field",this.data,1),y.setIndex(this.f),y.computeVertexNormals();let h=y.attributes.normal;for(let r=0;r<h.count;r++)h.getX(r)===0&&h.getY(r)===0&&h.getZ(r)===0&&h.setXYZ(r,0,1,0);let f=new Ve(y,a??new ge({vertexColors:!0,side:ve}));return f.name=o,f.receiveShadow=f.castShadow=p,t.add(f),f}},Vt=`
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
`;function Te(e,t,{field:o=!1,surface:a="",motion:p="",uniforms:y={},declarations:n=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=h=>{Object.assign(h.uniforms,y);let f=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${n}
`;h.vertexShader=f+(o?`attribute float field;
`:"")+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${p}`),h.fragmentShader=f+Vt+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}`)},e}function Pe(){return Te(new ge({vertexColors:!0,side:ve}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{min:we,max:ze,abs:Me,hypot:Ke,sin:Ee,cos:Ft,PI:ke}=Math,ie=-89,te=153;function $(e){if(e>9){let t=(e-9)/138;return 72*t-5.3*Ee(4*ke*t)+2.9*Ee(7*ke*t)}if(e<-12){let t=(-e-12)/71;return-3-77*t+5*Ee(4*ke*t)-3*Ee(2*ke*t)}return(e-9)/7}function Se(e,t,o){return Me(e-t)<o?.5+.5*Ft(ke*(e-t)/o):0}var Y=e=>3.4+10.9*Se(e,-2,26)+4.4*Se(e,-13,11)+5.4*Se(e,-47,10)+6.2*Se(e,-83,11)+5*Se(e,69,12)+6.6*Se(e,147,13),fe=24,me=132;function Mt(e){return e=we(1,ze(0,e)),e*e*(3-2*e)}var $e=e=>Mt((e-fe)/22)*Mt((me-e)/22),Bt=e=>$e(e)*(Y(e)+11.4+1.95*Ee(e*.116)+.9*Ft(e*.21)),ae=e=>we(Y(e),3.4)+1.6*Se(e,58,9)+2.1*Se(e,86,9),oe=e=>$(e)-Bt(e),re=e=>we($(e)-Y(e),oe(e)-ae(e)),Fe=e=>$(e)+Y(e),Re=e=>Bt(e)-Y(e)-ae(e),Ie=(e,t)=>t?oe(e):$(e),Wt=(e,t)=>t?ae(e):Y(e);function Xe(e,t){return Me(e-$(t))>Y(t)+1e-7||Me(e-oe(t))<Me(e-$(t))&&Me(e-oe(t))<=ae(t)+1e-7}function et(e,t){let o=-t;return Number.isFinite(e)&&o>=ie&&o<=te&&(Me(e-$(o))<=Y(o)+1e-7||Me(e-oe(o))<=ae(o)+1e-7)}function jt(e,t,o){let a=ze(1,Math.ceil(Ke(t,o)/.13));t/=a,o/=a;for(let p=0;p<a;p++){let y=-e.z,n=we(te,ze(ie,y-o)),h=e.x+t,f=Xe(e.x,y),r=Math.sign(h-Ie(n,f));if(et(h,-n)&&(Re(y)<=0||Re(n)<=0||f===Xe(h,n))){e.x=h,e.z=-n;continue}let i=M=>Ie(M,f)+r*Wt(M,f),l=(i(y+.05)-i(y-.05))*10,g=we(te,ze(ie,y+(l*(h-i(y))-o)/(1+l*l)));e.x=i(g),e.z=-g}}function _t(e,t,o,a){let p=Math.ceil(Ke(o,a)/.14);for(let y=1;y<=p;y++)if(!et(e+o*y/p,t+a*y/p))return(y-1)/p;return 1}var At={valid:et,move:jt,sight:_t},de=[[-83,"서쪽 모래 바다",177,-6],[-47,"바톡 침식골",183,-5],[-11.6,"분화구 포토존",181.4,-5.8],[0,"일출 전망점",109.2,1],[69,"운해 마루",182,-6],[147,"페난자칸 전망대",185,-7]].map(([e,t,o,a])=>({x:e===0?0:e===-11.6?-3.45:$(e),z:-e,az:o,pitch:a,title:t}));for(let[e,t,o,a,p]of[[58,"고사리 숲 굽이",26,8,!0],[86,"대나무 쉼터 뒤편",208,-5,!0],[109,"운해 가장자리",181,-9,!1],[46,"바톡 옆모습 전망턱",187,-7,!1]])de.push({x:Ie(e,p),z:-e,title:t,az:o,pitch:a});function tt(e,t){let o=-e.z,a=-t.z,p=Xe(e.x,o),y=Xe(t.x,a);if(!t.via&&Ke(e.x-t.x,e.z-t.z)<6&&_t(e.x,e.z,t.x-e.x,t.z-e.z)===1)return[t];let n=[];function h(r,i){let l=n.at(-1)||e;Ke(r-l.x,i+l.z)>.04&&n.push({x:r,z:-i})}function f(r,i,l){let g=Math.ceil(Me(i-r)/1.4);h(Ie(r,l),r);for(let M=1;M<=g;M++){let s=r+(i-r)*M/g;h(Ie(s,l),s)}}if(p!==y){let r=o+a<=fe+me?fe:me;f(o,r,p),f(r,a,y)}else if(t.via==="woods"&&!p&&we(o,a)<=fe&&ze(o,a)>=me){let[r,i]=o<a?[fe,me]:[me,fe];f(o,r,!1),f(r,i,!0),f(i,a,!1)}else f(o,a,p);return n.push({x:t.x,z:t.z}),n}var{sin:R,cos:K,tan:Ue,abs:Qe,min:X,max:Ne,hypot:rt,pow:Kt}=Math,Q=3.24,Xt=2606.65,Be=(e,t=Q)=>1.65+(e-Xt)/t,ot=(e,t)=>2124+8*B(e/760,t/530)+3*B(e/142,t/184)+9*R(t*.0019+e*.001)+14*T(1200,3300,-e)-637*T(4300,6120,e),Gt=(e,t,o)=>k(2112,o,T(153,368,rt(e-459,.84*(t-2816))));function $t({root:e,low:t}){let o=new I,a=new I,p=[0,2429,54,2426,86,2431,108,2436,153,2413,222,2371,305,2312,410,2243,500,2194,596,2145,768,2110,930,2086];a.patch(t?154:264,t?29:47,(f,r)=>{let i=(f-.5)*ee,l=i-.35*R(i),g=R(l),M=K(l),s=930*(.53*r+.47*r*r),m=s/470,b=11*(l+.047*R(3*l+1.6*m)+.026*R(7*l+1.1*m)+.011*R(16*l-2.4*m))+.49*R(6*l+2*m)+.2*R(8*l+4*m),C=Qe(K(b)),x=.51*T(535,165,s),v=H((C-x)/(.12+.075*m)),d=Kt(C,.73+.31*B(5*g,5*M)),S=.5+.5*K(4*b+2.3*R(7*l+m)),u=T(99,330,s)*T(818,533,s),F=B(41*g+1.7*m,41*M-1.9*m),A=s*(1+.079*R(3*l+1.1)+.053*R(5*l)+.037*B(4*g+m,M*6)+.068*(d-.5)*u),_=-294+A*g,G=2974-A*M,D=v*u,L=H(C*2.3)*T(395,602,s)*T(831,631,s),w=T(155,534,s)*T(824,628,s)*(12-15*M-9*g),z=X(2440,ce(s,p)+w-D*(13+5*F)+L*6+(6*R(4*l)+4*R(9*l))*T(31,109,s)*T(200,120,s)+u*(44*(d-.56)+11*(S-.5)+6*F)+4*B(_*.02,G*.021)),q=.64+.43*B(.012*_,.012*G)-.51*u*d+.23*R(3*l),N=u*T(.56,.98,d)*(.54+.31*S+.15*F),E=u*T(.63,.09,C)*(1-L),P=U(9591096,3492914,q,.69+.21*F+.52*d).lerp(new J(3156018),(.74-.67*d)*u).lerp(new J(12753253),.43*N+.46*L).lerp(new J(2369076),.56*D+.34*E).multiplyScalar(1+.28*N-.28*E-.23*D);a.v(_/Q,Be(Gt(_,G,z)),G/Q,P,-1-u*(.62+.38*S))},!0);let y=[0,2141,105,2154,163,2196,207,2240,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],n=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];o.patch(t?145:228,t?34:51,(f,r)=>{let i=ee*(f-.5),l=R(i),g=K(i),M=ce(r,n),s=T(50,267,M)*T(760,293,M),m=T(.72,-1,g+.37*l),c=.88*B(7*l,6*g)+.36*B(19*l,19*g),b=30*i+.021*M+2.5*R(4*i+M*.002),C=.65*R(b)+.45*R(2.4*b)+.54*B(31*l+M*.004,34*g),x=T(319,468,M)*T(1210,794,M),v=ce(i/O,[-180,500,-135,485,-90,290,-45,230,0,215,45,230,90,245,135,410,180,500]),S=(M+(v-281)*X(1,M/281)*T(1170,286,M))*(1+.026*R(3*i+.82)+.037*c+.012*x*C),u=328+S*l,F=3788-S*g,A=s*(-35+m*91+12*c+5*R(12*i)),_=T(312,498,M)*T(1064,569,M)*(53*R(3*i+1.7)+19*c),G=M+9*c+4*R(8*i)+5*C,D=H((G-253)/13)+.72*H((G-322)/16),L=H((G-234)/12)+.65*H((G-349)/16),w=T(327,210,M)*T(85,204,M)*C,z=X(2398,ce(M,y)+A+_+(10*C+7*c)*x+6*w+5*B(u*.047,F*.04)+8*D-6*L),q=B(u*.018,F*.016)+.25*C,N=T(274,197,G+8*q),E=H((G-282)/23),P=T(.58,.97,g)*T(300,477,M)*T(960,485,M),V=U(5720392,14204057,.54+.28*q+.14*c,.8+.23*x*C).lerp(new J(5853274),P*T(-.5,.47,-C+.35*q)).lerp(new J(2630454),Ge(.94*N+.58*L)).lerp(new J(14997136),D*Ge(.37+.33*q)).lerp(new J(16768942),E*Ge(.74+.26*c+.17*q)).multiplyScalar(1-.32*N-.19*L);o.v(u/Q,Be(Gt(u,F,z)),F/Q,V,s+x*.46)},!0);let h=Te(new ge({vertexColors:!0,side:ve}),"bromo-scree-v2",{field:!0,surface:`
      vec2 p = vStoneP.xz;
      vec2 q = p - (vField < 0. ? vec2(-90.74,917.9) : vec2(101.23,1169.14));
      float erosion = vField < 0. ? -1.-vField : vField;
      // Start with broad radial streaks that survive the wide lens. Fork
      // them with filtered higher frequencies instead of subpixel grain.
      vec2 run = q * (32. / max(10.,length(q)) + .023);
      run += .56*grit(p*.034);
      float bars = grit(run)+.61*grit(2.8*run+grit(p*.12));
      float gritA = grit(.48*p)+.55*grit(p*1.13);
      float rind = grit(vec2(p.x*.048+p.y*.059, vStoneP.y*.87+.19*bars));
      float beds = grit(vec2(dot(p,vec2(.06,.042)),vStoneP.y*.45+bars*.24));
      diffuseColor.rgb *= 1. + ((vField < 0. ? .64 : .34)*bars+.28*rind)*erosion+.28*gritA;
      diffuseColor.rgb *= 1. + (vField < 0. ? .16 : .55)*beds;
      // Diffuse skylight catches exposed facets even before the direct beam clears the rim.
      diffuseColor.rgb *= (vField < 0. ? 1.08 : 1.26) * (1.+.17*dot(normalize(inverseTransformDirection(normalize(vNormal),viewMatrix)),vec3(.75,.5,.4)));
    `});a.mesh(e,"바톡 · 방사상 침식곡",h),o.mesh(e,"브로모 · 북벽과 유황 화구",h)}function nt(e,t){let o=R(e),a=K(e),p=B(9*o+1.7*t,9*a-.77*t),y=9*e+1.62*p+.48*B(22*o,22*a+2*t),n=R(y),h=T(.04,.86,t)*(.63+.21*p),f=H(n/(.32+.18*(1-t))),r=H((Qe(n)-h)/.18)*T(.05,.52,t),i=B(72*o+3*t,72*a-2*t);return 1-.97*f-.52*r+.21*i+.14*p}function Qt({root:e,low:t}){let o=new I,a=new I,p=new I,y=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];o.patch(t?126:192,t?25:38,(s,m)=>{let c=k(-3800,2500,s),b=k(3170,6410,m),C=B(c*.007+2.4*m,b*.0027)+.45*B(c*.023+b*.012,b*.005),x=m+.059*C+.07*K(c*.0037),v=T(.07,.36,x)*T(1,.55,x),d=H((c+877)/726)*H((b-4574)/695),S=rt((c+1125)/710,(b-4519)/646),u=T(382,789,rt((c-328)*.81,b-3788)),F=2068+(ce(c,y)-2068+44*C)*v*u+d*(98*H((S-.79)/.17)-232*H(S/.59)),A=U(4603202,12489838,.44+.32*C+.18*v).lerp(new J(4347449),T(1200,2320,-c)*.8);o.v(c/Q,Be(F),b/Q,A)});let n=187.7*O,h=R(n),f=-K(n),r=Q,i=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];a.patch(t?106:172,t?22:35,(s,m)=>{let c=(s-.5)*ee,b=R(c),C=K(c),x=9340*m**1.52,v=22430-x*C,d=b*x*(1+.086*R(3*c)+.078*R(5*c+.4)),S=h*v-f*d,u=f*v+h*d,F=.65*R(17*c+x*9e-4)+.36*R(38*c)+B(S*.003,u*.003),A=Qe(R(12*c+1.4*R(3*c)+x*6e-4)),_=T(90,720,x)*T(5280,2110,x),G=ce(x,i)+_*(55*(A-.61)+24*F)+T(260,1580,x)*(28*F+33*R(c*7)+139*B(59e-5*S,53e-5*u));a.v(S/r,Be(G-(S*S+u*u)/147e5,r),u/r,U(2503758,9667198,.23+.24*F+.21*T(2500,3450,G)+.17*A*_))});for(let s=0;s<3;s++){let m=[[66,157],[70,228],[122,269]][s];p.patch(t?106:170,t?6:10,(c,b)=>{let C=k(...m,c),x=R(C*O),v=-K(C*O),d=B(43*x+2*b,43*v)+.54*B(98*x-b*4,v*92)+.26*B(261*x,261*v),S=s===0?-1.42+1.57*H((C-95.32)/4.13)+1.105*H((C-101.43)/2.18)+.17*d:s===1?-2.2+1.05*H((C-82)/9)+1.97*H((C-141)/11)+.41*d:ce(C,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*d,u=[2970,2340,2040][s]+91*d+611*(b-.61),F=(b-.61-.051*d)**2*(18+3*d)+.17*d,A=S-F-7*T(.06,0,X(c,1-c)),_=U(2505300,7626853,.35+.26*d,.75+.33*b);p.v(u*x,1.65+u*Ue(A*O),u*v,_)},!0)}p.patch(t?80:127,t?8:13,(s,m)=>{let c=k(199,344,s),b=R(c*O),C=-K(c*O),x=B(19*b+m*2.8,21*C)+.49*B(57*b-3*m,55*C+m),v=nt(c*O,m*1.3)-.54,d=1150+875*m+85*x+126*R(c*.216)-113*v,S=ce(c,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*x,u=T(0,.61,m+.063*x)*T(1,.72,m);p.v(d*b,k(-229,1.65+d*Ue(S*O)+58*v,u),d*C,U(1519414,8290905,.28+.19*x+.43*v))},!0);let l=Pe();o.mesh(e,"위도다렌 · 오래된 화구",l);let g=Pe(),M=g.onBeforeCompile;g.customProgramCacheKey=()=>"tengger-semeru",g.onBeforeCompile=s=>{M(s),s.vertexShader=s.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .392;
      #endif`)},a.mesh(e,"스메루 · 22 km 너머",g),p.mesh(e,"이양·라웅과 남쪽 안부",l)}function Zt({root:e,low:t}){let o=new I,a=new I,p=new I,y=ue(3804);o.patch(t?48:66,t?39:52,(r,i)=>{let l=k(-6800,6400,r),g=k(-5200,7760,i),M=ot(l,g),s=.52+.33*B(.004*l,.0025*g)+.18*B(l*.022,g*.017);o.v(l/Q,Be(M),g/Q,U(6050126,11440512,s))});let n=Te(new ge({vertexColors:!0}),"bromo-plain-v1",{surface:`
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
    `});o.mesh(e,"라웃 파시르 · 모래바다",n);for(let r=0;r<(t?8:14);r++){let i=41*y()-24,l=r%3===1;a.patch(t?44:72,1,(g,M)=>{let s=(l?1180:3390)*(1-g)+395*g+121*R(5*g)+i*R(7*g)+3*M+3*r,m=(l?690:1740)*(1-g)+2825*g+73*R(9*g+r*.04)+6*M+8*r;a.v(s/Q,Be(ot(s,m)+2.1+y()),m/Q,r%3?5851201:12426621)},!0)}a.mesh(e,"모래에 남은 타이어 자국");let h=ot(459,2816)+3;function f(r,i,l,g,M,s,m,c=1){p.patch(4,1,(b,C)=>{let x=b*ee+Math.PI*.25,v=C?c:1;p.v((459+r+l*K(x)*v*.707)/Q,Be(h+M+C*s),(2816+i+g*R(x)*v*.707)/Q,m)})}f(0,0,124,164,-13,13,4801088),f(0,0,124,164,0,.1,9799032,0);for(let r of[-1,1])f(61*r,0,3,162,0,4,3748659),f(0,81*r,124,3,0,4,3748659),f(10*r,-80,8,9,0,14,6377540,.37);for(let r=0;r<10;r++){let i=(r%2?1:-1)*36,l=(r>>1)*31-61;f(i,l,12,12,0,6,5585713);for(let g=0;g<(r===6?6:2);g++)f(i,l,23-3*g,21-3*g,6+4*g,6,2433830,.42)}p.mesh(e,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function Yt({root:e,low:t,light:o}){let a=new I,p=new I,y=new I,n=ue(1177),h=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],f=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function r(s,m,c){let b=R(m*O),C=-K(m*O),x=B(21*b+1.4*c,23*C-c)+.46*B(57*b,57*C+3*c)+.21*B(b*103,C*103),v=nt(m*O,c*1.6)-.52,d=(s?945:1450)+(s?670:810)*c+92*x+113*R(8*m*O)-76*v,S=ce(m,s?h:f),u=c-.53+.11*x+.05*R(m*.58),F=S-(u<0?26:11)*u*u+.42*x-.33*K(m*.21+2*c)-17*T(10,0,X(m-63,160-m));return[b*d,1.65+Ue(F*O)*d+v*T(.56,.21,c)*64,d*C,x+.96*v]}for(let s=0;s<2;s++)a.patch(t?114:180,t?11:19,(m,c)=>{let[b,C,x,v]=r(s,k(63,160,m),c),d=B(.025*b,.025*x)+.34*B(.046*b,.046*x);a.v(b,C,x,U(s?1848373:2569546,s?7763532:6903890,.34+.22*v+.29*d,.72+.47*c))},!0);let i=[7439183,9729874,5588281,5267004,10197086,5851186];for(let s=0;s<(t?46:94);s++){let m=106+n()*24,c=.27+n()*.29,b=.41+n()*1.45,C=i[s%6];p.patch(3,4,(x,v)=>{let[d,S,u]=r(1,m+b*(x+.11*v),c+.075*v);p.v(d,S+2.4,u,U(C,5065259,.13+.11*K(4*ee*x),.74+.16*K(2*ee*v)))},!0)}for(let s=0;s<(t?54:104);s++){let m=114+11*n(),[c,b,C]=r(1,m,.46+.085*R(.74*m)+.093*n()),x=1.45+2.3*n(),v=b+2.2,d=[6835e3,13679e3,10309174,5721673,6505020][s%5],S=y.v(c,v+x*.75,C,d);for(let u=0;u<4;u++){let F=c+(u>1?1:-1)*x,A=C+(u===0||u===3?1:-1)*x*.67;y.v(F,v,A,d),y.v(F,v-4,A,4340534);let _=S+1+u*2,G=S+1+(u+1)%4*2;y.f.push(S,_,G,_,G,_+1,_+1,G,G+1)}}a.mesh(e,"깔데라 동쪽 벼랑 · 겹능선",Pe()),p.mesh(e,"능선 밭뙈기"),y.mesh(e,"점점이 흩어진 동쪽 지붕");let l=new I;for(let s=0;s<2;s++)l.patch(t?52:76,4,(m,c)=>{let b=k(75,148,m)*O,C=R(b),x=-K(b),v=B(33*C+s,x*33+c*.5)+.36*B(95*C,94*x+c),d=(s?1540:2080)+c*190+57*v,S=(s?-4.69:-1.77)+.53*v+.27*R(12*b+2*s)+(.34+.24*v)*(c-.5),u=1.65+d*Ue(S*O),F=T(0,.15,X(m,1-m))*R(c*Math.PI)*(.45+.36*B(12*C+4*s,x*11));l.v(C*d,u,x*d,16769736,F)},!0);for(let[s,m,c,b]of[[304,363,354,-48],[351,413,201,-47],[378,437,442,-37],[263,323,1190,-91]])l.patch(t?36:64,5,(C,x)=>{let v=k(s,m,C)*O,d=R(v),S=-K(v),u=B(d*12,S*12+x*.7),F=c+61*u+(x-.5)*(137+56*u),A=b+17*u+6*B(d*39,S*39+x)+11*(x-.5);l.v(d*F,A,S*F,16772833,T(0,.2,X(C,1-C))*R(x*Math.PI)*(.62+.38*u))},!0);l.patch(t?32:48,4,(s,m)=>{let c=k(-110,15,s),b=B(c*.051,1+m*.68),C=79-.49*c+34*(m-.5)+9*b;l.v(C,-22-.21*c+5*b+2*m,c,14804722,R(m*Math.PI)*T(0,.22,X(s,1-s))*(.33+.27*b))},!0);let g=Te(new ge({transparent:!0,vertexColors:!0,side:ve,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:o.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});g.forceSinglePass=!0;let M=l.mesh(e,"동녘 골짜기에 고인 운무",g);M.userData.noHorizon=!0}function Jt({root:e,low:t}){let o=new I,a=[740,1120,1620,2140,2760,3900],p=[[2521,2458,2440,2366,2108,2038],[2418,2334,2216,2087,1992,1972],[2520,2467,2331,2238,2065,1793],[2558,2387,2205,2082,2019,1780],[2506,2468,2400,2159,1898,1818],[2573,2497,2198,2219,2169,1841],[2630,2396,2406,2180,2132,1827],[2617,2522,2488,2381,2149,1983],[2564,2635,2501,2410,2268,2083],[2628,2692,2633,2463,2432,2105],[2658,2707,2679,2562,2523,2093],[2691,2705,2606,2557,2379,2299],[2659,2670,2586,2525,2354,2249],[2585,2469,2697,2558,2486,2151],[2455,2345,2683,2646,2505,2208],[2371,2296,2508,2663,2436,2382],[2303,2280,2277,2502,2230,2202]];o.patch(t?133:216,t?21:33,(y,n)=>{let h=k(280,440,y)*O,f=R(h),r=-K(h),i=nt(h,X(1,n*4.1)),l=T(.53,.12,n),g=k(518,3900,.52*n+.48*n*n)+(68-146*i)*l,M=g*f,s=g*r,m=X(15,Math.floor(16*y)),c=[];for(let S=0;S<a.length;S++)c.push(a[S],k(p[m][S],p[m+1][S],16*y-m));let b=B(f*29+n*4,r*29-n*2)+.5*B(M*.009,s*.009)+.21*B(M*.021,s*.021),C=ce(g,c)+34*b+(i-.68)*(65+59*l),x=T(0,.19+.044*b-.061*i,n)*T(0,.088,X(y,1-y)),v=B(M*.027,s*.027)+.42*B(M*.061,s*.061),d=U(1125427,8618827,.14+.21*b+.41*i+.18*v).lerp(new J(9465945),T(.32,.95,i+.27*v)*H((x-.58)/.24)*.77).multiplyScalar(.73+.36*x+.14*v);o.v(M/Q,k(-202,Be(C),x),s/Q,d)},!0),o.patch(t?90:144,t?7:11,(y,n)=>{let h=k(255,454,y)*O,f=R(h),r=-K(h),i=B(21*f+n,21*r)+.42*B(f*67+n*4,r*67)+.24*B(f*138,r*138),l=1050+1260*n+75*i,g=1.05*R(5*h)-1.8+1.12*i,M=1.65+l*Ue(O*(g-17*(n-.63)**2));o.v(l*f,k(-278,M,T(0,.1,X(y,1-y))),l*r,U(2569544,5529176,.47+.32*i))},!0),o.mesh(e,"페난자칸 · 북사면 깊은 골",Pe())}function eo(e,t){let o=new Uint8Array(t*t),a=t/4608;for(let{geometry:y}of e){let n=y.attributes.position.array,h=y.index.array;for(let f=0;f<h.length;f+=3){let r=3*h[f],i=3*h[f+1],l=3*h[f+2],g=(n[r]+2304)*a-.5,M=(n[r+2]+1728)*a-.5,s=(n[i]-n[r])*a,m=(n[i+2]-n[r+2])*a,c=(n[l]-n[r])*a,b=(n[l+2]-n[r+2])*a,C=s*b-c*m;if(Qe(C)<1e-7)continue;let x=Ne(0,Math.ceil(g+X(0,s,c))),v=X(t-1,g+Ne(0,s,c)),d=Ne(0,Math.ceil(M+X(0,m,b))),S=X(t-1,M+Ne(0,m,b));for(let u=d;u<=S;u++)for(let F=x;F<=v;F++){let A=((F-g)*b-(u-M)*c)/C,_=(s*(u-M)-m*(F-g))/C;if(A<0||_<0||A+_>1)continue;let G=n[r+1]+A*(n[i+1]-n[r+1])+_*(n[l+1]-n[r+1]),D=F+u*t;o[D]=Ne(o[D],X(255,Math.round((G+220)*.7)))}}}let p=new dt(o,t,t,vt);return p.magFilter=p.minFilter=He,p.needsUpdate=!0,p}function to(e,t,o){let a=eo(e,o?512:896),p=new se().copy(t.sun),y=o?15:23;for(let n of new Set(e.map(h=>h.material))){let h=n.onBeforeCompile,f=n.customProgramCacheKey();n.reliefHeight=a,n.customProgramCacheKey=()=>f+":tengger:"+y,n.onBeforeCompile=function(r,i){h.call(this,r,i),r.uniforms.tenggerHeight={value:a},r.uniforms.tenggerSun={value:p},r.vertexShader=`
        uniform sampler2D tenggerHeight;
        uniform vec3 tenggerSun;
        varying float vTenggerLight;
        float tenggerLight(vec3 p) {
          if(tenggerSun.y < -.05 || p.y > 125.) return 1.;
          vec3 ray=tenggerSun/max(.1,length(tenggerSun.xz));
          float exposure=1.;
          float d=${o?"14.":"8."};
          for(int i=0;i<${y};i++) {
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
      `+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vTenggerLight=tenggerLight(position);`),r.fragmentShader=`varying float vTenggerLight;
`+r.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.directDiffuse *= mix(.06,1.,vTenggerLight);
        reflectedLight.indirectDiffuse *= mix(vec3(.85,.89,.96),vec3(1.),vTenggerLight);`)}}return({sun:n=t.sun})=>{p.copy(n)}}function Rt(e){let t=e.root.children.length;$t(e),Qt(e),Zt(e),Yt(e),Jt(e);let o=e.root.children.slice(t).filter(a=>!a.material.transparent);return to(o,e.light,e.low)}var{sin:Ze,cos:Lt,abs:wt,min:oo,max:bo}=Math;function Dt({root:e,low:t,needles:o,height:a,post:p,panels:y,tiles:n}){let h=ue(4346447),f=new I,r=(s,m)=>[4,5,8,9].some(c=>{let b=de[c],C=-b.z-m;return C>0&&wt(s-b.x+.11*C)<3+.16*C});for(let s=33;s<123;s+=18){let m=new I,c=new I,b=new I;for(let x=0;x<14;x++){let v=s+(x+.4*h())*18/14,d=x%2===0,S=-v;if(!d&&Re(v)<4)continue;let u=d?re(v)-1.4-2.2*h():oe(v)+ae(v)+1.7+h()*(Re(v)-3.4);if(r(u,v)||d&&wt(v-86)<3.7)continue;let F=a(u,S)-.35,A=5.1+h()*5.8,_=.5*(h()-.5),G=.09+A*.008,D=L=>[u+L*_,F+A*L,S+.17*L];m.pole(D(0),D(.48),G,G*.63,4929838,7),m.pole(D(.48),D(1),G*.63,.026,7426875,5);for(let L=0;L<13;L++){let w=.29+.053*L,z=D(w),q=L*2.399+v,N=(.76+h()*.45)*A*(1.26-w)*.32,E=Lt(q)*N,P=Ze(q)*N;m.pole(z,[z[0]+E,z[1]+.39*N,z[2]+P],.042,.009,5653561,3);for(let V=0;V<(t?3:5);V++){let W=.36+.115*V,ne=V%2?-.23:.23,he=z[0]+W*E,xe=z[2]+W*P,be=z[1]+.36*W*N,Ae=[he+.39*E+P*ne,be+.31+.26*N,xe+.39*P-E*ne],Ce=U(1322793,7967057,.35*w+.39*h());c.pole([he,be-.19,xe],Ae,.14+.12*N,.028,Ce,4),t||c.pole(Ae,[Ae[0]+.06*E,Ae[1]-.48-.31*N,Ae[2]+.05*P],.082,.013,Ce,3)}}}for(let x=0;x<(t?18:35);x++){let v=s+h()*18,d=-v,S=x%2===0;if(!S&&Re(v)<2.7)continue;let u=S?re(v)-.32-h()*1.35:oe(v)+ae(v)+.45+h()*.73,F=a(u,d)-.06,A=.44+.63*h(),_=U(2113059,5858599,h());for(let G=0;G<5;G++){let D=G*2.4+v,L=A*Lt(D),w=A*Ze(D),z=.39+.36*h(),q=(P,V)=>[u+P*L-V*w,F+A*(P*z+.32*Ze(3.5*P)),d+P*w+V*L],N=U(6920513,11839053,h()),E=t?5:8;for(let P=0;P<E;P++){let V=P/E,W=_.clone().lerp(N,V*.82);for(let ne of[-1,1]){let he=(.05+.16*Ze(V*3.1))*ne,xe=b.v(...q(V,0),_);b.v(...q(V+.17,he),W),b.v(...q(V+1/E,0),W),b.f.push(xe,xe+1,xe+2)}}}}for(let[x,v,d]of[[m,"숲길 · 줄기"],[c,"숲길 · 늘어진 잎",o]])if(x.p.length){let S=x.mesh(e,v,d,!0);S.geometry.computeBoundingBox(),S.geometry.boundingBox.expandByScalar(.15),n.push(S)}let C=b.mesh(e,"숲길 · 고사리",o);C.userData.noHorizon=!0,y.push([s,C])}for(let s of[!1,!0]){let m;for(let c=35;c<123;c+=.5){if(Re(c)<1.65){m=null;continue}let b=s?oe(c)+ae(c)+.57:$(c)-Y(c)-.57,C=-c,x=a(b,C),v=[b,x+.71,C];Number.isInteger(c)&&c%2===0&&(p.pole([b,x-.19,C],[b,x+.9,C],.062,.05,8936242,6,!0),p.pole([b,x+.73,C],[b,x+.84,C],.067,.066,s?5619108:16233043,6)),m&&p.pole(m,v,.024,.024,10056011,4),m=v}}let i=re(86)-3.3,l=-86,g=a(re(86),l),M=g+2.82;for(let s of[-1,1])for(let m of[-1,1]){let c=i+s*1.16,b=l+m*1.38;f.pole([c,oo(g,a(c,b))-.35,b],[c,g+2.08,b],.098,.081,7819569,7);for(let C=0;C<6;C++)f.pole([c,g+.35*C,b],[c,g+.35*C+.043,b],.102,.1,12622436,7)}for(let s=-16;s<=16;s++)for(let m of[-1,1]){let c=l+s*.116;f.pole([i,M,c],[i+m*1.65,g+2.03,c],.094,.091,s%3?6439478:7623488,6,!0)}for(let s=-5;s<=5;s++)f.pole([i+.226*s,g-.03,l-1.53],[i+.226*s,g-.03,l+1.53],.136,.136,9398341,6,!0);f.mesh(e,"숲길 · 산막",void 0,!0)}var pe=3.24,st=(e,t=pe)=>1.65+(e-2606.65)/t,at=new Je(-294/pe,2974/pe),qe=new Je(328/pe,3788/pe);function ro(){let e=ue(47329),t=new Uint8Array(32**3*2);for(let a=0;a<t.length;a++)t[a]=e()*256;let o=new mt(t,32,32,32);return o.format=Ct,o.wrapS=o.wrapT=o.wrapR=Tt,o.magFilter=o.minFilter=He,o.needsUpdate=!0,o}var ct=`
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
`,Et=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function kt(e,t,o,a,p,y,n){let h=new St({uniforms:a,vertexShader:p,fragmentShader:y,transparent:!0,depthWrite:!1}),f=new Ve(o,h);return f.name=t,f.userData.noHorizon=!0,f.renderOrder=n,e.add(f),f}function no({root:e,low:t},o){let a=new bt(3020,1700,t?56:86,t?36:54);a.rotateX(-Math.PI/2).translate(0,0,1020);let p=a.attributes.position,y=new Float32Array(p.count*4);for(let r=0;r<p.count;r++){let i=p.getX(r),l=p.getZ(r),g=i*pe,M=l*pe,s=st(2124+8*B(g/760,M/530)+3*B(g/142,M/184)+9*Math.sin(M*.0019+g*.001)+14*T(1200,3300,-g)-637*T(4300,6120,g)),m=Math.hypot(i-at.x,l-at.y),c=Math.hypot((i-qe.x)*.87,(l-qe.y)*1.1),b=T(138,230,m)*T(212,342,c),C=T(40,152,Math.hypot(i-459/pe,l-2816/pe)),x=T(0,275,1510-Math.abs(i))*T(0,245,850-Math.abs(l-1020)),v=T(0,290,1220-l+Math.max(0,-i-640)*.65+Math.max(0,i-360)*.69),d=133*Math.exp(-m*m/114e3)+178*Math.exp(-c*c/145e3),S=l-.22*i+d+47*B(i*.004,l*.005),u=.23+.77*Math.max(H((S-596)/159),H((S-1030)/235)),F=T(20,111,Math.abs(i-.163*l))*T(0,1,C),A=x*b*v*(.13+.87*F)*T(-174,-152,s);y.set([A,u,d,s],4*r),p.setY(r,Math.min(st(2146),s+6))}a.setAttribute("basin",new ut(y,4)),a.computeBoundingSphere(),a.boundingSphere.radius+=52;let n=ct+`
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
      // Keep the same rolling envelope at every level so sheets cannot
      // cross. Shear only the fine structure along the curved streamlines.
      vec2 uvFlow=vec2(xz.x-1.12*seconds,xz.y-.22*xz.x+basin.z);
      vec2 billow=curlField(vec3(uvFlow*vec2(.006,.012),.012*seconds));
      uvFlow.x-=1.28*layer*seconds;
      float bank=basin.y+.62*billow.x+.25*billow.y;
      float lift=clamp(.29+.65*bank,.12,1.);
      float y=min(-100.,position.y+(5.+layer*32.)*lift+5.*billow.y);
      float shadow=max(shade(cone-xz,79.,173.),shade(vent-xz,58.,235.));
      flow=vec4(uvFlow,basin.x*smoothstep(0.,12.,y-basin.w),bank);
      world=(modelMatrix*vec4(xz.x,y,xz.y,1.)).xyz;
      lighting=1.-.83*shadow;
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }
  `,h=ct+`
    uniform float layer;
    varying vec4 flow;
    varying float lighting;
    void main(){
      if(flow.z<.008) discard;
      // Rounded banks below, stretched filaments peeling off the top.
      vec2 freq=mix(vec2(.012,.022),vec2(.007,.041),layer);
      vec3 p=vec3(flow.xy*freq,layer*.69+seconds*.016);
      vec2 roll=curlField(p);
      p.xy+=roll*.71;
      vec2 fold=curlField(p.yxz*2.13+vec3(0.,-.035*seconds,1.));
      float lace=curlField(p*5.31+fold.x).r;
      ${t?"":"lace+=.46*curlField(p.zxy*11.47+fold.y).g;"}
      float shape=.54*flow.w+.65*roll.x+.32*fold.y+.21*lace;
      float wisp=1.-smoothstep(.025,.22,abs(fold.y+.28*lace));
      shape+=layer*layer*.22*(wisp-.25);
      float density=smoothstep(-.18+.36*layer,.64+.29*layer,shape);
      float alpha=flow.z*density*(.74-.19*layer);
      if(alpha<.003) discard;
      // Compare the same scale of bank up-sun; a thicker bank shields
      // its blue base, but leaves a thin bright fringe on exposed curls.
      float blocker=curlField(p+vec3((beam.xz-vec2(0.,.22*beam.x))*freq*31.,0.)).x;
      float slope=roll.x-blocker;
      float top=clamp(.21+.39*layer+.34*shape+.83*slope+.27*fold.x,0.,1.);
      float fringe=(1.-density)*smoothstep(-.16,.32,slope)*(.38+.62*layer);
      vec3 colour=skyFill()*mix(vec3(.39,.46,.62),vec3(1.24),top)
        +sunTint(beam.y-.034+.025*layer)*lighting*(.09+1.15*top+.51*fringe);
      gl_FragColor=vec4(colour,alpha);
      ${Et}
    }
  `,f=t?2:3;for(let r=0;r<f;r++){let i={...o,layer:{value:r/(f-1)},cone:{value:at},vent:{value:qe}};kt(e,"라웃 파시르 · 골짜기 운해",a,i,n,h,2+r)}}function Pt({root:e,low:t},o,a,p){let y=p?t?7:10:t?12:21,n={value:y},h=kt(e,p?"스메루 · 정상의 옅은 연기":"브로모 · 유황 증기",new xt(270,188,192),{...o,samples:n},`
      varying vec3 world,local;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,ct+`
      varying vec3 local;
      uniform int samples;
      void main(){
        vec3 ray=normalize(world-cameraPosition);
        vec3 face=(sign(ray)*vec3(135.,94.,96.)-local)/(ray+vec3(1e-7));
        float ds=min(face.x,min(face.y,face.z))/float(samples);
        vec3 entry=local+vec3(43.,94.,0.);
        float t=${p?"seconds*.61+89.":"seconds"};
        float mass=0.,glow=0.;
        for(int i=0;i<${y};i++){
          if(i>=samples || mass>3.5) break;
          vec3 pos=entry+ray*((float(i)+.5)*ds);
          float h=clamp(pos.y/188.,0.,1.);
          float age=t-pos.y/4.6;
          vec2 wind=vec2(92.*h*h+8.*h,13.*h)+h*vec2(18.*sin(.32*age),12.*cos(.53*age));
          vec2 q=pos.xz-wind;
          // A narrow coherent jet opens into pulsing lobes above the lip.
          float head=smoothstep(.07,.46,h);
          float radius=10.5+32.*h+8.*head+(1.6+3.3*head)*sin(age*.75);
          if(length(q)>radius*1.85) continue;
          vec3 p=vec3(q.x,-4.6*age,q.y)*vec3(.039,.031,.039);
          vec2 spin=curlField(p+vec3(t*.023,0.,0.));
          vec2 tuft=curlField(2.27*p.yzx+vec3(spin,spin.y)*.91);
          float lace=curlField(p*5.2+tuft.y).x;
          vec2 edge=q/radius+(.36+.62*head)*spin+.27*tuft;
          float r=length(edge);
          float vapour=1.-r-.49*h+(.62+.53*head)*(.69*spin.y+.41*tuft.x+.22*lace);
          float density=smoothstep(-.25,.48,vapour)*smoothstep(0.,.08,h)*(1.-smoothstep(.36,1.,h));
          float d=density*ds*(.051-.012*head);
          glow+=d*clamp(.34+.52*dot(beam.xz,edge)+.41*tuft.x+.38*h+.30*r,.1,1.);
          mass+=d;
        }
        if(mass<.002) discard;
        float sheen=glow/mass;
        vec3 rgb=skyFill()*(1.14+.65*sheen)+sunTint(beam.y+.018)*(.38+1.1*sheen);
        gl_FragColor=vec4(rgb,(1.-exp(-mass))*${p?".31":".92"});
        ${Et}
      }
    `,1);return h.scale.setScalar(p?.64*8.27/pe:1),h.position.copy(a).addScaledVector(new se(43,94,0),h.scale.x),f=>{n.value=f?Math.ceil(y*.68):y}}function zt(e){let{light:t}=e,o={seconds:t.clock,beam:{value:t.sun},spectrum:t.solarRGB,cells:{value:ro()}};no(e,o);let a=Pt(e,o,new se(qe.x,-108,qe.y),!1),p=187.7*O,y=pe,n=22430,h=new se(Math.sin(p)*n/y,st(3676-n*n/147e5,y)-3,-Math.cos(p)*n/y),f=Pt(e,o,h,!0),r=!1;return function({quality:l=1}){let g=l<(r?.82:.73);g!==r&&(r=g,a(r),f(r))}}var{abs:Z,min:ye,max:Le,cos:Oe,sin:le,hypot:it}=Math;function ao(e){let t=Le(0,ye(138,e-9)),o=Le(0,ye(65,-e-16));return-(3.65*T(0,22,-e)*T(61,24,-e))+47.8*(t/138-le(t*ee/69)/(2*ee))-8*(o/65-le(o*ee/32.5)/(2*ee))+.065*le(e*.31)-.008*e*T(23,13,Z(e))}function _e(e,t){let o=Le(ie,ye(te,-t)),a=it(Le(0,re(o)-e,e-Fe(o)),o+t),p=ao(o)-.012*e+.012*$(o)*T(0,14,Z(o))+.018*le(.63*e)*le(.47*t);if(o>fe&&o<me){let f=$e(o),r=T($(o)+1,oe(o)-1,e);p+=f*r*(-1.12+.46*le(o*.16));let i=ye(e-oe(o)-ae(o),$(o)-Y(o)-e);p+=T(.65,4.7,i)*(.68+.14*Oe(.75*o))}if(!a)return p;let y=B(.041*e,.055*t)+.4*B(.145*e,.15*t)+.1*B(.8*e,.74*t),n=pt(o,a)*T(3,37,a)*T(151,77,a),h=(.58+.19*y+.62*n)*a*T(0,8,a);return k(p-Le(0,h),-167+12*y,T(115,235,a))}function pt(e,t){let o=e*.083+.009*t+B(e*.023,t*.012)*1.14,a=Z(le(o)),p=.64*T(98,17,t);return .77*T(.59,.03,a)+.52*T(.25,.01,Z(a-p))*T(114,51,t)}function so(e,t,o,a,p,y){let n=ue(14067+p*73+a);for(let h=0;h<(o?46:106);h++){let f=k(p,y,n()),r=.43+n()**1.6*5,i=(a<0?re(f):Fe(f))+a*r,l=-f,g=_e(i,l)-.053,M=B(f*.41,r*.64),s=B(i*.14,l*.19);if(h%7===0){let x=.11+.57*n();r>x*2.3&&t.push([i,g-.14*x,l,x,.54*x,x*.85,h%2?6705734:9006679,n()*ee])}if(M<-.38)continue;let m=r<2.6&&s<.1&&n()<.32,c=(.22+.44*n())*(.84+.52*M)*(m?.71:1),b=U(3625275,m?10990998:13017176,.38+.48*s+.32*n()),C=b.clone().multiplyScalar(.26);for(let x=0;x<(o?3:5);x++){let v=x*2.4+f,d=c*(.42+.56*n()),S=d*Oe(v),u=d*le(v),F=(m?.11:.055)*d+.012,A=F*le(v),_=-F*Oe(v),G=c*(.54+.49*n()),D=b.clone().multiplyScalar(.75+.61*n()),L=e.v(i-A,g,l-_,C);e.v(i+A,g,l+_,C);let w=i+.42*S+.09*G,z=l+.42*u;e.v(w-A,g+G,z-_,b),e.v(w+A,g+G,z+_,b),e.v(i+S+.32*G,g+G-d*.42,l+u,D),e.f.push(L,L+1,L+2,L+1,L+3,L+2,L+2,L+3,L+4)}if(m){let x=[i+.07,g+1.32*c,l];e.pole([i,g,l],x,.012,.008,b,3);for(let v=0;v<4;v++)e.pole(x,[x[0]+.057*Oe(v*2.4),x[1]+.05+n()*.054,l+.057*le(v*2.4)],.017,.041,v?15916720:12818260,4,!0)}}}function co({root:e,low:t,stone:o,rock:a,light:p}){let y=Te(o(16777215,1.1),"tengger-spine-6",{field:!0,surface:`
  vec2 p=vStoneP.xz;
  float dust=grit(p*3.)+.58*grit(p*15.)+.33*grit(p*47.);
  float scuff=grit(p*vec2(1.7,.62)+.34*dust);
  float nearby=1.-smoothstep(5.,26.,distance(cameraPosition,vStoneP));
  float ash=grit(p*.78+vec2(.12*scuff,.18*dust));
  float flecks=smoothstep(.61,.91,grit(p*62.)+.15*dust);
  diffuseColor.rgb*=max(.3,.96+.20*dust+.14*scuff+.21*ash);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.43,.50,.59),nearby*.78*smoothstep(.19,.72,ash-.24*dust));
  diffuseColor.rgb+=vec3(.086,.074,.057)*nearby*flecks;
  float tread=1.-smoothstep(.19,1.18,abs(vField+.36*scuff+.42*ash));
  diffuseColor.rgb*=1.+.14*tread-.22*smoothstep(.08,.46,ash+.52*scuff);
  vec2 slopeP=p+vStoneP.y*vec2(.19,-.12);
  float scrub=grit(slopeP*.41)+.57*grit(slopeP*1.17)+.8*grit(slopeP*.136);
  diffuseColor.rgb*=1.+smoothstep(5.,20.,abs(vField))*(.71*scrub+.25*ash);
 `}),n=ue(78291),h=[],f=[],r=[],i=new I,l=new I,g=new Map,M=t?36:48,s=t?16:25,m=M+2*s;function c(d,S,u,F=0){let A=new I;A.patch(m,u,(G,D,L)=>{let w=k(d,S,D),z=w+F*285*(F<0?(1-D)**2:D*D),q=re(w)-.86,N=Fe(w)+.86,E=L<s?q-285*((s-L)/s)**2:L>s+M?N+285*((L-M-s)/s)**2:k(q,N,(L-s)/M),P=-z,V=_e(E,P),W=B(E*.38,P*.43)+.55*B(2*E,1.6*P),ne=E-$(w),he=E-oe(w),xe=Z(ne)<Z(he)?ne:he,be=Le(ye(Z(ne)-Y(w),Z(he)-ae(w)),F?Z(z-w):-1/0),Ae=T(1.18,3.36,Z(xe)+.47*W)*.36+.64*T(-1.27,.54,be+W*.6),Ce=U(6834228,14858883,.45+.18*W,.9+.1*W).lerp(U(2110245,9797698,.47+.32*W+.12*B(E*.05,P*.04)),ye(1,Ae*1.18));Ce.lerp(U(2369328,6705727,.55+.24*W),T(3,16,be)*T(-.65,.4,B(E*.088,P*.041))),Z(he)<Z(ne)&&Ce.lerp(U(3616551,7102526,.42+.24*W),.44*$e(w));let Nt=T(4,12,Y(w)),Ut=B(E*.26,P*.23)+.32*W;if(Ce.lerp(U(5653309,9794390,.54+.27*W),.76*Nt*T(.1,.72,Ut)*T(1,4,Z(xe))),be>2){let Ye=pt(z,be),lt=B(E*.086,P*.108)+.51*B(E*.235,P*.193),qt=U(1060140,8554055,.49+.27*lt-.56*Ye+.16*W,.97-.39*Ye).lerp(U(3616304,9859153,.5+.43*W),T(.36,.87,lt+.37*Ye));Ce.lerp(qt,T(2,12,be))}A.v(E,V,P,Ce,xe)},!0);let _=A.mesh(e,"페난자칸 · 화산재 능선",y);_.receiveShadow=!0,_.geometry.computeBoundingBox(),r.push(_)}c(ie,ie,22,-1),c(te,te,22,1);for(let d=ie;d<te;d+=22)c(d,ye(te,d+22),ye(te-d,22)*(d+22>fe&&d<me?4:2));function b(d,S,u){return de.some((F,A)=>{let _=d-F.x,G=S-F.z;return A===3?_>0&&Z(G-.4*_)<.43*_+u:G>0&&Z(_+.08*G)<.47*G+u})}for(let d=0;d<(t?520:1050);d++){let S=k(ie,te,n()),u=n()<.5?re(S)-5-100*n()**1.7:Fe(S)+5+100*n()**1.7,F=-S,A=_e(u,F)-.68,_=2+n()*9;if(b(u,F,_*.38)||A<-125||pt(S,Le(re(S)-u,u-Fe(S)))>.6)continue;if(u<re(S)-19||u>Fe(S)+19){let w=U(1058848,6449463,.42+.41*B(u*.071,F*.067)+.17*n());l.pole([u,A,F],[u+.32,A+_*.62,F],_*.085,_*.31,w.clone().multiplyScalar(.53),4),l.pole([u+.32,A+_*.62,F],[u+.85,A+_,F+.32],_*.31,0,w,4);continue}let G=Math.floor(S/52);g.has(G)||g.set(G,[new I,new I]);let[D,L]=g.get(G);D.pole([u,A,F],[u+.35,A+_,F],_*.028,.03,4797990);for(let w=0;w<(t?10:17);w++){let z=w*2.4+u,q=.3+.68*n(),N=_*(.24+.18*n())*(1.21-q),E=A+_*q,P=N*Oe(z),V=N*le(z),W=U(1583905,7372864,q*.55+n()*.32);D.pole([u+.3*q,E,F],[u+P,E+N*.24,F+V],.064,.01,4666666,3);for(let ne=0;ne<3;ne++)L.pole([u+P*.43,E-.2,F+V*.43],[u+P+n()-.5,E+N*(.2+.4*n()),F+V+n()-.5],.19*N+.08,0,W,3)}}l.p.length&&l.mesh(e,"계곡 · 산림선");let C=Te(new ge({vertexColors:!0,side:ve}),"tengger-wind",{uniforms:{wind:p.clock},declarations:"uniform float wind;",motion:"transformed.x+=.049*sin(.84*wind+position.x*.34+position.z*.18)*sin(position.y);"});for(let[d,S]of g.values())for(let u of[d.mesh(e,"능선 · 카수아리나 수피"),S.mesh(e,"솔바람 · 가지 끝",C)])u.geometry.computeBoundingBox(),u.geometry.boundingBox.expandByScalar(.1),r.push(u);for(let d=ie;d<te;d+=22){let S=new I,u=ye(te,d+22);for(let A of[-1,1]){let _;for(let G=d;G<=u;G+=1){let D=(A<0?re(G):Fe(G))+A*.63,L=-G,w=_e(D,L),z=.7+.075*n(),q=[D,w+z,L];if((G%2===0||G===d||G===u)&&(i.pole([D,w-.21,L],[D,w+z+.115,L],.059,.047,7619622,6,!0),i.pole([D,w+z-.06,L],[D,w+z+.034,L],.062,.062,G%8===0?15117399:4402724,5)),_){let N=q.map((E,P)=>(E+_[P])*.5-(P===1?.047:0));i.pole(_,N,.021,.021,9069890,4),i.pole(N,q,.021,.021,11832409,4)}_=q}so(S,f,t,A,d,u)}let F=S.mesh(e,"능선 · 억새와 에델바이스");F.userData.noHorizon=!0,h.push([d,F])}for(let d of[ie,te]){let S=$(d),u=Y(d);for(let F=0;F<=8;F++){let A=S-u+2*u*F/8,_=-d-Math.sign(d)*.57,G=_e(A,_);i.pole([A,G-.2,_],[A,G+.74,_],.066,.05,7817260),F&&i.pole([A-u/4,_e(A-u/4,_)+.65,_],[A,G+.65,_],.032,.032,12355920)}}Dt({root:e,low:t,needles:C,height:_e,post:i,panels:h,tiles:r}),i.mesh(e,"대나무 말뚝과 마디 · 삼줄",void 0,!0),a(f);let x=new gt,v=new yt;for(let[,d]of h)d.geometry.computeBoundingBox(),d.geometry.boundingBox.expandByScalar(.1);return({quality:d},S)=>{x.setFromProjectionMatrix(v.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));for(let u of r)u.visible=x.intersectsBox(u.geometry.boundingBox);for(let[u,F]of h)F.visible=Z(S.position.z+u+11)<(d<.75?36:t?50:72)+(F.visible?5:0)&&x.intersectsBox(F.geometry.boundingBox)}}function io(){let e;function t(a,p){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="bromoTrail",e.setAttribute("aria-label","페난자칸 능선 산책"),e.style.cssText="color:#ffefd3;background:#0f2535f7;border:1px solid #d9c99766;border-radius:20px;max-height:84dvh;overflow:auto;padding:18px;width:min(356px,89vw);box-sizing:border-box;margin:auto",e.innerHTML='<strong style="font-size:18px">페난자칸 능선 산책</strong><p style="font-size:13px;line-height:1.5;color:#cddedc">숲길은 고사리와 대나무 쉼터를 지나고, 전망길은 화산을 따라가요. 직접 움직이면 안내가 멈춰요.</p>';let y=[6,7,8,9,5,4,3,2,1,0],n=-p.z<=fe?5:-p.z>=me?3:null;function h(f){let r=document.createElement("div");r.textContent=f,r.style.cssText="color:#a0d4c1;font-size:13px;margin-top:12px;font-weight:600",e.append(r)}for(let f of[...n==null?[]:[-1],...y,null]){f===-1&&h("숲길로 한 번에"),f===6&&h("숲길 · 서쪽"),f===8&&h("전망길 · 동쪽"),f===5&&h("능선과 분화구");let r=f===-1?{...de[n],via:"woods",title:de[n].title+" · 숲길"}:de[f],i=document.createElement("button");if(i.style.cssText="background:#ffffff10;border:1px solid #ffffff28;color:inherit;border-radius:11px;min-height:41px;width:100%;display:flex;align-items:center;justify-content:space-between;padding:5px 13px;margin:5px 0;font-size:14px",r){f===-1?i.dataset.loop="woods":i.dataset.stop=f,f===-1&&(i.style.background="#35685b"),i.textContent=r.title;let l=document.createElement("span");l.style.color="#ffce8d",l.textContent=`${Math.round(tt(p,r).reduce((g,M,s,m)=>g+it(M.x-(m[s-1]||p).x,M.z-(m[s-1]||p).z),0))} m`,i.append(l)}else i.textContent="닫기";i.onclick=()=>{e.close(),r&&a.walk(r)},e.append(i)}document.body.append(e),e.showModal()}function o(a){return de.find((p,y)=>y!==3&&it(a.x-p.x,a.z-p.z)<1.3)}return{open:t,route:tt,outlook:o,dispose(){e?.remove()}}}function It(e){let t=Rt(e),o=co(e),a=zt(e),p=io(),y={...de[2],first:!0};return{nav:At,height:_e,trail:p,entry:{az:180.3,pitch:-3.6},offset:-4.1,photo:y,dispose:p.dispose,tick(n){t?.(n),o(n,e.camera),a(n)}}}worldResult=It(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
