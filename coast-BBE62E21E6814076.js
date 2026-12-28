/*gornergrat*/export function build(worldContext){let worldResult;
var ee=F("BoxGeometry");var H=F("BufferAttribute"),te=F("BufferGeometry");var D=F("Color");var X=F("CylinderGeometry");var k=F("DoubleSide");var oe=F("IcosahedronGeometry");var re=F("InstancedMesh");var ne=F("MathUtils");var ae=F("Mesh");var O=F("MeshStandardMaterial");var se=F("Object3D");var ce=F("Quaternion");var Z=F("ShaderMaterial");var ie=F("SphereGeometry");var pe=F("UniformsLib"),le=F("UniformsUtils");var Y=F("Vector3");function F(t){return worldContext.T[t]}var E=Math.PI/180,{lerp:A,smoothstep:G}=ne,{sin:$,cos:ye,floor:z,abs:w}=Math,W=(t,d)=>{let x=Math.imul(t,1597334677)^Math.imul(d,3812015801);return x=Math.imul(x^x>>>15,2246822519),((x^x>>>13)>>>0)/2147483648-1};function T(t,d){let x=z(t),a=z(d),r=t-x,s=d-a;return r*=r*(3-2*r),s*=s*(3-2*s),A(A(W(x,a),W(x+1,a),r),A(W(x,a+1),W(x+1,a+1),r),s)}function I(t,d,x){return[d*$(t*E),1.65+d*Math.tan(x*E),-d*ye(t*E)]}function P(t,d,x,a,r,s,i="field"){let e=(a+1)*(r+1),p=new Float32Array(3*e),o=new Float32Array(3*e),l=new(e>65535?Uint32Array:Uint16Array)(6*a*r);for(let f=0,c=0,u=0;f<=r;f++)for(let C=0;C<=a;C++,c++){let h=s(C/a,f/r,C,f);for(let S=0;S<3;S++)p[c*3+S]=h[S],o[c*3+S]=h[S+3];if(C===a||f===r)continue;let g=c+a+1;l[u++]=c,l[u++]=g,l[u++]=c+1,l[u++]=c+1,l[u++]=g,l[u++]=g+1}let n=new te;n.setAttribute("position",new H(p,3)),n.setAttribute(i,new H(o,3)),n.setIndex(new H(l,1)),n.computeVertexNormals();let m=new ae(n,x);return m.name=d,t.add(m),m}function K(t,d,x,a,[r,s,i],e){let p=[];for(let o=1;o<a.length;o++){let[l,n,m]=a[o-1],[f,c,u]=a[o],C=Math.ceil((f-l)*r);for(let h=0;h<C;h++){let g=h/C,S=A(l,f,g),_=$(Math.PI*g)*i*(T(S*1.7,8)+.49*T(S*5.9,3)+.24*T(S*11,6));p.push([S,A(n,c,g)+_,A(m,u,g)])}}return p.push(a[a.length-1]),P(t.root,d,x,p.length-1,s+2,(o,l,n,m)=>{let[f,c,u]=p[n],C=Math.max(0,(m-2)/s),[h,g,S,_,v,y=0]=e(f,c,u,C);return m<2&&(h+=(2-m)*u*.13,g-=m?5:30),[...I(f+y,h,g),S,_,v]})}var J=`
  float grain(vec2 p){
    vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
    q += dot(q, q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float vein(vec2 p){
    vec2 i=floor(p), u=fract(p); u=u*u*(3.-2.*u);
    return mix(mix(grain(i),grain(i+vec2(1.,0.)),u.x),
               mix(grain(i+vec2(0.,1.)),grain(i+1.),u.x),u.y);
  }
`,ue=t=>({...le.clone(pe.fog),solarDir:{value:t.sun},solarTint:t.solarRGB,freeTime:t.clock}),me=`
  #include <fog_pars_vertex>
  attribute vec3 field;
  varying vec3 vField, vP, vN;
  void main(){
    vField=field; vP=position; vN=normal;
    vec4 mvPosition=modelViewMatrix * vec4(position,1.);
    gl_Position=projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,de=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function fe(t,d,x){return new Z({name:"Wind slab · blue ice · exposed ribs",side:k,fog:!0,uniforms:{...ue(t),bed:{value:new D(d)},blue:{value:new D(x)}},vertexShader:me,fragmentShader:`
      #include <fog_pars_fragment>
      uniform vec3 solarDir, solarTint, bed, blue;
      varying vec3 vField, vP, vN;
      ${J}
      void main(){
        vec3 n = normalize(vN + vec3(0.,.00001,0.));
        vec3 face = normalize(cross(dFdx(vP),dFdy(vP)));
        if(dot(n,face)<0.) n=-n;
        n=normalize(mix(n,face,.32));
        float level=clamp(vField.y,0.,1.);
        vec2 p=vec2(vP.x*.83+vP.z*.62+vP.y*.18, vP.y+.23*vP.z-.16*vP.x);
        float veinA=vein(p*vec2(.046,.021));
        float fracture=vein(p*vec2(.17,.055)+veinA*2.9);
        float grit=vein(p*vec2(.51,.63)+fracture*1.8);
        float shale=vein(p*vec2(.06,.51)+veinA*3.8);
        float trap=veinA*.41+fracture*.36+grit*.23-.5;
        float cover = n.y + vField.x + trap*.74 + .19*(shale-.5);
        float snow = smoothstep(.61,.79,cover);
        float ice = smoothstep(.55,1.,vField.x) * (.38+.56*fracture);
        vec3 stone = bed * (.51+.69*shale+.7*trap) * mix(.59,1.27,level);
        vec3 white = mix(vec3(.86,.924,.975),vec3(.32,.66,.77),ice);
        vec3 base=mix(stone,white*(.89+.19*grit),snow);
        float h=solarDir.y;
        float day=smoothstep(-.162,.054,h), high=smoothstep(.04,.41,h);
        float clearance = vField.z + .36*trap;
        float open = smoothstep(clearance-.35,clearance+.48,h*57.296);
        float dawn = (1.-smoothstep(.014,.154,h));
        vec3 sky = blue*(.073+.39*day+.21*high)*(.49+.45*max(0.,n.y)+.20*level);
        float mu=dot(n,solarDir)+.12*trap;
        float light = clamp(mu,0.,1.);
        vec3 rose=mix(solarTint,vec3(1.,.224,.182),.73*dawn);
        float direct = open*(.79+.82*day+.54*high)*light;
        float rim = pow(1.-clamp(dot(n,normalize(cameraPosition-vP)),0.,1.),3.);
        // Low-angle light diffusing through the crest, even on blue ice.
        float wrap = dawn*smoothstep(-.34,.41,mu)*smoothstep(.59,.98,level);
        vec3 sum = base * (sky * (1.-.21*open*wrap) + rose*direct);
        sum += (.15*rim+.034+.42*wrap)*level*snow*open*rose;
        gl_FragColor=vec4(sum,1.);
        ${de}`})}function he(t,d,x,a,r){let i=t.low?11:17,e=28+i,p=19/28,o=c=>Math.sign(c)*(w(c)*p+720*(Math.max(0,w(c)-28)/i)**3),l=new O({vertexColors:!0,roughness:.92});l.customProgramCacheKey=()=>d,l.onBeforeCompile=c=>{c.uniforms.solarDir={value:t.light.sun},c.vertexShader=`varying vec3 vLocal;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),c.fragmentShader=`varying vec3 vLocal; uniform vec3 solarDir;
`+J+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+r)};let n=P(t.root,d,l,e*2,e*2,(c,u,C,h)=>{let g=o(C-e),S=o(h-e),_=x(g,S);return[g,_,S,...a(g,_,S).toArray()]},"color");n.receiveShadow=!0;let m=n.geometry.attributes.position,f=c=>{if(w(c)<=19)return e+c/p;let u=28;for(;u<e-1&&o(u+1)<w(c);)u++;return e+Math.sign(c)*(u+(w(c)-o(u))/(o(u+1)-o(u)))};return(c,u)=>{if(w(c)>=o(e)||w(u)>=o(e))return x(c,u);let C=f(c),h=f(u),g=z(C),S=z(h),_=g+(2*e+1)*S,v=_+2*e+1,y=C-g,R=h-S,N=m.getY(_+1),V=m.getY(v);return y+R<=1?(1-y-R)*m.getY(_)+y*N+R*V:(y+R-1)*m.getY(v+1)+(1-y)*V+(1-R)*N}}function b(t,d,x=!0,a={}){let r=new Map,s=new se,i=new Y(0,1,0);function e(l,n,m,f,c,u,C,h,g=0,S=0,_=0){s.position.set(n,m,f),s.scale.set(c,u,C),g?.isQuaternion?s.quaternion.copy(g):s.rotation.set(_,g,S,"YXZ"),s.updateMatrix(),r.has(l)||r.set(l,[]),r.get(l).push([s.matrix.clone(),new D(h)])}function p(l,n,m,f){let c=new Y(n[0]-l[0],n[1]-l[1],n[2]-l[2]),u=c.length();u&&e("rod",(l[0]+n[0])/2,(l[1]+n[1])/2,(l[2]+n[2])/2,m,u,m,f,new ce().setFromUnitVectors(i,c.normalize()))}function o(){let l=new O({roughness:.79,...a});for(let[n,m]of r){let f=n==="rod"?new X(1,1,1,t.low?4:6,1,!0):n==="round"?new X(1,1,1,t.low?12:24):n==="leaf"?new oe(1,0):n==="dome"?new ie(1,t.low?16:32,t.low?7:12,0,Math.PI*2,0,Math.PI/2):new ee,c=new re(f,l,m.length);c.name=d+" · "+n,m.forEach(([u,C],h)=>{c.setMatrixAt(h,u),c.setColorAt(h,C)}),c.castShadow=x,c.receiveShadow=x,t.root.add(c)}return r.clear(),l}return{put:e,rod:p,finish:o,box:(...l)=>e("box",...l)}}function ge(t,d,x){let a=new Z({uniforms:ue(t.light),side:k,depthWrite:!1,transparent:!0,forceSinglePass:!0,fog:!0,vertexShader:me,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float freeTime;
      uniform vec3 solarDir,solarTint;
      varying vec3 vField;
      ${J}
      void main(){
        float t=freeTime*.27, x=vField.x, y=vField.y;
        vec2 f=vec2(5.1*x-t,1.53*y+vField.z);
        float billow=vein(f)+.43*vein(f*3.7+vec2(t,-t*.37));
        float center=abs(y+.48*(billow-.58));
        float a = smoothstep(.0,.08,x)*(1.-smoothstep(.15,1.,x))*(1.-smoothstep(.07,.78,center));
        float day=smoothstep(-.14,.045,solarDir.y);
        vec3 c=mix(vec3(.085,.136,.241),vec3(.65,.8,1.)+solarTint*.47,day);
        gl_FragColor=vec4(c,.48*a*smoothstep(.26,1.06,billow));
        ${de}`});x.forEach(([r,s,i,e,p,o,l],n)=>{let m=P(t.root,d,a,10,2,(f,c)=>[r+e*f,s+p*f+l*(c*2-1)*(.28+.72*f)+$(f*7+n)*l*.11,i+o*f,f,2*c-1,9*n+.4]);m.userData.noHorizon=!0})}var{sin:M,cos:B,abs:L,max:q,min:U,exp:j}=Math;function Ae(t,d){let{low:x}=t;K(t,"Nordend · Dufourspitze · Lyskamm",d,[[86,-5,1780],[92,3.9,1800],[102,3.6,1860],[109,3.72,1840],[111,3.8,1760],[113,4.14,1590],[115,6.18,1600],[116.4,7.61,1540],[117.9,7.82,1515],[119,8.55,1500],[120.8,9,1492],[122.1,9.42,1470],[123.4,9.83,1445],[124.32,10.48,1450],[124.8,10.19,1460],[125.9,9.63,1464],[126.8,9.72,1470],[127.8,10.05,1473],[128.64,10.54,1478],[129.16,10.21,1478],[129.72,9.65,1500],[131.2,9.23,1530],[131.76,8.9,1540],[133,8.39,1565],[134,7.72,1600],[135,7.31,1670],[136.4,7.66,1730],[138.7,7.01,1770],[140.1,7.26,1810],[141.8,6.73,1700],[143.5,7.17,1610],[145,8.13,1510],[147.3,9.59,1450],[149.36,10.32,1410],[151.6,9.68,1390],[154,10.14,1330],[157.2,9.08,1325],[161,7.85,1360],[164.3,7.4,1360],[167,6.3,1440],[171,1,1450],[177,-7,1520]],x?[2.7,27,.18]:[4.2,46,.18],(r,s,i,e)=>{let p=j(-(((r-135)/6.3)**2))+.85*j(-(((r-117)/8)**2)),o=r+2.3*M(r*.38)*e+.34*T(r*.55,e*6),n=(L(T(o*.47,1+e*1.5))+.41*L(T(o*1.26,e*3))+.14*T(o*3.6,e*8)-.54)*(1-.52*p)*M(e*3.08)**.64,m=.044*M(e*30+i*.01)*p*M(e*3.14),f=i*(1-.52*e-.074*n+m),c=A(s,-18,e**1.22)-1.7*n-1.07*p*e,u=.46+p*.3+m*2.6-.51*G(e,.24,.64)-.47*n;return[f,c,u,1.04-1.61*e,-1.4+e*11+p*.53,1.3*e*M(r*.25)]}),K(t,"Castor · Pollux · Breithorn",d,[[151,-9,1360],[158,4.65,1370],[163,7.63,1280],[168,7.45,1270],[173.5,9.12,1190],[177,7.99,1150],[180,8.42,1100],[182.4,9.5,1070],[186.2,7.77,1020],[190.2,8.25,1010],[194,10.18,990],[196.8,9.78,995],[199.4,10.34,1e3],[202.7,9.95,1005],[206.2,10.64,986],[209,10.6,975],[211.4,10.88,977],[214,10.3,970],[217,8.76,990],[221,7.65,1020],[225,6.87,1070],[228,7.44,1130],[230,6.89,1160],[233,4.64,1180],[239,3.67,1450],[248,-3,1430]],x?[1,16,.25]:[1.65,23,.25],(r,s,i,e)=>{let p=T(.29*r+M(5*e)*.46,4*e)+.32*T(.94*r,e*4),o=M(3.14*e)*p;return[i*(1-.58*e+o*.073),A(s,-23,e**1.28)+o,.45+.1*p-.32*e,1-e*1.5,-1.27+10*e,2*e]}),K(t,"Mattertal · Weisshorn · Dom · Findel",d,[[205,-6,1970],[222,4,1800],[235,3.6,1660],[244,3.98,1700],[252,3.23,1970],[260,2.5,2120],[268,1.36,2400],[277,3.2,2070],[284,3.89,1950],[292,5.41,1810],[296,4.14,1740],[301,5.12,1730],[307,4.62,1860],[314,5.55,2010],[317,4.54,2100],[323,4.2,2090],[330,4.36,2180],[334,4.5,2150],[338.2,5.54,2060],[343,4.6,2240],[352,1.24,2440],[360,1.6,2250],[368,2.1,2100],[374,3.59,2030],[382,5.44,1970],[384.8,6,1950],[390,4.73,1900],[396,4.3,1840],[405,2.4,1750],[410,2.47,1780],[417,5.72,1640],[420,6.4,1690],[422,4.93,1710],[425,6.01,1680],[429,6.15,1640],[431,5.1,1590],[437,3.27,1600],[443,5.62,1510],[447,5.05,1440],[449,4,1440],[451,4.56,1430],[454,3.94,1470],[468,3.69,1480],[478,-8,1490]],x?[.94,10,.38]:[1.52,15,.38],(r,s,i,e)=>{let p=T(.33*r+e*.34,3*e)+.44*T(r*.98,5*e);return[i*(1-.69*e+.1*M(e*3.14)*p),A(s,-24,e**1.27)+p*e*2,.41-e*.51+.12*p,.71-e,-.94+9*e,3*e*B(r*.13)]})}function Ge(t,d){let x=[[8.04,-.17,.03,.16,4],[7.97,-.41,-.05,.24,10],[7.65,-.68,.12,.4,18],[7.14,-.88,.38,.91,31],[6.39,-1.32,.67,1.26,45],[6.02,-1.43,.75,1.32,47],[5.22,-1.89,1.31,1.94,70],[4.68,-2.18,1.55,2.58,79],[4.4,-2.41,1.94,2.84,92],[3.99,-2.79,2.14,3.17,106],[3.86,-2.96,2.51,3.68,119],[3.61,-3.35,2.73,3.82,129],[2.8,-4.32,3.19,4.79,160],[2,-5.53,3.71,5.77,183],[1.7,-6.31,4,6.09,200],[.18,-7.76,4.44,7.74,247],[-1.41,-9,5.02,9.61,298],[-4.5,-12.6,6.45,13,341],[-11,-17,7,16,383]],a=t.low?54:84,r=t.low?54:90,s=12;P(t.root,"Matterhorn · east wall & Hörnligrat",d,a+s,r,(i,e,p)=>{let o=p>a?1-(p-a)/s:p/a,l=e*(x.length-1),n=U(Math.floor(l),x.length-2),[m,f,c,u,C]=x[n].map((Fe,_e)=>A(Fe,x[n+1][_e],l-n)),h=o<=2/3,g=h?o*1.5:(1-o)*3,S=A(h?f:u,c,g),_=M(g*3.14)*U(1,e*7),v=T(S*2+m*.79,m*.35)+T(5*S+m,3*m)*.34,y=T(S*10,e*43),R=1350-C*g+(h?21:-6)*(1-g)+_*(19*v+3.4*y),N=p>a?M(o*Math.PI)*U(1,e*6):0,V=R+N*(115+e*490),Se=.11*M(m*13-S*1.72)+.057*y,Q=U(1,e*8),Te=265.65+S+Q*(.086*y+.052*v),Me=(h?.22:.11)+.29*(1-Q)+.32*G(e,.59,.86)+Se-.16*v;return[...I(Te,V,m+.074*Q*y-N*.62),Me,1-.96*e,-1.15+e*e*8.4+(h?0:.74)]})}function Be(t,d){function x(a,r,s){P(t.root,a,d,s,t.low?57:96,(i,e)=>{let p=e*(r.length-1),o=U(Math.floor(p),r.length-2),[l,n,m,f,c]=r[o].map((y,R)=>A(y,r[o+1][R],p-o)),u=i*2-1,C=B(c*E),h=M(c*E),g=u+.045*M(21*e)+.023*T(e*18,3),S=L(T(g*1.2+e,58*e+g)+.36*T(g*12,e*109)),_=j(-(((L(g+.19)-.46)/.048)**2))+.48*G(L(u),.7,1),v=6*S+3*T(i*16,e*32);return[l+u*f*C,n-13*u*u-v+_*3,m+u*f*h,.72+.34*S-.9*_,.39*(1-e),4+9*e]})}x("Grenzgletscher · icefall",[[1020,126,1110,112,0],[898,34,925,108,-22],[742,-11,700,103,-50],[577,-46,558,111,-69],[310,-62,442,103,-78],[46,-69,410,106,-87],[-302,-78,390,86,-82],[-580,-104,319,46,-65],[-911,-155,151,4,-49]],t.low?25:39),x("Gorner · upper ice",[[1268,67,503,101,-68],[961,16,394,90,-76],[704,-44,374,81,-89],[486,-55,389,65,-98],[247,-74,416,22,-108]],t.low?14:25)}function ve(t){return he(t,"Sastrugi · packed traverse",(a,r)=>{let s=q(0,L(r)-15.5),i=q(0,a-6.25,-a-15.4),e=.044*M(.41*a+.28*r)+.036*T(a*.48,r*.8)-.002*r,p=G(q(i,s),0,9),o=G(-a,14,22)*G(-r,13,22)*(1-G(-a,51,70))*(1-G(-r,44,63)),l=3.9*T(a*.115,r*.116)+1.55*T(.32*a,r*.44);return A(e-.11*i-(.57*s+.15*i)*p+p*l,-8.5,o)},(a,r,s)=>{let i=G(q(L(s)-14,a-5,-a-14),0,7),e=G(T(.39*a,.09*s)+T(.8*a,.71*s)*.36,-.39,.76);return new D(14937594).lerp(new D(5395556),i*e).multiplyScalar(.96+.054*T(a*.79,s*.156)-.09*j(-(((s+.21*a)*.35)**2)))},`
    vec2 p=vLocal.xz;
    float brushed=vein(p*vec2(1.6,4.3)+vein(p*1.7)*2.8);
    float speck=grain(floor(p*136.));
    vec2 stepUV=vec2((p.x+4.)*1.71,p.y+.21*p.x-.16*sin(p.x));
    float heel=floor(stepUV.x);
    vec2 shoe=vec2((fract(stepUV.x)-.5)*1.96, (stepUV.y-.127*cos(heel*3.14159))*5.7);
    float printMask=(1.-smoothstep(.34,.51,length(shoe)))*(1.-smoothstep(5.,12.,abs(heel)));
    float sole=.24+.19*step(.34,fract(shoe.x*6.1));
    diffuseColor.rgb *= .91+.12*brushed+.085*speck-printMask*sole;
    diffuseColor.rgb += vec3(.76,.9,1.)*smoothstep(.985,1.,speck)*smoothstep(-.02,.1,solarDir.y);
  `)}function Re(t){let d=b(t,"Kulm · masonry"),x=b(t,"Observatory · shutters",!0,{roughness:.41,metalness:.44}),a=b(t,"Kulm · window light",!1),r=-.7,s=B(r),i=M(r),e=(o,l,n)=>[-33+s*o+i*n,l,-29-i*o+s*n],p=(o,l,n,m,f,c,u)=>d.box(...e(o,l,n),m,f,c,u,r);p(0,-9,0,15,6,32,5920597),p(0,-2,0,10,12.5,25,8549478);for(let o=0;o<5;o++){p(.02,-6.7+2.63*o,0,10.45,.24,24.6,11642263);for(let l=-4;l<=4;l++){let n=l*2.28,m=-5.56+2.62*o;p(5.06,m,n,.16,1.84,1.22,3946290),a.box(...e(5.16,m,n),.1,1.54,.84,(l+o*7)%3?2504002:16761718,r),p(5.23,m-.88,n,.38,.13,1.41,15066587),t.low||p(5.24,m,n,.1,1.56,.057,9601899)}}p(0,4.25,0,11.55,.49,26,4670794),p(0,4.56,0,11.51,.25,26,15988478);for(let o of[-1,1]){let l=12.48*o,n=o===1?7.64:7.1,m=e(.5,0,l),f=m[0],c=m[2];d.put("round",f,(n-12)/2,c,4.02,n+12,4.02,9865080);for(let u=0;u<6;u++){let C=n-.6-u*2.62;d.put("round",f,C,c,4.17,.18,4.17,u?10853519:15002620);for(let h=-2;h<=2;h++){let g=r+h*.58;d.box(f+4*B(g),C-1.26,c-4*M(g),.29,1.46,1,3158331,g)}}x.put("round",f,n,c,4.2,1.14,4.2,10198954),x.put("dome",f,n+.5,c,4.02,3.94,4.02,14212836);for(let u=0;u<12;u++){let C=(u+.5)*Math.PI/12,h=o*.65;x.box(f+4.01*B(C)*B(h),n+.5+4*M(C),c-4.01*B(C)*M(h),1.13,.26,.91,5397618,h,C-Math.PI/2);for(let g of[-.52,.52])x.box(f+4.06*B(C)*B(h)+g*M(h),n+.5+4.05*M(C),c-4.06*B(C)*M(h)+g*B(h),1.1,.17,.09,15857143,h,C-Math.PI/2)}}for(let o=0;o<12;o++)p(7.6+.5*o,-6.27-o*.27,8.5,.59,.34,3.9,11910859);return d.finish(),x.finish(),a.finish()}function be(t,d){let x=b(t,"Belvedere · steel and larch"),a=b(t,"Viewing scope",!0,{metalness:.56,roughness:.37});for(let s of[-14.65,6.56])for(let i=0;i<=12;i++){let e=2.54*(i-6),p=d(s,e);if(x.box(s,p+.446,e,.109,1.19,.112,4474955),x.box(s,p+1.028,e,.143,.046,.155,14542575),!i)continue;let o=e-2.54,l=d(s,o);for(let n of[.28,.58,.93,.988])x.rod([s,l+n,o],[s,p+n,e],n<.9?.013:n<.98?.063:.032,n<.9?7172984:n<.98?7622720:14871551);i%3===0&&x.box(s+.069,p+.69,e,.024,.13,.075,12727076)}for(let[s,i]of[[-13.92,13.09],[5.76,-7.87]]){let e=d(s,i),p=s<0?-1:1;a.put("round",s,e+.09,i,.29,.21,.29,3159871),a.put("round",s,e+.71,i,.101,1.28,.101,5268597);for(let o of[-.19,.19])a.box(s,e+1.36,i+o,.15,.46,.063,9017508),a.put("round",s,e+1.56,i+o*.48,.092,.64,.092,14068833,0,-Math.PI/2+p*.13),a.put("round",s+.34*p,e+1.605,i+o*.48,.096,.093,.096,2371641,0,-Math.PI/2+p*.13)}x.finish(),a.finish();let r=b(t,"Frost-riven schist",!0);for(let s=0;s<(t.low?104:220);s++){let i=t.random()*37-22,e=t.random()*42-21,p=q(L(e)-14.6,i-5.26,-i-13.42);if(p<=0)continue;let o=U(.89,p*.47)*(.35+t.random()),l=o*(.42+t.random()*.52),n=d(i,e),m=t.random()*.74;r.put("leaf",i,n,e,o,l,.69*o,s%2?6972512:4802642,m,.26),r.put("leaf",i,n+.46*l,e,.92*o,.65*l,o*.64,14872575,m,.26)}r.finish()}function Le(t){let a=b(t,"Valais · flagstaff");a.rod([6.54,-.4,14.88],[6.54,4.38,14.88],.046,12896456),a.put("leaf",6.54,4.42,14.88,.084,.091,.084,13211475),a.finish();let r=new O({side:k,roughness:.9});r.onBeforeCompile=i=>{i.uniforms.now=t.light.clock,i.vertexShader=`attribute vec3 field; varying vec2 cloth; uniform float now;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      cloth=field.xy;
      float u=cloth.x, wave=9.*u-now*4.15+cloth.y;
      transformed.z+=u*(.18*sin(wave)+.09*sin(wave*2.1));
      transformed.y+=u*(.072*cos(wave)+.053*sin(6.*u-now*2.));
      transformed.x+=u*.061*sin(now*2.);
    `),i.fragmentShader=`varying vec2 cloth;
`+i.fragmentShader.replace("#include <color_fragment>",`
      vec2 q=abs(cloth-.5);
      float crossMask=1.-max(smoothstep(.092,.101,min(q.x,q.y)),smoothstep(.304,.319,max(q.x,q.y)));
      diffuseColor.rgb=mix(vec3(.87,.009,.021),vec3(.98),crossMask);
    `)},r.flatShading=!0;let s=P(t.root,"Swiss square · woven cross",r,20,8,(i,e)=>[6.54-.052-i*1.19,4.31-e*1.22-.13*i,14.88+.23*i,i,e,0]);s.receiveShadow=!0,s.castShadow=!0}function Ce(t){let d=fe(t.light,7497333,10996474);Ae(t,d),Ge(t,d),Be(t,d);let x=ve(t),a=Re(t);return be(t,x),Le(t),ge(t,"Blown summit flour",[[...I(265.58,1341,8.02),-42,4,-58,8],[...I(124.3,1448,10.46),-71,5,-43,9],[...I(149.4,1408,10.26),-55,3,-29,7]]),{height:x,offset:-4,photo:{x:-6,z:8,az:266,pitch:2.2,title:"마터호른 · 회른리 능선의 첫 홍조",first:!0},tick({sun:r}){a.emissive.setRGB(.26,.106,.024).multiplyScalar(1-G(r.y,-.065,.11))}}}worldResult=Ce(worldContext);worldResult.schedule={dawn:1798786005346,rise:1798787445346,contact:1798790998849,full:1798791183233,end:1798791939355};
return worldResult}
