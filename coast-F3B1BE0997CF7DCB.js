/*haleakala*/export function build(worldContext){let worldResult;
var Ae=E("BufferGeometry");var xe=E("Color");var Me=E("Data3DTexture");var ue=E("DoubleSide");var j=E("Float32BufferAttribute");var me=E("InstancedBufferAttribute"),ye=E("InstancedBufferGeometry");var Fe=E("LinearFilter");var _e=E("MathUtils");var de=E("Mesh");var ee=E("MeshStandardMaterial");var Ge=E("RedFormat");var Be=E("RepeatWrapping");var be=E("ShaderMaterial");var Re=E("SphereGeometry");var te=E("Uniform");function E(t){return worldContext.T[t]}var{sin:A,cos:w,abs:z,floor:oe,max:W,min:X,atan2:ve,exp:Ne,PI:Q}=Math,H=Q*2,J=Q/180,V=(t,s,e)=>t+(s-t)*e,b=(t,s,e)=>_e.smoothstep(e,t,s),se=t=>Ne(-t*t),ae=(t,s,e)=>W(t,s)+.25*e*W(0,1-z(s-t)/e)**2,O=t=>new xe(t);function Z(t,s){let e=Math.imul(t,198491317)^Math.imul(s,6542989);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/2147483648-1}function k(t,s){let e=oe(t),c=oe(s),g=b(0,1,t-e),f=b(0,1,s-c);return V(V(Z(e,c),Z(e+1,c),g),V(Z(e,c+1),Z(e+1,c+1),g),f)}var qe=[0,-5,17,-4.5,32,-3.6,40,-4.2,45,-5.1,51,-7.8,55,-7.2,60,-5.4,64,-4.5,70,-2.45,75,-3.3,80,-5.7,87,-5.9,92,-6.2,97,-3.95,102,-6,106,-5.3,109,-4.5,110,-3.6,112,-3.5,113,-2.55,114,-1.02,117,-1.01,120,-.93,122,-.35,126,-.56,130,-.52,134,-1.7,140,-4.8,145,-7,161,-8,180,-6,202,-4.1,219,-5,234,-2,248,-.45,256,-1.3,263,-5.8,287,-7,310,-6.7,341,-6,360,-5];function Le(t,s){let e=2;for(;e<s.length-2&&t>s[e];)e+=2;return V(s[e-1],s[e+1],(t-s[e-2])/(s[e]-s[e-2]))}function he(t){let s=Le(t,[0,1090,24,580,34,243,42,580,51,1980,70,2250,85,2660,92,2490,99,1500,106,1090,110,854,114,502,121,292,133,238,149,435,178,572,201,850,231,345,244,217,265,404,282,710,360,1090]),e=t*J,c=s*(1+.046*A(27*e)+.024*w(63*e+1)+.013*A(109*e)),g=1.65+c*Math.tan(J*(Le(t,qe)+.11*A(53*e)+.058*A(161*e)));return{a:t,dx:A(e),dz:-w(e),distance:c,height:g}}var Y=(t,s)=>-.012*t+.002*s;function ce(t,s){let{a:e,dx:c,dz:g,distance:f,height:m}=s,r=c*t,n=g*t,i=W(r-5.15,-r-14,z(n)-15.8);if(i<=0)return Y(r,n);let l=k(r*.24,n*.24)+.39*k(r*.73,n*.73),a=k(r*.034,n*.034)+.32*k(r*.097,n*.097),o=k(r*.007,n*.007),p=.22+.24*b(.12,.75,c)+.075*w(5*e*J+.9),u=Y(r,n)+b(0,3,i)*(.17*l+.24*a)-W(0,i-1.2)*p*(1-.18*a-.15*o)*(1-se((r+20)/10)*se((n+9)/10));if(t<24)return u;let d=se((e-51)/9)*b(820,2010,t),G=-223-40*b(590,1370,r)-17*A(n*.004+.78*A(.006*r))-85*d-175*b(1740,2950,t),M=ae(G+6*o+1.8*a,u,78),R=z(f-t),L=(1-z(k(r*.011+o*.48,n*.011)))*.27+.064*a,h=m-R*(t>f?.34:.48+L)+X(1,R/120)*o*19,x=ae(M,h,41),C=-59-.122*t-.62*z(n-.28*r-21*A(r*.009)-11*o)+4*a,y=ae(x,C,26),S=-3.85-W(0,Math.hypot(r+218,.48*(n-105))-19)*.91+a*1.75;return V(u,ae(y,S,14),b(24,112,t))-640*b(2710,3470,t)}function $(){let t=[],s=[],e=[],c=[];function g(r,n,i,l){let a=t.length/3;return t.push(r,n,i),s.push(l.r,l.g,l.b),e.push(r,i),a}function f(r,n,i){let l=t.length/3;i(0,0);for(let a=1;a<=n;a++){let o=t.length/3;for(let p=0;p<r;p++){i(p,a);let u=o+p,d=o+(p+1)%r;a===1?c.push(l,d,u):c.push(u-r,d-r,u,d-r,d,u)}}}function m(r,n,i,l=!1){let a=new Ae;a.setAttribute("position",new j(t,3)),a.setAttribute("color",new j(s,3)),a.setAttribute("uv",new j(e,2)),a.setIndex(c),a.computeVertexNormals(),a.computeBoundingSphere();let o=new de(a,i);return o.name=n,o.castShadow=l,o.receiveShadow=!0,r.add(o),o}return{point:g,rings:f,mesh:m,faces:c}}function Oe({stone:t,light:s}){let e=t(16777215,1.37);return e.normalScale.setScalar(.66),e.customProgramCacheKey=()=>"hala-ash-v2",e.onBeforeCompile=c=>{c.uniforms.halaSun=new te(s.sun),c.vertexShader=`attribute vec2 vent; varying vec2 vVent; varying vec3 vAsh;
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
    `)},e}function ke(t){let{low:s,root:e}=t,c=$(),g=[],f=[0],m=(h,x,C)=>{let y=s?C:Math.round(C*1.58);for(let S=0;S<y;S++)g.push(he(V(h,x,S/y)))};m(0,38,12),m(38,51,13),m(51,70,18),m(70,95,25),m(95,110,21),m(110,114,8),m(114,122,12),m(122,135,20),m(135,160,16),m(160,360,54);let r=(h,x)=>{let C=f.at(-1),y=s?x:Math.round(1.45*x);for(let S=1;S<=y;S++)f.push(V(C,h,S/y))};r(21,21),r(68,12),r(328,22),r(1300,35),r(2300,21),r(3470,9);for(let h of g){let x=f.findIndex(y=>y>=h.distance),C=h.distance-f[x-1]<f[x]-h.distance?x-1:x;h.shift=h.distance-f[C],h.at=C}let n=O(10177586),i=O(11634023),l=O(4209475),a=O(9004630),o=new xe;c.rings(g.length,f.length-1,(h,x)=>{let C=g[h],y=f[x]+C.shift*W(0,1-z(x-C.at)/3),S=y*C.dx,_=y*C.dz,B=ce(y,C),T=k(S*.009,_*.008),F=k(S*.045,_*.045),v=k(S*.31,_*.31),U=z(_+148+A(S*.007)*107+T*87+F*15),N=b(14,145,y),D=b(110,220,-B);o.copy(n).lerp(i,b(-.78,.87,T+.44*F)),o.lerp(l,.81*D*(1-b(40,106,U))),o.lerp(l,.63*b(.27,.93,F+.32*T)*N+.13*D),o.lerp(a,(1-N)*(.78+.18*v)).multiplyScalar(.91+.1*v+.11*F),c.point(S,B,_,o)});let p=[[649,-250,138,110,-154,71,.403,12146231,4.84],[820,-177,132,101,-175,54,.32,8800566,4.08],[1072,-295,205,162,-166,89,.39,12214850,5.29],[998,18,183,152,-172,74,.36,10505010,4.97],[1326,-563,116,91,-205,58,.3,8210754,4.42],[1536,-246,143,112,-210,65,.38,10315598,5.19],[1718,-290,155,114,-213,64,.47,11817782,3.28],[1828,24,165,101,-210,60,.26,8671300,5.06]],u=O(3287341),d=O(15576176),G=new Array(2*(1+g.length*(f.length-1))).fill(0),M=[0,.2,.48,.72,.9,1,1.09,1.27,1.5,1.76,2.02,2.32,2.66,3.1];p.forEach(([h,x,C,y,S,_,B,T,F],v)=>{let U=(s?44:74)-(v>3?16:0),N=s?13:22,D=O(T);c.rings(U,N,(P,K)=>{let I=H*P/U,fe=K/N*13,ie=X(12,oe(fe)),q=V(M[ie],M[ie+1],fe-ie),re=q<=1?q*B:V(B,1.22,(q-1)/2.1),ge=w(I-F),ne=A(13*I+v+re*.9)+.38*A(29*I-v),Ce=re*(1+.08*A(I*3+1.75*v)+.055*w(5*I+v)+.017*ne),pe=h+C*Ce*A(I),le=x-y*Ce*w(I),we=q<1?.52*(1-q*q):(re-B)/(1-B),Pe=(.105*ge+.19*W(0,ge)**11+.039*A(6*I+v)-.024*ne)*X(1,q)*X(1,1.45-re),Ie=S-_*(we+Pe)+1.45*k(.05*pe,.05*le)-35*b(2.63,3.1,q),Se=1-b(.08,.97,q),Te=se((q-1)*4);o.copy(D).lerp(d,.43*Te+.21*(.5+.5*A(4*I+v))),o.lerp(u,.76*Se+.2*b(1.25,2.9,q)),o.lerp(l,b(.05,.98,A(2*I+v)+.16*ne)*.49*X(1,q)),o.multiplyScalar(.88+.116*ne*X(1,q)+.18*k(pe*.08,le*.08)),c.point(pe,Ie,le,o),G.push(Te,Se)})}),c.mesh(e,"Keoneheʻeheʻe · 화산재 골짜기와 푸우 군",Oe(t)).geometry.setAttribute("vent",new j(G,2));let L=[];for(let h of g)if(!(h.a<99||h.a>142))for(let x=0;x<5;x++){let C=Z(oe(h.a*271),x),y=h.at-x;if(C<-.59||x===0&&C<.15)continue;let S=f[y]+h.shift*W(0,1-x/3),_=ce(S,h),B=1.24+2.65*z(C),T=B*(1.3+.9*z(A(h.a)));L.push([h.dx*S,_-.41*B,h.dz*S,T,B*.73,B,C>0?6501932:4469563,-h.a*J+.31*C])}t.rock(L)}function ze({root:t,light:s,low:e,random:c}){let f=new Uint8Array(32768);for(let o=0;o<f.length;o++)f[o]=c()*256;let m=new Me(f,32,32,32);m.format=Ge,m.minFilter=m.magFilter=Fe,m.wrapS=m.wrapT=m.wrapR=Be,m.needsUpdate=!0;let r=new be({uniforms:{vapor:new te(m),sun:new te(s.sun),time:s.clock,sunlight:s.solarRGB,opening:new te(.5)},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n=[];for(let o=0;o<20;o++){let p=(o+.21)*H/20,u=2770*A(p),d=-2770*w(p);n.push([u,-198+31*A(o*3.7),d,485+110*c(),120+39*c(),605+94*c()])}n.push([2390,-153,-830,438,114,560],[2460,-111,-228,365,92,474],[2330,-106,442,495,94,562],[2370,-89,842,541,93,325],[2450,-122,1410,489,124,454],[2090,-120,1720,379,113,386],[2097,-63,937,381,151,348],[1860,-174,-930,489,121,300],[1580,-168,311,323,81,181],[1460,-166,-691,352,94,234],[1205,-185,-665,281,84,178],[969,-205,-683,256,89,199],[715,-213,-620,255,68,225],[735,-131,211,140,58,96],[510,-106,138,114,52,71]),n.sort((o,p)=>p[0]**2+p[2]**2-(o[0]**2+o[2]**2));let i=new Re(1,e?10:15,e?7:10),l=new ye().copy(i);i.dispose(),l.setAttribute("bank",new me(new Float32Array(n.flatMap(o=>o.slice(0,3))),3)),l.setAttribute("extent",new me(new Float32Array(n.flatMap(o=>o.slice(3))),3)),l.instanceCount=n.length;let a=new de(l,r);return a.frustumCulled=!1,a.userData.noHorizon=!0,a.name="Koʻolau · 무역풍 운해",t.add(a),{option:{label:"운해",on:!0,change(o){a.visible=o}},tick({sun:o}){r.uniforms.opening.value=.29+.71*b(-.085,-.012,o.y)}}}var De=[[5.7,3.84,.45],[5.39,4.36,.18],[5.58,-4.8,.31],[5.75,-11.54,.46],[5.69,-12.19,.19],[-5.08,-16.22,.35],[-4.65,-16.47,.17],[-13.42,8.35,.45],[-12.93,8.9,.21],[-7.7,16.2,.38]];function Ve({root:t,low:s,random:e,light:c}){let g=$(),f=[],m=O(14872556),r=O(10268588),n=O(5719093);for(let[a,o,p]of De){let u=Y(a,o)-.029,d=Math.round((s?36:65)*(p+.58));g.rings(11,3,(G,M)=>{let R=H*G/11,L=p*M*.14*(1+.19*A(4*R));g.point(a+L*A(R),u+p*(.32-.16*M)-.024*M,o-L*w(R),n),f.push(0)});for(let G=0;G<d;G++){let M=(G+.5)/d,R=G*2.39996+a,L=p*(.85+.32*e()),h=.061*L,x=A(R),C=w(R),y=1.53*M,S=M>.86?n.clone().lerp(r,e()*.44):r.clone().lerp(m,e()),_;for(let B=0;B<=3;B++){let T=B/3,F=L*A(y)*T,v=L*(.19+w(y)*T-.24*M*T*T),U=h*[.49,1,.72,.015][B],N=g.point(a+x*F-C*U,u+v,o+C*F+x*U,S.clone().multiplyScalar(.34+.64*T));g.point(a+x*F,u+v+U*.84,o+C*F,S.clone().multiplyScalar(.53+.8*T)),g.point(a+x*F+C*U,u+v,o+C*F-x*U,S.clone().multiplyScalar(.27+.63*T));let D=T*T*L;if(f.push(D,D,D),B)for(let P=0;P<2;P++)g.faces.push(_+P,N+P,N+P+1,_+P,N+P+1,_+P+1);_=N}}}let i=new ee({vertexColors:!0,side:ue,roughness:.69});i.customProgramCacheKey=()=>"hala-silver-v1",i.onBeforeCompile=a=>{a.uniforms.breeze=c.clock,a.vertexShader=`attribute float flex; uniform float breeze;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x-=flex*(.025+.018*sin(breeze*2.1+position.z*1.73)+.011*sin(breeze*4.57+position.x*9.));`)},g.mesh(t,"ʻĀhinahina · 은검초",i,!0).geometry.setAttribute("flex",new j(f,1))}function He(t){let{low:s,random:e,rock:c}=t,g=[],f=[5127227,3747636,5391171,7684917,6113342,8803649,9654586],m=()=>f[oe(e()*f.length)];for(let r=0;r<(s?74:112);r++){let n=e()*35-17.5,i=5.9+e()*4.4,l=.17+e()**1.8*.8,a=.51+e()*.62,o=ce(Math.hypot(i,n),he((450+ve(n,i)/J)%360)),p=n>-.56*i&&n<.3*i?.59:1;g.push([i,o-.25*l,n,l*1.25,a*l*p,l*.94,m(),e()*H])}for(let r=0;r<(s?56:100);r++){let n=-14.3+19*e(),i=(e()<.5?1:-1)*(15.65+e()*4.5),l=.14+e()*.6,a=ce(Math.hypot(n,i),he((450+ve(i,n)/J)%360));g.push([n,a-l*.28,i,l*1.19,l*.76,l,m(),e()*H])}g.push([7.09,-.054,4.61,1.08,1.09,.87,4730672,.2],[6.63,-.37,-.97,.91,.82,.61,4471355,1.8]);for(let r=0;r<(s?270:590);r++){let n=e()*30-15,i=r%3?5.58-6.1*e()**2:-12+16*e(),l=.014+e()**3*(i>4.7?.1:.037);g.push([i,Y(i,n),n,l,l*.6,l*.8,m(),e()*H])}c(g.filter(([r,n,i,l,a])=>!De.some(([o,p,u])=>n+a>Y(o,p)+.32*u&&Math.hypot(r-o,i-p)<.92*l+u)))}function We({root:t,stone:s,low:e}){let c=$(),g=$(),f=$();function m(p,u,d,G,M,R,L=0){let h=O(R),x;for(let[C,y]of M){let S;for(let _=0;_<G;_++){let B=H*_/G+L,T=p.point(u+y*A(B),C,d-y*w(B),h);_===0&&(S=T);let F=(_+1)%G;x!==void 0&&p.faces.push(x+_,T,x+F,x+F,T,S+F)}x=S}}let r=-21,n=-9,i=12,l=(p,u,d)=>m(p,r,n,i,u,d);l(c,[[-5,6.3],[.21,6.3],[.27,5.65],[1.19,5.65],[1.22,5.34]],6771530),l(c,[[1.18,5.75],[1.29,5.75],[1.3,5.23]],10322800),l(g,[[1.27,5.39],[3.05,5.39]],7243414),l(c,[[2.99,5.28],[3.03,6.21],[3.28,6.22],[3.33,6.21]],4536378),l(c,[[3.32,6.23],[4.13,1.18],[4.22,.01]],6771025),l(c,[[4.03,1.32],[4.23,1.32],[4.27,.01]],4800064);for(let p=0;p<i;p++){let u=H*p/i;m(c,r+A(u)*5.51,n-w(u)*5.51,6,[[1.23,.154],[3.07,.154]],4667959,u),m(c,r+A(u+Q/i)*5.21,n-w(u+Q/i)*5.21,4,[[1.23,.055],[3.07,.055]],4602680,u)}let a=$();for(let p=0;p<i;p++){let u=(p+.5)*H/i,d=A(u),G=-w(u),M=11.3*A(Q/i);for(let R=0;R<4;R++){let L=5+(p+R)%2;for(let h=0;h<L;h++){let x=Z(p*4+R,h),C=.278+R*.224,y=5.65*w(Q/i),S=M/L,_=(h+.5)*S-M*.5,B=O(x>.2?8545105:6443338).multiplyScalar(.89+.24*x),T;for(let F=0;F<3;F++){let v=y+[-.026,.028,.056+.018*x][F],U=.5*S-[0,.012,.039][F],N=[.111,.106,.079][F];for(let D=0;D<4;D++){let P=_+(D===0||D===3?-U:U),K=a.point(r+d*v-G*P,C+.112+(D<2?-N:N)+.01*x*P,n+G*v+d*P,B);if(!F&&!D&&(T=K),F){let I=T+F*4+(D+1)%4;a.faces.push(K-4,K,I-4,I-4,K,I)}}}a.faces.push(T+8,T+10,T+9,T+8,T+11,T+10)}}}a.mesh(t,"현무암 조적 외벽",new ee({vertexColors:!0,roughness:.96,flatShading:!0}),!0),c.mesh(t,"Puʻuʻulaʻula · 정상 대피소",s(16777215,.71),!0),g.mesh(t,"정상 전망창",new ee({vertexColors:!0,metalness:.38,roughness:.19,side:ue}),!0);let o=e?12:20;for(let[p,u,d,G]of[[-203,126,7.8,.1],[-218,104,5.4,1.4],[-213,83,5.25,-.2],[-227,69,4.4,-2.2],[-237,139,3.9,-4.5]]){let M=G+d*1.43;m(f,p,u,8,[[-42,d*1.12],[G,d*1.12],[G+.1,d]],8681841),m(f,p,u,o,[[G,d],[M,d]],13420737),m(f,p,u,o,[[M-.68,d*1.04],[M+.23,d*1.04]],5134435),m(f,p,u,o,[[M,d],[M+.39*d,.92*d],[M+.72*d,.7*d],[M+.92*d,.4*d],[M+d,.02]],15460060)}f.mesh(t,"Haleakalā Observatory",new ee({vertexColors:!0,roughness:.57}))}function Ee(t){ke(t),We(t);let s=ze(t);return He(t),Ve(t),{height:Y,offset:-5.2,photo:{x:3.45,z:-9.3,az:79,pitch:-10.5,title:"푸우의 붉은 고리",first:!0},...s}}worldResult=Ee(worldContext);worldResult.schedule={dawn:1798821452791,rise:1798822892791,contact:1798822892791,full:1798823067393,end:1798823493741};
return worldResult}
