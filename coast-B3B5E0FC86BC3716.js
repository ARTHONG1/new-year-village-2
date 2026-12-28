/*tatio*/export function build(worldContext){let worldResult;
var te=T("BufferAttribute"),oe=T("BufferGeometry");var B=T("Color");var Se=T("DataTexture");var ye=T("DoubleSide");var Ae=T("Euler");var j=T("Float32BufferAttribute");var Me=T("IcosahedronGeometry");var me=T("InstancedBufferAttribute"),Fe=T("InstancedBufferGeometry");var _e=T("InstancedMesh");var Be=T("LinearFilter");var Ge=T("LinearMipmapLinearFilter");var Re=T("MathUtils");var ve=T("Matrix4");var be=T("Mesh");var $=T("MeshStandardMaterial");var Le=T("OctahedronGeometry");var De=T("Points");var we=T("Quaternion");var Ee=T("RedFormat");var Pe=T("RepeatWrapping");var de=T("ShaderMaterial");var Ie=T("Uniform");var Ne=T("Vector2"),ce=T("Vector3");function T(n){return worldContext.T[n]}var pe=Math.PI/180,R=(n,t,e)=>n+(t-n)*e,_=(n,t,e)=>Re.smoothstep(e,n,t),I=n=>Math.exp(-n*n);function ie(n,t){let e=Math.imul(n,12582917)^Math.imul(t,791969);return e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),(e^e>>>15)/2147483648}function y(n,t){let e=Math.floor(n),r=Math.floor(t),c=_(0,1,n-e),u=_(0,1,t-r);return R(R(ie(e,r),ie(e+1,r),c),R(ie(e,r+1),ie(e+1,r+1),c),u)}function J(n,t,e,r=!0){let c=r?n:n+1,u=c*(t+1),a=new Float32Array(3*u),f=new Float32Array(3*u),h=new Float32Array(2*u),l=u>65535?new Uint32Array(6*n*t):new Uint16Array(6*n*t),g=new ce,p=new B,i=new Ne,s=0;for(let o=0;o<=t;o++)for(let x=0;x<c;x++){let d=o*c+x;if(i.set(0,0),e(g,p,x,o,i),g.toArray(a,3*d),p.toArray(f,3*d),i.toArray(h,2*d),o===t||x===n)continue;let C=x===c-1?o*c:d+1;l[s++]=d,l[s++]=r?C:d+c,l[s++]=r?d+c:C,l[s++]=C+c,l[s++]=r?d+c:C,l[s++]=r?C:d+c}let m=new oe;return m.setAttribute("position",new te(a,3)),m.setAttribute("color",new te(f,3)),m.setAttribute("uv",new te(h,2)),m.setIndex(new te(l,1)),m.computeVertexNormals(),m}function ee(n,t,e,r,c=!1){let u=new be(e,r);return u.name=t,u.receiveShadow=u.castShadow=c,n.add(u),u}function Oe(n,t,e,r,c,u,a){let f=e.length,h=J(f-1,r.length-1,(p,i,s,m,o)=>{let x=e[s],d=r[m],C=c(x,d);p.set(x,C,d),o.set(x,d),u(i,x,C,d)},!1);ee(n,t,h,a).receiveShadow=!0;let l=h.attributes.position;function g(p,i){let s=0,m=p.length-1;for(;m-s>1;){let o=s+m>>>1;i<p[o]?m=o:s=o}return s}return(p,i)=>{if(p<e[0]||p>e.at(-1)||i<r[0]||i>r.at(-1))return c(p,i);let s=g(e,p),m=g(r,i),o=m*f+s,x=(p-e[s])/(e[s+1]-e[s]),d=(i-r[m])/(r[m+1]-r[m]),C=l.getY(o+1),S=l.getY(o+f);return x+d<=1?(1-x-d)*l.getY(o)+x*C+d*S:(x+d-1)*l.getY(o+f+1)+(1-d)*C+(1-x)*S}}function le(n,...t){let e=[n];for(let[r,c]of t){let u=e.at(-1);for(let a=1;a<=c;a++)e.push(R(u,r,a/c))}return e}function fe(n,t,e,r,c,u=!0){let a=new _e(e,r,c.length),f=new ve,h=new we,l=new Ae,g=new ce,p=new ce,i=new B;for(let s=0;s<c.length;s++){let[m,o,x,d,C,S,F,A=0,M=0,K=0]=c[s];h.setFromEuler(l.set(M,A,K,"YXZ")),a.setMatrixAt(s,f.compose(g.set(m,o,x),h,p.set(d,C,S))),a.setColorAt(s,i.set(F))}return a.name=t,a.castShadow=u,a.receiveShadow=!0,a.computeBoundingSphere(),n.add(a),a}function he(n,t,e){return n.customProgramCacheKey=()=>t,n.onBeforeCompile=r=>{r.vertexShader=`varying vec3 vOutcrop;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 outcropPoint = vec4(position,1.);
      #ifdef USE_INSTANCING
        outcropPoint = instanceMatrix*outcropPoint;
      #endif
      vOutcrop = (modelMatrix*outcropPoint).xyz;`),r.fragmentShader=`varying vec3 vOutcrop;
      float sedimentHash(vec2 p){
        vec3 t=fract(vec3(p.xyx)*vec3(.1069,.1031,.0973));
        t+=dot(t,t.yzx+33.33); return fract((t.x+t.y)*t.z);
      }
      float sediment(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(sedimentHash(i),sedimentHash(i+vec2(1,0)),f.x),
                   mix(sedimentHash(i+vec2(0,1)),sedimentHash(i+1.),f.x),f.y);
      }
    `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{${e}}`)},n}var{sin:G,cos:q,tan:ze,abs:U,min:Ce,max:je,pow:re,hypot:xe,PI:Ke}=Math,ue=2*Ke;function Qe(){return[[9.2,-10.4,2.51,.82,.39,1.12,7.8],[12.2,-4.7,1.7,.72,.22,.37,3.5],[10.6,1.36,2.43,.79,.29,.74,5.1],[10.8,7.35,2.22,.76,.47,.94,6.8],[17.9,3.35,3.16,.59,.26,.46,6.82],[19.3,11.75,2.23,.82,.34,.81,8.8],[18.6,-15.6,3.21,.82,.51,.56,10],[27,-5.7,4.6,.64,.43,.71,9.6],[8.8,15.15,2.05,.9,.21,.29,3.8],[9,-18.4,2.9,.61,.18,.19,5],[26.8,2,3.3,.77,.23,.24,5.4],[34.4,6.53,3.02,.68,.31,.36,10.6],[31.2,19.6,3.7,.79,.29,.21,9.4],[47.6,9.9,2.7,.62,.28,.28,15.7],[45,26.3,2.57,.8,.28,.29,13.2],[39,-14.2,3.1,.82,.27,.35,7.2],[16.9,25.2,4.7,.8,.43,.15,6.9],[-7.3,-25,3.82,.63,.42,.55,6.7],[-22,-13.5,3.58,.78,.27,.76,8],[-24,1.6,3,.73,.24,.17,5.5],[-18,9.5,2.4,.68,.32,.58,9.5],[-8.2,24.2,4.13,.85,.48,.34,7.2],[52.3,-39,4.4,.84,.29,.34,10.3],[62.8,9.1,3.6,.67,.35,.38,11.4],[70.4,38.7,3.9,.66,.48,.2,14.1],[49.7,41,4.2,.72,.42,.24,6.9],[85,-7,4.2,.68,.34,.21,14.6],[99,27.5,5.1,.76,.35,.33,15.8],[114,58,3.9,.6,.38,.29,17.4],[-33.2,49.7,5.4,.72,.33,.15,11.4],[-66,-8.6,4.9,.75,.21,.18,12.4],[14.8,-55,4.2,.71,.35,.19,8.9]].map(([n,t,e,r,c,u,a],f)=>({x:n,z:t,r:e,s:r,h:c,jet:u,v:a,i:f,dist:xe(n,t)}))}function Xe({root:n,low:t}){let e=[[0,3.5],[26,4.7],[46,5.9],[54,4.68],[61,6.4],[69,7.54],[73,9.04],[78,11.13],[82.6,13.22],[85,12.84],[88,12.59],[92,10.76],[96,8.68],[101,8],[105,7.27],[107,6.79],[110,7.88],[113,6.91],[115,6.28],[118,6.09],[120,7.02],[125,6.58],[131,5.59],[138,5.72],[145,7.72],[156,5.4],[178,3.6],[201,2.2],[239,3.13],[266,1.35],[293,3.5],[313,5.3],[345,2.04],[360,3.5]],r=le(0,[45,22],[150,220],[225,40],[300,30],[360,36]).slice(0,-1),c=r.length*(t?1:2),u=Array.from({length:c},(a,f)=>{let h=t?r[f]:R(r[f>>1],r[(f>>1)+1]??360,(f&1)*.5),l=G(h*pe),g=-q(h*pe),p=1;for(;h>e[p][0];)p++;let[i,s]=e[p-1],[m,o]=e[p],x=R(s,o,(h-i)/(m-i))+.16*y(l*77,g*77)+.11*y(l*132,g*132);return{x:l,z:g,h:x,a:h}});for(let a=0;a<=1;a++){let f=a?t?9:16:t?19:34,h=new B(a?11306588:9726041),l=new B(a?8673097:5784404),g=new B(12884088),p=J(c,f,(i,s,m,o)=>{let{x,z:d,a:C,h:S}=u[m],F=o/(f-2),A=Ce(1,F),M=a?S*(.48+.19*y(x*14+16,d*14))+.4*y(x*42,d*42):S,Q=(a?980:2640-430*I((C-82)/12))*(1+.099*y(13*x+a,13*d)+.035*y(37*x,37*d)),V=R(a?58:428,Q,F),N=x*46+11*a,X=d*46-3*a,O=y(N+2*A,X-1.37*A),W=U(y(2.87*N-O,2.87*X+2*A)),ne=.51*O+.3*W+.19*y(8*N+A,8*X-A),L=I((O+.21*W)/.18),D=re(A,a?1.68:1.49)+(.76*ne-L*.27)*A*(1-A),v=ze(M*pe)*Q*D-(F>1?(F-1)*Q*.92:0)-6*(1-A),b=G(42*A+3*x+9*d+2*O)*.33+ne;s.copy(l).lerp(h,_(-.52,.92,b)).lerp(g,.29*(1-A)+.12*W),s.multiplyScalar((1-.32*L)*(.74+.19*W+.21*A)),i.set(x*V,v,d*V)});ee(n,a?"Tatio · incised fans":"Cordillera del Tatio · high eastern wall",p,new $({vertexColors:!0,roughness:1,flatShading:!!a}))}}var ke=`
  vec2 s=vOutcrop.xz;
  float salt=sediment(4.8*s);
  float tuft=sediment(1.41*s+.16*salt);
  float crust=sediment(s*13.7+tuft);
  float line=abs(fract(5.31*tuft+.2*salt+.06*crust)-.5);
  float ripple=(1.-smoothstep(.012,.12,line))*(1.-smoothstep(.05,.18,length(fwidth(s))));
  diffuseColor.rgb*=.69+.32*salt+.23*crust+.14*tuft-.18*ripple;
  diffuseColor.rgb+=vec3(.083,.071,.057)*smoothstep(.69,.97,crust)*tuft;
`;function Ze({root:n,low:t,stone:e},r){let c=new B(13811359),u=new B(9925464),a=new B(11834738),f=new B(10178604),h=new B(4472120);function l(i,s){let m=xe(i,s),o=_(38,142,m);return .04*y(i*.82,s*.93)+.106*y(i*.205,s*.209)+.025*G(s*.48+i*.39)+o*(.64+y(i*.012,s*.016)*1.45+.004*i-.26*U(y(.026*i,.036*s)))-11*_(133,228,m)}for(let i of r)i.y=l(i.x,i.z)+i.h*.89;function g(i,s){let m=l(i,s);for(let o of r){if(U(i-o.x)>o.r*1.3||U(s-o.z)>o.r)continue;let x=xe(i-o.x,(s-o.z)/o.s)/o.r;m=R(o.y-.31-o.h*.3,m,_(.71,1.16,x))}return m}let p=he(e(16777215,.73),"tatio.minerals",ke);return Oe(n,"Altiplano · ground trail",le(-268,[-85,5],[-25,t?5:11],[-13,8],[5,36],[24,t?32:55],[60,t?14:23],[164,8],[310,4]),le(-240,[-70,6],[-23,t?11:17],[-15,t?10:19],[15,70],[25,t?11:20],[80,t?10:20],[242,8]),g,(i,s,m,o)=>{let x=y(s*1.8,o*1.8),d=y(s*.28,o*.32)+.23*x,C=U(s+2.31-.214*o+1.45*G(.18*o)),S=1-_(1.31,3.3,C),F=4;for(let M of r)U(s-M.x)>M.r*3||U(o-M.z)>M.r*3||(F=Ce(F,xe(s-M.x,(o-M.z)/M.s)/M.r));let A=F+.15*x+.21*d;i.copy(u).lerp(c,.41+.26*d).lerp(h,.61*_(.13,.92,d)).lerp(a,.92*S).lerp(f,.65*I((A-1.4)/.24)).lerp(c,.84*(1-_(.82,1.34,A))).multiplyScalar(.91+.19*x)},p)}function ge(n,t,e,r,c){let u=[],a=[],f=[],h=[];for(let g of e){let p=u.length/3;for(let i of g.index.array)f.push(i+p);u.push(...g.attributes.position.array),a.push(...g.attributes.color.array),h.push(...g.attributes.uv.array)}let l=new oe;return l.setAttribute("position",new j(u,3)),l.setAttribute("color",new j(a,3)),l.setAttribute("uv",new j(h,2)),l.setIndex(f),l.computeVertexNormals(),ee(n,t,l,r,c)}function Ye(n){let t=new $({vertexColors:!0,metalness:.1,roughness:.175});return t.onBeforeCompile=e=>{e.uniforms.heatTime=n.clock,e.vertexShader=`varying vec2 flowST;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      flowST=uv;`),e.fragmentShader=`uniform float heatTime; varying vec2 flowST;
`+e.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 f=flowST;
      float d=length(f);
      vec2 n=f/max(d,.0001);
      float ring=d*47.-heatTime*6.8+sin(8.*f.x+3.*f.y-1.72*heatTime);
      vec2 ripples=.033*vec2(sin(27.*f.y+1.51*heatTime),cos(16.*f.x-heatTime));
      ripples+=n*(.041+.15*exp(-d*4.))*sin(ring);
      normal=normalize(normal+mat3(viewMatrix)*vec3(ripples.x,0.,ripples.y));
      diffuseColor.rgb+=vec3(.055,.099,.11)*exp(-d*4.)*pow(max(cos(ring),0.),3.);`)},t}function $e({root:n,low:t,stone:e,light:r,random:c},u,a){let f=[],h=[],l=[],g=[],p=he(e(16777215,1.68),"tatio.minerals",ke),i=new B(13929024),s=new B(15259574),m=new B(4536114),o=new B(4952203);for(let x of u){let{x:d,z:C,i:S,r:F,s:A,dist:M,y:K,h:Q}=x,V=M<28,N=V?t?32:58:t?13:22,X=V?[.39,.453,.5,.538,.586,.655,.73,.782,.879,1,1.14]:[.4,.49,.56,.69,.82,1.09],O=Array.from({length:N},(L,D)=>{let v=D/N*ue,b=G(v),P=-q(v),k=1+.123*y(b*3+S,P*2)+.108*G(3*v+S)+.042*G(7*v-S);return{dx:b*k*F,dz:P*k*F*A,stain:y(b*6+S,P*6),flute:y(b*16,P*16+S),slot:I((1-q(v-S*2))/.08)}});if((M<51?f:h).push(J(N,X.length-1,(L,D,v,b,P)=>{let{dx:k,dz:Z,stain:H,flute:w,slot:Y}=O[v],E=X[b],z=d+k*E,ae=C+Z*E,Te=I((E-.538)/.055)*.86+I((E-.632)/.035)*.39+I((E-.79)/.033)*.19,qe=.068*H+.058*w+.036*y(8*z,8*ae),Ve=K+.028+(.061+Q*.44)*Te+qe-Q*.16*Y-.18*(1-_(.39,.506,E)),We=R(Ve,a(z,ae)-.076,_(.603,1.085,E));L.set(z,We,ae),P.set(z,ae);let se=E+.031*w+.063*H;D.copy(m).lerp(i,_(.39,.52,se)).lerp(s,_(.53,.625,se)).lerp(m,.68*I((se-.728)/.067)).lerp(i,.28*I((se-.853)/.123)).multiplyScalar(.87+.22*H+.11*w+.17*Te)})),l.push(J(N,V?5:2,(L,D,v,b,P)=>{let{dx:k,dz:Z,stain:H}=O[v],w=b/(V?5:2),Y=.544*w+2e-4,E=k*Y,z=Z*Y;L.set(d+E,K,C+z),P.set(E,z),D.set(1392195).lerp(o,w).lerp(i,.38*re(w,4)).multiplyScalar(1+.29*H)})),M>34)continue;let W=[15060659,12690563,13346415,12759959,11700327],ne=M<28?.61:.62;for(let L=0;L<(t?20:40);L++){let D=ne+.23*c(),v=Math.floor(c()*N),{dx:b,dz:P,stain:k}=O[v],Z=d+b*D,H=C+P*D,w=.045+.114*c(),Y=R(K+.035+.045*k,a(Z,H)-.076,_(.603,1.085,D));g.push([Z,Y-.044,H,w,.7*w,w*(.5+.4*c()),W[L%W.length],1.7*c()])}}ge(n,"Scalloped opal terraces",f,p,!0),ge(n,"Outer hydrothermal field",h,p,!1),ge(n,"Boiling water · wave trains",l,Ye(r),!1).receiveShadow=!0,fe(n,"Botryoidal sinter",new Me,new $({roughness:.74,flatShading:!0}),g)}function Je({root:n,low:t,random:e,rock:r},c){let u=[],a=[],f=[7689283,8605495,5521207,10449752,6771524,10056283];for(let h=0;h<101;h++){let l=(h-50)*.46,g=5.36+.29*G(l*.41)+.19*e()+1.9*_(14,23,U(l)),p=.145+.113*e(),i=c(g,l);u.push([g,i+.012,l,p,.69*p,p*1.11,f[h%f.length],e()*.51])}r(u);for(let h=0;h<(t?295:760);h++){let l=e()*24-17,g=e()*38-19;if(l>5.7)continue;let p=.021+.092*re(e(),3);a.push([l,c(l,g),g,p,.37*p,.69*p,f[h%f.length],3*e()])}fe(n,"Oxidised gravel",new Le,new $({roughness:.9,flatShading:!0}),a)}function et(){let t=new Uint8Array(16384);for(let r=0;r<128;r++)for(let c=0;c<128;c++){let u=0;for(let a=0;a<4;a++){let f=6<<a,h=c*f/128,l=r*f/128,g=R(y(h,l),y(h-f,l),c/128),p=R(y(h,l-f),y(h-f,l-f),c/128);u+=R(g,p,r/128)*re(.58,a)}t[r*128+c]=Math.round(je(0,Ce(255,128+127*u)))}let e=new Se(t,128,128,Ee);return e.wrapS=e.wrapT=Pe,e.generateMipmaps=!0,e.minFilter=Ge,e.magFilter=Be,e.needsUpdate=!0,e}function tt({root:n,low:t,site:e,light:r},c){let u=new Fe,a=[0,0,0],f=[];for(let o=0;o<8;o++){let x=(o+.5)*ue/8;a.push(1.083*q(x),1.083*G(x),0),f.push(0,o+1,1+(o+1)%8)}u.setIndex(f),u.setAttribute("position",new j(a,3));let h=[],l=[];for(let o of c.slice().sort((x,d)=>d.dist-x.dist)){let x=o.dist<36?t?7:12:t?4:7,d=t?1:2;for(let C=0;C<x+d;C++){let S=C>=x;h.push(o.x,o.y,o.z,o.v),l.push(S?(C-x)/d:C/x,o.i*.567+C*.877,S?-1:1,(S?.28:.89)*Math.sqrt(10/x))}}u.setAttribute("mouth",new me(new Float32Array(h),4)),u.setAttribute("ageSeed",new me(new Float32Array(l),4)),u.instanceCount=h.length/4;let g=new Ie(0),p=new de({transparent:!0,depthWrite:!1,uniforms:{clock:r.clock,sunDir:{value:r.sun},solar:r.solarRGB,unveiled:g,swirl:{value:et()}},vertexShader:`attribute vec4 mouth,ageSeed;
      uniform float clock; uniform vec3 sunDir;
      varying vec2 localP,eddy;
      varying vec4 illumination;
      void main(){
        float id=ageSeed.y; float h=mouth.w;
        bool flatFlow=ageSeed.z<0.;
        float speed=flatFlow?.112:.24/(.57+.071*h);
        float age=fract(clock*speed+ageSeed.x+.24*mouth.x);
        float t=age*age*(3.-2.*age);
        float pulse=.84+.12*sin(clock*.69+mouth.z)+.06*sin(clock*1.79+mouth.x);
        vec3 centre=mouth.xyz;
        float lift=flatFlow?.06+.16*t:.034+age*age*.48+age*.54;
        float radius=h*(flatFlow?.19+.172*t:.042+.097*age+.066*t);
        centre.y+=h*lift*pulse;
        float wind=flatFlow?t*.81:t*.22;
        centre.z+=h*(wind+.056*t*sin(id+clock*.92));
        centre.x+=h*(-.28*wind+.046*t*cos(2.*id+clock*.84));
        vec4 eye=viewMatrix*vec4(centre,1.);
        localP=position.xy;
        float tilt=.2*lift*sin(id+.58*clock);
        vec2 p=vec2(position.x+tilt*position.y,position.y*(flatFlow?.32:1.49));
        eye.xy+=radius*p;
        eddy=vec2(id*1.8+.024*clock,id*.28-.041*clock)+position.xy*(.29+.1*age);
        float phase=max(0.,dot(normalize(centre-cameraPosition),sunDir));
        float opacity=ageSeed.w*smoothstep(0.,.12,age)*(1.-smoothstep(.45,1.,age));
        illumination=vec4(pow(phase,23.),opacity,age,pulse);
        gl_Position=opacity<.003?vec4(2.,0.,0.,1.):projectionMatrix*eye;
      }`,fragmentShader:`uniform sampler2D swirl;
      uniform vec3 sunDir,solar; uniform float unveiled,clock;
      varying vec2 localP,eddy;
      varying vec4 illumination;
      void main(){
        float r2=dot(localP,localP); if(r2>1.)discard;
        float a=texture2D(swirl,eddy).r;
        float b=texture2D(swirl,eddy*2.57+vec2(a*.17,clock*.047)).r;
        float vapour=clamp(.84*a+.39*b-.12,0.,1.);
        float d=r2+.68*(.52-vapour);
        float soft=1.-smoothstep(.035,.93,d);
        float alpha=illumination.y*soft*mix(.2,.88,vapour);
        if(alpha<.003)discard;
        float day=smoothstep(-.17,.13,sunDir.y);
        vec3 shade=mix(vec3(.024,.034,.069),vec3(.385,.465,.588),day);
        vec3 scatter=mix(shade*.63,shade*1.35,illumination.z*.6+a*.42);
        float fringe=smoothstep(-.1,.63,d);
        float halo=illumination.x;
        float glow=unveiled*(.19+.55*halo+fringe*(.31+1.82*halo));
        float warm=1.-smoothstep(.15,.39,sunDir.y);
        vec3 beam=solar*mix(vec3(1.),vec3(1.44,.76,.32),warm);
        scatter*=1.-.36*unveiled*warm;
        gl_FragColor=vec4(scatter+beam*glow*illumination.w,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=ee(n,"Condensation · rising and surface flows",u,p);i.frustumCulled=!1,i.userData.noHorizon=!0,i.renderOrder=2;let s=1/0,m=.138;return o=>{let x=Math.atan2(o.z,o.x);U(s-x)>7e-4&&(m=e.horizon?.(x)??.138,s=x),g.value=_(-.005,.009,o.y-G(m))}}function ot({root:n,low:t,random:e,light:r},c){let u=[],a=[],f=[],h=new $({vertexColors:!0,roughness:.23,metalness:.08,side:ye});for(let p of c.slice(0,t?8:12)){let i=t?8:13,s=J(i,7,(o,x,d,C)=>{let S=ue*d/i,F=C/7,A=1-F,M=.012+(.075+.105*re(F,4)+.041*q(5*S+F*8+p.i))*_(0,.16,F);o.set(M*G(S)+.087*A*A,A*(.91+.09*q(S*3+p.i)),-M*q(S)+.047*G(F*3.2)),x.set(14611432).multiplyScalar(.88+.22*y(d*3.9,C*2.3))}),m=ee(n,"Boiling vent "+(p.i+1),s,h);m.position.set(p.x,p.y-.018,p.z),m.scale.y=p.jet,u.push({jet:m,v:p});for(let o=0;o<(t?30:58);o++)f.push(p.x,p.y,p.z),a.push(e(),e()*ue,p.jet*(.24+1.02*e()),.12+e()*.43)}let l=new oe;l.setAttribute("position",new j(f,3)),l.setAttribute("launch",new j(a,4));let g=new De(l,new de({transparent:!0,depthWrite:!1,uniforms:{seconds:r.clock,sun:{value:r.sun},glint:r.solarRGB},vertexShader:`attribute vec4 launch;uniform float seconds;varying float opacity;
      void main(){
        float t=fract(seconds*(1.29+launch.x*.38)+launch.x);
        float a=launch.y;
        float r=launch.w*t;
        vec3 p=position+vec3(sin(a)*r,4.*launch.z*t*(1.-t),cos(a)*r);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;gl_PointSize=clamp(28./max(1.,-eye.z),1.,5.);
        opacity=sin(3.14159*t);
      }`,fragmentShader:`varying float opacity;uniform vec3 glint,sun;
      void main(){float alpha=(1.-smoothstep(.17,.5,length(gl_PointCoord-.5)))*opacity;
        gl_FragColor=vec4(mix(vec3(.028,.045,.071),vec3(.62,.7,.79)+glint*.64,smoothstep(-.15,.22,sun.y)),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return g.name="Hot spray",g.userData.noHorizon=!0,g.renderOrder=1,n.add(g),p=>{for(let{jet:i,v:s}of u){let m=p*(1.67+.22*s.i)+s.z;i.scale.y=s.jet*(.72+.24*G(m)+.11*q(m*5.47)+.14*G(m*2.58)),i.rotation.y=.7*G(m*.93)+s.i}}}function He(n){let t=Qe(),e=Ze(n,t);Xe(n),$e(n,t,e),Je(n,e);let r=tt(n,t),c=ot(n,t);return{height:e,photo:{x:1.3,z:-10.8,az:87,pitch:-2.8,title:"동쪽 화산벽과 오팔빛 열수공"},tick({t:u,sun:a}){r(a),c(u)}}}worldResult=He(worldContext);worldResult.schedule={dawn:1798795638117,rise:1798797078117,contact:1798799459094,full:1798799644538,end:1798800054512};
return worldResult}
