/*motosu*/export function build(worldContext){let worldResult;
var ro=Object.defineProperty;var no=(e,t,o)=>t in e?ro(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var Pe=(e,t,o)=>no(e,typeof t!="symbol"?t+"":t,o);var Se=N("BufferAttribute"),Ce=N("BufferGeometry");var qe=N("Color");var Mt=N("DataTexture");var ie=N("DoubleSide");var Tt=N("Float32BufferAttribute");var wt=N("Group");var Bt=N("LinearFilter");var Ft=N("LinearMipmapLinearFilter");var Me=N("Mesh");var Te=N("MeshLambertMaterial");var Ee=N("MeshStandardMaterial");var _t=N("RepeatWrapping");var je=N("ShaderMaterial");var At=N("Vector2"),ce=N("Vector3");function N(e){return worldContext.T[e]}var he=Math.PI/180,I=2*Math.PI,R=(e,t,o)=>e+o*(t-e),Ie=e=>Math.max(0,Math.min(e,1)),de=e=>Math.exp(-e*e);function B(e,t,o){let r=Ie((o-e)/(t-e));return r*r*(3-2*r)}function ee(e,t){let o=2;for(;o<t.length&&e>t[o];)o+=2;return o===t.length?t[o-1]:R(t[o-1],t[o+1],Ie((e-t[o-2])/(t[o]-t[o-2])))}function U(e){return()=>(e=1664525*e+1013904223>>>0)/4294967296}function He(e,t){let o=Math.imul(e,1261560445)^Math.imul(t,472329787),r=Math.imul(o^o>>>14,2146121005);return(Math.imul(r^r>>>15,2221713035)>>>0)/2147483648-1}function G(e,t){let o=Math.floor(e),r=Math.floor(t),s=B(o,o+1,e),i=B(r,r+1,t);return R(R(He(o,r),He(o+1,r),s),R(He(o,r+1),He(o+1,r+1),s),i)}var te=(e,t=e,o=0,r=1)=>new qe(e).lerp(new qe(t),Ie(o)).multiplyScalar(r),E=class{constructor(){Pe(this,"p",[]);Pe(this,"c",[]);Pe(this,"f",[]);Pe(this,"data",[])}v(t,o,r,s,i){let a=this.p.length/3;return this.p.push(t,o,r),typeof s=="number"&&(s=new qe(s)),this.c.push(s.r,s.g,s.b),i!==void 0&&this.data.push(i),a}patch(t,o,r,s=!1){let i=t+1;for(let a=0;a<=o;a++)for(let n=0;n<=t;n++){if(r(n/t,a/o,n,a),!n||!a)continue;let f=this.p.length/3-1,u=f-(s?1:i),l=f-(s?i:1);this.f.push(f,u,l,u,f-i-1,l)}}pole(t,o,r,s,i,a=5,n=!1){let f=new ce(o[0]-t[0],o[1]-t[1],o[2]-t[2]).normalize(),u=Math.abs(f.z)<.91?new ce(0,0,1):new ce(1,0,0);u.cross(f).normalize();let l=new ce().crossVectors(f,u),p=this.p.length/3;for(let c=0;c<a;c++){let m=I*c/a,x=Math.cos(m),d=Math.sin(m),h=u.x*x+l.x*d,v=u.y*x+l.y*d,g=u.z*x+l.z*d,y=this.v(t[0]+h*r,t[1]+v*r,t[2]+g*r,i);this.v(o[0]+h*s,o[1]+v*s,o[2]+g*s,i);let b=p+2*((c+1)%a);this.f.push(y,b,y+1),s>0&&this.f.push(b,b+1,y+1),n&&c>0&&c+1<a&&this.f.push(p,b,y,p+1,y+1,b+1)}}mesh(t,o,r,s=!1){let i=new Ce,a=(u,l,p)=>i.setAttribute(u,new Tt(l,p));a("position",this.p,3),a("color",this.c,3),this.data.length&&a("field",this.data,1),i.setIndex(this.f),i.computeVertexNormals();let n=i.attributes.normal;for(let u=0;u<n.count;u++)n.getX(u)===0&&n.getY(u)===0&&n.getZ(u)===0&&n.setXYZ(u,0,1,0);let f=new Me(i,r??new Te({vertexColors:!0,side:ie}));return f.name=o,f.receiveShadow=f.castShadow=s,t.add(f),f}},ao=`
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
`;function Be(e,t,{field:o=!1,surface:r="",motion:s="",uniforms:i={},declarations:a=""}={}){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=n=>{Object.assign(n.uniforms,i);let f=`varying vec3 vStoneP;
${o?"varying float vField;":""}
${a}
`;n.vertexShader=f+(o?`attribute float field;
`:"")+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP = position;
${o?"vField = field;":""}
${s}`),n.fragmentShader=f+ao+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${r}`)},e}var{max:pe,min:_e,sin:Z,cos:Ve,abs:at}=Math,ge=e=>(e=_e(1,pe(0,e)),e*e*(3-2*e)),We=e=>ge((-e-60)/260),D=e=>8-.32*e+3*Z(.049*e)+1.1*Z(.14*e);function V(e){let t=We(e);return D(e)-8-174*t+1.4*Z(e*.063)+t*(6*Z(e*.086)+3*Ve(e*.149))}var so=e=>ge(1-at(e)/38),K=e=>V(e)-8.5-5.6*so(e)+3.6*We(e)-1.3*Ve(.092*e),le=e=>_e(D(e)-.55,V(e)+8.2-3.4*We(e)+.95*Z(.084*e)),O=-184,q=-69,io=e=>ge((e-O)/57)*ge((q-e)/22);function W(e){let t=V(e);return t+io(e)*(D(e)-4.2-.53*Z((e+116)*.21)-t)}var Rt=e=>4.15+.58*Ve(e*.23),fe=e=>W(e)-Rt(e),re=e=>e<=O||e>=q?le(e):pe(le(e),_e(D(e)-.55,W(e)+Rt(e))),oe=e=>e<=O||e>=q?0:pe(0,fe(e)-le(e)),Fe=(e,t)=>e>le(t)+1e-7;function L(e,t){let o=D(t)-e;if(o<=0)return-.9+o*(.125+.014*Z(t*.35)*Z(o*.71));let r=ge((o-14)/54),s=V(t),i=We(t),a=e-s,n=-.9+.1125*o+.093*pe(0,o-14)*r,f=i*ge(1-at(a)/11),u=.043*Z(e*.7+.21*t)*Ve(t*.36)+.028*Z(.49*t-.23*e)+r*(.43*Z(t*.18+e*.072)+.19*Z(.55*e+.19*t));return n+(u*(1-f)+.12*a*f)*ge(o/4)}function Lt(e,t){return Number.isFinite(e)&&Number.isFinite(t)&&t>=-310&&t<=250&&e>=K(t)-1e-7&&(!Fe(e,t)||e>=fe(t)-1e-7&&e<=re(t)+1e-7)}var Gt=e=>pe(-310,_e(250,e));function co(e,t,o){let r=pe(1,Math.ceil(Math.hypot(t,o)/.13));t/=r,o/=r;for(let s=0;s<r;s++){let i=e.x+t,a=Gt(e.z+o),n=oe(a)>0,f=n&&Fe(e.x,e.z),u=f?fe:K,l=n&&!f?le:re;if(i<u(a)||i>l(a)){let p=i<u(a)?u:l,c=(p(e.z+.05)-p(e.z-.05))*10;a=Gt(e.z+(o+c*(i-p(e.z)))/(1+c*c)),i=p(a),oe(a)>0&&oe(e.z)>0&&(i=Fe(e.x,e.z)?pe(i,fe(a)):_e(i,le(a)))}e.x=i,e.z=a}}function kt(e,t,o,r){let s=Math.ceil(Math.hypot(o,r)/.12);for(let i=1;i<=s;i++)if(!Lt(e+o*i/s,t+r*i/s))return(i-1)/s;return 1}var Dt={valid:Lt,move:co,sight:kt},ve=[[-307,"북쪽 소나무 전망등",131.3,-1.4,28],[-196,"숲 위의 설선",131.5,5.3,14],[7.9,"잔물결 속 거꾸로 후지",131.4,-1.6,26,2.8],[0,"북서안 첫해",128,0,24,0],[75,"남쪽 자갈톱",132,-1,26],[247,"호반 끝 곶",127.9,.1,25],[-257,"높은 물안개길",124,-2.4,33],[-96,"솔숲 오르막",132,.1,26],[24,"얕은 물가",111,-19,43,D(24)-1.3],[-10,"솔밭 야영지",261,2,54,-6],[165,"건너편 산자락",145,.2,16],[-46,"아침 호숫길",125,-1,32],[O,"솔숲 위 갈림길",131.5,-1,34],[-139,"솔향 내리막",131,-4,39,W(-139)],[-116,"자갈만 · 역후지",131.5,-1,28,W(-116)],[-95,"물결 닿는 돌밭",111,-16,42,D(-95)-1.55],[q,"호반 합류길",132,-1,34]].map(([e,t,o,r,s,i=V(e)])=>({x:i,z:e,title:t,az:o,pitch:r,fov:s,first:!0}));function st(e,t){let o=e.z,r=t.z,s=[],i=oe(o)>0?Fe(e.x,o):oe(r)>0&&Fe(t.x,r)&&o>O&&o<q,a=oe(r)>0?Fe(t.x,r):i&&r>O&&r<q;if(!t.via&&Math.hypot(t.x-e.x,r-o)<6&&kt(e.x,o,t.x-e.x,r-o)===1)return[t];function n(f,u,l){let p=pe(1,Math.ceil(at(u-f)/(l===W?1.1:3)));for(let c=0;c<=p;c++){let m=f+(u-f)*c/p,x=l(m),d=s.at(-1)||e;Math.hypot(d.x-x,d.z-m)>.04&&s.push({x,z:m})}}if(i!==a){let f=o+r<O+q?O:q;n(o,f,i?W:V),n(f,r,a?W:V)}else if(t.via==="spur"&&!i&&_e(o,r)<=O+.1&&pe(o,r)>=q-.1){let[f,u]=o<r?[O,q]:[q,O];n(o,f,V),n(f,u,W),n(u,r,V)}else n(o,r,i?W:V);return s.length&&Math.hypot(s.at(-1).x-t.x,s.at(-1).z-r)<.07&&s.pop(),[...s,t]}var{sin:Ae,cos:Ke,abs:it,PI:ct}=Math,Ze=131.26*he,Xe=18730,pt=Ae(Ze),lt=-Ke(Ze),Pt=132.362289433*he,Qe=18575.876,Et=Qe*Ae(Pt-Ze),It=Xe-Qe*Ke(Pt-Ze),Ge=Math.hypot(Et,It),ft=Math.atan2(Et,It),po=[0,3531,122,3543,207,3570,277,3619,345,3698,Ge,3720,455,3687,650,3575,900,3418,1300,3172,1830,2890,2190,2704,2800,2462,3400,2260,4050,2053,5150,1783,6350,1570,8100,1355,10300,1180,12250,1045,14200,852],lo=[0,0,.05,262,.1,Ge,.15,528,.35,1420,.6,3210,.8,6e3,1,14200],fo=[-ct,3691,-2.67,3729,-2.34,3708,-1.99,3737,-1.51,3711,-1.25,3734,-1.04,3709,-.79,3723,-.52,3695,-.29,3707,.03,3678,.26,3712,.53,3699,.81,3725,.95,3716,ft,3776,1.29,3740,1.53,3712,1.88,3739,2.42,3696,2.86,3717,ct,3691],uo=[[-2.14,.055,53,.08],[-1.71,.043,44,-.04],[-1.45,.033,36,.05],[-1.19,.052,58,-.09],[-.91,.037,48,.06],[-.74,.026,35,-.08],[-.56,.067,64,.07],[-.36,.031,47,.04],[-.206,.052,68,-.09],[.045,.078,83,.071],[.25,.039,52,-.04],[.41,.042,57,.067],[.69,.067,121,-.08],[.87,.04,66,.061],[1.12,.053,57,-.05],[1.34,.039,39,.055],[1.63,.059,59,-.08],[2.27,.043,56,.06]];function xo(){let e=U(3776);return uo.map(([t,o,r,s])=>({az:t,width:o,depth:r,drift:s,forks:Array.from({length:4},(i,a)=>({join:1.3+.91*a+e()*.72,reach:(.075+.1*e())*(a%2?1:-1),span:.75+e()*.91}))}))}function mo(e){let t=xo(),o=e?288:480,r=e?80:120,s=[0,0,.25,ft,.375,1.87,.5,ct],i=1+o*r,a=new Float32Array(i*3),n=new Float32Array(i*4),f=new Uint16Array(3*o*(r*2-1)),u=0;for(let p=0;p<o;p++){let c=p/o-.5,m=Math.sign(c)*ee(it(c),s),x=Ae(m),d=Ke(m),h=G(12*x,12*d),v=de((m-ft)/.13),g=(1-v)*(19*Ae(3*m+.3)+11*h+6*G(21*x,21*d)),y=ee(m,fo)+(1-v)*(11*h+6*G(32*x,32*d)),b=t.filter(S=>it(S.az-m)<.57);for(let S=p?1:0;S<=r;S++){let T=S?1+(S-1)*o+p:0,C=ee(S/r,lo),M=C*.001,F=M*x,w=M*d,_=B(170,Ge,C)*B(790,Ge,C),A=B(425,1020,C)*B(8900,4150,C),k=B(630,5300,C)*B(14200,1e4,C),J=B(.57,5.1,M),z=m+.027*G(F*1.26,w*1.26)+.011*G(F*3.9,w*3.9),P=0;if(A>0)for(let De of b){let rt=z-De.az-J*De.drift;if(it(rt)>.33)continue;let St=De.width*(.71+.35*B(.8,3.2,M)),Ct=de(rt/St);for(let nt of De.forks){let be=(nt.join-M)/nt.span;be>0&&be<1&&(Ct+=.64*de((rt-nt.reach*be)/(St*(.56-.31*be)))*B(0,.18,be)*B(1,.67,be))}P+=De.depth*Ct}P*=A*(1+.23*G(3*F,3*w));let H=Ae(z),ne=Ke(z),Le=G(25*H+.8*M,25*ne-.39*M),ke=.72*Le+.51*G(62*H+Le,62*ne+1.31*M)+.24*G(8*F,8*w),et=de((z-.66)/.139),ae=C+g*B(0,Ge,C)*B(1600,Ge,C),se=Xe-ae*d,Oe=ae*x,eo=-123*x+53*Ae(4*m+.22*M)+74*G(.62*F,.62*w),to=51*de((m+1.21)/.56)*de((M-2.84)/1.37),oo=11*G(12*F,12*w)+15*G(3.3*F,3.3*w),tt=ee(C,po)+_*(y-3720)+k*eo+A*(43*ke+oo-to)-P+26*k*G(1.9*F,1.9*w);a[3*T]=se*pt-Oe*lt,a[3*T+1]=tt-900.9-23.47*(se*se+Oe*Oe)/(Qe*Qe),a[3*T+2]=se*lt+Oe*pt;let bt=Ie(P/85);if(n[4*T]=(tt-2750)/665-.24*x-.52*et+1.13*bt-.72*ke-.51*_*Math.max(0,h)+.19*G(5*F,5*w),n[4*T+1]=ke,n[4*T+2]=bt,n[4*T+3]=tt,!S)continue;let ot=p===o-1?T+1-o:T+1;f[u++]=S===1?0:T-o,f[u++]=T,f[u++]=ot,S>1&&(f[u++]=T-o,f[u++]=ot,f[u++]=ot-o)}}let l=new Ce;return l.setAttribute("position",new Se(a,3)),l.setAttribute("strata",new Se(n,4)),l.setIndex(new Se(f,1)),l.computeVertexNormals(),l}var ho=`
  attribute vec4 strata;
  varying vec4 field;
  varying vec3 point, slope;
  void main(){
    field = strata;
    slope = normal;
    point = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,go=`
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
`;function Nt({root:e,low:t,light:o}){let r=new je({vertexShader:ho,fragmentShader:go,fog:!1,uniforms:{vent:{value:new At(pt*Xe,lt*Xe)},sunlight:{value:o.sun},solarRGB:o.solarRGB}}),s=new Me(mo(t),r);return s.name="Fuji",e.add(s),s}var{abs:ut,min:xt,max:mt,sin:Ut,cos:vo,tan:yo,floor:$e}=Math,bo=[18,473,27,633,34,755,46,1210,62,1650,73,2020,83,2210,92,2650,99,3020,110,3380,118,3470,124,3370,131,3310,141,3160,152,2870,161,2420,170,1910,181,1520,190,1010,198,473],So=[18,22,26,21,33,17,38,18.4,52,12.6,59,13.4,68,8.3,74,9.1,80,6.5,86,5.9,92,3.4,97,2.15,102,1.37,108,1.68,111,1.46,116,2.04,120,1.54,127,1.24,131,1.32,134,1.09,138,1.57,141,1.84,145,3.57,150,5.1,156,8.7,163,10.5,169,13.9,176,12.1,184,15.7,192,11.6,201,14.1,218,22.5,226,19.3,237,21.2,248,28,253,26.7,265,31.5,279,27.4,292,24,302,25.6,311,30.4,324,32.6,336,26,352,29.1,367,23.3,378,22];function Co(e,t){e===378&&(e=18);let o=Ut(e*he),r=-vo(e*he),s=e>198,i=s?xt(450/ut(r),168/mt(.001,-o)):ee(e,bo),a=G(9*o,9*r)+.36*G(31*o,31*r)+.14*G(86*o,86*r),n=i*(1+(s?0:.042*a*B(0,16,xt(e-18,198-e)))),f=1840+302*a+270*G(5*o,5*r),u=ee(e,So),l=0;if(t==="lava")n-=310+157*a+85*Ut(.52*e),f=565+104*a,u=ee(e,[91,0,98,.93,103,.48,112,.76,118,.54,122,.66,129,.39,134,.56,138,.48,145,.89,151,1.22,156,0]);else if(t){let c=t==="north",m=c?B(35,64,e)*B(108,92,e):B(136,154,e)*B(192,169,e);n*=1-m*(.465+.109*G(o*7+3,r*7)+.034*a),f=690+127*a,u=c?ee(e,[35,0,45,9.2,58,7.85,63,8.6,71,5.8,78,5.16,87,2.9,93,1.66,101,.84,108,0]):ee(e,[136,0,141,.77,146,1.39,151,2.75,158,4.16,165,7.56,171,8.75,179,7.2,185,8.5,192,0])}else l=B(100,80,e)+B(144,164,e);let p=.6+.095*G(o*12+5,r*12)+.038*a;return c=>{let m=n+f*c,x=m*o,d=m*r,h=G(23*o+c*2,23*r-c*2)+.41*G(54*o-3*c,54*r+c),v=G(113*o+h*2,113*r+c*5)+.48*G(x*.024,d*.024),g=B(-.018,p,c+.048*h)*B(1.05,p,c+.022*v),y=B(0,.19,c)*(.13+.075*l)*B(1,.46,c),b=xt(1.23,1+.091*h+.047*v+.046*a),S=yo(he*u)*m*b*(g+(1-g)*y),T=t?B(0,.44,u):1,C=-.9+S-7+B(0,.12,c)*(t==="lava"?8:10)*T;if(!t&&(e<53||e>170)){let F=mt((-x-168)/76,(ut(d)-450)/57),w=B(0,1,mt((-x-217)/440,(ut(d)-490)/410));C=R(L(x,d)-6*B(1,0,F),C,w)}let M=G(x*.006,d*.006)+.37*G(x*.032,d*.032);return{x,y:C,z:d,stand:M,shade:.85+.16*h+.095*v+.09*M}}}var Mo=`
  attribute float field;
  varying vec3 place, slope, grove;
  varying float span;
  void main(){
    place = (modelMatrix*vec4(position,1.)).xyz;
    slope = mat3(modelMatrix)*normal;
    grove = color;
    span = field;
    gl_Position = projectionMatrix*viewMatrix*vec4(place,1.);
  }`,To=`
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
  }`;function wo(e,t,o,r,s,i,a){let n=e.p,f=e.c;for(let u=0;u<s;u++){let l=$e(i()*o),c=6*((u%4?$e((a?i()**1.8:i())*r*.86):$e(r*(.54+.27*i())))*o+l)+(i()<.5?0:3),m=3*e.f[c],x=3*e.f[c+1],d=3*e.f[c+2],h=i(),v=i()*(1-h),g=(P,H)=>P[m+H]*(1-h-v)+P[x+H]*h+P[d+H]*v,y=g(n,0),b=g(n,1),S=g(n,2);if(b<-.9+1.2)continue;let T=Math.hypot(y,S),C=y/T,M=S/T,F=g(f,0)+.44*(i()-.5),w=(7+11*i()+4*i())*(a?1.1:1),_=(.19+.19*i()+.12*F)*w*(a?1.19:1),A=(i()-.5)*_*.48,k={r:F,g:g(f,1)*(.71+.55*i()),b:1},J=t.v(y+A,b+w,S+.33*A,k,0);k.b=0;let z=(P,H)=>{let ne=t.v(y-P*_,b-.32*w,S-H*_,k,-1);t.v(y+P*_,b-.32*w,S+H*_,k,1),t.f.push(J,ne,ne+1)};z(M,-C),a&&z(C,M)}}function zt({root:e,low:t,light:o}){let r=U(2851),s=f=>new je({uniforms:{sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:f?{CROWNS:1}:{},vertexShader:Mo,fragmentShader:To,vertexColors:!0,fog:!1,side:ie}),i=s(!1),a=s(!0);function n(f,u,l,p,c,m="",x=!1){let d=m?t?6:9:t?11:16,h=new E,v=new E,g=Array.from({length:p+1},(y,b)=>Co(R(u,l,b/p),m));h.patch(p,d,(y,b,S)=>{let{x:T,y:C,z:M,stand:F,shade:w}=g[S](b**1.38);h.v(T,C,M,{r:.43+.43*F,g:w,b:0},0)},!0),wo(h,v,p,d,$e(c*(t?.47:1)/(x?2:1)),r,x),h.mesh(e,f,i),v.mesh(e,f+" · 수관",a)}n("북쪽 분수령",18,94,t?84:132,3550),n("용암대지 뒤 구릉",94,154,t?98:166,3400),n("남쪽 분수령",154,198,t?56:90,2800);for(let f=0;f<3;f++)n("서안 산림 "+(f+1),198+f*60,258+f*60,t?50:80,3100,"",!0);n("북안 곶",35,108,t?64:116,4500,"north"),n("남안 곶",136,192,t?64:116,4400,"south"),n("아오키가하라",91,156,t?88:172,6400,"lava")}function Bo(e,t){let o=t?320:480,r=new e.PlaneGeometry(1,1,3,o+2).rotateX(-Math.PI/2),{position:s,uv:i}=r.attributes;for(let a=0;a<=o+2;a++){let n=a===0?-4800:a===o+2?4800:-350+640*(a-1)/o,f=D(n),u=[-4800,f-5,f+40,4800];for(let l=0;l<4;l++)s.setXYZ(4*a+l,u[l],0,n),i.setXY(4*a+l,l<2?-5:40,0)}return r}var Fo=`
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
`,_o=`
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
`;function Ot(e){let t=e.water(-.9,{color:1130835,wave:.1,foam:!1});return t.geometry.dispose(),t.geometry=Bo(e.T,e.low),t.material.vertexShader=Fo,t.material.fragmentShader=_o,t}var Ao=`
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
  }`,Go=`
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
  }`;function qt({T:e,root:t,light:o,low:r}){let s=U(1836348277),i=[],a=[],n=[],f=[],u=r?10:16;function l(x,d,h,v,g,y,b){for(let S=0;S<h;++S){let T=x+d*(S+.36*(s()-.5)),C=D(T)+v*(.84+.32*s()),M=d*(.86+.64*s()),F=-.32+.24*(s()-.5),w=80*s(),_=.74+.5*s(),A=-.9+g*(.72+.65*s()),k=y*(.65+.56*s()),J=b*(.74+.26*s());for(let z=0;z<=u;++z){let P=2*z/u-1,H=P*M*.5,ne=H/(4.6*y),Le=Math.sin(w+ne*.84),ke=A+k*(.07*Le+.23*P*P),et=k*(1-.69*P*P)*(.88+.12*Math.cos(w+ne*1.73)),ae=i.length/3;for(let se=0;se<=1;++se)i.push(C+F*H+1.2*Le,ke+se*et,T+H),a.push(P,se),n.push(ne,w,J,_);z&&f.push(ae-2,ae,ae-1,ae-1,ae,ae+1)}}}l(-272,106,8,312,.55,4.1,.098),l(-308,62,13,151,.26,2.3,.135),l(-314,34,21,68,.14,1.23,.148);let p=new e.BufferGeometry;p.setAttribute("position",new e.Float32BufferAttribute(i,3)),p.setAttribute("uv",new e.Float32BufferAttribute(a,2)),p.setAttribute("plume",new e.Float32BufferAttribute(n,4)),p.setIndex(f),p.computeBoundingSphere(),p.boundingSphere.radius+=1.5;let c=new e.ShaderMaterial({uniforms:{seconds:o.clock,sunlight:{value:o.sun},solarRGB:o.solarRGB},defines:r?{LIGHT_MIST:1}:{},vertexShader:Ao,fragmentShader:Go,transparent:!0,depthWrite:!1}),m=new e.Mesh(p,c);m.name="모토스호 · 물안개",m.userData.noHorizon=!0,m.renderOrder=1,t.add(m)}var Ye=1297371989,{sin:X,cos:Q,abs:ze,min:ht,max:Je}=Math,j=([e,t,o],r,s,i)=>[e+s*Q(r),t+i,o+s*X(r)],Ne=(e,t)=>e>-30&&e<-12&&(ze(t+22)<10||ze(t-3)<10);function Ro(e){let t=()=>new Te({side:ie,vertexColors:!0}),o=Be(t(),"motosu-pine-rind-1",{surface:`
      vec2 rind = vStoneP.xz*vec2(10.,12.) + vStoneP.y*vec2(.65,-.38);
      rind += vec2(.52,-.47)*grit(rind*.58 + vStoneP.y*1.9);
      float split = min(abs(grit(rind)),abs(grit(rind.yx*.76 + vStoneP.y*2.6)));
      float closeUp = 1.-smoothstep(.18,.98,max(length(dFdx(rind)),length(dFdy(rind))));
      float scale = smoothstep(.01,.087,split);
      diffuseColor.rgb *= 1. + closeUp*(scale*.69-.47) + .52*grit(rind*3.3 + vStoneP.y*4.);
      diffuseColor.rgb += vec3(.072,.033,.014)*closeUp*scale*max(0.,grit(rind*.31 + vStoneP.y));`}),r={field:!0,declarations:"uniform float lakeWind; uniform vec3 winterSun;",uniforms:{lakeWind:e?.clock??{value:0},winterSun:{value:e?.sun??new ce(0,1,0)}},motion:`
      float gust = sin(lakeWind*1.91 - dot(position.xz,vec2(.56,.37)))
                 + .39*sin(lakeWind*3.13 + position.z*1.72 - position.x);
      transformed.xz += vec2(.069,.041)*gust*vField*vField;`},s=Be(t(),"motosu-pine-spindles-1",{...r,surface:`
      vec2 twig = vStoneP.xz + vec2(.42,-.26)*vStoneP.y;
      float scales = grit(7.*twig);
      float filaments = grit(vec2(dot(twig,vec2(22.,-32.)),vStoneP.y*8.+twig.y*4.));
      if (vField > .97 + .62*scales + .65*filaments) discard;
      diffuseColor.rgb *= 1. + scales*.75 + filaments*.84;
      float wash = smoothstep(-.115,.08,winterSun.y) * smoothstep(.13,.86,vField);
      diffuseColor.rgb += vec3(.039,.024,.006)*wash;`}),i=Be(t(),"motosu-pine-straw-1",{...r,surface:`
      float awns = grit(vec2(dot(vStoneP.xz,vec2(43.,-55.)),vStoneP.y*16.));
      diffuseColor.rgb *= 1. + .7*awns;
      float lit = max(0.,dot(normalize(vStoneP-cameraPosition),winterSun));
      diffuseColor.rgb += vec3(.31,.161,.045)*lit*lit*smoothstep(-.1,.06,winterSun.y)*vField;`});return{wood:o,needles:s,straw:i}}function Lo(e,t,o,r,s){let i=s()*I,a=[];for(let n=0;n<r;n++)a.push(.82+.37*s());for(let n=0;n<t.length;n++){let[f,u,l]=t[n],p=n/(t.length-1);for(let c=0;c<r;c++){let m=i+c*I/r+.52*p+.08*s(),x=o*a[c]*(n===0?1.69:1.05-.96*p)*(.93+.14*s()),d=te(3747113,9721657,p*.82+.18*s(),a[c]*(n?1:.58)),h=e.v(f+Q(m)*x,u,l+X(m)*x,d);if(!n)continue;let v=c+1===r?h+1-r:h+1;e.f.push(h-r,h,v,v,v-r,h-r)}}}function Ue(e,t,o,r,s,i,a,n,f){let[u,l,p]=o,c=Q(r),m=X(r),x=(n()-.47)*.47,d=te(3426103,8029259,a,.76+.46*n()),h=[u-.15*s*c,l+.38*s,p-.15*s*m];f&&f.pole(o,h,.038*s,0,5849137,3);let v=e.v(...h,d,.09),g=te(1124386,3361847,a),y=n()*I;for(let b=0;b<i;b++){let S=y+b*I/i,T=s*(.7+.58*n()),C=T*Q(S),M=T*X(S)*.72,F=u+C*c-M*m,w=p+C*m+M*c,_=l+s*(.22*n()-.14)+x*C,A=e.v(F,_,w,g,.93),k=b===i-1?v+1:A+(t&&b%2===0?3:1);if(e.f.push(v,k,A),t&&b%2===0){let J=e.v(F+.29*(F-u),_+(.18+.36*n())*s,w+.29*(w-p),d,.96),z=e.v(R(u,F,.58),R(l,_,.63),R(p,w,.58),g,.28);t.push(z,J,A,z,k,J)}}}function Ht({wood:e,leaf:t,fringe:o,low:r},s,i,a,n,f){let u=L(s,i),l=a*(.016+.009*n()),p=n()*1.6-.32,c=a*(.045+.185*n()),m=a*(n()-.5)*.17,x=n()*I,d=[];for(let g of[0,.052,.23,.39,.53,.67,.8,.915,1]){let y=g*c+X(g*6.2)*m,b=g?a*(n()-.5)*.051:0;d.push([s+Q(p)*y-X(p)*b,u+(g?a*g:-.24),i+X(p)*y+Q(p)*b])}Lo(e,d,l,r?4:8,n);for(let g=0;g<(r?2:5);g++){let y=j([s,u,i],x+g*2.4,l*(2.6+3.4*n()),0);y[1]=L(y[0],y[2])-.06,e.pole([s,u+l*1.7,i],y,l*.67,0,4601129,r?3:4)}let h=n()*.66,v=a*(.19+.115*n());for(let g=2;g<8;g++){let y=x+2.4*g+n()*.79,b=d[g],S=f||g===2&&n()<.74||g===3&&n()<.22,T=v*(1.13-g*.074)*(.75+.53*n())*(1+.21*Q(y-p))*(S?.61:1),C=j(b,y,T*.56,a*(.054*n()-.026)),M=j(C,y+n()-.45,T*.51,a*(.033+n()*.067)),F=S?7098689:4994864,w=l*(.62-.055*g);if(e.pole(b,C,w,w*.62,F,r?3:4),e.pole(C,M,w*.67,0,F,3),S)continue;let _=v*(.26+.18*n())*(1.13-g*.042);Ue(t,o,M,y,_*1.23,r?7:11,h+.035*g,n,e);for(let A=0;A<(r?1:2);A++){let k=y+(A?-1:1)*(.76+.78*n()),J=j(C,k,.38*T,a*(.035+n()*.072));e.pole(C,J,w*.52,0,F,3),Ue(t,r?null:o,J,k,_,r?6:8,h+.027*g,n,e)}}f||(Ue(t,o,d[8],p,v*.42,r?8:11,h+.32,n,e),r||Ue(t,o,d[7],p+2,v*.52,9,h+.24,n,e))}function ko({wood:e,leaf:t,low:o},r,s,i,a){let n=[r,L(r,s)-.38,s],f=a()*I,u=a()*.58,l=j(n,f,i*a()*.12,i),p=o?5:7;e.pole(n,l,i*.019,i*.004,4207404,3);for(let c=0;c<p;c++){let m=.36+.64*c/(p-1),x=c*2.4+f,d=i*(.244-.146*m)*(.7+.54*a()),h=n.map((g,y)=>R(g,l[y],m)),v=j(h,x,c===p-1?0:d*.61,0);!o&&c<p-1&&e.pole(h,j(v,x,-.15*d,.38*d),.046*d,0,4535598,3),Ue(t,null,v,x,d,o?6:9,u+.24*m,a)}}function Vt(e,t,o,r,s,i){let a=L(t,o)-.055,n=i()*I,f=6308394,u=te(11303239,14401662,i());for(let l=0;l<(s?8:13);l++){let p=n+l*2.4,c=r*(.49+.4*i()),m=Q(p)*c,x=X(p)*c,d=.012+.011*r,h=-X(p)*d,v=Q(p)*d,g=e.v(t+.075*m-h,a,o+.075*x-v,f,0);e.v(t+.075*m+h,a,o+.075*x+v,f,0),e.v(t+.34*m-h,a+.57*c,o+.34*x-v,u,.42*c),e.v(t+.34*m+h,a+.57*c,o+.34*x+v,u,.42*c),e.v(t+.74*m+.13*c,a+(.19+.69*i())*c,o+.74*x+.049*c,u,c),e.f.push(g,g+1,g+2,g+2,g+1,g+3,g+2,g+3,g+4)}for(let l=0;l<(s?2:4);l++){let p=n+l*2.4,c=r*(.74+.33*i()),m=[t+c*(.21+.26*Q(p)),a+.86*c,o+c*(.1+.24*X(p))],x=e.v(t-.008,a,o+.006,f,0);e.v(t+.008,a,o-.006,f,0),e.v(...m,u,.77*c),e.v(m[0]+.012,m[1],m[2]-.009,u,.77*c),e.f.push(x,x+1,x+2,x+2,x+1,x+3);let d=j(m,.53,.24*c,.18*c),h=te(14660205,16773064,i());for(let v=0;v<(s?3:6);v++){let g=j(d,p+v*2.4,c*(.032+.056*i()),c*(i()-.6)*.11),y=e.v(...g,h,c);e.v(R(g[0],m[0],.53),R(g[1],m[1],.53)+.022*c,R(g[2],m[2],.53)-.018*c,h,.9*c),e.f.push(x+2,y,y+1)}}}function Wt(e,t,o,r,s,i){let a=[t,L(t,o)-.075,o],n=i()*I;for(let f=0;f<(s?5:8);f++){let u=n+f*2.4,l=j(a,u,r*(.12+.32*i()),.44*r),p=j(l,u+.36,r*.23,r*i()*.66+.12*r),c=e.v(...a,3746090,0);e.v(...l,7688507,.14),e.v(l[0]+.02,l[1],l[2]-.019,6701873,.14),e.v(...p,10450774,.28),e.v(...j(l,u-1,.31*r,.26*r),8738363,.2),e.f.push(c,c+1,c+2,c+1,c+2,c+3,c+1,c+2,c+4),i()<.55&&(e.v(...j(p,u,.12,.04),10647098,.29),e.v(...j(p,u+.75,.067,.053),14593125,.29),e.f.push(c+3,c+5,c+6))}}function Do(e,t,o,r){let s=r()*I;for(let i=0;i<7;i++){let a=s+r()*2.9,n=.075+.16*r(),f=Q(a),u=X(a),l=t+.37*(r()-.5),p=o+.37*(r()-.5),c=L(l,p)+.024,m=te(6306340,12883808,r()),x=e.v(l,c,p,m,0);e.v(l-.012*u,c+.004,p+.012*f,m,0),e.v(l+n*f,L(l+n*f,p+n*u)+.022,p+n*u,m,0),e.f.push(x,x+1,x+2)}}function jt(e,t,o){let r=t?1:-1,s=t?re:K,i=s(e)*r+o;for(let a=-6;a<=6;a++){let n=a*.45;i=Je(i,r*s(e+n)+Math.sqrt(7.84-n*n))}return i*r}var Po=[-309,-239,-234,-226,-199,-166,-161];function Eo(e,t,o){return ve.some(r=>{let s=e-r.x,i=t-r.z,a=r.az*Math.PI/180,n=X(a)*s-Q(a)*i;return n>0&&ze(s*Q(a)+i*X(a))<3.7+.28*n&&L(e,t)+o+1>L(r.x,r.z)-.17*n})}function Io(e,t,o,r,s,i){let{wood:a,leaf:n}=e,f=a.p.length,u=n.p.length;Ht(e,t,o,r,s,i);let l=t>re(o),p=l?1:-1,c=l?re:K,m=[[a.p,f],[n.p,u]],x=0;for(let[v,g]of m)for(let y=g;y<v.length;y+=3){let b=v[y],S=v[y+2];x=Je(x,.55+p*(c(S)-b)),!l&&(ze(S+22)<7||ze(S-3)<7)&&(x=Je(x,b+27))}if(!x)return;let d=p*x,h=L(t+d,o)-L(t,o);for(let[v,g]of m)for(let y=g;y<v.length;y+=3)v[y]+=d,v[y+1]+=h}function No(e,t,o){let{ground:r,low:s}=e,i=U(336301+t);for(let[a,n,f]of[[14,-155,4],[18,-151,4.6],[23,-147,4.9],[13,-143,4],[17,-139,4.5],[23,-131,4],[27,-127,4.1],[29,-123,5.1],[33,-119,4.2],[32,-115,4]])n>=t&&n<o&&Ht(e,a,n,f,i,!1);for(let a=Je(-166,t);a<ht(o,-95);a+=.85+i()*1.8){if(oe(a)<2.8)continue;let n=i()<.5?1:-1,u=(n>0?le:fe)(a)+n*(.86+i()*.46);i()<.25?Wt(r,u,a,.48+.6*i(),s,i):Vt(r,u,a,.45+.59*i(),s,i)}}function Uo(e){let t=new E;for(let o of[-166,-161,-154,-145,-135,-123,-112,-104,-98])for(let r of[!0,!1]){let s=r?le(o)+.78:fe(o)-1.06,i=L(s,o),a=n=>[s+.028*n,i+n,o+.016*n];t.pole(a(-.21),a(.8),.086,.068,6440499,7,!0),t.pole(a(.8),a(.94),.069,.069,r?15245643:4767169,7),t.pole(a(.94),a(1),.069,.065,16180669,7,!0)}t.mesh(e,"모토스 · 갈림길 표주",void 0,!0).userData.noHorizon=!0}function zo(e,t,o,r){let{low:s,ground:i}=e,a=U(Ye+r*731),n=o-t,f=(l,p,c,m)=>{Ne(l,p)&&(l=-31-a()*4),Io(e,l,p,c,U(Ye+r*1277+m*51),m===1&&r%4===1)};for(let l=0;l<5;l++){let p=t+(l+.12+.76*a())*n/5;f(jt(p,!1,2.9+a()**2*6),p,6+6.8*a(),l)}for(let l of Po)if(l>=t&&l<o){let p=jt(l,!0,3.8),c=5.3+2.7*a();p<D(l)-2&&!Eo(p,l,c)&&f(p,l,c,-l)}for(let l=0;l<10;l++){let p=t+(l+a())*n/10,c=K(p)-11-18*a();Ne(c,p)&&(c-=17),ko(e,c,p,8+9.4*a(),U(Ye+r*317+l*85))}let u=U(Ye+971*r+83);for(let l=0;l<9;l++){let p=t+n*u(),c=l%3===0;for(let x=0;x<(s?2:3);x++){let d=p+3.4*(u()-.5),h=c?re(d)-.27-u()*1.22:K(d)-u()*2.15;if(Ne(h,d))continue;let v=c?.44+.48*u():.49+1.03*u();Vt(i,h,d,v,s,u)}let m=K(p)-1.9-3.2*u();Ne(m,p)||Wt(i,m,p,.55+1.06*u(),s,u)}for(let l=0;l<(s?18:40);l++){let p=t+n*u(),c=K(p)+u()*2.8-.67;Ne(c,p)||Do(i,c,p,u)}}function Kt({root:e,low:t,light:o,camera:r}){let s=Ro(o),i=[];Uo(e);function a(n,f,u,l){let p=n.mesh(e,f,u,l);return p.userData.noHorizon=!0,p.geometry.computeBoundingSphere(),p.geometry.boundingSphere.radius+=.42,p}for(let n=-310;n<250;n+=40){let f={wood:new E,leaf:new E,ground:new E,fringe:[],low:t};zo(f,n,ht(n+40,250),i.length),No(f,n,ht(n+40,250));let u=f.leaf.f.length;for(let m of f.fringe)f.leaf.f.push(m);let l=a(f.wood,"모토스 · 적송 줄기와 곁가지",s.wood,!0),p=a(f.leaf,"모토스 · 솔가지와 새순",s.needles,!0),c=a(f.ground,"모토스 · 겨울 억새와 솔갈비",s.straw,!1);c.receiveShadow=!0,i.push({wood:l,leaf:p,ground:c,core:u,full:f.leaf.f.length,fine:!0})}return({p:n,quality:f=1}={})=>{let u=r?.position??n;if(!u)return;let l=(t?.77:1)*(.7+.3*f);for(let p of i){let{center:c,radius:m}=p.wood.geometry.boundingSphere,x=Math.hypot(u.x-c.x,u.z-c.z)-m;p.wood.visible=p.leaf.visible=x<l*355+(p.wood.visible?18:0),p.ground.visible=x<l*69+(p.ground.visible?9:0);let d=x<l*52+(p.fine?8:0);d!==p.fine&&(p.fine=d,p.leaf.geometry.setDrawRange(0,d?p.full:p.core))}}}var Zt=1978,{sin:dt,cos:gt,abs:ye,min:Re,max:vt}=Math;function Oo(){let t=new Uint8ClampedArray(1048576),o=U(Zt);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128,t[s+2]=78;for(let s=0;s<1480;s++){let i=o()*512,a=o()*512,n=I*o(),f=gt(n),u=dt(n),l=4+12*o()**1.7,p=l*(.48+.51*o()),c=1.48*l,m=53+84*o()+104*o()**9,x=.32*(o()-.5);for(let d=Math.floor(a-c);d<=a+c;d++)for(let h=Math.floor(i-c);h<=i+c;h++){let v=((h-i)*f+(d-a)*u)/l,g=((d-a)*f-(h-i)*u)/p,y=(v*v+g*g)*(1+x*g+.09*v*g+.07*v*v*g);if(y>1.65||ye(v)>1.4||ye(g)>1.4)continue;let b=4*((d&511)*512+(h&511));if(y>1){let C=.48*(1-B(1,1.65,y));t[b+2]*=1-C,t[b+3]+=(255-t[b+3])*C;continue}let S=57+62*y,T=Math.sqrt(1-y);t[b]=128+S*(v*f-g*u),t[b+1]=128+S*(g*f+v*u),t[b+2]=m*(.34+.64*T)+9*o(),t[b+3]=255}}let r=new Mt(new Uint8Array(t.buffer),512,512);return r.wrapS=r.wrapT=_t,r.generateMipmaps=!0,r.magFilter=Bt,r.minFilter=Ft,r.needsUpdate=!0,r}var qo=`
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
  basalt = mix(basalt,vec3(.26,.218,.172)*(.94+.24*silt+.4*salt),.34*washed);
  basalt *= mix(vec3(1.),vec3(.40,.45,.49),wet);
  basalt = mix(basalt,vec3(.179,.161,.118)*(.88+.36*silt+.24*ripple),sand);
  vec3 loam = mix(vec3(.053,.040,.026),vec3(.156,.105,.067),smoothstep(-.55,.61,silt+.48*salt));
  loam = mix(loam,vec3(.205,.157,.106)*(.85+.41*silt+.21*salt),tread);
  diffuseColor.rgb = mix(basalt,loam,forest);
  diffuseColor.rgb *= mix(.17+2.46*grain,.61+1.06*grain,max(forest,sand))*(1.+.41*dust);
  vec2 slopes = gritBed.xy*(1.71-.78*forest-.62*sand) + vec2(salt,dust)*.095;
  float polish = mix(.81,.31,wet)+.13*sand+.17*(.46-grain);
`;function jo(){let e=new Ee;return e.rolled=Oo(),e.customProgramCacheKey=()=>"fuji-sediment-2",e.onBeforeCompile=t=>{t.uniforms.rolled={value:e.rolled},t.uniforms.lakeLevel={value:-.9};let o=`varying vec3 vStoneP; varying vec2 vBank;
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
    `+t.fragmentShader.replace("#include <color_fragment>",qo).replace("#include <roughnessmap_fragment>","float roughnessFactor = polish;").replace("#include <normal_fragment_maps>",`
        normal = normalize(normal+mat3(viewMatrix)*vec3(slopes.x,0.,slopes.y));`)},e}function Ho(e,t){let o=D(e),r=K(e)-1.45,s=Re(o,re(e)+1.45),i=vt(0,-310-e,e-250),a=B(3,46,i),n=[],f=R(t?.91:.62,6,a);function u(x,d){let h=f*1.36;for(let v=x+h;v<d-.45*h;v+=h)n.push(v),h=Re(h*(t?1.58:1.41),t?27:19)}u(-r,248),n.reverse();for(let x=0;x<n.length;x++)n[x]=-n[x];n.unshift(-350,-248);let l=n.length,p=Math.ceil((s-r)/f);for(let x=0;x<p;x++)n.push(R(r,s,x/p));s<o-.28&&(n.push(s),u(s,o)),n.push(o);let c=n.length-1;for(let x of t?[1,2.6,5,9,16,25,35]:[.63,1.4,2.4,3.7,5.4,7.6,10.5,15,22,35])n.push(o+x);let m=n.map(x=>R(L(x,e),-.9-6,vt(B(510,610,ye(e)),B(248,350,-x))));return{z:e,xs:n,ys:m,edge:l,split:c}}function Vo(e,t,o,r,s,i){let a=0,n=0,f=[];for(let[u,l,p]of[[e.edge,t.edge,i],[e.split,t.split,s],[e.xs.length-1,t.xs.length-1,s]])for(;a<u||n<l;)n===l||a<u&&ye(e.xs[a+1]-t.xs[n])<ye(e.xs[a]-t.xs[n+1])?(p.push(o+a,r+n,o+a+1),f.push([e,a++,t,n])):(p.push(o+a,r+n,r+n+1),f.push([t,n++,e,a]));return f}function Wo(e,t,o){for(let[r,s,i,a]of e){let n=(o-r.z)/(i.z-r.z),f=R(r.xs[s],i.xs[a],n),u=R(r.xs[s+1],i.xs[a],n);if(t<f||t>u)continue;let l=(r.ys[s+1]-r.ys[s])/(r.xs[s+1]-r.xs[s]),p=(i.ys[a]-r.ys[s]-l*(i.xs[a]-r.xs[s]))/(i.z-r.z);return{y:R(r.ys[s],i.ys[a],n)+l*(t-f),dx:l,dz:p}}}function Ko(e,t,o,r,s,i){let a=[],n=[],f=[],u=[],l=[],p=[],c,m;for(let d=0;d<=i;d++){let h=R(r,s,d/i),v=Ho(h,o),g=a.length/3,y=D(h),b=V(h),S=W(h),T=(W(h+.2)-W(h-.2))*2.5,C=1/Math.hypot(1,T);v.xs.forEach((M,F)=>{a.push(M,v.ys[F],h);let w=h>O&&h<q?Re(ye(M-b),ye(M-S)*C):M-b;n.push(y-M,w);let _=L(M-.25,h)-L(M+.25,h),A=L(M,h-.25)-L(M,h+.25),k=1/Math.hypot(_,.5,A);f.push(_*k,.5*k,A*k)}),c&&p.push(Vo(c,v,m,g,u,l)),c=v,m=g}function x(d,h){let v=new Ce,g=new Map;for(let S of d)g.has(S)||g.set(S,g.size);function y(S,T,C){let M=new Float32Array(g.size*C);for(let[F,w]of g)for(let _=0;_<C;_++)M[w*C+_]=T[F*C+_];v.setAttribute(S,new Se(M,C))}y("position",a,3),y("normal",f,3),y("uv",n,2),v.setIndex(d.map(S=>g.get(S)));let b=new Me(v,t);b.name="Strand "+h+r,b.receiveShadow=!0,e.add(b)}return x(u,""),x(l,"bank "),(d,h)=>Wo(p[Math.floor((h-r)*i/(s-r))],d,h)}var Xt=[4736843,6314325,4672078,5722701,7303279,9011832,3684411];function Xo(){let e=Be(new Ee({vertexColors:!0}),"fuji-cobbles-1",{declarations:"uniform float lakeLevel;",uniforms:{lakeLevel:{value:-.9}},surface:`
      vec2 st = vStoneP.xz+vStoneP.y*vec2(.72,-.86);
      float fleck = grit(54.*st)+.71*grit(127.*st);
      float vein = grit(7.*st+fleck*.31);
      float damp = 1.-smoothstep(.04,.51,vStoneP.y-lakeLevel+.1*vein);
      diffuseColor.rgb *= (1.+.55*fleck+.49*vein)*mix(1.,.45,damp);
      diffuseColor.rgb += vec3(.085,.079,.068)*smoothstep(.47,.76,fleck+.45*vein);`}),t=e.onBeforeCompile;return e.onBeforeCompile=o=>{t(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = .74-.43*damp+.13*fleck;")},e}function Qt(e,t,o,r,s,i){let a=i>.16,n=a?9:5,f=I*t(),u=gt(f),l=dt(f),p=i*(.39+.52*t()),c=i*(.54+.41*t()),m=te(Xt[Math.floor(t()*Xt.length)],12893096,t()**9),x=a?3:2,d=.36*t()-.18,h=.4*t()-.2;function v(b,S,T,C){let M=b*i*u-T*c*l,F=b*i*l+T*c*u;return e.v(r+M,o.y+o.dx*M+o.dz*F+p*(S+d*b),s+F,m.clone().multiplyScalar(C))}let g=v(h,.94,h*.5,1.09),y=g+1;for(let b=0;b<n;b++){let S=I*(b+.26*t())/n,T=.83+.2*t(),C=gt(S)*T,M=dt(S)*T;v(C,-.37,M,.14),a&&v(C*1.02,.23+.16*t(),M*1.02,.61);let F=.55+.31*t();v(C*F+h*.6,.58+.28*t(),M*F,.86+.18*t());let w=y+b*x,_=y+(b+1)%n*x;for(let A=0;A<x-1;A++)e.f.push(w+A,w+A+1,_+A,_+A,w+A+1,_+A+1);e.f.push(w+x-1,g,_+x-1)}}function Qo(e,t,o,r,s,i){let a=U(Zt+s),n=new E,f=s===-40?2.35:1;function u(p,c,m){if(c<s||c>=i||m>.075&&p>K(c)-3*m-.4&&p<re(c)+3*m+.4)return;let x=r(p,c);x&&Qt(n,a,x,p,c,m)}for(let p=0;p<(o?32:73)*f;p++){let c=R(s,i,a()),x=a()<.8?D(c)+R(-12,7,a()):V(c)+R(-10,10,a()),d=2+Math.floor(a()*5);for(let h=0;h<d;h++){let v=.018+.056*a()**2;u(x+a()-.5,c+2*a()-1,v)}}for(let p=0;p<(o?6:13);p++){let c=R(s,i,a()),m=a()<.75?D(c)+.45+a()**2*6:K(c)-3-6*a(),x=.16+.78*a()**2;u(m,c,x);for(let d=0;d<3;d++)u(m+x*(2*a()-1),c+x*(4*a()-2),x*(.15+.32*a()))}let l=U(18897+s);for(let p=vt(s,-167);p<Re(i,-92);p+=.6+l()*1.6){let c=oe(p);if(c>3){let x=fe(p)-Re(c*.5,1.7+l()*1.3),d=r(x,p);d&&Qt(n,l,d,x,p,Re(.16*c,.29+.56*l()))}if(p<-137)continue;let m=D(p)-.8-l()*3.2;for(let x=0;x<(o?5:13);x++)u(m+1.4*(l()-.5),p+l()-.5,.025+.048*l())}n.f.length&&n.mesh(e,"Littoral basalt "+s,t,!0)}function $t({root:e,low:t}){let o=jo(),r=Xo(),s=[-610,-350,-270,-190,-110,-40,40,120,200,290,610];for(let i=1;i<s.length;i++){let a=s[i-1],n=s[i],f=i===1||i===s.length-1,u=f?t?7:5:a>=-190&&n<=-40?t?.78:.58:t?1.06:.75,l=Ko(e,o,t,a,n,Math.ceil((n-a)/u));f||Qo(e,r,t,l,a,n)}}var{sin:xe,cos:Y,abs:yt,hypot:Yt}=Math;function Zo({root:e,low:t,light:o}){let r=new E,s=new E;for(let[a,n,f,u]of[[-20,-22,1.35,11954736],[-20,3,.27,5400154]]){let l=(c,m,x)=>{let d=a+c*Y(f)-x*xe(f),h=n+c*xe(f)+x*Y(f);return[d,L(d,h)+m,h]},p=(c,m)=>l(c*1.6,1.85-1.98*yt(c)-.18*(1-m*m)*(1-c*c),m*1.68);for(let c of[-1,1]){r.patch(10,t?8:14,(m,x)=>{let d=c*m,h=x*2-1,v=p(d,h);v[1]+=.038*Y(3*h*Math.PI)*(1-m)*m*4,r.v(...v,te(u,14728835,.22+.09*Y(3*h*Math.PI),.75+.22*x))}),s.pole(p(0,c),l(.11,-.08,c*2.27),.01,.009,15194301,4),s.pole(p(0,c),l(0,-.2,c*1.67),.03,.029,3483929,6),r.patch(6,6,(m,x)=>{r.v(...l((m-.5)*x*3.17,1.85-2.08*x,c*1.655),yt(m-.5)<.34?3286834:u)});for(let m=-1;m<=1;m++){let x=p(c,m),d=l(c*1.93,-.15,m*1.91);s.pole(x,d,.012,.006,11572325,4),s.pole(p(0,m),x,.021,.022,7358777,4)}}s.pole(p(0,-1),p(0,1),.03,.03,4536362)}s.mesh(e,"캠프 · 폴과 당김줄",void 0,!0);let i=new Ee({vertexColors:!0,side:ie,roughness:.93,emissive:16742443});return r.mesh(e,"호숫가 · 천막의 솔기",i,!0),()=>{i.emissiveIntensity=.018+.12*B(.07,-.08,o.sun.y)}}function $o({root:e}){let t=[];for(let o=0;o<2;o++){let r=new wt,s=new E,i=new E,a=(f,u,l,p,c,m,x)=>s.patch(12,8,(d,h)=>{let v=I*d,g=Math.PI*(h-.5);s.v(f+p*Y(v)*Y(g),u+c*xe(g),l+m*xe(v)*Y(g),x)});a(0,.06,0,.135,.115,.266,2896953),a(0,.178,.152,.077,.097,.083,1185563),s.pole([0,.183,.202],[0,.159,.296],.043,.009,14998195,6),s.pole([0,.04,-.205],[0,.158,-.29],.057,.002,2435116),s.mesh(r,"물닭").userData.noHorizon=!0;for(let f=0;f<4;f++)i.patch(32,1,(u,l)=>{let p=(u-.5)*4.85,c=.15+f*.09+l*(.012+.009*Y(8*p));i.v(c*xe(p),.018+f*.001,-f*.34+c*(Y(p)-.88)-.68*yt(p/2)**3,12903906)});let n=i.mesh(r,"수면의 잔금",new Te({transparent:!0,vertexColors:!0,opacity:.36,side:ie,depthWrite:!1}));n.userData.noHorizon=!0,e.add(r),t.push(r)}return o=>t.forEach((r,s)=>{let i=.036*o-s*.18;r.position.set(18+s*2.28+4.4*xe(i),-.9+.013*xe(o*2.1+s),6+7*xe(i-.9)),r.rotation.set(.058*xe(o*2+s),Math.atan2(4.4*Y(i),7*Y(i-.9)),.055*Y(2.3*o+s))})}function Yo(){let e,t="호수길 산책";function o(r,s){r.clear(),e?.remove(),e=document.createElement("dialog"),e.id="motosuTrail",e.setAttribute("aria-label","모토스호 · 물가와 전망길"),e.style.cssText="background:#122332;color:#fff5de;border:1px solid #d6c7a8;border-radius:18px;width:min(355px,90vw);max-height:83dvh;padding:18px;box-sizing:border-box;overflow:auto;margin:auto",e.innerHTML='<strong style="font-size:18px">모토스호 · 물가와 전망길</strong><p style="font-size:13px;color:#eed6be;line-height:1.55">솔숲 위 갈림길과 호반 합류길 사이에서 숲길과 물가 샛길이 갈라져요. 직접 움직이면 안내가 멈춰요.</p>';let i=s.z>=q-.1?12:s.z<=O+.1?16:null;function a(n,f=!1){let u=document.createElement("button"),l=f?{...ve[n],via:"spur"}:ve[n];if(u.style.cssText="color:inherit;background:#ffffff0c;border:1px solid #ffffff24;display:flex;align-items:center;justify-content:space-between;width:100%;border-radius:10px;gap:8px;min-height:44px;white-space:normal;word-break:keep-all;line-height:1.35;font-size:14px;padding:7px 12px;margin-top:5px",l){f?(u.dataset.loop="spur",u.textContent=n===12?"물가 샛길로 솔숲 위까지":"자갈만으로 내려가 호반까지",u.style.background="#20545a"):(u.dataset.stop=n,u.textContent=l.title);let p=document.createElement("span");p.style.cssText="flex:none;color:#acdcea;font-variant-numeric:tabular-nums";let c=st(s,l).reduce((m,x,d,h)=>m+Yt(x.x-(h[d-1]||s).x,x.z-(h[d-1]||s).z),0);p.textContent=c<.15?"현재 위치":`${Math.round(c)} m`,u.append(p)}else u.textContent="닫기";u.onclick=()=>{e.close(),l&&r.walk(l)},e.append(u)}i!==null&&a(i,!0);for(let[n,f]of[["물가 샛길",[14,15,13]],["솔숲 전망길",[12,16,7,1,6,0]],["첫해와 야영지",[3,2,8,9,11]],["남쪽 호반",[4,10,5]]]){let u=document.createElement("h3");u.style.cssText="font-size:13px;margin:16px 0 6px;color:#e4c59d",u.textContent=n,e.append(u);for(let l of f)a(l)}a(-1),document.body.append(e),e.showModal()}return{label:t,route:st,open:o,outlook:r=>ve.find((s,i)=>i!==3&&Yt(r.x-s.x,r.z-s.z)<1.3),dispose(){e?.remove()}}}function Jt(e){let t=[Nt,zt,$t,Kt,Ot,qt].map(l=>l(e)).filter(l=>typeof l=="function"),o=Zo(e),r=$o(e),s=Yo();o(),r(0);let i,a=e.scene.children.find(l=>l.isDirectionalLight&&l.castShadow),n=a?.target.position.clone(),f=new ce;function u(l,p,c){a&&(f.set(l,p,c).sub(a.target.position),f.lengthSq()!==0&&(a.target.position.add(f),a.position.add(f),e.renderer.shadowMap.needsUpdate=!0))}return{height:L,nav:Dt,trail:s,offset:4.2,replayFrame:{pitch:0,fov:22.8},photo:ve[2],tick(l){let{x:p,y:c,z:m}=e.camera.position;u(Math.round(p/10)*10,Math.round(c/10)*10,Math.round(m/10)*10),i===void 0&&(i=e.camera.far,e.camera.far=34e3,e.camera.updateProjectionMatrix()),o(),r(l.t);for(let x of t)x(l)},dispose(){i!==void 0&&(e.camera.far=i,e.camera.updateProjectionMatrix()),n&&u(n.x,n.y,n.z),s.dispose()}}}worldResult=Jt(worldContext);worldResult.schedule={dawn:1798752647696,rise:1798754087696,contact:1798755921333,full:1798756210604,end:1798757007888};
return worldResult}
