/*motosu*/export function build(worldContext){let worldResult;
var co=Object.defineProperty;var po=(e,t,o)=>t in e?co(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Ee=(e,t,o)=>po(e,typeof t!="symbol"?t+"":t,o);var Te=q("BufferAttribute"),we=q("BufferGeometry");var je=q("Color");var Ve=q("DataTexture");var fe=q("DoubleSide");var Rt=q("Float32BufferAttribute");var Lt=q("Group");var He=q("LinearFilter");var We=q("LinearMipmapLinearFilter");var Be=q("Mesh");var Fe=q("MeshLambertMaterial");var Ie=q("MeshStandardMaterial");var kt=q("RepeatWrapping");var Ke=q("ShaderMaterial");var Dt=q("Vector2"),ue=q("Vector3");function q(e){return worldContext.T[e]}var ye=Math.PI/180,N=2*Math.PI,D=(e,t,o)=>e+o*(t-e),Ue=e=>Math.max(0,Math.min(e,1)),be=e=>Math.exp(-e*e);function _(e,t,o){let n=Ue((o-e)/(t-e));return n*n*(3-2*n)}function ne(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:D(t[o-1],t[o+1],Ue((e-t[o-2])/(t[o]-t[o-2])))}function z(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function Xe(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),n=Math.imul(o^o>>>14,2146121005);return(Math.imul(n^n>>>15,2221713035)>>>0)/2147483648-1}function R(e,t){let o=Math.floor(e),n=Math.floor(t),i=_(o,o+1,e),a=_(n,n+1,t);return D(D(Xe(o,n),Xe(o+1,n),i),D(Xe(o,n+1),Xe(o+1,n+1),i),a)}var K=(e,t=e,o=0,n=1)=>new je(e).lerp(new je(t),Ue(o)).multiplyScalar(n),O=class{constructor(){Ee(this,"p",[]);Ee(this,"c",[]);Ee(this,"f",[]);Ee(this,"data",[])}v(t,o,n,i,a){let s=this.p.length/3;return this.p.push(t,o,n),typeof i=="number"&&(i=new je(i)),this.c.push(i.r,i.g,i.b),a!==void 0&&this.data.push(a),s}patch(t,o,n,i=!1){let a=t+1;for(let s=0;s<=o;s++)for(let r=0;r<=t;r++){if(n(r/t,s/o,r,s),!r||!s)continue;let u=this.p.length/3-1,m=u-(i?1:a),f=u-(i?a:1);this.f.push(u,m,f,m,u-a-1,f)}}pole(t,o,n,i,a,s=5,r=!1){let u=new ue(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),m=Math.abs(u.z)<.91?new ue(0,0,1):new ue(1,0,0);m.cross(u).normalize();let f=new ue().crossVectors(u,m),c=this.p.length/3;for(let l=0;l<s;l++){let v=N*l/s,p=Math.cos(v),d=Math.sin(v),x=m.x*p+f.x*d,h=m.y*p+f.y*d,g=m.z*p+f.z*d,y=this.v(t[0]+x*n,t[1]+h*n,t[2]+g*n,a);this.v(o[0]+x*i,o[1]+h*i,o[2]+g*i,a);let b=c+2*((l+1)%s);this.f.push(y,b,y+1),i>0&&this.f.push(b,b+1,y+1),r&&l>0&&l+1<s&&this.f.push(c,b,y,c+1,y+1,b+1)}}mesh(t,o,n,i=!1){let a=new we,s=(m,f,c)=>a.setAttribute(m,new Rt(f,c));s("position",this.p,3),s("color",this.c,3),this.data.length&&s("field",this.data,1),a.setIndex(this.f),a.computeVertexNormals();let r=a.attributes.normal;for(let m=0;m<r.count;m++)r.getX(m)===0&&r.getY(m)===0&&r.getZ(m)===0&&r.setXYZ(m,0,1,0);let u=new Be(a,n??new Fe({vertexColors:!0,side:fe}));return u.name=o,u.receiveShadow=u.castShadow=i,t.add(u),u}},lo=`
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
`;function _e(e,t,{field:o=!1,surface:n="",motion:i="",uniforms:a={},declarations:s=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=r=>{Object.assign(r.uniforms,a);let u=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${s}
`;r.vertexShader=u+(o?`attribute float field;
`:"")+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${i}`),r.fragmentShader=u+lo+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},e}var{max:xe,min:Ge,sin:oe,cos:Qe,abs:ft}=Math,Me=e=>(e=Ge(1,xe(0,e)),e*e*(3-2*e)),Ze=e=>Me((-e-60)/260),I=e=>8-.32*e+3*oe(.049*e)+1.1*oe(.14*e);function Y(e){let t=Ze(e);return I(e)-8-174*t+1.4*oe(e*.063)+t*(6*oe(e*.086)+3*Qe(e*.149))}var fo=e=>Me(1-ft(e)/38),ee=e=>Y(e)-8.5-5.6*fo(e)+3.6*Ze(e)-1.3*Qe(.092*e),me=e=>Ge(I(e)-.55,Y(e)+8.2-3.4*Ze(e)+.95*oe(.084*e)),V=-184,H=-69,uo=e=>Me((e-V)/57)*Me((H-e)/22);function J(e){let t=Y(e);return t+uo(e)*(I(e)-4.2-.53*oe((e+116)*.21)-t)}var Et=e=>4.15+.58*Qe(e*.23),he=e=>J(e)-Et(e),se=e=>e<=V||e>=H?me(e):xe(me(e),Ge(I(e)-.55,J(e)+Et(e))),ae=e=>e<=V||e>=H?0:xe(0,he(e)-me(e)),Ae=(e,t)=>e>me(t)+1e-7;function L(e,t){let o=I(t)-e;if(o<=0)return-.9+o*(.125+.014*oe(t*.35)*oe(o*.71));let n=Me((o-14)/54),i=Y(t),a=Ze(t),s=e-i,r=-.9+.1125*o+.093*xe(0,o-14)*n,u=a*Me(1-ft(s)/11),m=.043*oe(e*.7+.21*t)*Qe(t*.36)+.028*oe(.49*t-.23*e)+n*(.43*oe(t*.18+e*.072)+.19*oe(.55*e+.19*t));return r+(m*(1-u)+.12*s*u)*Me(o/4)}function It(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&t>=-310&&t<=250&&e>=ee(t)-1e-7&&(!Ae(e,t)||e>=he(t)-1e-7&&e<=se(t)+1e-7)}var Pt=e=>xe(-310,Ge(250,e));function xo(e,t,o){let n=xe(1,Math.ceil(Math.hypot(t,o)/.13));t/=n,o/=n;for(let i=0;i<n;i++){let a=e.x+t,s=Pt(e.z+o),r=ae(s)>0,u=r&&Ae(e.x,e.z),m=u?he:ee,f=r&&!u?me:se;if(a<m(s)||a>f(s)){let c=a<m(s)?m:f,l=(c(e.z+.05)-c(e.z-.05))*10;s=Pt(e.z+(o+l*(a-c(e.z)))/(1+l*l)),a=c(s),ae(s)>0&&ae(e.z)>0&&(a=Ae(e.x,e.z)?xe(a,he(s)):Ge(a,me(s)))}e.x=a,e.z=s}}function Ut(e,t,o,n){let i=Math.ceil(Math.hypot(o,n)/.12);for(let a=1;a<=i;a++)if(!It(e+o*a/i,t+n*a/i))return(a-1)/i;return 1}var zt={valid:It,move:xo,sight:Ut},Se=[[-307,"북쪽 소나무 전망등",131.3,-1.4,28],[-196,"숲 위의 설선",131.5,5.3,14],[7.9,"잔물결 속 거꾸로 후지",131.4,-1.6,26,2.8],[0,"북서안 첫해",128,0,24,0],[75,"남쪽 자갈톱",132,-1,26],[247,"호반 끝 곶",127.9,.1,25],[-257,"높은 물안개길",124,-2.4,33],[-96,"솔숲 오르막",132,.1,26],[24,"얕은 물가",111,-19,43,I(24)-1.3],[-10,"솔밭 야영지",261,2,54,-6],[165,"건너편 산자락",145,.2,16],[-46,"아침 호숫길",125,-1,32],[V,"솔숲 위 갈림길",131.5,-1,34],[-139,"솔향 내리막",131,-4,39,J(-139)],[-116,"자갈만 · 역후지",131.5,-1,28,J(-116)],[-95,"물결 닿는 돌밭",111,-16,42,I(-95)-1.55],[H,"호반 합류길",132,-1,34]].map(([e,t,o,n,i,a=Y(e)])=>({x:a,z:e,title:t,az:o,pitch:n,fov:i,first:!0}));function ut(e,t){let o=e.z,n=t.z,i=[],a=ae(o)>0?Ae(e.x,o):ae(n)>0&&Ae(t.x,n)&&o>V&&o<H,s=ae(n)>0?Ae(t.x,n):a&&n>V&&n<H;if(!t.via&&Math.hypot(t.x-e.x,n-o)<6&&Ut(e.x,o,t.x-e.x,n-o)===1)return[t];function r(u,m,f){let c=xe(1,Math.ceil(ft(m-u)/(f===J?1.1:3)));for(let l=0;l<=c;l++){let v=u+(m-u)*l/c,p=f(v),d=i.at(-1)||e;Math.hypot(d.x-p,d.z-v)>.04&&i.push({x:p,z:v})}}if(a!==s){let u=o+n<V+H?V:H;r(o,u,a?J:Y),r(u,n,s?J:Y)}else if(t.via==="spur"&&!a&&Ge(o,n)<=V+.1&&xe(o,n)>=H-.1){let[u,m]=o<n?[V,H]:[H,V];r(o,u,Y),r(u,m,J),r(m,n,Y)}else r(o,n,a?J:Y);return i.length&&Math.hypot(i.at(-1).x-t.x,i.at(-1).z-n)<.07&&i.pop(),[...i,t]}var{sin:Re,cos:$e,abs:xt,PI:mt}=Math,et=131.26*ye,Ye=18730,ht=Re(et),dt=-$e(et),Nt=132.362289433*ye,Je=18575.876,Ot=Je*Re(Nt-et),qt=Ye-Je*$e(Nt-et),Le=Math.hypot(Ot,qt),gt=Math.atan2(Ot,qt),mo=[0,3531,122,3543,207,3570,277,3619,345,3698,Le,3720,455,3687,650,3575,900,3418,1300,3172,1830,2890,2190,2704,2800,2462,3400,2260,4050,2053,5150,1783,6350,1570,8100,1355,10300,1180,12250,1045,14200,852],ho=[0,0,.05,262,.1,Le,.15,528,.35,1420,.6,3210,.8,6e3,1,14200],go=[-mt,3691,-2.67,3729,-2.34,3708,-1.99,3737,-1.51,3711,-1.25,3734,-1.04,3709,-.79,3723,-.52,3695,-.29,3707,.03,3678,.26,3712,.53,3699,.81,3725,.95,3716,gt,3776,1.29,3740,1.53,3712,1.88,3739,2.42,3696,2.86,3717,mt,3691],vo=[[-2.14,.055,53,.08],[-1.71,.043,44,-.04],[-1.45,.033,36,.05],[-1.19,.052,58,-.09],[-.91,.037,48,.06],[-.74,.026,35,-.08],[-.56,.067,64,.07],[-.36,.031,47,.04],[-.206,.052,68,-.09],[.045,.078,83,.071],[.25,.039,52,-.04],[.41,.042,57,.067],[.69,.067,121,-.08],[.87,.04,66,.061],[1.12,.053,57,-.05],[1.34,.039,39,.055],[1.63,.059,59,-.08],[2.27,.043,56,.06]];function yo(){let e=z(3776);return vo.map(([t,o,n,i])=>({az:t,width:o,depth:n,drift:i,forks:Array.from({length:4},(a,s)=>({join:1.3+.91*s+e()*.72,reach:(.075+.1*e())*(s%2?1:-1),span:.75+e()*.91}))}))}function bo(e){let t=yo(),o=e?288:480,n=e?80:120,i=[0,0,.25,gt,.375,1.87,.5,mt],a=1+o*n,s=new Float32Array(a*3),r=new Float32Array(a*4),u=new Uint16Array(3*o*(n*2-1)),m=0;for(let c=0;c<o;c++){let l=c/o-.5,v=Math.sign(l)*ne(xt(l),i),p=Re(v),d=$e(v),x=R(12*p,12*d),h=be((v-gt)/.13),g=(1-h)*(19*Re(3*v+.3)+11*x+6*R(21*p,21*d)),y=ne(v,go)+(1-h)*(11*x+6*R(32*p,32*d)),b=t.filter(M=>xt(M.az-v)<.57);for(let M=c?1:0;M<=n;M++){let w=M?1+(M-1)*o+c:0,S=ne(M/n,ho),C=S*.001,B=C*p,T=C*d,F=_(170,Le,S)*_(790,Le,S),A=_(425,1020,S)*_(8900,4150,S),G=_(630,5300,S)*_(14200,1e4,S),P=_(.57,5.1,C),E=v+.027*R(B*1.26,T*1.26)+.011*R(B*3.9,T*3.9),k=0;if(A>0)for(let Pe of b){let pt=E-Pe.az-P*Pe.drift;if(xt(pt)>.33)continue;let At=Pe.width*(.71+.35*_(.8,3.2,C)),Gt=be(pt/At);for(let lt of Pe.forks){let Ce=(lt.join-C)/lt.span;Ce>0&&Ce<1&&(Gt+=.64*be((pt-lt.reach*Ce)/(At*(.56-.31*Ce)))*_(0,.18,Ce)*_(1,.67,Ce))}k+=Pe.depth*Gt}k*=A*(1+.23*R(3*B,3*T));let U=Re(E),te=$e(E),pe=R(25*U+.8*C,25*te-.39*C),le=.72*pe+.51*R(62*U+pe,62*te+1.31*C)+.24*R(8*B,8*T),De=be((E-.66)/.139),Z=S+g*_(0,Le,S)*_(1600,Le,S),$=Ye-Z*d,qe=Z*p,so=-123*p+53*Re(4*v+.22*C)+74*R(.62*B,.62*T),ao=51*be((v+1.21)/.56)*be((C-2.84)/1.37),io=11*R(12*B,12*T)+15*R(3.3*B,3.3*T),it=ne(S,mo)+F*(y-3720)+G*so+A*(43*le+io-ao)-k+26*G*R(1.9*B,1.9*T);s[3*w]=$*ht-qe*dt,s[3*w+1]=it-900.9-23.47*($*$+qe*qe)/(Je*Je),s[3*w+2]=$*dt+qe*ht;let _t=Ue(k/85);if(r[4*w]=(it-2750)/665-.24*p-.52*De+1.13*_t-.72*le-.51*F*Math.max(0,x)+.19*R(5*B,5*T),r[4*w+1]=le,r[4*w+2]=_t,r[4*w+3]=it,!M)continue;let ct=c===o-1?w+1-o:w+1;u[m++]=M===1?0:w-o,u[m++]=w,u[m++]=ct,M>1&&(u[m++]=w-o,u[m++]=ct,u[m++]=ct-o)}}let f=new we;return f.setAttribute("position",new Te(s,3)),f.setAttribute("strata",new Te(r,4)),f.setIndex(new Te(u,1)),f.computeVertexNormals(),f}var Mo=`
  attribute vec4 strata;
  varying vec4 field;
  varying vec3 point, slope;
  void main(){
    field = strata;
    slope = normal;
    point = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,So=`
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
`;function jt({root:e,low:t,light:o}){let n=new Ke({vertexShader:Mo,fragmentShader:So,fog:!1,uniforms:{vent:{value:new Dt(ht*Ye,dt*Ye)},sunlight:{value:o.sun},solarRGB:o.solarRGB}}),i=new Be(bo(t),n);return i.name="Fuji",e.add(i),i}var{abs:vt,min:yt,max:bt,sin:Vt,cos:Co,tan:To,floor:tt}=Math,wo=[18,473,27,633,34,755,46,1210,62,1650,73,2020,83,2210,92,2650,99,3020,110,3380,118,3470,124,3370,131,3310,141,3160,152,2870,161,2420,170,1910,181,1520,190,1010,198,473],Bo=[18,22,26,21,33,17,38,18.4,52,12.6,59,13.4,68,8.3,74,9.1,80,6.5,86,5.9,92,3.4,97,2.15,102,1.37,108,1.68,111,1.46,116,2.04,120,1.54,127,1.24,131,1.32,134,1.09,138,1.57,141,1.84,145,3.57,150,5.1,156,8.7,163,10.5,169,13.9,176,12.1,184,15.7,192,11.6,201,14.1,218,22.5,226,19.3,237,21.2,248,28,253,26.7,265,31.5,279,27.4,292,24,302,25.6,311,30.4,324,32.6,336,26,352,29.1,367,23.3,378,22];function Fo(e,t){e===378&&(e=18);let o=Vt(e*ye),n=-Co(e*ye),i=e>198,a=i?yt(450/vt(n),168/bt(.001,-o)):ne(e,wo),s=R(9*o,9*n)+.36*R(31*o,31*n)+.14*R(86*o,86*n),r=a*(1+(i?0:.042*s*_(0,16,yt(e-18,198-e)))),u=1840+302*s+270*R(5*o,5*n),m=ne(e,Bo),f=0;if(t==="lava")r-=310+157*s+85*Vt(.52*e),u=565+104*s,m=ne(e,[91,0,98,.93,103,.48,112,.76,118,.54,122,.66,129,.39,134,.56,138,.48,145,.89,151,1.22,156,0]);else if(t){let l=t==="north",v=l?_(35,64,e)*_(108,92,e):_(136,154,e)*_(192,169,e);r*=1-v*(.465+.109*R(o*7+3,n*7)+.034*s),u=690+127*s,m=l?ne(e,[35,0,45,9.2,58,7.85,63,8.6,71,5.8,78,5.16,87,2.9,93,1.66,101,.84,108,0]):ne(e,[136,0,141,.77,146,1.39,151,2.75,158,4.16,165,7.56,171,8.75,179,7.2,185,8.5,192,0])}else f=_(100,80,e)+_(144,164,e);let c=.6+.095*R(o*12+5,n*12)+.038*s;return l=>{let v=r+u*l,p=v*o,d=v*n,x=R(23*o+l*2,23*n-l*2)+.41*R(54*o-3*l,54*n+l),h=R(113*o+x*2,113*n+l*5)+.48*R(p*.024,d*.024),g=_(-.018,c,l+.048*x)*_(1.05,c,l+.022*h),y=_(0,.19,l)*(.13+.075*f)*_(1,.46,l),b=yt(1.23,1+.091*x+.047*h+.046*s),M=To(ye*m)*v*b*(g+(1-g)*y),w=t?_(0,.44,m):1,S=-.9+M-7+_(0,.12,l)*(t==="lava"?8:10)*w;if(!t&&(e<53||e>170)){let B=bt((-p-168)/76,(vt(d)-450)/57),T=_(0,1,bt((-p-217)/440,(vt(d)-490)/410));S=D(L(p,d)-6*_(1,0,B),S,T)}let C=R(p*.006,d*.006)+.37*R(p*.032,d*.032);return{x:p,y:S,z:d,stand:C,shade:.85+.16*x+.095*h+.09*C}}}var _o=`
  attribute float field;
  varying vec3 place, slope, grove;
  varying float span;
  void main(){
    place = (modelMatrix*vec4(position,1.)).xyz;
    slope = mat3(modelMatrix)*normal;
    grove = color;
    span = field;
    gl_Position = projectionMatrix*viewMatrix*vec4(place,1.);
  }`,Ao=`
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
  }`;function Go(e,t,o,n,i,a,s){let r=e.p,u=e.c;for(let m=0;m<i;m++){let f=tt(a()*o),l=6*((m%4?tt((s?a()**1.8:a())*n*.86):tt(n*(.54+.27*a())))*o+f)+(a()<.5?0:3),v=3*e.f[l],p=3*e.f[l+1],d=3*e.f[l+2],x=a(),h=a()*(1-x),g=(k,U)=>k[v+U]*(1-x-h)+k[p+U]*x+k[d+U]*h,y=g(r,0),b=g(r,1),M=g(r,2);if(b<-.9+1.2)continue;let w=Math.hypot(y,M),S=y/w,C=M/w,B=g(u,0)+.44*(a()-.5),T=(7+11*a()+4*a())*(s?1.1:1),F=(.19+.19*a()+.12*B)*T*(s?1.19:1),A=(a()-.5)*F*.48,G={r:B,g:g(u,1)*(.71+.55*a()),b:1},P=t.v(y+A,b+T,M+.33*A,G,0);G.b=0;let E=(k,U)=>{let te=t.v(y-k*F,b-.32*T,M-U*F,G,-1);t.v(y+k*F,b-.32*T,M+U*F,G,1),t.f.push(P,te,te+1)};E(C,-S),s&&E(S,C)}}function Ht({root:e,low:t,light:o}){let n=z(2851),i=u=>new Ke({uniforms:{sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:u?{CROWNS:1}:{},vertexShader:_o,fragmentShader:Ao,vertexColors:!0,fog:!1,side:fe}),a=i(!1),s=i(!0);function r(u,m,f,c,l,v="",p=!1){let d=v?t?6:9:t?11:16,x=new O,h=new O,g=Array.from({length:c+1},(y,b)=>Fo(D(m,f,b/c),v));x.patch(c,d,(y,b,M)=>{let{x:w,y:S,z:C,stand:B,shade:T}=g[M](b**1.38);x.v(w,S,C,{r:.43+.43*B,g:T,b:0},0)},!0),Go(x,h,c,d,tt(l*(t?.47:1)/(p?2:1)),n,p),x.mesh(e,u,a),h.mesh(e,u+" · 수관",s)}r("북쪽 분수령",18,94,t?84:132,3550),r("용암대지 뒤 구릉",94,154,t?98:166,3400),r("남쪽 분수령",154,198,t?56:90,2800);for(let u=0;u<3;u++)r("서안 산림 "+(u+1),198+u*60,258+u*60,t?50:80,3100,"",!0);r("북안 곶",35,108,t?64:116,4500,"north"),r("남안 곶",136,192,t?64:116,4400,"south"),r("아오키가하라",91,156,t?88:172,6400,"lava")}function Ro(e,t){let o=t?320:480,n=new e.PlaneGeometry(1,1,3,o+2).rotateX(-Math.PI/2),{position:i,uv:a}=n.attributes;for(let s=0;s<=o+2;s++){let r=s===0?-4800:s===o+2?4800:-350+640*(s-1)/o,u=I(r),m=[-4800,u-5,u+40,4800];for(let f=0;f<4;f++)i.setXYZ(4*s+f,m[f],0,r),a.setXY(4*s+f,f<2?-5:40,0)}return n}var Lo=`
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
`,ko=`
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

    // Short fetch from the southeast. Warp the mip-filtered Motosu slopes
    // with a slower drift so crests bend and die out instead of forming rows.
    mat2 wind = mat2(.8,-.6,.6,.8);
    vec2 w = wind*p;
    vec3 breeze = texture2D(field,w*vec2(.0067,.0049)+seconds*vec2(.0014,-.0003)).rgb;
    vec3 ripple = texture2D(field,w*vec2(.047,.016)+.014*breeze.gb+seconds*vec2(.012,.0008)).rgb;
    vec2 facet = (ripple.rg-.5)*vec2(1.,.48)+.36*(breeze.rg-.5);

    // Blue carries the correlated heights of the same field. Let gusts
    // roughen small patches on the bench, not the whole offshore mirror.
    float gust = smoothstep(.31,.68,mix(ripple.b,breeze.b,.2));
    float shallows = 1.-smoothstep(1.1,4.4,depth);
    float chop = shallows*(.22+.78*gust);
    #ifndef SMALL
      if(quality>.75){
        vec2 crosswind = w+vec2(.19,-.19)*w.yx;
        vec2 capillary = texture2D(field,crosswind*vec2(.12,.036)+.012*ripple.bg+seconds*vec2(.024,-.006)).rg;
        facet += (capillary-.5)*vec2(.8,.43)*chop;
      }
    #endif
    float strength = smoothstep(0.,.28,depth)*(.048+.11*chop);
    vec2 slope = (facet*wind)*(wave*strength);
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
      float flash = smoothstep(.045,.28,facet.x+.28*facet.y);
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
`;function Wt(e){let t=e.water(-.9,{color:1130835,wave:.1,foam:!1});return t.geometry.dispose(),t.geometry=Ro(e.T,e.low),t.material.vertexShader=Lo,t.material.fragmentShader=ko,t}var Do=`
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
  }`,Po=`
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
  }`;function Kt({T:e,root:t,light:o,low:n}){let i=z(1836348277),a=[],s=[],r=[],u=[],m=n?10:16;function f(p,d,x,h,g,y,b){for(let M=0;M<x;++M){let w=p+d*(M+.36*(i()-.5)),S=I(w)+h*(.84+.32*i()),C=d*(.86+.64*i()),B=-.32+.24*(i()-.5),T=80*i(),F=.74+.5*i(),A=-.9+g*(.72+.65*i()),G=y*(.65+.56*i()),P=b*(.74+.26*i());for(let E=0;E<=m;++E){let k=2*E/m-1,U=k*C*.5,te=U/(4.6*y),pe=Math.sin(T+te*.84),le=A+G*(.07*pe+.23*k*k),De=G*(1-.69*k*k)*(.88+.12*Math.cos(T+te*1.73)),Z=a.length/3;for(let $=0;$<=1;++$)a.push(S+B*U+1.2*pe,le+$*De,w+U),s.push(k,$),r.push(te,T,P,F);E&&u.push(Z-2,Z,Z-1,Z-1,Z,Z+1)}}}f(-272,106,8,312,.55,4.1,.098),f(-308,62,13,151,.26,2.3,.135),f(-314,34,21,68,.14,1.23,.148);let c=new e.BufferGeometry;c.setAttribute("position",new e.Float32BufferAttribute(a,3)),c.setAttribute("uv",new e.Float32BufferAttribute(s,2)),c.setAttribute("plume",new e.Float32BufferAttribute(r,4)),c.setIndex(u),c.computeBoundingSphere(),c.boundingSphere.radius+=1.5;let l=new e.ShaderMaterial({uniforms:{seconds:o.clock,sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:n?{LIGHT_MIST:1}:{},vertexShader:Do,fragmentShader:Po,transparent:!0,depthWrite:!1}),v=new e.Mesh(c,l);v.name="모토스호 · 물안개",v.userData.noHorizon=!0,v.renderOrder=1,t.add(v)}var ot=1297371989,{sin:j,cos:Q,abs:Mt,min:rt,max:nt}=Math,X=([e,t,o],n,i,a)=>[e+i*Q(n),t+a,o+i*j(n)],ze=(e,t)=>e>-30&&e<-12&&t>-32&&t<13;function Eo(e){let t=()=>new Fe({side:fe,vertexColors:!0}),o=_e(t(),"motosu-pine-rind-1",{surface:`
      vec2 rind = vStoneP.xz*vec2(10.,12.) + vStoneP.y*vec2(.65,-.38);
      rind += vec2(.52,-.47)*grit(rind*.58 + vStoneP.y*1.9);
      float split = min(abs(grit(rind)),abs(grit(rind.yx*.76 + vStoneP.y*2.6)));
      float closeUp = 1.-smoothstep(.18,.98,max(length(dFdx(rind)),length(dFdy(rind))));
      float scale = smoothstep(.01,.087,split);
      diffuseColor.rgb *= 1. + closeUp*(scale*.69-.47) + .52*grit(rind*3.3 + vStoneP.y*4.);
      diffuseColor.rgb += vec3(.072,.033,.014)*closeUp*scale*max(0.,grit(rind*.31 + vStoneP.y));`}),n={field:!0,declarations:"uniform float lakeWind; uniform vec3 winterSun;",uniforms:{lakeWind:e?.clock??{value:0},winterSun:{value:e?.sun??new ue(0,1,0)}},motion:`
      float gust = sin(lakeWind*1.91 - dot(position.xz,vec2(.56,.37)))
                 + .39*sin(lakeWind*3.13 + position.z*1.72 - position.x);
      transformed.xz += vec2(.069,.041)*gust*vField*vField;`},i=_e(t(),"motosu-pine-spindles-1",{...n,surface:`
      vec2 twig = vStoneP.xz + vec2(.42,-.26)*vStoneP.y;
      float scales = grit(7.*twig);
      float filaments = grit(vec2(dot(twig,vec2(22.,-32.)),vStoneP.y*8.+twig.y*4.));
      if (vField > .97 + .62*scales + .65*filaments) discard;
      diffuseColor.rgb *= 1. + scales*.75 + filaments*.84;
      float wash = smoothstep(-.115,.08,winterSun.y) * smoothstep(.13,.86,vField);
      diffuseColor.rgb += vec3(.039,.024,.006)*wash;`}),a=_e(t(),"motosu-pine-straw-1",{...n,surface:`
      float awns = grit(vec2(dot(vStoneP.xz,vec2(43.,-55.)),vStoneP.y*16.));
      diffuseColor.rgb *= 1. + .7*awns;
      float lit = max(0.,dot(normalize(vStoneP-cameraPosition),winterSun));
      diffuseColor.rgb += vec3(.31,.161,.045)*lit*lit*smoothstep(-.1,.06,winterSun.y)*vField;`});return{wood:o,needles:i,straw:a}}function Io(e,t,o,n,i){let a=i()*N,s=[];for(let r=0;r<n;r++)s.push(.82+.37*i());for(let r=0;r<t.length;r++){let[u,m,f]=t[r],c=r/(t.length-1);for(let l=0;l<n;l++){let v=a+l*N/n+.52*c+.08*i(),p=o*s[l]*(r===0?1.69:1.05-.96*c)*(.93+.14*i()),d=K(3747113,9721657,c*.82+.18*i(),s[l]*(r?1:.58)),x=e.v(u+Q(v)*p,m,f+j(v)*p,d);if(!r)continue;let h=l+1===n?x+1-n:x+1;e.f.push(x-n,x,h,h,h-n,x-n)}}}function Ne(e,t,o,n,i,a,s,r,u){let[m,f,c]=o,l=Q(n),v=j(n),p=(r()-.47)*.47,d=K(3426103,8029259,s,.76+.46*r()),x=[m-.15*i*l,f+.38*i,c-.15*i*v];u&&u.pole(o,x,.038*i,0,5849137,3);let h=e.v(...x,d,.09),g=K(1124386,3361847,s),y=r()*N;for(let b=0;b<a;b++){let M=y+b*N/a,w=i*(.7+.58*r()),S=w*Q(M),C=w*j(M)*.72,B=m+S*l-C*v,T=c+S*v+C*l,F=f+i*(.22*r()-.14)+p*S,A=e.v(B,F,T,g,.93),G=b===a-1?h+1:A+(t&&b%2===0?3:1);if(e.f.push(h,G,A),t&&b%2===0){let P=e.v(B+.29*(B-m),F+(.18+.36*r())*i,T+.29*(T-c),d,.96),E=e.v(D(m,B,.58),D(f,F,.63),D(c,T,.58),g,.28);t.push(E,P,A,E,G,P)}}}function Qt({wood:e,leaf:t,fringe:o,low:n},i,a,s,r,u){let m=L(i,a),f=s*(.016+.009*r()),c=r()*1.6-.32,l=s*(.045+.185*r()),v=s*(r()-.5)*.17,p=r()*N,d=[];for(let g of[0,.052,.23,.39,.53,.67,.8,.915,1]){let y=g*l+j(g*6.2)*v,b=g?s*(r()-.5)*.051:0;d.push([i+Q(c)*y-j(c)*b,m+(g?s*g:-.24),a+j(c)*y+Q(c)*b])}Io(e,d,f,n?4:8,r);for(let g=0;g<(n?2:5);g++){let y=X([i,m,a],p+g*2.4,f*(2.6+3.4*r()),0);y[1]=L(y[0],y[2])-.06,e.pole([i,m+f*1.7,a],y,f*.67,0,4601129,n?3:4)}let x=r()*.66,h=s*(.19+.115*r());for(let g=2;g<8;g++){let y=p+2.4*g+r()*.79,b=d[g],M=u||g===2&&r()<.74||g===3&&r()<.22,w=h*(1.13-g*.074)*(.75+.53*r())*(1+.21*Q(y-c))*(M?.61:1),S=X(b,y,w*.56,s*(.054*r()-.026)),C=X(S,y+r()-.45,w*.51,s*(.033+r()*.067)),B=M?7098689:4994864,T=f*(.62-.055*g);if(e.pole(b,S,T,T*.62,B,n?3:4),e.pole(S,C,T*.67,0,B,3),M)continue;let F=h*(.26+.18*r())*(1.13-g*.042);Ne(t,o,C,y,F*1.23,n?7:11,x+.035*g,r,e);for(let A=0;A<(n?1:2);A++){let G=y+(A?-1:1)*(.76+.78*r()),P=X(S,G,.38*w,s*(.035+r()*.072));e.pole(S,P,T*.52,0,B,3),Ne(t,n?null:o,P,G,F,n?6:8,x+.027*g,r,e)}}u||(Ne(t,o,d[8],c,h*.42,n?8:11,x+.32,r,e),n||Ne(t,o,d[7],c+2,h*.52,9,x+.24,r,e))}function St({wood:e,leaf:t,low:o},n,i,a,s){let r=[n,L(n,i)-.38,i],u=s()*N,m=s()*.58,f=X(r,u,a*s()*.12,a),c=o?5:7;e.pole(r,f,a*.019,a*.004,4207404,3);for(let l=0;l<c;l++){let v=.36+.64*l/(c-1),p=l*2.4+u,d=a*(.244-.146*v)*(.7+.54*s()),x=r.map((g,y)=>D(g,f[y],v)),h=X(x,p,l===c-1?0:d*.61,0);!o&&l<c-1&&e.pole(x,X(h,p,-.15*d,.38*d),.046*d,0,4535598,3),Ne(t,null,h,p,d,o?6:9,m+.24*v,s)}}function st(e,t,o,n,i,a){let s=L(t,o)-.055,r=a()*N,u=6308394,m=K(11303239,14401662,a());for(let f=0;f<(i?8:13);f++){let c=r+f*2.4,l=n*(.49+.4*a()),v=Q(c)*l,p=j(c)*l,d=.012+.011*n,x=-j(c)*d,h=Q(c)*d,g=e.v(t+.075*v-x,s,o+.075*p-h,u,0);e.v(t+.075*v+x,s,o+.075*p+h,u,0),e.v(t+.34*v-x,s+.57*l,o+.34*p-h,m,.42*l),e.v(t+.34*v+x,s+.57*l,o+.34*p+h,m,.42*l),e.v(t+.74*v+.13*l,s+(.19+.69*a())*l,o+.74*p+.049*l,m,l),e.f.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}for(let f=0;f<(i?2:4);f++){let c=r+f*2.4,l=n*(.74+.33*a()),v=[t+l*(.21+.26*Q(c)),s+.86*l,o+l*(.1+.24*j(c))],p=e.v(t-.008,s,o+.006,u,0);e.v(t+.008,s,o-.006,u,0),e.v(...v,m,.77*l),e.v(v[0]+.012,v[1],v[2]-.009,m,.77*l),e.f.push(p,p+1,p+2,p+2,p+1,p+3);let d=X(v,.53,.24*l,.18*l),x=K(14660205,16773064,a());for(let h=0;h<(i?3:6);h++){let g=X(d,c+h*2.4,l*(.032+.056*a()),l*(a()-.6)*.11),y=e.v(...g,x,l);e.v(D(g[0],v[0],.53),D(g[1],v[1],.53)+.022*l,D(g[2],v[2],.53)-.018*l,x,.9*l),e.f.push(p+2,y,y+1)}}}function Ct(e,t,o,n,i,a){let s=[t,L(t,o)-.075,o],r=a()*N;for(let u=0;u<(i?5:8);u++){let m=r+u*2.4,f=X(s,m,n*(.12+.32*a()),.44*n),c=X(f,m+.36,n*.23,n*a()*.66+.12*n),l=e.v(...s,3746090,0);e.v(...f,7688507,.14),e.v(f[0]+.02,f[1],f[2]-.019,6701873,.14),e.v(...c,10450774,.28),e.v(...X(f,m-1,.31*n,.26*n),8738363,.2),e.f.push(l,l+1,l+2,l+1,l+2,l+3,l+1,l+2,l+4),a()<.55&&(e.v(...X(c,m,.12,.04),10647098,.29),e.v(...X(c,m+.75,.067,.053),14593125,.29),e.f.push(l+3,l+5,l+6))}}function Zt(e,t,o,n){let i=n()*N;for(let a=0;a<7;a++){let s=i+n()*2.9,r=.075+.16*n(),u=Q(s),m=j(s),f=t+.37*(n()-.5),c=o+.37*(n()-.5),l=L(f,c)+.024,v=K(6306340,12883808,n()),p=e.v(f,l,c,v,0);e.v(f-.012*m,l+.004,c+.012*u,v,0),e.v(f+r*u,L(f+r*u,c+r*m)+.022,c+r*m,v,0),e.f.push(p,p+1,p+2)}}function Xt(e,t,o){let n=t?1:-1,i=t?se:ee,a=i(e)*n+o;for(let s=-6;s<=6;s++){let r=s*.45;a=nt(a,n*i(e+r)+Math.sqrt(7.84-r*r))}return a*n}var Uo=[-309,-239,-234,-226,-199,-166,-161];function zo(e,t,o){return Se.some(n=>{let i=e-n.x,a=t-n.z,s=n.az*Math.PI/180,r=j(s)*i-Q(s)*a;return r>0&&Mt(i*Q(s)+a*j(s))<3.7+.28*r&&L(e,t)+o+1>L(n.x,n.z)-.17*r})}function No(e,t,o,n,i,a){let{wood:s,leaf:r}=e,u=s.p.length,m=r.p.length;Qt(e,t,o,n,i,a);let f=t>se(o),c=f?1:-1,l=f?se:ee,v=[[s.p,u],[r.p,m]],p=0;for(let[h,g]of v)for(let y=g;y<h.length;y+=3){let b=h[y],M=h[y+2];p=nt(p,.55+c*(l(M)-b)),!f&&(Mt(M+22)<7||Mt(M-3)<7)&&(p=nt(p,b+27))}if(!p)return;let d=c*p,x=L(t+d,o)-L(t,o);for(let[h,g]of v)for(let y=g;y<h.length;y+=3)h[y]+=d,h[y+1]+=x}function Oo(e,t,o){let{ground:n,low:i}=e,a=z(336301+t);for(let[s,r,u]of[[14,-155,4],[18,-151,4.6],[23,-147,4.9],[13,-143,4],[17,-139,4.5],[23,-131,4],[27,-127,4.1],[29,-123,5.1],[33,-119,4.2],[32,-115,4]])r>=t&&r<o&&Qt(e,s,r,u,a,!1);for(let s=nt(-166,t);s<rt(o,-95);s+=.85+a()*1.8){if(ae(s)<2.8)continue;let r=a()<.5?1:-1,m=(r>0?me:he)(s)+r*(.86+a()*.46);a()<.25?Ct(n,m,s,.48+.6*a(),i,a):st(n,m,s,.45+.59*a(),i,a)}}function qo(e){let t=new O;for(let o of[-166,-161,-154,-145,-135,-123,-112,-104,-98])for(let n of[!0,!1]){let i=n?me(o)+.78:he(o)-1.06,a=L(i,o),s=r=>[i+.028*r,a+r,o+.016*r];t.pole(s(-.21),s(.8),.086,.068,6440499,7,!0),t.pole(s(.8),s(.94),.069,.069,n?15245643:4767169,7),t.pole(s(.94),s(1),.069,.065,16180669,7,!0)}t.mesh(e,"모토스 · 갈림길 표주",void 0,!0).userData.noHorizon=!0}function jo(e,t,o){let{wood:n,ground:i,low:a}=e,s=z(6563+t);for(let[r,u,m]of[[-25,-24,10],[-26,-18,14],[-24,-6,8],[-27,-3,13],[-25,7,11]])u>=t&&u<o&&St(e,r,u,m,s);for(let[r,u]of[[-40,16],[-26,19],[-18,24],[-11,20],[-7,15],[5,22],[14,18],[23,13]])r>=t&&r<o&&St(e,-49+7*j(r),r,u,s);for(let[r,u,m]of[[-15,-22,1],[-13,-17,.84],[-16,-5,1.08],[-17,1,.64],[-15.8,8,.93],[-23,-14,.74]])if(!(u<t||u>=o)){Ct(i,r,u,m*1.4,a,s);for(let f=0;f<(a?4:9);f++)Zt(i,r+1.5+4*s(),u+5*s()-2.5,s);for(let f=0;f<(a?4:8);f++){let c=f*2.4,l=.3+s()*1.36;st(i,r+l*Q(c),u+l*j(c),m*(.4+.7*s()),a,s)}}for(let[r,u]of[[-65,4.3],[-11,3.8],[20,2.6],[92,3.7]]){if(r<t||r>=o)continue;let m=(v,p,d=0)=>{let x=r+u*(v-.5),h=I(x)+.16+.18*j(5*v)+d;return[h,L(h,x)+p,x]},f=m(0,.11),c=m(.45,.12),l=m(1,.035);n.pole(f,c,.17,.12,9598034,7,!0),n.pole(c,l,.124,.051,11967091,6,!0),n.pole(c,m(.72,.42,.41),.071,.025,12954757,5,!0);for(let v=0;v<5;v++)n.pole(f,m(-s()*.15,.1+.29*s(),.75*s()-.33),.064,.013,7954505,4);for(let v=0;v<(a?4:8);v++){let p=r-1.8+s()*1.5;st(i,I(p)-.28-.52*s(),p,.3+.44*s(),a,s)}}}function Vo(e,t,o,n){let{low:i,ground:a}=e,s=z(ot+n*731),r=o-t,u=(f,c,l,v)=>{ze(f,c)&&(f=-31-s()*4),No(e,f,c,l,z(ot+n*1277+v*51),v===1&&n%4===1)};for(let f=0;f<5;f++){let c=t+(f+.12+.76*s())*r/5;u(Xt(c,!1,2.9+s()**2*6),c,6+6.8*s(),f)}for(let f of Uo)if(f>=t&&f<o){let c=Xt(f,!0,3.8),l=5.3+2.7*s();c<I(f)-2&&!zo(c,f,l)&&u(c,f,l,-f)}for(let f=0;f<10;f++){let c=t+(f+s())*r/10,l=ee(c)-11-18*s();ze(l,c)&&(l-=17),St(e,l,c,8+9.4*s(),z(ot+n*317+f*85))}let m=z(ot+971*n+83);for(let f=0;f<9;f++){let c=t+r*m(),l=f%3===0;for(let p=0;p<(i?2:3);p++){let d=c+3.4*(m()-.5),x=l?se(d)-.27-m()*1.22:ee(d)-m()*2.15;if(ze(x,d))continue;let h=l?.44+.48*m():.49+1.03*m();st(a,x,d,h,i,m)}let v=ee(c)-1.9-3.2*m();ze(v,c)||Ct(a,v,c,.55+1.06*m(),i,m)}for(let f=0;f<(i?18:40);f++){let c=t+r*m(),l=ee(c)+m()*2.8-.67;ze(l,c)||Zt(a,l,c,m)}}function $t({root:e,low:t,light:o,camera:n}){let i=Eo(o),a=[];qo(e);function s(r,u,m,f){let c=r.mesh(e,u,m,f);return c.userData.noHorizon=!0,c.geometry.computeBoundingSphere(),c.geometry.boundingSphere.radius+=.42,c}for(let r=-310;r<250;r+=40){let u={wood:new O,leaf:new O,ground:new O,fringe:[],low:t};Vo(u,r,rt(r+40,250),a.length),Oo(u,r,rt(r+40,250)),jo(u,r,rt(r+40,250));let m=u.leaf.f.length;for(let v of u.fringe)u.leaf.f.push(v);let f=s(u.wood,"모토스 · 적송 줄기와 곁가지",i.wood,!0),c=s(u.leaf,"모토스 · 솔가지와 새순",i.needles,!0),l=s(u.ground,"모토스 · 겨울 억새와 솔갈비",i.straw,!1);l.receiveShadow=!0,a.push({wood:f,leaf:c,ground:l,core:m,full:u.leaf.f.length,fine:!0})}return({p:r,quality:u=1}={})=>{let m=n?.position??r;if(!m)return;let f=(t?.77:1)*(.7+.3*u);for(let c of a){let{center:l,radius:v}=c.wood.geometry.boundingSphere,p=Math.hypot(m.x-l.x,m.z-l.z)-v;c.wood.visible=c.leaf.visible=p<f*355+(c.wood.visible?18:0),c.ground.visible=p<f*69+(c.ground.visible?9:0);let d=p<f*52+(c.fine?8:0);d!==c.fine&&(c.fine=d,c.leaf.geometry.setDrawRange(0,d?c.full:c.core))}}}var eo=1978,{sin:Oe,cos:Tt,abs:ge,min:ke,max:wt}=Math;function Ho(){let t=new Uint8ClampedArray(1048576),o=z(eo);for(let i=0;i<t.length;i+=4)t[i]=t[i+1]=128,t[i+2]=78;for(let i=0;i<1480;i++){let a=o()*512,s=o()*512,r=N*o(),u=Tt(r),m=Oe(r),f=4+12*o()**1.7,c=f*(.48+.51*o()),l=1.48*f,v=53+84*o()+104*o()**9,p=.32*(o()-.5);for(let d=Math.floor(s-l);d<=s+l;d++)for(let x=Math.floor(a-l);x<=a+l;x++){let h=((x-a)*u+(d-s)*m)/f,g=((d-s)*u-(x-a)*m)/c,y=(h*h+g*g)*(1+p*g+.09*h*g+.07*h*h*g);if(y>1.65||ge(h)>1.4||ge(g)>1.4)continue;let b=4*((d&511)*512+(x&511));if(y>1){let S=.48*(1-_(1,1.65,y));t[b+2]*=1-S,t[b+3]+=(255-t[b+3])*S;continue}let M=57+62*y,w=Math.sqrt(1-y);t[b]=128+M*(h*u-g*m),t[b+1]=128+M*(g*u+h*m),t[b+2]=v*(.34+.64*w)+9*o(),t[b+3]=255}}let n=new Ve(new Uint8Array(t.buffer),512,512);return n.wrapS=n.wrapT=kt,n.generateMipmaps=!0,n.magFilter=He,n.minFilter=We,n.needsUpdate=!0,n}var to=`float tideMark(vec2 p){
  return .245+.069*sin(.69*p.y+.24*p.x)+.035*sin(1.72*p.y-.6*p.x);
}`,Wo=`
  vec2 p = vStoneP.xz;
  float silt = grit(p*.31) + .56*grit(p*1.48);
  float salt = grit(p*6.7) + .62*grit(p*19.3);
  float dust = grit(p*116.);
  float bank = vBank.x+.83*silt+.23*salt;
  float forest = smoothstep(11.,25.,bank+5.*silt);
  float tread = forest*(1.-smoothstep(.76,2.86,abs(vBank.y+.47*silt)+.54*salt));
  float descent = smoothstep(-184.,-166.,p.y)*(1.-smoothstep(-94.,-69.,p.y));
  float washed = descent*(1.-smoothstep(1.8,4.1,abs(vBank.y)+silt+.24*salt));
  forest *= 1.-.65*washed*(1.-smoothstep(8.,31.,bank));
  float ripple = sin(bank*3.32+2.8*silt+.19*p.y)*(1.-smoothstep(.14,1.,fwidth(bank)));
  float line = vStoneP.y-lakeLevel-tideMark(p)+.075*silt+.026*salt+.012*ripple;
  float wet = 1.-smoothstep(-.055,.065,line);
  float berm = 1.-smoothstep(.022,.133,abs(line-.088+.045*silt));
  float sand = smoothstep(.04,1.47,lakeLevel-vStoneP.y+.29*silt+.12*ripple);
  float coarse = smoothstep(-.49,.51,silt+.26*ripple+.25*salt)*(1.-.79*forest)*(1.-.72*sand);
  mat2 turn = mat2(.8,.6,-.6,.8);
  mat2 tilt = mat2(-.28,.96,-.96,-.28);
  vec4 fines = texture2D(rolled,p*5.93);
  vec4 chips = texture2D(rolled,turn*p*1.66);
  vec4 cobble = texture2D(rolled,tilt*p*.446);
  vec3 gritBed = vec3(fines.rg-.5,fines.b);
  gritBed = mix(gritBed,vec3((chips.rg-.5)*turn,chips.b),chips.a*(.86-.44*forest-.49*sand));
  gritBed = mix(gritBed,vec3((cobble.rg-.5)*tilt,cobble.b),cobble.a*mix(coarse,1.,berm*.89));
  float grain = gritBed.z;
  vec3 basalt = mix(vec3(.079,.085,.094),vec3(.173,.148,.122),smoothstep(.26,.68,grain+.21*silt));
  basalt *= 1.+.32*silt+.16*ripple+.31*salt;
  basalt = mix(basalt,vec3(.26,.218,.172)*(.94+.24*silt+.4*salt),.34*washed);
  basalt = mix(basalt,vec3(.231,.193,.15)*(1.+.48*salt),.47*berm);
  basalt *= mix(vec3(1.),vec3(.24,.32,.39),wet);
  basalt = mix(basalt,vec3(.179,.161,.118)*(.88+.36*silt+.24*ripple),sand);
  vec3 loam = mix(vec3(.053,.040,.026),vec3(.156,.105,.067),smoothstep(-.55,.61,silt+.48*salt));
  loam = mix(loam,vec3(.205,.157,.106)*(.85+.41*silt+.21*salt),tread);
  // A worn approach from the gravel to the space between the ridge tents.
  float turnoff = abs(p.y+9.1-1.7*sin(.24*p.x)+1.35*silt+.4*salt);
  float clearing = smoothstep(-24.,-20.,p.x)*(1.-smoothstep(-14.,-3.,p.x));
  loam = mix(loam,vec3(.19,.137,.084)*(1.+.46*salt+.4*silt),
    clearing*(1.-smoothstep(.55,2.35+2.*clearing,turnoff)));
  diffuseColor.rgb = mix(basalt,loam,forest);
  diffuseColor.rgb *= mix(.17+2.46*grain,.61+1.06*grain,max(forest,sand))*(1.+.41*dust);
  vec2 slopes = gritBed.xy*(1.71-.78*forest-.62*sand) + vec2(salt,dust)*.095;
  float polish = mix(.81,.31,wet)+.13*sand+.17*(.46-grain);
  // Only the dry bench has needle beds. The same field spans both strips;
  // preserve the grit, normal response and real-time directional shadows.
  vec2 campUV = (p+28.)/vec2(24.,40.);
  vec2 campDx = dFdx(campUV), campDy = dFdy(campUV);
  if(all(lessThan(abs(campUV-.5),vec2(.5)))) {
    vec4 bed = textureGrad(campBed,campUV,campDx,campDy);
    float duff = smoothstep(.03,.88,bed.r*(1.+1.35*salt+.63*silt));
    float scuff = smoothstep(.03,.8,bed.g*(1.+salt));
    vec3 needles = mix(vec3(.042,.021,.012),vec3(.142,.069,.024),clamp(grain+.45*salt,0.,1.));
    diffuseColor.rgb = mix(diffuseColor.rgb,needles*(1.+.63*salt),duff*.91);
    diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.19,.143,.092)*(.18+2.8*cobble.b),scuff*.86);
    slopes += scuff*(cobble.rg-.5)*tilt;
    diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.32,.165,.058),bed.a*.84);
    diffuseColor.rgb *= 1.-bed.b;
  }
`;function Ko(e){let t=new Ie;return t.rolled=Ho(),t.campBed=e.texture,t.customProgramCacheKey=()=>"fuji-sediment-4",t.onBeforeCompile=o=>{o.uniforms.rolled={value:t.rolled},o.uniforms.campBed={value:t.campBed},o.uniforms.lakeLevel={value:-.9};let n=`varying vec3 vStoneP; varying vec2 vBank;
`;o.vertexShader=n+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vStoneP = position; vBank = uv;`),o.fragmentShader=n+to+`uniform sampler2D rolled, campBed; uniform float lakeLevel;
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
    `+o.fragmentShader.replace("#include <color_fragment>",Wo).replace("#include <roughnessmap_fragment>","float roughnessFactor = polish;").replace("#include <normal_fragment_maps>",`
        normal = normalize(normal+mat3(viewMatrix)*vec3(slopes.x,0.,slopes.y));`)},t}function Xo(e,t){let o=I(e),n=ee(e)-1.45,i=ke(o,se(e)+1.45),a=wt(0,-310-e,e-250),s=_(3,46,a),r=[],u=D(t?.91:.62,6,s);function m(p,d){let x=u*1.36;for(let h=p+x;h<d-.45*x;h+=x)r.push(h),x=ke(x*(t?1.58:1.41),t?27:19)}m(-n,248),r.reverse();for(let p=0;p<r.length;p++)r[p]=-r[p];r.unshift(-350,-248);let f=r.length,c=Math.ceil((i-n)/u);for(let p=0;p<c;p++)r.push(D(n,i,p/c));i<o-.28&&(r.push(i),m(i,o)),r.push(o);let l=r.length-1;for(let p of t?[1,2.6,5,9,16,25,35]:[.63,1.4,2.4,3.7,5.4,7.6,10.5,15,22,35])r.push(o+p);let v=r.map(p=>D(L(p,e),-.9-6,wt(_(510,610,ge(e)),_(248,350,-p))));return{z:e,xs:r,ys:v,edge:f,split:l}}function Qo(e,t,o,n,i,a){let s=0,r=0,u=[];for(let[m,f,c]of[[e.edge,t.edge,a],[e.split,t.split,i],[e.xs.length-1,t.xs.length-1,i]])for(;s<m||r<f;)r===f||s<m&&ge(e.xs[s+1]-t.xs[r])<ge(e.xs[s]-t.xs[r+1])?(c.push(o+s,n+r,o+s+1),u.push([e,s++,t,r])):(c.push(o+s,n+r,n+r+1),u.push([t,r++,e,s]));return u}function Zo(e,t,o){for(let[n,i,a,s]of e){let r=(o-n.z)/(a.z-n.z),u=D(n.xs[i],a.xs[s],r),m=D(n.xs[i+1],a.xs[s],r);if(t<u||t>m)continue;let f=(n.ys[i+1]-n.ys[i])/(n.xs[i+1]-n.xs[i]),c=(a.ys[s]-n.ys[i]-f*(a.xs[s]-n.xs[i]))/(a.z-n.z);return{y:D(n.ys[i],a.ys[s],r)+f*(t-u),dx:f,dz:c}}}function $o(e,t,o,n,i,a){let s=[],r=[],u=[],m=[],f=[],c=[],l,v;for(let d=0;d<=a;d++){let x=D(n,i,d/a),h=Xo(x,o),g=s.length/3,y=I(x),b=Y(x),M=J(x),w=(J(x+.2)-J(x-.2))*2.5,S=1/Math.hypot(1,w);h.xs.forEach((C,B)=>{s.push(C,h.ys[B],x);let T=x>V&&x<H?ke(ge(C-b),ge(C-M)*S):C-b;r.push(y-C,T);let F=L(C-.25,x)-L(C+.25,x),A=L(C,x-.25)-L(C,x+.25),G=1/Math.hypot(F,.5,A);u.push(F*G,.5*G,A*G)}),l&&c.push(Qo(l,h,v,g,m,f)),l=h,v=g}function p(d,x){let h=new we,g=new Map;for(let M of d)g.has(M)||g.set(M,g.size);function y(M,w,S){let C=new Float32Array(g.size*S);for(let[B,T]of g)for(let F=0;F<S;F++)C[T*S+F]=w[B*S+F];h.setAttribute(M,new Te(C,S))}y("position",s,3),y("normal",u,3),y("uv",r,2),h.setIndex(d.map(M=>g.get(M)));let b=new Be(h,t);b.name="Strand "+x+n,b.receiveShadow=!0,e.add(b)}return p(m,""),p(f,"bank "),(d,x)=>Zo(c[Math.floor((x-n)*a/(i-n))],d,x)}var Yt=[4736843,6314325,4672078,5722701,7303279,9011832,3684411];function Yo(){let e=_e(new Ie({vertexColors:!0}),"fuji-cobbles-2",{declarations:`uniform float lakeLevel; ${to}`,uniforms:{lakeLevel:{value:-.9}},surface:`
      vec2 st = vStoneP.xz+vStoneP.y*vec2(.72,-.86);
      float fleck = grit(54.*st)+.71*grit(127.*st);
      float vein = grit(7.*st+fleck*.31);
      float damp = 1.-smoothstep(-.06,.065,vStoneP.y-lakeLevel-tideMark(vStoneP.xz)+.046*vein);
      diffuseColor.rgb *= (1.+.55*fleck+.49*vein)*mix(vec3(1.),vec3(.24,.32,.39),damp);
      diffuseColor.rgb += vec3(.085,.079,.068)*smoothstep(.47,.76,fleck+.45*vein);`}),t=e.onBeforeCompile;return e.onBeforeCompile=o=>{t(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = .74-.43*damp+.13*fleck;")},e}function at(e,t,o,n,i,a){let s=a>.16,r=s?9:5,u=N*t(),m=Tt(u),f=Oe(u),c=a*(.39+.52*t()),l=a*(.54+.41*t()),v=K(Yt[Math.floor(t()*Yt.length)],12893096,t()**9),p=s?3:2,d=.36*t()-.18,x=.4*t()-.2;function h(b,M,w,S){let C=b*a*m-w*l*f,B=b*a*f+w*l*m;return e.v(n+C,o.y+o.dx*C+o.dz*B+c*(M+d*b),i+B,v.clone().multiplyScalar(S))}let g=h(x,.94,x*.5,1.09),y=g+1;for(let b=0;b<r;b++){let M=N*(b+.26*t())/r,w=.83+.2*t(),S=Tt(M)*w,C=Oe(M)*w;h(S,-.37,C,.14),s&&h(S*1.02,.23+.16*t(),C*1.02,.61);let B=.55+.31*t();h(S*B+x*.6,.58+.28*t(),C*B,.86+.18*t());let T=y+b*p,F=y+(b+1)%r*p;for(let A=0;A<p-1;A++)e.f.push(T+A,T+A+1,F+A,F+A,T+A+1,F+A+1);e.f.push(T+p-1,g,F+p-1)}}function Jt(e,t,o,n,i,a,s){let r=z(eo+i),u=new O,m=i===-40?2.35:1;function f(x,h,g){if(h<i||h>=a||g>.075&&x>ee(h)-3*g-.4&&x<se(h)+3*g+.4)return;let y=n(x,h);y&&at(u,r,y,x,h,g)}for(let x=0;x<(o?32:73)*m;x++){let h=D(i,a,r()),y=r()<.8?I(h)+D(-12,7,r()):Y(h)+D(-10,10,r()),b=2+Math.floor(r()*5);for(let M=0;M<b;M++){let w=.018+.056*r()**2;f(y+r()-.5,h+2*r()-1,w)}}for(let x=0;x<(o?6:13);x++){let h=D(i,a,r()),g=r()<.75?I(h)+.45+r()**2*6:ee(h)-3-6*r(),y=.16+.78*r()**2;f(g,h,y);for(let b=0;b<3;b++)f(g+y*(2*r()-1),h+y*(4*r()-2),y*(.15+.32*r()))}let c=z(18897+i);for(let x=wt(i,-167);x<ke(a,-92);x+=.6+c()*1.6){let h=ae(x);if(h>3){let y=he(x)-ke(h*.5,1.7+c()*1.3),b=n(y,x);b&&at(u,c,b,y,x,ke(.16*h,.29+.56*c()))}if(x<-137)continue;let g=I(x)-.8-c()*3.2;for(let y=0;y<(o?5:13);y++)f(g+1.4*(c()-.5),x+c()-.5,.025+.048*c())}let l=z(19130+i),v=z(25019+i);for(let x=i+l()*3;x<a;x+=2.6+l()*5.1){let h=(o?4:9)*(i===-40?2:1);for(let g=0;g<h;g++){let y=x+2.8*g/h+.14*l(),b=I(y),M=.245+.069*Oe(.69*y+.24*(b-3))+.035*Oe(1.72*y-.6*(b-3));f(b-(M+.066)/.1125+.78*(v()-.5),y,.031+.043*v())}}for(let[x,h]of[[-175,.9],[-66,1.3],[-13,.88],[-7,.51],[19,.66],[33,1.1],[91,.91],[191,1.3]])if(!(x<i||x>=a))for(let g=-4;g<=4;g++){let y=x+g*.68*h,b=h*(1-.15*ge(g))*(.59+.39*l()),M=I(y)+b*(.8+l())+.12,w=n(M,y);w&&M-b>se(y)+.25&&at(u,l,w,M,y,b)}let p=u.f.length;if(s&&s.scatter(u,n,at),!u.f.length)return;let d=u.mesh(e,"Littoral basalt "+i,t,!0);if(s)return{geometry:d.geometry,core:p}}function oo({root:e,low:t,camera:o},n){let i=Ko(n),a=Yo(),s,r=[-610,-350,-270,-190,-110,-40,40,120,200,290,610];for(let c=1;c<r.length;c++){let l=r[c-1],v=r[c],p=c===1||c===r.length-1,d=p?t?7:5:l>=-190&&v<=-40?t?.78:.58:t?1.06:.75,x=$o(e,i,t,l,v,Math.ceil((v-l)/d));l===-40?s=Jt(e,a,t,x,l,v,n):p||Jt(e,a,t,x,l,v)}let{geometry:u,core:m}=s,f=!0;return()=>{if(!o)return;let{x:c,z:l}=o.position,v=Math.hypot(c+16,l+9)<(t?33:46)+(f?6:0);v!==f&&(f=v,u.setDrawRange(0,f?u.index.count:m))}}var Jo=[[-18,-24,3,1.2,.4],[-15,-19,2.2,1,-.6],[-20,-17,3,1,.15],[-15,-14,2,1.4,.45],[-11,-12.4,2.7,.84,-.28],[-8,-11,1.3,.7,.24],[-17.4,-7.4,2.1,1.1,-.72],[-14,-7,2.8,1.35,-.47],[-10,-8.1,1.8,.78,.37],[-12,-4.2,1.4,2,.35],[-18,-2.7,3,1,.48],[-15,1,2.4,1.2,-.74],[-17,5.7,2.6,1.4,.3],[-22,6,2.7,1.45,-.4],[-23,-5,2.7,2,.3],[-14.9,-10.8,1.28,.52,.48],[-11.4,-9.9,.78,.34,-.53]];function ro(e){let t=e?12:20,o=24*t,n=40*t,i=new Uint8Array(o*n*4),a=z(333802);function s(f,c,l,v,p,d,x=0,h=0){let g=Math.cos(x),y=Math.sin(x),b=Math.abs(g*v)+Math.abs(y*p),M=Math.abs(y*v)+Math.abs(g*p),w=Math.max(0,Math.floor((28+c-b)*t)),S=Math.min(o,(28+c+b)*t),C=Math.max(0,Math.floor((28+l-M)*t)),B=Math.min(n,(28+l+M)*t);for(let T=C;T<B;T++)for(let F=w;F<S;F++){let A=(F+.5)/t-28-c,G=(T+.5)/t-28-l,P=(A*g+G*y)/v,E=(G*g-A*y)/p,k=Math.sqrt(h?Math.sqrt(P**4+E**4):P*P+E*E);if(k>=1)continue;let U=4*(T*o+F)+f;i[U]+=(255-i[U])*d*_(1,h,k)}}let r=(...f)=>s(2,...f),u=new Ve(i,o,n);u.generateMipmaps=!0,u.magFilter=He,u.minFilter=We,u.needsUpdate=!0;function m(f,c,l){let v=(p,d,x)=>[p,c(p,d).y+x,d];for(let[p,d,x,h,g]of Jo){let y=Math.cos(g),b=Math.sin(g);s(0,p,d,x,h,.82,g);for(let S=0;S<9;S++){let C=(2*a()-1)*x,B=(2*a()-1)*h,T=p+y*C-b*B,F=d+b*C+y*B,A=.35+.87*a(),G=g+a()-.5;s(S%4?0:1,T,F,A,A*(.31+.45*a()),.68,G);for(let P=0;P<12;P++)s(3,T+a()-.5,F+a()-.5,.08+.11*a(),.04,.76,G+a()*3);if(S<5)for(let P=0;P<6;P++){let E=G+2.4*a(),k=Math.cos(E),U=Math.sin(E),te=.11+.17*a(),pe=T+.62*(a()-.5),le=F+.62*(a()-.5),De=a()**2;if(e&&(S>=2||P>=5))continue;let Z=K(5845277,13933655,De),$=f.v(...v(pe,le,.006),Z);f.v(...v(pe-U*.016,le+k*.016,.012),Z),f.v(...v(pe+k*te,le+U*te,.008),Z),f.f.push($,$+1,$+2)}if(S===1){let P=(k,U)=>v(T+U*Math.cos(k),F+U*Math.sin(k),.013),E=v(T,F,.016);f.pole(P(G,-.23),E,.021,.016,5518370,3),f.pole(E,P(G+.27,.26),.016,.006,7357738,3),f.pole(E,P(G-.68,.14),.01,0,6438955,3)}}let M=z(Math.floor(a()*4294967296)),w=e?p<-16||d<-16?1:2:3;for(let S=0;S<w;S++){let C=p+.58*x+.75*(M()-.5),B=d+1.12*(M()-.5),T=.027+.047*M();l(f,M,c(C,B),C,B,T),r(C,B,1.7*T,1.6*T,.7)}}}return{texture:u,shade:r,scatter:m}}var{sin:ce,cos:W,abs:Bt,hypot:Ft}=Math;function er(e,t,o,n){let i=(p,d,x)=>[p,L(p,x)+d,x],a=(p,d)=>{let x=4*d*(1-d),h=4*p*(1-p);return i(-22.2+5.65*p+(.36-.74*p)*x,1.58+1.29*p+.37*d-.52*x-.26*h+.044*W(6*Math.PI*d)*h,-16.1+7.25*d+(.45-.9*d)*h)},s=(p,d,x,h)=>t.pole(p,d,x,x,h,o?4:6,!0),[m,,f]=a(.5,.5);n(m,f,4.2,4.95,.42,0,.38),e.patch(o?7:12,o?12:24,(p,d)=>{let x=p===0||p===1||d===0||d===1;e.v(...a(p,d),x?7880229:K(11953458,16768420,.36+.31*p+.14*W(d*N*3)))});for(let p of[0,1]){for(let d of[0,1]){let x=a(p,d),[h,,g]=x,y=i(h+(p?.65:-1.25),-.06,g+(d?1:-1));n(h,g,.43,.39,.48),n(h,g,.16,.16,.77),s(i(h,-.22,g),x,.043,3683896),s(x,y,.012,14402186)}for(let d=0;d<12;d++)s(a(p,d/12),a(p,(d+1)/12),.019,6961448)}for(let p of[-1,1]){let d=-18.96+.32*p,x=-12.1+p*1.42,h=L(d,x),g=(y,b,M)=>[d+.84*y+.54*p*M,h+b,x+.84*M-.54*p*y];n(d,x,.88,.72,.59,-p*.57);for(let y of[-.34,.34]){for(let b of[-1,1]){let[M,,w]=g(.37*b,0,y),[S,,C]=g(.23*b,0,y);n(S,C,.19,.16,.76),s(i(M,-.12,w),g(-b*.34,.48,y),.032,3683896)}s(g(-.28,.38,y),g(-.58,1.16,y),.032,3683896)}for(let y of[!0,!1])e.patch(5,4,(b,M)=>{let w=.32*M*(1-M),S=y?g(-.28-.3*b-w,.39+.75*b,.68*(M-.5)):g(.34-.62*b,.48-.09*b-w,.68*(M-.5));e.v(...S,M===.5?15452808:p>0?4614244:10764840)})}let c=L(-18.6,-12.1),l=(p,d,x)=>[-18.6+p,c+d,-12.1+x];n(-18.6,-12.1,1.04,.72,.53,0,.32);for(let p of[-1,1])for(let d of[-1,1]){let[x,,h]=l(p*.54,0,d*.32);n(x,h,.16,.16,.7),s(i(x,-.15,h),l(p*.49,.52,d*.3),.035,3683896)}for(let p=-3;p<=3;p++)t.pole(l(-.63,.54,.114*p),l(.63,.54,.114*p),.076,.076,p%2?10774072:12881234,4,!0);t.pole(l(0,.6,0),l(0,.84,0),.16,.12,3683896,10,!0),t.pole(l(.11,.65,0),l(.26,.84,0),.061,.038,3683896);for(let p=0;p<6;p++){let d=x=>l(0,.8+.24*ce(x*N/12),.15*W(x*N/12));s(d(p),d(p+1),.014,3683896)}for(let p of[-1,1])s(l(p*.34,.6,.16*p),l(p*.34,.74,.16*p),.073,15983294);let v=p=>i(-16.55,2.83+.37*p-3.42*p*(1-p),-16.1+7.25*p);for(let p=0;p<14;p++)if(s(v(p/14),v((p+1)/14),.012,3683896),p%2){let[d,x,h]=v(p/14);s([d,x,h],[d,x-.11,h],.039,3683896),e.pole([d,x-.11,h],[d,x-.29,h],.066,.09,16770740,7,!0)}}function tr({root:e,low:t,light:o,camera:n},i){let a=new O,s=new O;for(let[f,c,l,v]of[[-20,-22,1.35,11954736],[-20,3,1.92,5400154]]){i(f,c,2.32,2.47,.83,l,.58);let p=(x,h,g)=>{let y=f+x*W(l)-g*ce(l),b=c+x*ce(l)+g*W(l);return[y,L(y,b)+h,b]},d=(x,h)=>p(x*1.6,1.85-1.98*Bt(x)-.18*(1-h*h)*(1-x*x),h*1.68);for(let x of[-1,1]){a.patch(10,t?8:14,(h,g)=>{let y=x*h,b=g*2-1,M=d(y,b);M[1]+=.038*W(3*b*Math.PI)*(1-h)*h*4,a.v(...M,K(v,14728835,.22+.09*W(3*b*Math.PI),.75+.22*g))}),s.pole(d(0,x),p(.11,-.08,x*2.27),.01,.009,15194301,4),s.pole(d(0,x),p(0,-.2,x*1.67),.03,.029,3483929,6),a.patch(6,6,(h,g)=>{a.v(...p((h-.5)*g*3.17,1.85-2.08*g,x*1.655),Bt(h-.5)<.34?3286834:v)});for(let h=-1;h<=1;h++){let g=d(x,h),y=p(x*1.93,-.15,h*1.91);s.pole(g,y,.012,.006,11572325,4),s.pole(d(0,h),g,.021,.022,7358777,4)}}s.pole(d(0,-1),d(0,1),.03,.03,4536362)}er(a,s,t,i);let r=s.mesh(e,"캠프 · 폴과 당김줄",void 0,!0),u=new Ie({vertexColors:!0,side:fe,roughness:.93,emissive:16742443});u.customProgramCacheKey=()=>"motosu-camp-1",u.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float lamp = smoothstep(.88,.99,vColor.r);
      totalEmissiveRadiance *= mix(.18+1.38*vColor.r,9.,lamp);`)};let m=a.mesh(e,"호숫가 · 천막의 솔기",u,!0);return()=>{let f=n?Ft(n.position.x+20,n.position.z+10):0;r.visible=m.visible=f<(t?125:195)+(r.visible?12:0),u.emissiveIntensity=.012+.14*_(.07,-.08,o.sun.y)}}function or({root:e}){let t=[];for(let o=0;o<2;o++){let n=new Lt,i=new O,a=new O,s=(u,m,f,c,l,v,p)=>i.patch(12,8,(d,x)=>{let h=N*d,g=Math.PI*(x-.5);i.v(u+c*W(h)*W(g),m+l*ce(g),f+v*ce(h)*W(g),p)});s(0,.06,0,.135,.115,.266,2896953),s(0,.178,.152,.077,.097,.083,1185563),i.pole([0,.183,.202],[0,.159,.296],.043,.009,14998195,6),i.pole([0,.04,-.205],[0,.158,-.29],.057,.002,2435116),i.mesh(n,"물닭").userData.noHorizon=!0;for(let u=0;u<4;u++)a.patch(32,1,(m,f)=>{let c=(m-.5)*4.85,l=.15+u*.09+f*(.012+.009*W(8*c));a.v(l*ce(c),.018+u*.001,-u*.34+l*(W(c)-.88)-.68*Bt(c/2)**3,12903906)});let r=a.mesh(n,"수면의 잔금",new Fe({transparent:!0,vertexColors:!0,opacity:.36,side:fe,depthWrite:!1}));r.userData.noHorizon=!0,e.add(n),t.push(n)}return o=>t.forEach((n,i)=>{let a=.036*o-i*.18;n.position.set(18+i*2.28+4.4*ce(a),-.9+.013*ce(o*2.1+i),6+7*ce(a-.9)),n.rotation.set(.058*ce(o*2+i),Math.atan2(4.4*W(a),7*W(a-.9)),.055*W(2.3*o+i))})}function rr(){let e,t="호수길 산책";function o(n,i){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="motosuTrail",e.setAttribute("aria-label","모토스호 · 물가와 전망길"),e.style.cssText="background:#122332;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">모토스호 · 물가와 전망길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">솔숲 위 갈림길과 호반 합류길 사이에서 숲길과 물가 샛길이 갈라져요. 직접 움직이면 안내가 멈춰요.</p>';let a=i.z>=H-.1?12:i.z<=V+.1?16:null;function s(r,u=!1){let m=document.createElement("button"),f=u?{...Se[r],via:"spur"}:Se[r];if(m.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",f){u?(m.dataset.loop="spur",m.textContent=r===12?"물가 샛길로 솔숲 위까지":"자갈만으로 내려가 호반까지",m.style.background="#20545a"):(m.dataset.stop=r,m.textContent=f.title);let c=document.createElement("span");c.style.cssText="flex:none;color:#acdcea;font-variant-numeric:tabular-nums";let l=ut(i,f).reduce((v,p,d,x)=>v+Ft(p.x-(x[d-1]||i).x,p.z-(x[d-1]||i).z),0);c.textContent=l<.15?"현재 위치":`${Math.round(l)} m`,m.append(c)}else m.textContent="닫기";m.onclick=()=>{e.close(),f&&n.walk(f)},e.append(m)}a!==null&&s(a,!0);for(let[r,u]of[["물가 샛길",[14,15,13]],["솔숲 전망길",[12,16,7,1,6,0]],["첫해와 야영지",[3,2,8,9,11]],["남쪽 호반",[4,10,5]]]){let m=document.createElement("h3");m.style.cssText="font-size:13px;margin:16px 0 6px;color:#e4c59d",m.textContent=r,e.append(m);for(let f of u)s(f)}s(-1),document.body.append(e),e.showModal()}return{label:t,route:ut,open:o,outlook:n=>Se.find((i,a)=>a!==3&&Ft(n.x-i.x,n.z-i.z)<1.3),dispose(){e?.remove()}}}function no(e){let t=ro(e.low),o=[jt(e),Ht(e),oo(e,t),$t(e),Wt(e),Kt(e)].filter(c=>typeof c=="function"),n=tr(e,t.shade),i=or(e),a=rr();n(),i(0);let s,r=e.scene.children.find(c=>c.isDirectionalLight&&c.castShadow),u=r?.target.position.clone(),m=new ue;function f(c,l,v){r&&(m.set(c,l,v).sub(r.target.position),m.lengthSq()!==0&&(r.target.position.add(m),r.position.add(m),e.renderer.shadowMap.needsUpdate=!0))}return{height:L,nav:zt,trail:a,offset:4.2,replayFrame:{pitch:0,fov:22.8},photo:Se[2],tick(c){let{x:l,y:v,z:p}=e.camera.position;f(Math.round(l/10)*10,Math.round(v/10)*10,Math.round(p/10)*10),s===void 0&&(s=e.camera.far,e.camera.far=34e3,e.camera.updateProjectionMatrix()),n(),i(c.t);for(let d of o)d(c)},dispose(){s!==void 0&&(e.camera.far=s,e.camera.updateProjectionMatrix()),u&&f(u.x,u.y,u.z),a.dispose()}}}worldResult=no(worldContext);worldResult.schedule={dawn:1798752647696,rise:1798754087696,contact:1798755921333,full:1798756210604,end:1798757007888};
return worldResult}
