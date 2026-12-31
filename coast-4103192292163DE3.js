/*bromo*/export function build(worldContext){let worldResult;
var Wt=Object.defineProperty;var jt=(e,t,o)=>t in e?Wt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Oe=(e,t,o)=>jt(e,typeof t!="symbol"?t+"":t,o);var yt=W("BoxGeometry");var bt=W("BufferAttribute"),Ct=W("BufferGeometry");var ae=W("Color");var vt=W("Data3DTexture");var St=W("DataTexture");var Ae=W("DoubleSide");var Tt=W("Float32BufferAttribute");var Mt=W("Frustum");var Ze=W("LinearFilter");var Ft=W("Matrix4");var Ye=W("Mesh");var Me=W("MeshLambertMaterial");var Bt=W("PlaneGeometry");var _t=W("RGFormat");var At=W("RedFormat");var Gt=W("RepeatWrapping");var Rt=W("ShaderMaterial");var ct=W("Vector2"),me=W("Vector3");function W(e){return worldContext.T[e]}var q=Math.PI/180,se=2*Math.PI,z=(e,t,o)=>e+o*(t-e),Ee=e=>Math.max(0,Math.min(e,1)),H=e=>Math.exp(-e*e);function S(e,t,o){let a=Ee((o-e)/(t-e));return a*a*(3-2*a)}function de(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:z(t[o-1],t[o+1],Ee((e-t[o-2])/(t[o]-t[o-2])))}function be(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function et(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),a=Math.imul(o^o>>>14,2146121005);return(Math.imul(a^a>>>15,2221713035)>>>0)/2147483648-1}function G(e,t){let o=Math.floor(e),a=Math.floor(t),x=S(o,o+1,e),b=S(a,a+1,t);return z(z(et(o,a),et(o+1,a),x),z(et(o,a+1),et(o+1,a+1),x),b)}var I=(e,t=e,o=0,a=1)=>new ae(e).lerp(new ae(t),Ee(o)).multiplyScalar(a),U=class{constructor(){Oe(this,"p",[]);Oe(this,"c",[]);Oe(this,"f",[]);Oe(this,"data",[])}v(t,o,a,x,b){let n=this.p.length/3;return this.p.push(t,o,a),typeof x=="number"&&(x=new ae(x)),this.c.push(x.r,x.g,x.b),b!==void 0&&this.data.push(b),n}patch(t,o,a,x=!1){let b=t+1;for(let n=0;n<=o;n++)for(let d=0;d<=t;d++){if(a(d/t,n/o,d,n),!d||!n)continue;let f=this.p.length/3-1,r=f-(x?1:b),c=f-(x?b:1);this.f.push(f,r,c,r,f-b-1,c)}}pole(t,o,a,x,b,n=5,d=!1){let f=new me(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),r=Math.abs(f.z)<.91?new me(0,0,1):new me(1,0,0);r.cross(f).normalize();let c=new me().crossVectors(f,r),u=this.p.length/3;for(let g=0;g<n;g++){let M=se*g/n,s=Math.cos(M),h=Math.sin(M),i=r.x*s+c.x*h,C=r.y*s+c.y*h,v=r.z*s+c.z*h,l=this.v(t[0]+i*a,t[1]+C*a,t[2]+v*a,b);this.v(o[0]+i*x,o[1]+C*x,o[2]+v*x,b);let y=u+2*((g+1)%n);this.f.push(l,y,l+1),x>0&&this.f.push(y,y+1,l+1),d&&g>0&&g+1<n&&this.f.push(u,y,l,u+1,l+1,y+1)}}mesh(t,o,a,x=!1){let b=new Ct,n=(r,c,u)=>b.setAttribute(r,new Tt(c,u));n("position",this.p,3),n("color",this.c,3),this.data.length&&n("field",this.data,1),b.setIndex(this.f),b.computeVertexNormals();let d=b.attributes.normal;for(let r=0;r<d.count;r++)d.getX(r)===0&&d.getY(r)===0&&d.getZ(r)===0&&d.setXYZ(r,0,1,0);let f=new Ye(b,a??new Me({vertexColors:!0,side:Ae}));return f.name=o,f.receiveShadow=f.castShadow=x,t.add(f),f}},Kt=`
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
`;function Ge(e,t,{field:o=!1,surface:a="",motion:x="",uniforms:b={},declarations:n=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=d=>{Object.assign(d.uniforms,b);let f=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${n}
`;d.vertexShader=f+(o?`attribute float field;
`:"")+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${x}`),d.fragmentShader=f+Kt+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${a}`)},e}function qe(){return Ge(new Me({vertexColors:!0,side:Ae}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{min:ze,max:We,abs:Le,hypot:tt,sin:He,cos:wt,PI:Ve}=Math,he=-89,ce=153;function Y(e){if(e>9){let t=(e-9)/138;return 72*t-5.3*He(4*Ve*t)+2.9*He(7*Ve*t)}if(e<-12){let t=(-e-12)/71;return-3-77*t+5*He(4*Ve*t)-3*He(2*Ve*t)}return(e-9)/7}function Re(e,t,o){return Le(e-t)<o?.5+.5*wt(Ve*(e-t)/o):0}var te=e=>3.4+10.9*Re(e,-2,26)+4.4*Re(e,-13,11)+5.4*Re(e,-47,10)+6.2*Re(e,-83,11)+5*Re(e,69,12)+6.6*Re(e,147,13),Ce=24,ve=132;function Lt(e){return e=ze(1,We(0,e)),e*e*(3-2*e)}var rt=e=>Lt((e-Ce)/22)*Lt((ve-e)/22),Dt=e=>rt(e)*(te(e)+11.4+1.95*He(e*.116)+.9*wt(e*.21)),ue=e=>ze(te(e),3.4)+1.6*Re(e,58,9)+2.1*Re(e,86,9),xe=e=>Y(e)-Dt(e),ie=e=>ze(Y(e)-te(e),xe(e)-ue(e)),Fe=e=>Y(e)+te(e),ke=e=>Dt(e)-te(e)-ue(e),je=(e,t)=>t?xe(e):Y(e),Xt=(e,t)=>t?ue(e):te(e);function ot(e,t){return Le(e-Y(t))>te(t)+1e-7||Le(e-xe(t))<Le(e-Y(t))&&Le(e-xe(t))<=ue(t)+1e-7}function it(e,t){let o=-t;return Number.isFinite(e)&&o>=he&&o<=ce&&(Le(e-Y(o))<=te(o)+1e-7||Le(e-xe(o))<=ue(o)+1e-7)}function $t(e,t,o){let a=We(1,Math.ceil(tt(t,o)/.13));t/=a,o/=a;for(let x=0;x<a;x++){let b=-e.z,n=ze(ce,We(he,b-o)),d=e.x+t,f=ot(e.x,b),r=Math.sign(d-je(n,f));if(it(d,-n)&&(ke(b)<=0||ke(n)<=0||f===ot(d,n))){e.x=d,e.z=-n;continue}let c=M=>je(M,f)+r*Xt(M,f),u=(c(b+.05)-c(b-.05))*10,g=ze(ce,We(he,b+(u*(d-c(b))-o)/(1+u*u)));e.x=c(g),e.z=-g}}function Pt(e,t,o,a){let x=Math.ceil(tt(o,a)/.14);for(let b=1;b<=x;b++)if(!it(e+o*b/x,t+a*b/x))return(b-1)/x;return 1}var Et={valid:it,move:$t,sight:Pt},Se=[[-83,"서쪽 모래 바다",177,-6],[-47,"바톡 침식골",183,-5],[-11.6,"분화구 포토존",181.4,-5.8],[0,"일출 전망점",109.2,1],[69,"운해 마루",182,-6],[147,"페난자칸 전망대",185,-7]].map(([e,t,o,a])=>({x:e===0?0:e===-11.6?-3.45:Y(e),z:-e,az:o,pitch:a,title:t}));for(let[e,t,o,a,x]of[[58,"고사리 숲 굽이",26,8,!0],[86,"대나무 쉼터 뒤편",208,-5,!0],[109,"운해 가장자리",181,-9,!1],[46,"바톡 옆모습 전망턱",187,-7,!1]])Se.push({x:je(e,x),z:-e,title:t,az:o,pitch:a});function pt(e,t){let o=-e.z,a=-t.z,x=ot(e.x,o),b=ot(t.x,a);if(!t.via&&tt(e.x-t.x,e.z-t.z)<6&&Pt(e.x,e.z,t.x-e.x,t.z-e.z)===1)return[t];let n=[];function d(r,c){let u=n.at(-1)||e;tt(r-u.x,c+u.z)>.04&&n.push({x:r,z:-c})}function f(r,c,u){let g=Math.ceil(Le(c-r)/1.4);d(je(r,u),r);for(let M=1;M<=g;M++){let s=r+(c-r)*M/g;d(je(s,u),s)}}if(x!==b){let r=o+a<=Ce+ve?Ce:ve;f(o,r,x),f(r,a,b)}else if(t.via==="woods"&&!x&&ze(o,a)<=Ce&&We(o,a)>=ve){let[r,c]=o<a?[Ce,ve]:[ve,Ce];f(o,r,!1),f(r,c,!0),f(c,a,!1)}else f(o,a,x);return n.push({x:t.x,z:t.z}),n}var{sin:R,cos:K,tan:Xe,abs:nt,min:Z,max:Ke,hypot:xt,pow:Qt}=Math,J=3.24,Zt=2606.65,we=(e,t=J)=>1.65+(e-Zt)/t,lt=(e,t)=>2124+8*G(e/760,t/530)+3*G(e/142,t/184)+9*R(t*.0019+e*.001)+14*S(1200,3300,-e)-637*S(4300,6120,e),kt=(e,t,o)=>z(2112,o,S(153,368,xt(e-459,.84*(t-2816))));function Yt({root:e,low:t}){let o=new U,a=new U,x=[0,2429,54,2426,86,2431,108,2436,153,2413,222,2371,305,2312,410,2243,500,2194,596,2145,768,2110,930,2086];a.patch(t?154:264,t?29:47,(f,r)=>{let c=(f-.5)*se,u=c-.35*R(c),g=R(u),M=K(u),s=930*(.53*r+.47*r*r),h=s/470,C=11*(u+.047*R(3*u+1.6*h)+.026*R(7*u+1.1*h)+.011*R(16*u-2.4*h))+.49*R(6*u+2*h)+.2*R(8*u+4*h),v=nt(K(C)),l=.51*S(535,165,s),y=H((v-l)/(.12+.075*h)),p=Qt(v,.73+.31*G(5*g,5*M)),T=.5+.5*K(4*C+2.3*R(7*u+h)),m=S(99,330,s)*S(818,533,s),F=G(41*g+1.7*h,41*M-1.9*h),B=s*(1+.079*R(3*u+1.1)+.053*R(5*u)+.037*G(4*g+h,M*6)+.068*(p-.5)*m),_=-294+B*g,A=2974-B*M,D=y*m,L=H(v*2.3)*S(395,602,s)*S(831,631,s),P=S(155,534,s)*S(824,628,s)*(12-15*M-9*g),w=Z(2440,de(s,x)+P-D*(13+5*F)+L*6+(6*R(4*u)+4*R(9*u))*S(31,109,s)*S(200,120,s)+m*(44*(p-.56)+11*(T-.5)+6*F)+4*G(_*.02,A*.021)),E=.64+.43*G(.012*_,.012*A)-.51*m*p+.23*R(3*u),N=m*S(.56,.98,p)*(.54+.31*T+.15*F),k=m*S(.63,.09,v)*(1-L),O=I(9591096,3492914,E,.69+.21*F+.52*p).lerp(new ae(3156018),(.74-.67*p)*m).lerp(new ae(12753253),.43*N+.46*L).lerp(new ae(2369076),.56*D+.34*k).multiplyScalar(1+.28*N-.28*k-.23*D);a.v(_/J,we(kt(_,A,w)),A/J,O,-1-m*(.62+.38*T))},!0);let b=[0,2141,105,2154,163,2196,207,2240,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],n=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];o.patch(t?145:228,t?34:51,(f,r)=>{let c=se*(f-.5),u=R(c),g=K(c),M=de(r,n),s=S(50,267,M)*S(760,293,M),h=S(.72,-1,g+.37*u),i=.88*G(7*u,6*g)+.36*G(19*u,19*g),C=30*c+.021*M+2.5*R(4*c+M*.002),v=.65*R(C)+.45*R(2.4*C)+.54*G(31*u+M*.004,34*g),l=S(319,468,M)*S(1210,794,M),y=de(c/q,[-180,500,-135,485,-90,290,-45,230,0,215,45,230,90,245,135,410,180,500]),T=(M+(y-281)*Z(1,M/281)*S(1170,286,M))*(1+.026*R(3*c+.82)+.037*i+.012*l*v),m=328+T*u,F=3788-T*g,B=s*(-35+h*91+12*i+5*R(12*c)),_=S(312,498,M)*S(1064,569,M)*(53*R(3*c+1.7)+19*i),A=M+9*i+4*R(8*c)+5*v,D=H((A-253)/13)+.72*H((A-322)/16),L=H((A-234)/12)+.65*H((A-349)/16),P=S(327,210,M)*S(85,204,M)*v,w=Z(2398,de(M,b)+B+_+(10*v+7*i)*l+6*P+5*G(m*.047,F*.04)+8*D-6*L),E=G(m*.018,F*.016)+.25*v,N=S(274,197,A+8*E),k=H((A-282)/23),O=S(.58,.97,g)*S(300,477,M)*S(960,485,M),ye=I(5720392,14204057,.54+.28*E+.14*i,.8+.23*l*v).lerp(new ae(5853274),O*S(-.5,.47,-v+.35*E)).lerp(new ae(2630454),Ee(.94*N+.58*L)).lerp(new ae(14997136),D*Ee(.37+.33*E)).lerp(new ae(16768942),k*Ee(.74+.26*i+.17*E)).multiplyScalar(1-.32*N-.19*L);o.v(m/J,we(kt(m,F,w)),F/J,ye,s+l*.46)},!0);let d=Ge(new Me({vertexColors:!0,side:Ae}),"bromo-scree-v2",{field:!0,surface:`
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
    `});a.mesh(e,"바톡 · 방사상 침식곡",d),o.mesh(e,"브로모 · 북벽과 유황 화구",d)}function ut(e,t){let o=R(e),a=K(e),x=G(9*o+1.7*t,9*a-.77*t),b=9*e+1.62*x+.48*G(22*o,22*a+2*t),n=R(b),d=S(.04,.86,t)*(.63+.21*x),f=H(n/(.32+.18*(1-t))),r=H((nt(n)-d)/.18)*S(.05,.52,t),c=G(72*o+3*t,72*a-2*t);return 1-.97*f-.52*r+.21*c+.14*x}function Jt({root:e,low:t}){let o=new U,a=new U,x=new U,b=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];o.patch(t?126:192,t?25:38,(s,h)=>{let i=z(-3800,2500,s),C=z(3170,6410,h),v=G(i*.007+2.4*h,C*.0027)+.45*G(i*.023+C*.012,C*.005),l=h+.059*v+.07*K(i*.0037),y=S(.07,.36,l)*S(1,.55,l),p=H((i+877)/726)*H((C-4574)/695),T=xt((i+1125)/710,(C-4519)/646),m=S(382,789,xt((i-328)*.81,C-3788)),F=2068+(de(i,b)-2068+44*v)*y*m+p*(98*H((T-.79)/.17)-232*H(T/.59)),B=I(4603202,12489838,.44+.32*v+.18*y).lerp(new ae(4347449),S(1200,2320,-i)*.8);o.v(i/J,we(F),C/J,B)});let n=187.7*q,d=R(n),f=-K(n),r=J,c=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];a.patch(t?106:172,t?22:35,(s,h)=>{let i=(s-.5)*se,C=R(i),v=K(i),l=9340*h**1.52,y=22430-l*v,p=C*l*(1+.086*R(3*i)+.078*R(5*i+.4)),T=d*y-f*p,m=f*y+d*p,F=.65*R(17*i+l*9e-4)+.36*R(38*i)+G(T*.003,m*.003),B=nt(R(12*i+1.4*R(3*i)+l*6e-4)),_=S(90,720,l)*S(5280,2110,l),A=de(l,c)+_*(55*(B-.61)+24*F)+S(260,1580,l)*(28*F+33*R(i*7)+139*G(59e-5*T,53e-5*m));a.v(T/r,we(A-(T*T+m*m)/147e5,r),m/r,I(2503758,9667198,.23+.24*F+.21*S(2500,3450,A)+.17*B*_))});for(let s=0;s<3;s++){let h=[[66,157],[70,228],[122,269]][s];x.patch(t?106:170,t?6:10,(i,C)=>{let v=z(...h,i),l=R(v*q),y=-K(v*q),p=G(43*l+2*C,43*y)+.54*G(98*l-C*4,y*92)+.26*G(261*l,261*y),T=s===0?-1.42+1.57*H((v-95.32)/4.13)+1.105*H((v-101.43)/2.18)+.17*p:s===1?-2.2+1.05*H((v-82)/9)+1.97*H((v-141)/11)+.41*p:de(v,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*p,m=[2970,2340,2040][s]+91*p+611*(C-.61),F=(C-.61-.051*p)**2*(18+3*p)+.17*p,B=T-F-7*S(.06,0,Z(i,1-i)),_=I(2505300,7626853,.35+.26*p,.75+.33*C);x.v(m*l,1.65+m*Xe(B*q),m*y,_)},!0)}x.patch(t?80:127,t?8:13,(s,h)=>{let i=z(199,344,s),C=R(i*q),v=-K(i*q),l=G(19*C+h*2.8,21*v)+.49*G(57*C-3*h,55*v+h),y=ut(i*q,h*1.3)-.54,p=1150+875*h+85*l+126*R(i*.216)-113*y,T=de(i,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*l,m=S(0,.61,h+.063*l)*S(1,.72,h);x.v(p*C,z(-229,1.65+p*Xe(T*q)+58*y,m),p*v,I(1519414,8290905,.28+.19*l+.43*y))},!0);let u=qe();o.mesh(e,"위도다렌 · 오래된 화구",u);let g=qe(),M=g.onBeforeCompile;g.customProgramCacheKey=()=>"tengger-semeru",g.onBeforeCompile=s=>{M(s),s.vertexShader=s.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .392;
      #endif`)},a.mesh(e,"스메루 · 22 km 너머",g),x.mesh(e,"이양·라웅과 남쪽 안부",u)}function eo({root:e,low:t}){let o=new U,a=new U,x=new U,b=be(3804);o.patch(t?48:66,t?39:52,(r,c)=>{let u=z(-6800,6400,r),g=z(-5200,7760,c),M=lt(u,g),s=.52+.33*G(.004*u,.0025*g)+.18*G(u*.022,g*.017);o.v(u/J,we(M),g/J,I(6050126,11440512,s))});let n=Ge(new Me({vertexColors:!0}),"bromo-plain-v1",{surface:`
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
    `});o.mesh(e,"라웃 파시르 · 모래바다",n);for(let r=0;r<(t?8:14);r++){let c=41*b()-24,u=r%3===1;a.patch(t?44:72,1,(g,M)=>{let s=(u?1180:3390)*(1-g)+395*g+121*R(5*g)+c*R(7*g)+3*M+3*r,h=(u?690:1740)*(1-g)+2825*g+73*R(9*g+r*.04)+6*M+8*r;a.v(s/J,we(lt(s,h)+2.1+b()),h/J,r%3?5851201:12426621)},!0)}a.mesh(e,"모래에 남은 타이어 자국");let d=lt(459,2816)+3;function f(r,c,u,g,M,s,h,i=1){x.patch(4,1,(C,v)=>{let l=C*se+Math.PI*.25,y=v?i:1;x.v((459+r+u*K(l)*y*.707)/J,we(d+M+v*s),(2816+c+g*R(l)*y*.707)/J,h)})}f(0,0,124,164,-13,13,4801088),f(0,0,124,164,0,.1,9799032,0);for(let r of[-1,1])f(61*r,0,3,162,0,4,3748659),f(0,81*r,124,3,0,4,3748659),f(10*r,-80,8,9,0,14,6377540,.37);for(let r=0;r<10;r++){let c=(r%2?1:-1)*36,u=(r>>1)*31-61;f(c,u,12,12,0,6,5585713);for(let g=0;g<(r===6?6:2);g++)f(c,u,23-3*g,21-3*g,6+4*g,6,2433830,.42)}x.mesh(e,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function to({root:e,low:t,light:o}){let a=new U,x=new U,b=new U,n=be(1177),d=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],f=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function r(s,h,i){let C=R(h*q),v=-K(h*q),l=G(21*C+1.4*i,23*v-i)+.46*G(57*C,57*v+3*i)+.21*G(C*103,v*103),y=ut(h*q,i*1.6)-.52,p=(s?945:1450)+(s?670:810)*i+92*l+113*R(8*h*q)-76*y,T=de(h,s?d:f),m=i-.53+.11*l+.05*R(h*.58),F=T-(m<0?26:11)*m*m+.42*l-.33*K(h*.21+2*i)-17*S(10,0,Z(h-63,160-h));return[C*p,1.65+Xe(F*q)*p+y*S(.56,.21,i)*64,p*v,l+.96*y]}for(let s=0;s<2;s++)a.patch(t?114:180,t?11:19,(h,i)=>{let[C,v,l,y]=r(s,z(63,160,h),i),p=G(.025*C,.025*l)+.34*G(.046*C,.046*l);a.v(C,v,l,I(s?1848373:2569546,s?7763532:6903890,.34+.22*y+.29*p,.72+.47*i))},!0);let c=[7439183,9729874,5588281,5267004,10197086,5851186];for(let s=0;s<(t?46:94);s++){let h=106+n()*24,i=.27+n()*.29,C=.41+n()*1.45,v=c[s%6];x.patch(3,4,(l,y)=>{let[p,T,m]=r(1,h+C*(l+.11*y),i+.075*y);x.v(p,T+2.4,m,I(v,5065259,.13+.11*K(4*se*l),.74+.16*K(2*se*y)))},!0)}for(let s=0;s<(t?54:104);s++){let h=114+11*n(),[i,C,v]=r(1,h,.46+.085*R(.74*h)+.093*n()),l=1.45+2.3*n(),y=C+2.2,p=[6835e3,13679e3,10309174,5721673,6505020][s%5],T=b.v(i,y+l*.75,v,p);for(let m=0;m<4;m++){let F=i+(m>1?1:-1)*l,B=v+(m===0||m===3?1:-1)*l*.67;b.v(F,y,B,p),b.v(F,y-4,B,4340534);let _=T+1+m*2,A=T+1+(m+1)%4*2;b.f.push(T,_,A,_,A,_+1,_+1,A,A+1)}}a.mesh(e,"깔데라 동쪽 벼랑 · 겹능선",qe()),x.mesh(e,"능선 밭뙈기"),b.mesh(e,"점점이 흩어진 동쪽 지붕");let u=new U;for(let s=0;s<2;s++)u.patch(t?52:76,4,(h,i)=>{let C=z(75,148,h)*q,v=R(C),l=-K(C),y=G(33*v+s,l*33+i*.5)+.36*G(95*v,94*l+i),p=(s?1540:2080)+i*190+57*y,T=(s?-4.69:-1.77)+.53*y+.27*R(12*C+2*s)+(.34+.24*y)*(i-.5),m=1.65+p*Xe(T*q),F=S(0,.15,Z(h,1-h))*R(i*Math.PI)*(.45+.36*G(12*v+4*s,l*11));u.v(v*p,m,l*p,16769736,F)},!0);for(let[s,h,i,C]of[[304,363,354,-48],[351,413,201,-47],[378,437,442,-37],[263,323,1190,-91]])u.patch(t?36:64,5,(v,l)=>{let y=z(s,h,v)*q,p=R(y),T=-K(y),m=G(p*12,T*12+l*.7),F=i+61*m+(l-.5)*(137+56*m),B=C+17*m+6*G(p*39,T*39+l)+11*(l-.5);u.v(p*F,B,T*F,16772833,S(0,.2,Z(v,1-v))*R(l*Math.PI)*(.62+.38*m))},!0);u.patch(t?32:48,4,(s,h)=>{let i=z(-110,15,s),C=G(i*.051,1+h*.68),v=79-.49*i+34*(h-.5)+9*C;u.v(v,-22-.21*i+5*C+2*h,i,14804722,R(h*Math.PI)*S(0,.22,Z(s,1-s))*(.33+.27*C))},!0);let g=Ge(new Me({transparent:!0,vertexColors:!0,side:Ae,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:o.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});g.forceSinglePass=!0;let M=u.mesh(e,"동녘 골짜기에 고인 운무",g);M.userData.noHorizon=!0}function oo({root:e,low:t}){let o=new U,a=[740,1120,1620,2140,2760,3900],x=[[2521,2458,2440,2366,2108,2038],[2418,2334,2216,2087,1992,1972],[2520,2467,2331,2238,2065,1793],[2558,2387,2205,2082,2019,1780],[2506,2468,2400,2159,1898,1818],[2573,2497,2198,2219,2169,1841],[2630,2396,2406,2180,2132,1827],[2617,2522,2488,2381,2149,1983],[2564,2635,2501,2410,2268,2083],[2628,2692,2633,2463,2432,2105],[2658,2707,2679,2562,2523,2093],[2691,2705,2606,2557,2379,2299],[2659,2670,2586,2525,2354,2249],[2585,2469,2697,2558,2486,2151],[2455,2345,2683,2646,2505,2208],[2371,2296,2508,2663,2436,2382],[2303,2280,2277,2502,2230,2202]];o.patch(t?133:216,t?21:33,(b,n)=>{let d=z(280,440,b)*q,f=R(d),r=-K(d),c=ut(d,Z(1,n*4.1)),u=S(.53,.12,n),g=z(518,3900,.52*n+.48*n*n)+(68-146*c)*u,M=g*f,s=g*r,h=Z(15,Math.floor(16*b)),i=[];for(let T=0;T<a.length;T++)i.push(a[T],z(x[h][T],x[h+1][T],16*b-h));let C=G(f*29+n*4,r*29-n*2)+.5*G(M*.009,s*.009)+.21*G(M*.021,s*.021),v=de(g,i)+34*C+(c-.68)*(65+59*u),l=S(0,.19+.044*C-.061*c,n)*S(0,.088,Z(b,1-b)),y=G(M*.027,s*.027)+.42*G(M*.061,s*.061),p=I(1125427,8618827,.14+.21*C+.41*c+.18*y).lerp(new ae(9465945),S(.32,.95,c+.27*y)*H((l-.58)/.24)*.77).multiplyScalar(.73+.36*l+.14*y);o.v(M/J,z(-202,we(v),l),s/J,p)},!0),o.patch(t?90:144,t?7:11,(b,n)=>{let d=z(255,454,b)*q,f=R(d),r=-K(d),c=G(21*f+n,21*r)+.42*G(f*67+n*4,r*67)+.24*G(f*138,r*138),u=1050+1260*n+75*c,g=1.05*R(5*d)-1.8+1.12*c,M=1.65+u*Xe(q*(g-17*(n-.63)**2));o.v(u*f,z(-278,M,S(0,.1,Z(b,1-b))),u*r,I(2569544,5529176,.47+.32*c))},!0),o.mesh(e,"페난자칸 · 북사면 깊은 골",qe())}function ro(e,t){let o=new Uint8Array(t*t),a=t/4608;for(let{geometry:b}of e){let n=b.attributes.position.array,d=b.index.array;for(let f=0;f<d.length;f+=3){let r=3*d[f],c=3*d[f+1],u=3*d[f+2],g=(n[r]+2304)*a-.5,M=(n[r+2]+1728)*a-.5,s=(n[c]-n[r])*a,h=(n[c+2]-n[r+2])*a,i=(n[u]-n[r])*a,C=(n[u+2]-n[r+2])*a,v=s*C-i*h;if(nt(v)<1e-7)continue;let l=Ke(0,Math.ceil(g+Z(0,s,i))),y=Z(t-1,g+Ke(0,s,i)),p=Ke(0,Math.ceil(M+Z(0,h,C))),T=Z(t-1,M+Ke(0,h,C));for(let m=p;m<=T;m++)for(let F=l;F<=y;F++){let B=((F-g)*C-(m-M)*i)/v,_=(s*(m-M)-h*(F-g))/v;if(B<0||_<0||B+_>1)continue;let A=n[r+1]+B*(n[c+1]-n[r+1])+_*(n[u+1]-n[r+1]),D=F+m*t;o[D]=Ke(o[D],Z(255,Math.round((A+220)*.7)))}}}let x=new St(o,t,t,At);return x.magFilter=x.minFilter=Ze,x.needsUpdate=!0,x}function no(e,t,o){let a=ro(e,o?512:896),x=new me().copy(t.sun),b=o?15:23;for(let n of new Set(e.map(d=>d.material))){let d=n.onBeforeCompile,f=n.customProgramCacheKey();n.reliefHeight=a,n.customProgramCacheKey=()=>f+":tengger:"+b,n.onBeforeCompile=function(r,c){d.call(this,r,c),r.uniforms.tenggerHeight={value:a},r.uniforms.tenggerSun={value:x},r.vertexShader=`
        uniform sampler2D tenggerHeight;
        uniform vec3 tenggerSun;
        varying float vTenggerLight;
        float tenggerLight(vec3 p) {
          if(tenggerSun.y < -.05 || p.y > 125.) return 1.;
          vec3 ray=tenggerSun/max(.1,length(tenggerSun.xz));
          float exposure=1.;
          float d=${o?"14.":"8."};
          for(int i=0;i<${b};i++) {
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
        reflectedLight.indirectDiffuse *= mix(vec3(.85,.89,.96),vec3(1.),vTenggerLight);`)}}return({sun:n=t.sun})=>{x.copy(n)}}function zt(e){let t=e.root.children.length;Yt(e),Jt(e),eo(e),to(e),oo(e);let o=e.root.children.slice(t).filter(a=>!a.material.transparent);return no(o,e.light,e.low)}var{sin:Ie,cos:$e,abs:It,min:ao,hypot:so}=Math;function at(e,t,o,a,x,b,n,d,f,r){let c=so(o,a),u=o/c,g=a/c,M=r>=2?4:3,s=Ie(f)*.48,h=.09*c*$e(f),i=d.clone().multiplyScalar(.42),C=d.clone().lerp(I(12240741),.23),v=i.clone().lerp(I(7889466),.42),l;for(let y=0;y<=M;y++){let p=y/M,T=4*p*(1-p),m=h*T,F=t[0]+o*p-g*m,B=t[1]+x*p+b*T,_=t[2]+a*p+u*m;if(y===M){let w=e.v(F,B,_,C,1);e.f.push(l,l+1,w);break}let A=n*(y===M-1?.105:.036-.012*p),D=s+.32*Ie(f+3*p),L=y?d.clone().lerp(C,p*.55):v,P=e.v(F+A*g,B-A*D,_-A*u,L,p);if(e.v(F-A*g,B+A*D,_+A*u,y?L.clone().multiplyScalar(.64):i,p),y&&e.f.push(l,l+1,P,P,l+1,P+1),l=P,!!y)for(let w=-1;w<=1;w+=2){let Q=function(j,V){let le=O*j-V*oe*w,Te=k*j*(1.32-.32*j)+V*oe*.45,Ue=X*j+ye*j*(.44-1.44*j)+V*oe*(D+.34*w),st=$.clone().lerp(C,j*j*.64).multiplyScalar(V<0?.64:1);return e.v(F+le*u-Te*g,B+Ue,_+le*g+Te*u,st,p+(1-p)*j)};if(!r&&w!==(y%2?1:-1))continue;let E=Ie(f+2.31*y+w),N=n*(1.14-.52*p)*(.91+.15*E),k=w*N,O=c*(.31+.07*E-.06*p),ye=N*(.72+.29*$e(f+w*y)),X=(x+b*(4-8*p))*O/c*.54+k*D,oe=N*(r>=2?.185:.23),re=P+(w+1)/2,$=d.clone().multiplyScalar(.83+.21*E+.24*p),_e=r===3?.32:.48,pe=Q(_e,-1),ne=Q(_e,1);if(e.f.push(re,ne,pe),r===3){let j=Q(.71,-.72),V=Q(.71,.72);e.f.push(pe,ne,j,ne,V,j,j,V,Q(1,0))}else e.f.push(pe,ne,Q(1,0))}}}function Nt({root:e,low:t,needles:o,height:a,post:x,panels:b,tiles:n}){let d=be(4346447),f=new U,r=(s,h)=>[4,5,8,9].some(i=>{let C=Se[i],v=-C.z-h;return v>0&&It(s-C.x+.11*v)<3+.16*v});for(let s=33;s<123;s+=18){let h=new U,i=new U,C=new U;for(let l=0;l<14;l++){let y=s+(l+.4*d())*18/14,p=l%2===0,T=-y;if(!p&&ke(y)<4)continue;let m=p?ie(y)-1.4-2.2*d():xe(y)+ue(y)+1.7+d()*(ke(y)-3.4);if(r(m,y)||p&&It(y-86)<3.7)continue;let F=a(m,T)-.35,B=5.1+d()*5.8,_=.5*(d()-.5),A=.09+B*.008,D=L=>[m+L*_,F+B*L,T+.17*L];h.pole(D(0),D(.48),A,A*.63,4929838,7),h.pole(D(.48),D(1),A*.63,.026,7426875,5);for(let L=0;L<13;L++){let P=.29+.053*L,w=D(P),E=L*2.399+y,N=(.76+d()*.45)*B*(1.26-P)*.32,k=$e(E)*N,O=Ie(E)*N;h.pole(w,[w[0]+k,w[1]+.39*N,w[2]+O],.042,.009,5653561,3);let ye=d(),X=t?.52:d(),oe=N>1.85,re=t?2:oe?4:3;for(let $=0;$<re;$++){let Q=$===re-1?1:.22+.72*$/(re-1)+.1*ye,_e=($%2?1:-1)*(L%2?1:-1),pe=[w[0]+Q*k,w[1]+.39*Q*N,w[2]+Q*O],ne=$===3?1-X:d(),j=E+4*ne+$*2.4,V=_e*($===re-1?.14:.4+.35*X+.17*ne),le=(.43+.12*ne)*N+.22,Te=.38*le+.1,Ue=I(1522736,8888402,.16+.34*P+.34*ne),st=t?oe||$===0?1:0:oe&&$%2===0?3:1;at(i,pe,le*$e(E+V),le*Ie(E+V),le*(.31*ye-.13+.25*P),le*(.28+.17*ne),Te,Ue,j,st)}}}for(let l=0;l<(t?18:35);l++){let y=s+d()*18,p=-y,T=l%2===0;if(!T&&ke(y)<2.7)continue;let m=T?ie(y)-.32-d()*1.35:xe(y)+ue(y)+.45+d()*.73,F=a(m,p)-.06,B=.44+.63*d(),_=I(2113059,5858599,d());for(let A=0;A<5;A++){let D=A*2.4+y,L=B*$e(D),P=B*Ie(D),w=.39+.36*d(),E=I(6920513,11839053,d());t&&A===4||at(C,[m,F,p],L,P,B*(w-.11),.36*B,.21*B,_.clone().lerp(E,.46),D,t?1:2)}}for(let[l,y,p]of[[h,"숲길 · 줄기"],[i,"숲길 · 늘어진 잎",o]])if(l.p.length){let T=l.mesh(e,y,p,!0);T.geometry.computeBoundingBox(),T.geometry.boundingBox.expandByScalar(.15),n.push(T)}let v=C.mesh(e,"숲길 · 고사리",o);v.userData.noHorizon=!0,b.push([s,v])}for(let s of[!1,!0]){let h;for(let i=35;i<123;i+=.5){if(ke(i)<1.65){h=null;continue}let C=s?xe(i)+ue(i)+.57:Y(i)-te(i)-.57,v=-i,l=a(C,v),y=[C,l+.71,v];Number.isInteger(i)&&i%2===0&&(x.pole([C,l-.19,v],[C,l+.9,v],.062,.05,8936242,6,!0),x.pole([C,l+.73,v],[C,l+.84,v],.067,.066,s?5619108:16233043,6)),h&&x.pole(h,y,.024,.024,10056011,4),h=y}}let c=ie(86)-3.3,u=-86,g=a(ie(86),u),M=g+2.82;for(let s of[-1,1])for(let h of[-1,1]){let i=c+s*1.16,C=u+h*1.38;f.pole([i,ao(g,a(i,C))-.35,C],[i,g+2.08,C],.098,.081,7819569,7);for(let v=0;v<6;v++)f.pole([i,g+.35*v,C],[i,g+.35*v+.043,C],.102,.1,12622436,7)}for(let s=-16;s<=16;s++)for(let h of[-1,1]){let i=u+s*.116;f.pole([c,M,i],[c+h*1.65,g+2.03,i],.094,.091,s%3?6439478:7623488,6,!0)}for(let s=-5;s<=5;s++)f.pole([c+.226*s,g-.03,u-1.53],[c+.226*s,g-.03,u+1.53],.136,.136,9398341,6,!0);f.mesh(e,"숲길 · 산막",void 0,!0)}var ge=3.24,mt=(e,t=ge)=>1.65+(e-2606.65)/t,ft=new ct(-294/ge,2974/ge),Qe=new ct(328/ge,3788/ge);function co(){let e=be(47329),t=new Uint8Array(32**3*2);for(let a=0;a<t.length;a++)t[a]=e()*256;let o=new vt(t,32,32,32);return o.format=_t,o.wrapS=o.wrapT=o.wrapR=Gt,o.magFilter=o.minFilter=Ze,o.needsUpdate=!0,o}var dt=`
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
`,Ot=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function qt(e,t,o,a,x,b,n){let d=new Rt({uniforms:a,vertexShader:x,fragmentShader:b,transparent:!0,depthWrite:!1}),f=new Ye(o,d);return f.name=t,f.userData.noHorizon=!0,f.renderOrder=n,e.add(f),f}function io({root:e,low:t},o){let a=new Bt(3020,1700,t?56:86,t?36:54);a.rotateX(-Math.PI/2).translate(0,0,1020);let x=a.attributes.position,b=new Float32Array(x.count*4);for(let r=0;r<x.count;r++){let c=x.getX(r),u=x.getZ(r),g=c*ge,M=u*ge,s=mt(2124+8*G(g/760,M/530)+3*G(g/142,M/184)+9*Math.sin(M*.0019+g*.001)+14*S(1200,3300,-g)-637*S(4300,6120,g)),h=Math.hypot(c-ft.x,u-ft.y),i=Math.hypot((c-Qe.x)*.87,(u-Qe.y)*1.1),C=S(138,230,h)*S(212,342,i),v=S(40,152,Math.hypot(c-459/ge,u-2816/ge)),l=S(0,275,1510-Math.abs(c))*S(0,245,850-Math.abs(u-1020)),y=S(0,290,1220-u+Math.max(0,-c-640)*.65+Math.max(0,c-360)*.69),p=133*Math.exp(-h*h/114e3)+178*Math.exp(-i*i/145e3),T=u-.22*c+p+47*G(c*.004,u*.005),m=.23+.77*Math.max(H((T-596)/159),H((T-1030)/235)),F=S(20,111,Math.abs(c-.163*u))*S(0,1,v),B=l*C*y*(.13+.87*F)*S(-174,-152,s);b.set([B,m,p,s],4*r),x.setY(r,Math.min(mt(2146),s+6))}a.setAttribute("basin",new bt(b,4)),a.computeBoundingSphere(),a.boundingSphere.radius+=52;let n=dt+`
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
  `,d=dt+`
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
      ${Ot}
    }
  `,f=t?2:3;for(let r=0;r<f;r++){let c={...o,layer:{value:r/(f-1)},cone:{value:ft},vent:{value:Qe}};qt(e,"라웃 파시르 · 골짜기 운해",a,c,n,d,2+r)}}function Ut({root:e,low:t},o,a,x){let b=x?t?7:10:t?12:21,n={value:b},d=qt(e,x?"스메루 · 정상의 옅은 연기":"브로모 · 유황 증기",new yt(270,188,192),{...o,samples:n},`
      varying vec3 world,local;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,dt+`
      varying vec3 local;
      uniform int samples;
      void main(){
        vec3 ray=normalize(world-cameraPosition);
        vec3 face=(sign(ray)*vec3(135.,94.,96.)-local)/(ray+vec3(1e-7));
        float ds=min(face.x,min(face.y,face.z))/float(samples);
        vec3 entry=local+vec3(43.,94.,0.);
        float t=${x?"seconds*.61+89.":"seconds"};
        float mass=0.,glow=0.;
        for(int i=0;i<${b};i++){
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
        gl_FragColor=vec4(rgb,(1.-exp(-mass))*${x?".31":".92"});
        ${Ot}
      }
    `,1);return d.scale.setScalar(x?.64*8.27/ge:1),d.position.copy(a).addScaledVector(new me(43,94,0),d.scale.x),f=>{n.value=f?Math.ceil(b*.68):b}}function Ht(e){let{light:t}=e,o={seconds:t.clock,beam:{value:t.sun},spectrum:t.solarRGB,cells:{value:co()}};io(e,o);let a=Ut(e,o,new me(Qe.x,-108,Qe.y),!1),x=187.7*q,b=ge,n=22430,d=new me(Math.sin(x)*n/b,mt(3676-n*n/147e5,b)-3,-Math.cos(x)*n/b),f=Ut(e,o,d,!0),r=!1;return function({quality:u=1}){let g=u<(r?.82:.73);g!==r&&(r=g,a(r),f(r))}}var{abs:ee,min:Be,max:Pe,cos:Ne,sin:fe,hypot:ht}=Math;function po(e){let t=Pe(0,Be(138,e-9)),o=Pe(0,Be(65,-e-16));return-(3.65*S(0,22,-e)*S(61,24,-e))+47.8*(t/138-fe(t*se/69)/(2*se))-8*(o/65-fe(o*se/32.5)/(2*se))+.065*fe(e*.31)-.008*e*S(23,13,ee(e))}function De(e,t){let o=Pe(he,Be(ce,-t)),a=ht(Pe(0,ie(o)-e,e-Fe(o)),o+t),x=po(o)-.012*e+.012*Y(o)*S(0,14,ee(o))+.018*fe(.63*e)*fe(.47*t);if(o>Ce&&o<ve){let f=rt(o),r=S(Y(o)+1,xe(o)-1,e);x+=f*r*(-1.12+.46*fe(o*.16));let c=Be(e-xe(o)-ue(o),Y(o)-te(o)-e);x+=S(.65,4.7,c)*(.68+.14*Ne(.75*o))}if(!a)return x;let b=G(.041*e,.055*t)+.4*G(.145*e,.15*t)+.1*G(.8*e,.74*t),n=gt(o,a)*S(3,37,a)*S(151,77,a),d=(.58+.19*b+.62*n)*a*S(0,8,a);return z(x-Pe(0,d),-167+12*b,S(115,235,a))}function gt(e,t){let o=e*.083+.009*t+G(e*.023,t*.012)*1.14,a=ee(fe(o)),x=.64*S(98,17,t);return .77*S(.59,.03,a)+.52*S(.25,.01,ee(a-x))*S(114,51,t)}function lo(e,t,o,a,x,b){let n=be(14067+x*73+a);for(let d=0;d<(o?46:106);d++){let f=z(x,b,n()),r=.43+n()**1.6*5,c=(a<0?ie(f):Fe(f))+a*r,u=-f,g=De(c,u)-.053,M=G(f*.41,r*.64),s=G(c*.14,u*.19);if(d%7===0){let l=.11+.57*n();r>l*2.3&&t.push([c,g-.14*l,u,l,.54*l,l*.85,d%2?6705734:9006679,n()*se])}if(M<-.38)continue;let h=r<2.6&&s<.1&&n()<.32,i=(.22+.44*n())*(.84+.52*M)*(h?.71:1),C=I(3625275,h?10990998:13017176,.38+.48*s+.32*n()),v=C.clone().multiplyScalar(.26);for(let l=0;l<(o?3:5);l++){let y=l*2.4+f,p=i*(.42+.56*n()),T=p*Ne(y),m=p*fe(y),F=(h?.11:.055)*p+.012,B=F*fe(y),_=-F*Ne(y),A=i*(.54+.49*n()),D=C.clone().multiplyScalar(.75+.61*n()),L=e.v(c-B,g,u-_,v);e.v(c+B,g,u+_,v);let P=c+.42*T+.09*A,w=u+.42*m;e.v(P-B,g+A,w-_,C),e.v(P+B,g+A,w+_,C),e.v(c+T+.32*A,g+A-p*.42,u+m,D),e.f.push(L,L+1,L+2,L+1,L+3,L+2,L+2,L+3,L+4)}if(h){let l=[c+.07,g+1.32*i,u];e.pole([c,g,u],l,.012,.008,C,3);for(let y=0;y<4;y++)e.pole(l,[l[0]+.057*Ne(y*2.4),l[1]+.05+n()*.054,u+.057*fe(y*2.4)],.017,.041,y?15916720:12818260,4,!0)}}}function xo({root:e,low:t,stone:o,rock:a,light:x}){let b=Ge(o(16777215,1.1),"tengger-spine-6",{field:!0,surface:`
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
 `}),n=be(78291),d=[],f=[],r=[],c=new U,u=new U,g=new Map,M=t?36:48,s=t?16:25,h=M+2*s;function i(p,T,m,F=0){let B=new U;B.patch(h,m,(A,D,L)=>{let P=z(p,T,D),w=P+F*285*(F<0?(1-D)**2:D*D),E=ie(P)-.86,N=Fe(P)+.86,k=L<s?E-285*((s-L)/s)**2:L>s+M?N+285*((L-M-s)/s)**2:z(E,N,(L-s)/M),O=-w,ye=De(k,O),X=G(k*.38,O*.43)+.55*G(2*k,1.6*O),oe=k-Y(P),re=k-xe(P),$=ee(oe)<ee(re)?oe:re,Q=Pe(Be(ee(oe)-te(P),ee(re)-ue(P)),F?ee(w-P):-1/0),_e=S(1.18,3.36,ee($)+.47*X)*.36+.64*S(-1.27,.54,Q+X*.6),pe=I(6834228,14858883,.45+.18*X,.9+.1*X).lerp(I(2110245,9797698,.47+.32*X+.12*G(k*.05,O*.04)),Be(1,_e*1.18));pe.lerp(I(2369328,6705727,.55+.24*X),S(3,16,Q)*S(-.65,.4,G(k*.088,O*.041))),ee(re)<ee(oe)&&pe.lerp(I(3616551,7102526,.42+.24*X),.44*rt(P));let ne=S(4,12,te(P)),j=G(k*.26,O*.23)+.32*X;if(pe.lerp(I(5653309,9794390,.54+.27*X),.76*ne*S(.1,.72,j)*S(1,4,ee($))),Q>2){let V=gt(w,Q),le=G(k*.086,O*.108)+.51*G(k*.235,O*.193),Te=I(1060140,8554055,.49+.27*le-.56*V+.16*X,.97-.39*V).lerp(I(3616304,9859153,.5+.43*X),S(.36,.87,le+.37*V));pe.lerp(Te,S(2,12,Q))}B.v(k,ye,O,pe,$)},!0);let _=B.mesh(e,"페난자칸 · 화산재 능선",b);_.receiveShadow=!0,_.geometry.computeBoundingBox(),r.push(_)}i(he,he,22,-1),i(ce,ce,22,1);for(let p=he;p<ce;p+=22)i(p,Be(ce,p+22),Be(ce-p,22)*(p+22>Ce&&p<ve?4:2));function C(p,T,m){return Se.some((F,B)=>{let _=p-F.x,A=T-F.z;return B===3?_>0&&ee(A-.4*_)<.43*_+m:A>0&&ee(_+.08*A)<.47*A+m})}for(let p=0;p<(t?520:1050);p++){let T=z(he,ce,n()),m=n()<.5?ie(T)-5-100*n()**1.7:Fe(T)+5+100*n()**1.7,F=-T,B=De(m,F)-.68,_=2+n()*9;if(C(m,F,_*.38)||B<-125||gt(T,Pe(ie(T)-m,m-Fe(T)))>.6)continue;if(m<ie(T)-19||m>Fe(T)+19){let w=I(1058848,6449463,.42+.41*G(m*.071,F*.067)+.17*n());u.pole([m,B,F],[m+.32,B+_*.62,F],_*.085,_*.31,w.clone().multiplyScalar(.53),4),u.pole([m+.32,B+_*.62,F],[m+.85,B+_,F+.32],_*.31,0,w,4);continue}let A=Math.floor(T/52);g.has(A)||g.set(A,[new U,new U]);let[D,L]=g.get(A);D.pole([m,B,F],[m+.35,B+_,F],_*.028,.03,4797990);let P=!t&&Pe(ie(T)-m,m-Fe(T))<11;for(let w=0;w<(t?10:17);w++){let E=w*2.4+m,N=.3+.68*n(),k=_*(.24+.18*n())*(1.21-N),O=B+_*N,ye=k*Ne(E),X=k*fe(E),oe=I(1583905,7372864,N*.55+n()*.32),re=[m+.35*N+.62*ye,O+k*.15,F+.62*X];D.pole([m+.35*N,O,F],re,.053,.012,4666666,3);let $=n()-.5,Q=n(),_e=n(),pe=n(),ne=n(),j=n(),V=k*(.56+.27*n())+.27,le=E+j*4+n(),Te=E+.67*$+.21*_e,Ue=(.29+.22*ne)*V+.11*n();at(L,re,V*Ne(Te),V*fe(Te),V*(.12+.4*Q),V*(.22+.2*pe),Ue,oe,le,P&&k>1.4?1:0)}}u.p.length&&u.mesh(e,"계곡 · 산림선");let v=Ge(new Me({vertexColors:!0,side:Ae}),"tengger-fronds",{field:!0,uniforms:{wind:x.clock},declarations:"uniform float wind;",motion:"transformed.x+=.049*field*sin(.84*wind+position.x*.34+position.z*.18);"});for(let[p,T]of g.values())for(let m of[p.mesh(e,"능선 · 카수아리나 수피"),T.mesh(e,"솔바람 · 가지 끝",v)])m.geometry.computeBoundingBox(),m.geometry.boundingBox.expandByScalar(.1),r.push(m);for(let p=he;p<ce;p+=22){let T=new U,m=Be(ce,p+22);for(let B of[-1,1]){let _;for(let A=p;A<=m;A+=1){let D=(B<0?ie(A):Fe(A))+B*.63,L=-A,P=De(D,L),w=.7+.075*n(),E=[D,P+w,L];if((A%2===0||A===p||A===m)&&(c.pole([D,P-.21,L],[D,P+w+.115,L],.059,.047,7619622,6,!0),c.pole([D,P+w-.06,L],[D,P+w+.034,L],.062,.062,A%8===0?15117399:4402724,5)),_){let N=E.map((k,O)=>(k+_[O])*.5-(O===1?.047:0));c.pole(_,N,.021,.021,9069890,4),c.pole(N,E,.021,.021,11832409,4)}_=E}lo(T,f,t,B,p,m)}let F=T.mesh(e,"능선 · 억새와 에델바이스");F.userData.noHorizon=!0,d.push([p,F])}for(let p of[he,ce]){let T=Y(p),m=te(p);for(let F=0;F<=8;F++){let B=T-m+2*m*F/8,_=-p-Math.sign(p)*.57,A=De(B,_);c.pole([B,A-.2,_],[B,A+.74,_],.066,.05,7817260),F&&c.pole([B-m/4,De(B-m/4,_)+.65,_],[B,A+.65,_],.032,.032,12355920)}}Nt({root:e,low:t,needles:v,height:De,post:c,panels:d,tiles:r}),c.mesh(e,"대나무 말뚝과 마디 · 삼줄",void 0,!0),a(f);let l=new Mt,y=new Ft;for(let[,p]of d)p.geometry.computeBoundingBox(),p.geometry.boundingBox.expandByScalar(.1);return({quality:p},T)=>{l.setFromProjectionMatrix(y.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let m of r)m.visible=l.intersectsBox(m.geometry.boundingBox);for(let[m,F]of d)F.visible=ee(T.position.z+m+11)<(p<.75?36:t?50:72)+(F.visible?5:0)&&l.intersectsBox(F.geometry.boundingBox)}}function uo(){let e;function t(a,x){a.clear(),e?.remove(),e=document.createElement("dialog"),e.id="bromoTrail",e.setAttribute("aria-label","페난자칸 능선 산책"),e.style.cssText="color:#ffefd3;background:#0f2535f7;border:1px solid #d9c99766;border-radius:20px;max-height:84dvh;overflow:auto;padding:18px;width:min(356px,89vw);box-sizing:border-box;margin:auto",e.innerHTML='<strong style="font-size:18px">페난자칸 능선 산책</strong><p style="font-size:13px;line-height:1.5;color:#cddedc">숲길은 고사리와 대나무 쉼터를 지나고, 전망길은 화산을 따라가요. 직접 움직이면 안내가 멈춰요.</p>';let b=[6,7,8,9,5,4,3,2,1,0],n=-x.z<=Ce?5:-x.z>=ve?3:null;function d(f){let r=document.createElement("div");r.textContent=f,r.style.cssText="color:#a0d4c1;font-size:13px;margin-top:12px;font-weight:600",e.append(r)}for(let f of[...n==null?[]:[-1],...b,null]){f===-1&&d("숲길로 한 번에"),f===6&&d("숲길 · 서쪽"),f===8&&d("전망길 · 동쪽"),f===5&&d("능선과 분화구");let r=f===-1?{...Se[n],via:"woods",title:Se[n].title+" · 숲길"}:Se[f],c=document.createElement("button");if(c.style.cssText="background:#ffffff10;border:1px solid #ffffff28;color:inherit;border-radius:11px;min-height:41px;width:100%;display:flex;align-items:center;justify-content:space-between;padding:5px 13px;margin:5px 0;font-size:14px",r){f===-1?c.dataset.loop="woods":c.dataset.stop=f,f===-1&&(c.style.background="#35685b"),c.textContent=r.title;let u=document.createElement("span");u.style.color="#ffce8d",u.textContent=`${Math.round(pt(x,r).reduce((g,M,s,h)=>g+ht(M.x-(h[s-1]||x).x,M.z-(h[s-1]||x).z),0))} m`,c.append(u)}else c.textContent="닫기";c.onclick=()=>{e.close(),r&&a.walk(r)},e.append(c)}document.body.append(e),e.showModal()}function o(a){return Se.find((x,b)=>b!==3&&ht(a.x-x.x,a.z-x.z)<1.3)}return{open:t,route:pt,outlook:o,dispose(){e?.remove()}}}function Vt(e){let t=zt(e),o=xo(e),a=Ht(e),x=uo(),b={...Se[2],first:!0};return{nav:Et,height:De,trail:x,entry:{az:180.3,pitch:-3.6},offset:-4.1,photo:b,dispose:x.dispose,tick(n){t?.(n),o(n,e.camera),a(n)}}}worldResult=Vt(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
