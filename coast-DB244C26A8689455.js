/*bromo*/export function build(worldContext){let worldResult;
var _e=Object.defineProperty;var Ge=(n,t,r)=>t in n?_e(n,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[t]=r;var Y=(n,t,r)=>Ge(n,typeof t!="symbol"?t+"":t,r);var de=q("BoxGeometry");var fe=q("BufferGeometry");var N=q("Color");var H=q("DoubleSide");var he=q("Float32BufferAttribute");var ne=q("Mesh");var V=q("MeshLambertMaterial");var ge=q("MeshStandardMaterial");var Ce=q("ShaderMaterial");var J=q("Vector3");function q(n){return worldContext.T[n]}var I=Math.PI/180,z=2*Math.PI,R=(n,t,r)=>n+r*(t-n),ee=n=>Math.max(0,Math.min(n,1)),k=n=>Math.exp(-n*n);function A(n,t,r){let g=ee((r-n)/(t-n));return g*g*(3-2*g)}function W(n,t){let r=2;for(;r<t.length&&n>t[r];)r+=2;return r===t.length?t[r-1]:R(t[r-1],t[r+1],ee((n-t[r-2])/(t[r]-t[r-2])))}function Q(n){return()=>(n=1664525*n+1013904223>>>0)/4294967296}function ae(n,t){let r=Math.imul(n,1261560445)^Math.imul(t,472329787),g=Math.imul(r^r>>>14,2146121005);return(Math.imul(g^g>>>15,2221713035)>>>0)/2147483648-1}function G(n,t){let r=Math.floor(n),g=Math.floor(t),M=A(r,r+1,n),S=A(g,g+1,t);return R(R(ae(r,g),ae(r+1,g),M),R(ae(r,g+1),ae(r+1,g+1),M),S)}var P=(n,t=n,r=0,g=1)=>new N(n).lerp(new N(t),ee(r)).multiplyScalar(g),b=class{constructor(){Y(this,"p",[]);Y(this,"c",[]);Y(this,"f",[]);Y(this,"data",[])}v(t,r,g,M,S){let d=this.p.length/3;return this.p.push(t,r,g),typeof M=="number"&&(M=new N(M)),this.c.push(M.r,M.g,M.b),S!==void 0&&this.data.push(S),d}patch(t,r,g,M=!1){let S=t+1;for(let d=0;d<=r;d++)for(let m=0;m<=t;m++){if(g(m/t,d/r,m,d),!m||!d)continue;let i=this.p.length/3-1,a=i-(M?1:S),s=i-(M?S:1);this.f.push(i,a,s,a,i-S-1,s)}}pole(t,r,g,M,S,d=5,m=!1){let i=new J(r[0]-t[0],r[1]-t[1],r[2]-t[2]).normalize(),a=Math.abs(i.z)<.91?new J(0,0,1):new J(1,0,0);a.cross(i).normalize();let s=new J().crossVectors(i,a),C=this.p.length/3;for(let o=0;o<d;o++){let u=z*o/d,e=Math.cos(u),c=Math.sin(u),x=a.x*e+s.x*c,l=a.y*e+s.y*c,f=a.z*e+s.z*c,p=this.v(t[0]+x*g,t[1]+l*g,t[2]+f*g,S);this.v(r[0]+x*M,r[1]+l*M,r[2]+f*M,S);let h=C+2*((o+1)%d);this.f.push(p,h,p+1),M>0&&this.f.push(h,h+1,p+1),m&&o>0&&o+1<d&&this.f.push(C,h,p,C+1,p+1,h+1)}}mesh(t,r,g,M=!1){let S=new fe,d=(a,s,C)=>S.setAttribute(a,new he(s,C));d("position",this.p,3),d("color",this.c,3),this.data.length&&d("field",this.data,1),S.setIndex(this.f),S.computeVertexNormals();let m=S.attributes.normal;for(let a=0;a<m.count;a++)m.getX(a)===0&&m.getY(a)===0&&m.getZ(a)===0&&m.setXYZ(a,0,1,0);let i=new ne(S,g??new V({vertexColors:!0,side:H}));return i.name=r,i.receiveShadow=i.castShadow=M,t.add(i),i}},Ae=`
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
`;function j(n,t,{field:r=!1,surface:g="",motion:M="",uniforms:S={},declarations:d=""}={}){return n.customProgramCacheKey=()=>t,n.onBeforeCompile=m=>{Object.assign(m.uniforms,S);let i=`varying vec3 vStoneP;
${r?"varying float vField;":""}
${d}
`;m.vertexShader=i+(r?`attribute float field;
`:"")+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${r?"vField = field;":""}
${M}`),m.fragmentShader=i+Ae+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${g}`)},n}function se(){return j(new V({vertexColors:!0,side:H}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{sin:T,cos:v,tan:ce,abs:pe,min:Z,max:te,hypot:oe,pow:Be}=Math,w=3.24,be=2606.65,K=(n,t=w)=>1.65+(n-be)/t,le=(n,t)=>2124+8*G(n/760,t/530)+3*G(n/142,t/184)+9*T(t*.0019+n*.001)+14*A(1200,3300,-n)-637*A(4300,6120,n),Te=(n,t,r)=>R(2112,r,A(153,368,oe(n-459,.84*(t-2816))));function Re({root:n,low:t}){let r=new b,g=new b,M=[0,2408,54,2413,86,2425,108,2440,153,2420,222,2376,305,2326,410,2256,500,2202,596,2159,768,2124,930,2092];g.patch(t?146:236,t?33:50,(i,a)=>{let s=(i-.5)*z,C=T(s),o=v(s),u=930*(.53*a+.47*a*a),e=u/470,x=11*(s+.047*T(3*s+1.6*e)+.026*T(7*s+1.1*e)+.011*T(16*s-2.4*e))+.49*T(6*s+2*e)+.2*T(8*s+4*e),l=Be(.5+.5*v(2*x),.56),f=.5+.5*v(4*x+2.3*T(7*s+e)),p=A(99,330,u)*A(818,533,u),h=G(41*C+1.7*e,41*o-1.9*e),y=u*(1+.079*T(3*s+1.1)+.053*T(5*s)+.037*G(4*C+e,o*6)+.068*(l-.5)*p),_=-294+y*C,F=2974-y*o,B=W(u,M)+(10*T(4*s)+5*T(9*s))*A(31,109,u)*A(200,120,u)+p*(40*(l-.61)+10*(f-.5)+7*h)+6*G(_*.02,F*.021),E=.51+.37*G(.012*_,.012*F)-.43*p*l+.17*T(3*s),L=P(8475192,4608818,E,.66+.24*h+.57*l).lerp(new N(3156018),(.74-.67*l)*p).lerp(new N(12753253),.32*f*l*p);g.v(_/w,K(Te(_,F,B)),F/w,L,-1-p*f)},!0);let S=[0,2176,105,2179,163,2202,207,2248,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],d=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];r.patch(t?160:246,t?34:51,(i,a)=>{let s=z*(i-.5),C=T(s),o=v(s),u=W(a,d),e=A(50,267,u)*A(760,293,u),c=A(.85,-1,o-.46*C),x=.88*G(7*C,6*o)+.36*G(19*C,19*o),l=30*s+.021*u+2.5*T(4*s+u*.002),f=.65*T(l)+.45*T(2.4*l)+.54*G(31*C+u*.004,34*o),p=A(319,468,u)*A(1210,794,u),h=u*(1+.074*T(3*s+.82)+.054*x+.027*p*f),y=328+1.09*h*C-.07*h*o,_=3788-.902*h*o+.096*h*C,F=e*(-24+c*91+13.5*x+5*T(12*s)),B=A(312,498,u)*A(1064,569,u)*(53*T(3*s+1.7)+19*x),E=W(u,S)+F+B+(11*f+7*x)*p+6*G(y*.047,_*.04),L=A(327,176,u),D=G(y*.018,_*.016)+.25*f,O=P(5720392,14204057,.54+.28*D+.14*x,.8+.23*p*f).lerp(new N(14997136),L*ee(.49+.51*D)).lerp(new N(4340036),.72*A(252,140,u));r.v(y/w,K(Te(y,_,E)),_/w,O,e+p*.46)},!0);let m=j(new V({vertexColors:!0,side:H}),"bromo-scree-v1",{field:!0,surface:`
      vec2 p = vStoneP.xz;
      vec2 q = p - (vField < 0. ? vec2(-90.74,917.9) : vec2(101.23,1169.14));
      float erosion = vField < 0. ? -1.-vField : vField;
      vec2 run = q * (125. / max(10.,length(q)) + .03);
      float bars = grit(run + grit(p*.16))+.5*grit(2.7*run);
      float gritA = grit(.77*p)+.55*grit(p*2.24);
      float rind = grit(vec2(p.x*.048+p.y*.059, vStoneP.y*.87+.19*bars));
      diffuseColor.rgb *= 1. + (.38*bars+.44*rind)*erosion+.32*gritA;
    `});g.mesh(n,"바톡 · 방사상 침식곡",m),r.mesh(n,"브로모 · 북벽과 유황 화구",m)}function ve({root:n,low:t}){let r=new b,g=new b,M=new b,S=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];r.patch(t?126:192,t?25:38,(o,u)=>{let e=R(-3800,2500,o),c=R(3170,6410,u),x=G(e*.007+2.4*u,c*.0027)+.45*G(e*.023+c*.012,c*.005),l=u+.059*x+.07*v(e*.0037),f=A(.07,.36,l)*A(1,.55,l),p=k((e+877)/726)*k((c-4574)/695),h=oe((e+1125)/710,(c-4519)/646),y=A(382,789,oe((e-328)*.81,c-3788)),_=2068+(W(e,S)-2068+44*x)*f*y+p*(98*k((h-.79)/.17)-232*k(h/.59)),F=P(4603202,12489838,.44+.32*x+.18*f).lerp(new N(4347449),A(1200,2320,-e)*.8);r.v(e/w,K(_),c/w,F)});let d=187.7*I,m=T(d),i=-v(d),a=8.27,s=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];g.patch(t?118:175,t?23:36,(o,u)=>{let e=(o-.5)*z,c=T(e),x=v(e),l=9340*u**1.52,f=22430-l*x,p=c*l*(1+.086*T(3*e)+.078*T(5*e+.4)),h=m*f-i*p,y=i*f+m*p,_=.65*T(17*e+l*9e-4)+.36*T(38*e)+G(h*.003,y*.003),F=W(l,s)+A(100,1430,l)*(48*_+33*T(e*7)+139*G(59e-5*h,53e-5*y));g.v(h/a,K(F-(h*h+y*y)/147e5,a),y/a,P(2372684,8549753,.28+.33*_+.2*A(2500,3450,F)))});for(let o=0;o<3;o++){let u=[[66,157],[70,228],[122,269]][o];M.patch(t?140:192,t?8:12,(e,c)=>{let x=R(...u,e),l=T(x*I),f=-v(x*I),p=G(43*l+2*c,43*f)+.54*G(98*l-c*4,f*92)+.26*G(261*l,261*f),h=o===0?-1.42+1.57*k((x-95.32)/4.13)+1.105*k((x-101.43)/2.18)+.17*p:o===1?-2.2+1.05*k((x-82)/9)+1.97*k((x-141)/11)+.41*p:W(x,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*p,y=[2970,2340,2040][o]+91*p+611*(c-.61),_=(c-.61-.051*p)**2*(18+3*p)+.17*p,F=h-_-7*A(.06,0,Z(e,1-e)),B=P(2505300,7626853,.35+.26*p,.75+.33*c);M.v(y*l,1.65+y*ce(F*I),y*f,B)},!0)}M.patch(t?88:136,t?9:14,(o,u)=>{let e=R(199,344,o),c=T(e*I),x=-v(e*I),l=G(19*c+u*2.8,21*x)+.49*G(57*c-3*u,55*x+u),f=1150+875*u+85*l+126*T(e*.216),p=W(e,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*l,h=A(0,.61,u+.063*l)*A(1,.72,u);M.v(f*c,R(-229,1.65+f*ce(p*I),h),f*x,P(1783606,6713684,.39+.34*l))},!0);let C=se();r.mesh(n,"위도다렌 · 오래된 화구",C),g.mesh(n,"스메루 · 22 km 너머",C),M.mesh(n,"이양·라웅과 남쪽 안부",C)}function Le({root:n,low:t}){let r=new b,g=new b,M=new b,S=Q(3804);r.patch(t?54:70,t?42:54,(a,s)=>{let C=R(-6800,6400,a),o=R(-1960,7760,s),u=le(C,o),e=.52+.33*G(.004*C,.0025*o)+.18*G(C*.022,o*.017);r.v(C/w,K(u),o/w,P(6050126,11440512,e))});let d=j(new V({vertexColors:!0}),"bromo-plain-v1",{surface:`
      vec2 p = vStoneP.xz;
      float lane = grit(.04*p+vec2(0.,3.*grit(p*.009)));
      float fan = grit(vec2(p.x*.009,p.y*.042+lane*.47))+.64*grit(p*.13)+.41*grit(.33*p);
      diffuseColor.rgb *= .96 + .46*fan+.2*lane;
    `});r.mesh(n,"라웃 파시르 · 모래바다",d);for(let a=0;a<(t?8:14);a++){let s=41*S()-24,C=a%3===1;g.patch(t?44:72,1,(o,u)=>{let e=(C?1180:3390)*(1-o)+395*o+121*T(5*o)+s*T(7*o)+3*u+3*a,c=(C?690:1740)*(1-o)+2825*o+73*T(9*o+a*.04)+6*u+8*a;g.v(e/w,K(le(e,c)+2.1+S()),c/w,a%3?5851201:12426621)},!0)}g.mesh(n,"모래에 남은 타이어 자국");let m=le(459,2816)+3;function i(a,s,C,o,u,e,c,x=1){M.patch(4,1,(l,f)=>{let p=l*z+Math.PI*.25,h=f?x:1;M.v((459+a+C*v(p)*h*.707)/w,K(m+u+f*e),(2816+s+o*T(p)*h*.707)/w,c)})}i(0,0,124,164,-13,13,4801088),i(0,0,124,164,0,.1,9799032,0);for(let a of[-1,1])i(61*a,0,3,162,0,4,3748659),i(0,81*a,124,3,0,4,3748659),i(10*a,-80,8,9,0,14,6377540,.37);for(let a=0;a<10;a++){let s=(a%2?1:-1)*36,C=(a>>1)*31-61;i(s,C,12,12,0,6,5585713);for(let o=0;o<(a===6?6:2);o++)i(s,C,23-3*o,21-3*o,6+4*o,6,2433830,.42)}M.mesh(n,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function De({root:n,low:t,light:r}){let g=new b,M=new b,S=new b,d=Q(1177),m=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],i=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function a(e,c,x){let l=T(c*I),f=-v(c*I),p=G(21*l+1.4*x,23*f-x)+.46*G(57*l,57*f+3*x)+.21*G(l*103,f*103),h=(e?945:1450)+(e?670:810)*x+125*p+113*T(8*c*I),y=W(c,e?m:i),_=x-.53+.11*p+.05*T(c*.58),F=y-(_<0?26:11)*_*_+.42*p-.33*v(c*.21+2*x)-17*A(10,0,Z(c-63,160-c));return[l*h,1.65+ce(F*I)*h,h*f,p]}for(let e=0;e<2;e++)g.patch(t?126:184,t?12:21,(c,x)=>{let[l,f,p,h]=a(e,R(63,160,c),x),y=G(.025*l,.025*p)+.34*G(.046*l,.046*p);g.v(l,f,p,P(e?1848373:2569546,e?7763532:6903890,.34+.22*h+.29*y,.72+.47*x))},!0);let s=[7439183,9729874,5588281,5267004,10197086,5851186];for(let e=0;e<(t?46:94);e++){let c=106+d()*24,x=.27+d()*.29,l=.41+d()*1.45,f=s[e%6];M.patch(3,3,(p,h)=>{let[y,_,F]=a(1,c+l*(p+.11*h),x+.075*h);M.v(y,_+2.4,F,P(f,f,0,.7+.19*T(13*h)))},!0)}for(let e=0;e<(t?54:104);e++){let c=114+11*d(),[x,l,f]=a(1,c,.46+.085*T(.74*c)+.093*d()),p=1.45+2.3*d(),h=l+2.2,y=[6835e3,13679e3,10309174,5721673,6505020][e%5],_=S.v(x,h+p*.75,f,y);for(let F=0;F<4;F++){let B=x+(F>1?1:-1)*p,E=f+(F===0||F===3?1:-1)*p*.67;S.v(B,h,E,y),S.v(B,h-4,E,4340534);let L=_+1+F*2,D=_+1+(F+1)%4*2;S.f.push(_,L,D,L,D,L+1,L+1,D,D+1)}}g.mesh(n,"깔데라 동쪽 벼랑 · 겹능선",se()),M.mesh(n,"능선 밭뙈기"),S.mesh(n,"점점이 흩어진 동쪽 지붕");let C=new b;for(let e=0;e<2;e++)C.patch(t?52:76,4,(c,x)=>{let l=R(75,148,c)*I,f=T(l),p=-v(l),h=G(33*f+e,p*33+x*.5)+.36*G(95*f,94*p+x),y=(e?1540:2080)+x*190+57*h,_=(e?-4.69:-1.77)+.53*h+.27*T(12*l+2*e)+(.34+.24*h)*(x-.5),F=1.65+y*ce(_*I),B=A(0,.15,Z(c,1-c))*T(x*Math.PI)*(.45+.36*G(12*f+4*e,p*11));C.v(f*y,F,p*y,16769736,B)},!0);let o=j(new V({transparent:!0,vertexColors:!0,side:H,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:r.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});o.forceSinglePass=!0;let u=C.mesh(n,"동녘 골짜기에 고인 운무",o);u.userData.noHorizon=!0}var Me=(n,t)=>te(n-5.4,t-15.24);function U(n,t){let r=te(0,Me(n,t));return-.014*n-.012*t+.058*T(.33*n)*T(.33*t)+.04*G(.45*n,.41*t)+.15*te(0,-n-12.1)+.21*te(0,-t-14.7)-r*A(0,5,r)*(.68+.22*G(n*.14,t*.15))}function Pe({root:n,grid:t,low:r,stone:g,rock:M}){let S=j(g(16777215,1.21),"bromo-terrace-v1",{surface:`
      vec2 p=vStoneP.xz;
      float scuff=grit(vec2(p.x+sin(p.y*.31),p.y*.22)*4.)+grit(p*14.)+.56*grit(p*33.);
      float worn=smoothstep(-.1,.51,scuff);
      diffuseColor.rgb *= .92+.33*worn+.31*scuff;
    `}),m=t(-22,17,-23,24,r?52:78,r?66:98,U,(o,u,e)=>{let c=G(o*.65,e*.48)+.53*G(o*2,e*2),x=A(.5,3.9,Z(pe(o+1+1.9*T(e*.26)),pe(e-.37*o)));return P(6900017,12422752,.38+.22*c+.28*(1-x),.86+.28*c).lerp(new N(4542764),.81*A(-2,1,te(-o-12,Me(o,e),-e-14.7)+c))},S);m.name="페난자칸 · 다져진 흙길";let i=new b,a=new b,s=Q(2596);for(let[o,u,e,c]of[[-22,-23,17,-23],[17,-23,17,24],[17,24,-22,24],[-22,24,-22,-23]]){let x=o===e?r?66:98:r?52:78;i.patch(x,r?10:16,(l,f)=>{let p=R(o,e,l),h=R(u,c,l),y=oe(p,h),_=p/y,F=h/y,B=638*f*f,E=p+_*B,L=h+F*B,D=A(.22,-.5,_+.53*F)*A(.21,-.51,F+.11*_),O=G(13*_+B*.004,14*F)+.47*G(_*36+F*3,39*F+B*.012),re=57*k((B-167)/123)*k((F+.94)/.42),$=U(p,h)+R(-Z(B*(.71+.24*O),177),re+.13*B*O,D)*A(0,20,B),ue=G(E*.13,L*.13)+.34*G(E*.71,L*.71),Fe=P(1520431,8417608,.38+.29*ue+.21*O,.8+.22*ue);if(i.v(E,$,L,Fe),B<7||B>407||$<-156||s()>.49)return;let ie=(3+9*s())*A(-160,-58,$),me=ie*(.21+.24*s()),xe=a.v(E,$+.95*ie,L,P(3756098,6779714,s()));for(let X=0;X<4;X++)a.v(E+me*T(1.57*X),$-.29*ie,L+me*v(1.57*X),1848875),a.f.push(xe,xe+1+X,xe+1+(X+1)%4)},!0)}i.mesh(n,"전망 능선 아래의 단애",se()),a.mesh(n,"사면의 산지림");let C=[];for(let o=0;o<(r?61:115);o++){let u=s()<.5,e=u?5.17+s()*2.88:-14+s()*20,c=u?-15+30*s():15+s()*4,x=.089+.45*s()**2;C.push([e,U(e,c)-.17*x,c,x,x*(.41+.61*s()),x*.8,o%4?5654335:9140067,s()*z])}M(C)}function Ee({root:n,low:t}){let r=new b,g=new b,M=Q(8090);function S(m,i,a,s){r.pole(m,i,a,a*.94,s,t?5:7,!0);let C=Math.floor(Math.hypot(i[0]-m[0],i[1]-m[1],i[2]-m[2])/.42);for(let o=1;o<C;o++){let u=e=>m.map((c,x)=>R(c,i[x],(o+e)/C));r.pole(u(0),u(.058),a*1.12,a*1.1,6047016,t?5:7)}}for(let[m,i,a,s,C]of[[5.12,-12,0,2.4,4],[5.12,7.38,0,2.49,3],[-13,14.85,2.37,0,3],[1,14.85,2.04,0,2]]){let o;for(let u=0;u<=C;u++){let e=m+a*u,c=i+s*u,x=U(e,c),l=x+.98+.072*M();S([e,x-.26,c],[e,l+.08,c],.072,u%2?8609844:11175242);let f=[e,l-.069,c];o&&(S(o,f,.061,11041601),r.pole([o[0],o[1]-.4,o[2]],[e,l-.47,c],.027,.027,6705455));for(let p=0;p<4;p++){let h=l-.115+p*.028;r.pole([e,h,c],[e,h+.023,c],.092,.092,p%2?3221023:4731174,7)}o=f}}let d=U(-14.15,2.2)+.27;for(let m of[-16.18,-13.34])for(let i of[-.7,4.97]){let a=[m,d+2.13,i];S([m,U(m,i)-.46,i],a,.09,8806967),r.pole(a,[m,d+2.82,2.13],.085,.09,3811616),r.pole([m,d+1.55,i],[m+(m<-15?.64:-.64),d+2.08,i],.058,.057,8148019)}for(let m of[-16.08,-13.37])r.pole([m,d+2.09,-1.1],[m,d+2.09,5.31],.081,.088,3745566);for(let m=0;m<8;m++){let i=-15.88+m*.136;r.pole([i,d+.28,.1],[i,d+.28,4.3],.071,.071,10384201,5,!0)}for(let m of[.27,4.14])for(let i of[-15.88,-15.05])r.pole([i,d-.44,m],[i,d+.27,m],.08,.08,4273196);for(let m of[-1,1])g.patch(t?54:108,6,(i,a)=>{let s=-17.03+i*4.18,C=2.13+m*a*3.55,o=v(54*Math.PI*i);g.v(s,d+2.94-a*.95+.037*o,C,P(4666154,9921097,.51+.29*o+.34*G(5*s,C)))});for(let m=0;m<7;m++){let i=-15.38-m*.72,a=-4.8+.33*m;r.pole([a,U(a,i),i],[a+3.4,U(a+3.4,i),i],.12,.114,m%2?5915700:5321502,6,!0)}r.mesh(n,"대나무 난간 · 엮은 마디와 평상",void 0,!0),g.mesh(n,"산길 쉼터의 골지붕",new ge({roughness:.71,metalness:.17,vertexColors:!0,side:H}),!0)}function Ie({root:n,light:t,low:r}){let g=new b,M=new b,S=new b,d=Q(26680);for(let[i,a,s]of[[-15,-9,9],[-17,10,7],[4.6,-16.5,6.1],[-8.4,17,5.5],[7,-11.5,4.5],[-12,-19,10],[-18,-3,11],[-18,19,7]]){let C=U(i,a)-.55,o=e=>[i+.36*e*e+.17*T(5*e),C+s*e,a+.52*e];for(let e=0;e<4;e++)g.pole(o(e/4),o((e+1)/4),(.025-.006*e)*s,(.019-.006*e)*s,4995630,6);let u=r?12:21;for(let e=0;e<u;e++){let c=.24+.73*e/u,x=e*2.4+i+.52*d(),l=o(c),f=s*(.29+.12*d())*(1-.79*c),p=[l[0]+f*v(x),l[1]+f*(.47+.66*c),l[2]+f*T(x)];g.pole(l,p,.021*f,.01,5850674,4);let h=r?2:3;for(let y=0;y<h;y++){let _=x+1.9*y,F=(.22+.28*d())*f,B=l.map((D,O)=>R(D,p[O],(y+1)/h)),E=M.v(B[0],B[1]+F*1.85,B[2],6713927),L=r?6:9;for(let D=0;D<L;D++){let O=_+z*D/L,re=F*(.21+.81*d());M.v(B[0]+re*v(O),B[1]-.79*F*d(),B[2]+re*T(O),P(1190436,4741688,d())),M.f.push(E,E+(D+1)%L+1,E+D+1)}}}}for(let i=0;i<(r?94:166);i++){let a=d()<.46,s=a?4.83+d()*2.41:-13+d()*18,C=a?-15+30*d():14.84+d()*2.61,o=(.38+.66*d())*(a?.61+.37*A(1,6,pe(C-2)):.31+.6*A(2,5,pe(s+3.7))),u=U(s,C)-.086,e=i%5===1;for(let c=0;c<(r?6:9);c++){let x=c*2.4+d(),l=(.21+.55*d())*o,f=(.48+.58*d())*o,p=[s+l*T(x),u+.79*f,C+l*v(x)],h=P(5398581,11968844,d()),y=S.v(s,u,C,3556128,0);for(let _ of[-1,1]){let F=x+_*.105;S.v(s+.47*l*T(F),u+.93*f,C+.47*l*v(F),h,.73*f)}if(S.v(...p,P(6914105,14071386,d()),f),S.f.push(y,y+1,y+2,y+1,y+2,y+3),e){let _=S.v(p[0],p[1]+o*.113,p[2],15061143,f);for(let F=0;F<5;F++){let B=x+F*z/5;S.v(p[0]+o*.057*v(B),p[1]+.016*o,p[2]+o*.057*T(B),16772552,f),S.f.push(_,_+1+F,_+1+(F+1)%5)}}}if(i%4===0){let c=d()*z;for(let x=0;x<10;x++){let l=x*.091,f=.21*o*(1-l*.87),p=h=>[s+.83*o*T(c)*h,u+.78*o*T(h*2),C+.83*o*v(c)*h];for(let h of[-1,1]){let y=p(l+.2),_=S.v(...p(l),2179881,o*l);S.v(...p(l+.098),9015609,o*(l+.1)),S.v(y[0]+h*f*v(c),y[1],y[2]-h*f*T(c),10132554,o*(l+.2)),S.f.push(_,_+1,_+2)}}}}g.mesh(n,"산지 카수아리나 · 줄기",void 0,!0),M.mesh(n,"카수아리나 · 층진 잎",void 0,!0);let m=j(new V({vertexColors:!0,side:H}),"bromo-fronds-v1",{field:!0,uniforms:{gust:t.clock},declarations:"uniform float gust;",motion:"transformed.x += field*field*.083*(.4+sin(gust*2.34+position.z*.95)+.31*sin(3.67*gust-position.x*1.7));"});S.mesh(n,"바람에 눕는 양치와 꽃송이",m,!0)}function we({root:n,low:t,light:r}){let g=new b;for(let d=0;d<2;d++)g.patch(t?35:59,t?18:31,(m,i)=>{let a=R(-1670,1710,m),s=R(163,2040,i),C=(d?-133:-123)+7*G(a*.004,s*.009)+3*G(s*.026,a*.012),o=T(a*.004+s*.009)+.7*G(a*.009,s*.014),u=.41+.59*A(41,147,oe(a-142,s-867)),e=A(0,.18,Z(m,i,1-m,1-i))*u*(d?.55:.85)*(.63+.31*o);g.v(a,C,s,d?12043984:15854048,e)});let M=j(new V({transparent:!0,vertexColors:!0,side:H,depthWrite:!1}),"bromo-pool-v1",{field:!0,uniforms:{flow:r.clock},declarations:"uniform float flow;",motion:"transformed.y += 1.36*sin(flow*.14+position.x*.018+position.z*.034);",surface:`
      vec2 p = (vStoneP.xz - vec2(1.44,.32)*flow) * vec2(.006,.013);
      float bank = marble(.61*p+vec2(0.,vStoneP.y*.035));
      float n = marble(p+bank*1.44) + .57*marble(p*2.95+.7*bank-vec2(flow*.011,0.));
      n += .27*marble(p*7.55+.63*n)+.13*grit(p*14.);
      diffuseColor.a = clamp(vField,0.,1.) * smoothstep(.37,1.29,n);
      diffuseColor.rgb *= .75+.45*n;
    `});M.forceSinglePass=!0;let S=g.mesh(n,"라웃 파시르를 따라 흐르는 운무",M);S.renderOrder=2,S.userData.noHorizon=!0}function Ne({root:n,low:t,light:r}){let g=new Ce({transparent:!0,depthWrite:!1,uniforms:{seconds:r.clock,beam:{value:r.sun},spectrum:r.solarRGB,samples:{value:t?11:17}},vertexShader:`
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
    `}),M=new ne(new de(262,188,196),g);return M.name="브로모 · 화구 위로 피어나는 증기",M.position.set(128.23,-14,1169.14),M.renderOrder=1,M.userData.noHorizon=!0,n.add(M),({quality:S})=>{g.uniforms.samples.value=t?S<.75?8:11:S<.75?12:17}}function ye(n){Re(n),ve(n),Le(n),De(n),Pe(n),Ee(n),Ie(n),we(n);let t=Ne(n);return{height:U,offset:-4.1,photo:{x:-3.45,z:11.6,az:181.4,pitch:-5.8,title:"바톡 너머 스메루와 불의 산"},tick:t}}worldResult=ye(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
