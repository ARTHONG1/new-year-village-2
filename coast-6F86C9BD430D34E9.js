/*motosu*/export function build(worldContext){let worldResult;
var ao=Object.defineProperty;var io=(e,t,o)=>t in e?ao(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Pe=(e,t,o)=>io(e,typeof t!="symbol"?t+"":t,o);var Se=z("BufferAttribute"),Ce=z("BufferGeometry");var qe=z("Color");var Ft=z("DataTexture");var pe=z("DoubleSide");var At=z("Float32BufferAttribute");var Gt=z("Group");var Rt=z("LinearFilter");var Lt=z("LinearMipmapLinearFilter");var Me=z("Mesh");var Te=z("MeshLambertMaterial");var Ee=z("MeshStandardMaterial");var kt=z("RepeatWrapping");var je=z("ShaderMaterial");var Dt=z("Vector2"),le=z("Vector3");function z(e){return worldContext.T[e]}var de=Math.PI/180,P=2*Math.PI,L=(e,t,o)=>e+o*(t-e),Ie=e=>Math.max(0,Math.min(e,1)),ge=e=>Math.exp(-e*e);function B(e,t,o){let n=Ie((o-e)/(t-e));return n*n*(3-2*n)}function te(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:L(t[o-1],t[o+1],Ie((e-t[o-2])/(t[o]-t[o-2])))}function E(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function He(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),n=Math.imul(o^o>>>14,2146121005);return(Math.imul(n^n>>>15,2221713035)>>>0)/2147483648-1}function G(e,t){let o=Math.floor(e),n=Math.floor(t),c=B(o,o+1,e),i=B(n,n+1,t);return L(L(He(o,n),He(o+1,n),c),L(He(o,n+1),He(o+1,n+1),c),i)}var $=(e,t=e,o=0,n=1)=>new qe(e).lerp(new qe(t),Ie(o)).multiplyScalar(n),N=class{constructor(){Pe(this,"p",[]);Pe(this,"c",[]);Pe(this,"f",[]);Pe(this,"data",[])}v(t,o,n,c,i){let s=this.p.length/3;return this.p.push(t,o,n),typeof c=="number"&&(c=new qe(c)),this.c.push(c.r,c.g,c.b),i!==void 0&&this.data.push(i),s}patch(t,o,n,c=!1){let i=t+1;for(let s=0;s<=o;s++)for(let r=0;r<=t;r++){if(n(r/t,s/o,r,s),!r||!s)continue;let u=this.p.length/3-1,l=u-(c?1:i),f=u-(c?i:1);this.f.push(u,l,f,l,u-i-1,f)}}pole(t,o,n,c,i,s=5,r=!1){let u=new le(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),l=Math.abs(u.z)<.91?new le(0,0,1):new le(1,0,0);l.cross(u).normalize();let f=new le().crossVectors(u,l),a=this.p.length/3;for(let p=0;p<s;p++){let x=P*p/s,m=Math.cos(x),d=Math.sin(x),h=l.x*m+f.x*d,g=l.y*m+f.y*d,v=l.z*m+f.z*d,y=this.v(t[0]+h*n,t[1]+g*n,t[2]+v*n,i);this.v(o[0]+h*c,o[1]+g*c,o[2]+v*c,i);let b=a+2*((p+1)%s);this.f.push(y,b,y+1),c>0&&this.f.push(b,b+1,y+1),r&&p>0&&p+1<s&&this.f.push(a,b,y,a+1,y+1,b+1)}}mesh(t,o,n,c=!1){let i=new Ce,s=(l,f,a)=>i.setAttribute(l,new At(f,a));s("position",this.p,3),s("color",this.c,3),this.data.length&&s("field",this.data,1),i.setIndex(this.f),i.computeVertexNormals();let r=i.attributes.normal;for(let l=0;l<r.count;l++)r.getX(l)===0&&r.getY(l)===0&&r.getZ(l)===0&&r.setXYZ(l,0,1,0);let u=new Me(i,n??new Te({vertexColors:!0,side:pe}));return u.name=o,u.receiveShadow=u.castShadow=c,t.add(u),u}},co=`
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
`;function Be(e,t,{field:o=!1,surface:n="",motion:c="",uniforms:i={},declarations:s=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=r=>{Object.assign(r.uniforms,i);let u=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${s}
`;r.vertexShader=u+(o?`attribute float field;
`:"")+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${c}`),r.fragmentShader=u+co+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${n}`)},e}var{max:fe,min:Fe,sin:Y,cos:Ve,abs:it}=Math,ve=e=>(e=Fe(1,fe(0,e)),e*e*(3-2*e)),We=e=>ve((-e-60)/260),k=e=>8-.32*e+3*Y(.049*e)+1.1*Y(.14*e);function X(e){let t=We(e);return k(e)-8-174*t+1.4*Y(e*.063)+t*(6*Y(e*.086)+3*Ve(e*.149))}var po=e=>ve(1-it(e)/38),Z=e=>X(e)-8.5-5.6*po(e)+3.6*We(e)-1.3*Ve(.092*e),ue=e=>Fe(k(e)-.55,X(e)+8.2-3.4*We(e)+.95*Y(.084*e)),q=-184,j=-69,lo=e=>ve((e-q)/57)*ve((j-e)/22);function Q(e){let t=X(e);return t+lo(e)*(k(e)-4.2-.53*Y((e+116)*.21)-t)}var Et=e=>4.15+.58*Ve(e*.23),xe=e=>Q(e)-Et(e),oe=e=>e<=q||e>=j?ue(e):fe(ue(e),Fe(k(e)-.55,Q(e)+Et(e))),re=e=>e<=q||e>=j?0:fe(0,xe(e)-ue(e)),_e=(e,t)=>e>ue(t)+1e-7;function R(e,t){let o=k(t)-e;if(o<=0)return-.9+o*(.125+.014*Y(t*.35)*Y(o*.71));let n=ve((o-14)/54),c=X(t),i=We(t),s=e-c,r=-.9+.1125*o+.093*fe(0,o-14)*n,u=i*ve(1-it(s)/11),l=.043*Y(e*.7+.21*t)*Ve(t*.36)+.028*Y(.49*t-.23*e)+n*(.43*Y(t*.18+e*.072)+.19*Y(.55*e+.19*t));return r+(l*(1-u)+.12*s*u)*ve(o/4)}function It(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&t>=-310&&t<=250&&e>=Z(t)-1e-7&&(!_e(e,t)||e>=xe(t)-1e-7&&e<=oe(t)+1e-7)}var Pt=e=>fe(-310,Fe(250,e));function fo(e,t,o){let n=fe(1,Math.ceil(Math.hypot(t,o)/.13));t/=n,o/=n;for(let c=0;c<n;c++){let i=e.x+t,s=Pt(e.z+o),r=re(s)>0,u=r&&_e(e.x,e.z),l=u?xe:Z,f=r&&!u?ue:oe;if(i<l(s)||i>f(s)){let a=i<l(s)?l:f,p=(a(e.z+.05)-a(e.z-.05))*10;s=Pt(e.z+(o+p*(i-a(e.z)))/(1+p*p)),i=a(s),re(s)>0&&re(e.z)>0&&(i=_e(e.x,e.z)?fe(i,xe(s)):Fe(i,ue(s)))}e.x=i,e.z=s}}function Nt(e,t,o,n){let c=Math.ceil(Math.hypot(o,n)/.12);for(let i=1;i<=c;i++)if(!It(e+o*i/c,t+n*i/c))return(i-1)/c;return 1}var zt={valid:It,move:fo,sight:Nt},ye=[[-307,"북쪽 소나무 전망등",131.3,-1.4,28],[-196,"숲 위의 설선",131.5,5.3,14],[7.9,"잔물결 속 거꾸로 후지",131.4,-1.6,26,2.8],[0,"북서안 첫해",128,0,24,0],[75,"남쪽 자갈톱",132,-1,26],[247,"호반 끝 곶",127.9,.1,25],[-257,"높은 물안개길",124,-2.4,33],[-96,"솔숲 오르막",132,.1,26],[24,"얕은 물가",111,-19,43,k(24)-1.3],[-10,"솔밭 야영지",261,2,54,-6],[165,"건너편 산자락",145,.2,16],[-46,"아침 호숫길",125,-1,32],[q,"솔숲 위 갈림길",131.5,-1,34],[-139,"솔향 내리막",131,-4,39,Q(-139)],[-116,"자갈만 · 역후지",131.5,-1,28,Q(-116)],[-95,"물결 닿는 돌밭",111,-16,42,k(-95)-1.55],[j,"호반 합류길",132,-1,34]].map(([e,t,o,n,c,i=X(e)])=>({x:i,z:e,title:t,az:o,pitch:n,fov:c,first:!0}));function ct(e,t){let o=e.z,n=t.z,c=[],i=re(o)>0?_e(e.x,o):re(n)>0&&_e(t.x,n)&&o>q&&o<j,s=re(n)>0?_e(t.x,n):i&&n>q&&n<j;if(!t.via&&Math.hypot(t.x-e.x,n-o)<6&&Nt(e.x,o,t.x-e.x,n-o)===1)return[t];function r(u,l,f){let a=fe(1,Math.ceil(it(l-u)/(f===Q?1.1:3)));for(let p=0;p<=a;p++){let x=u+(l-u)*p/a,m=f(x),d=c.at(-1)||e;Math.hypot(d.x-m,d.z-x)>.04&&c.push({x:m,z:x})}}if(i!==s){let u=o+n<q+j?q:j;r(o,u,i?Q:X),r(u,n,s?Q:X)}else if(t.via==="spur"&&!i&&Fe(o,n)<=q+.1&&fe(o,n)>=j-.1){let[u,l]=o<n?[q,j]:[j,q];r(o,u,X),r(u,l,Q),r(l,n,X)}else r(o,n,i?Q:X);return c.length&&Math.hypot(c.at(-1).x-t.x,c.at(-1).z-n)<.07&&c.pop(),[...c,t]}var{sin:Ae,cos:Ke,abs:pt,PI:lt}=Math,Ze=131.26*de,Xe=18730,ft=Ae(Ze),ut=-Ke(Ze),Ut=132.362289433*de,Qe=18575.876,Ot=Qe*Ae(Ut-Ze),qt=Xe-Qe*Ke(Ut-Ze),Ge=Math.hypot(Ot,qt),xt=Math.atan2(Ot,qt),uo=[0,3531,122,3543,207,3570,277,3619,345,3698,Ge,3720,455,3687,650,3575,900,3418,1300,3172,1830,2890,2190,2704,2800,2462,3400,2260,4050,2053,5150,1783,6350,1570,8100,1355,10300,1180,12250,1045,14200,852],xo=[0,0,.05,262,.1,Ge,.15,528,.35,1420,.6,3210,.8,6e3,1,14200],mo=[-lt,3691,-2.67,3729,-2.34,3708,-1.99,3737,-1.51,3711,-1.25,3734,-1.04,3709,-.79,3723,-.52,3695,-.29,3707,.03,3678,.26,3712,.53,3699,.81,3725,.95,3716,xt,3776,1.29,3740,1.53,3712,1.88,3739,2.42,3696,2.86,3717,lt,3691],ho=[[-2.14,.055,53,.08],[-1.71,.043,44,-.04],[-1.45,.033,36,.05],[-1.19,.052,58,-.09],[-.91,.037,48,.06],[-.74,.026,35,-.08],[-.56,.067,64,.07],[-.36,.031,47,.04],[-.206,.052,68,-.09],[.045,.078,83,.071],[.25,.039,52,-.04],[.41,.042,57,.067],[.69,.067,121,-.08],[.87,.04,66,.061],[1.12,.053,57,-.05],[1.34,.039,39,.055],[1.63,.059,59,-.08],[2.27,.043,56,.06]];function go(){let e=E(3776);return ho.map(([t,o,n,c])=>({az:t,width:o,depth:n,drift:c,forks:Array.from({length:4},(i,s)=>({join:1.3+.91*s+e()*.72,reach:(.075+.1*e())*(s%2?1:-1),span:.75+e()*.91}))}))}function vo(e){let t=go(),o=e?288:480,n=e?80:120,c=[0,0,.25,xt,.375,1.87,.5,lt],i=1+o*n,s=new Float32Array(i*3),r=new Float32Array(i*4),u=new Uint16Array(3*o*(n*2-1)),l=0;for(let a=0;a<o;a++){let p=a/o-.5,x=Math.sign(p)*te(pt(p),c),m=Ae(x),d=Ke(x),h=G(12*m,12*d),g=ge((x-xt)/.13),v=(1-g)*(19*Ae(3*x+.3)+11*h+6*G(21*m,21*d)),y=te(x,mo)+(1-g)*(11*h+6*G(32*m,32*d)),b=t.filter(S=>pt(S.az-x)<.57);for(let S=a?1:0;S<=n;S++){let T=S?1+(S-1)*o+a:0,C=te(S/n,xo),M=C*.001,_=M*m,w=M*d,F=B(170,Ge,C)*B(790,Ge,C),A=B(425,1020,C)*B(8900,4150,C),D=B(630,5300,C)*B(14200,1e4,C),ee=B(.57,5.1,M),O=x+.027*G(_*1.26,w*1.26)+.011*G(_*3.9,w*3.9),I=0;if(A>0)for(let De of b){let st=O-De.az-ee*De.drift;if(pt(st)>.33)continue;let Bt=De.width*(.71+.35*B(.8,3.2,M)),_t=ge(st/Bt);for(let at of De.forks){let be=(at.join-M)/at.span;be>0&&be<1&&(_t+=.64*ge((st-at.reach*be)/(Bt*(.56-.31*be)))*B(0,.18,be)*B(1,.67,be))}I+=De.depth*_t}I*=A*(1+.23*G(3*_,3*w));let K=Ae(O),ae=Ke(O),Le=G(25*K+.8*M,25*ae-.39*M),ke=.72*Le+.51*G(62*K+Le,62*ae+1.31*M)+.24*G(8*_,8*w),ot=ge((O-.66)/.139),ie=C+v*B(0,Ge,C)*B(1600,Ge,C),ce=Xe-ie*d,Oe=ie*m,ro=-123*m+53*Ae(4*x+.22*M)+74*G(.62*_,.62*w),no=51*ge((x+1.21)/.56)*ge((M-2.84)/1.37),so=11*G(12*_,12*w)+15*G(3.3*_,3.3*w),rt=te(C,uo)+F*(y-3720)+D*ro+A*(43*ke+so-no)-I+26*D*G(1.9*_,1.9*w);s[3*T]=ce*ft-Oe*ut,s[3*T+1]=rt-900.9-23.47*(ce*ce+Oe*Oe)/(Qe*Qe),s[3*T+2]=ce*ut+Oe*ft;let wt=Ie(I/85);if(r[4*T]=(rt-2750)/665-.24*m-.52*ot+1.13*wt-.72*ke-.51*F*Math.max(0,h)+.19*G(5*_,5*w),r[4*T+1]=ke,r[4*T+2]=wt,r[4*T+3]=rt,!S)continue;let nt=a===o-1?T+1-o:T+1;u[l++]=S===1?0:T-o,u[l++]=T,u[l++]=nt,S>1&&(u[l++]=T-o,u[l++]=nt,u[l++]=nt-o)}}let f=new Ce;return f.setAttribute("position",new Se(s,3)),f.setAttribute("strata",new Se(r,4)),f.setIndex(new Se(u,1)),f.computeVertexNormals(),f}var yo=`
  attribute vec4 strata;
  varying vec4 field;
  varying vec3 point, slope;
  void main(){
    field = strata;
    slope = normal;
    point = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,bo=`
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
`;function jt({root:e,low:t,light:o}){let n=new je({vertexShader:yo,fragmentShader:bo,fog:!1,uniforms:{vent:{value:new Dt(ft*Xe,ut*Xe)},sunlight:{value:o.sun},solarRGB:o.solarRGB}}),c=new Me(vo(t),n);return c.name="Fuji",e.add(c),c}var{abs:mt,min:ht,max:dt,sin:Ht,cos:So,tan:Co,floor:$e}=Math,Mo=[18,473,27,633,34,755,46,1210,62,1650,73,2020,83,2210,92,2650,99,3020,110,3380,118,3470,124,3370,131,3310,141,3160,152,2870,161,2420,170,1910,181,1520,190,1010,198,473],To=[18,22,26,21,33,17,38,18.4,52,12.6,59,13.4,68,8.3,74,9.1,80,6.5,86,5.9,92,3.4,97,2.15,102,1.37,108,1.68,111,1.46,116,2.04,120,1.54,127,1.24,131,1.32,134,1.09,138,1.57,141,1.84,145,3.57,150,5.1,156,8.7,163,10.5,169,13.9,176,12.1,184,15.7,192,11.6,201,14.1,218,22.5,226,19.3,237,21.2,248,28,253,26.7,265,31.5,279,27.4,292,24,302,25.6,311,30.4,324,32.6,336,26,352,29.1,367,23.3,378,22];function wo(e,t){e===378&&(e=18);let o=Ht(e*de),n=-So(e*de),c=e>198,i=c?ht(450/mt(n),168/dt(.001,-o)):te(e,Mo),s=G(9*o,9*n)+.36*G(31*o,31*n)+.14*G(86*o,86*n),r=i*(1+(c?0:.042*s*B(0,16,ht(e-18,198-e)))),u=1840+302*s+270*G(5*o,5*n),l=te(e,To),f=0;if(t==="lava")r-=310+157*s+85*Ht(.52*e),u=565+104*s,l=te(e,[91,0,98,.93,103,.48,112,.76,118,.54,122,.66,129,.39,134,.56,138,.48,145,.89,151,1.22,156,0]);else if(t){let p=t==="north",x=p?B(35,64,e)*B(108,92,e):B(136,154,e)*B(192,169,e);r*=1-x*(.465+.109*G(o*7+3,n*7)+.034*s),u=690+127*s,l=p?te(e,[35,0,45,9.2,58,7.85,63,8.6,71,5.8,78,5.16,87,2.9,93,1.66,101,.84,108,0]):te(e,[136,0,141,.77,146,1.39,151,2.75,158,4.16,165,7.56,171,8.75,179,7.2,185,8.5,192,0])}else f=B(100,80,e)+B(144,164,e);let a=.6+.095*G(o*12+5,n*12)+.038*s;return p=>{let x=r+u*p,m=x*o,d=x*n,h=G(23*o+p*2,23*n-p*2)+.41*G(54*o-3*p,54*n+p),g=G(113*o+h*2,113*n+p*5)+.48*G(m*.024,d*.024),v=B(-.018,a,p+.048*h)*B(1.05,a,p+.022*g),y=B(0,.19,p)*(.13+.075*f)*B(1,.46,p),b=ht(1.23,1+.091*h+.047*g+.046*s),S=Co(de*l)*x*b*(v+(1-v)*y),T=t?B(0,.44,l):1,C=-.9+S-7+B(0,.12,p)*(t==="lava"?8:10)*T;if(!t&&(e<53||e>170)){let _=dt((-m-168)/76,(mt(d)-450)/57),w=B(0,1,dt((-m-217)/440,(mt(d)-490)/410));C=L(R(m,d)-6*B(1,0,_),C,w)}let M=G(m*.006,d*.006)+.37*G(m*.032,d*.032);return{x:m,y:C,z:d,stand:M,shade:.85+.16*h+.095*g+.09*M}}}var Bo=`
  attribute float field;
  varying vec3 place, slope, grove;
  varying float span;
  void main(){
    place = (modelMatrix*vec4(position,1.)).xyz;
    slope = mat3(modelMatrix)*normal;
    grove = color;
    span = field;
    gl_Position = projectionMatrix*viewMatrix*vec4(place,1.);
  }`,_o=`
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
  }`;function Fo(e,t,o,n,c,i,s){let r=e.p,u=e.c;for(let l=0;l<c;l++){let f=$e(i()*o),p=6*((l%4?$e((s?i()**1.8:i())*n*.86):$e(n*(.54+.27*i())))*o+f)+(i()<.5?0:3),x=3*e.f[p],m=3*e.f[p+1],d=3*e.f[p+2],h=i(),g=i()*(1-h),v=(I,K)=>I[x+K]*(1-h-g)+I[m+K]*h+I[d+K]*g,y=v(r,0),b=v(r,1),S=v(r,2);if(b<-.9+1.2)continue;let T=Math.hypot(y,S),C=y/T,M=S/T,_=v(u,0)+.44*(i()-.5),w=(7+11*i()+4*i())*(s?1.1:1),F=(.19+.19*i()+.12*_)*w*(s?1.19:1),A=(i()-.5)*F*.48,D={r:_,g:v(u,1)*(.71+.55*i()),b:1},ee=t.v(y+A,b+w,S+.33*A,D,0);D.b=0;let O=(I,K)=>{let ae=t.v(y-I*F,b-.32*w,S-K*F,D,-1);t.v(y+I*F,b-.32*w,S+K*F,D,1),t.f.push(ee,ae,ae+1)};O(M,-C),s&&O(C,M)}}function Vt({root:e,low:t,light:o}){let n=E(2851),c=u=>new je({uniforms:{sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:u?{CROWNS:1}:{},vertexShader:Bo,fragmentShader:_o,vertexColors:!0,fog:!1,side:pe}),i=c(!1),s=c(!0);function r(u,l,f,a,p,x="",m=!1){let d=x?t?6:9:t?11:16,h=new N,g=new N,v=Array.from({length:a+1},(y,b)=>wo(L(l,f,b/a),x));h.patch(a,d,(y,b,S)=>{let{x:T,y:C,z:M,stand:_,shade:w}=v[S](b**1.38);h.v(T,C,M,{r:.43+.43*_,g:w,b:0},0)},!0),Fo(h,g,a,d,$e(p*(t?.47:1)/(m?2:1)),n,m),h.mesh(e,u,i),g.mesh(e,u+" · 수관",s)}r("북쪽 분수령",18,94,t?84:132,3550),r("용암대지 뒤 구릉",94,154,t?98:166,3400),r("남쪽 분수령",154,198,t?56:90,2800);for(let u=0;u<3;u++)r("서안 산림 "+(u+1),198+u*60,258+u*60,t?50:80,3100,"",!0);r("북안 곶",35,108,t?64:116,4500,"north"),r("남안 곶",136,192,t?64:116,4400,"south"),r("아오키가하라",91,156,t?88:172,6400,"lava")}function Ao(e,t){let o=t?320:480,n=new e.PlaneGeometry(1,1,3,o+2).rotateX(-Math.PI/2),{position:c,uv:i}=n.attributes;for(let s=0;s<=o+2;s++){let r=s===0?-4800:s===o+2?4800:-350+640*(s-1)/o,u=k(r),l=[-4800,u-5,u+40,4800];for(let f=0;f<4;f++)c.setXYZ(4*s+f,l[f],0,r),i.setXY(4*s+f,f<2?-5:40,0)}return n}var Go=`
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
`,Ro=`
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
`;function Wt(e){let t=e.water(-.9,{color:1130835,wave:.1,foam:!1});return t.geometry.dispose(),t.geometry=Ao(e.T,e.low),t.material.vertexShader=Go,t.material.fragmentShader=Ro,t}var Lo=`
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
  }`,ko=`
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
  }`;function Kt({T:e,root:t,light:o,low:n}){let c=E(1836348277),i=[],s=[],r=[],u=[],l=n?10:16;function f(m,d,h,g,v,y,b){for(let S=0;S<h;++S){let T=m+d*(S+.36*(c()-.5)),C=k(T)+g*(.84+.32*c()),M=d*(.86+.64*c()),_=-.32+.24*(c()-.5),w=80*c(),F=.74+.5*c(),A=-.9+v*(.72+.65*c()),D=y*(.65+.56*c()),ee=b*(.74+.26*c());for(let O=0;O<=l;++O){let I=2*O/l-1,K=I*M*.5,ae=K/(4.6*y),Le=Math.sin(w+ae*.84),ke=A+D*(.07*Le+.23*I*I),ot=D*(1-.69*I*I)*(.88+.12*Math.cos(w+ae*1.73)),ie=i.length/3;for(let ce=0;ce<=1;++ce)i.push(C+_*K+1.2*Le,ke+ce*ot,T+K),s.push(I,ce),r.push(ae,w,ee,F);O&&u.push(ie-2,ie,ie-1,ie-1,ie,ie+1)}}}f(-272,106,8,312,.55,4.1,.098),f(-308,62,13,151,.26,2.3,.135),f(-314,34,21,68,.14,1.23,.148);let a=new e.BufferGeometry;a.setAttribute("position",new e.Float32BufferAttribute(i,3)),a.setAttribute("uv",new e.Float32BufferAttribute(s,2)),a.setAttribute("plume",new e.Float32BufferAttribute(r,4)),a.setIndex(u),a.computeBoundingSphere(),a.boundingSphere.radius+=1.5;let p=new e.ShaderMaterial({uniforms:{seconds:o.clock,sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:n?{LIGHT_MIST:1}:{},vertexShader:Lo,fragmentShader:ko,transparent:!0,depthWrite:!1}),x=new e.Mesh(a,p);x.name="모토스호 · 물안개",x.userData.noHorizon=!0,x.renderOrder=1,t.add(x)}var Ye=1297371989,{sin:U,cos:W,abs:gt,min:Je,max:et}=Math,V=([e,t,o],n,c,i)=>[e+c*W(n),t+i,o+c*U(n)],Ne=(e,t)=>e>-30&&e<-12&&t>-32&&t<13;function Do(e){let t=()=>new Te({side:pe,vertexColors:!0}),o=Be(t(),"motosu-pine-rind-1",{surface:`
      vec2 rind = vStoneP.xz*vec2(10.,12.) + vStoneP.y*vec2(.65,-.38);
      rind += vec2(.52,-.47)*grit(rind*.58 + vStoneP.y*1.9);
      float split = min(abs(grit(rind)),abs(grit(rind.yx*.76 + vStoneP.y*2.6)));
      float closeUp = 1.-smoothstep(.18,.98,max(length(dFdx(rind)),length(dFdy(rind))));
      float scale = smoothstep(.01,.087,split);
      diffuseColor.rgb *= 1. + closeUp*(scale*.69-.47) + .52*grit(rind*3.3 + vStoneP.y*4.);
      diffuseColor.rgb += vec3(.072,.033,.014)*closeUp*scale*max(0.,grit(rind*.31 + vStoneP.y));`}),n={field:!0,declarations:"uniform float lakeWind; uniform vec3 winterSun;",uniforms:{lakeWind:e?.clock??{value:0},winterSun:{value:e?.sun??new le(0,1,0)}},motion:`
      float gust = sin(lakeWind*1.91 - dot(position.xz,vec2(.56,.37)))
                 + .39*sin(lakeWind*3.13 + position.z*1.72 - position.x);
      transformed.xz += vec2(.069,.041)*gust*vField*vField;`},c=Be(t(),"motosu-pine-spindles-1",{...n,surface:`
      vec2 twig = vStoneP.xz + vec2(.42,-.26)*vStoneP.y;
      float scales = grit(7.*twig);
      float filaments = grit(vec2(dot(twig,vec2(22.,-32.)),vStoneP.y*8.+twig.y*4.));
      if (vField > .97 + .62*scales + .65*filaments) discard;
      diffuseColor.rgb *= 1. + scales*.75 + filaments*.84;
      float wash = smoothstep(-.115,.08,winterSun.y) * smoothstep(.13,.86,vField);
      diffuseColor.rgb += vec3(.039,.024,.006)*wash;`}),i=Be(t(),"motosu-pine-straw-1",{...n,surface:`
      float awns = grit(vec2(dot(vStoneP.xz,vec2(43.,-55.)),vStoneP.y*16.));
      diffuseColor.rgb *= 1. + .7*awns;
      float lit = max(0.,dot(normalize(vStoneP-cameraPosition),winterSun));
      diffuseColor.rgb += vec3(.31,.161,.045)*lit*lit*smoothstep(-.1,.06,winterSun.y)*vField;`});return{wood:o,needles:c,straw:i}}function Po(e,t,o,n,c){let i=c()*P,s=[];for(let r=0;r<n;r++)s.push(.82+.37*c());for(let r=0;r<t.length;r++){let[u,l,f]=t[r],a=r/(t.length-1);for(let p=0;p<n;p++){let x=i+p*P/n+.52*a+.08*c(),m=o*s[p]*(r===0?1.69:1.05-.96*a)*(.93+.14*c()),d=$(3747113,9721657,a*.82+.18*c(),s[p]*(r?1:.58)),h=e.v(u+W(x)*m,l,f+U(x)*m,d);if(!r)continue;let g=p+1===n?h+1-n:h+1;e.f.push(h-n,h,g,g,g-n,h-n)}}}function ze(e,t,o,n,c,i,s,r,u){let[l,f,a]=o,p=W(n),x=U(n),m=(r()-.47)*.47,d=$(3426103,8029259,s,.76+.46*r()),h=[l-.15*c*p,f+.38*c,a-.15*c*x];u&&u.pole(o,h,.038*c,0,5849137,3);let g=e.v(...h,d,.09),v=$(1124386,3361847,s),y=r()*P;for(let b=0;b<i;b++){let S=y+b*P/i,T=c*(.7+.58*r()),C=T*W(S),M=T*U(S)*.72,_=l+C*p-M*x,w=a+C*x+M*p,F=f+c*(.22*r()-.14)+m*C,A=e.v(_,F,w,v,.93),D=b===i-1?g+1:A+(t&&b%2===0?3:1);if(e.f.push(g,D,A),t&&b%2===0){let ee=e.v(_+.29*(_-l),F+(.18+.36*r())*c,w+.29*(w-a),d,.96),O=e.v(L(l,_,.58),L(f,F,.63),L(a,w,.58),v,.28);t.push(O,ee,A,O,D,ee)}}}function Qt({wood:e,leaf:t,fringe:o,low:n},c,i,s,r,u){let l=R(c,i),f=s*(.016+.009*r()),a=r()*1.6-.32,p=s*(.045+.185*r()),x=s*(r()-.5)*.17,m=r()*P,d=[];for(let v of[0,.052,.23,.39,.53,.67,.8,.915,1]){let y=v*p+U(v*6.2)*x,b=v?s*(r()-.5)*.051:0;d.push([c+W(a)*y-U(a)*b,l+(v?s*v:-.24),i+U(a)*y+W(a)*b])}Po(e,d,f,n?4:8,r);for(let v=0;v<(n?2:5);v++){let y=V([c,l,i],m+v*2.4,f*(2.6+3.4*r()),0);y[1]=R(y[0],y[2])-.06,e.pole([c,l+f*1.7,i],y,f*.67,0,4601129,n?3:4)}let h=r()*.66,g=s*(.19+.115*r());for(let v=2;v<8;v++){let y=m+2.4*v+r()*.79,b=d[v],S=u||v===2&&r()<.74||v===3&&r()<.22,T=g*(1.13-v*.074)*(.75+.53*r())*(1+.21*W(y-a))*(S?.61:1),C=V(b,y,T*.56,s*(.054*r()-.026)),M=V(C,y+r()-.45,T*.51,s*(.033+r()*.067)),_=S?7098689:4994864,w=f*(.62-.055*v);if(e.pole(b,C,w,w*.62,_,n?3:4),e.pole(C,M,w*.67,0,_,3),S)continue;let F=g*(.26+.18*r())*(1.13-v*.042);ze(t,o,M,y,F*1.23,n?7:11,h+.035*v,r,e);for(let A=0;A<(n?1:2);A++){let D=y+(A?-1:1)*(.76+.78*r()),ee=V(C,D,.38*T,s*(.035+r()*.072));e.pole(C,ee,w*.52,0,_,3),ze(t,n?null:o,ee,D,F,n?6:8,h+.027*v,r,e)}}u||(ze(t,o,d[8],a,g*.42,n?8:11,h+.32,r,e),n||ze(t,o,d[7],a+2,g*.52,9,h+.24,r,e))}function vt({wood:e,leaf:t,low:o},n,c,i,s){let r=[n,R(n,c)-.38,c],u=s()*P,l=s()*.58,f=V(r,u,i*s()*.12,i),a=o?5:7;e.pole(r,f,i*.019,i*.004,4207404,3);for(let p=0;p<a;p++){let x=.36+.64*p/(a-1),m=p*2.4+u,d=i*(.244-.146*x)*(.7+.54*s()),h=r.map((v,y)=>L(v,f[y],x)),g=V(h,m,p===a-1?0:d*.61,0);!o&&p<a-1&&e.pole(h,V(g,m,-.15*d,.38*d),.046*d,0,4535598,3),ze(t,null,g,m,d,o?6:9,l+.24*x,s)}}function tt(e,t,o,n,c,i){let s=R(t,o)-.055,r=i()*P,u=6308394,l=$(11303239,14401662,i());for(let f=0;f<(c?8:13);f++){let a=r+f*2.4,p=n*(.49+.4*i()),x=W(a)*p,m=U(a)*p,d=.012+.011*n,h=-U(a)*d,g=W(a)*d,v=e.v(t+.075*x-h,s,o+.075*m-g,u,0);e.v(t+.075*x+h,s,o+.075*m+g,u,0),e.v(t+.34*x-h,s+.57*p,o+.34*m-g,l,.42*p),e.v(t+.34*x+h,s+.57*p,o+.34*m+g,l,.42*p),e.v(t+.74*x+.13*p,s+(.19+.69*i())*p,o+.74*m+.049*p,l,p),e.f.push(v,v+1,v+2,v+2,v+1,v+3,v+2,v+3,v+4)}for(let f=0;f<(c?2:4);f++){let a=r+f*2.4,p=n*(.74+.33*i()),x=[t+p*(.21+.26*W(a)),s+.86*p,o+p*(.1+.24*U(a))],m=e.v(t-.008,s,o+.006,u,0);e.v(t+.008,s,o-.006,u,0),e.v(...x,l,.77*p),e.v(x[0]+.012,x[1],x[2]-.009,l,.77*p),e.f.push(m,m+1,m+2,m+2,m+1,m+3);let d=V(x,.53,.24*p,.18*p),h=$(14660205,16773064,i());for(let g=0;g<(c?3:6);g++){let v=V(d,a+g*2.4,p*(.032+.056*i()),p*(i()-.6)*.11),y=e.v(...v,h,p);e.v(L(v[0],x[0],.53),L(v[1],x[1],.53)+.022*p,L(v[2],x[2],.53)-.018*p,h,.9*p),e.f.push(m+2,y,y+1)}}}function yt(e,t,o,n,c,i){let s=[t,R(t,o)-.075,o],r=i()*P;for(let u=0;u<(c?5:8);u++){let l=r+u*2.4,f=V(s,l,n*(.12+.32*i()),.44*n),a=V(f,l+.36,n*.23,n*i()*.66+.12*n),p=e.v(...s,3746090,0);e.v(...f,7688507,.14),e.v(f[0]+.02,f[1],f[2]-.019,6701873,.14),e.v(...a,10450774,.28),e.v(...V(f,l-1,.31*n,.26*n),8738363,.2),e.f.push(p,p+1,p+2,p+1,p+2,p+3,p+1,p+2,p+4),i()<.55&&(e.v(...V(a,l,.12,.04),10647098,.29),e.v(...V(a,l+.75,.067,.053),14593125,.29),e.f.push(p+3,p+5,p+6))}}function Zt(e,t,o,n){let c=n()*P;for(let i=0;i<7;i++){let s=c+n()*2.9,r=.075+.16*n(),u=W(s),l=U(s),f=t+.37*(n()-.5),a=o+.37*(n()-.5),p=R(f,a)+.024,x=$(6306340,12883808,n()),m=e.v(f,p,a,x,0);e.v(f-.012*l,p+.004,a+.012*u,x,0),e.v(f+r*u,R(f+r*u,a+r*l)+.022,a+r*l,x,0),e.f.push(m,m+1,m+2)}}function Xt(e,t,o){let n=t?1:-1,c=t?oe:Z,i=c(e)*n+o;for(let s=-6;s<=6;s++){let r=s*.45;i=et(i,n*c(e+r)+Math.sqrt(7.84-r*r))}return i*n}var Eo=[-309,-239,-234,-226,-199,-166,-161];function Io(e,t,o){return ye.some(n=>{let c=e-n.x,i=t-n.z,s=n.az*Math.PI/180,r=U(s)*c-W(s)*i;return r>0&&gt(c*W(s)+i*U(s))<3.7+.28*r&&R(e,t)+o+1>R(n.x,n.z)-.17*r})}function No(e,t,o,n,c,i){let{wood:s,leaf:r}=e,u=s.p.length,l=r.p.length;Qt(e,t,o,n,c,i);let f=t>oe(o),a=f?1:-1,p=f?oe:Z,x=[[s.p,u],[r.p,l]],m=0;for(let[g,v]of x)for(let y=v;y<g.length;y+=3){let b=g[y],S=g[y+2];m=et(m,.55+a*(p(S)-b)),!f&&(gt(S+22)<7||gt(S-3)<7)&&(m=et(m,b+27))}if(!m)return;let d=a*m,h=R(t+d,o)-R(t,o);for(let[g,v]of x)for(let y=v;y<g.length;y+=3)g[y]+=d,g[y+1]+=h}function zo(e,t,o){let{ground:n,low:c}=e,i=E(336301+t);for(let[s,r,u]of[[14,-155,4],[18,-151,4.6],[23,-147,4.9],[13,-143,4],[17,-139,4.5],[23,-131,4],[27,-127,4.1],[29,-123,5.1],[33,-119,4.2],[32,-115,4]])r>=t&&r<o&&Qt(e,s,r,u,i,!1);for(let s=et(-166,t);s<Je(o,-95);s+=.85+i()*1.8){if(re(s)<2.8)continue;let r=i()<.5?1:-1,l=(r>0?ue:xe)(s)+r*(.86+i()*.46);i()<.25?yt(n,l,s,.48+.6*i(),c,i):tt(n,l,s,.45+.59*i(),c,i)}}function Uo(e){let t=new N;for(let o of[-166,-161,-154,-145,-135,-123,-112,-104,-98])for(let n of[!0,!1]){let c=n?ue(o)+.78:xe(o)-1.06,i=R(c,o),s=r=>[c+.028*r,i+r,o+.016*r];t.pole(s(-.21),s(.8),.086,.068,6440499,7,!0),t.pole(s(.8),s(.94),.069,.069,n?15245643:4767169,7),t.pole(s(.94),s(1),.069,.065,16180669,7,!0)}t.mesh(e,"모토스 · 갈림길 표주",void 0,!0).userData.noHorizon=!0}function Oo(e,t,o){let{wood:n,ground:c,low:i}=e,s=E(6563+t);for(let[r,u,l]of[[-25,-24,10],[-26,-18,14],[-24,-6,8],[-27,-3,13],[-25,7,11]])u>=t&&u<o&&vt(e,r,u,l,s);for(let[r,u]of[[-40,16],[-26,19],[-18,24],[-11,20],[-7,15],[5,22],[14,18],[23,13]])r>=t&&r<o&&vt(e,-49+7*U(r),r,u,s);for(let[r,u,l]of[[-15,-22,1],[-13,-17,.84],[-16,-5,1.08],[-17,1,.64],[-15.8,8,.93],[-23,-14,.74]])if(!(u<t||u>=o)){yt(c,r,u,l*1.4,i,s);for(let f=0;f<(i?4:9);f++)Zt(c,r+1.5+4*s(),u+5*s()-2.5,s);for(let f=0;f<(i?4:8);f++){let a=f*2.4,p=.3+s()*1.36;tt(c,r+p*W(a),u+p*U(a),l*(.4+.7*s()),i,s)}}for(let[r,u]of[[-65,4.3],[-11,3.8],[20,2.6],[92,3.7]]){if(r<t||r>=o)continue;let l=(x,m,d=0)=>{let h=r+u*(x-.5),g=k(h)+.16+.18*U(5*x)+d;return[g,R(g,h)+m,h]},f=l(0,.11),a=l(.45,.12),p=l(1,.035);n.pole(f,a,.17,.12,9598034,7,!0),n.pole(a,p,.124,.051,11967091,6,!0),n.pole(a,l(.72,.42,.41),.071,.025,12954757,5,!0);for(let x=0;x<5;x++)n.pole(f,l(-s()*.15,.1+.29*s(),.75*s()-.33),.064,.013,7954505,4);for(let x=0;x<(i?4:8);x++){let m=r-1.8+s()*1.5;tt(c,k(m)-.28-.52*s(),m,.3+.44*s(),i,s)}}}function qo(e,t,o,n){let{low:c,ground:i}=e,s=E(Ye+n*731),r=o-t,u=(f,a,p,x)=>{Ne(f,a)&&(f=-31-s()*4),No(e,f,a,p,E(Ye+n*1277+x*51),x===1&&n%4===1)};for(let f=0;f<5;f++){let a=t+(f+.12+.76*s())*r/5;u(Xt(a,!1,2.9+s()**2*6),a,6+6.8*s(),f)}for(let f of Eo)if(f>=t&&f<o){let a=Xt(f,!0,3.8),p=5.3+2.7*s();a<k(f)-2&&!Io(a,f,p)&&u(a,f,p,-f)}for(let f=0;f<10;f++){let a=t+(f+s())*r/10,p=Z(a)-11-18*s();Ne(p,a)&&(p-=17),vt(e,p,a,8+9.4*s(),E(Ye+n*317+f*85))}let l=E(Ye+971*n+83);for(let f=0;f<9;f++){let a=t+r*l(),p=f%3===0;for(let m=0;m<(c?2:3);m++){let d=a+3.4*(l()-.5),h=p?oe(d)-.27-l()*1.22:Z(d)-l()*2.15;if(Ne(h,d))continue;let g=p?.44+.48*l():.49+1.03*l();tt(i,h,d,g,c,l)}let x=Z(a)-1.9-3.2*l();Ne(x,a)||yt(i,x,a,.55+1.06*l(),c,l)}for(let f=0;f<(c?18:40);f++){let a=t+r*l(),p=Z(a)+l()*2.8-.67;Ne(p,a)||Zt(i,p,a,l)}}function $t({root:e,low:t,light:o,camera:n}){let c=Do(o),i=[];Uo(e);function s(r,u,l,f){let a=r.mesh(e,u,l,f);return a.userData.noHorizon=!0,a.geometry.computeBoundingSphere(),a.geometry.boundingSphere.radius+=.42,a}for(let r=-310;r<250;r+=40){let u={wood:new N,leaf:new N,ground:new N,fringe:[],low:t};qo(u,r,Je(r+40,250),i.length),zo(u,r,Je(r+40,250)),Oo(u,r,Je(r+40,250));let l=u.leaf.f.length;for(let x of u.fringe)u.leaf.f.push(x);let f=s(u.wood,"모토스 · 적송 줄기와 곁가지",c.wood,!0),a=s(u.leaf,"모토스 · 솔가지와 새순",c.needles,!0),p=s(u.ground,"모토스 · 겨울 억새와 솔갈비",c.straw,!1);p.receiveShadow=!0,i.push({wood:f,leaf:a,ground:p,core:l,full:u.leaf.f.length,fine:!0})}return({p:r,quality:u=1}={})=>{let l=n?.position??r;if(!l)return;let f=(t?.77:1)*(.7+.3*u);for(let a of i){let{center:p,radius:x}=a.wood.geometry.boundingSphere,m=Math.hypot(l.x-p.x,l.z-p.z)-x;a.wood.visible=a.leaf.visible=m<f*355+(a.wood.visible?18:0),a.ground.visible=m<f*69+(a.ground.visible?9:0);let d=m<f*52+(a.fine?8:0);d!==a.fine&&(a.fine=d,a.leaf.geometry.setDrawRange(0,d?a.full:a.core))}}}var Jt=1978,{sin:Ue,cos:St,abs:he,min:Re,max:Ct}=Math;function jo(){let t=new Uint8ClampedArray(1048576),o=E(Jt);for(let c=0;c<t.length;c+=4)t[c]=t[c+1]=128,t[c+2]=78;for(let c=0;c<1480;c++){let i=o()*512,s=o()*512,r=P*o(),u=St(r),l=Ue(r),f=4+12*o()**1.7,a=f*(.48+.51*o()),p=1.48*f,x=53+84*o()+104*o()**9,m=.32*(o()-.5);for(let d=Math.floor(s-p);d<=s+p;d++)for(let h=Math.floor(i-p);h<=i+p;h++){let g=((h-i)*u+(d-s)*l)/f,v=((d-s)*u-(h-i)*l)/a,y=(g*g+v*v)*(1+m*v+.09*g*v+.07*g*g*v);if(y>1.65||he(g)>1.4||he(v)>1.4)continue;let b=4*((d&511)*512+(h&511));if(y>1){let C=.48*(1-B(1,1.65,y));t[b+2]*=1-C,t[b+3]+=(255-t[b+3])*C;continue}let S=57+62*y,T=Math.sqrt(1-y);t[b]=128+S*(g*u-v*l),t[b+1]=128+S*(v*u+g*l),t[b+2]=x*(.34+.64*T)+9*o(),t[b+3]=255}}let n=new Ft(new Uint8Array(t.buffer),512,512);return n.wrapS=n.wrapT=kt,n.generateMipmaps=!0,n.magFilter=Rt,n.minFilter=Lt,n.needsUpdate=!0,n}var eo=`float tideMark(vec2 p){
  return .245+.069*sin(.69*p.y+.24*p.x)+.035*sin(1.72*p.y-.6*p.x);
}`,Ho=`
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
`;function Vo(){let e=new Ee;return e.rolled=jo(),e.customProgramCacheKey=()=>"fuji-sediment-3",e.onBeforeCompile=t=>{t.uniforms.rolled={value:e.rolled},t.uniforms.lakeLevel={value:-.9};let o=`varying vec3 vStoneP; varying vec2 vBank;
`;t.vertexShader=o+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vStoneP = position; vBank = uv;`),t.fragmentShader=o+eo+`uniform sampler2D rolled; uniform float lakeLevel;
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
    `+t.fragmentShader.replace("#include <color_fragment>",Ho).replace("#include <roughnessmap_fragment>","float roughnessFactor = polish;").replace("#include <normal_fragment_maps>",`
        normal = normalize(normal+mat3(viewMatrix)*vec3(slopes.x,0.,slopes.y));`)},e}function Wo(e,t){let o=k(e),n=Z(e)-1.45,c=Re(o,oe(e)+1.45),i=Ct(0,-310-e,e-250),s=B(3,46,i),r=[],u=L(t?.91:.62,6,s);function l(m,d){let h=u*1.36;for(let g=m+h;g<d-.45*h;g+=h)r.push(g),h=Re(h*(t?1.58:1.41),t?27:19)}l(-n,248),r.reverse();for(let m=0;m<r.length;m++)r[m]=-r[m];r.unshift(-350,-248);let f=r.length,a=Math.ceil((c-n)/u);for(let m=0;m<a;m++)r.push(L(n,c,m/a));c<o-.28&&(r.push(c),l(c,o)),r.push(o);let p=r.length-1;for(let m of t?[1,2.6,5,9,16,25,35]:[.63,1.4,2.4,3.7,5.4,7.6,10.5,15,22,35])r.push(o+m);let x=r.map(m=>L(R(m,e),-.9-6,Ct(B(510,610,he(e)),B(248,350,-m))));return{z:e,xs:r,ys:x,edge:f,split:p}}function Ko(e,t,o,n,c,i){let s=0,r=0,u=[];for(let[l,f,a]of[[e.edge,t.edge,i],[e.split,t.split,c],[e.xs.length-1,t.xs.length-1,c]])for(;s<l||r<f;)r===f||s<l&&he(e.xs[s+1]-t.xs[r])<he(e.xs[s]-t.xs[r+1])?(a.push(o+s,n+r,o+s+1),u.push([e,s++,t,r])):(a.push(o+s,n+r,n+r+1),u.push([t,r++,e,s]));return u}function Xo(e,t,o){for(let[n,c,i,s]of e){let r=(o-n.z)/(i.z-n.z),u=L(n.xs[c],i.xs[s],r),l=L(n.xs[c+1],i.xs[s],r);if(t<u||t>l)continue;let f=(n.ys[c+1]-n.ys[c])/(n.xs[c+1]-n.xs[c]),a=(i.ys[s]-n.ys[c]-f*(i.xs[s]-n.xs[c]))/(i.z-n.z);return{y:L(n.ys[c],i.ys[s],r)+f*(t-u),dx:f,dz:a}}}function Qo(e,t,o,n,c,i){let s=[],r=[],u=[],l=[],f=[],a=[],p,x;for(let d=0;d<=i;d++){let h=L(n,c,d/i),g=Wo(h,o),v=s.length/3,y=k(h),b=X(h),S=Q(h),T=(Q(h+.2)-Q(h-.2))*2.5,C=1/Math.hypot(1,T);g.xs.forEach((M,_)=>{s.push(M,g.ys[_],h);let w=h>q&&h<j?Re(he(M-b),he(M-S)*C):M-b;r.push(y-M,w);let F=R(M-.25,h)-R(M+.25,h),A=R(M,h-.25)-R(M,h+.25),D=1/Math.hypot(F,.5,A);u.push(F*D,.5*D,A*D)}),p&&a.push(Ko(p,g,x,v,l,f)),p=g,x=v}function m(d,h){let g=new Ce,v=new Map;for(let S of d)v.has(S)||v.set(S,v.size);function y(S,T,C){let M=new Float32Array(v.size*C);for(let[_,w]of v)for(let F=0;F<C;F++)M[w*C+F]=T[_*C+F];g.setAttribute(S,new Se(M,C))}y("position",s,3),y("normal",u,3),y("uv",r,2),g.setIndex(d.map(S=>v.get(S)));let b=new Me(g,t);b.name="Strand "+h+n,b.receiveShadow=!0,e.add(b)}return m(l,""),m(f,"bank "),(d,h)=>Xo(a[Math.floor((h-n)*i/(c-n))],d,h)}var Yt=[4736843,6314325,4672078,5722701,7303279,9011832,3684411];function Zo(){let e=Be(new Ee({vertexColors:!0}),"fuji-cobbles-2",{declarations:`uniform float lakeLevel; ${eo}`,uniforms:{lakeLevel:{value:-.9}},surface:`
      vec2 st = vStoneP.xz+vStoneP.y*vec2(.72,-.86);
      float fleck = grit(54.*st)+.71*grit(127.*st);
      float vein = grit(7.*st+fleck*.31);
      float damp = 1.-smoothstep(-.06,.065,vStoneP.y-lakeLevel-tideMark(vStoneP.xz)+.046*vein);
      diffuseColor.rgb *= (1.+.55*fleck+.49*vein)*mix(vec3(1.),vec3(.24,.32,.39),damp);
      diffuseColor.rgb += vec3(.085,.079,.068)*smoothstep(.47,.76,fleck+.45*vein);`}),t=e.onBeforeCompile;return e.onBeforeCompile=o=>{t(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = .74-.43*damp+.13*fleck;")},e}function bt(e,t,o,n,c,i){let s=i>.16,r=s?9:5,u=P*t(),l=St(u),f=Ue(u),a=i*(.39+.52*t()),p=i*(.54+.41*t()),x=$(Yt[Math.floor(t()*Yt.length)],12893096,t()**9),m=s?3:2,d=.36*t()-.18,h=.4*t()-.2;function g(b,S,T,C){let M=b*i*l-T*p*f,_=b*i*f+T*p*l;return e.v(n+M,o.y+o.dx*M+o.dz*_+a*(S+d*b),c+_,x.clone().multiplyScalar(C))}let v=g(h,.94,h*.5,1.09),y=v+1;for(let b=0;b<r;b++){let S=P*(b+.26*t())/r,T=.83+.2*t(),C=St(S)*T,M=Ue(S)*T;g(C,-.37,M,.14),s&&g(C*1.02,.23+.16*t(),M*1.02,.61);let _=.55+.31*t();g(C*_+h*.6,.58+.28*t(),M*_,.86+.18*t());let w=y+b*m,F=y+(b+1)%r*m;for(let A=0;A<m-1;A++)e.f.push(w+A,w+A+1,F+A,F+A,w+A+1,F+A+1);e.f.push(w+m-1,v,F+m-1)}}function $o(e,t,o,n,c,i){let s=E(Jt+c),r=new N,u=c===-40?2.35:1;function l(x,m,d){if(m<c||m>=i||d>.075&&x>Z(m)-3*d-.4&&x<oe(m)+3*d+.4)return;let h=n(x,m);h&&bt(r,s,h,x,m,d)}for(let x=0;x<(o?32:73)*u;x++){let m=L(c,i,s()),h=s()<.8?k(m)+L(-12,7,s()):X(m)+L(-10,10,s()),g=2+Math.floor(s()*5);for(let v=0;v<g;v++){let y=.018+.056*s()**2;l(h+s()-.5,m+2*s()-1,y)}}for(let x=0;x<(o?6:13);x++){let m=L(c,i,s()),d=s()<.75?k(m)+.45+s()**2*6:Z(m)-3-6*s(),h=.16+.78*s()**2;l(d,m,h);for(let g=0;g<3;g++)l(d+h*(2*s()-1),m+h*(4*s()-2),h*(.15+.32*s()))}let f=E(18897+c);for(let x=Ct(c,-167);x<Re(i,-92);x+=.6+f()*1.6){let m=re(x);if(m>3){let h=xe(x)-Re(m*.5,1.7+f()*1.3),g=n(h,x);g&&bt(r,f,g,h,x,Re(.16*m,.29+.56*f()))}if(x<-137)continue;let d=k(x)-.8-f()*3.2;for(let h=0;h<(o?5:13);h++)l(d+1.4*(f()-.5),x+f()-.5,.025+.048*f())}let a=E(19130+c),p=E(25019+c);for(let x=c+a()*3;x<i;x+=2.6+a()*5.1){let m=(o?4:9)*(c===-40?2:1);for(let d=0;d<m;d++){let h=x+2.8*d/m+.14*a(),g=k(h),v=.245+.069*Ue(.69*h+.24*(g-3))+.035*Ue(1.72*h-.6*(g-3));l(g-(v+.066)/.1125+.78*(p()-.5),h,.031+.043*p())}}for(let[x,m]of[[-175,.9],[-66,1.3],[-13,.88],[-7,.51],[19,.66],[33,1.1],[91,.91],[191,1.3]])if(!(x<c||x>=i))for(let d=-4;d<=4;d++){let h=x+d*.68*m,g=m*(1-.15*he(d))*(.59+.39*a()),v=k(h)+g*(.8+a())+.12,y=n(v,h);y&&v-g>oe(h)+.25&&bt(r,a,y,v,h,g)}r.f.length&&r.mesh(e,"Littoral basalt "+c,t,!0)}function to({root:e,low:t}){let o=Vo(),n=Zo(),c=[-610,-350,-270,-190,-110,-40,40,120,200,290,610];for(let i=1;i<c.length;i++){let s=c[i-1],r=c[i],u=i===1||i===c.length-1,l=u?t?7:5:s>=-190&&r<=-40?t?.78:.58:t?1.06:.75,f=Qo(e,o,t,s,r,Math.ceil((r-s)/l));u||$o(e,n,t,f,s,r)}}var{sin:se,cos:H,abs:Mt,hypot:Tt}=Math;function Yo(e,t,o){let n=(a,p,x)=>[a,R(a,x)+p,x],c=(a,p)=>{let x=4*p*(1-p),m=4*a*(1-a);return n(-22.2+5.65*a+(.36-.74*a)*x,1.58+1.29*a+.37*p-.52*x-.26*m+.044*H(6*Math.PI*p)*m,-16.1+7.25*p+(.45-.9*p)*m)},i=(a,p,x,m)=>t.pole(a,p,x,x,m,o?4:6,!0);e.patch(o?7:12,o?12:24,(a,p)=>{let x=a===0||a===1||p===0||p===1;e.v(...c(a,p),x?7880229:$(11953458,16768420,.36+.31*a+.14*H(p*P*3)))});for(let a of[0,1]){for(let p of[0,1]){let x=c(a,p),[m,,d]=x,h=n(m+(a?.65:-1.25),-.06,d+(p?1:-1));i(n(m,-.22,d),x,.043,3683896),i(x,h,.012,14402186)}for(let p=0;p<12;p++)i(c(a,p/12),c(a,(p+1)/12),.019,6961448)}for(let a of[-1,1]){let p=-18.96+.32*a,x=-12.1+a*1.42,m=R(p,x),d=(h,g,v)=>[p+.84*h+.54*a*v,m+g,x+.84*v-.54*a*h];for(let h of[-.34,.34]){for(let g of[-1,1]){let[v,,y]=d(.37*g,0,h);i(n(v,-.12,y),d(-g*.34,.48,h),.032,3683896)}i(d(-.28,.38,h),d(-.58,1.16,h),.032,3683896)}for(let h of[!0,!1])e.patch(5,4,(g,v)=>{let y=.32*v*(1-v),b=h?d(-.28-.3*g-y,.39+.75*g,.68*(v-.5)):d(.34-.62*g,.48-.09*g-y,.68*(v-.5));e.v(...b,v===.5?15452808:a>0?4614244:10764840)})}let u=R(-18.6,-12.1),l=(a,p,x)=>[-18.6+a,u+p,-12.1+x];for(let a of[-1,1])for(let p of[-1,1]){let[x,,m]=l(a*.54,0,p*.32);i(n(x,-.15,m),l(a*.49,.52,p*.3),.035,3683896)}for(let a=-3;a<=3;a++)t.pole(l(-.63,.54,.114*a),l(.63,.54,.114*a),.076,.076,a%2?10774072:12881234,4,!0);t.pole(l(0,.6,0),l(0,.84,0),.16,.12,3683896,10,!0),t.pole(l(.11,.65,0),l(.26,.84,0),.061,.038,3683896);for(let a=0;a<6;a++){let p=x=>l(0,.8+.24*se(x*P/12),.15*H(x*P/12));i(p(a),p(a+1),.014,3683896)}for(let a of[-1,1])i(l(a*.34,.6,.16*a),l(a*.34,.74,.16*a),.073,15983294);let f=a=>n(-16.55,2.83+.37*a-3.42*a*(1-a),-16.1+7.25*a);for(let a=0;a<14;a++)if(i(f(a/14),f((a+1)/14),.012,3683896),a%2){let[p,x,m]=f(a/14);i([p,x,m],[p,x-.11,m],.039,3683896),e.pole([p,x-.11,m],[p,x-.29,m],.066,.09,16770740,7,!0)}}function Jo({root:e,low:t,light:o,camera:n}){let c=new N,i=new N;for(let[l,f,a,p]of[[-20,-22,1.35,11954736],[-20,3,1.92,5400154]]){let x=(d,h,g)=>{let v=l+d*H(a)-g*se(a),y=f+d*se(a)+g*H(a);return[v,R(v,y)+h,y]},m=(d,h)=>x(d*1.6,1.85-1.98*Mt(d)-.18*(1-h*h)*(1-d*d),h*1.68);for(let d of[-1,1]){c.patch(10,t?8:14,(h,g)=>{let v=d*h,y=g*2-1,b=m(v,y);b[1]+=.038*H(3*y*Math.PI)*(1-h)*h*4,c.v(...b,$(p,14728835,.22+.09*H(3*y*Math.PI),.75+.22*g))}),i.pole(m(0,d),x(.11,-.08,d*2.27),.01,.009,15194301,4),i.pole(m(0,d),x(0,-.2,d*1.67),.03,.029,3483929,6),c.patch(6,6,(h,g)=>{c.v(...x((h-.5)*g*3.17,1.85-2.08*g,d*1.655),Mt(h-.5)<.34?3286834:p)});for(let h=-1;h<=1;h++){let g=m(d,h),v=x(d*1.93,-.15,h*1.91);i.pole(g,v,.012,.006,11572325,4),i.pole(m(0,h),g,.021,.022,7358777,4)}}i.pole(m(0,-1),m(0,1),.03,.03,4536362)}Yo(c,i,t);let s=i.mesh(e,"캠프 · 폴과 당김줄",void 0,!0),r=new Ee({vertexColors:!0,side:pe,roughness:.93,emissive:16742443});r.customProgramCacheKey=()=>"motosu-camp-1",r.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float lamp = smoothstep(.88,.99,vColor.r);
      totalEmissiveRadiance *= mix(.18+1.38*vColor.r,9.,lamp);`)};let u=c.mesh(e,"호숫가 · 천막의 솔기",r,!0);return()=>{let l=n?Tt(n.position.x+20,n.position.z+10):0;s.visible=u.visible=l<(t?125:195)+(s.visible?12:0),r.emissiveIntensity=.012+.14*B(.07,-.08,o.sun.y)}}function er({root:e}){let t=[];for(let o=0;o<2;o++){let n=new Gt,c=new N,i=new N,s=(u,l,f,a,p,x,m)=>c.patch(12,8,(d,h)=>{let g=P*d,v=Math.PI*(h-.5);c.v(u+a*H(g)*H(v),l+p*se(v),f+x*se(g)*H(v),m)});s(0,.06,0,.135,.115,.266,2896953),s(0,.178,.152,.077,.097,.083,1185563),c.pole([0,.183,.202],[0,.159,.296],.043,.009,14998195,6),c.pole([0,.04,-.205],[0,.158,-.29],.057,.002,2435116),c.mesh(n,"물닭").userData.noHorizon=!0;for(let u=0;u<4;u++)i.patch(32,1,(l,f)=>{let a=(l-.5)*4.85,p=.15+u*.09+f*(.012+.009*H(8*a));i.v(p*se(a),.018+u*.001,-u*.34+p*(H(a)-.88)-.68*Mt(a/2)**3,12903906)});let r=i.mesh(n,"수면의 잔금",new Te({transparent:!0,vertexColors:!0,opacity:.36,side:pe,depthWrite:!1}));r.userData.noHorizon=!0,e.add(n),t.push(n)}return o=>t.forEach((n,c)=>{let i=.036*o-c*.18;n.position.set(18+c*2.28+4.4*se(i),-.9+.013*se(o*2.1+c),6+7*se(i-.9)),n.rotation.set(.058*se(o*2+c),Math.atan2(4.4*H(i),7*H(i-.9)),.055*H(2.3*o+c))})}function tr(){let e,t="호수길 산책";function o(n,c){n.clear(),e?.remove(),e=document.createElement("dialog"),e.id="motosuTrail",e.setAttribute("aria-label","모토스호 · 물가와 전망길"),e.style.cssText="background:#122332;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">모토스호 · 물가와 전망길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">솔숲 위 갈림길과 호반 합류길 사이에서 숲길과 물가 샛길이 갈라져요. 직접 움직이면 안내가 멈춰요.</p>';let i=c.z>=j-.1?12:c.z<=q+.1?16:null;function s(r,u=!1){let l=document.createElement("button"),f=u?{...ye[r],via:"spur"}:ye[r];if(l.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",f){u?(l.dataset.loop="spur",l.textContent=r===12?"물가 샛길로 솔숲 위까지":"자갈만으로 내려가 호반까지",l.style.background="#20545a"):(l.dataset.stop=r,l.textContent=f.title);let a=document.createElement("span");a.style.cssText="flex:none;color:#acdcea;font-variant-numeric:tabular-nums";let p=ct(c,f).reduce((x,m,d,h)=>x+Tt(m.x-(h[d-1]||c).x,m.z-(h[d-1]||c).z),0);a.textContent=p<.15?"현재 위치":`${Math.round(p)} m`,l.append(a)}else l.textContent="닫기";l.onclick=()=>{e.close(),f&&n.walk(f)},e.append(l)}i!==null&&s(i,!0);for(let[r,u]of[["물가 샛길",[14,15,13]],["솔숲 전망길",[12,16,7,1,6,0]],["첫해와 야영지",[3,2,8,9,11]],["남쪽 호반",[4,10,5]]]){let l=document.createElement("h3");l.style.cssText="font-size:13px;margin:16px 0 6px;color:#e4c59d",l.textContent=r,e.append(l);for(let f of u)s(f)}s(-1),document.body.append(e),e.showModal()}return{label:t,route:ct,open:o,outlook:n=>ye.find((c,i)=>i!==3&&Tt(n.x-c.x,n.z-c.z)<1.3),dispose(){e?.remove()}}}function oo(e){let t=[jt,Vt,to,$t,Wt,Kt].map(f=>f(e)).filter(f=>typeof f=="function"),o=Jo(e),n=er(e),c=tr();o(),n(0);let i,s=e.scene.children.find(f=>f.isDirectionalLight&&f.castShadow),r=s?.target.position.clone(),u=new le;function l(f,a,p){s&&(u.set(f,a,p).sub(s.target.position),u.lengthSq()!==0&&(s.target.position.add(u),s.position.add(u),e.renderer.shadowMap.needsUpdate=!0))}return{height:R,nav:zt,trail:c,offset:4.2,replayFrame:{pitch:0,fov:22.8},photo:ye[2],tick(f){let{x:a,y:p,z:x}=e.camera.position;l(Math.round(a/10)*10,Math.round(p/10)*10,Math.round(x/10)*10),i===void 0&&(i=e.camera.far,e.camera.far=34e3,e.camera.updateProjectionMatrix()),o(),n(f.t);for(let m of t)m(f)},dispose(){i!==void 0&&(e.camera.far=i,e.camera.updateProjectionMatrix()),r&&l(r.x,r.y,r.z),c.dispose()}}}worldResult=oo(worldContext);worldResult.schedule={dawn:1798752647696,rise:1798754087696,contact:1798755921333,full:1798756210604,end:1798757007888};
return worldResult}
