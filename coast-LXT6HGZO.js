import{$ as ie,Ba as le,Da as ue,E as se,G as J,La as X,O as F,Q as K,V as Q,x as re}from"./coast-HFYW5AZ5.js";import"./coast-OEN5RKOC.js";var fe=-7.7,Z=2*Math.PI,{sin:m,cos:C,abs:ge,min:be,max:Y}=Math;function he(e){let r=[],n=[],h=[],x=0;function l(a,t,f,p,z,T=1/0){let s=e?Math.ceil(p*.64):p,d=r.length/3,o=++x*2.31,c=new J(f),v=z[0];for(let i of z){let[g,G,B,N,M=0]=i,[S,q,W,D,ee=0]=v,te=Y(1,Math.ceil((g-S)/(e?T*1.72:T)));for(let I=1;I<=te;I++){let A=I/te,b=S+(g-S)*A,oe=a+ee+(M-ee)*A,ne=t+q+(G-q)*A,me=W+(B-W)*A,pe=D+(N-D)*A,j=r.length/3,xe=.95-.27*Y(0,be(1,(B-W+.5*(N-D))/(.12+g-S)));for(let _=0;_<s;_++){let y=Z*_/s+.085*m(.56*b+o)+.04*C(Z*_*3/s+o),k=C(y),R=m(y),V=m(y*3+o+.24*b)+.65*C(5*y+.58*o-.32*b),ce=Y(0,1-4*ge(m(4*y+.49*o+.19*b+.18*V))),P=m(13*y+o+6*b)*m(4.7*b-7*y),ae=1+.072*V-.152*ce+.043*P+.04*m(7*y+2.6*b+o),U=oe+pe*ae*k*(1.34-.34*k*k),L=ne+me*ae*R*(1.28-.28*R*R),ve=b+.07*(U-oe)+.14*(L-ne)+.082*m(U*2+L*.71+o)+.031*P;r.push(U,ve,L);let E=xe*(1+.11*V-.42*ce+.115*P+.1*m(2.2*b+o));if(n.push(c.r*E,c.g*E,c.b*E),j!==d){let O=j+_,H=j+(_+1)%s;h.push(O-s,O,H-s,H-s,O,H)}}}v=i}let w=r.length/3-s;for(let i of[d,w]){let[g,G,,,B=0]=i===d?z[0]:v,N=r.length/3;r.push(a+B,g+(i===d?-.08:.08),t+G),n.push(c.r,c.g,c.b);for(let M=0;M<s;M++){let S=i+M,q=i+(M+1)%s;i===d?h.push(N,S,q):h.push(N,q,S)}}}function u(){let a=new K;return a.setAttribute("position",new F(r,3)),a.setAttribute("color",new F(n,3)),a.setIndex(h),a.computeVertexNormals(),a}return{stack:l,geometry:u}}function we(e){e(52,-7,11640974,36,[[-9,-.5,3.7,3.6],[-6.9,-.4,3.35,3.1],[-5.5,-.42,2.68,2.61],[-4.4,-.32,2.56,2.24],[-4.1,-.34,2.76,2.19],[-3.2,-.28,2.23,1.97],[-2.15,-.21,1.96,1.77],[-1.67,-.15,1.69,1.49],[-1.39,-.19,1.82,1.65],[-.74,-.08,1.61,1.48],[.19,-.15,1.57,1.25],[1.22,.03,1.32,1.17],[1.43,.03,1.46,1.29],[2.39,.13,1.36,1.26],[3.27,.26,1.24,1.13],[3.62,.23,1.33,1.14],[4.15,.31,1.03,1],[4.38,.31,1.15,1.14],[5.35,.26,1.04,.93],[5.87,.34,.92,.88],[6.22,.25,.84,.75],[6.49,.37,.57,.59],[6.65,.51,.32,.4]],.21),e(52,-6.26,12628120,22,[[5.31,-.1,.54,.68],[6.25,.02,.55,.7],[6.86,.12,.51,.59,-.06],[7.31,.14,.44,.53],[7.46,.18,.5,.56],[8.02,.26,.36,.4,.07],[8.23,.32,.27,.31,.14],[8.33,.39,.14,.18,.18]],.15),e(51.86,-7.27,10259578,18,[[5.42,.17,.48,.56],[6.41,.04,.4,.54],[6.79,-.08,.32,.36],[7.21,-.09,.29,.34,.09],[7.45,-.17,.2,.27,.09],[7.54,-.24,.09,.15,.11]],.16),e(50.7,-7.82,9930616,19,[[-5,-.4,1.27,1.19],[-2.4,-.27,.84,.73],[-1.56,-.26,.76,.72],[.28,.06,.52,.55],[1.84,.24,.51,.43,.21],[2.25,.27,.41,.42,.21],[3.95,.52,.37,.33,.4],[5.29,.68,.15,.27,.66]],.31),e(51.26,-5.55,11244410,16,[[-6,.53,1.18,1.53],[-3.1,.14,.94,1.17],[-2.78,.23,.83,1],[-.39,0,.53,.65],[.1,.07,.43,.54],[1.63,-.12,.24,.34,.24],[2.17,-.23,.15,.24,.33]],.39),e(51,-7.5,9993832,27,[[-9,0,5.65,5.3],[-7.4,0,5.39,4.7],[-6.72,.16,4.92,4.61],[-6.43,.32,5.12,4.7],[-5.95,-.3,4.24,4.1],[-5.58,-.12,3.15,3.23]]),e(49,-10.24,11375478,18,[[-8.8,-.3,2.4,2.9],[-6.1,-.2,2.1,2.35],[-5.9,-.3,2.23,2.27],[-4.16,0,1.42,1.27],[-3.82,.12,1.5,1.4],[-3.32,.39,.82,1.07],[-2.44,.74,.31,.61]],.53),e(50.3,-4.72,10257516,18,[[-9,0,2.4,3],[-6.14,.29,2.13,2.8],[-5.96,.35,2.32,2.55],[-5.42,.12,2.04,2.3],[-4.21,-.17,1.36,1.84],[-3.86,-.32,1.06,1.62],[-3.35,-.71,.45,.75]],.62)}function ye(e){e(98,-30.61,9930356,28,[[-9,0,6.15,5.4],[-6.22,-.3,5.65,4.96],[-4.3,-.32,5.22,4.21],[-2.31,-.21,5.48,4.35],[-1.3,.1,5.81,4.14],[-.15,.44,6.43,4.37],[.72,.93,7.1,4.4],[1.3,1.63,7.97,4.12],[2.17,1.28,7.89,3.86],[2.83,.78,7.25,3.28],[3.24,-.54,6.16,3.03],[4.48,-1.57,4,2.61],[5.08,-2.33,2.28,1.63]],.58),e(98.6,-20.48,11048322,22,[[-9,0,2.82,3.14],[-6.27,.24,2.3,2.7],[-4.36,.32,1.66,2.19],[-2.67,.38,1.52,2.35],[-1.53,.26,1.83,2.13],[-.92,.03,2,2.3],[.25,-.52,2.61,2.44],[1.3,-1.45,3.17,2.71],[2.42,-1.66,2.83,2.36],[2.83,-2.05,2.4,2.1],[3.22,-2.36,1.77,1.27],[3.42,-3.13,.84,1.13]],.54),e(94,-31.36,8942949,19,[[-9,0,3.63,3.12],[-6.26,.5,2.66,2.51],[-3.54,.7,1.86,2.56],[-1.9,.96,2.24,2.68],[.22,1.41,2.47,2.96],[2.21,1.93,2.22,2.32],[3.74,2.12,1.28,1.62],[4.22,2.13,.55,1]],.68),e(100,-40,9798004,24,[[-9,0,10,6.18],[-5,.94,8.87,5.6],[-.39,.84,9.22,5.96],[2.12,1.6,8.73,5.77],[4.21,2.33,7.22,4.68],[5.01,1.93,5.53,4.58],[6.45,.63,4.16,2.62],[7.03,.43,2.04,1.76]],.82),e(92,-37.3,7826017,18,[[-9,0,3.52,4.24],[-5,-.17,2.59,3.1],[-3.6,.43,2.12,2.61],[-2.54,1.05,2.32,2.91],[-.2,1.6,2.06,2.43],[2.82,2.58,1.32,1.84],[3.48,3.01,.58,.92]],.6),e(93,-32.32,10586740,16,[[-2.18,0,1.13,1.66],[-1.36,.16,2,1.78],[-.54,.24,3.23,2.61],[.52,.42,3.78,2.93],[1.64,.72,2.76,2.35],[3.4,1.17,1.71,1.54]],.62),e(109,6.06,9731433,18,[[-9,0,3,2.2],[-7.2,0,2.82,1.95],[-6.92,.16,2.97,2.1],[-6,.51,2.23,1.66],[-5.57,1,1.37,1.34],[-4.82,1.09,.58,.76],[-4.52,1.43,.28,.44]]),e(131,14.37,10191981,19,[[-9,0,4.3,3.28],[-7.12,0,3.91,3.22],[-6.35,-.38,3.82,2.8],[-5.67,-.74,2.58,2.27],[-5.1,-1.14,2.07,1.87],[-4.1,-1.59,1.77,1.53],[-3.43,-1.91,.96,.94],[-3.36,-2.08,.39,.56]])}var de=`
 float chuGrain(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float chuNoise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(chuGrain(i),chuGrain(i+vec2(1.,0.)),f.x),
             mix(chuGrain(i+vec2(0.,1.)),chuGrain(i+1.),f.x),f.y)-.5;
 }
`;function ze(e){let r=new le({vertexColors:!0,roughness:.86});return r.onBeforeCompile=n=>{n.uniforms.chuSun=e,n.vertexShader=`varying vec3 chuRock;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   chuRock=position;
   #ifdef USE_INSTANCING
    chuRock=(instanceMatrix*vec4(position,1.)).xyz;
   #endif`),n.fragmentShader=de+`varying vec3 chuRock; uniform vec3 chuSun;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 p=chuRock;
    vec2 bed=vec2(p.z-.21*p.y+.38*p.x,p.y-.15*p.z-.078*p.x);
    float stain=chuNoise(bed*vec2(1.7,.49));
    float flint=chuNoise(bed*vec2(3.1,8.2)+stain);
    float scale=max(length(dFdx(p)),length(dFdy(p)));
    float grit=chuNoise((p.xy+p.z*vec2(.7,-.45))*23.)*(1.-smoothstep(.018,.067,scale));
    float salt=chuNoise(bed*61.)*(1.-smoothstep(.006,.022,scale));
    vec2 joints=bed*vec2(3.3,5.6)+vec2(.74,1.)*(stain+.29*flint+.13*grit)+.42*sin(bed.yx*1.9);
    vec2 line=abs(sin(joints)),pixel=fwidth(joints);
    vec2 seam=(1.-smoothstep(vec2(.017),vec2(.084)+pixel,line))/(1.+pixel*6.);
    float crack=max(seam.x,seam.y*.85)*smoothstep(-.41,.03,flint-stain);
    float calcite=seam.y*smoothstep(.02,.33,stain+.37*grit);
    float wet=1.-smoothstep(.14,1.04,p.y+7.7+.32*stain+.26*flint);
    float relief=.36*stain+.16*flint+.103*grit+.054*salt-.32*crack;
    diffuseColor.rgb*=max(.12,1.+.53*stain+.53*flint+.74*grit+.58*salt-.83*crack);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.78,.86),smoothstep(.03,.44,stain-.3*flint));
    diffuseColor.rgb=(diffuseColor.rgb+vec3(.29,.26,.216)*calcite)*(1.-.62*wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    roughnessFactor=clamp(.83+.15*flint-.55*wet,.18,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 face=cross(dx,dy);
    normal=normalize(mix(normal,normalize(face),.47));
    vec3 slope=dFdx(relief)*cross(dy,normal)+dFdy(relief)*cross(normal,dx);
    normal=normalize(normal-.013*slope/max(.000004,dot(normal,face)));`).replace("#include <opaque_fragment>",`
    // Warm forward scattering at backlit, grazing edges only.
    vec3 lightDir=mat3(viewMatrix)*chuSun,eyeDir=normalize(vViewPosition);
    float edge=pow(1.-clamp(dot(normal,eyeDir),0.,1.),3.)*smoothstep(-.16,.08,dot(normal,lightDir));
    float dawn=smoothstep(-.014,.009,chuSun.y)*(1.-smoothstep(.075,.24,chuSun.y));
    outgoingLight+=vec3(.21,.078,.021)*dawn*edge*smoothstep(.89,.995,-dot(lightDir,eyeDir));
    #include <opaque_fragment>`)},r}var $=[[51,-7.4,4.9,5.52,1.36,20],[48.9,-10.8,2.64,2.31,1.53,7],[48,-3.9,2.32,1.84,1.22,7],[59,-13.7,3.34,3.98,2.55,13],[59,-2.38,2.23,1.77,1.24,6],[40,-9.4,2.63,3.61,1.45,9],[96,-20.1,3.53,2.68,1.27,8],[94,-31.18,4.79,5.64,1.93,16],[90,-37,3.7,4.2,1.75,8],[109,6.1,2.47,3.41,1.31,10],[131,14.3,3.91,5,1.68,14],[126,19.82,1.69,2.05,1.11,5],[68,7.6,2.76,2.15,1.88,9],[70,10.8,1.77,1.63,.93,5],[36,22,3.67,4.34,1.63,11]];function Te(e,r){let n=he(e);n.stack(0,0,12164739,11,[[-1,0,.9,.86],[-.16,0,1,1],[.44,.05,.92,.85],[.68,.12,.81,.82],[.92,.21,.38,.52]]);let h=([,,,,,t])=>e?Math.ceil(t*.55):t,x=new ie(n.geometry(),r,$.reduce((t,f)=>t+h(f),0)),l=new se,u=new J,a=0;for(let t of $){let[f,p,z,T,s]=t,d=3478+Math.floor(f*242+p*637),o=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296;for(let c=0;c<h(t);c++){let v=c*2.4+p,w=c===0?0:.45+.62*o(),i=s*(c===0?1:.24+.62*o());l.position.set(f+z*w*C(v),fe-.14,p+T*w*m(v)),l.rotation.set(.46*o()-.31,.8*o()+.18+m(p),.42*o()-.18),l.scale.set(i*(.55+o()),i*(.6+.59*o()),i*(.84+.7*o())),l.updateMatrix(),x.setMatrixAt(a,l.matrix);let g=.47+.47*o();x.setColorAt(a++,u.setRGB(g,g+.03,g+.066))}}return x}function Se(e,r){let n=[],h=[],x=[],l=e?29:48;for(let[t,f,p,z]of $){let T=n.length/3;for(let s=0;s<l;s++){let d=Z*s/l,o=.18*C(5*d+t)+.086*m(9*d+f);for(let c=0;c<4;c++){let v=.41+c*(.37+o*.44);if(n.push(t+p*v*C(d),fe+.077,f+z*v*m(d)),h.push(c/3,o),c===3)continue;let w=T+4*s+c,i=T+4*((s+1)%l)+c;x.push(w,i,w+1,w+1,i,i+1)}}}let u=new K;u.setIndex(x),u.setAttribute("position",new F(n,3)),u.setAttribute("uv",new F(h,2)),u.computeVertexNormals();let a=new ue({color:13756133,transparent:!0,depthWrite:!1});return a.onBeforeCompile=t=>{t.uniforms.chuTime=r;let f=`uniform float chuTime; varying vec4 chuWash;
`;t.vertexShader=f+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 wp=(modelMatrix*vec4(position,1.)).xyz;
   vec4 theta=wp.x*vec4(.234,.372,.478,.303)+wp.z*vec4(.12,-.052,.266,-.288)+vec4(1.,3.,5.,.4);
   vec4 wave=sin(theta+6.2831853*fract(chuTime/2400.*vec4(614.,733.,885.,774.)));
   float height=dot(vec4(.146,.093,.074,.054),wave+.17*(wave*wave-.5));
   transformed.y+=height*(1.-smoothstep(110.,680.,distance(wp.xz,cameraPosition.xz)));
   chuWash=vec4(position.xz,uv.x,height+uv.y);`),t.fragmentShader=de+f+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 coast=chuWash.xy;
   float surge=chuNoise(coast*1.55+vec2(.45,-.14)*chuTime)+chuWash.w;
   float lace=chuNoise(coast*5.2+surge+vec2(.48,.23)*chuTime);
   float bubble=chuNoise(coast*14.-surge+lace);
   float edge=chuWash.z-.27*surge-.16*lace;
   diffuseColor.a*=smoothstep(.0,.26,chuWash.z)*(1.-smoothstep(.46,.99,edge));
   diffuseColor.a*=.14+.81*smoothstep(-.16,.28,lace+.62*bubble+.34*surge);`)},new Q(u,a)}function _e(e,r){let n=he(r),h=new X(0),x=new X(new re(0,-1,0));we(n.stack),ye(n.stack);let l=ze(x),u=new Q(n.geometry(),l),a=Te(r,l),t=Se(r,h);return u.name="Chuam · candlestick and sea arch",a.name="Chuam · broken beds",t.name="Chuam · swash",u.castShadow=a.castShadow=u.receiveShadow=a.receiveShadow=t.receiveShadow=!0,e.add(u,a,t),(f,p)=>{h.value=f%2400,p&&x.value.copy(p)}}export{_e as build};
