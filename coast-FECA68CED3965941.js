/*bromo*/export function build(worldContext){let worldResult;
var _e=Object.defineProperty;var Ge=(n,t,r)=>t in n?_e(n,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[t]=r;var oe=(n,t,r)=>Ge(n,typeof t!="symbol"?t+"":t,r);var de=z("BoxGeometry");var fe=z("BufferGeometry");var k=z("Color");var V=z("DoubleSide");var he=z("Float32BufferAttribute");var se=z("Mesh");var W=z("MeshLambertMaterial");var ge=z("MeshStandardMaterial");var Ce=z("ShaderMaterial");var re=z("Vector3");function z(n){return worldContext.T[n]}var I=Math.PI/180,H=2*Math.PI,v=(n,t,r)=>n+r*(t-n),Y=n=>Math.max(0,Math.min(n,1)),E=n=>Math.exp(-n*n);function G(n,t,r){let C=Y((r-n)/(t-n));return C*C*(3-2*C)}function j(n,t){let r=2;for(;r<t.length&&n>t[r];)r+=2;return r===t.length?t[r-1]:v(t[r-1],t[r+1],Y((n-t[r-2])/(t[r]-t[r-2])))}function J(n){return()=>(n=1664525*n+1013904223>>>0)/4294967296}function ce(n,t){let r=Math.imul(n,1261560445)^Math.imul(t,472329787),C=Math.imul(r^r>>>14,2146121005);return(Math.imul(C^C>>>15,2221713035)>>>0)/2147483648-1}function A(n,t){let r=Math.floor(n),C=Math.floor(t),M=G(r,r+1,n),T=G(C,C+1,t);return v(v(ce(r,C),ce(r+1,C),M),v(ce(r,C+1),ce(r+1,C+1),M),T)}var w=(n,t=n,r=0,C=1)=>new k(n).lerp(new k(t),Y(r)).multiplyScalar(C),b=class{constructor(){oe(this,"p",[]);oe(this,"c",[]);oe(this,"f",[]);oe(this,"data",[])}v(t,r,C,M,T){let f=this.p.length/3;return this.p.push(t,r,C),typeof M=="number"&&(M=new k(M)),this.c.push(M.r,M.g,M.b),T!==void 0&&this.data.push(T),f}patch(t,r,C,M=!1){let T=t+1;for(let f=0;f<=r;f++)for(let d=0;d<=t;d++){if(C(d/t,f/r,d,f),!d||!f)continue;let c=this.p.length/3-1,s=c-(M?1:T),u=c-(M?T:1);this.f.push(c,s,u,s,c-T-1,u)}}pole(t,r,C,M,T,f=5,d=!1){let c=new re(r[0]-t[0],r[1]-t[1],r[2]-t[2]).normalize(),s=Math.abs(c.z)<.91?new re(0,0,1):new re(1,0,0);s.cross(c).normalize();let u=new re().crossVectors(c,s),h=this.p.length/3;for(let o=0;o<f;o++){let g=H*o/f,e=Math.cos(g),a=Math.sin(g),p=s.x*e+u.x*a,x=s.y*e+u.y*a,l=s.z*e+u.z*a,i=this.v(t[0]+p*C,t[1]+x*C,t[2]+l*C,T);this.v(r[0]+p*M,r[1]+x*M,r[2]+l*M,T);let m=h+2*((o+1)%f);this.f.push(i,m,i+1),M>0&&this.f.push(m,m+1,i+1),d&&o>0&&o+1<f&&this.f.push(h,m,i,h+1,i+1,m+1)}}mesh(t,r,C,M=!1){let T=new fe,f=(s,u,h)=>T.setAttribute(s,new he(u,h));f("position",this.p,3),f("color",this.c,3),this.data.length&&f("field",this.data,1),T.setIndex(this.f),T.computeVertexNormals();let d=T.attributes.normal;for(let s=0;s<d.count;s++)d.getX(s)===0&&d.getY(s)===0&&d.getZ(s)===0&&d.setXYZ(s,0,1,0);let c=new se(T,C??new W({vertexColors:!0,side:V}));return c.name=r,c.receiveShadow=c.castShadow=M,t.add(c),c}},Ae=`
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
`;function X(n,t,{field:r=!1,surface:C="",motion:M="",uniforms:T={},declarations:f=""}={}){return n.customProgramCacheKey=()=>t,n.onBeforeCompile=d=>{Object.assign(d.uniforms,T);let c=`varying vec3 vStoneP;
${r?"varying float vField;":""}
${f}
`;d.vertexShader=c+(r?`attribute float field;
`:"")+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${r?"vField = field;":""}
${M}`),d.fragmentShader=c+Ae+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${C}`)},n}function pe(){return X(new W({vertexColors:!0,side:V}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{sin:S,cos:R,tan:ie,abs:ee,min:te,max:ne,hypot:ae,pow:Be}=Math,U=3.24,be=2606.65,Q=(n,t=U)=>1.65+(n-be)/t,ue=(n,t)=>2124+8*A(n/760,t/530)+3*A(n/142,t/184)+9*S(t*.0019+n*.001)+14*G(1200,3300,-n)-637*G(4300,6120,n),Te=(n,t,r)=>v(2112,r,G(153,368,ae(n-459,.84*(t-2816))));function Re({root:n,low:t}){let r=new b,C=new b,M=[0,2408,54,2413,86,2425,108,2440,153,2420,222,2376,305,2326,410,2256,500,2202,596,2159,768,2124,930,2092];C.patch(t?164:268,t?33:50,(c,s)=>{let u=(c-.5)*H,h=u-.25*S(u),o=S(h),g=R(h),e=930*(.53*s+.47*s*s),a=e/470,x=11*(h+.047*S(3*h+1.6*a)+.026*S(7*h+1.1*a)+.011*S(16*h-2.4*a))+.49*S(6*h+2*a)+.2*S(8*h+4*a),l=Be(.5+.5*R(2*x),.56),i=.5+.5*R(4*x+2.3*S(7*h+a)),m=G(99,330,e)*G(818,533,e),y=A(41*o+1.7*a,41*g-1.9*a),_=e*(1+.079*S(3*h+1.1)+.053*S(5*h)+.037*A(4*o+a,g*6)+.068*(l-.5)*m),F=-294+_*o,B=2974-_*g,L=ee(R(x)),P=ee(L-.44*G(520,159,e)),D=E(P/(.115+.12*a))*m,N=E(L*2.3)*G(395,602,e)*G(831,631,e),K=j(e,M)-D*(11+4*y)+N*4.6+(10*S(4*h)+5*S(9*h))*G(31,109,e)*G(200,120,e)+m*(40*(l-.61)+10*(i-.5)+7*y)+6*A(F*.02,B*.021),O=.51+.37*A(.012*F,.012*B)-.43*m*l+.17*S(3*h),Z=w(8475192,4608818,O,.66+.24*y+.57*l).lerp(new k(3156018),(.74-.67*l)*m).lerp(new k(12753253),.32*i*l*m+.46*N).lerp(new k(2697520),.48*D);C.v(F/U,Q(Te(F,B,K)),B/U,Z,-1-m*i)},!0);let T=[0,2176,105,2179,163,2202,207,2248,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],f=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];r.patch(t?160:246,t?37:55,(c,s)=>{let u=H*(c-.5),h=S(u),o=R(u),g=j(s,f),e=G(50,267,g)*G(760,293,g),a=G(.85,-1,o-.46*h),p=.88*A(7*h,6*o)+.36*A(19*h,19*o),x=30*u+.021*g+2.5*S(4*u+g*.002),l=.65*S(x)+.45*S(2.4*x)+.54*A(31*h+g*.004,34*o),i=G(319,468,g)*G(1210,794,g),m=g*(1+.074*S(3*u+.82)+.054*p+.027*i*l),y=328+1.09*m*h-.07*m*o,_=3788-.902*m*o+.096*m*h,F=e*(-24+a*91+13.5*p+5*S(12*u)),B=G(312,498,g)*G(1064,569,g)*(53*S(3*u+1.7)+19*p),L=g+9*p+4*S(8*u)+5*l,P=E((L-253)/13)+.72*E((L-322)/16),D=E((L-234)/12)+.65*E((L-349)/16),N=j(g,T)+F+B+(11*l+7*p)*i+6*A(y*.047,_*.04)+8*P-6*D,K=G(327,176,g),O=A(y*.018,_*.016)+.25*l,Z=w(5720392,14204057,.54+.28*O+.14*p,.8+.23*i*l).lerp(new k(14997136),K*Y(.49+.51*O)).lerp(new k(4340036),.72*G(252,140,g)+.48*D).lerp(new k(15650696),P*Y(.32+.27*O));r.v(y/U,Q(Te(y,_,N)),_/U,Z,e+i*.46)},!0);let d=X(new W({vertexColors:!0,side:V}),"bromo-scree-v1",{field:!0,surface:`
      vec2 p = vStoneP.xz;
      vec2 q = p - (vField < 0. ? vec2(-90.74,917.9) : vec2(101.23,1169.14));
      float erosion = vField < 0. ? -1.-vField : vField;
      vec2 run = q * (125. / max(10.,length(q)) + .03);
      float bars = grit(run + grit(p*.16))+.5*grit(2.7*run);
      float gritA = grit(.77*p)+.55*grit(p*2.24);
      float rind = grit(vec2(p.x*.048+p.y*.059, vStoneP.y*.87+.19*bars));
      diffuseColor.rgb *= 1. + (.38*bars+.44*rind)*erosion+.32*gritA;
    `});C.mesh(n,"바톡 · 방사상 침식곡",d),r.mesh(n,"브로모 · 북벽과 유황 화구",d)}function ve({root:n,low:t}){let r=new b,C=new b,M=new b,T=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];r.patch(t?126:192,t?25:38,(o,g)=>{let e=v(-3800,2500,o),a=v(3170,6410,g),p=A(e*.007+2.4*g,a*.0027)+.45*A(e*.023+a*.012,a*.005),x=g+.059*p+.07*R(e*.0037),l=G(.07,.36,x)*G(1,.55,x),i=E((e+877)/726)*E((a-4574)/695),m=ae((e+1125)/710,(a-4519)/646),y=G(382,789,ae((e-328)*.81,a-3788)),_=2068+(j(e,T)-2068+44*p)*l*y+i*(98*E((m-.79)/.17)-232*E(m/.59)),F=w(4603202,12489838,.44+.32*p+.18*l).lerp(new k(4347449),G(1200,2320,-e)*.8);r.v(e/U,Q(_),a/U,F)});let f=187.7*I,d=S(f),c=-R(f),s=8.27,u=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];C.patch(t?118:175,t?23:36,(o,g)=>{let e=(o-.5)*H,a=S(e),p=R(e),x=9340*g**1.52,l=22430-x*p,i=a*x*(1+.086*S(3*e)+.078*S(5*e+.4)),m=d*l-c*i,y=c*l+d*i,_=.65*S(17*e+x*9e-4)+.36*S(38*e)+A(m*.003,y*.003),F=j(x,u)+G(100,1430,x)*(48*_+33*S(e*7)+139*A(59e-5*m,53e-5*y));C.v(m/s,Q(F-(m*m+y*y)/147e5,s),y/s,w(2372684,8549753,.28+.33*_+.2*G(2500,3450,F)))});for(let o=0;o<3;o++){let g=[[66,157],[70,228],[122,269]][o];M.patch(t?140:192,t?8:12,(e,a)=>{let p=v(...g,e),x=S(p*I),l=-R(p*I),i=A(43*x+2*a,43*l)+.54*A(98*x-a*4,l*92)+.26*A(261*x,261*l),m=o===0?-1.42+1.57*E((p-95.32)/4.13)+1.105*E((p-101.43)/2.18)+.17*i:o===1?-2.2+1.05*E((p-82)/9)+1.97*E((p-141)/11)+.41*i:j(p,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*i,y=[2970,2340,2040][o]+91*i+611*(a-.61),_=(a-.61-.051*i)**2*(18+3*i)+.17*i,F=m-_-7*G(.06,0,te(e,1-e)),B=w(2505300,7626853,.35+.26*i,.75+.33*a);M.v(y*x,1.65+y*ie(F*I),y*l,B)},!0)}M.patch(t?88:136,t?9:14,(o,g)=>{let e=v(199,344,o),a=S(e*I),p=-R(e*I),x=A(19*a+g*2.8,21*p)+.49*A(57*a-3*g,55*p+g),l=1150+875*g+85*x+126*S(e*.216),i=j(e,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*x,m=G(0,.61,g+.063*x)*G(1,.72,g);M.v(l*a,v(-229,1.65+l*ie(i*I),m),l*p,w(1783606,6713684,.39+.34*x))},!0);let h=pe();r.mesh(n,"위도다렌 · 오래된 화구",h),C.mesh(n,"스메루 · 22 km 너머",h),M.mesh(n,"이양·라웅과 남쪽 안부",h)}function Le({root:n,low:t}){let r=new b,C=new b,M=new b,T=J(3804);r.patch(t?54:70,t?42:54,(s,u)=>{let h=v(-6800,6400,s),o=v(-1960,7760,u),g=ue(h,o),e=.52+.33*A(.004*h,.0025*o)+.18*A(h*.022,o*.017);r.v(h/U,Q(g),o/U,w(6050126,11440512,e))});let f=X(new W({vertexColors:!0}),"bromo-plain-v1",{surface:`
      vec2 p = vStoneP.xz;
      float lane = grit(.04*p+vec2(0.,3.*grit(p*.009)));
      float fan = grit(vec2(p.x*.009,p.y*.042+lane*.47))+.64*grit(p*.13)+.41*grit(.33*p);
      diffuseColor.rgb *= .96 + .46*fan+.2*lane;
    `});r.mesh(n,"라웃 파시르 · 모래바다",f);for(let s=0;s<(t?8:14);s++){let u=41*T()-24,h=s%3===1;C.patch(t?44:72,1,(o,g)=>{let e=(h?1180:3390)*(1-o)+395*o+121*S(5*o)+u*S(7*o)+3*g+3*s,a=(h?690:1740)*(1-o)+2825*o+73*S(9*o+s*.04)+6*g+8*s;C.v(e/U,Q(ue(e,a)+2.1+T()),a/U,s%3?5851201:12426621)},!0)}C.mesh(n,"모래에 남은 타이어 자국");let d=ue(459,2816)+3;function c(s,u,h,o,g,e,a,p=1){M.patch(4,1,(x,l)=>{let i=x*H+Math.PI*.25,m=l?p:1;M.v((459+s+h*R(i)*m*.707)/U,Q(d+g+l*e),(2816+u+o*S(i)*m*.707)/U,a)})}c(0,0,124,164,-13,13,4801088),c(0,0,124,164,0,.1,9799032,0);for(let s of[-1,1])c(61*s,0,3,162,0,4,3748659),c(0,81*s,124,3,0,4,3748659),c(10*s,-80,8,9,0,14,6377540,.37);for(let s=0;s<10;s++){let u=(s%2?1:-1)*36,h=(s>>1)*31-61;c(u,h,12,12,0,6,5585713);for(let o=0;o<(s===6?6:2);o++)c(u,h,23-3*o,21-3*o,6+4*o,6,2433830,.42)}M.mesh(n,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function De({root:n,low:t,light:r}){let C=new b,M=new b,T=new b,f=J(1177),d=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],c=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function s(e,a,p){let x=S(a*I),l=-R(a*I),i=A(21*x+1.4*p,23*l-p)+.46*A(57*x,57*l+3*p)+.21*A(x*103,l*103),m=(e?945:1450)+(e?670:810)*p+125*i+113*S(8*a*I),y=j(a,e?d:c),_=p-.53+.11*i+.05*S(a*.58),F=y-(_<0?26:11)*_*_+.42*i-.33*R(a*.21+2*p)-17*G(10,0,te(a-63,160-a));return[x*m,1.65+ie(F*I)*m,m*l,i]}for(let e=0;e<2;e++)C.patch(t?126:184,t?12:21,(a,p)=>{let[x,l,i,m]=s(e,v(63,160,a),p),y=A(.025*x,.025*i)+.34*A(.046*x,.046*i);C.v(x,l,i,w(e?1848373:2569546,e?7763532:6903890,.34+.22*m+.29*y,.72+.47*p))},!0);let u=[7439183,9729874,5588281,5267004,10197086,5851186];for(let e=0;e<(t?46:94);e++){let a=106+f()*24,p=.27+f()*.29,x=.41+f()*1.45,l=u[e%6];M.patch(3,3,(i,m)=>{let[y,_,F]=s(1,a+x*(i+.11*m),p+.075*m);M.v(y,_+2.4,F,w(l,l,0,.7+.19*S(13*m)))},!0)}for(let e=0;e<(t?54:104);e++){let a=114+11*f(),[p,x,l]=s(1,a,.46+.085*S(.74*a)+.093*f()),i=1.45+2.3*f(),m=x+2.2,y=[6835e3,13679e3,10309174,5721673,6505020][e%5],_=T.v(p,m+i*.75,l,y);for(let F=0;F<4;F++){let B=p+(F>1?1:-1)*i,L=l+(F===0||F===3?1:-1)*i*.67;T.v(B,m,L,y),T.v(B,m-4,L,4340534);let P=_+1+F*2,D=_+1+(F+1)%4*2;T.f.push(_,P,D,P,D,P+1,P+1,D,D+1)}}C.mesh(n,"깔데라 동쪽 벼랑 · 겹능선",pe()),M.mesh(n,"능선 밭뙈기"),T.mesh(n,"점점이 흩어진 동쪽 지붕");let h=new b;for(let e=0;e<2;e++)h.patch(t?52:76,4,(a,p)=>{let x=v(75,148,a)*I,l=S(x),i=-R(x),m=A(33*l+e,i*33+p*.5)+.36*A(95*l,94*i+p),y=(e?1540:2080)+p*190+57*m,_=(e?-4.69:-1.77)+.53*m+.27*S(12*x+2*e)+(.34+.24*m)*(p-.5),F=1.65+y*ie(_*I),B=G(0,.15,te(a,1-a))*S(p*Math.PI)*(.45+.36*A(12*l+4*e,i*11));h.v(l*y,F,i*y,16769736,B)},!0);let o=X(new W({transparent:!0,vertexColors:!0,side:V,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:r.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});o.forceSinglePass=!0;let g=h.mesh(n,"동녘 골짜기에 고인 운무",o);g.userData.noHorizon=!0}var Me=(n,t)=>ne(n-5.4,t-15.24);function q(n,t){let r=ne(0,Me(n,t));return-.014*n-.012*t+.058*S(.33*n)*S(.33*t)+.04*A(.45*n,.41*t)+.15*ne(0,-n-12.1)+.21*ne(0,-t-14.7)-r*G(0,5,r)*(.68+.22*A(n*.14,t*.15))}function Pe({root:n,grid:t,low:r,stone:C,rock:M}){let T=X(C(16777215,1.21),"bromo-terrace-v1",{surface:`
      vec2 p=vStoneP.xz;
      float scuff=grit(vec2(p.x+sin(p.y*.31),p.y*.22)*4.)+grit(p*14.)+.56*grit(p*33.);
      float worn=smoothstep(-.1,.51,scuff);
      diffuseColor.rgb *= .92+.33*worn+.31*scuff;
    `}),d=t(-22,17,-23,24,r?52:78,r?66:98,q,(o,g,e)=>{let a=A(o*.65,e*.48)+.53*A(o*2,e*2),p=G(.5,3.9,te(ee(o+1+1.9*S(e*.26)),ee(e-.37*o)));return w(6900017,12422752,.38+.22*a+.28*(1-p),.86+.28*a).lerp(new k(4542764),.81*G(-2,1,ne(-o-12,Me(o,e),-e-14.7)+a))},T);d.name="페난자칸 · 다져진 흙길";let c=new b,s=new b,u=J(2596);for(let[o,g,e,a]of[[-22,-23,17,-23],[17,-23,17,24],[17,24,-22,24],[-22,24,-22,-23]]){let p=o===e?r?66:98:r?52:78;c.patch(p,r?10:16,(x,l)=>{let i=v(o,e,x),m=v(g,a,x),y=ae(i,m),_=i/y,F=m/y,B=638*l*l,L=i+_*B,P=m+F*B,D=G(.22,-.5,_+.53*F)*G(.21,-.51,F+.11*_),N=A(13*_+B*.004,14*F)+.47*A(_*36+F*3,39*F+B*.012),K=57*E((B-167)/123)*E((F+.94)/.42),O=q(i,m)+v(-te(B*(.71+.24*N),177),K+.13*B*N,D)*G(0,20,B),Z=A(L*.13,P*.13)+.34*A(L*.71,P*.71),Fe=w(1520431,8417608,.38+.29*Z+.21*N,.8+.22*Z);if(c.v(L,O,P,Fe),B<7||B>407||O<-156||u()>.49)return;let xe=(3+9*u())*G(-160,-58,O),me=xe*(.21+.24*u()),le=s.v(L,O+.95*xe,P,w(3756098,6779714,u()));for(let $=0;$<4;$++)s.v(L+me*S(1.57*$),O-.29*xe,P+me*R(1.57*$),1848875),s.f.push(le,le+1+$,le+1+($+1)%4)},!0)}c.mesh(n,"전망 능선 아래의 단애",pe()),s.mesh(n,"사면의 산지림");let h=[];for(let o=0;o<(r?61:115);o++){let g=u()<.5,e=g?5.17+u()*2.88:-14+u()*20,a=g?-15+30*u():15+u()*4,p=.089+.45*u()**2;h.push([e,q(e,a)-.17*p,a,p,p*(.41+.61*u()),p*.8,o%4?5654335:9140067,u()*H])}M(h)}function Ee({root:n,low:t}){let r=new b,C=new b,M=J(8090);function T(d,c,s,u){r.pole(d,c,s,s*.94,u,t?5:7,!0);let h=Math.floor(Math.hypot(c[0]-d[0],c[1]-d[1],c[2]-d[2])/.42);for(let o=1;o<h;o++){let g=e=>d.map((a,p)=>v(a,c[p],(o+e)/h));r.pole(g(0),g(.058),s*1.12,s*1.1,6047016,t?5:7)}}for(let[d,c,s,u,h]of[[5.12,-12,0,2.4,4],[5.12,7.38,0,2.49,3],[-13,14.85,2.37,0,3],[1,14.85,2.04,0,2]]){let o;for(let g=0;g<=h;g++){let e=d+s*g,a=c+u*g,p=q(e,a),x=p+.98+.072*M();T([e,p-.26,a],[e,x+.08,a],.072,g%2?8609844:11175242);let l=[e,x-.069,a];o&&(T(o,l,.061,11041601),r.pole([o[0],o[1]-.4,o[2]],[e,x-.47,a],.027,.027,6705455));for(let i=0;i<4;i++){let m=x-.115+i*.028;r.pole([e,m,a],[e,m+.023,a],.092,.092,i%2?3221023:4731174,7)}o=l}}let f=q(-14.15,2.2)+.27;for(let d of[-16.18,-13.34])for(let c of[-.7,4.97]){let s=[d,f+2.13,c];T([d,q(d,c)-.46,c],s,.09,8806967),r.pole(s,[d,f+2.82,2.13],.085,.09,3811616),r.pole([d,f+1.55,c],[d+(d<-15?.64:-.64),f+2.08,c],.058,.057,8148019)}for(let d of[-16.08,-13.37])r.pole([d,f+2.09,-1.1],[d,f+2.09,5.31],.081,.088,3745566);for(let d=0;d<8;d++){let c=-15.88+d*.136;r.pole([c,f+.28,.1],[c,f+.28,4.3],.071,.071,10384201,5,!0)}for(let d of[.27,4.14])for(let c of[-15.88,-15.05])r.pole([c,f-.44,d],[c,f+.27,d],.08,.08,4273196);for(let d of[-1,1])C.patch(t?54:108,6,(c,s)=>{let u=-17.03+c*4.18,h=2.13+d*s*3.55,o=R(54*Math.PI*c);C.v(u,f+2.94-s*.95+.037*o,h,w(4666154,9921097,.51+.29*o+.34*A(5*u,h)))});for(let d=0;d<7;d++){let c=-15.38-d*.72,s=-4.8+.33*d;r.pole([s,q(s,c),c],[s+3.4,q(s+3.4,c),c],.12,.114,d%2?5915700:5321502,6,!0)}r.mesh(n,"대나무 난간 · 엮은 마디와 평상",void 0,!0),C.mesh(n,"산길 쉼터의 골지붕",new ge({roughness:.71,metalness:.17,vertexColors:!0,side:V}),!0)}function we({root:n,light:t,low:r}){let C=new b,M=new b,T=new b,f=J(26680);for(let[c,s,u]of[[-15,-9,9],[-17,10,7],[4.6,-16.5,6.1],[-8.4,17,5.5],[7,-11.5,4.5],[-12,-19,10],[-18,-3,11],[-18,19,7]]){let h=q(c,s)-.55,o=e=>[c+.36*e*e+.17*S(5*e),h+u*e,s+.52*e];for(let e=0;e<4;e++)C.pole(o(e/4),o((e+1)/4),(.025-.006*e)*u,(.019-.006*e)*u,4995630,6);let g=r?12:21;for(let e=0;e<g;e++){let a=.24+.73*e/g,p=e*2.4+c+.52*f(),x=o(a),l=u*(.29+.12*f())*(1-.79*a),i=[x[0]+l*R(p),x[1]+l*(.47+.66*a),x[2]+l*S(p)];C.pole(x,i,.021*l,.01,5850674,4);let m=r?2:3;for(let y=0;y<m;y++){let _=p+1.9*y,F=(.22+.28*f())*l,B=x.map((D,N)=>v(D,i[N],(y+1)/m)),L=M.v(B[0],B[1]+F*1.85,B[2],6713927),P=r?6:9;for(let D=0;D<P;D++){let N=_+H*D/P,K=F*(.21+.81*f());M.v(B[0]+K*R(N),B[1]-.79*F*f(),B[2]+K*S(N),w(1190436,4741688,f())),M.f.push(L,L+(D+1)%P+1,L+D+1)}}}}for(let c=0;c<(r?94:166);c++){let s=f()<.46,u=s?4.83+f()*2.41:-13+f()*18,h=s?-15+30*f():14.84+f()*2.61,o=(.38+.66*f())*(s?.61+.37*G(1,6,ee(h-2)):.31+.6*G(2,5,ee(u+3.7))),g=q(u,h)-.086,e=c%5===1;for(let a=0;a<(r?6:9);a++){let p=a*2.4+f(),x=(.21+.55*f())*o,l=(.48+.58*f())*o,i=[u+x*S(p),g+.79*l,h+x*R(p)],m=w(5398581,11968844,f()),y=T.v(u,g,h,3556128,0);for(let _ of[-1,1]){let F=p+_*.105;T.v(u+.47*x*S(F),g+.93*l,h+.47*x*R(F),m,.73*l)}if(T.v(...i,w(6914105,14071386,f()),l),T.f.push(y,y+1,y+2,y+1,y+2,y+3),e){let _=T.v(i[0],i[1]+o*.113,i[2],15061143,l);for(let F=0;F<5;F++){let B=p+F*H/5;T.v(i[0]+o*.057*R(B),i[1]+.016*o,i[2]+o*.057*S(B),16772552,l),T.f.push(_,_+1+F,_+1+(F+1)%5)}}}if(c%4===0){let a=f()*H;for(let p=0;p<10;p++){let x=p*.091,l=.21*o*(1-x*.87),i=m=>[u+.83*o*S(a)*m,g+.78*o*S(m*2),h+.83*o*R(a)*m];for(let m of[-1,1]){let y=i(x+.2),_=T.v(...i(x),2179881,o*x);T.v(...i(x+.098),9015609,o*(x+.1)),T.v(y[0]+m*l*R(a),y[1],y[2]-m*l*S(a),10132554,o*(x+.2)),T.f.push(_,_+1,_+2)}}}}C.mesh(n,"산지 카수아리나 · 줄기",void 0,!0),M.mesh(n,"카수아리나 · 층진 잎",void 0,!0);let d=X(new W({vertexColors:!0,side:V}),"bromo-fronds-v1",{field:!0,uniforms:{gust:t.clock},declarations:"uniform float gust;",motion:"transformed.x += field*field*.083*(.4+sin(gust*2.34+position.z*.95)+.31*sin(3.67*gust-position.x*1.7));"});T.mesh(n,"바람에 눕는 양치와 꽃송이",d,!0)}function Ie({root:n,low:t,light:r}){let C=new b;for(let f=0;f<2;f++)C.patch(t?35:59,t?18:31,(d,c)=>{let s=v(-1670,1710,d),u=v(163,2040,c),h=(f?-133:-123)+7*A(s*.004,u*.009)+3*A(u*.026,s*.012),o=S(s*.004+u*.009)+.7*A(s*.009,u*.014),g=.41+.59*G(41,147,ae(s-142,u-867)),e=G(0,.18,te(d,c,1-d,1-c))*g*(f?.55:.85)*(.63+.31*o);C.v(s,h,u,f?12043984:15854048,e)});let M=X(new W({transparent:!0,vertexColors:!0,side:V,depthWrite:!1}),"bromo-pool-v1",{field:!0,uniforms:{flow:r.clock},declarations:"uniform float flow;",motion:"transformed.y += 1.36*sin(flow*.14+position.x*.018+position.z*.034);",surface:`
      vec2 p = (vStoneP.xz - vec2(1.44,.32)*flow) * vec2(.006,.013);
      float bank = marble(.61*p+vec2(0.,vStoneP.y*.035));
      float n = marble(p+bank*1.44) + .57*marble(p*2.95+.7*bank-vec2(flow*.011,0.));
      n += .27*marble(p*7.55+.63*n)+.13*grit(p*14.);
      diffuseColor.a = clamp(vField,0.,1.) * smoothstep(.37,1.29,n);
      diffuseColor.rgb *= .75+.45*n;
    `});M.forceSinglePass=!0;let T=C.mesh(n,"라웃 파시르를 따라 흐르는 운무",M);T.renderOrder=2,T.userData.noHorizon=!0}function Ne({root:n,low:t,light:r}){let C=new Ce({transparent:!0,depthWrite:!1,uniforms:{seconds:r.clock,beam:{value:r.sun},spectrum:r.solarRGB,samples:{value:t?11:17}},vertexShader:`
      varying vec3 point;
      void main() {
        point=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }
    `,fragmentShader:`
      uniform vec3 beam,spectrum;
      uniform float seconds;
      uniform int samples;
      varying vec3 point;
      float dustHash(vec3 p){
        p=fract(p*vec3(.1031,.11369,.13787));
        p+=dot(p,p.zyx+19.19);
        return fract((p.x+p.y)*p.z);
      }
      float eddy(vec3 p){
        vec3 q=fract(p),i=floor(p);
        q=q*q*(3.-2.*q);
        vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.yzx;
        return mix(mix(mix(dustHash(i),dustHash(i+x),q.x),mix(dustHash(i+y),dustHash(i+x+y),q.x),q.y),
                   mix(mix(dustHash(i+z),dustHash(i+z+x),q.x),mix(dustHash(i+y+z),dustHash(i+1.),q.x),q.y),q.z);
      }
      void main() {
        vec3 ray=normalize(point-cameraPosition);
        vec3 origin=point-vec3(101.23,-108.,1169.14);
        vec3 box=(vec3(27.,94.,0.)+sign(ray)*vec3(131.,94.,98.)-origin)/(ray+vec3(1e-7));
        float stepLen=min(box.x,min(box.y,box.z))/float(samples);
        float mass=0., scatter=0.;
        for (int i=0;i<${t?11:17};i++) {
          if(i>=samples || mass>3.9) break;
          vec3 pos=origin+ray*((float(i)+.5)*stepLen);
          float h=pos.y/188.;
          vec2 wind=vec2(64.*h*h+8.*sin(7.*h-seconds*.28),9.*sin(5.*h-seconds*.22));
          vec2 crossSection=pos.xz-wind;
          float radius=18.+52.*h+4.*sin(16.*h-.53*seconds);
          float r=length(crossSection)/radius;
          if(r>1.73) continue;
          vec3 p=vec3(crossSection.x,pos.y-4.6*seconds,crossSection.y);
          float spin=eddy(p*.035+vec3(.029,0.,.018)*seconds);
          float rag=eddy(p*.078+spin*.95);
          float n=spin+.54*rag+.26*eddy(p*.174+rag);
          float density=smoothstep(-.37,.24,.18-r-.42*h+.98*n);
          density*=smoothstep(0.,.065,h)*(1.-smoothstep(.4,1.,h));
          float d=density*stepLen*.034;
          mass+=d;
          scatter+=d*(.58+.42*rag+.18*dot(beam.xz,crossSection/radius));
        }
        if(mass<.002) discard;
        float light=smoothstep(-.16,.04,beam.y);
        vec3 colour=mix(vec3(.022,.032,.073),vec3(.56,.63,.73),light);
        colour+=spectrum*(smoothstep(-.006,.14,beam.y)*.68+.19*light);
        gl_FragColor=vec4(colour*(.52+.64*scatter/mass),1.-exp(-mass));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),M=new se(new de(262,188,196),C);return M.name="브로모 · 화구 위로 피어나는 증기",M.position.set(128.23,-14,1169.14),M.renderOrder=1,M.userData.noHorizon=!0,n.add(M),({quality:T})=>{C.uniforms.samples.value=t?T<.75?8:11:T<.75?12:17}}function ye(n){Re(n),ve(n),Le(n),De(n),Pe(n),Ee(n),we(n),Ie(n);let t=Ne(n);return{height:q,offset:-4.1,photo:{x:-3.45,z:11.6,az:181.4,pitch:-5.8,title:"바톡 너머 스메루와 불의 산"},tick:t}}worldResult=ye(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
