/*bromo*/export function build(worldContext){let worldResult;
var Et=Object.defineProperty;var kt=(e,t,o)=>t in e?Et(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var De=(e,t,o)=>kt(e,typeof t!="symbol"?t+"":t,o);var ct=H("BoxGeometry");var it=H("BufferAttribute"),pt=H("BufferGeometry");var ae=H("Color");var lt=H("Data3DTexture");var xt=H("DataTexture");var be=H("DoubleSide");var ut=H("Float32BufferAttribute");var mt=H("Frustum");var Oe=H("LinearFilter");var dt=H("Matrix4");var He=H("Mesh");var he=H("MeshLambertMaterial");var ft=H("PlaneGeometry");var ht=H("RGFormat");var gt=H("RedFormat");var yt=H("RepeatWrapping");var bt=H("ShaderMaterial");var Qe=H("Vector2"),ie=H("Vector3");function H(e){return worldContext.T[e]}var V=Math.PI/180,Y=2*Math.PI,q=(e,t,o)=>e+o*(t-e),Be=e=>Math.max(0,Math.min(e,1)),j=e=>Math.exp(-e*e);function M(e,t,o){let s=Be((o-e)/(t-e));return s*s*(3-2*s)}function pe(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:q(t[o-1],t[o+1],Be((e-t[o-2])/(t[o]-t[o-2])))}function ge(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function We(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),s=Math.imul(o^o>>>14,2146121005);return(Math.imul(s^s>>>15,2221713035)>>>0)/2147483648-1}function G(e,t){let o=Math.floor(e),s=Math.floor(t),i=M(o,o+1,e),u=M(s,s+1,t);return q(q(We(o,s),We(o+1,s),i),q(We(o,s+1),We(o+1,s+1),i),u)}var O=(e,t=e,o=0,s=1)=>new ae(e).lerp(new ae(t),Be(o)).multiplyScalar(s),U=class{constructor(){De(this,"p",[]);De(this,"c",[]);De(this,"f",[]);De(this,"data",[])}v(t,o,s,i,u){let n=this.p.length/3;return this.p.push(t,o,s),typeof i=="number"&&(i=new ae(i)),this.c.push(i.r,i.g,i.b),u!==void 0&&this.data.push(u),n}patch(t,o,s,i=!1){let u=t+1;for(let n=0;n<=o;n++)for(let d=0;d<=t;d++){if(s(d/t,n/o,d,n),!d||!n)continue;let l=this.p.length/3-1,r=l-(i?1:u),p=l-(i?u:1);this.f.push(l,r,p,r,l-u-1,p)}}pole(t,o,s,i,u,n=5,d=!1){let l=new ie(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),r=Math.abs(l.z)<.91?new ie(0,0,1):new ie(1,0,0);r.cross(l).normalize();let p=new ie().crossVectors(l,r),x=this.p.length/3;for(let f=0;f<n;f++){let S=Y*f/n,a=Math.cos(S),h=Math.sin(S),c=r.x*a+p.x*h,C=r.y*a+p.y*h,g=r.z*a+p.z*h,y=this.v(t[0]+c*s,t[1]+C*s,t[2]+g*s,u);this.v(o[0]+c*i,o[1]+C*i,o[2]+g*i,u);let v=x+2*((f+1)%n);this.f.push(y,v,y+1),i>0&&this.f.push(v,v+1,y+1),d&&f>0&&f+1<n&&this.f.push(x,v,y,x+1,y+1,v+1)}}mesh(t,o,s,i=!1){let u=new pt,n=(r,p,x)=>u.setAttribute(r,new ut(p,x));n("position",this.p,3),n("color",this.c,3),this.data.length&&n("field",this.data,1),u.setIndex(this.f),u.computeVertexNormals();let d=u.attributes.normal;for(let r=0;r<d.count;r++)d.getX(r)===0&&d.getY(r)===0&&d.getZ(r)===0&&d.setXYZ(r,0,1,0);let l=new He(u,s??new he({vertexColors:!0,side:be}));return l.name=o,l.receiveShadow=l.castShadow=i,t.add(l),l}},It=`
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
`;function Ce(e,t,{field:o=!1,surface:s="",motion:i="",uniforms:u={},declarations:n=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=d=>{Object.assign(d.uniforms,u);let l=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${n}
`;d.vertexShader=l+(o?`attribute float field;
`:"")+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${i}`),d.fragmentShader=l+It+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${s}`)},e}function Pe(){return Ce(new he({vertexColors:!0,side:be}),"tuff-strata-v1",{surface:`
      vec2 pRock = vStoneP.xz + vStoneP.y*vec2(.37,-.61);
      float banks = grit(pRock*.29)+.72*grit(pRock*1.16);
      diffuseColor.rgb *= 1. + .24*banks + .19*grit(pRock*4.2);
    `})}var{min:Le,max:Ie,abs:Te,hypot:je,sin:Ee,cos:vt,PI:ke}=Math,le=-89,J=153;function $(e){if(e>9){let t=(e-9)/138;return 72*t-5.3*Ee(4*ke*t)+2.9*Ee(7*ke*t)}if(e<-12){let t=(-e-12)/71;return-3-77*t+5*Ee(4*ke*t)-3*Ee(2*ke*t)}return(e-9)/7}function ve(e,t,o){return Te(e-t)<o?.5+.5*vt(ke*(e-t)/o):0}var K=e=>3.4+10.9*ve(e,-2,26)+4.4*ve(e,-13,11)+5.4*ve(e,-47,10)+6.2*ve(e,-83,11)+5*ve(e,69,12)+6.6*ve(e,147,13),ue=24,me=132;function Ct(e){return e=Le(1,Ie(0,e)),e*e*(3-2*e)}var Xe=e=>Ct((e-ue)/22)*Ct((me-e)/22),Tt=e=>Xe(e)*(K(e)+11.4+1.95*Ee(e*.116)+.9*vt(e*.21)),se=e=>Le(K(e),3.4)+1.6*ve(e,58,9)+2.1*ve(e,86,9),ne=e=>$(e)-Tt(e),ce=e=>Le($(e)-K(e),ne(e)-se(e)),Ge=e=>$(e)+K(e),Ae=e=>Tt(e)-K(e)-se(e),ze=(e,t)=>t?ne(e):$(e),zt=(e,t)=>t?se(e):K(e);function Ke(e,t){return Te(e-$(t))>K(t)+1e-7||Te(e-ne(t))<Te(e-$(t))&&Te(e-ne(t))<=se(t)+1e-7}function Ze(e,t){let o=-t;return Number.isFinite(e)&&o>=le&&o<=J&&(Te(e-$(o))<=K(o)+1e-7||Te(e-ne(o))<=se(o)+1e-7)}function Nt(e,t,o){let s=Ie(1,Math.ceil(je(t,o)/.13));t/=s,o/=s;for(let i=0;i<s;i++){let u=-e.z,n=Le(J,Ie(le,u-o)),d=e.x+t,l=Ke(e.x,u),r=Math.sign(d-ze(n,l));if(Ze(d,-n)&&(Ae(u)<=0||Ae(n)<=0||l===Ke(d,n))){e.x=d,e.z=-n;continue}let p=S=>ze(S,l)+r*zt(S,l),x=(p(u+.05)-p(u-.05))*10,f=Le(J,Ie(le,u+(x*(d-p(u))-o)/(1+x*x)));e.x=p(f),e.z=-f}}function St(e,t,o,s){let i=Math.ceil(je(o,s)/.14);for(let u=1;u<=i;u++)if(!Ze(e+o*u/i,t+s*u/i))return(u-1)/i;return 1}var Mt={valid:Ze,move:Nt,sight:St},de=[[-83,"서쪽 모래 바다",177,-6],[-47,"바톡 침식골",183,-5],[-11.6,"분화구 포토존",181.4,-5.8],[0,"일출 전망점",109.2,1],[69,"운해 마루",182,-6],[147,"페난자칸 전망대",185,-7]].map(([e,t,o,s])=>({x:e===0?0:e===-11.6?-3.45:$(e),z:-e,az:o,pitch:s,title:t}));for(let[e,t,o,s,i]of[[58,"고사리 숲 굽이",26,8,!0],[86,"대나무 쉼터 뒤편",208,-5,!0],[109,"운해 가장자리",181,-9,!1],[46,"바톡 옆모습 전망턱",187,-7,!1]])de.push({x:ze(e,i),z:-e,title:t,az:o,pitch:s});function Ye(e,t){let o=-e.z,s=-t.z,i=Ke(e.x,o),u=Ke(t.x,s);if(!t.via&&je(e.x-t.x,e.z-t.z)<6&&St(e.x,e.z,t.x-e.x,t.z-e.z)===1)return[t];let n=[];function d(r,p){let x=n.at(-1)||e;je(r-x.x,p+x.z)>.04&&n.push({x:r,z:-p})}function l(r,p,x){let f=Math.ceil(Te(p-r)/1.4);d(ze(r,x),r);for(let S=1;S<=f;S++){let a=r+(p-r)*S/f;d(ze(a,x),a)}}if(i!==u){let r=o+s<=ue+me?ue:me;l(o,r,i),l(r,s,u)}else if(t.via==="woods"&&!i&&Le(o,s)<=ue&&Ie(o,s)>=me){let[r,p]=o<s?[ue,me]:[me,ue];l(o,r,!1),l(r,p,!0),l(p,s,!1)}else l(o,s,i);return n.push({x:t.x,z:t.z}),n}var{sin:R,cos:X,tan:Ue,abs:tt,min:ee,max:Ne,hypot:et,pow:Ut}=Math,Q=3.24,qt=2606.65,Se=(e,t=Q)=>1.65+(e-qt)/t,Je=(e,t)=>2124+8*G(e/760,t/530)+3*G(e/142,t/184)+9*R(t*.0019+e*.001)+14*M(1200,3300,-e)-637*M(4300,6120,e),Ft=(e,t,o)=>q(2112,o,M(153,368,et(e-459,.84*(t-2816))));function Ot({root:e,low:t}){let o=new U,s=new U,i=[0,2429,54,2426,86,2431,108,2436,153,2413,222,2371,305,2312,410,2243,500,2194,596,2145,768,2110,930,2086];s.patch(t?154:264,t?29:47,(l,r)=>{let p=(l-.5)*Y,x=p-.35*R(p),f=R(x),S=X(x),a=930*(.53*r+.47*r*r),h=a/470,C=11*(x+.047*R(3*x+1.6*h)+.026*R(7*x+1.1*h)+.011*R(16*x-2.4*h))+.49*R(6*x+2*h)+.2*R(8*x+4*h),g=tt(X(C)),y=.51*M(535,165,a),v=j((g-y)/(.12+.075*h)),b=Ut(g,.83),T=.5+.5*X(4*C+2.3*R(7*x+h)),m=M(99,330,a)*M(818,533,a),F=G(41*f+1.7*h,41*S-1.9*h),A=a*(1+.079*R(3*x+1.1)+.053*R(5*x)+.037*G(4*f+h,S*6)+.068*(b-.5)*m),B=-294+A*f,_=2974-A*S,L=v*m,D=j(g*2.3)*M(395,602,a)*M(831,631,a),w=M(155,534,a)*M(824,628,a)*(12-15*S-9*f),k=ee(2440,pe(a,i)+w-L*(13+5*F)+D*6+(6*R(4*x)+4*R(9*x))*M(31,109,a)*M(200,120,a)+m*(44*(b-.56)+11*(T-.5)+6*F)+4*G(B*.02,_*.021)),I=.51+.37*G(.012*B,.012*_)-.43*m*b+.17*R(3*x),z=m*M(.56,.98,b)*(.54+.31*T+.15*F),E=m*M(.63,.09,g)*(1-D),P=O(8804156,5003315,I,.69+.21*F+.52*b).lerp(new ae(3156018),(.74-.67*b)*m).lerp(new ae(12753253),.43*z+.46*D).lerp(new ae(2369076),.56*L+.34*E).multiplyScalar(1+.28*z-.28*E-.23*L);s.v(B/Q,Se(Ft(B,_,k)),_/Q,P,-1-m*(.62+.38*T))},!0);let u=[0,2141,105,2154,163,2196,207,2240,246,2291,263,2317,281,2322,301,2318,345,2282,421,2256,484,2263,520,2258,627,2216,778,2185,932,2154,1168,2111,1350,2097],n=[0,0,.09,160,.36,286,.49,434,.72,710,1,1350];o.patch(t?145:228,t?34:51,(l,r)=>{let p=Y*(l-.5),x=R(p),f=X(p),S=pe(r,n),a=M(50,267,S)*M(760,293,S),h=M(.72,-1,f+.37*x),c=.88*G(7*x,6*f)+.36*G(19*x,19*f),C=30*p+.021*S+2.5*R(4*p+S*.002),g=.65*R(C)+.45*R(2.4*C)+.54*G(31*x+S*.004,34*f),y=M(319,468,S)*M(1210,794,S),v=pe(p/V,[-180,500,-135,485,-90,290,-45,230,0,215,45,230,90,245,135,410,180,500]),T=(S+(v-281)*ee(1,S/281)*M(1170,286,S))*(1+.026*R(3*p+.82)+.037*c+.012*y*g),m=328+T*x,F=3788-T*f,A=a*(-35+h*91+12*c+5*R(12*p)),B=M(312,498,S)*M(1064,569,S)*(53*R(3*p+1.7)+19*c),_=S+9*c+4*R(8*p)+5*g,L=j((_-253)/13)+.72*j((_-322)/16),D=j((_-234)/12)+.65*j((_-349)/16),w=M(327,210,S)*M(85,204,S)*g,k=ee(2398,pe(S,u)+A+B+(10*g+7*c)*y+6*w+5*G(m*.047,F*.04)+8*L-6*D),I=G(m*.018,F*.016)+.25*g,z=M(274,197,_+8*I),E=j((_-282)/23),P=O(5720392,14204057,.54+.28*I+.14*c,.8+.23*y*g).lerp(new ae(3748675),Be(.78*z+.42*D)).lerp(new ae(14997136),L*Be(.37+.33*I)).lerp(new ae(15849134),E*Be(.49+.26*c+.17*I)).multiplyScalar(1-.32*z-.19*D);o.v(m/Q,Se(Ft(m,F,k)),F/Q,P,a+y*.46)},!0);let d=Ce(new he({vertexColors:!0,side:be}),"bromo-scree-v2",{field:!0,surface:`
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
    `});s.mesh(e,"바톡 · 방사상 침식곡",d),o.mesh(e,"브로모 · 북벽과 유황 화구",d)}function Ht({root:e,low:t}){let o=new U,s=new U,i=new U,u=[-3800,2020,-3100,2140,-2450,2240,-2130,2490,-1970,2565,-1620,2470,-1430,2508,-1220,2440,-960,2567,-720,2496,-510,2414,-338,2390,-116,2448,142,2384,414,2406,638,2326,980,2282,1390,2251,1740,2132,2500,2040];o.patch(t?126:192,t?25:38,(a,h)=>{let c=q(-3800,2500,a),C=q(3170,6410,h),g=G(c*.007+2.4*h,C*.0027)+.45*G(c*.023+C*.012,C*.005),y=h+.059*g+.07*X(c*.0037),v=M(.07,.36,y)*M(1,.55,y),b=j((c+877)/726)*j((C-4574)/695),T=et((c+1125)/710,(C-4519)/646),m=M(382,789,et((c-328)*.81,C-3788)),F=2068+(pe(c,u)-2068+44*g)*v*m+b*(98*j((T-.79)/.17)-232*j(T/.59)),A=O(4603202,12489838,.44+.32*g+.18*v).lerp(new ae(4347449),M(1200,2320,-c)*.8);o.v(c/Q,Se(F),C/Q,A)});let n=187.7*V,d=R(n),l=-X(n),r=Q,p=[0,3676,155,3640,316,3554,978,3200,1765,2856,2430,2690,3100,2585,4500,2332,6200,2122,9340,1738];s.patch(t?106:172,t?22:35,(a,h)=>{let c=(a-.5)*Y,C=R(c),g=X(c),y=9340*h**1.52,v=22430-y*g,b=C*y*(1+.086*R(3*c)+.078*R(5*c+.4)),T=d*v-l*b,m=l*v+d*b,F=.65*R(17*c+y*9e-4)+.36*R(38*c)+G(T*.003,m*.003),A=tt(R(12*c+1.4*R(3*c)+y*6e-4)),B=M(90,720,y)*M(5280,2110,y),_=pe(y,p)+B*(55*(A-.61)+24*F)+M(260,1580,y)*(28*F+33*R(c*7)+139*G(59e-5*T,53e-5*m));s.v(T/r,Se(_-(T*T+m*m)/147e5,r),m/r,O(2503758,9667198,.23+.24*F+.21*M(2500,3450,_)+.17*A*B))});for(let a=0;a<3;a++){let h=[[66,157],[70,228],[122,269]][a];i.patch(t?106:170,t?6:10,(c,C)=>{let g=q(...h,c),y=R(g*V),v=-X(g*V),b=G(43*y+2*C,43*v)+.54*G(98*y-C*4,v*92)+.26*G(261*y,261*v),T=a===0?-1.42+1.57*j((g-95.32)/4.13)+1.105*j((g-101.43)/2.18)+.17*b:a===1?-2.2+1.05*j((g-82)/9)+1.97*j((g-141)/11)+.41*b:pe(g,[122,-5,134,-1.7,143,-.75,151,.54,164,.37,172,.88,181,.21,187,.92,192,.28,201,1.1,216,1.66,223,1.14,242,2.6,255,.5,269,-4])+.36*b,m=[2970,2340,2040][a]+91*b+611*(C-.61),F=(C-.61-.051*b)**2*(18+3*b)+.17*b,A=T-F-7*M(.06,0,ee(c,1-c)),B=O(2505300,7626853,.35+.26*b,.75+.33*C);i.v(m*y,1.65+m*Ue(A*V),m*v,B)},!0)}i.patch(t?80:127,t?8:13,(a,h)=>{let c=q(199,344,a),C=R(c*V),g=-X(c*V),y=G(19*C+h*2.8,21*g)+.49*G(57*C-3*h,55*g+h),v=1150+875*h+85*y+126*R(c*.216),b=pe(c,[199,-7.5,211,-3.8,224,-1.6,236,.4,249,1.7,261,-.74,272,.52,283,1.9,295,3.8,307,2.9,319,3.4,334,1.8,344,-6])+.59*y,T=M(0,.61,h+.063*y)*M(1,.72,h);i.v(v*C,q(-229,1.65+v*Ue(b*V),T),v*g,O(1783606,6713684,.39+.34*y))},!0);let x=Pe();o.mesh(e,"위도다렌 · 오래된 화구",x);let f=Pe(),S=f.onBeforeCompile;f.customProgramCacheKey=()=>"tengger-semeru",f.onBeforeCompile=a=>{S(a),a.vertexShader=a.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      #ifdef USE_FOG
        vFogDepth *= .392;
      #endif`)},s.mesh(e,"스메루 · 22 km 너머",f),i.mesh(e,"이양·라웅과 남쪽 안부",x)}function Vt({root:e,low:t}){let o=new U,s=new U,i=new U,u=ge(3804);o.patch(t?48:66,t?39:52,(r,p)=>{let x=q(-6800,6400,r),f=q(-5200,7760,p),S=Je(x,f),a=.52+.33*G(.004*x,.0025*f)+.18*G(x*.022,f*.017);o.v(x/Q,Se(S),f/Q,O(6050126,11440512,a))});let n=Ce(new he({vertexColors:!0}),"bromo-plain-v1",{surface:`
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
    `});o.mesh(e,"라웃 파시르 · 모래바다",n);for(let r=0;r<(t?8:14);r++){let p=41*u()-24,x=r%3===1;s.patch(t?44:72,1,(f,S)=>{let a=(x?1180:3390)*(1-f)+395*f+121*R(5*f)+p*R(7*f)+3*S+3*r,h=(x?690:1740)*(1-f)+2825*f+73*R(9*f+r*.04)+6*S+8*r;s.v(a/Q,Se(Je(a,h)+2.1+u()),h/Q,r%3?5851201:12426621)},!0)}s.mesh(e,"모래에 남은 타이어 자국");let d=Je(459,2816)+3;function l(r,p,x,f,S,a,h,c=1){i.patch(4,1,(C,g)=>{let y=C*Y+Math.PI*.25,v=g?c:1;i.v((459+r+x*X(y)*v*.707)/Q,Se(d+S+g*a),(2816+p+f*R(y)*v*.707)/Q,h)})}l(0,0,124,164,-13,13,4801088),l(0,0,124,164,0,.1,9799032,0);for(let r of[-1,1])l(61*r,0,3,162,0,4,3748659),l(0,81*r,124,3,0,4,3748659),l(10*r,-80,8,9,0,14,6377540,.37);for(let r=0;r<10;r++){let p=(r%2?1:-1)*36,x=(r>>1)*31-61;l(p,x,12,12,0,6,5585713);for(let f=0;f<(r===6?6:2);f++)l(p,x,23-3*f,21-3*f,6+4*f,6,2433830,.42)}i.mesh(e,"쁘라 루후르 뽀뗀 · 안뜰과 겹지붕")}function Wt({root:e,low:t,light:o}){let s=new U,i=new U,u=new U,n=ge(1177),d=[63,3,72,-3.3,80,-4.3,89,-4.6,94,-6.1,102,-6.85,108,-6.33,115,-5.95,122,-5.77,129,-5.18,139,-4.9,145,-4.58,152,-3.27,160,-6.7],l=[63,3.3,72,-1.3,83,-1.2,90,-2,96,-3.3,100,-5.62,107,-4.22,115,-3.43,120,-2.76,125,-2.22,130,-1.4,139,-1.22,149,-1.55,160,-3.2];function r(a,h,c){let C=R(h*V),g=-X(h*V),y=G(21*C+1.4*c,23*g-c)+.46*G(57*C,57*g+3*c)+.21*G(C*103,g*103),v=(a?945:1450)+(a?670:810)*c+125*y+113*R(8*h*V),b=pe(h,a?d:l),T=c-.53+.11*y+.05*R(h*.58),m=b-(T<0?26:11)*T*T+.42*y-.33*X(h*.21+2*c)-17*M(10,0,ee(h-63,160-h));return[C*v,1.65+Ue(m*V)*v,v*g,y]}for(let a=0;a<2;a++)s.patch(t?114:180,t?11:19,(h,c)=>{let[C,g,y,v]=r(a,q(63,160,h),c),b=G(.025*C,.025*y)+.34*G(.046*C,.046*y);s.v(C,g,y,O(a?1848373:2569546,a?7763532:6903890,.34+.22*v+.29*b,.72+.47*c))},!0);let p=[7439183,9729874,5588281,5267004,10197086,5851186];for(let a=0;a<(t?46:94);a++){let h=106+n()*24,c=.27+n()*.29,C=.41+n()*1.45,g=p[a%6];i.patch(3,4,(y,v)=>{let[b,T,m]=r(1,h+C*(y+.11*v),c+.075*v);i.v(b,T+2.4,m,O(g,5065259,.13+.11*X(4*Y*y),.74+.16*X(2*Y*v)))},!0)}for(let a=0;a<(t?54:104);a++){let h=114+11*n(),[c,C,g]=r(1,h,.46+.085*R(.74*h)+.093*n()),y=1.45+2.3*n(),v=C+2.2,b=[6835e3,13679e3,10309174,5721673,6505020][a%5],T=u.v(c,v+y*.75,g,b);for(let m=0;m<4;m++){let F=c+(m>1?1:-1)*y,A=g+(m===0||m===3?1:-1)*y*.67;u.v(F,v,A,b),u.v(F,v-4,A,4340534);let B=T+1+m*2,_=T+1+(m+1)%4*2;u.f.push(T,B,_,B,_,B+1,B+1,_,_+1)}}s.mesh(e,"깔데라 동쪽 벼랑 · 겹능선",Pe()),i.mesh(e,"능선 밭뙈기"),u.mesh(e,"점점이 흩어진 동쪽 지붕");let x=new U;for(let a=0;a<2;a++)x.patch(t?52:76,4,(h,c)=>{let C=q(75,148,h)*V,g=R(C),y=-X(C),v=G(33*g+a,y*33+c*.5)+.36*G(95*g,94*y+c),b=(a?1540:2080)+c*190+57*v,T=(a?-4.69:-1.77)+.53*v+.27*R(12*C+2*a)+(.34+.24*v)*(c-.5),m=1.65+b*Ue(T*V),F=M(0,.15,ee(h,1-h))*R(c*Math.PI)*(.45+.36*G(12*g+4*a,y*11));x.v(g*b,m,y*b,16769736,F)},!0);let f=Ce(new he({transparent:!0,vertexColors:!0,side:be,depthWrite:!1}),"bromo-valleys-v1",{field:!0,uniforms:{drift:o.clock},declarations:"uniform float drift;",surface:`
      vec2 valley=vStoneP.xz*vec2(.024,.009)+vec2(.017,-.012)*drift;
      float lift=marble(valley)+.61*marble(valley*2.4)+.28*grit(valley*6.7);
      diffuseColor.a=clamp(vField,0.,1.)*smoothstep(.18,1.32,lift);
      diffuseColor.rgb*=.84+.36*lift;
    `});f.forceSinglePass=!0;let S=x.mesh(e,"동녘 골짜기에 고인 운무",f);S.userData.noHorizon=!0}function jt({root:e,low:t}){let o=new U,s=[740,1120,1620,2140,2760,3900],i=[[2521,2458,2440,2366,2108,2038],[2418,2334,2216,2087,1992,1972],[2520,2467,2331,2238,2065,1793],[2558,2387,2205,2082,2019,1780],[2506,2468,2400,2159,1898,1818],[2573,2497,2198,2219,2169,1841],[2630,2396,2406,2180,2132,1827],[2617,2522,2488,2381,2149,1983],[2564,2635,2501,2410,2268,2083],[2628,2692,2633,2463,2432,2105],[2658,2707,2679,2562,2523,2093],[2691,2705,2606,2557,2379,2299],[2659,2670,2586,2525,2354,2249],[2585,2469,2697,2558,2486,2151],[2455,2345,2683,2646,2505,2208],[2371,2296,2508,2663,2436,2382],[2303,2280,2277,2502,2230,2202]];o.patch(t?104:176,t?17:26,(u,n)=>{let d=q(280,440,u)*V,l=R(d),r=-X(d),p=q(688,3900,.68*n+.32*n*n),x=p*l,f=p*r,S=ee(15,Math.floor(16*u)),a=[];for(let g=0;g<s.length;g++)a.push(s[g],q(i[S][g],i[S+1][g],16*u-S));let h=G(l*29+n*4,r*29-n*2)+.5*G(x*.009,f*.009)+.21*G(x*.021,f*.021),c=pe(p,a)+45*h,C=M(0,.088,n)*M(0,.088,ee(u,1-u));o.v(x/Q,q(-202,Se(c),C),f/Q,O(1650482,7766087,.35+.28*h+.17*G(x*.035,f*.035)))},!0),o.patch(t?90:144,t?7:11,(u,n)=>{let d=q(255,454,u)*V,l=R(d),r=-X(d),p=G(21*l+n,21*r)+.42*G(l*67+n*4,r*67)+.24*G(l*138,r*138),x=1050+1260*n+75*p,f=1.05*R(5*d)-1.8+1.12*p,S=1.65+x*Ue(V*(f-17*(n-.63)**2));o.v(x*l,q(-278,S,M(0,.1,ee(u,1-u))),x*r,O(2569544,5529176,.47+.32*p))},!0),o.mesh(e,"페난자칸 · 북사면 깊은 골",Pe())}function Kt(e,t){let o=new Uint8Array(t*t),s=t/4608;for(let{geometry:u}of e){let n=u.attributes.position.array,d=u.index.array;for(let l=0;l<d.length;l+=3){let r=3*d[l],p=3*d[l+1],x=3*d[l+2],f=(n[r]+2304)*s-.5,S=(n[r+2]+1728)*s-.5,a=(n[p]-n[r])*s,h=(n[p+2]-n[r+2])*s,c=(n[x]-n[r])*s,C=(n[x+2]-n[r+2])*s,g=a*C-c*h;if(tt(g)<1e-7)continue;let y=Ne(0,Math.ceil(f+ee(0,a,c))),v=ee(t-1,f+Ne(0,a,c)),b=Ne(0,Math.ceil(S+ee(0,h,C))),T=ee(t-1,S+Ne(0,h,C));for(let m=b;m<=T;m++)for(let F=y;F<=v;F++){let A=((F-f)*C-(m-S)*c)/g,B=(a*(m-S)-h*(F-f))/g;if(A<0||B<0||A+B>1)continue;let _=n[r+1]+A*(n[p+1]-n[r+1])+B*(n[x+1]-n[r+1]),L=F+m*t;o[L]=Ne(o[L],ee(255,Math.round((_+220)*.7)))}}}let i=new xt(o,t,t,gt);return i.magFilter=i.minFilter=Oe,i.needsUpdate=!0,i}function Xt(e,t,o){let s=Kt(e,o?512:896),i=new ie().copy(t.sun),u=o?15:23;for(let n of new Set(e.map(d=>d.material))){let d=n.onBeforeCompile,l=n.customProgramCacheKey();n.reliefHeight=s,n.customProgramCacheKey=()=>l+":tengger:"+u,n.onBeforeCompile=function(r,p){d.call(this,r,p),r.uniforms.tenggerHeight={value:s},r.uniforms.tenggerSun={value:i},r.vertexShader=`
        uniform sampler2D tenggerHeight;
        uniform vec3 tenggerSun;
        varying float vTenggerLight;
        float tenggerLight(vec3 p) {
          if(tenggerSun.y < -.05 || p.y > 125.) return 1.;
          vec3 ray=tenggerSun/max(.1,length(tenggerSun.xz));
          float exposure=1.;
          float d=${o?"14.":"8."};
          for(int i=0;i<${u};i++) {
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
        reflectedLight.indirectDiffuse *= mix(vec3(.85,.89,.96),vec3(1.),vTenggerLight);`)}}return({sun:n=t.sun})=>{i.copy(n)}}function _t(e){let t=e.root.children.length;Ot(e),Ht(e),Vt(e),Wt(e),jt(e);let o=e.root.children.slice(t).filter(s=>!s.material.transparent);return Xt(o,e.light,e.low)}var{sin:$e,cos:Bt,abs:At,min:$t,max:lo}=Math;function Gt({root:e,low:t,needles:o,height:s,post:i,panels:u,tiles:n}){let d=ge(4346447),l=new U,r=(a,h)=>[4,5,8,9].some(c=>{let C=de[c],g=-C.z-h;return g>0&&At(a-C.x+.11*g)<3+.16*g});for(let a=33;a<123;a+=18){let h=new U,c=new U,C=new U;for(let y=0;y<14;y++){let v=a+(y+.4*d())*18/14,b=y%2===0,T=-v;if(!b&&Ae(v)<4)continue;let m=b?ce(v)-1.4-2.2*d():ne(v)+se(v)+1.7+d()*(Ae(v)-3.4);if(r(m,v)||b&&At(v-86)<3.7)continue;let F=s(m,T)-.35,A=5.1+d()*5.8,B=.5*(d()-.5),_=.09+A*.008,L=D=>[m+D*B,F+A*D,T+.17*D];h.pole(L(0),L(.48),_,_*.63,4929838,7),h.pole(L(.48),L(1),_*.63,.026,7426875,5);for(let D=0;D<13;D++){let w=.29+.053*D,k=L(w),I=D*2.399+v,z=(.76+d()*.45)*A*(1.26-w)*.32,E=Bt(I)*z,P=$e(I)*z;h.pole(k,[k[0]+E,k[1]+.39*z,k[2]+P],.042,.009,5653561,3);for(let N=0;N<(t?3:5);N++){let W=.36+.115*N,Z=N%2?-.23:.23,oe=k[0]+W*E,re=k[2]+W*P,fe=k[1]+.36*W*z,_e=[oe+.39*E+P*Z,fe+.31+.26*z,re+.39*P-E*Z],Re=O(1322793,7967057,.35*w+.39*d());c.pole([oe,fe-.19,re],_e,.14+.12*z,.028,Re,4),t||c.pole(_e,[_e[0]+.06*E,_e[1]-.48-.31*z,_e[2]+.05*P],.082,.013,Re,3)}}}for(let y=0;y<(t?18:35);y++){let v=a+d()*18,b=-v,T=y%2===0;if(!T&&Ae(v)<2.7)continue;let m=T?ce(v)-.32-d()*1.35:ne(v)+se(v)+.45+d()*.73,F=s(m,b)-.06,A=.44+.63*d(),B=O(2113059,5858599,d());for(let _=0;_<5;_++){let L=_*2.4+v,D=A*Bt(L),w=A*$e(L),k=.39+.36*d(),I=(P,N)=>[m+P*D-N*w,F+A*(P*k+.32*$e(3.5*P)),b+P*w+N*D],z=O(6920513,11839053,d()),E=t?5:8;for(let P=0;P<E;P++){let N=P/E,W=B.clone().lerp(z,N*.82);for(let Z of[-1,1]){let oe=(.05+.16*$e(N*3.1))*Z,re=C.v(...I(N,0),B);C.v(...I(N+.17,oe),W),C.v(...I(N+1/E,0),W),C.f.push(re,re+1,re+2)}}}}for(let[y,v,b]of[[h,"숲길 · 줄기"],[c,"숲길 · 늘어진 잎",o]])if(y.p.length){let T=y.mesh(e,v,b,!0);T.geometry.computeBoundingBox(),T.geometry.boundingBox.expandByScalar(.15),n.push(T)}let g=C.mesh(e,"숲길 · 고사리",o);g.userData.noHorizon=!0,u.push([a,g])}for(let a of[!1,!0]){let h;for(let c=35;c<123;c+=.5){if(Ae(c)<1.65){h=null;continue}let C=a?ne(c)+se(c)+.57:$(c)-K(c)-.57,g=-c,y=s(C,g),v=[C,y+.71,g];Number.isInteger(c)&&c%2===0&&(i.pole([C,y-.19,g],[C,y+.9,g],.062,.05,8936242,6,!0),i.pole([C,y+.73,g],[C,y+.84,g],.067,.066,a?5619108:16233043,6)),h&&i.pole(h,v,.024,.024,10056011,4),h=v}}let p=ce(86)-3.3,x=-86,f=s(ce(86),x),S=f+2.82;for(let a of[-1,1])for(let h of[-1,1]){let c=p+a*1.16,C=x+h*1.38;l.pole([c,$t(f,s(c,C))-.35,C],[c,f+2.08,C],.098,.081,7819569,7);for(let g=0;g<6;g++)l.pole([c,f+.35*g,C],[c,f+.35*g+.043,C],.102,.1,12622436,7)}for(let a=-16;a<=16;a++)for(let h of[-1,1]){let c=x+a*.116;l.pole([p,S,c],[p+h*1.65,f+2.03,c],.094,.091,a%3?6439478:7623488,6,!0)}for(let a=-5;a<=5;a++)l.pole([p+.226*a,f-.03,x-1.53],[p+.226*a,f-.03,x+1.53],.136,.136,9398341,6,!0);l.mesh(e,"숲길 · 산막",void 0,!0)}var xe=3.24,rt=(e,t=xe)=>1.65+(e-2606.65)/t,ot=new Qe(-294/xe,2974/xe),qe=new Qe(328/xe,3788/xe);function Qt(){let e=ge(47329),t=new Uint8Array(32**3*2);for(let s=0;s<t.length;s++)t[s]=e()*256;let o=new lt(t,32,32,32);return o.format=ht,o.wrapS=o.wrapT=o.wrapR=yt,o.magFilter=o.minFilter=Oe,o.needsUpdate=!0,o}var nt=`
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
`,Lt=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function wt(e,t,o,s,i,u,n){let d=new bt({uniforms:s,vertexShader:i,fragmentShader:u,transparent:!0,depthWrite:!1}),l=new He(o,d);return l.name=t,l.userData.noHorizon=!0,l.renderOrder=n,e.add(l),l}function Zt({root:e,low:t},o){let s=new ft(3020,1700,t?56:86,t?36:54);s.rotateX(-Math.PI/2).translate(0,0,1020);let i=s.attributes.position,u=new Float32Array(i.count*4);for(let r=0;r<i.count;r++){let p=i.getX(r),x=i.getZ(r),f=p*xe,S=x*xe,a=rt(2124+8*G(f/760,S/530)+3*G(f/142,S/184)+9*Math.sin(S*.0019+f*.001)+14*M(1200,3300,-f)-637*M(4300,6120,f)),h=Math.hypot(p-ot.x,x-ot.y),c=Math.hypot((p-qe.x)*.87,(x-qe.y)*1.1),C=M(138,230,h)*M(212,342,c),g=M(40,152,Math.hypot(p-459/xe,x-2816/xe)),y=M(0,275,1510-Math.abs(p))*M(0,245,850-Math.abs(x-1020)),v=M(0,290,1220-x+Math.max(0,-p-640)*.65+Math.max(0,p-360)*.69),b=133*Math.exp(-h*h/114e3)+178*Math.exp(-c*c/145e3),T=x-.22*p+b+47*G(p*.004,x*.005),m=.23+.77*Math.max(j((T-596)/159),j((T-1030)/235)),F=M(20,111,Math.abs(p-.163*x))*M(0,1,g),A=y*C*v*(.13+.87*F)*M(-174,-152,a);u.set([A,m,b,a],4*r),i.setY(r,Math.min(rt(2146),a+6))}s.setAttribute("basin",new it(u,4)),s.computeBoundingSphere(),s.boundingSphere.radius+=52;let n=nt+`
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
  `,d=nt+`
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
      ${Lt}
    }
  `,l=t?2:3;for(let r=0;r<l;r++){let p={...o,layer:{value:r/(l-1)},cone:{value:ot},vent:{value:qe}};wt(e,"라웃 파시르 · 골짜기 운해",s,p,n,d,2+r)}}function Rt({root:e,low:t},o,s,i){let u=i?t?7:10:t?12:21,n={value:u},d=wt(e,i?"스메루 · 정상의 옅은 연기":"브로모 · 유황 증기",new ct(270,188,192),{...o,samples:n},`
      varying vec3 world,local;
      void main(){
        local=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,nt+`
      varying vec3 local;
      uniform int samples;
      void main(){
        vec3 ray=normalize(world-cameraPosition);
        vec3 face=(sign(ray)*vec3(135.,94.,96.)-local)/(ray+vec3(1e-7));
        float ds=min(face.x,min(face.y,face.z))/float(samples);
        vec3 entry=local+vec3(43.,94.,0.);
        float t=${i?"seconds*.61+89.":"seconds"};
        float mass=0.,glow=0.;
        for(int i=0;i<${u};i++){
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
        gl_FragColor=vec4(rgb,(1.-exp(-mass))*${i?".31":".92"});
        ${Lt}
      }
    `,1);return d.scale.setScalar(i?.64*8.27/xe:1),d.position.copy(s).addScaledVector(new ie(43,94,0),d.scale.x),l=>{n.value=l?Math.ceil(u*.68):u}}function Dt(e){let{light:t}=e,o={seconds:t.clock,beam:{value:t.sun},spectrum:t.solarRGB,cells:{value:Qt()}};Zt(e,o);let s=Rt(e,o,new ie(qe.x,-108,qe.y),!1),i=187.7*V,u=xe,n=22430,d=new ie(Math.sin(i)*n/u,rt(3676-n*n/147e5,u)-3,-Math.cos(i)*n/u),l=Rt(e,o,d,!0),r=!1;return function({quality:x=1}){let f=x<(r?.82:.73);f!==r&&(r=f,s(r),l(r))}}var{abs:te,min:ye,max:we,cos:at,sin:Fe,hypot:st}=Math;function Yt(e){let t=we(0,ye(138,e-9)),o=we(0,ye(65,-e-16));return 47.8*(t/138-Fe(t*Y/69)/(2*Y))-8*(o/65-Fe(o*Y/32.5)/(2*Y))+.065*Fe(e*.31)-.008*e*M(23,13,te(e))}function Me(e,t){let o=we(le,ye(J,-t)),s=st(we(0,ce(o)-e,e-Ge(o)),o+t),i=Yt(o)-.012*e+.012*$(o)*M(0,14,te(o))+.018*Fe(.63*e)*Fe(.47*t);if(o>ue&&o<me){let d=Xe(o),l=M($(o)+1,ne(o)-1,e);i+=d*l*(-1.12+.46*Fe(o*.16));let r=ye(e-ne(o)-se(o),$(o)-K(o)-e);i+=M(.65,4.7,r)*(.68+.14*at(.75*o))}if(!s)return i;let u=G(.041*e,.055*t)+.4*G(.145*e,.15*t)+.1*G(.8*e,.74*t),n=(.65+.26*u)*s*M(0,8,s);return q(i-we(0,n),-167+12*u,M(115,235,s))}function Jt({root:e,low:t,stone:o,rock:s,light:i}){let u=Ce(o(16777215,1.1),"tengger-spine-5",{field:!0,surface:`
  vec2 p=vStoneP.xz;
  float dust=grit(p*3.)+.58*grit(p*15.)+.33*grit(p*47.);
  float scuff=grit(vec2(vField*3.4,p.y*.55));
  float nearby=1.-smoothstep(5.,26.,distance(cameraPosition,vStoneP));
  float ash=grit(p*.78+vec2(.12*scuff,.18*dust));
  float flecks=smoothstep(.61,.91,grit(p*62.)+.15*dust);
  diffuseColor.rgb*=max(.3,.96+.20*dust+.14*scuff+.21*ash);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.43,.50,.59),nearby*.78*smoothstep(.19,.72,ash-.24*dust));
  diffuseColor.rgb+=vec3(.086,.074,.057)*nearby*flecks;
  float groove=1.-smoothstep(.02,.22,abs(abs(vField)-.53+.10*scuff));
  diffuseColor.rgb*=1.-.19*groove*(1.-smoothstep(7.,28.,distance(cameraPosition,vStoneP)));
 `}),n=ge(78291),d=[],l=[],r=[],p=new U,x=new U,f=new Map,S=t?36:48,a=t?16:25,h=S+2*a;function c(b,T,m,F=0){let A=new U;A.patch(h,m,(_,L,D)=>{let w=q(b,T,L),k=w+F*285*(F<0?(1-L)**2:L*L),I=ce(w)-.86,z=Ge(w)+.86,E=D<a?I-285*((a-D)/a)**2:D>a+S?z+285*((D-S-a)/a)**2:q(I,z,(D-a)/S),P=-k,N=Me(E,P),W=G(E*.38,P*.43)+.55*G(2*E,1.6*P),Z=E-$(w),oe=E-ne(w),re=te(Z)<te(oe)?Z:oe,fe=we(ye(te(Z)-K(w),te(oe)-se(w)),F?te(k-w):-1/0),_e=M(1.18,3.36,te(re)+.47*W)*.36+.64*M(-1.27,.54,fe+W*.6),Re=O(6834228,14858883,.45+.18*W,.9+.1*W).lerp(O(2110245,9797698,.47+.32*W+.12*G(E*.05,P*.04)),ye(1,_e*1.18));Re.lerp(O(2369328,6705727,.55+.24*W),M(3,16,fe)*M(-.65,.4,G(E*.088,P*.041))),te(oe)<te(Z)&&Re.lerp(O(3616551,7102526,.42+.24*W),.44*Xe(w)),A.v(E,N,P,Re,te(re))},!0);let B=A.mesh(e,"페난자칸 · 화산재 능선",u);B.receiveShadow=!0,B.geometry.computeBoundingBox(),r.push(B)}c(le,le,22,-1),c(J,J,22,1);for(let b=le;b<J;b+=22)c(b,ye(J,b+22),ye(J-b,22)*(b+22>ue&&b<me?4:2));function C(b,T,m){return de.some((F,A)=>{let B=b-F.x,_=T-F.z;return A===3?B>0&&te(_-.4*B)<.43*B+m:_>0&&te(B+.08*_)<.47*_+m})}for(let b=0;b<(t?520:1050);b++){let T=q(le,J,n()),m=n()<.5?ce(T)-5-100*n()**1.7:Ge(T)+5+100*n()**1.7,F=-T,A=Me(m,F)-.68,B=2+n()*9;if(C(m,F,B*.38)||A<-125)continue;if(m<ce(T)-19||m>Ge(T)+19){let w=O(1255715,5134643,n());x.pole([m,A,F],[m+.7,A+B,F],B*.26,.08,w,4);continue}let _=Math.floor(T/52);f.has(_)||f.set(_,[new U,new U]);let[L,D]=f.get(_);L.pole([m,A,F],[m+.35,A+B,F],B*.028,.03,4797990);for(let w=0;w<(t?10:17);w++){let k=w*2.4+m,I=.3+.68*n(),z=B*(.24+.18*n())*(1.21-I),E=A+B*I,P=z*at(k),N=z*Fe(k),W=O(1583905,7372864,I*.55+n()*.32);L.pole([m+.3*I,E,F],[m+P,E+z*.24,F+N],.064,.01,4666666,3);for(let Z=0;Z<3;Z++)D.pole([m+P*.43,E-.2,F+N*.43],[m+P+n()-.5,E+z*(.2+.4*n()),F+N+n()-.5],.19*z+.08,.017,W,3)}}x.p.length&&x.mesh(e,"계곡 · 산림선");let g=Ce(new he({vertexColors:!0,side:be}),"tengger-wind",{uniforms:{wind:i.clock},declarations:"uniform float wind;",motion:"transformed.x+=.049*sin(.84*wind+position.x*.34+position.z*.18)*sin(position.y);"});for(let[b,T]of f.values())for(let m of[b.mesh(e,"능선 · 카수아리나 수피"),T.mesh(e,"솔바람 · 가지 끝",g)])m.geometry.computeBoundingBox(),m.geometry.boundingBox.expandByScalar(.1),r.push(m);for(let b=le;b<J;b+=22){let T=new U,m=ye(J,b+22);for(let A of[-1,1]){let B;for(let _=b;_<=m;_+=1){let L=(A<0?ce(_):Ge(_))+A*.63,D=-_,w=Me(L,D),k=.7+.075*n(),I=[L,w+k,D];if((_%2===0||_===b||_===m)&&(p.pole([L,w-.21,D],[L,w+k+.115,D],.059,.047,7619622,6,!0),p.pole([L,w+k-.06,D],[L,w+k+.034,D],.062,.062,_%8===0?15117399:4402724,5)),B){let z=I.map((E,P)=>(E+B[P])*.5-(P===1?.047:0));p.pole(B,z,.021,.021,9069890,4),p.pole(z,I,.021,.021,11832409,4)}B=I}for(let _=0;_<(t?128:308);_++){let L=q(b,m,n()),D=K(L)+.39+n()**1.6*5,w=(A<0?ce(L):Ge(L))+A*(D-K(L)),k=-L,I=Me(w,k)-.065,z=.17+n()**2*.62;if(_%18===0){let N=.12+.63*n();D-K(L)>N*2.3&&l.push([w,I-.14*N,k,N,.8*N,N*.8,_%4?6705734:9006679,n()*Y])}let E=O(3556131,13214558,n()*.87),P=E.clone().multiplyScalar(.34);for(let N=0;N<(t?3:6);N++){let W=n()*Y,Z=z*(.27+.7*n()),oe=at(W),re=Fe(W),fe=T.v(w-.048*re,I,k+.048*oe,P);T.v(w+.048*re,I,k-.048*oe,P),T.v(w+Z*oe,I+z*(.59+.55*n()),k+Z*re,E),T.f.push(fe,fe+1,fe+2)}}}let F=T.mesh(e,"능선 · 억새와 에델바이스");F.userData.noHorizon=!0,d.push([b,F])}for(let b of[le,J]){let T=$(b),m=K(b);for(let F=0;F<=8;F++){let A=T-m+2*m*F/8,B=-b-Math.sign(b)*.57,_=Me(A,B);p.pole([A,_-.2,B],[A,_+.74,B],.066,.05,7817260),F&&p.pole([A-m/4,Me(A-m/4,B)+.65,B],[A,_+.65,B],.032,.032,12355920)}}Gt({root:e,low:t,needles:g,height:Me,post:p,panels:d,tiles:r}),p.mesh(e,"대나무 말뚝과 마디 · 삼줄",void 0,!0),s(l);let y=new mt,v=new dt;return({quality:b},T)=>{y.setFromProjectionMatrix(v.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse));for(let m of r)m.visible=y.intersectsBox(m.geometry.boundingBox);for(let[m,F]of d)F.visible=te(T.position.z+m+11)<(b<.75?36:t?50:72)+(F.visible?5:0)}}function eo(){let e;function t(s,i){s.clear(),e?.remove(),e=document.createElement("dialog"),e.id="bromoTrail",e.setAttribute("aria-label","페난자칸 능선 산책"),e.style.cssText="color:#ffefd3;background:#0f2535f7;border:1px solid #d9c99766;border-radius:20px;max-height:84dvh;overflow:auto;padding:18px;width:min(356px,89vw);box-sizing:border-box;margin:auto",e.innerHTML='<strong style="font-size:18px">페난자칸 능선 산책</strong><p style="font-size:13px;line-height:1.5;color:#cddedc">숲길은 고사리와 대나무 쉼터를 지나고, 전망길은 화산을 따라가요. 직접 움직이면 안내가 멈춰요.</p>';let u=[6,7,8,9,5,4,3,2,1,0],n=-i.z<=ue?5:-i.z>=me?3:null;function d(l){let r=document.createElement("div");r.textContent=l,r.style.cssText="color:#a0d4c1;font-size:13px;margin-top:12px;font-weight:600",e.append(r)}for(let l of[...n==null?[]:[-1],...u,null]){l===-1&&d("숲길로 한 번에"),l===6&&d("숲길 · 서쪽"),l===8&&d("전망길 · 동쪽"),l===5&&d("능선과 분화구");let r=l===-1?{...de[n],via:"woods",title:de[n].title+" · 숲길"}:de[l],p=document.createElement("button");if(p.style.cssText="background:#ffffff10;border:1px solid #ffffff28;color:inherit;border-radius:11px;min-height:41px;width:100%;display:flex;align-items:center;justify-content:space-between;padding:5px 13px;margin:5px 0;font-size:14px",r){l===-1?p.dataset.loop="woods":p.dataset.stop=l,l===-1&&(p.style.background="#35685b"),p.textContent=r.title;let x=document.createElement("span");x.style.color="#ffce8d",x.textContent=`${Math.round(Ye(i,r).reduce((f,S,a,h)=>f+st(S.x-(h[a-1]||i).x,S.z-(h[a-1]||i).z),0))} m`,p.append(x)}else p.textContent="닫기";p.onclick=()=>{e.close(),r&&s.walk(r)},e.append(p)}document.body.append(e),e.showModal()}function o(s){return de.find((i,u)=>u!==3&&st(s.x-i.x,s.z-i.z)<1.3)}return{open:t,route:Ye,outlook:o,dispose(){e?.remove()}}}function Pt(e){let t=_t(e),o=Jt(e),s=Dt(e),i=eo(),u={...de[2],first:!0};return{nav:Mt,height:Me,trail:i,offset:-4.1,photo:u,dispose:i.dispose,tick(n){t?.(n),o(n,e.camera),s(n)}}}worldResult=Pt(worldContext);worldResult.schedule={dawn:1798753809981,rise:1798755249981,contact:1798755249981,full:1798755413501,end:1798755810895};
return worldResult}
