/*haleakala*/export function build(worldContext){let worldResult;
var ye=U("BufferGeometry");var xe=U("Color");var _e=U("Data3DTexture");var ue=U("DoubleSide");var Z=U("Float32BufferAttribute");var me=U("InstancedBufferAttribute"),Fe=U("InstancedBufferGeometry");var Ge=U("LinearFilter");var Be=U("MathUtils");var de=U("Mesh");var ne=U("MeshStandardMaterial");var be=U("RedFormat");var Re=U("RepeatWrapping");var ve=U("ShaderMaterial");var Le=U("SphereGeometry");var ae=U("Uniform");function U(t){return worldContext.T[t]}var{sin:A,cos:P,abs:z,floor:se,max:j,min:$,atan2:De,exp:ke,PI:J}=Math,K=J*2,te=J/180,W=(t,n,e)=>t+(n-t)*e,R=(t,n,e)=>Be.smoothstep(e,t,n),X=t=>ke(-t*t),ce=(t,n,e)=>j(t,n)+.25*e*j(0,1-z(n-t)/e)**2,O=t=>new xe(t);function Y(t,n){let e=Math.imul(t,198491317)^Math.imul(n,6542989);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/2147483648-1}function k(t,n){let e=se(t),c=se(n),g=R(0,1,t-e),f=R(0,1,n-c);return W(W(Y(e,c),Y(e+1,c),g),W(Y(e,c+1),Y(e+1,c+1),g),f)}var ze=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function Ee(t,n){let e=2;for(;e<n.length-2&&t>n[e];)e+=2;return W(n[e-1],n[e+1],(t-n[e-2])/(n[e]-n[e-2]))}function he(t){let n=Ee(t,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),e=t*te,c=n*(1+.046*A(27*e)+.024*P(63*e+1)+.013*A(109*e)),g=1.65+c*Math.tan(te*(Ee(t,ze)+.11*A(53*e)+.058*A(161*e)));return{a:t,dx:A(e),dz:-P(e),distance:c,height:g}}var oe=(t,n)=>-.012*t+.002*n;function ie(t,n){let{a:e,dx:c,dz:g,distance:f,height:d}=n,r=c*t,a=g*t,i=j(r-5.15,-r-14,z(a)-15.8);if(i<=0)return oe(r,a);let l=k(r*.24,a*.24)+.39*k(r*.73,a*.73),s=k(r*.034,a*.034)+.32*k(r*.097,a*.097),o=k(r*.007,a*.007),p=.22+.24*R(.12,.75,c)+.075*P(5*e*te+.9),x=oe(r,a)+R(0,3,i)*(.17*l+.24*s)-j(0,i-1.2)*p*(1-.18*s-.15*o)*(1-X((r+20)/10)*X((a+9)/10));if(t<24)return x;let m=X((e-51)/9)*R(820,2010,t),G=-223-40*R(590,1370,r)-17*A(a*.004+.78*A(.006*r))-85*m-175*R(1740,2950,t),M=ce(G+6*o+1.8*s,x,78),L=z(f-t),D=(1-z(k(r*.011+o*.48,a*.011)))*.27+.064*s,h=d-L*(t>f?.34:.48+D)+$(1,L/120)*o*19,u=ce(M,h,41),C=-59-.122*t-.62*z(a-.28*r-21*A(r*.009)-11*o)+4*s,y=ce(u,C,26),S=-3.85-j(0,Math.hypot(r+218,.48*(a-105))-19)*.91+s*1.75;return W(x,ce(y,S,14),R(24,112,t))-640*R(2710,3470,t)}function ee(){let t=[],n=[],e=[],c=[];function g(r,a,i,l){let s=t.length/3;return t.push(r,a,i),n.push(l.r,l.g,l.b),e.push(r,i),s}function f(r,a,i){let l=t.length/3;i(0,0);for(let s=1;s<=a;s++){let o=t.length/3;for(let p=0;p<r;p++){i(p,s);let x=o+p,m=o+(p+1)%r;s===1?c.push(l,m,x):c.push(x-r,m-r,x,m-r,m,x)}}}function d(r,a,i,l=!1){let s=new ye;s.setAttribute("position",new Z(t,3)),s.setAttribute("color",new Z(n,3)),s.setAttribute("uv",new Z(e,2)),s.setIndex(c),s.computeVertexNormals(),s.computeBoundingSphere();let o=new de(s,i);return o.name=a,o.castShadow=l,o.receiveShadow=!0,r.add(o),o}return{point:g,rings:f,mesh:d,faces:c}}function Ve({stone:t,light:n}){let e=t(16777215,1.37);return e.normalScale.setScalar(.66),e.customProgramCacheKey=()=>"hala-ash-v2",e.onBeforeCompile=c=>{c.uniforms.halaSun=new ae(n.sun),c.vertexShader=`attribute vec2 vent; varying vec2 vVent; varying vec3 vAsh;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vAsh = position; vVent = vent;`),c.fragmentShader=`varying vec3 vAsh;
      varying vec2 vVent;
      uniform vec3 halaSun;
      float fleck(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);
      }
      float grit(vec2 p){
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
                   mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y);
      }
    `+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 q = vAsh.xz;
      float farAsh=smoothstep(19.,135.,length(q));
      float fines=grit(q*1.75), lapilli=grit(q*.127+fines*.15);
      float patina=grit(q*.027+lapilli*.42);
      float beds=vAsh.y*.89 + lapilli*1.36 + patina*7. + dot(q,vec2(.029,.042));
      float bed=mix(.5,sin(beds)*.5+.5,1.-smoothstep(.3,2.8,fwidth(beds)));
      float rough=mix(fines,lapilli,smoothstep(.12,.8,length(fwidth(q))));
      float blot=mix(rough,patina,farAsh*.49);
      diffuseColor.rgb*=.68+.56*blot+.11*bed;
      diffuseColor.rgb+=farAsh*vec3(.033,.014,.006)*bed*patina;
      // A narrow pale trace on the near wall of the Sliding Sands basin.
      // Distances in world metres; filter the two edges as they recede.
      float width=max(.24,length(fwidth(q))*.6);
      float trail=abs(q.y+31.+.43*q.x+24.*sin(q.x*.024+1.1)+4.6*sin(q.x*.075));
      float trace=(1.-smoothstep(1.1-width,1.1+width,trail+.32*fines))
        *smoothstep(49.,101.,q.x)*(1.-smoothstep(392.,485.,q.x));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.51,.337,.214),trace*.64);
      // Compacted cinder walk. Lateral runnels feather into coarse gravel.
      float path=abs(q.x+4.7+.37*q.y+1.6*sin(q.y*.21));
      float dust=(1.-smoothstep(1.4,2.5,path+.66*fines))*(1.-smoothstep(13.,19.,abs(q.y)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.196,.141)*(.79+.34*fines),dust*.61);
    `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      float depthMask=smoothstep(24.,223.,-vAsh.y);
      float beam=mix(1.,.1+.9*smoothstep(.019,.135,halaSun.y),depthMask);
      // East-facing lip catches the first grazing beam. The throat stays in
      // diffuse sky shadow; no emitted light and no fabricated sunrise.
      float rim=vVent.x*smoothstep(-.005,.021,halaSun.y);
      beam=mix(beam,1.,rim);
      reflectedLight.directDiffuse*=beam*(1.-.53*vVent.y);
      reflectedLight.directSpecular*=beam;
      reflectedLight.indirectDiffuse*=(1.+.41*vVent.x-.49*vVent.y)
        *mix(vec3(1.),vec3(.65,.74,.92),depthMask*(1.-beam));
    `)},e}function He(t){let{low:n,root:e}=t,c=ee(),g=[],f=[0],d=(h,u,C)=>{let y=n?C:Math.round(C*1.58);for(let S=0;S<y;S++)g.push(he(W(h,u,S/y)))};d(0,38,12),d(38,51,13),d(51,70,18),d(70,95,25),d(95,110,21),d(110,114,8),d(114,122,12),d(122,135,20),d(135,160,16),d(160,360,54);let r=(h,u)=>{let C=f.at(-1),y=n?u:Math.round(1.45*u);for(let S=1;S<=y;S++)f.push(W(C,h,S/y))};r(21,21),r(68,12),r(328,22),r(1300,35),r(2300,21),r(3470,9);for(let h of g){let u=f.findIndex(y=>y>=h.distance),C=h.distance-f[u-1]<f[u]-h.distance?u-1:u;h.shift=h.distance-f[C],h.at=C}let a=O(10177586),i=O(11634023),l=O(4209475),s=O(9004630),o=new xe;c.rings(g.length,f.length-1,(h,u)=>{let C=g[h],y=f[u]+C.shift*j(0,1-z(u-C.at)/3),S=y*C.dx,F=y*C.dz,B=ie(y,C),T=k(S*.009,F*.008),_=k(S*.045,F*.045),b=k(S*.31,F*.31),N=z(F+148+A(S*.007)*107+T*87+_*15),q=R(14,145,y),I=R(110,220,-B);o.copy(a).lerp(i,R(-.78,.87,T+.44*_)),o.lerp(l,.81*I*(1-R(40,106,N))),o.lerp(l,.63*R(.27,.93,_+.32*T)*q+.13*I),o.lerp(s,(1-q)*(.78+.18*b)).multiplyScalar(.91+.1*b+.11*_),c.point(S,B,F,o)});let p=[[649,-250,138,110,-154,71,.403,12146231,4.84],[820,-177,132,101,-175,54,.32,8800566,4.08],[1072,-295,205,162,-166,89,.39,12214850,5.29],[998,18,183,152,-172,74,.36,10505010,4.97],[1326,-563,116,91,-205,58,.3,8210754,4.42],[1536,-246,143,112,-210,65,.38,10315598,5.19],[1718,-290,155,114,-213,64,.47,11817782,3.28],[1828,24,165,101,-210,60,.26,8671300,5.06]],x=O(3287341),m=O(15576176),G=new Array(2*(1+g.length*(f.length-1))).fill(0),M=[0,.2,.48,.72,.9,1,1.09,1.27,1.5,1.76,2.02,2.32,2.66,3.1];p.forEach(([h,u,C,y,S,F,B,T,_],b)=>{let N=b>3?n?28:58:n?56:91,q=n?13:22,I=O(T),E=Array.from({length:q+1},(V,H)=>{let w=H/q*13,v=$(12,se(w));return W(M[v],M[v+1],w-v)});b<4&&E.push(...n?[.83,.968,1.045]:[.81,.852,.948,.986,1,1.048]),E.sort((V,H)=>V-H),c.rings(N,E.length-1,(V,H)=>{let w=K*V/N,v=E[H],Q=v<=1?v*B:W(B,1.22,(v-1)/2.1),fe=P(w-_),re=A(13*w+b+Q*.9)+.38*A(29*w-b),ge=Q*(1+.08*A(w*3+1.75*b)+.055*P(5*w+b)+.017*re),pe=h+C*ge*A(w),le=u-y*ge*P(w),Ie=v<1?.52*(1-v*v):(Q-B)/(1-B),Ue=(.105*fe+.19*j(0,fe)**11+.039*A(6*w+b)-.024*re)*$(1,v)*$(1,1.45-Q),Ce=v+.032*A(5*w+b)+.023*re,Se=X((Ce-.846)/.048)*(.59+.4*P(7*w+b)),Ne=z(k(17*A(w)+.64*Q,17*P(w)+b-.8*Q)),Te=X(Ne*4.6)*R(1,1.33,v)*(1-R(1.83,2.73,v)),qe=S-F*(Ie+Ue+.054*Te-.043*Se)+1.45*k(.05*pe,.05*le)-35*R(2.63,3.1,v),Ae=1-R(.08,.97,v),Me=X((v-1)*4);o.copy(I).lerp(m,.43*Me+.21*(.5+.5*A(4*w+b))),o.lerp(x,.76*Ae+.2*R(1.25,2.9,v)),o.lerp(l,R(.05,.98,A(2*w+b)+.16*re)*.49*$(1,v)),o.lerp(x,.45*Se+.31*Te).lerp(m,.26*X((Ce-.91)/.032)),o.multiplyScalar(.88+.116*re*$(1,v)+.18*k(pe*.08,le*.08)),c.point(pe,qe,le,o),G.push(Me,Ae)})}),c.mesh(e,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",Ve(t)).geometry.setAttribute("vent",new Z(G,2));let D=[];for(let h of g)if(!(h.a<99||h.a>142))for(let u=0;u<5;u++){let C=Y(se(h.a*271),u),y=h.at-u;if(C<-.59||u===0&&C<.15)continue;let S=f[y]+h.shift*j(0,1-u/3),F=ie(S,h),B=1.24+2.65*z(C),T=B*(1.3+.9*z(A(h.a)));D.push([h.dx*S,F-.41*B,h.dz*S,T,B*.73,B,C>0?6501932:4469563,-h.a*te+.31*C])}t.rock(D)}function We({root:t,light:n,low:e,random:c}){let f=new Uint8Array(32768);for(let o=0;o<f.length;o++)f[o]=c()*256;let d=new _e(f,32,32,32);d.format=be,d.minFilter=d.magFilter=Ge,d.wrapS=d.wrapT=d.wrapR=Re,d.needsUpdate=!0;let r=new ve({uniforms:{vapor:new ae(d),sun:new ae(n.sun),time:n.clock,sunlight:n.solarRGB,opening:new ae(.5)},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 bank, extent;
      varying vec3 here, center, axes;
      void main(){
        center=bank; axes=extent; here=center+position*axes;
        gl_Position=projectionMatrix*viewMatrix*vec4(here,1.);
      }`,fragmentShader:`
      uniform highp sampler3D vapor;
      uniform vec3 sun,sunlight;
      uniform float time,opening;
      varying vec3 here,center,axes;
      float base(vec3 q){return texture(vapor,q).r;}
      void main(){
        vec3 view=normalize(here-cameraPosition);
        vec3 ro=(cameraPosition-center)/axes, rd=normalize(view/axes);
        float b=dot(ro,rd), h=b*b-dot(ro,ro)+1.;
        if(h<=0.) discard;
        float chord=sqrt(h);
        vec3 start=ro-rd*(b+chord);
        float lightSide=max(0.,dot(view,sun));
        float dawn=smoothstep(-.16,.018,sun.y), day=smoothstep(.028,.31,sun.y);
        float apricot=dawn*(1.-day)*(.34+.66*lightSide);
        vec3 shade=mix(vec3(.004,.008,.017),vec3(.103,.131,.234),dawn);
        shade=mix(shade,vec3(.29,.42,.6),day);
        vec3 rim=mix(vec3(.017,.026,.047),vec3(.66,.703,.85),dawn);
        rim=mix(rim,vec3(1.47,.615,.46)+sunlight*.43,apricot);
        rim=mix(rim,vec3(1.29,1.32,1.44),day);
        vec3 wind=vec3(time*2.65,-time*.16,time*1.18);
        float crest=0.,alpha=0.;
        const int N=${e?7:11};
        for(int i=0;i<N;i++){
          vec3 p=start+rd*((float(i)+.5)*2.*chord/float(N));
          vec3 spot=p*axes+center;
          vec3 q=(spot+wind)*vec3(.00035,.00065,.00039);
          float coarse=base(q), middle=base(q*2.67+vec3(.2,.02,-.31));
          float detail=base(q*7.4+vec3(0.,time*.0008,0.));
          float scatter=.5+1.42*(coarse*.51+middle*.31+detail*.18-.5);
          float edge=dot(p,p)+.23*p.y;
          // The rift follows the ESE saddle, not the moving screen or sun disc.
          float gap=1.-smoothstep(65.,378.,abs(spot.z-.441*spot.x+52.*(middle-.5)));
          float d=smoothstep(.16,.64,scatter+.365-edge*.86-opening*gap*.99);
          float trans=(1.-alpha)*d*chord*${e?".75":".52"};
          float occlusion=base(q+sun*.035);
          float glow=clamp(.32+.69*p.y+.92*(scatter-occlusion)+.28*(1.-d),0.,1.);
          crest+=trans*glow;
          alpha+=trans;
        }
        if(alpha<.009) discard;
        vec3 rgb=mix(shade,rim,crest/alpha);
        rgb+=vec3(.81,.37,.19)*apricot*pow(lightSide,22.)*(1.-alpha*.63);
        gl_FragColor=vec4(rgb,alpha*smoothstep(.01,.42,chord));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=[];for(let o=0;o<20;o++){let p=(o+.21)*K/20,x=2770*A(p),m=-2770*P(p);a.push([x,-198+31*A(o*3.7),m,485+110*c(),120+39*c(),605+94*c()])}a.push([2390,-153,-830,438,114,560],[2460,-111,-228,365,92,474],[2330,-106,442,495,94,562],[2370,-89,842,541,93,325],[2450,-122,1410,489,124,454],[2090,-120,1720,379,113,386],[2097,-63,937,381,151,348],[1860,-174,-930,489,121,300],[1580,-168,311,323,81,181],[1460,-166,-691,352,94,234],[1205,-185,-665,281,84,178],[969,-205,-683,256,89,199],[715,-213,-620,255,68,225],[735,-131,211,140,58,96],[510,-106,138,114,52,71]),a.sort((o,p)=>p[0]**2+p[2]**2-(o[0]**2+o[2]**2));let i=new Le(1,e?10:15,e?7:10),l=new Fe().copy(i);i.dispose(),l.setAttribute("bank",new me(new Float32Array(a.flatMap(o=>o.slice(0,3))),3)),l.setAttribute("extent",new me(new Float32Array(a.flatMap(o=>o.slice(3))),3)),l.instanceCount=a.length;let s=new de(l,r);return s.frustumCulled=!1,s.userData.noHorizon=!0,s.name="Koʻolau · 무역풍 운해",t.add(s),{option:{label:"운해",on:!0,change(o){s.visible=o}},tick({sun:o}){r.uniforms.opening.value=.29+.71*R(-.085,-.012,o.y)}}}var we=[[5.7,3.84,.45],[5.39,4.36,.18],[5.58,-4.8,.31],[5.75,-11.54,.46],[5.69,-12.19,.19],[-5.08,-16.22,.35],[-4.65,-16.47,.17],[-13.42,8.35,.45],[-12.93,8.9,.21],[-7.7,16.2,.38]];function Ke({root:t,low:n,random:e,light:c}){let g=ee(),f=[],d=O(14872556),r=O(10268588),a=O(5719093);for(let[s,o,p]of we){let x=oe(s,o)-.029,m=Math.round((n?36:65)*(p+.58));g.rings(11,3,(G,M)=>{let L=K*G/11,D=p*M*.14*(1+.19*A(4*L));g.point(s+D*A(L),x+p*(.32-.16*M)-.024*M,o-D*P(L),a),f.push(0)});for(let G=0;G<m;G++){let M=(G+.5)/m,L=G*2.39996+s,D=p*(.85+.32*e()),h=.061*D,u=A(L),C=P(L),y=1.53*M,S=M>.86?a.clone().lerp(r,e()*.44):r.clone().lerp(d,e()),F;for(let B=0;B<=3;B++){let T=B/3,_=D*A(y)*T,b=D*(.19+P(y)*T-.24*M*T*T),N=h*[.49,1,.72,.015][B],q=g.point(s+u*_-C*N,x+b,o+C*_+u*N,S.clone().multiplyScalar(.34+.64*T));g.point(s+u*_,x+b+N*.84,o+C*_,S.clone().multiplyScalar(.53+.8*T)),g.point(s+u*_+C*N,x+b,o+C*_-u*N,S.clone().multiplyScalar(.27+.63*T));let I=T*T*D;if(f.push(I,I,I),B)for(let E=0;E<2;E++)g.faces.push(F+E,q+E,q+E+1,F+E,q+E+1,F+E+1);F=q}}}let i=new ne({vertexColors:!0,side:ue,roughness:.69});i.customProgramCacheKey=()=>"hala-silver-v1",i.onBeforeCompile=s=>{s.uniforms.breeze=c.clock,s.vertexShader=`attribute float flex; uniform float breeze;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x-=flex*(.025+.018*sin(breeze*2.1+position.z*1.73)+.011*sin(breeze*4.57+position.x*9.));`)},g.mesh(t,"ʻĀhinahina · 은검초",i,!0).geometry.setAttribute("flex",new Z(f,1))}function je(t){let{low:n,random:e,rock:c}=t,g=[],f=[5127227,3747636,5391171,7684917,6113342,8803649,9654586],d=()=>f[se(e()*f.length)];for(let r=0;r<(n?74:112);r++){let a=e()*35-17.5,i=5.9+e()*4.4,l=.17+e()**1.8*.8,s=.51+e()*.62,o=ie(Math.hypot(i,a),he((450+De(a,i)/te)%360)),p=a>-.56*i&&a<.3*i?.59:1;g.push([i,o-.25*l,a,l*1.25,s*l*p,l*.94,d(),e()*K])}for(let r=0;r<(n?56:100);r++){let a=-14.3+19*e(),i=(e()<.5?1:-1)*(15.65+e()*4.5),l=.14+e()*.6,s=ie(Math.hypot(a,i),he((450+De(i,a)/te)%360));g.push([a,s-l*.28,i,l*1.19,l*.76,l,d(),e()*K])}g.push([7.09,-.054,4.61,1.08,1.09,.87,4730672,.2],[6.63,-.37,-.97,.91,.82,.61,4471355,1.8]);for(let r=0;r<(n?270:590);r++){let a=e()*30-15,i=r%3?5.58-6.1*e()**2:-12+16*e(),l=.014+e()**3*(i>4.7?.1:.037);g.push([i,oe(i,a),a,l,l*.6,l*.8,d(),e()*K])}c(g.filter(([r,a,i,l,s])=>!we.some(([o,p,x])=>a+s>oe(o,p)+.32*x&&Math.hypot(r-o,i-p)<.92*l+x)))}function Xe({root:t,stone:n,low:e}){let c=ee(),g=ee(),f=ee();function d(p,x,m,G,M,L,D=0){let h=O(L),u;for(let[C,y]of M){let S;for(let F=0;F<G;F++){let B=K*F/G+D,T=p.point(x+y*A(B),C,m-y*P(B),h);F===0&&(S=T);let _=(F+1)%G;u!==void 0&&p.faces.push(u+F,T,u+_,u+_,T,S+_)}u=S}}let r=-21,a=-9,i=12,l=(p,x,m)=>d(p,r,a,i,x,m);l(c,[[-5,6.3],[.21,6.3],[.27,5.65],[1.19,5.65],[1.22,5.34]],6771530),l(c,[[1.18,5.75],[1.29,5.75],[1.3,5.23]],10322800),l(g,[[1.27,5.39],[3.05,5.39]],7243414),l(c,[[2.99,5.28],[3.03,6.21],[3.28,6.22],[3.33,6.21]],4536378),l(c,[[3.32,6.23],[4.13,1.18],[4.22,.01]],6771025),l(c,[[4.03,1.32],[4.23,1.32],[4.27,.01]],4800064);for(let p=0;p<i;p++){let x=K*p/i;d(c,r+A(x)*5.51,a-P(x)*5.51,6,[[1.23,.154],[3.07,.154]],4667959,x),d(c,r+A(x+J/i)*5.21,a-P(x+J/i)*5.21,4,[[1.23,.055],[3.07,.055]],4602680,x)}let s=ee();for(let p=0;p<i;p++){let x=(p+.5)*K/i,m=A(x),G=-P(x),M=11.3*A(J/i);for(let L=0;L<4;L++){let D=5+(p+L)%2;for(let h=0;h<D;h++){let u=Y(p*4+L,h),C=.278+L*.224,y=5.65*P(J/i),S=M/D,F=(h+.5)*S-M*.5,B=O(u>.2?8545105:6443338).multiplyScalar(.89+.24*u),T;for(let _=0;_<3;_++){let b=y+[-.026,.028,.056+.018*u][_],N=.5*S-[0,.012,.039][_],q=[.111,.106,.079][_];for(let I=0;I<4;I++){let E=F+(I===0||I===3?-N:N),V=s.point(r+m*b-G*E,C+.112+(I<2?-q:q)+.01*u*E,a+G*b+m*E,B);if(!_&&!I&&(T=V),_){let H=T+_*4+(I+1)%4;s.faces.push(V-4,V,H-4,H-4,V,H)}}}s.faces.push(T+8,T+10,T+9,T+8,T+11,T+10)}}}s.mesh(t,"현무암 조적 외벽",new ne({vertexColors:!0,roughness:.96,flatShading:!0}),!0),c.mesh(t,"Puʻuʻulaʻula · 정상 대피소",n(16777215,.71),!0),g.mesh(t,"정상 전망창",new ne({vertexColors:!0,metalness:.38,roughness:.19,side:ue}),!0);let o=e?12:20;for(let[p,x,m,G]of[[-203,126,7.8,.1],[-218,104,5.4,1.4],[-213,83,5.25,-.2],[-227,69,4.4,-2.2],[-237,139,3.9,-4.5]]){let M=G+m*1.43;d(f,p,x,8,[[-42,m*1.12],[G,m*1.12],[G+.1,m]],8681841),d(f,p,x,o,[[G,m],[M,m]],13420737),d(f,p,x,o,[[M-.68,m*1.04],[M+.23,m*1.04]],5134435),d(f,p,x,o,[[M,m],[M+.39*m,.92*m],[M+.72*m,.7*m],[M+.92*m,.4*m],[M+m,.02]],15460060)}f.mesh(t,"Haleakalā Observatory",new ne({vertexColors:!0,roughness:.57}))}function Pe(t){He(t),Xe(t);let n=We(t);return je(t),Ke(t),{height:oe,offset:-5.2,photo:{x:3.45,z:-9.3,az:79,pitch:-10.5,title:"푸우의 붉은 고리",first:!0},...n}}worldResult=Pe(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
