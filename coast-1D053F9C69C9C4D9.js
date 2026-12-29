/*motosu*/export function build(worldContext){let worldResult;
var Ht=Object.defineProperty;var jt=(e,t,o)=>t in e?Ht(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Me=(e,t,o)=>jt(e,typeof t!="symbol"?t+"":t,o);var fe=E("BufferAttribute"),ue=E("BufferGeometry");var Le=E("Color");var xt=E("DataTexture");var oe=E("DoubleSide");var mt=E("Float32BufferAttribute");var ht=E("Group");var dt=E("LinearFilter");var gt=E("LinearMipmapLinearFilter");var xe=E("Mesh");var me=E("MeshLambertMaterial");var Te=E("MeshStandardMaterial");var vt=E("RepeatWrapping");var De=E("ShaderMaterial");var yt=E("Vector2"),re=E("Vector3");function E(e){return worldContext.T[e]}var ce=Math.PI/180,k=2*Math.PI,G=(e,t,o)=>e+o*(t-e),Fe=e=>Math.max(0,Math.min(e,1)),pe=e=>Math.exp(-e*e);function _(e,t,o){let r=Fe((o-e)/(t-e));return r*r*(3-2*r)}function Q(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:G(t[o-1],t[o+1],Fe((e-t[o-2])/(t[o]-t[o-2])))}function U(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function ke(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),r=Math.imul(o^o>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function w(e,t){let o=Math.floor(e),r=Math.floor(t),s=_(o,o+1,e),i=_(r,r+1,t);return G(G(ke(o,r),ke(o+1,r),s),G(ke(o,r+1),ke(o+1,r+1),s),i)}var Z=(e,t=e,o=0,r=1)=>new Le(e).lerp(new Le(t),Fe(o)).multiplyScalar(r),I=class{constructor(){Me(this,"p",[]);Me(this,"c",[]);Me(this,"f",[]);Me(this,"data",[])}v(t,o,r,s,i){let n=this.p.length/3;return this.p.push(t,o,r),typeof s=="number"&&(s=new Le(s)),this.c.push(s.r,s.g,s.b),i!==void 0&&this.data.push(i),n}patch(t,o,r,s=!1){let i=t+1;for(let n=0;n<=o;n++)for(let a=0;a<=t;a++){if(r(a/t,n/o,a,n),!a||!n)continue;let f=this.p.length/3-1,u=f-(s?1:i),l=f-(s?i:1);this.f.push(f,u,l,u,f-i-1,l)}}pole(t,o,r,s,i,n=5,a=!1){let f=new re(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),u=Math.abs(f.z)<.91?new re(0,0,1):new re(1,0,0);u.cross(f).normalize();let l=new re().crossVectors(f,u),c=this.p.length/3;for(let p=0;p<n;p++){let x=k*p/n,m=Math.cos(x),d=Math.sin(x),h=u.x*m+l.x*d,v=u.y*m+l.y*d,g=u.z*m+l.z*d,y=this.v(t[0]+h*r,t[1]+v*r,t[2]+g*r,i);this.v(o[0]+h*s,o[1]+v*s,o[2]+g*s,i);let b=c+2*((p+1)%n);this.f.push(y,b,y+1),s>0&&this.f.push(b,b+1,y+1),a&&p>0&&p+1<n&&this.f.push(c,b,y,c+1,y+1,b+1)}}mesh(t,o,r,s=!1){let i=new ue,n=(u,l,c)=>i.setAttribute(u,new mt(l,c));n("position",this.p,3),n("color",this.c,3),this.data.length&&n("field",this.data,1),i.setIndex(this.f),i.computeVertexNormals();let a=i.attributes.normal;for(let u=0;u<a.count;u++)a.getX(u)===0&&a.getY(u)===0&&a.getZ(u)===0&&a.setXYZ(u,0,1,0);let f=new xe(i,r??new me({vertexColors:!0,side:oe}));return f.name=o,f.receiveShadow=f.castShadow=s,t.add(f),f}},Wt=`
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
`;function de(e,t,{field:o=!1,surface:r="",motion:s="",uniforms:i={},declarations:n=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=a=>{Object.assign(a.uniforms,i);let f=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${n}
`;a.vertexShader=f+(o?`attribute float field;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${s}`),a.fragmentShader=f+Wt+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{max:Pe,min:Xe,sin:$,cos:Qe,abs:Ze}=Math,Be=e=>(e=Xe(1,Pe(0,e)),e*e*(3-2*e)),Ee=e=>Be((-e-60)/260),V=e=>8-.32*e+3*$(.049*e)+1.1*$(.14*e);function ne(e){let t=Ee(e);return V(e)-8-174*t+1.4*$(e*.063)+t*(6*$(e*.086)+3*Qe(e*.149))}var Kt=e=>Be(1-Ze(e)/38),N=e=>ne(e)-8.5-5.6*Kt(e)+3.6*Ee(e)-1.3*Qe(.092*e),Y=e=>Xe(V(e)-.55,ne(e)+8.2-3.4*Ee(e)+.95*$(.084*e));function L(e,t){let o=V(t)-e;if(o<=0)return-.9+o*(.125+.014*$(t*.35)*$(o*.71));let r=Be((o-14)/54),s=ne(t),i=Ee(t),n=e-s,a=-.9+.1125*o+.093*Pe(0,o-14)*r,f=i*Be(1-Ze(n)/11),u=.043*$(e*.7+.21*t)*Qe(t*.36)+.028*$(.49*t-.23*e)+r*(.43*$(t*.18+e*.072)+.19*$(.55*e+.19*t));return a+(u*(1-f)+.12*n*f)*Be(o/4)}function St(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&t>=-310&&t<=250&&e>=N(t)-1e-7&&e<=Y(t)+1e-7}var bt=e=>Pe(-310,Xe(250,e));function Xt(e,t,o){let r=Pe(1,Math.ceil(Math.hypot(t,o)/.13));t/=r,o/=r;for(let s=0;s<r;s++){let i=e.x+t,n=bt(e.z+o);if(i<N(n)||i>Y(n)){let a=i<N(n)?N:Y,f=(a(e.z+.05)-a(e.z-.05))*10;n=bt(e.z+(o+f*(i-a(e.z)))/(1+f*f)),i=a(n)}e.x=i,e.z=n}}function Ct(e,t,o,r){let s=Math.ceil(Math.hypot(o,r)/.12);for(let i=1;i<=s;i++)if(!St(e+o*i/s,t+r*i/s))return(i-1)/s;return 1}var Mt={valid:St,move:Xt,sight:Ct},ge=[[-307,"북쪽 소나무 전망등",131.3,-1.4,28],[-196,"숲 위의 설선",131.5,5.3,14],[7.9,"잔물결 속 거꾸로 후지",131.4,-1.6,26,2.8],[0,"북서안 첫해",128,0,24,0],[75,"남쪽 자갈톱",132,-1,26],[247,"호반 끝 곶",127.9,.1,25],[-257,"높은 물안개길",124,-2.4,33],[-96,"솔숲 오르막",132,.1,26],[24,"얕은 물가",111,-19,43,V(24)-1.3],[-10,"솔밭 야영지",261,2,54,-6],[165,"건너편 산자락",145,.2,16],[-46,"아침 호숫길",125,-1,32]].map(([e,t,o,r,s,i=ne(e)])=>({x:i,z:e,title:t,az:o,pitch:r,fov:s,first:!0}));function $e(e,t){let o=t.z-e.z,r=[];if(Math.abs(o)<6&&Ct(e.x,e.z,t.x-e.x,o)===1)return[t];let s=n=>{let a=r.at(-1)||e;Math.hypot(a.x-n.x,a.z-n.z)>.065&&r.push(n)};s({x:ne(e.z),z:e.z});let i=Math.ceil(Ze(o)/3);for(let n=1;n<=i;n++){let a=e.z+o*(n/i);s({x:ne(a),z:a})}return r.length&&Math.hypot(r.at(-1).x-t.x,r.at(-1).z-t.z)<.07&&r.pop(),[...r,t]}var{sin:ve,cos:Ie,abs:Ye,PI:Je}=Math,Ue=131.26*ce,ze=18730,et=ve(Ue),tt=-Ie(Ue),Tt=132.362289433*ce,Ne=18575.876,Ft=Ne*ve(Tt-Ue),Bt=ze-Ne*Ie(Tt-Ue),ye=Math.hypot(Ft,Bt),ot=Math.atan2(Ft,Bt),Qt=[0,3531,122,3543,207,3570,277,3619,345,3698,ye,3720,455,3687,650,3575,900,3418,1300,3172,1830,2890,2190,2704,2800,2462,3400,2260,4050,2053,5150,1783,6350,1570,8100,1355,10300,1180,12250,1045,14200,852],Zt=[0,0,.05,262,.1,ye,.15,528,.35,1420,.6,3210,.8,6e3,1,14200],$t=[-Je,3691,-2.67,3729,-2.34,3708,-1.99,3737,-1.51,3711,-1.25,3734,-1.04,3709,-.79,3723,-.52,3695,-.29,3707,.03,3678,.26,3712,.53,3699,.81,3725,.95,3716,ot,3776,1.29,3740,1.53,3712,1.88,3739,2.42,3696,2.86,3717,Je,3691],Yt=[[-2.14,.055,53,.08],[-1.71,.043,44,-.04],[-1.45,.033,36,.05],[-1.19,.052,58,-.09],[-.91,.037,48,.06],[-.74,.026,35,-.08],[-.56,.067,64,.07],[-.36,.031,47,.04],[-.206,.052,68,-.09],[.045,.078,83,.071],[.25,.039,52,-.04],[.41,.042,57,.067],[.69,.067,121,-.08],[.87,.04,66,.061],[1.12,.053,57,-.05],[1.34,.039,39,.055],[1.63,.059,59,-.08],[2.27,.043,56,.06]];function Jt(){let e=U(3776);return Yt.map(([t,o,r,s])=>({az:t,width:o,depth:r,drift:s,forks:Array.from({length:4},(i,n)=>({join:1.3+.91*n+e()*.72,reach:(.075+.1*e())*(n%2?1:-1),span:.75+e()*.91}))}))}function eo(e){let t=Jt(),o=e?288:480,r=e?80:120,s=[0,0,.25,ot,.375,1.87,.5,Je],i=1+o*r,n=new Float32Array(i*3),a=new Float32Array(i*4),f=new Uint16Array(3*o*(r*2-1)),u=0;for(let c=0;c<o;c++){let p=c/o-.5,x=Math.sign(p)*Q(Ye(p),s),m=ve(x),d=Ie(x),h=w(12*m,12*d),v=pe((x-ot)/.13),g=(1-v)*(19*ve(3*x+.3)+11*h+6*w(21*m,21*d)),y=Q(x,$t)+(1-v)*(11*h+6*w(32*m,32*d)),b=t.filter(S=>Ye(S.az-x)<.57);for(let S=c?1:0;S<=r;S++){let M=S?1+(S-1)*o+c:0,C=Q(S/r,Zt),T=C*.001,F=T*m,B=T*d,A=_(170,ye,C)*_(790,ye,C),R=_(425,1020,C)*_(8900,4150,C),P=_(630,5300,C)*_(14200,1e4,C),X=_(.57,5.1,T),z=x+.027*w(F*1.26,B*1.26)+.011*w(F*3.9,B*3.9),D=0;if(R>0)for(let Ce of b){let We=z-Ce.az-X*Ce.drift;if(Ye(We)>.33)continue;let ft=Ce.width*(.71+.35*_(.8,3.2,T)),ut=pe(We/ft);for(let Ke of Ce.forks){let le=(Ke.join-T)/Ke.span;le>0&&le<1&&(ut+=.64*pe((We-Ke.reach*le)/(ft*(.56-.31*le)))*_(0,.18,le)*_(1,.67,le))}D+=Ce.depth*ut}D*=R*(1+.23*w(3*F,3*B));let q=ve(z),J=Ie(z),be=w(25*q+.8*T,25*J-.39*T),Se=.72*be+.51*w(62*q+be,62*J+1.31*T)+.24*w(8*F,8*B),Ve=pe((z-.66)/.139),ee=C+g*_(0,ye,C)*_(1600,ye,C),te=ze-ee*d,Re=ee*m,Ot=-123*m+53*ve(4*x+.22*T)+74*w(.62*F,.62*B),qt=51*pe((x+1.21)/.56)*pe((T-2.84)/1.37),Vt=11*w(12*F,12*B)+15*w(3.3*F,3.3*B),He=Q(C,Qt)+A*(y-3720)+P*Ot+R*(43*Se+Vt-qt)-D+26*P*w(1.9*F,1.9*B);n[3*M]=te*et-Re*tt,n[3*M+1]=He-900.9-23.47*(te*te+Re*Re)/(Ne*Ne),n[3*M+2]=te*tt+Re*et;let lt=Fe(D/85);if(a[4*M]=(He-2750)/665-.24*m-.52*Ve+1.13*lt-.72*Se-.51*A*Math.max(0,h)+.19*w(5*F,5*B),a[4*M+1]=Se,a[4*M+2]=lt,a[4*M+3]=He,!S)continue;let je=c===o-1?M+1-o:M+1;f[u++]=S===1?0:M-o,f[u++]=M,f[u++]=je,S>1&&(f[u++]=M-o,f[u++]=je,f[u++]=je-o)}}let l=new ue;return l.setAttribute("position",new fe(n,3)),l.setAttribute("strata",new fe(a,4)),l.setIndex(new fe(f,1)),l.computeVertexNormals(),l}var to=`
  attribute vec4 strata;
  varying vec4 field;
  varying vec3 point, slope;
  void main(){
    field = strata;
    slope = normal;
    point = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,oo=`
  varying vec4 field;
  varying vec3 point, slope;
  uniform vec3 sunlight, solarRGB;
  uniform vec2 vent;

  float grain(vec2 p){
    vec3 a = fract(p.xyx*vec3(.1031,.1030,.0973));
    a += dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z)-.5;
  }
  float stone(vec2 p){
    vec2 a = floor(p), f = fract(p);
    f = f*f*(3.-2.*f);
    return mix(mix(grain(a),grain(a+vec2(1,0)),f.x),
               mix(grain(a+vec2(0,1)),grain(a+1.),f.x),f.y);
  }
  void main(){
    vec3 N = normalize(slope);
    vec2 p = point.xz-vent;
    vec2 outwards = p/max(1.,length(p));
    float height = field.w;
    float gully = field.z;
    float rib = field.y;
    // Anisotropic fissures: compressed across the fall line, then torn
    // laterally by shorter, elevation-dependent ledges. All in ground metres.
    float fault = stone(p*.008+height*.004);
    vec2 lane = 97.*outwards + .0031*p + vec2(.93,-.71)*fault;
    float flutes = stone(lane)+.56*stone(2.41*lane+vec2(.006,-.004)*height);
    float shale = stone(p*.028) + .53*stone(p*.061);
    float load = field.x + .94*flutes + .46*fault + .53*shale
               - .89*(1.-smoothstep(.48,.84,N.y));
    float edge = .057+min(.39,.57*fwidth(load));
    float ice = smoothstep(-edge,edge,load)*smoothstep(1770.,2190.,height);
    float woods = 1.-smoothstep(1740.,2410.,height+180.*rib+162.*fault);
    vec3 lava = mix(vec3(.087,.095,.136),vec3(.21,.17,.16),.42+.4*fault+.2*rib);
    vec3 albedo = mix(lava,vec3(.038,.078,.081),woods)*(1.+.35*shale+.24*flutes);
    vec3 snow = mix(vec3(.51,.63,.82),vec3(.96,.98,1.),smoothstep(-.16,1.45,load));
    albedo = mix(albedo,snow*(1.+.12*shale+.11*fault),ice);

    float h = sunlight.y;
    float dawn = smoothstep(-.18,.041,h);
    float day = smoothstep(.05,.32,h);
    float high = smoothstep(1250.,3710.,height);
    float facing = dot(outwards,sunlight.xz);
    float diffuse = max(0.,dot(N,sunlight));
    // Self-screen the lee face using the long slope, not just local facets.
    float openSky = smoothstep(-.095,.12,h+facing*mix(.16,.55,high));
    float light = openSky*diffuse*smoothstep(-.037,.03,h+.014*high);
    float ao = clamp(.87+.19*rib-.32*gully+.18*flutes,.42,1.1);
    vec3 skylight = vec3(.007,.012,.029) + dawn*vec3(.171,.231,.355)
                  + day*vec3(.162,.182,.215);
    skylight *= (.59+.43*N.y)*(.8+.24*high)*ao;
    // Cold skylight catches the granular upper snow even when the sun
    // is still behind the cone. Preserve dark exposed ribs between tongues.
    skylight += vec3(.074,.097,.148)*dawn*high*ice*ao*(.68+.48*N.y);
    vec3 beam = solarRGB*light*(.5+1.65*smoothstep(-.022,.34,h));
    vec3 color = albedo*(skylight+beam);

    // Thin, altitude-dependent air instead of the engine's near-field fog.
    // Use the active eye (including the planar reflection's virtual eye).
    vec3 ray = point-cameraPosition;
    float theta = max(0.,1.-dot(normalize(ray),sunlight));
    float warm = dawn*(1.-day);
    float veil = clamp(length(ray)*.000009,0.,.29)*(1.-.68*high);
    vec3 air = vec3(.009,.019,.042)+dawn*vec3(.226,.256,.355)+day*vec3(.1,.21,.32);
    air += warm*solarRGB*(.29*exp(-13.*theta)+.55*exp(-179.*theta));
    color = mix(color,air,veil);
    color += solarRGB*warm*(.108*exp(-1050.*theta)+.028*exp(-85.*theta));
    gl_FragColor = vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function _t({root:e,low:t,light:o}){let r=new De({vertexShader:to,fragmentShader:oo,fog:!1,uniforms:{vent:{value:new yt(et*ze,tt*ze)},sunlight:{value:o.sun},solarRGB:o.solarRGB}}),s=new xe(eo(t),r);return s.name="Fuji",e.add(s),s}var{abs:rt,min:nt,max:at,sin:wt,cos:ro,tan:no,floor:Oe}=Math,ao=[18,473,27,633,34,755,46,1210,62,1650,73,2020,83,2210,92,2650,99,3020,110,3380,118,3470,124,3370,131,3310,141,3160,152,2870,161,2420,170,1910,181,1520,190,1010,198,473],so=[18,22,26,21,33,17,38,18.4,52,12.6,59,13.4,68,8.3,74,9.1,80,6.5,86,5.9,92,3.4,97,2.15,102,1.37,108,1.68,111,1.46,116,2.04,120,1.54,127,1.24,131,1.32,134,1.09,138,1.57,141,1.84,145,3.57,150,5.1,156,8.7,163,10.5,169,13.9,176,12.1,184,15.7,192,11.6,201,14.1,218,22.5,226,19.3,237,21.2,248,28,253,26.7,265,31.5,279,27.4,292,24,302,25.6,311,30.4,324,32.6,336,26,352,29.1,367,23.3,378,22];function io(e,t){e===378&&(e=18);let o=wt(e*ce),r=-ro(e*ce),s=e>198,i=s?nt(450/rt(r),168/at(.001,-o)):Q(e,ao),n=w(9*o,9*r)+.36*w(31*o,31*r)+.14*w(86*o,86*r),a=i*(1+(s?0:.042*n*_(0,16,nt(e-18,198-e)))),f=1840+302*n+270*w(5*o,5*r),u=Q(e,so),l=0;if(t==="lava")a-=310+157*n+85*wt(.52*e),f=565+104*n,u=Q(e,[91,0,98,.93,103,.48,112,.76,118,.54,122,.66,129,.39,134,.56,138,.48,145,.89,151,1.22,156,0]);else if(t){let p=t==="north",x=p?_(35,64,e)*_(108,92,e):_(136,154,e)*_(192,169,e);a*=1-x*(.465+.109*w(o*7+3,r*7)+.034*n),f=690+127*n,u=p?Q(e,[35,0,45,9.2,58,7.85,63,8.6,71,5.8,78,5.16,87,2.9,93,1.66,101,.84,108,0]):Q(e,[136,0,141,.77,146,1.39,151,2.75,158,4.16,165,7.56,171,8.75,179,7.2,185,8.5,192,0])}else l=_(100,80,e)+_(144,164,e);let c=.6+.095*w(o*12+5,r*12)+.038*n;return p=>{let x=a+f*p,m=x*o,d=x*r,h=w(23*o+p*2,23*r-p*2)+.41*w(54*o-3*p,54*r+p),v=w(113*o+h*2,113*r+p*5)+.48*w(m*.024,d*.024),g=_(-.018,c,p+.048*h)*_(1.05,c,p+.022*v),y=_(0,.19,p)*(.13+.075*l)*_(1,.46,p),b=nt(1.23,1+.091*h+.047*v+.046*n),S=no(ce*u)*x*b*(g+(1-g)*y),M=t?_(0,.44,u):1,C=-.9+S-7+_(0,.12,p)*(t==="lava"?8:10)*M;if(!t&&(e<53||e>170)){let F=at((-m-168)/76,(rt(d)-450)/57),B=_(0,1,at((-m-217)/440,(rt(d)-490)/410));C=G(L(m,d)-6*_(1,0,F),C,B)}let T=w(m*.006,d*.006)+.37*w(m*.032,d*.032);return{x:m,y:C,z:d,stand:T,shade:.85+.16*h+.095*v+.09*T}}}var co=`
  attribute float field;
  varying vec3 place, slope, grove;
  varying float span;
  void main(){
    place = (modelMatrix*vec4(position,1.)).xyz;
    slope = mat3(modelMatrix)*normal;
    grove = color;
    span = field;
    gl_Position = projectionMatrix*viewMatrix*vec4(place,1.);
  }`,po=`
  uniform vec3 sunlight, solarRGB;
  varying vec3 place, slope, grove;
  varying float span;
  float hash2(vec2 p){
    vec3 a = fract(p.xyx*vec3(.1031,.1030,.0973));
    a += dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float moss(vec2 p){
    vec2 f=fract(p), i=floor(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),
               mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y)-.5;
  }
  void main(){
    vec3 ray = place-cameraPosition;
    float distanceM = length(ray);
    float h = sunlight.y;
    float dawn = smoothstep(-.18,.041,h), day = smoothstep(.05,.32,h);
    float warm = dawn*(1.-day);
    vec2 ground = place.xz + place.y*vec2(.23,.41);
    float patchwork = moss(ground*.042);
    float widthM = length(fwidth(place));
    float grain = moss(ground*.265)*(1.-smoothstep(1.6,6.,widthM));
    float species = grove.r+.33*patchwork+.35*grain;
    float shade = grove.g;
    vec3 N;
    #ifdef CROWNS
      // Each real crown has a windward and a ragged lee edge. Suppress
      // the bough notches once they fall below the pixel footprint.
      float t = grove.b;
      float branch = fract(8.7*t+grove.r*17.+.18*span);
      float notch = (1.-smoothstep(.24,1.6,widthM))*(branch-.5);
      float radius = (.76+.24*smoothstep(.45,1.04,species))*(1.-t);
      if(abs(span)>radius*(.89+.35*notch+.31*grain)) discard;
      shade *= (.47+.73*sqrt(t))*(1.+.28*notch+.47*grain);
      vec2 axis = normalize(-ray.xz);
      vec2 face = axis*.61+vec2(axis.y,-axis.x)*span;
      N = normalize(vec3(face.x,.47+.22*t,face.y));
    #else
      N = normalize(slope);
      float under = moss(ground*.108+patchwork*.82);
      shade *= (.96+.45*patchwork+.46*grain+.35*under);
    #endif
    vec3 leaf = mix(vec3(.028,.063,.065),vec3(.079,.113,.093),smoothstep(.05,.76,species));
    leaf = mix(leaf,vec3(.156,.122,.102),.74*smoothstep(.74,1.27,species));
    #ifndef CROWNS
      // Broken black basalt and the thin wet margin under the overhang.
      float bank = 1.-smoothstep(.1,4.4,place.y+.9+4.*grain+1.9*patchwork);
      leaf = mix(leaf,vec3(.075,.072,.074),bank);
      shade *= .55+.45*smoothstep(-.84,1.3,place.y);
    #endif
    vec3 sky = vec3(.007,.012,.029)+dawn*vec3(.171,.231,.355)+day*vec3(.162,.182,.215);
    float light = max(dot(N,sunlight),0.)*smoothstep(-.03,.055,h);
    float screen = smoothstep(-.055,.14,h+.00021*place.y-.077);
    vec3 lit = sky*(.55+.36*N.y) + solarRGB*light*screen*(.55+1.24*day);
    vec3 forest = leaf*lit*max(.18,shade);
    // Molecular blue in the passes, warm forward scatter. The reflection
    // camera traverses the same air; no engine fog or separate mirror tint.
    float theta = max(0.,1.-dot(ray/distanceM,sunlight));
    float lowAir = exp(-.0027*max(0.,place.y));
    float veil = 1.-exp(-distanceM*(.000009+.000009*lowAir));
    vec3 air = vec3(.009,.019,.042)+dawn*vec3(.226,.256,.355)+day*vec3(.1,.21,.32);
    air += warm*solarRGB*(.17*exp(-13.*theta)+.24*exp(-179.*theta));
    gl_FragColor = vec4(mix(forest,air,veil),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function lo(e,t,o,r,s,i,n){let a=e.p,f=e.c;for(let u=0;u<s;u++){let l=Oe(i()*o),p=6*((u%4?Oe((n?i()**1.8:i())*r*.86):Oe(r*(.54+.27*i())))*o+l)+(i()<.5?0:3),x=3*e.f[p],m=3*e.f[p+1],d=3*e.f[p+2],h=i(),v=i()*(1-h),g=(D,q)=>D[x+q]*(1-h-v)+D[m+q]*h+D[d+q]*v,y=g(a,0),b=g(a,1),S=g(a,2);if(b<-.9+1.2)continue;let M=Math.hypot(y,S),C=y/M,T=S/M,F=g(f,0)+.44*(i()-.5),B=(7+11*i()+4*i())*(n?1.1:1),A=(.19+.19*i()+.12*F)*B*(n?1.19:1),R=(i()-.5)*A*.48,P={r:F,g:g(f,1)*(.71+.55*i()),b:1},X=t.v(y+R,b+B,S+.33*R,P,0);P.b=0;let z=(D,q)=>{let J=t.v(y-D*A,b-.32*B,S-q*A,P,-1);t.v(y+D*A,b-.32*B,S+q*A,P,1),t.f.push(X,J,J+1)};z(T,-C),n&&z(C,T)}}function At({root:e,low:t,light:o}){let r=U(2851),s=f=>new De({uniforms:{sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:f?{CROWNS:1}:{},vertexShader:co,fragmentShader:po,vertexColors:!0,fog:!1,side:oe}),i=s(!1),n=s(!0);function a(f,u,l,c,p,x="",m=!1){let d=x?t?6:9:t?11:16,h=new I,v=new I,g=Array.from({length:c+1},(y,b)=>io(G(u,l,b/c),x));h.patch(c,d,(y,b,S)=>{let{x:M,y:C,z:T,stand:F,shade:B}=g[S](b**1.38);h.v(M,C,T,{r:.43+.43*F,g:B,b:0},0)},!0),lo(h,v,c,d,Oe(p*(t?.47:1)/(m?2:1)),r,m),h.mesh(e,f,i),v.mesh(e,f+" · 수관",n)}a("북쪽 분수령",18,94,t?84:132,3550),a("용암대지 뒤 구릉",94,154,t?98:166,3400),a("남쪽 분수령",154,198,t?56:90,2800);for(let f=0;f<3;f++)a("서안 산림 "+(f+1),198+f*60,258+f*60,t?50:80,3100,"",!0);a("북안 곶",35,108,t?64:116,4500,"north"),a("남안 곶",136,192,t?64:116,4400,"south"),a("아오키가하라",91,156,t?88:172,6400,"lava")}function fo(e,t){let o=t?320:480,r=new e.PlaneGeometry(1,1,3,o+2).rotateX(-Math.PI/2),{position:s,uv:i}=r.attributes;for(let n=0;n<=o+2;n++){let a=n===0?-4800:n===o+2?4800:-350+640*(n-1)/o,f=V(a),u=[-4800,f-5,f+40,4800];for(let l=0;l<4;l++)s.setXYZ(4*n+l,u[l],0,a),i.setXY(4*n+l,l<2?-5:40,0)}return r}var uo=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform mat4 matrixMirror;
  uniform vec3 sunlight;
  varying vec3 bench, sunClip;
  void main(){
    vec4 world = modelMatrix * vec4(position,1.);
    bench = vec3(world.xz,uv.x);
    sunClip = (matrixMirror * vec4(sunlight,0.)).xyw;
    gl_Position = projectionMatrix * viewMatrix * world;
    #include <logdepthbuf_vertex>
  }
`,xo=`
  #include <logdepthbuf_pars_fragment>
  varying vec3 bench, sunClip;
  uniform sampler2D field, reflection, mirrorDepth;
  uniform mat4 matrixMirror;
  uniform float level, seconds, wave, quality, beam, span, eyeHeight, airDensity;
  uniform vec3 sunlight, solarRGB, airColor, waterColor;

  float margin(vec2 uv){
    vec2 edge = min(uv,1.-uv);
    return smoothstep(.002,.032,min(edge.x,edge.y));
  }
  float openSky(vec2 uv){
    // The sky writes radiance but leaves the mirror's clear depth intact.
    return step(.999999,textureLod(mirrorDepth,uv,0.).r);
  }

  void main(){
    vec2 p = bench.xy;
    vec3 point = vec3(p.x,level,p.y);
    vec3 incident = point-cameraPosition;
    float D = max(.001,length(incident));
    vec3 I = incident/D;
    float shelf = smoothstep(${-350}.,${-310}.,p.y)*(1.-smoothstep(${250}.,${290}.,p.y));
    float depth = mix(5.,max(0.,.125*bench.z),shelf);

    // Short fetch from the southeast. The shared Motosu field (seed
    // 1225306564) supplies correlated slopes and patches of sheltered water.
    // Filter each travelling train before it shrinks below a pixel.
    mat2 wind = mat2(.8,-.6,.6,.8);
    vec2 w = wind*p;
    vec3 breeze = texture2D(field,w*vec2(.0031,.0017)+seconds*vec2(.0014,-.0003)).rgb;
    vec3 ripple = texture2D(field,w*vec2(.038,.010)+.009*breeze.gb+seconds*vec2(.012,.0008)).rgb;
    vec2 k = vec2(3.7,8.6);
    vec2 phase = k*w.x+vec2(-1.1,3.8)*w.y+vec2(2.8,4.6)*seconds+vec2(4.,7.)*breeze.b;
    vec2 train = cos(phase)*(1.-smoothstep(vec2(.75),vec2(3.),fwidth(phase)));
    vec2 facet = (ripple.rg-.5)*vec2(1.,.48)+.36*(breeze.rg-.5);
    #ifndef SMALL
      if(quality>.75){
        vec2 capillary = texture2D(field,w*vec2(.12,.046)+.012*ripple.bg+seconds*vec2(.024,-.006)).rg;
        facet += (capillary-.5)*vec2(.44,.33);
      }
    #endif
    float strength = (.55+.85*breeze.b)*smoothstep(0.,.28,depth);
    vec2 slope = (.055*facet+vec2(.009,.003)*train.x+vec2(.006,-.002)*train.y)*wave*strength;
    slope = slope*wind;
    vec3 N = normalize(vec3(-slope.x,1.,-slope.y));
    vec3 R = reflect(I,N);

    // Oblique near plane: z*span*w/eyeHeight is the fraction of the
    // reflected sightline beyond the lake. A stone touching the water stays
    // pinned; at infinity project the *direction* into the cached mirror.
    vec4 h = matrixMirror*vec4(point,1.);
    vec2 calm = .5+.5*h.xy/max(.001,h.w);
    float valid = step(.001,h.w)*margin(calm);
    float z = textureLod(mirrorDepth,calm,0.).r;
    float reach = clamp(z*span*h.w/max(.001,eyeHeight),0.,1.);
    vec4 projected = mix(h,matrixMirror*vec4(R*D,0.),reach);
    vec2 bent = .5+.5*projected.xy/max(.001,projected.w);
    vec2 uv = mix(calm,bent,margin(bent)*step(.001,projected.w));
    vec3 image = textureLod(reflection,uv,0.).rgb;
    image = mix(airColor,image,valid);

    // The incident disc must itself clear the actual mountain in the mirror.
    // Test the upper and lower limbs too, for the few minutes of first light.
    vec2 error = vec2(dot(R.xz,vec2(-sunlight.z,sunlight.x)),R.y-sunlight.y);
    float forward = max(0.,dot(R.xz,sunlight.xz));
    if(beam>0. && sunClip.z>.001 && forward>.5 && abs(error.x)<.055 && abs(error.y)<.21){
      vec2 sunUV = .5+.5*sunClip.xy/sunClip.z;
      vec2 limb = .0017*(matrixMirror[1].xy-(2.*sunUV-1.)*matrixMirror[1].w)/sunClip.z;
      float open = .5*openSky(sunUV)+.25*(openSky(sunUV+limb)+openSky(sunUV-limb));
      float lit = open*margin(sunUV)*valid*beam*smoothstep(.1,.65,reach);
      float flash = smoothstep(.08,.37,facet.x+.28*facet.y+.11*train.y);
      vec2 q = error/vec2(.011,.071);
      float tail = exp(-dot(q,q));
      image += mix(solarRGB,vec3(1.,.53,.19),.3)*lit*tail*(.025+4.6*flash*flash);
    }

    // Schlick for air/fresh water. Only the unreflected fraction can see
    // through to the actual opaque beach; no scene-colour copy or fake bed.
    float mu = clamp(dot(-I,N),0.,1.);
    float F = .0204+.9796*pow(1.-mu,5.);
    float path = depth*inversesqrt(.4375+.5625*mu*mu);
    float transmission = exp(-path*(.79+.78*(1.-mu)))*(1.-smoothstep(2.6,4.8,depth));
    float light = .046+.69*smoothstep(-.18,.03,sunlight.y)+.56*smoothstep(.045,.33,sunlight.y);
    vec3 body = (waterColor+vec3(.002,.058,.041)*exp(-.7*depth))*light;
    float alpha = 1.-(1.-F)*transmission;
    vec3 color = (F*image+(1.-F)*(1.-transmission)*body)/alpha;
    float haze = D*airDensity;
    color = mix(color,airColor,.19*(1.-exp(-haze*haze)));
    gl_FragColor = vec4(color,alpha);
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Gt(e){let t=e.water(-.9,{color:1130835,wave:.1,foam:!1});return t.geometry.dispose(),t.geometry=fo(e.T,e.low),t.material.vertexShader=uo,t.material.fragmentShader=xo,t}var mo=`
  uniform float seconds;
  uniform vec3 sunlight, solarRGB;
  attribute vec4 plume;
  varying vec4 drift;
  varying vec4 scatter;

  void main() {
    float dawn = smoothstep(-.105,.035,sunlight.y)*(1.-smoothstep(.145,.38,sunlight.y));
    dawn *= smoothstep(-.35,.6,sunlight.x);
    if (dawn <= 0.) {
      gl_Position = vec4(2.,2.,2.,1.);
      return;
    }

    // plume: distance along the strand in eddy units, seed, density, wind.
    float t = seconds*plume.w;
    float s = plume.x;
    float h = uv.y;
    float curl = sin(s*1.63 + plume.y - t*.41) + .52*sin(s*3.84 - t*.93);
    vec3 p = position;
    p.y += (.032 + .14*h)*curl;
    p.z += .62*h*curl;
    vec3 eyeRay = (modelMatrix*vec4(p,1.)).xyz - cameraPosition;
    float range = length(eyeRay);
    float fade = smoothstep(29.,54.,range)*(1.-smoothstep(275.,545.,range));
    float mu = max(0.,dot(eyeRay/max(range,.01),sunlight));
    float forward = mu*mu; forward *= forward; forward *= forward;
    float lit = smoothstep(-.015,.105,sunlight.y);
    vec3 sky = mix(vec3(.105,.155,.245),vec3(.44,.53,.62),lit);
    vec3 beam = solarRGB*lit*(.15+.94*forward)*(.79+.34*h);
    scatter = vec4(sky+beam,plume.z*dawn*fade);
    drift = vec4(uv, s+plume.y-t*.17-.22*h*curl, h*2.7-t*.106+.23*curl);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,ho=`
  varying vec4 drift;
  varying vec4 scatter;

  // Four lattice corners in parallel. The smaller eddies shear and rise
  // through the larger ones rather than scrolling one rigid noise field.
  float vapor(vec2 p) {
    const vec2 stepUV = vec2(.1031,.13787);
    vec4 cell = fract((floor(p).xyxy+vec4(0.,0.,1.,1.))*stepUV.xyxy);
    vec4 a = fract(cell.xzxz + cell.yyww);
    a *= a+33.33;
    a = fract(a*a*2.);
    vec2 f = fract(p);
    f = f*f*(3.-2.*f);
    vec2 row = mix(a.xz,a.yw,f.x);
    return mix(row.x,row.y,f.y);
  }

  void main() {
    float h = drift.y;
    float edge = 1.-smoothstep(.52,1.,abs(drift.x));
    float lift = smoothstep(0.,.21,h)*(1.-smoothstep(.28,1.,h));
    float body = vapor(drift.zw);
    vec2 q = drift.zw*vec2(2.68,3.17) + vec2(.53,-1.35)*body;
    q.x += h*.64;
    float filaments = vapor(q);
    float density = .68*body+.32*filaments;
    #ifndef LIGHT_MIST
      density += .135*(vapor(q*vec2(2.21,2.76)+filaments)-.5);
    #endif
    float alpha = scatter.a*edge*lift*smoothstep(.29,.84,density-.12*h);
    gl_FragColor = vec4(scatter.rgb,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Rt({T:e,root:t,light:o,low:r}){let s=U(1836348277),i=[],n=[],a=[],f=[],u=r?10:16;function l(m,d,h,v,g,y,b){for(let S=0;S<h;++S){let M=m+d*(S+.36*(s()-.5)),C=V(M)+v*(.84+.32*s()),T=d*(.86+.64*s()),F=-.32+.24*(s()-.5),B=80*s(),A=.74+.5*s(),R=-.9+g*(.72+.65*s()),P=y*(.65+.56*s()),X=b*(.74+.26*s());for(let z=0;z<=u;++z){let D=2*z/u-1,q=D*T*.5,J=q/(4.6*y),be=Math.sin(B+J*.84),Se=R+P*(.07*be+.23*D*D),Ve=P*(1-.69*D*D)*(.88+.12*Math.cos(B+J*1.73)),ee=i.length/3;for(let te=0;te<=1;++te)i.push(C+F*q+1.2*be,Se+te*Ve,M+q),n.push(D,te),a.push(J,B,X,A);z&&f.push(ee-2,ee,ee-1,ee-1,ee,ee+1)}}}l(-272,106,8,312,.55,4.1,.098),l(-308,62,13,151,.26,2.3,.135),l(-314,34,21,68,.14,1.23,.148);let c=new e.BufferGeometry;c.setAttribute("position",new e.Float32BufferAttribute(i,3)),c.setAttribute("uv",new e.Float32BufferAttribute(n,2)),c.setAttribute("plume",new e.Float32BufferAttribute(a,4)),c.setIndex(f),c.computeBoundingSphere(),c.boundingSphere.radius+=1.5;let p=new e.ShaderMaterial({uniforms:{seconds:o.clock,sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:r?{LIGHT_MIST:1}:{},vertexShader:mo,fragmentShader:ho,transparent:!0,depthWrite:!1}),x=new e.Mesh(c,p);x.name="모토스호 · 물안개",x.userData.noHorizon=!0,x.renderOrder=1,t.add(x)}var qe=1297371989,{sin:H,cos:j,abs:Ae,min:go,max:st}=Math,O=([e,t,o],r,s,i)=>[e+s*j(r),t+i,o+s*H(r)],_e=(e,t)=>e>-30&&e<-12&&(Ae(t+22)<10||Ae(t-3)<10);function vo(e){let t=()=>new me({side:oe,vertexColors:!0}),o=de(t(),"motosu-pine-rind-1",{surface:`
      vec2 rind = vStoneP.xz*vec2(10.,12.) + vStoneP.y*vec2(.65,-.38);
      rind += vec2(.52,-.47)*grit(rind*.58 + vStoneP.y*1.9);
      float split = min(abs(grit(rind)),abs(grit(rind.yx*.76 + vStoneP.y*2.6)));
      float closeUp = 1.-smoothstep(.18,.98,max(length(dFdx(rind)),length(dFdy(rind))));
      float scale = smoothstep(.01,.087,split);
      diffuseColor.rgb *= 1. + closeUp*(scale*.69-.47) + .52*grit(rind*3.3 + vStoneP.y*4.);
      diffuseColor.rgb += vec3(.072,.033,.014)*closeUp*scale*max(0.,grit(rind*.31 + vStoneP.y));`}),r={field:!0,declarations:"uniform float lakeWind; uniform vec3 winterSun;",uniforms:{lakeWind:e?.clock??{value:0},winterSun:{value:e?.sun??new re(0,1,0)}},motion:`
      float gust = sin(lakeWind*1.91 - dot(position.xz,vec2(.56,.37)))
                 + .39*sin(lakeWind*3.13 + position.z*1.72 - position.x);
      transformed.xz += vec2(.069,.041)*gust*vField*vField;`},s=de(t(),"motosu-pine-spindles-1",{...r,surface:`
      vec2 twig = vStoneP.xz + vec2(.42,-.26)*vStoneP.y;
      float scales = grit(7.*twig);
      float filaments = grit(vec2(dot(twig,vec2(22.,-32.)),vStoneP.y*8.+twig.y*4.));
      if (vField > .97 + .62*scales + .65*filaments) discard;
      diffuseColor.rgb *= 1. + scales*.75 + filaments*.84;
      float wash = smoothstep(-.115,.08,winterSun.y) * smoothstep(.13,.86,vField);
      diffuseColor.rgb += vec3(.039,.024,.006)*wash;`}),i=de(t(),"motosu-pine-straw-1",{...r,surface:`
      float awns = grit(vec2(dot(vStoneP.xz,vec2(43.,-55.)),vStoneP.y*16.));
      diffuseColor.rgb *= 1. + .7*awns;
      float lit = max(0.,dot(normalize(vStoneP-cameraPosition),winterSun));
      diffuseColor.rgb += vec3(.31,.161,.045)*lit*lit*smoothstep(-.1,.06,winterSun.y)*vField;`});return{wood:o,needles:s,straw:i}}function yo(e,t,o,r,s){let i=s()*k,n=[];for(let a=0;a<r;a++)n.push(.82+.37*s());for(let a=0;a<t.length;a++){let[f,u,l]=t[a],c=a/(t.length-1);for(let p=0;p<r;p++){let x=i+p*k/r+.52*c+.08*s(),m=o*n[p]*(a===0?1.69:1.05-.96*c)*(.93+.14*s()),d=Z(3747113,9721657,c*.82+.18*s(),n[p]*(a?1:.58)),h=e.v(f+j(x)*m,u,l+H(x)*m,d);if(!a)continue;let v=p+1===r?h+1-r:h+1;e.f.push(h-r,h,v,v,v-r,h-r)}}}function we(e,t,o,r,s,i,n,a,f){let[u,l,c]=o,p=j(r),x=H(r),m=(a()-.47)*.47,d=Z(3426103,8029259,n,.76+.46*a()),h=[u-.15*s*p,l+.38*s,c-.15*s*x];f&&f.pole(o,h,.038*s,0,5849137,3);let v=e.v(...h,d,.09),g=Z(1124386,3361847,n),y=a()*k;for(let b=0;b<i;b++){let S=y+b*k/i,M=s*(.7+.58*a()),C=M*j(S),T=M*H(S)*.72,F=u+C*p-T*x,B=c+C*x+T*p,A=l+s*(.22*a()-.14)+m*C,R=e.v(F,A,B,g,.93),P=b===i-1?v+1:R+(t&&b%2===0?3:1);if(e.f.push(v,P,R),t&&b%2===0){let X=e.v(F+.29*(F-u),A+(.18+.36*a())*s,B+.29*(B-c),d,.96),z=e.v(G(u,F,.58),G(l,A,.63),G(c,B,.58),g,.28);t.push(z,X,R,z,P,X)}}}function bo({wood:e,leaf:t,fringe:o,low:r},s,i,n,a,f){let u=L(s,i),l=n*(.016+.009*a()),c=a()*1.6-.32,p=n*(.045+.185*a()),x=n*(a()-.5)*.17,m=a()*k,d=[];for(let g of[0,.052,.23,.39,.53,.67,.8,.915,1]){let y=g*p+H(g*6.2)*x,b=g?n*(a()-.5)*.051:0;d.push([s+j(c)*y-H(c)*b,u+(g?n*g:-.24),i+H(c)*y+j(c)*b])}yo(e,d,l,r?4:8,a);for(let g=0;g<(r?2:5);g++){let y=O([s,u,i],m+g*2.4,l*(2.6+3.4*a()),0);y[1]=L(y[0],y[2])-.06,e.pole([s,u+l*1.7,i],y,l*.67,0,4601129,r?3:4)}let h=a()*.66,v=n*(.19+.115*a());for(let g=2;g<8;g++){let y=m+2.4*g+a()*.79,b=d[g],S=f||g===2&&a()<.74||g===3&&a()<.22,M=v*(1.13-g*.074)*(.75+.53*a())*(1+.21*j(y-c))*(S?.61:1),C=O(b,y,M*.56,n*(.054*a()-.026)),T=O(C,y+a()-.45,M*.51,n*(.033+a()*.067)),F=S?7098689:4994864,B=l*(.62-.055*g);if(e.pole(b,C,B,B*.62,F,r?3:4),e.pole(C,T,B*.67,0,F,3),S)continue;let A=v*(.26+.18*a())*(1.13-g*.042);we(t,o,T,y,A*1.23,r?7:11,h+.035*g,a,e);for(let R=0;R<(r?1:2);R++){let P=y+(R?-1:1)*(.76+.78*a()),X=O(C,P,.38*M,n*(.035+a()*.072));e.pole(C,X,B*.52,0,F,3),we(t,r?null:o,X,P,A,r?6:8,h+.027*g,a,e)}}f||(we(t,o,d[8],c,v*.42,r?8:11,h+.32,a,e),r||we(t,o,d[7],c+2,v*.52,9,h+.24,a,e))}function So({wood:e,leaf:t,low:o},r,s,i,n){let a=[r,L(r,s)-.38,s],f=n()*k,u=n()*.58,l=O(a,f,i*n()*.12,i),c=o?5:7;e.pole(a,l,i*.019,i*.004,4207404,3);for(let p=0;p<c;p++){let x=.36+.64*p/(c-1),m=p*2.4+f,d=i*(.244-.146*x)*(.7+.54*n()),h=a.map((g,y)=>G(g,l[y],x)),v=O(h,m,p===c-1?0:d*.61,0);!o&&p<c-1&&e.pole(h,O(v,m,-.15*d,.38*d),.046*d,0,4535598,3),we(t,null,v,m,d,o?6:9,u+.24*x,n)}}function Co(e,t,o,r,s,i){let n=L(t,o)-.055,a=i()*k,f=6308394,u=Z(11303239,14401662,i());for(let l=0;l<(s?8:13);l++){let c=a+l*2.4,p=r*(.49+.4*i()),x=j(c)*p,m=H(c)*p,d=.012+.011*r,h=-H(c)*d,v=j(c)*d,g=e.v(t+.075*x-h,n,o+.075*m-v,f,0);e.v(t+.075*x+h,n,o+.075*m+v,f,0),e.v(t+.34*x-h,n+.57*p,o+.34*m-v,u,.42*p),e.v(t+.34*x+h,n+.57*p,o+.34*m+v,u,.42*p),e.v(t+.74*x+.13*p,n+(.19+.69*i())*p,o+.74*m+.049*p,u,p),e.f.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}for(let l=0;l<(s?2:4);l++){let c=a+l*2.4,p=r*(.74+.33*i()),x=[t+p*(.21+.26*j(c)),n+.86*p,o+p*(.1+.24*H(c))],m=e.v(t-.008,n,o+.006,f,0);e.v(t+.008,n,o-.006,f,0),e.v(...x,u,.77*p),e.v(x[0]+.012,x[1],x[2]-.009,u,.77*p),e.f.push(m,m+1,m+2,m+2,m+1,m+3);let d=O(x,.53,.24*p,.18*p),h=Z(14660205,16773064,i());for(let v=0;v<(s?3:6);v++){let g=O(d,c+v*2.4,p*(.032+.056*i()),p*(i()-.6)*.11),y=e.v(...g,h,p);e.v(G(g[0],x[0],.53),G(g[1],x[1],.53)+.022*p,G(g[2],x[2],.53)-.018*p,h,.9*p),e.f.push(m+2,y,y+1)}}}function Mo(e,t,o,r,s,i){let n=[t,L(t,o)-.075,o],a=i()*k;for(let f=0;f<(s?5:8);f++){let u=a+f*2.4,l=O(n,u,r*(.12+.32*i()),.44*r),c=O(l,u+.36,r*.23,r*i()*.66+.12*r),p=e.v(...n,3746090,0);e.v(...l,7688507,.14),e.v(l[0]+.02,l[1],l[2]-.019,6701873,.14),e.v(...c,10450774,.28),e.v(...O(l,u-1,.31*r,.26*r),8738363,.2),e.f.push(p,p+1,p+2,p+1,p+2,p+3,p+1,p+2,p+4),i()<.55&&(e.v(...O(c,u,.12,.04),10647098,.29),e.v(...O(c,u+.75,.067,.053),14593125,.29),e.f.push(p+3,p+5,p+6))}}function To(e,t,o,r){let s=r()*k;for(let i=0;i<7;i++){let n=s+r()*2.9,a=.075+.16*r(),f=j(n),u=H(n),l=t+.37*(r()-.5),c=o+.37*(r()-.5),p=L(l,c)+.024,x=Z(6306340,12883808,r()),m=e.v(l,p,c,x,0);e.v(l-.012*u,p+.004,c+.012*f,x,0),e.v(l+a*f,L(l+a*f,c+a*u)+.022,c+a*u,x,0),e.f.push(m,m+1,m+2)}}function Lt(e,t,o){let r=t?1:-1,s=t?Y:N,i=s(e)*r+o;for(let n=-6;n<=6;n++){let a=n*.45;i=st(i,r*s(e+a)+Math.sqrt(7.84-a*a))}return i*r}var Fo=[-309,-239,-234,-226,-199,-141,-134,-121,-104];function Bo(e,t,o){return ge.some(r=>{let s=e-r.x,i=t-r.z,n=r.az*Math.PI/180,a=H(n)*s-j(n)*i;return a>0&&Ae(s*j(n)+i*H(n))<3.7+.28*a&&L(e,t)+o+1>L(r.x,r.z)})}function _o(e,t,o,r,s,i){let{wood:n,leaf:a}=e,f=n.p.length,u=a.p.length;bo(e,t,o,r,s,i);let l=t>Y(o),c=l?1:-1,p=l?Y:N,x=[[n.p,f],[a.p,u]],m=0;for(let[v,g]of x)for(let y=g;y<v.length;y+=3){let b=v[y],S=v[y+2];m=st(m,.55+c*(p(S)-b)),!l&&(Ae(S+22)<7||Ae(S-3)<7)&&(m=st(m,b+27))}if(!m)return;let d=c*m,h=L(t+d,o)-L(t,o);for(let[v,g]of x)for(let y=g;y<v.length;y+=3)v[y]+=d,v[y+1]+=h}function wo(e,t,o,r){let{low:s,ground:i}=e,n=U(qe+r*731),a=o-t,f=(l,c,p,x)=>{_e(l,c)&&(l=-31-n()*4),_o(e,l,c,p,U(qe+r*1277+x*51),x===1&&r%4===1)};for(let l=0;l<5;l++){let c=t+(l+.12+.76*n())*a/5;f(Lt(c,!1,2.9+n()**2*6),c,6+6.8*n(),l)}for(let l of Fo)if(l>=t&&l<o){let c=Lt(l,!0,3.8),p=5.3+2.7*n();Bo(c,l,p)||f(c,l,p,-l)}for(let l=0;l<10;l++){let c=t+(l+n())*a/10,p=N(c)-11-18*n();_e(p,c)&&(p-=17),So(e,p,c,8+9.4*n(),U(qe+r*317+l*85))}let u=U(qe+971*r+83);for(let l=0;l<9;l++){let c=t+a*u(),p=l%3===0;for(let m=0;m<(s?2:3);m++){let d=c+3.4*(u()-.5),h=p?Y(d)-.27-u()*1.22:N(d)-u()*2.15;if(_e(h,d))continue;let v=p?.44+.48*u():.49+1.03*u();Co(i,h,d,v,s,u)}let x=N(c)-1.9-3.2*u();_e(x,c)||Mo(i,x,c,.55+1.06*u(),s,u)}for(let l=0;l<(s?18:40);l++){let c=t+a*u(),p=N(c)+u()*2.8-.67;_e(p,c)||To(i,p,c,u)}}function Dt({root:e,low:t,light:o,camera:r}){let s=vo(o),i=[];function n(a,f,u,l){let c=a.mesh(e,f,u,l);return c.userData.noHorizon=!0,c.geometry.computeBoundingSphere(),c.geometry.boundingSphere.radius+=.42,c}for(let a=-310;a<250;a+=40){let f={wood:new I,leaf:new I,ground:new I,fringe:[],low:t};wo(f,a,go(a+40,250),i.length);let u=f.leaf.f.length;for(let x of f.fringe)f.leaf.f.push(x);let l=n(f.wood,"모토스 · 적송 줄기와 곁가지",s.wood,!0),c=n(f.leaf,"모토스 · 솔가지와 새순",s.needles,!0),p=n(f.ground,"모토스 · 겨울 억새와 솔갈비",s.straw,!1);p.receiveShadow=!0,i.push({wood:l,leaf:c,ground:p,core:u,full:f.leaf.f.length,fine:!0})}return({p:a,quality:f=1}={})=>{let u=r?.position??a;if(!u)return;let l=(t?.77:1)*(.7+.3*f);for(let c of i){let{center:p,radius:x}=c.wood.geometry.boundingSphere,m=Math.hypot(u.x-p.x,u.z-p.z)-x;c.wood.visible=c.leaf.visible=m<l*355+(c.wood.visible?18:0),c.ground.visible=m<l*69+(c.ground.visible?9:0);let d=m<l*52+(c.fine?8:0);d!==c.fine&&(c.fine=d,c.leaf.geometry.setDrawRange(0,d?c.full:c.core))}}}var It=1978,{sin:it,cos:ct,abs:Ge,min:kt,max:Pt}=Math;function Ao(){let t=new Uint8ClampedArray(1048576),o=U(It);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128,t[s+2]=78;for(let s=0;s<1480;s++){let i=o()*512,n=o()*512,a=k*o(),f=ct(a),u=it(a),l=4+12*o()**1.7,c=l*(.48+.51*o()),p=1.48*l,x=53+84*o()+104*o()**9,m=.32*(o()-.5);for(let d=Math.floor(n-p);d<=n+p;d++)for(let h=Math.floor(i-p);h<=i+p;h++){let v=((h-i)*f+(d-n)*u)/l,g=((d-n)*f-(h-i)*u)/c,y=(v*v+g*g)*(1+m*g+.09*v*g+.07*v*v*g);if(y>1.65||Ge(v)>1.4||Ge(g)>1.4)continue;let b=4*((d&511)*512+(h&511));if(y>1){let C=.48*(1-_(1,1.65,y));t[b+2]*=1-C,t[b+3]+=(255-t[b+3])*C;continue}let S=57+62*y,M=Math.sqrt(1-y);t[b]=128+S*(v*f-g*u),t[b+1]=128+S*(g*f+v*u),t[b+2]=x*(.34+.64*M)+9*o(),t[b+3]=255}}let r=new xt(new Uint8Array(t.buffer),512,512);return r.wrapS=r.wrapT=vt,r.generateMipmaps=!0,r.magFilter=dt,r.minFilter=gt,r.needsUpdate=!0,r}var Go=`
  vec2 p = vStoneP.xz;
  float silt = grit(p*.31) + .56*grit(p*1.48);
  float salt = grit(p*6.7) + .62*grit(p*19.3);
  float dust = grit(p*116.);
  float bank = vBank.x+.83*silt+.23*salt;
  float forest = smoothstep(11.,25.,bank+5.*silt);
  float tread = forest*(1.-smoothstep(.76,2.86,abs(vBank.y+.47*silt)+.54*salt));
  float ripple = sin(bank*3.32+2.8*silt+.19*p.y)*(1.-smoothstep(.14,1.,fwidth(bank)));
  float wet = 1.-smoothstep(.07,.63,vStoneP.y-lakeLevel+.21*silt+.07*salt+.06*ripple);
  float sand = smoothstep(.04,1.47,lakeLevel-vStoneP.y+.29*silt+.12*ripple);
  float coarse = smoothstep(-.49,.51,silt+.26*ripple+.25*salt)*(1.-.79*forest)*(1.-.72*sand);
  mat2 turn = mat2(.8,.6,-.6,.8);
  mat2 tilt = mat2(-.28,.96,-.96,-.28);
  vec4 fines = texture2D(rolled,p*5.93);
  vec4 chips = texture2D(rolled,turn*p*1.66);
  vec4 cobble = texture2D(rolled,tilt*p*.446);
  vec3 gritBed = vec3(fines.rg-.5,fines.b);
  gritBed = mix(gritBed,vec3((chips.rg-.5)*turn,chips.b),chips.a*(.86-.44*forest-.49*sand));
  gritBed = mix(gritBed,vec3((cobble.rg-.5)*tilt,cobble.b),cobble.a*coarse);
  float grain = gritBed.z;
  vec3 basalt = mix(vec3(.079,.085,.094),vec3(.173,.148,.122),smoothstep(.26,.68,grain+.21*silt));
  basalt *= 1.+.32*silt+.16*ripple+.31*salt;
  basalt *= mix(vec3(1.),vec3(.40,.45,.49),wet);
  basalt = mix(basalt,vec3(.179,.161,.118)*(.88+.36*silt+.24*ripple),sand);
  vec3 loam = mix(vec3(.053,.040,.026),vec3(.156,.105,.067),smoothstep(-.55,.61,silt+.48*salt));
  loam = mix(loam,vec3(.205,.157,.106)*(.85+.41*silt+.21*salt),tread);
  diffuseColor.rgb = mix(basalt,loam,forest);
  diffuseColor.rgb *= mix(.17+2.46*grain,.61+1.06*grain,max(forest,sand))*(1.+.41*dust);
  vec2 slopes = gritBed.xy*(1.71-.78*forest-.62*sand) + vec2(salt,dust)*.095;
  float polish = mix(.81,.31,wet)+.13*sand+.17*(.46-grain);
`;function Ro(){let e=new Te;return e.rolled=Ao(),e.customProgramCacheKey=()=>"fuji-sediment-1",e.onBeforeCompile=t=>{t.uniforms.rolled={value:e.rolled},t.uniforms.lakeLevel={value:-.9};let o=`varying vec3 vStoneP; varying vec2 vBank;
`;t.vertexShader=o+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vStoneP = position; vBank = uv;`),t.fragmentShader=o+`uniform sampler2D rolled; uniform float lakeLevel;
      float hashSand(vec2 p){
        vec3 h = fract(p.xyx*vec3(.1871,.2193,.1637));
        h += dot(h,h.yzx+17.73);
        return fract((h.x+h.y)*h.z);
      }
      float grit(vec2 p){
        vec2 k = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        float n = mix(mix(hashSand(k),hashSand(k+vec2(1,0)),f.x),
                      mix(hashSand(k+vec2(0,1)),hashSand(k+1.),f.x),f.y);
        return (n-.5)*(1.-smoothstep(.35,1.12,length(fwidth(p))));
      }
    `+t.fragmentShader.replace("#include <color_fragment>",Go).replace("#include <roughnessmap_fragment>","float roughnessFactor = polish;").replace("#include <normal_fragment_maps>",`
        normal = normalize(normal+mat3(viewMatrix)*vec3(slopes.x,0.,slopes.y));`)},e}function Lo(e,t){let o=V(e),r=N(e)-1.45,s=kt(o,Y(e)+1.45),i=Pt(0,-310-e,e-250),n=_(3,46,i),a=[],f=G(t?.91:.62,6,n);function u(m,d){let h=f*1.36;for(let v=m+h;v<d-.45*h;v+=h)a.push(v),h=kt(h*(t?1.58:1.41),t?27:19)}u(-r,248),a.reverse();for(let m=0;m<a.length;m++)a[m]=-a[m];a.unshift(-350,-248);let l=a.length,c=Math.ceil((s-r)/f);for(let m=0;m<c;m++)a.push(G(r,s,m/c));s<o-.28&&(a.push(s),u(s,o)),a.push(o);let p=a.length-1;for(let m of t?[1,2.6,5,9,16,25,35]:[.63,1.4,2.4,3.7,5.4,7.6,10.5,15,22,35])a.push(o+m);let x=a.map(m=>G(L(m,e),-.9-6,Pt(_(510,610,Ge(e)),_(248,350,-m))));return{z:e,xs:a,ys:x,edge:l,split:p}}function Do(e,t,o,r,s,i){let n=0,a=0,f=[];for(let[u,l,c]of[[e.edge,t.edge,i],[e.split,t.split,s],[e.xs.length-1,t.xs.length-1,s]])for(;n<u||a<l;)a===l||n<u&&Ge(e.xs[n+1]-t.xs[a])<Ge(e.xs[n]-t.xs[a+1])?(c.push(o+n,r+a,o+n+1),f.push([e,n++,t,a])):(c.push(o+n,r+a,r+a+1),f.push([t,a++,e,n]));return f}function ko(e,t,o){for(let[r,s,i,n]of e){let a=(o-r.z)/(i.z-r.z),f=G(r.xs[s],i.xs[n],a),u=G(r.xs[s+1],i.xs[n],a);if(t<f||t>u)continue;let l=(r.ys[s+1]-r.ys[s])/(r.xs[s+1]-r.xs[s]),c=(i.ys[n]-r.ys[s]-l*(i.xs[n]-r.xs[s]))/(i.z-r.z);return{y:G(r.ys[s],i.ys[n],a)+l*(t-f),dx:l,dz:c}}}function Po(e,t,o,r,s,i){let n=[],a=[],f=[],u=[],l=[],c=[],p,x;for(let d=0;d<=i;d++){let h=G(r,s,d/i),v=Lo(h,o),g=n.length/3,y=V(h),b=ne(h);v.xs.forEach((S,M)=>{n.push(S,v.ys[M],h),a.push(y-S,S-b);let C=L(S-.25,h)-L(S+.25,h),T=L(S,h-.25)-L(S,h+.25),F=1/Math.hypot(C,.5,T);f.push(C*F,.5*F,T*F)}),p&&c.push(Do(p,v,x,g,u,l)),p=v,x=g}function m(d,h){let v=new ue,g=new Map;for(let S of d)g.has(S)||g.set(S,g.size);function y(S,M,C){let T=new Float32Array(g.size*C);for(let[F,B]of g)for(let A=0;A<C;A++)T[B*C+A]=M[F*C+A];v.setAttribute(S,new fe(T,C))}y("position",n,3),y("normal",f,3),y("uv",a,2),v.setIndex(d.map(S=>g.get(S)));let b=new xe(v,t);b.name="Strand "+h+r,b.receiveShadow=!0,e.add(b)}return m(u,""),m(l,"bank "),(d,h)=>ko(c[Math.floor((h-r)*i/(s-r))],d,h)}var Et=[4736843,6314325,4672078,5722701,7303279,9011832,3684411];function Eo(){let e=de(new Te({vertexColors:!0}),"fuji-cobbles-1",{declarations:"uniform float lakeLevel;",uniforms:{lakeLevel:{value:-.9}},surface:`
      vec2 st = vStoneP.xz+vStoneP.y*vec2(.72,-.86);
      float fleck = grit(54.*st)+.71*grit(127.*st);
      float vein = grit(7.*st+fleck*.31);
      float damp = 1.-smoothstep(.04,.51,vStoneP.y-lakeLevel+.1*vein);
      diffuseColor.rgb *= (1.+.55*fleck+.49*vein)*mix(1.,.45,damp);
      diffuseColor.rgb += vec3(.085,.079,.068)*smoothstep(.47,.76,fleck+.45*vein);`}),t=e.onBeforeCompile;return e.onBeforeCompile=o=>{t(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = .74-.43*damp+.13*fleck;")},e}function Io(e,t,o,r,s,i){let n=i>.16,a=n?9:5,f=k*t(),u=ct(f),l=it(f),c=i*(.39+.52*t()),p=i*(.54+.41*t()),x=Z(Et[Math.floor(t()*Et.length)],12893096,t()**9),m=n?3:2,d=.36*t()-.18,h=.4*t()-.2;function v(b,S,M,C){let T=b*i*u-M*p*l,F=b*i*l+M*p*u;return e.v(r+T,o.y+o.dx*T+o.dz*F+c*(S+d*b),s+F,x.clone().multiplyScalar(C))}let g=v(h,.94,h*.5,1.09),y=g+1;for(let b=0;b<a;b++){let S=k*(b+.26*t())/a,M=.83+.2*t(),C=ct(S)*M,T=it(S)*M;v(C,-.37,T,.14),n&&v(C*1.02,.23+.16*t(),T*1.02,.61);let F=.55+.31*t();v(C*F+h*.6,.58+.28*t(),T*F,.86+.18*t());let B=y+b*m,A=y+(b+1)%a*m;for(let R=0;R<m-1;R++)e.f.push(B+R,B+R+1,A+R,A+R,B+R+1,A+R+1);e.f.push(B+m-1,g,A+m-1)}}function zo(e,t,o,r,s,i){let n=U(It+s),a=new I,f=s===-40?2.35:1;function u(l,c,p){if(c<s||c>=i||p>.075&&l>N(c)-3*p-.4&&l<Y(c)+3*p+.4)return;let x=r(l,c);x&&Io(a,n,x,l,c,p)}for(let l=0;l<(o?32:73)*f;l++){let c=G(s,i,n()),x=n()<.8?V(c)+G(-12,7,n()):ne(c)+G(-10,10,n()),m=2+Math.floor(n()*5);for(let d=0;d<m;d++){let h=.018+.056*n()**2;u(x+n()-.5,c+2*n()-1,h)}}for(let l=0;l<(o?6:13);l++){let c=G(s,i,n()),p=n()<.75?V(c)+.45+n()**2*6:N(c)-3-6*n(),x=.16+.78*n()**2;u(p,c,x);for(let m=0;m<3;m++)u(p+x*(2*n()-1),c+x*(4*n()-2),x*(.15+.32*n()))}a.f.length&&a.mesh(e,"Littoral basalt "+s,t,!0)}function zt({root:e,low:t}){let o=Ro(),r=Eo(),s=[-610,-350,-270,-190,-110,-40,40,120,200,290,610];for(let i=1;i<s.length;i++){let n=s[i-1],a=s[i],f=i===1||i===s.length-1,u=f?t?7:5:t?1.06:.75,l=Po(e,o,t,n,a,Math.ceil((a-n)/u));f||zo(e,r,t,l,n,a)}}var{sin:ae,cos:K,abs:pt,hypot:Nt}=Math;function No({root:e,low:t,light:o}){let r=new I,s=new I;for(let[n,a,f,u]of[[-20,-22,1.35,11954736],[-20,3,.27,5400154]]){let l=(p,x,m)=>{let d=n+p*K(f)-m*ae(f),h=a+p*ae(f)+m*K(f);return[d,L(d,h)+x,h]},c=(p,x)=>l(p*1.6,1.85-1.98*pt(p)-.18*(1-x*x)*(1-p*p),x*1.68);for(let p of[-1,1]){r.patch(10,t?8:14,(x,m)=>{let d=p*x,h=m*2-1,v=c(d,h);v[1]+=.038*K(3*h*Math.PI)*(1-x)*x*4,r.v(...v,Z(u,14728835,.22+.09*K(3*h*Math.PI),.75+.22*m))}),s.pole(c(0,p),l(.11,-.08,p*2.27),.01,.009,15194301,4),s.pole(c(0,p),l(0,-.2,p*1.67),.03,.029,3483929,6),r.patch(6,6,(x,m)=>{r.v(...l((x-.5)*m*3.17,1.85-2.08*m,p*1.655),pt(x-.5)<.34?3286834:u)});for(let x=-1;x<=1;x++){let m=c(p,x),d=l(p*1.93,-.15,x*1.91);s.pole(m,d,.012,.006,11572325,4),s.pole(c(0,x),m,.021,.022,7358777,4)}}s.pole(c(0,-1),c(0,1),.03,.03,4536362)}s.mesh(e,"캠프 · 폴과 당김줄",void 0,!0);let i=new Te({vertexColors:!0,side:oe,roughness:.93,emissive:16742443});return r.mesh(e,"호숫가 · 천막의 솔기",i,!0),()=>{i.emissiveIntensity=.018+.12*_(.07,-.08,o.sun.y)}}function Uo({root:e}){let t=[];for(let o=0;o<2;o++){let r=new ht,s=new I,i=new I,n=(f,u,l,c,p,x,m)=>s.patch(12,8,(d,h)=>{let v=k*d,g=Math.PI*(h-.5);s.v(f+c*K(v)*K(g),u+p*ae(g),l+x*ae(v)*K(g),m)});n(0,.06,0,.135,.115,.266,2896953),n(0,.178,.152,.077,.097,.083,1185563),s.pole([0,.183,.202],[0,.159,.296],.043,.009,14998195,6),s.pole([0,.04,-.205],[0,.158,-.29],.057,.002,2435116),s.mesh(r,"물닭").userData.noHorizon=!0;for(let f=0;f<4;f++)i.patch(32,1,(u,l)=>{let c=(u-.5)*4.85,p=.15+f*.09+l*(.012+.009*K(8*c));i.v(p*ae(c),.018+f*.001,-f*.34+p*(K(c)-.88)-.68*pt(c/2)**3,12903906)});let a=i.mesh(r,"수면의 잔금",new me({transparent:!0,vertexColors:!0,opacity:.36,side:oe,depthWrite:!1}));a.userData.noHorizon=!0,e.add(r),t.push(r)}return o=>t.forEach((r,s)=>{let i=.036*o-s*.18;r.position.set(18+s*2.28+4.4*ae(i),-.9+.013*ae(o*2.1+s),6+7*ae(i-.9)),r.rotation.set(.058*ae(o*2+s),Math.atan2(4.4*K(i),7*K(i-.9)),.055*K(2.3*o+s))})}function Oo(){let e,t="호수길 산책";function o(r,s){r.clear(),e?.remove(),e=document.createElement("dialog"),e.id="motosuTrail",e.setAttribute("aria-label","모토스호 · 물가와 전망길"),e.style.cssText="background:#122332;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">모토스호 · 물가와 전망길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">북쪽 솔숲 전망등과 남쪽 자갈 해안을 잇는 길이에요.<br>선택하면 걸어가요. 직접 조작하면 멈춰요.</p>';for(let i of[3,2,8,9,11,7,1,6,0,4,10,5,-1]){let n=document.createElement("button"),a=ge[i];if(n.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",a){n.dataset.stop=i,n.textContent=a.title;let f=document.createElement("span");f.style.cssText="flex:none;color:#acdcea;font-variant-numeric:tabular-nums";let u=$e(s,a).reduce((l,c,p,x)=>l+Nt(c.x-(x[p-1]||s).x,c.z-(x[p-1]||s).z),0);f.textContent=u<.15?"현재 위치":`${Math.round(u)} m`,n.append(f)}else n.textContent="닫기";n.onclick=()=>{e.close(),a&&r.walk(a)},e.append(n)}document.body.append(e),e.showModal()}return{label:t,route:$e,open:o,outlook:r=>ge.find((s,i)=>i!==3&&Nt(r.x-s.x,r.z-s.z)<1.3),dispose(){e?.remove()}}}function Ut(e){let t=[_t,At,zt,Dt,Gt,Rt].map(l=>l(e)).filter(l=>typeof l=="function"),o=No(e),r=Uo(e),s=Oo();o(),r(0);let i,n=e.scene.children.find(l=>l.isDirectionalLight&&l.castShadow),a=n?.target.position.clone(),f=new re;function u(l,c,p){n&&(f.set(l,c,p).sub(n.target.position),f.lengthSq()!==0&&(n.target.position.add(f),n.position.add(f),e.renderer.shadowMap.needsUpdate=!0))}return{height:L,nav:Mt,trail:s,offset:4.2,replayFrame:{pitch:0,fov:22.8},photo:ge[2],tick(l){let{x:c,y:p,z:x}=e.camera.position;u(Math.round(c/10)*10,Math.round(p/10)*10,Math.round(x/10)*10),i===void 0&&(i=e.camera.far,e.camera.far=34e3,e.camera.updateProjectionMatrix()),o(),r(l.t);for(let m of t)m(l)},dispose(){i!==void 0&&(e.camera.far=i,e.camera.updateProjectionMatrix()),a&&u(a.x,a.y,a.z),s.dispose()}}}worldResult=Ut(worldContext);worldResult.schedule={dawn:1798752647696,rise:1798754087696,contact:1798755921333,full:1798756210604,end:1798757007888};
return worldResult}
